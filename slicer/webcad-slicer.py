#!/usr/bin/env python3
"""Transfer one WebCAD plate over Wi-Fi. Run with Python 3.9+ and stop with Ctrl+C."""

import ftplib
import hashlib
import io
import ipaddress
import json
import re
import secrets
import socket
import ssl
import sys
import threading
import xml.etree.ElementTree as ET
import zipfile
import zlib
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer


HOST, PORT = "127.0.0.1", 47831
ORIGINS = {"https://webcad.dev"} | {
    f"http://{host}:{port}" for host in (HOST, "localhost") for port in (5173, 4173)
}
PRINTERS = {"N1": "A1 mini", "N2S": "A1", "C12": "P1S", "BL-P001": "X1 Carbon"}
MAX_JOB = 128 * 1024 * 1024
MAX_DETAILS = 1024
GCODE = "Metadata/plate_1.gcode"
PLATE = "Metadata/slice_info.config"
FILES = {GCODE, GCODE + ".md5", PLATE, "[Content_Types].xml", "_rels/.rels", "3D/3dmodel.model",
         "Metadata/plate_1.json", "Metadata/project_settings.config", "Metadata/model_settings.config",
         "Metadata/_rels/model_settings.config.rels"}
PRIVATE = [ipaddress.ip_network(n) for n in ("10.0.0.0/8", "172.16.0.0/12", "192.168.0.0/16")]


class Problem(Exception):
    def __init__(self, message, status=400):
        super().__init__(message)
        self.status = status


def check_job(data):
    """Accept only the single-plate layout produced by the browser. Never extract files."""
    if not 0 < len(data) <= MAX_JOB:
        raise Problem("The print job is empty or exceeds 128 MiB.", 413)
    try:
        with zipfile.ZipFile(io.BytesIO(data)) as archive:
            entries = archive.infolist()
            if (len(entries) != len(FILES) or set(archive.namelist()) != FILES
                    or any(e.compress_type not in (zipfile.ZIP_STORED, zipfile.ZIP_DEFLATED)
                           or e.flag_bits & 1 or not e.file_size for e in entries)
                    or sum(e.file_size for e in entries) > MAX_JOB
                    or archive.getinfo(PLATE).file_size > 65536
                    or archive.getinfo(GCODE + ".md5").file_size != 32):
                raise ValueError
            info = archive.read(PLATE)
            if b"<!" in info or b"\x00" in info:
                raise ValueError
            plates = ET.fromstring(info).findall("./plate")
            if len(plates) != 1:
                raise ValueError
            attrs = {m.get("key"): m.get("value") for m in plates[0].findall("metadata")}
            printer = PRINTERS[attrs["printer_model_id"]]
            if attrs["index"] != "1" or attrs["outside"] != "false" or attrs["nozzle_diameters"] != "0.4":
                raise ValueError
            # MD5 is the plate format's checksum, not printer authentication.
            digest = hashlib.md5(usedforsecurity=False)
            with archive.open(GCODE) as source:
                header = source.read(4096)
                if f"; printer_model = Bambu Lab {printer}".encode() not in header.splitlines():
                    raise ValueError
                digest.update(header)
                for chunk in iter(lambda: source.read(65536), b""):
                    digest.update(chunk)
            if digest.hexdigest().upper().encode() != archive.read(GCODE + ".md5"):
                raise ValueError
    except (ValueError, KeyError, OSError, RuntimeError, zipfile.BadZipFile, zlib.error, ET.ParseError, EOFError):
        raise Problem("Could not verify the sliced 3MF. Slice the model again.", 422)


def printer_ip(ip):
    try:
        addr = ipaddress.IPv4Address(ip)
        if any(addr in network for network in PRIVATE):
            return str(addr)
    except ValueError:
        pass
    raise Problem("Enter the printer’s private IPv4 address.")


def fingerprint(sock):
    return hashlib.sha256(sock.getpeercert(binary_form=True)).hexdigest()


class Printer(ftplib.FTP_TLS):
    """Implicit FTPS. Verify the user-confirmed certificate on both connections."""

    def makepasv(self):
        _, port = super().makepasv()
        if not 1024 <= port <= 65535:
            raise Problem("The printer returned an invalid transfer port.", 502)
        return self.host, port

    def upload(self, filename, data):
        self.prot_p()
        self.voidcmd("TYPE I")
        raw, _ = ftplib.FTP.ntransfercmd(self, "STOR " + filename)
        with raw, self.context.wrap_socket(raw, server_hostname=self.host, session=self.sock.session) as channel:
            if fingerprint(channel) != fingerprint(self.sock):
                raise Problem("The printer’s data certificate changed. Check the connection.", 502)
            channel.sendall(data)
        if not self.voidresp().startswith("226"):
            raise Problem("The printer did not confirm the transfer.", 502)


def contact_printer(ip, job=None, code=None, expected=None):
    ip = printer_ip(ip)
    if job is not None and (not re.fullmatch("[0-9a-zA-Z]{8}", code or "")
                            or not re.fullmatch("[a-f0-9]{64}", expected or "")):
        raise Problem("Check the access code and certificate fingerprint.")
    # Printer certificates are self-signed. Pin the fingerprint before sending credentials.
    context = ssl.SSLContext(ssl.PROTOCOL_TLS_CLIENT)
    context.check_hostname = False
    context.verify_mode = ssl.CERT_NONE
    context.minimum_version = ssl.TLSVersion.TLSv1_2
    ftp = Printer(context=context, timeout=15)
    ftp.host = ip
    try:
        with socket.create_connection((ip, 990), timeout=15) as raw:
            ftp.sock = context.wrap_socket(raw, server_hostname=ip)
            actual = fingerprint(ftp.sock)
            if job is None:
                return {"fingerprint": actual}
            if actual != expected:
                raise Problem("The printer certificate changed. Check the printer and reconnect.", 409)
            ftp.af = ftp.sock.family
            ftp.file = ftp.sock.makefile("r", encoding=ftp.encoding)
            ftp.getresp()
            ftp.login("bblp", code)
            filename = "WebCAD-" + secrets.token_hex(8) + ".gcode.3mf"
            ftp.upload(filename, job)
            return {"filename": filename}
    except ftplib.all_errors:
        raise Problem("Check the printer’s IP address, LAN access, access code and storage.", 502)
    finally:
        ftp.close()


class Helper(ThreadingHTTPServer):
    def __init__(self, port=PORT):
        self.busy = threading.Lock()
        super().__init__((HOST, port), Request)

    def handle_error(self, request, client_address):
        # Never log request details or FTP replies.
        print("WebCAD could not complete a request.", file=sys.stderr)


class Request(BaseHTTPRequestHandler):
    timeout = 20

    def log_message(self, *args):
        pass

    def reply(self, status, data):
        if isinstance(data, dict):
            data = json.dumps(data).encode()
        self.send_response(status)
        if getattr(self, "origin", None):
            self.send_header("Access-Control-Allow-Origin", self.origin)
            self.send_header("Access-Control-Allow-Methods", "POST")
            self.send_header("Access-Control-Allow-Headers", "Content-Type, X-WebCAD")
            self.send_header("Access-Control-Allow-Private-Network", "true")
        self.send_header("Cache-Control", "no-store")
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def send_error(self, code, message=None, explain=None):
        self.reply(code, {"error": "Invalid HTTP request."})

    def body(self, kind, limit):
        if self.headers.get_content_type() != kind:
            raise Problem("Unexpected content type.", 415)
        length = self.headers.get("Content-Length", "")
        if (self.headers.get("Transfer-Encoding") or len(self.headers.get_all("Content-Length", [])) != 1
                or not re.fullmatch("[0-9]{1,9}", length) or not 0 < int(length) <= limit):
            raise Problem("Invalid request size.", 413)
        data = self.rfile.read(int(length))
        if len(data) != int(length):
            raise Problem("Incomplete upload.")
        return data

    def dispatch(self):
        if self.command != "POST" or self.path not in ("/identify", "/send"):
            raise Problem("Unknown request.", 404)
        identify = self.path == "/identify"
        if identify:
            details = self.body("application/json", MAX_DETAILS)
        else:
            data = self.body("application/octet-stream", MAX_JOB + MAX_DETAILS + 1)
            boundary = data.find(b"\n", 0, MAX_DETAILS + 1)
            if boundary < 1:
                raise Problem("Missing printer details.")
            details, job = data[:boundary], data[boundary + 1:]
        try:
            fields = json.loads(details)
        except ValueError:
            raise Problem("Invalid JSON.")
        keys = {"ip"} if identify else {"ip", "code", "fingerprint"}
        if not isinstance(fields, dict) or set(fields) != keys or not all(isinstance(v, str) for v in fields.values()):
            raise Problem("Check the printer connection details.")
        if identify:
            self.reply(200, contact_printer(fields["ip"]))
        else:
            check_job(job)
            self.reply(200, contact_printer(fields["ip"], job, fields["code"], fields["fingerprint"]))

    def handle_request(self):
        try:
            if (self.headers.get_all("Host") != [f"{HOST}:{self.server.server_port}"]
                    or len(self.headers.get_all("Origin", [])) != 1 or self.headers["Origin"] not in ORIGINS):
                raise Problem("Open the slicer at webcad.dev.", 403)
            self.origin = self.headers["Origin"]
            if self.command == "OPTIONS":
                self.reply(204, b"")
                return
            if self.headers.get_all("X-WebCAD") != ["slicer-v2"]:
                raise Problem("Reload the WebCAD slicer and try again.", 403)
            if not self.server.busy.acquire(blocking=False):
                raise Problem("Another request is in progress. Try again shortly.", 409)
            try:
                self.dispatch()
            finally:
                self.server.busy.release()
        except Problem as exc:
            self.reply(exc.status, {"error": str(exc)})
        except (ConnectionError, socket.timeout):
            self.close_connection = True
        except Exception:
            self.reply(500, {"error": "The local helper could not complete this request."})

    do_GET = do_POST = do_OPTIONS = handle_request


def main():
    with Helper() as server:
        print(f"WebCAD Wi-Fi helper is ready at http://{HOST}:{PORT}. Press Ctrl+C to stop.", flush=True)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass


if __name__ == "__main__":
    main()
