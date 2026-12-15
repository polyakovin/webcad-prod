#!/usr/bin/env python3
"""Run locally with Python 3.9+ and OrcaSlicer. Stop with Ctrl+C."""

import argparse
import ftplib
import hashlib
import io
import ipaddress
import json
import math
import os
import re
import secrets
import shutil
import socket
import ssl
import struct
import subprocess
import sys
import threading
import xml.etree.ElementTree as ET
import zipfile
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from copy import copy
from pathlib import Path
from tempfile import TemporaryDirectory
from urllib.parse import parse_qsl


HOST, PORT = "127.0.0.1", 47831
ORIGINS = {"https://webcad.dev"} | {
    f"http://{host}:{port}" for host in (HOST, "localhost") for port in (5173, 4173)
}
PRINTERS = {"A1 mini": 180, "A1": 256, "P1S": 256, "X1 Carbon": 256}
QUALITY = {
    "0.12": "0.12mm Fine", "0.16": "0.16mm Optimal", "0.2": "0.20mm Standard",
    "0.24": "0.24mm Draft", "0.28": "0.28mm Extra Draft",
}
MAX_STL = 84 + 50 * 500_000
MAX_OUTPUT = 128 * 1024 * 1024
PRIVATE = [ipaddress.ip_network(n) for n in ("10.0.0.0/8", "172.16.0.0/12", "192.168.0.0/16")]


class Problem(Exception):
    def __init__(self, message, status=400):
        super().__init__(message)
        self.status = status


def settings(query):
    pairs = parse_qsl(query, keep_blank_values=True)
    fields = dict(pairs)
    if (len(pairs) != 6 or set(fields) != {"printer", "filament", "layer", "walls", "infill", "supports"}
            or fields["printer"] not in PRINTERS or fields["filament"] not in ("PLA Basic", "PETG HF", "TPU 95A HF", "ABS")
            or (fields["filament"] == "ABS" and fields["printer"] not in ("P1S", "X1 Carbon"))
            or fields["layer"] not in QUALITY or fields["supports"] not in ("0", "1")
            or not re.fullmatch("[1-6]", fields["walls"])
            or not re.fullmatch("0|[1-9][0-9]?|100", fields["infill"])):
        raise Problem("Check the printer, filament and print settings.")
    return fields


def place_stl(data, printer):
    if not 84 + 4 * 50 <= len(data) <= MAX_STL or 84 + 50 * int.from_bytes(data[80:84], "little") != len(data):
        raise Problem("Choose a binary STL with up to 500,000 triangles.")
    size = PRINTERS[printer]
    center = size / 2
    stl = bytearray(data)
    stl[:80] = bytes(80)
    x0 = y0 = z0 = size
    x1 = y1 = z1 = 0
    for start in range(84, len(data), 50):
        if not all(math.isfinite(n) and abs(n) <= 1e6 for n in struct.unpack_from("<3f", data, start)):
            raise Problem("The STL contains an invalid normal.")
        for offset in (start + 12, start + 24, start + 36):
            x, y, z = struct.unpack_from("<3f", data, offset)
            x, y = x + center, y + center
            if not (4 <= x <= size - 4 and 4 <= y <= size - 4 and 0 <= z <= size):
                raise Problem("Check the model size. Leave 4 mm around the edge of the plate.")
            x0, y0, z0 = min(x0, x), min(y0, y), min(z0, z)
            x1, y1, z1 = max(x1, x), max(y1, y), max(z1, z)
            struct.pack_into("<2f", stl, offset, x, y)
    if x1 <= x0 or y1 <= y0 or z1 <= z0 or z0 > 0.001:
        raise Problem("Place a solid model on the build plate.")
    if printer in ("P1S", "X1 Carbon") and x0 < 18 and y0 < 28:
        raise Problem("The model overlaps the reserved corner of the plate.")
    return stl


def profile(root, kind, name):
    # The CLI needs all inherited settings, including machine start and end sequences.
    records = []
    while name:
        if len(records) >= 16 or Path(name).name != name:
            raise ValueError
        record = json.loads((root / kind / (name + ".json")).read_text(encoding="utf-8-sig"))
        records.append(record)
        name = record.get("inherits")
    merged = {}
    for record in reversed(records):
        merged.update(record)
    merged["inherits"] = ""
    return merged


def write_profiles(root, work, fields):
    machine_name = f"Bambu Lab {fields['printer']} 0.4 nozzle"
    machine = profile(root, "machine", machine_name)
    quality = machine["default_print_profile"].replace("0.20mm Standard", QUALITY[fields["layer"]])
    process = profile(root, "process", quality)
    material = machine["default_filament_profile"][0].replace("PLA Basic", fields["filament"])
    if fields["printer"] == "P1S" and fields["filament"] == "TPU 95A HF":
        material = "Bambu TPU 95A HF @BBL P1S"
    filament = profile(root, "filament", material)
    if (machine["name"] != machine_name or not machine["machine_start_gcode"] or not machine["machine_end_gcode"]
            or not quality.startswith(QUALITY[fields["layer"]]) or not material.startswith("Bambu " + fields["filament"] + " ")
            or machine_name not in filament["compatible_printers"] or machine_name not in process["compatible_printers"]):
        raise ValueError
    machine["printer_settings_id"] = machine_name
    # OrcaSlicer requires a per-layer extruder reset for relative extrusion.
    if machine.get("use_relative_e_distances", "1") == "1" and not machine.get("before_layer_change_gcode"):
        machine["before_layer_change_gcode"] = "G92 E0"
    filament["filament_settings_id"] = [material]
    process.update(print_settings_id=quality, curr_bed_type="Textured PEI Plate",
                   layer_height=fields["layer"], wall_loops=fields["walls"],
                   sparse_infill_density=fields["infill"] + "%", enable_support=fields["supports"])
    if fields["infill"] == "100":
        process["sparse_infill_pattern"] = "rectilinear"
    for kind, values in (("machine", machine), ("process", process), ("filament", filament)):
        (work / (kind + ".json")).write_text(json.dumps(values), encoding="utf-8")
    return profile(root, "machine", "Bambu Lab " + fields["printer"])["model_id"]


def read_job(job, printer, model_id):
    # OrcaSlicer's CLI can leave printer_model_id blank even with a named preset.
    # Fill only that field from the installed profile, preserving G-code and its checksum.
    meta = "Metadata/slice_info.config"
    with zipfile.ZipFile(job) as archive:
        info = archive.getinfo("Metadata/plate_1.gcode")
        if not 0 < info.file_size <= MAX_OUTPUT:
            raise Problem("The G-code is empty or exceeds 128 MB.", 413)
        code = archive.read(info)
        root = ET.fromstring(archive.read(meta))
        machine = root.find("./plate/metadata[@key='printer_model_id']")
        if (not model_id or machine is None or machine.get("value") not in ("", model_id)
                or f"; printer_model = Bambu Lab {printer}".encode() not in code[:100_000].splitlines()):
            raise Problem("The sliced job doesn’t match the selected printer.", 422)
        outside = root.find("./plate/metadata[@key='outside']")
        if outside is not None and outside.get("value") not in ("0", "false"):
            raise Problem("The print extends outside the plate. Check the model and supports.", 422)
        warnings = {warning.get("msg") for warning in root.findall("./plate/warning")}
        warning = "bed" if "bed_temperature_too_high_than_filament" in warnings else "review" if warnings else ""
        if machine.get("value"):
            return code, job.read_bytes(), warning
        machine.set("value", model_id)
        result = io.BytesIO()
        with zipfile.ZipFile(result, "w") as output:
            for entry in archive.infolist():
                if entry.filename == meta:
                    output.writestr(entry, ET.tostring(root, encoding="utf-8", xml_declaration=True))
                else:
                    with archive.open(entry) as source, output.open(copy(entry), "w") as dest:
                        shutil.copyfileobj(source, dest)
        return code, result.getvalue(), warning


def slice_model(executable, profiles, data, fields):
    with TemporaryDirectory(prefix="webcad-") as directory:
        work = Path(directory)
        (work / "model.stl").write_bytes(place_stl(data, fields["printer"]))
        try:
            model_id = write_profiles(profiles, work, fields)
        except (OSError, ValueError, KeyError, IndexError, TypeError, AttributeError):
            raise Problem("Check OrcaSlicer’s Bambu Lab profiles or use --profiles to locate them.", 503)
        args = [executable, "--datadir", str(work / "settings"), "--load-settings", "machine.json;process.json",
                "--load-filaments", "filament.json", "--arrange", "0", "--orient", "0", "--slice", "1",
                "--export-3mf", "job.gcode.3mf", "--outputdir", directory, "model.stl"]
        try:
            subprocess.run(args, cwd=work, timeout=180, check=True, stdin=subprocess.DEVNULL,
                           stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
            job = work / "job.gcode.3mf"
            if job.stat().st_size > MAX_OUTPUT:
                raise Problem("The sliced file exceeds 128 MB. Try a larger layer height.", 413)
            return read_job(job, fields["printer"], model_id)
        except subprocess.TimeoutExpired:
            raise Problem("OrcaSlicer took longer than 3 minutes. Try a simpler model.", 504)
        except (OSError, subprocess.CalledProcessError, KeyError, zipfile.BadZipFile, ET.ParseError):
            raise Problem("OrcaSlicer could not slice this model. Check the STL and settings in OrcaSlicer.", 422)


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
    def __init__(self, executable, profiles, port=PORT):
        self.executable, self.profiles = executable, profiles
        self.jobs = {}
        self.busy = threading.Lock()
        super().__init__((HOST, port), Request)

    def handle_error(self, request, client_address):
        # Never log request details or FTP replies.
        print("WebCAD could not complete a request.", file=sys.stderr)


class Request(BaseHTTPRequestHandler):
    timeout = 20

    def log_message(self, *args):
        pass

    def reply(self, status, data, content_type="application/json", job_id=None, warning=None):
        if isinstance(data, dict):
            data = json.dumps(data).encode()
        self.send_response(status)
        if getattr(self, "origin", None):
            self.send_header("Access-Control-Allow-Origin", self.origin)
            self.send_header("Access-Control-Expose-Headers", "X-Job-Id, X-Print-Warning")
            self.send_header("Access-Control-Allow-Methods", "GET, POST")
            self.send_header("Access-Control-Allow-Headers", "Content-Type, X-WebCAD")
            self.send_header("Access-Control-Allow-Private-Network", "true")
        if job_id:
            self.send_header("X-Job-Id", job_id)
        if warning:
            self.send_header("X-Print-Warning", warning)
        self.send_header("Cache-Control", "no-store")
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Content-Type", content_type)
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
                or not re.fullmatch("[0-9]{1,8}", length) or not 0 < int(length) <= limit):
            raise Problem("Invalid request size.", 413)
        data = self.rfile.read(int(length))
        if len(data) != int(length):
            raise Problem("Incomplete upload.")
        return data

    def job(self, job_id):
        key = (self.origin, job_id)
        if key not in self.server.jobs:
            raise Problem("This job is no longer available. Slice the model again.", 404)
        return self.server.jobs[key]

    def dispatch(self):
        path, _, query = self.path.partition("?")
        if self.command == "GET" and path.startswith("/job/") and not query:
            self.reply(200, self.job(path[5:]), "application/octet-stream")
        elif self.command == "POST" and path == "/slice":
            fields = settings(query)
            data = self.body("application/octet-stream", MAX_STL)
            code, job, warning = slice_model(self.server.executable, self.server.profiles, data, fields)
            job_id = secrets.token_hex(24)
            jobs = self.server.jobs
            if len(jobs) >= 3:
                del jobs[next(iter(jobs))]
            jobs[(self.origin, job_id)] = job
            self.reply(200, code, "text/plain; charset=utf-8", job_id, warning)
        elif self.command == "POST" and path in ("/identify", "/send") and not query:
            try:
                fields = json.loads(self.body("application/json", 1024))
            except ValueError:
                raise Problem("Invalid JSON.")
            keys = {"ip"} if path == "/identify" else {"ip", "job", "code", "fingerprint"}
            if not isinstance(fields, dict) or set(fields) != keys or not all(isinstance(v, str) for v in fields.values()):
                raise Problem("Check the printer connection details.")
            if path == "/identify":
                self.reply(200, contact_printer(fields["ip"]))
            else:
                self.reply(200, contact_printer(fields["ip"], self.job(fields["job"]),
                                                fields["code"], fields["fingerprint"]))
        else:
            raise Problem("Unknown request.", 404)

    def handle_request(self):
        try:
            if (self.headers.get_all("Host") != [f"{HOST}:{self.server.server_port}"]
                    or len(self.headers.get_all("Origin", [])) != 1 or self.headers["Origin"] not in ORIGINS):
                raise Problem("Open the slicer at webcad.dev.", 403)
            self.origin = self.headers["Origin"]
            if self.command == "OPTIONS":
                self.reply(204, b"")
                return
            if self.headers.get_all("X-WebCAD") != ["slicer-v1"]:
                raise Problem("Missing WebCAD header.", 403)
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
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--orca", type=Path, help="Path to the OrcaSlicer executable")
    parser.add_argument("--profiles", type=Path, help="Path to OrcaSlicer’s profiles/BBL directory")
    args = parser.parse_args()
    if sys.platform == "darwin":
        default = "/Applications/OrcaSlicer.app/Contents/MacOS/OrcaSlicer"
    elif sys.platform == "win32":
        default = Path(os.environ.get("ProgramFiles", "C:/Program Files")) / "OrcaSlicer/OrcaSlicer.exe"
    else:
        default = shutil.which("orca-slicer") or shutil.which("OrcaSlicer") or "/usr/bin/orca-slicer"
    executable = (args.orca or Path(default)).expanduser().resolve()
    root = executable.parent
    locations = [root.parent / "Resources", root / "resources", root.parent / "share/OrcaSlicer/resources",
                 root.parent / "share/orca-slicer/resources", root.parent / "share/OrcaSlicer"]
    profiles = args.profiles or next((p / "profiles/BBL" for p in locations if (p / "profiles/BBL").is_dir()), None)
    if not executable.is_file() or not profiles or not profiles.is_dir():
        parser.error("Install OrcaSlicer or specify --orca and --profiles.")
    with Helper(executable, profiles.resolve()) as server:
        print(f"WebCAD Slicer is ready at http://{HOST}:{PORT}. Press Ctrl+C to stop.", flush=True)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass


if __name__ == "__main__":
    main()
