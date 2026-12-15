(function(){"use strict";const fn=o=>o/4294967296|0,hn=o=>o>>>0;function dn(o,n,t,s){const u=fn(t),c=hn(t);o.setUint32(n,s?c:u,s),o.setUint32(n+4,s?u:c,s)}function ht(o){return o instanceof Uint8Array||ArrayBuffer.isView(o)&&o.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in o&&o.BYTES_PER_ELEMENT===1}const sr=o=>o?`"${o}" `:"";function Zr(o,n=""){if(typeof o!="number")throw new TypeError(sr(n)+"expected number, got "+typeof o);if(!Number.isSafeInteger(o)||o<0)throw new RangeError(sr(n)+"expected integer >= 0, got "+o);return o}function pn(o,n=""){if(typeof o!="boolean")throw new TypeError(sr(n)+"expected boolean, got type="+typeof o);return o}function Yr(o,n,t=""){if(ht(o)&&n===void 0)return o;const s=ht(o),u="",c=s?`length=${o.length}`:`type=${typeof o}`,h=sr(t)+"expected Uint8Array"+u+", got "+c;throw s?new RangeError(h):new TypeError(h)}function dt(o,n=!0){if(n!==!0&&n!==!1)throw new TypeError('"checkFinished" expected boolean, got type='+typeof n);if(o.destroyed)throw new Error("hash was destroyed");if(n&&o.finished)throw new Error("digest() was already called")}function vn(o,n){Yr(o,void 0,"output");const t=n.outputLen;if(!(o.length>=t))throw new RangeError('"output" expected length >= '+t)}function pt(o){return new DataView(o.buffer,o.byteOffset,o.byteLength)}const mn=typeof Uint8Array.from([]).toHex=="function"&&typeof Uint8Array.fromHex=="function",Mn=Array.from({length:256},(o,n)=>n.toString(16).padStart(2,"0"));function gn(o){if(Yr(o),mn)return o.toHex();const n=[];let t="";for(const s of o)n.push(Mn[s]),n.length===4096&&(t+=n.join(""),n.length=0);return t+n.join("")}function yn(o,n,t){const s=n(void 0);return o.outputLen=s.outputLen,o.blockLen=s.blockLen,o.canXOF=s.canXOF,o.create=u=>n(u),Object.freeze(o)}function _n(o,n){return yn((s,u)=>{const c=o(u);try{return c.update(s).digest()}catch(h){throw c.destroy(),h}},o)}class Gn{blockLen;outputLen;canXOF=!1;padOffset;isLE;buffer;view;finished=!1;length=0;pos=0;destroyed=!1;constructor(n,t,s,u){Zr(n,"blockLen"),Zr(t,"outputLen"),Zr(s,"padOffset"),pn(u,"isLE"),this.blockLen=n,this.outputLen=t,this.padOffset=s,this.isLE=u,this.buffer=new Uint8Array(n),this.view=pt(this.buffer)}update(n){dt(this),Yr(n);const{view:t,buffer:s,blockLen:u}=this,c=n.length;let h=!1;for(let p=0;p<c;){const g=Math.min(u-this.pos,c-p);if(g===u){if(c-p<2*u&&n.byteLength-p>=u){s.set(c===u?n:n.subarray(p,p+u)),this.process(t,0),s.fill(0),p+=u,h=!0;continue}const b=pt(n);for(;u<=c-p;p+=u)this.process(b,p);h=!0;continue}s.set(p===0&&g===c?n:n.subarray(p,p+g),this.pos),this.pos+=g,p+=g,this.pos===u&&(this.process(t,0),this.pos=0,h=!0)}return this.length+=n.length,h&&this.roundClean(),this}digestInto(n){dt(this),vn(n,this),this.finished=!0;const{buffer:t,view:s,blockLen:u,isLE:c}=this;let{pos:h}=this;t[h++]=128,t.fill(0,h),this.padOffset>u-h&&(this.process(s,0),t.fill(0)),dn(s,u-8,this.length*8,c),this.process(s,0),this.roundClean();const p=this.outputLen,g=p/4,b=this.get();if(p%4||g>b.length)throw new Error("invalid outputLen");for(let G=0,_=0;G<g;G++,_+=4){const $=b[G];c?(n[_]=$,n[_+1]=$>>>8,n[_+2]=$>>>16,n[_+3]=$>>>24):(n[_]=$>>>24,n[_+1]=$>>>16,n[_+2]=$>>>8,n[_+3]=$)}}digest(){const{buffer:n,outputLen:t}=this;this.digestInto(n);const s=n.slice(0,t);return this.destroy(),s}_cloneIntoMeta(n){const{buffer:t,length:s,finished:u,destroyed:c,pos:h}=this;return n.destroyed=c,n.finished=u,n.length=s,n.pos=h,h&&n.buffer.set(t),n}clone(){return this._cloneInto()}}const Sn=Uint32Array.from([1732584193,4023233417,2562383102,271733878,3285377520]),Fn=Math.pow(2,32),ye=Int32Array.from({length:64},(o,n)=>Math.floor(Fn*Math.abs(Math.sin(n+1)))),lr=(o,n,t,s,u,c)=>{const h=(o+u|0)+(s^n&(t^s))|0;return n+(h<<c|h>>>32-c)|0},ur=(o,n,t,s,u,c)=>{const h=(o+u|0)+(n&s^t&~s)|0;return n+(h<<c|h>>>32-c)|0},cr=(o,n,t,s,u,c)=>{const h=(o+u|0)+(n^(t^s))|0;return n+(h<<c|h>>>32-c)|0},fr=(o,n,t,s,u,c)=>{const h=(o+u|0)+(t^(n|~s))|0;return n+(h<<c|h>>>32-c)|0},hr=Sn.slice(0,4),pe=new Int32Array(new ArrayBuffer(64));class wn extends Gn{A=hr[0]|0;B=hr[1]|0;C=hr[2]|0;D=hr[3]|0;constructor(){super(64,16,8,!0)}get(){const{A:n,B:t,C:s,D:u}=this;return[n,t,s,u]}set(n,t,s,u){this.A=n|0,this.B=t|0,this.C=s|0,this.D=u|0}_cloneInto(n){return(n||=new this.constructor).set(...this.get()),this._cloneIntoMeta(n)}process(n,t){for(let p=0;p<16;p++,t+=4)pe[p]=n.getInt32(t,!0);let{A:s,B:u,C:c,D:h}=this;for(let p=0;p<16;p+=4)s=lr(s,u,c,h,ye[p]+pe[p]|0,7),h=lr(h,s,u,c,ye[p+1]+pe[p+1]|0,12),c=lr(c,h,s,u,ye[p+2]+pe[p+2]|0,17),u=lr(u,c,h,s,ye[p+3]+pe[p+3]|0,22);for(let p=16;p<32;p+=4)s=ur(s,u,c,h,ye[p]+pe[5*p+1&15]|0,5),h=ur(h,s,u,c,ye[p+1]+pe[5*(p+1)+1&15]|0,9),c=ur(c,h,s,u,ye[p+2]+pe[5*(p+2)+1&15]|0,14),u=ur(u,c,h,s,ye[p+3]+pe[5*(p+3)+1&15]|0,20);for(let p=32;p<48;p+=4)s=cr(s,u,c,h,ye[p]+pe[3*p+5&15]|0,4),h=cr(h,s,u,c,ye[p+1]+pe[3*(p+1)+5&15]|0,11),c=cr(c,h,s,u,ye[p+2]+pe[3*(p+2)+5&15]|0,16),u=cr(u,c,h,s,ye[p+3]+pe[3*(p+3)+5&15]|0,23);for(let p=48;p<64;p+=4)s=fr(s,u,c,h,ye[p]+pe[7*p&15]|0,6),h=fr(h,s,u,c,ye[p+1]+pe[7*(p+1)&15]|0,10),c=fr(c,h,s,u,ye[p+2]+pe[7*(p+2)&15]|0,15),u=fr(u,c,h,s,ye[p+3]+pe[7*(p+3)&15]|0,21);this.set(s+this.A|0,u+this.B|0,c+this.C|0,h+this.D|0)}roundClean(){for(let n=0;n<16;n++)pe[n]=0}destroy(){this.destroyed=!0,this.set(0,0,0,0),this.buffer.fill(0)}}const bn=_n(()=>new wn);var _e=Uint8Array,Se=Uint16Array,Br=Int32Array,Rr=new _e([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),kr=new _e([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),vt=new _e([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),mt=function(o,n){for(var t=new Se(31),s=0;s<31;++s)t[s]=n+=1<<o[s-1];for(var u=new Br(t[30]),s=1;s<30;++s)for(var c=t[s];c<t[s+1];++c)u[c]=c-t[s]<<5|s;return{b:t,r:u}},Mt=mt(Rr,2),$n=Mt.b,Ir=Mt.r;$n[28]=258,Ir[258]=28;for(var Pn=mt(kr,0),gt=Pn.r,Dr=new Se(32768),se=0;se<32768;++se){var Ce=(se&43690)>>1|(se&21845)<<1;Ce=(Ce&52428)>>2|(Ce&13107)<<2,Ce=(Ce&61680)>>4|(Ce&3855)<<4,Dr[se]=((Ce&65280)>>8|(Ce&255)<<8)>>1}for(var Le=(function(o,n,t){for(var s=o.length,u=0,c=new Se(n);u<s;++u)o[u]&&++c[o[u]-1];var h=new Se(n);for(u=1;u<n;++u)h[u]=h[u-1]+c[u-1]<<1;var p;if(t){p=new Se(1<<n);var g=15-n;for(u=0;u<s;++u)if(o[u])for(var b=u<<4|o[u],G=n-o[u],_=h[o[u]-1]++<<G,$=_|(1<<G)-1;_<=$;++_)p[Dr[_]>>g]=b}else for(p=new Se(s),u=0;u<s;++u)o[u]&&(p[u]=Dr[h[o[u]-1]++]>>15-o[u]);return p}),Be=new _e(288),se=0;se<144;++se)Be[se]=8;for(var se=144;se<256;++se)Be[se]=9;for(var se=256;se<280;++se)Be[se]=7;for(var se=280;se<288;++se)Be[se]=8;for(var dr=new _e(32),se=0;se<32;++se)dr[se]=5;var En=Le(Be,9,0),Tn=Le(dr,5,0),yt=function(o){return(o+7)/8|0},_t=function(o,n,t){return(t==null||t>o.length)&&(t=o.length),new _e(o.subarray(n,t))},Xn=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],pr=function(o,n,t){var s=new Error(n||Xn[o]);if(s.code=o,Error.captureStackTrace&&Error.captureStackTrace(s,pr),!t)throw s;return s},Xe=function(o,n,t){t<<=n&7;var s=n/8|0;o[s]|=t,o[s+1]|=t>>8},He=function(o,n,t){t<<=n&7;var s=n/8|0;o[s]|=t,o[s+1]|=t>>8,o[s+2]|=t>>16},jr=function(o,n){for(var t=[],s=0;s<o.length;++s)o[s]&&t.push({s,f:o[s]});var u=t.length,c=t.slice();if(!u)return{t:wt,l:0};if(u==1){var h=new _e(t[0].s+1);return h[t[0].s]=1,{t:h,l:1}}t.sort(function(O,ee){return O.f-ee.f}),t.push({s:-1,f:25001});var p=t[0],g=t[1],b=0,G=1,_=2;for(t[0]={s:-1,f:p.f+g.f,l:p,r:g};G!=u-1;)p=t[t[b].f<t[_].f?b++:_++],g=t[b!=G&&t[b].f<t[_].f?b++:_++],t[G++]={s:-1,f:p.f+g.f,l:p,r:g};for(var $=c[0].s,s=1;s<u;++s)c[s].s>$&&($=c[s].s);var A=new Se($+1),Z=Nr(t[G-1],A,0);if(Z>n){var s=0,Y=0,B=Z-n,j=1<<B;for(c.sort(function(ee,Q){return A[Q.s]-A[ee.s]||ee.f-Q.f});s<u;++s){var J=c[s].s;if(A[J]>n)Y+=j-(1<<Z-A[J]),A[J]=n;else break}for(Y>>=B;Y>0;){var U=c[s].s;A[U]<n?Y-=1<<n-A[U]++-1:++s}for(;s>=0&&Y;--s){var I=c[s].s;A[I]==n&&(--A[I],++Y)}Z=n}return{t:new _e(A),l:Z}},Nr=function(o,n,t){return o.s==-1?Math.max(Nr(o.l,n,t+1),Nr(o.r,n,t+1)):n[o.s]=t},Gt=function(o){for(var n=o.length;n&&!o[--n];);for(var t=new Se(++n),s=0,u=o[0],c=1,h=function(g){t[s++]=g},p=1;p<=n;++p)if(o[p]==u&&p!=n)++c;else{if(!u&&c>2){for(;c>138;c-=138)h(32754);c>2&&(h(c>10?c-11<<5|28690:c-3<<5|12305),c=0)}else if(c>3){for(h(u),--c;c>6;c-=6)h(8304);c>2&&(h(c-3<<5|8208),c=0)}for(;c--;)h(u);c=1,u=o[p]}return{c:t.subarray(0,s),n}},Je=function(o,n){for(var t=0,s=0;s<n.length;++s)t+=o[s]*n[s];return t},St=function(o,n,t){var s=t.length,u=yt(n+2);o[u]=s&255,o[u+1]=s>>8,o[u+2]=o[u]^255,o[u+3]=o[u+1]^255;for(var c=0;c<s;++c)o[u+c+4]=t[c];return(u+4+s)*8},Ft=function(o,n,t,s,u,c,h,p,g,b,G){Xe(n,G++,t),++u[256];for(var _=jr(u,15),$=_.t,A=_.l,Z=jr(c,15),Y=Z.t,B=Z.l,j=Gt($),J=j.c,U=j.n,I=Gt(Y),O=I.c,ee=I.n,Q=new Se(19),C=0;C<J.length;++C)++Q[J[C]&31];for(var C=0;C<O.length;++C)++Q[O[C]&31];for(var P=jr(Q,7),q=P.t,k=P.l,re=19;re>4&&!q[vt[re-1]];--re);var L=b+5<<3,fe=Je(u,Be)+Je(c,dr)+h,N=Je(u,$)+Je(c,Y)+h+14+3*re+Je(Q,q)+2*Q[16]+3*Q[17]+7*Q[18];if(g>=0&&L<=fe&&L<=N)return St(n,G,o.subarray(g,g+b));var le,K,ie,V;if(Xe(n,G,1+(N<fe)),G+=2,N<fe){le=Le($,A,0),K=$,ie=Le(Y,B,0),V=Y;var te=Le(q,k,0);Xe(n,G,U-257),Xe(n,G+5,ee-1),Xe(n,G+10,re-4),G+=14;for(var C=0;C<re;++C)Xe(n,G+3*C,q[vt[C]]);G+=3*re;for(var ge=[J,O],Pe=0;Pe<2;++Pe)for(var be=ge[Pe],C=0;C<be.length;++C){var Fe=be[C]&31;Xe(n,G,te[Fe]),G+=q[Fe],Fe>15&&(Xe(n,G,be[C]>>5&127),G+=be[C]>>12)}}else le=En,K=Be,ie=Tn,V=dr;for(var C=0;C<p;++C){var ve=s[C];if(ve>255){var Fe=ve>>18&31;He(n,G,le[Fe+257]),G+=K[Fe+257],Fe>7&&(Xe(n,G,ve>>23&31),G+=Rr[Fe]);var xe=ve&31;He(n,G,ie[xe]),G+=V[xe],xe>3&&(He(n,G,ve>>5&8191),G+=kr[xe])}else He(n,G,le[ve]),G+=K[ve]}return He(n,G,le[256]),G+K[256]},An=new Br([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),wt=new _e(0),Cn=function(o,n,t,s,u,c){var h=c.z||o.length,p=new _e(s+h+5*(1+Math.ceil(h/7e3))+u),g=p.subarray(s,p.length-u),b=c.l,G=(c.r||0)&7;if(n){G&&(g[0]=c.r>>3);for(var _=An[n-1],$=_>>13,A=_&8191,Z=(1<<t)-1,Y=c.p||new Se(32768),B=c.h||new Se(Z+1),j=Math.ceil(t/3),J=2*j,U=function(Ee){return(o[Ee]^o[Ee+1]<<j^o[Ee+2]<<J)&Z},I=new Br(25e3),O=new Se(288),ee=new Se(32),Q=0,C=0,P=c.i||0,q=0,k=c.w||0,re=0;P+2<h;++P){var L=U(P),fe=P&32767,N=B[L];if(Y[fe]=N,B[L]=fe,k<=P){var le=h-P;if((Q>7e3||q>24576)&&(le>423||!b)){G=Ft(o,g,0,I,O,ee,C,q,re,P-re,G),q=Q=C=0,re=P;for(var K=0;K<286;++K)O[K]=0;for(var K=0;K<30;++K)ee[K]=0}var ie=2,V=0,te=A,ge=fe-N&32767;if(le>2&&L==U(P-ge))for(var Pe=Math.min($,le)-1,be=Math.min(32767,P),Fe=Math.min(258,le);ge<=be&&--te&&fe!=N;){if(o[P+ie]==o[P+ie-ge]){for(var ve=0;ve<Fe&&o[P+ve]==o[P+ve-ge];++ve);if(ve>ie){if(ie=ve,V=ge,ve>Pe)break;for(var xe=Math.min(ge,ve-2),Gr=0,K=0;K<xe;++K){var Oe=P-ge+K&32767,Sr=Y[Oe],Fr=Oe-Sr&32767;Fr>Gr&&(Gr=Fr,N=Oe)}}}fe=N,N=Y[fe],ge+=fe-N&32767}if(V){I[q++]=268435456|Ir[ie]<<18|gt[V];var rr=Ir[ie]&31,wr=gt[V]&31;C+=Rr[rr]+kr[wr],++O[257+rr],++ee[wr],k=P+ie,++Q}else I[q++]=o[P],++O[o[P]]}}for(P=Math.max(P,k);P<h;++P)I[q++]=o[P],++O[o[P]];G=Ft(o,g,b,I,O,ee,C,q,re,P-re,G),b||(c.r=G&7|g[G/8|0]<<3,G-=7,c.h=B,c.p=Y,c.i=P,c.w=k)}else{for(var P=c.w||0;P<h+b;P+=65535){var me=P+65535;me>=h&&(g[G/8|0]=b,me=h),G=St(g,G+1,o.subarray(P,me))}c.i=h}return _t(p,0,s+yt(G)+u)},xn=(function(){for(var o=new Int32Array(256),n=0;n<256;++n){for(var t=n,s=9;--s;)t=(t&1&&-306674912)^t>>>1;o[n]=t}return o})(),Wn=function(){var o=-1;return{p:function(n){for(var t=o,s=0;s<n.length;++s)t=xn[t&255^n[s]]^t>>>8;o=t},d:function(){return~o}}},Zn=function(o,n,t,s,u){if(!u&&(u={l:1},n.dictionary)){var c=n.dictionary.subarray(-32768),h=new _e(c.length+o.length);h.set(c),h.set(o,c.length),o=h,u.w=c.length}return Cn(o,n.level==null?6:n.level,n.mem==null?u.l?Math.ceil(Math.max(8,Math.min(13,Math.log(o.length)))*1.5):20:12+n.mem,t,s,u)},bt=function(o,n){var t={};for(var s in o)t[s]=o[s];for(var s in n)t[s]=n[s];return t},Me=function(o,n,t){for(;t;++n)o[n]=t,t>>>=8};function Yn(o,n){return Zn(o,n||{},0,0)}var $t=function(o,n,t,s){for(var u in o){var c=o[u],h=n+u,p=s;Array.isArray(c)&&(p=bt(s,c[1]),c=c[0]),c instanceof _e?t[h]=[c,p]:(t[h+="/"]=[new _e(0),p],$t(c,h,t,s))}},Pt=typeof TextEncoder<"u"&&new TextEncoder,Bn=typeof TextDecoder<"u"&&new TextDecoder,Rn=0;try{Bn.decode(wt,{stream:!0}),Rn=1}catch{}function we(o,n){var t;if(Pt)return Pt.encode(o);for(var s=o.length,u=new _e(o.length+(o.length>>1)),c=0,h=function(b){u[c++]=b},t=0;t<s;++t){if(c+5>u.length){var p=new _e(c+8+(s-t<<1));p.set(u),u=p}var g=o.charCodeAt(t);g<128||n?h(g):g<2048?(h(192|g>>6),h(128|g&63)):g>55295&&g<57344?(g=65536+(g&1047552)|o.charCodeAt(++t)&1023,h(240|g>>18),h(128|g>>12&63),h(128|g>>6&63),h(128|g&63)):(h(224|g>>12),h(128|g>>6&63),h(128|g&63))}return _t(u,0,c)}var Ur=function(o){var n=0;if(o)for(var t in o){var s=o[t].length;s>65535&&pr(9),n+=s+4}return n},Et=function(o,n,t,s,u,c,h,p){var g=s.length,b=t.extra,G=p&&p.length,_=Ur(b);Me(o,n,h!=null?33639248:67324752),n+=4,h!=null&&(o[n++]=20,o[n++]=t.os),o[n]=20,n+=2,o[n++]=t.flag<<1|(c<0&&8),o[n++]=u&&8,o[n++]=t.compression&255,o[n++]=t.compression>>8;var $=new Date(t.mtime==null?Date.now():t.mtime),A=$.getFullYear()-1980;if((A<0||A>119)&&pr(10),Me(o,n,A<<25|$.getMonth()+1<<21|$.getDate()<<16|$.getHours()<<11|$.getMinutes()<<5|$.getSeconds()>>1),n+=4,c!=-1&&(Me(o,n,t.crc),Me(o,n+4,c<0?-c-2:c),Me(o,n+8,t.size)),Me(o,n+12,g),Me(o,n+14,_),n+=16,h!=null&&(Me(o,n,G),Me(o,n+6,t.attrs),Me(o,n+10,h),n+=14),o.set(s,n),n+=g,_)for(var Z in b){var Y=b[Z],B=Y.length;Me(o,n,+Z),Me(o,n+2,B),o.set(Y,n+4),n+=4+B}return G&&(o.set(p,n),n+=G),n},kn=function(o,n,t,s,u){Me(o,n,101010256),Me(o,n+8,t),Me(o,n+10,t),Me(o,n+12,s),Me(o,n+16,u)};function In(o,n){n||(n={});var t={},s=[];$t(o,"",t,n);var u=0,c=0;for(var h in t){var p=t[h],g=p[0],b=p[1],G=b.level==0?0:8,_=we(h),$=_.length,A=b.comment,Z=A&&we(A),Y=Z&&Z.length,B=Ur(b.extra);$>65535&&pr(11);var j=G?Yn(g,b):g,J=j.length,U=Wn();U.p(g),s.push(bt(b,{size:g.length,crc:U.d(),c:j,f:_,m:Z,u:$!=h.length||Z&&A.length!=Y,o:u,compression:G})),u+=30+$+B+J,c+=76+2*($+B)+(Y||0)+J}for(var I=new _e(c+22),O=u,ee=c-u,Q=0;Q<s.length;++Q){var _=s[Q];Et(I,_.o,_,_.f,_.u,_.c.length);var C=30+_.f.length+Ur(_.extra);I.set(_.c,_.o+C),Et(I,u,_,_.f,_.u,_.c.length,_.o,_.m),u+=16+C+(_.m?_.m.length:0)}return kn(I,u,s.length,ee,O),I}const vr={"PLA Basic":{nozzle:220,bed:60,density:1.26,fan:255,wallSpeed:35,fillSpeed:45,retraction:.8,retractSpeed:30},"PETG HF":{nozzle:240,bed:70,density:1.28,fan:102,wallSpeed:32,fillSpeed:40,retraction:.8,retractSpeed:30},"TPU 95A HF":{nozzle:230,bed:35,density:1.22,fan:255,wallSpeed:20,fillSpeed:25,retraction:.6,retractSpeed:10},ABS:{nozzle:245,bed:95,density:1.04,fan:0,wallSpeed:32,fillSpeed:40,retraction:.8,retractSpeed:30}},Dn=["Generic Marlin","A1 mini","A1","P1S","X1 Carbon"],jn=[.12,.16,.2,.24,.28],Ue=.42,Nn=Object.keys(vr),Un={printer:"Generic Marlin",filament:"PLA Basic",layer:.2,walls:2,infill:15,supports:!1};function Ke(o){return o==="Generic Marlin"?o:"Bambu Lab "+o}function zn(o,n){return n!=="ABS"||o!=="A1"&&o!=="A1 mini"}function zr(o){const n=o;return!!n&&Dn.includes(n.printer)&&Nn.includes(n.filament)&&zn(n.printer,n.filament)&&jn.includes(n.layer)&&Number.isInteger(n.walls)&&n.walls>=1&&n.walls<=6&&Number.isInteger(n.infill)&&n.infill>=0&&n.infill<=100&&typeof n.supports=="boolean"&&!(n.printer==="Generic Marlin"&&n.supports)&&Object.keys(n).length===Object.keys(Un).length}function ze(o){const n=o==="Generic Marlin"?220:o==="A1 mini"?180:256,t=o==="A1 mini"||o==="A1"?n:250,s=o==="Generic Marlin"?t:t-.5,u=[];return(o==="P1S"||o==="X1 Carbon")&&u.push({x:0,width:18,depth:28},o==="P1S"?{x:239,width:17,depth:12}:{x:0,width:n,depth:16}),{width:n,height:t,maxZ:s,reserved:u}}function Tt(o,n,t,s,u,c){const{width:h,maxZ:p,reserved:g}=ze(o),b=h/2,G=b-4;return n>=-G&&t>=-G&&s<=G&&u<=G&&c<=p&&!g.some(_=>t+b<_.depth&&s+b>=_.x&&n+b<_.x+_.width)}function Or({filament:o,printer:n}){if(n==="Generic Marlin")return vr[o];const t=n==="A1"||n==="A1 mini";switch(o){case"PLA Basic":return{nozzle:220,bed:t?65:55};case"PETG HF":return{nozzle:t?240:245,bed:70};case"TPU 95A HF":return{nozzle:230,bed:n==="A1"?45:n==="A1 mini"?30:35};case"ABS":return{nozzle:270,bed:90}}}function Vr(o){if(o.printer!=="Generic Marlin"){if(o.filament==="PETG HF")return 230;if(o.filament==="ABS")return 260}return Or(o).nozzle}function Xt(o){const{printer:n,filament:t}=o,s=vr[t];if(n==="Generic Marlin")return{...s,flow:1,fanAfter:2};const u=n==="A1"||n==="A1 mini",c={"PLA Basic":{flow:.98,fan:u?179:255,fanAfter:1},"PETG HF":{flow:u?.94:.95,fan:u?102:77,fanAfter:3},"TPU 95A HF":{flow:1,fan:255,fanAfter:1},ABS:{flow:.95,fan:26,fanAfter:3}};return{...s,...Or(o),...c[t],retraction:.8}}const On={"A1 mini":"N1",A1:"N2S",P1S:"C12","X1 Carbon":"BL-P001"},At={"PLA Basic":"GFA00","PETG HF":"GFG02","TPU 95A HF":"GFU00",ABS:"GFB00"},Lr="#F2754E",mr="Metadata/plate_1.gcode",Ct=128*1024*1024,xt="The 3MF exceeds 128 MiB. Try a simpler model or a larger layer height.",Qe='<?xml version="1.0" encoding="UTF-8"?>',Wt="http://schemas.bambulab.com/package/2021";function Zt(o,n){return we(`${Qe}
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
 <Relationship Target="/${o}" Id="rel-1" Type="${n}"/>
</Relationships>`)}function Vn({positions:o,triangles:n},t){const s=[];function u(){s.push(c.join(`
`)),c.length=0}const c=[`${Qe}
<model unit="millimeter" xml:lang="en-US" xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02" xmlns:BambuStudio="${Wt}">
 <metadata name="Application">BambuStudio-2.3.1+WebCAD</metadata>
 <metadata name="BambuStudio:3mfVersion">1</metadata>
 <metadata name="Description">Sliced with WebCAD.</metadata>
 <resources><object id="1" type="model"><mesh><vertices>`];for(let h=0;h<o.length;h+=3)c.push(`<vertex x="${o[h]}" y="${o[h+1]}" z="${o[h+2]}"/>`),c.length>=8192&&u();c.push("</vertices><triangles>");for(let h=0;h<n.length;h+=3)c.push(`<triangle v1="${n[h]}" v2="${n[h+1]}" v3="${n[h+2]}"/>`),c.length>=8192&&u();return c.push(`</triangles></mesh></object></resources>
 <build><item objectid="1" transform="1 0 0 0 1 0 0 0 1 ${t} ${t} 0" printable="1"/></build>
</model>`),u(),we(s.join(`
`))}function Ln({deposition:o,layers:n}){const{z:t,deposition:[s,u]}=n[0];let c=1/0,h=1/0,p=-1/0,g=-1/0,b=0;for(let A=s*3;A<u*3;A+=6){const Z=o[A],Y=-o[A+2],B=o[A+3],j=-o[A+5];c=Math.min(c,Z,B),h=Math.min(h,Y,j),p=Math.max(p,Z,B),g=Math.max(g,Y,j),b+=Math.hypot(B-Z,j-Y)}const G=Ue/2,_=[c-G,h-G,p+G,g+G].map(A=>Number(A.toFixed(3))),$=b*(Ue-t*(1-Math.PI/4));return we(JSON.stringify({version:2,bbox_all:_,bbox_objects:[{id:1,name:"model.stl",bbox:_,area:$,layer_height:t}],bed_type:"textured_plate",filament_colors:[Lr],filament_ids:[0],first_extruder:0,is_seq_print:!1,nozzle_diameter:.4}))}function Hn(o,n,t){const{printer:s,filament:u,layer:c,walls:h,infill:p,supports:g}=o,{nozzle:b,bed:G,density:_,flow:$}=Xt(o),A=s==="A1 mini"?"A1M":s==="A1"?"A1":s==="P1S"&&u==="TPU 95A HF"?"P1S":"X1C";return we(JSON.stringify({name:"project_settings",printer_model:Ke(s),printer_variant:"0.4",printer_technology:"FFF",printer_settings_id:Ke(s)+" 0.4 nozzle",nozzle_diameter:["0.4"],printable_area:["0x0",`${n}x0`,`${n}x${n}`,`0x${n}`],printable_height:String(t),curr_bed_type:"Textured PEI Plate",textured_plate_temp:[String(G)],textured_plate_temp_initial_layer:[String(G)],nozzle_temperature:[String(b)],nozzle_temperature_initial_layer:[String(Vr(o))],filament_settings_id:[`Bambu ${u} @BBL ${A}`],filament_ids:[At[u]],filament_type:[u.split(" ")[0]],filament_density:[String(_)],filament_flow_ratio:[String($)],filament_diameter:["1.75"],filament_colour:[Lr],use_relative_e_distances:"1",print_settings_id:`WebCAD ${c}mm`,layer_height:String(c),initial_layer_print_height:String(c),wall_loops:String(h),sparse_infill_density:p+"%",sparse_infill_pattern:"rectilinear",enable_support:g?"1":"0"}))}function Jn(o,n,t,{grams:s,time:u}){const c=/^; filament used \[mm\] = ([\d.]+)/m.exec(t)?.[1];if(!c||!s||!u)throw new Error("The print estimate is missing.");const h=Number(/(\d+)h/.exec(u)?.[1]??0)*3600+Number(/(\d+)m/.exec(u)?.[1]??0)*60+Number(/(\d+)s/.exec(u)?.[1]??0);return we(`${Qe}
<config>
 <header><header_item key="X-BBL-Client-Type" value="slicer"/></header>
 <plate>
  <metadata key="index" value="1"/>
  <metadata key="printer_model_id" value="${o}"/>
  <metadata key="nozzle_diameters" value="0.4"/>
  <metadata key="timelapse_type" value="0"/>
  <metadata key="prediction" value="${h}"/>
  <metadata key="weight" value="${s}"/>
  <metadata key="outside" value="false"/>
  <metadata key="support_used" value="${t.includes("; FEATURE: Support")}"/>
  <metadata key="label_object_enabled" value="false"/>
  <metadata key="filament_maps" value="1"/>
  <filament id="1" tray_info_idx="${At[n]}" type="${n.split(" ")[0]}" color="${Lr}" used_m="${Number(c)/1e3}" used_g="${s}"/>
 </plate>
</config>`)}function Kn(o,n,t,s){const{printer:u,filament:c}=n,h=t.slice(0,4096).split(`
`);if(!zr(n)||u==="Generic Marlin"||!h.includes("; printer_model = "+Ke(u))||!h.includes("; filament_settings_id = Bambu "+c))throw new Error("The sliced job doesn’t match the selected printer or filament.");const p=we(t),{width:g,height:b}=ze(u),G={"[Content_Types].xml":we(`${Qe}
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
 <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
 <Default Extension="model" ContentType="application/vnd.ms-package.3dmanufacturing-3dmodel+xml"/>
 <Default Extension="config" ContentType="application/xml"/>
 <Default Extension="json" ContentType="application/json"/>
 <Default Extension="gcode" ContentType="text/x.gcode"/>
 <Default Extension="md5" ContentType="text/plain"/>
 <Override PartName="/Metadata/project_settings.config" ContentType="application/json"/>
</Types>`),"_rels/.rels":Zt("3D/3dmodel.model","http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"),"3D/3dmodel.model":Vn(o,g/2),"Metadata/plate_1.json":Ln(s.path),"Metadata/project_settings.config":Hn(n,g,b),"Metadata/model_settings.config":we(`${Qe}
<config>
 <object id="1">
  <metadata key="name" value="model.stl"/>
  <metadata key="extruder" value="1"/>
  <part id="1" subtype="normal_part"><metadata key="name" value="model.stl"/></part>
 </object>
 <plate>
  <metadata key="plater_id" value="1"/>
  <metadata key="locked" value="false"/>
  <metadata key="filament_maps" value="1"/>
  <metadata key="gcode_file" value="${mr}"/>
  <model_instance>
   <metadata key="object_id" value="1"/>
   <metadata key="instance_id" value="0"/>
   <metadata key="identify_id" value="1"/>
  </model_instance>
 </plate>
</config>`),"Metadata/_rels/model_settings.config.rels":Zt(mr,Wt+"/gcode"),"Metadata/slice_info.config":Jn(On[u],c,t,s),[mr+".md5"]:we(gn(bn(p)).toUpperCase()),[mr]:p};if(Object.values(G).reduce(($,A)=>$+A.length,0)>Ct)throw new Error(xt);const _=In(G,{level:1});if(_.length>Ct)throw new Error(xt);return new Blob([_.buffer],{type:"model/3mf"})}const Qn=/([A-Z])\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+))/gi,Mr=1e-4,gr=2*Math.PI,qn=2e6;function Yt(o,n,t){const u=((t?o-n:n-o)%gr+gr)%gr;return u<1e-10?gr:u}function e0(o,n,t,s,u){if(t.I!==void 0||t.J!==void 0)return[o[0]+(t.I??0)*s,o[1]+(t.J??0)*s];if(t.R===void 0)return null;const c=Math.abs(t.R*s),h=n[0]-o[0],p=n[1]-o[1],g=Math.hypot(h,p);if(!g||c<g/2-Mr)return null;const b=-p/g,G=h/g,_=Math.sqrt(Math.max(0,c**2-g**2/4)),$=(o[0]+n[0])/2,A=(o[1]+n[1])/2;for(const Z of[1,-1]){const Y=$+Z*b*_,B=A+Z*G*_,j=Yt(Math.atan2(o[1]-B,o[0]-Y),Math.atan2(n[1]-B,n[0]-Y),u);if(t.R>=0?j<=Math.PI+1e-8:j>=Math.PI-1e-8)return[Y,B]}return null}function r0(o,n,t,s,u,c){const h=c?e0(o,n,t,s,u):null;if(!h)return null;const[p,g]=h,b=Math.hypot(o[0]-p,o[1]-g);if(b<=Mr||Math.abs(Math.hypot(n[0]-p,n[1]-g)-b)>Math.max(.02,b*.001))return null;const G=Math.atan2(o[1]-g,o[0]-p),_=Yt(G,Math.atan2(n[1]-g,n[0]-p),u),$=Math.ceil(Math.max(_/(Math.PI/18),_*b/2));return $>4096?null:{x:p,y:g,start:G,sweep:_,radius:b,segments:$,clockwise:u}}const qe=["X","Y","Z"];function t0(o){const n=[],t=[],s=[],u=[0,0,0];let c=[0,0,0],h=1,p=!1,g=null,b=!0;const G=new Map;let _=0,$=0,A=!1,Z=!1,Y=0;const B=J=>J.length/3,j=(J,U,I)=>{if(n.length+t.length>=qn*6)throw new Error("This toolpath exceeds two million line segments.");J.push(U[0],U[2],-U[1],I[0],I[2],-I[1])};for(const[J]of o.matchAll(/[^\r\n]+/g)){const U=J.indexOf(";"),I=U<0?"":J.slice(U+1);/^\s*(?:(?:BEFORE_)?LAYER_CHANGE|CHANGE_LAYER|LAYER\s*:\s*-?\d+)\b/i.test(I)&&(!A&&/^\s*LAYER\s*:\s*0\b/i.test(I)&&(s.length=n.length=t.length=$=Y=0),A=!0,Z=s.length>0);const O=(U<0?J:J.slice(0,U)).replace(/\([^)]*\)/g,"").split("*",1)[0],ee=[...O.matchAll(Qn)],Q=ee.findIndex(V=>V[1].toUpperCase()!=="N");if(Q<0)continue;const C=ee[Q][1].toUpperCase(),P=Number(ee[Q][2]);if(C==="N"||!Number.isInteger(P))continue;const q={};for(const[,V,te]of ee.slice(Q+1))q[V.toUpperCase()]=Number(te);if(!Object.values(q).every(Number.isFinite))throw new Error("This toolpath contains invalid coordinates.");if(C==="T"){_=P;continue}if(C==="M"){(P===82||P===83)&&(g=P===83);continue}if(C!=="G")continue;if(P===20||P===21){h=P===20?25.4:1;continue}if(P===90||P===91){p=P===91,g=null;continue}if(P===17||P===18||P===19){b=P===17;continue}if(P===28){const V=new Set(O.replace(/^\s*(?:N\d+\s*)?G\s*28/i,"").toUpperCase().match(/[XYZ]/g)??[]);c=c.map((te,ge)=>!V.size||V.has(qe[ge])?0:te);for(let te=0;te<3;te++)(!V.size||V.has(qe[te]))&&(u[te]=0);continue}if(P!==0&&P!==1&&P!==2&&P!==3&&P!==92)continue;let k=G.get(_);if(k||(k={position:0,retract:0},G.set(_,k)),P===92){for(const[V,te]of qe.entries())q[te]!==void 0&&(u[V]=c[V]-q[te]*h);q.E!==void 0&&(k.position=q.E*h);continue}let re=!1;if(q.E!==void 0){const V=g??p?k.position+q.E*h:q.E*h,te=V-k.position;k.position=V,re=te-k.retract>1e-7,k.retract=Math.max(0,k.retract-te)}const L=c.map((V,te)=>q[qe[te]]===void 0?V:q[qe[te]]*h+(p?V:u[te]));if(L.some(V=>!Number.isFinite(V)||Math.abs(V)>1e6))throw new Error("This toolpath contains coordinates outside the preview range.");const fe=P===2||P===3,N=fe?r0(c,L,q,h,P===2,b):null;if(fe&&!N){Y++,c=L;continue}if(!c.some((V,te)=>Math.abs(V-L[te])>1e-9)&&!N)continue;let K=s.at(-1);const ie=re?n:t;if(re){const V=Math.abs(c[2]-L[2])<=Mr;(!K||Z||V&&Math.abs(K.z-L[2])>Mr)&&(K={z:L[2],deposition:[B(n),B(n)],travel:[$,B(t)]},s.push(K)),Z=!1}if(N){let V=c;for(let te=1;te<=N.segments;te++){const ge=te/N.segments,Pe=N.start+(N.clockwise?-1:1)*N.sweep*ge,be=te===N.segments?L:[N.x+Math.cos(Pe)*N.radius,N.y+Math.sin(Pe)*N.radius,c[2]+(L[2]-c[2])*ge];j(ie,V,be),V=be}}else j(ie,c,L);re&&K&&(K.deposition[1]=B(n),K.travel[1]=$=B(t)),c=L}if(!n.length&&!t.length)throw new Error("This file contains no supported toolpath moves.");return s.length?s[s.length-1].travel[1]=B(t):s.push({z:c[2],deposition:[0,0],travel:[0,B(t)]}),{deposition:new Float32Array(n),travel:new Float32Array(t),layers:s,omittedArcs:Y}}function n0(o,n){const t=o.search(/^; CHANGE_LAYER\s*$/m),s=o.search(/^; filament end gcode/m);if(n&&(t<0||s<=t))throw new Error("Could not find the print layers.");const u=n?`G90
M83
`+o.slice(t,s):o,c=t0(u);if(!c.deposition.length)throw new Error("No extrusion found. Check the model and layer height.");const h=/; total estimated time:\s*([\d dhms]+)/.exec(o)?.[1].trim().replace(/^(\d{2,})m /,(g,b)=>b<60?g:Math.floor(b/60)+"h "+b%60+"m "),p=/; filament used \[g\] = ([\d.]+)/.exec(o)?.[1];return{path:c,time:h,grams:p}}async function o0(o={}){var n,t=o,s=!!globalThis.window,u=!!globalThis.WorkerGlobalScope,c=globalThis.process?.versions?.node&&globalThis.process?.type!="renderer";if(c){const{createRequire:e}=await Promise.resolve().then(function(){return _0});var h=e(self.location.href)}var p=!1;t.setup=function(){if(p)return;p=!0,t.initTBB();function e(l,d,y=(F=>F)){if(d)for(let F of d)l.push_back(y(F));return l}function r(l,d=(y=>y)){const y=[],F=l.size();for(let x=0;x<F;x++)y.push(d(l.get(x)));return y}function i(l,d=(y=>y)){const y=[],F=l.size();for(let x=0;x<F;x++){const z=l.get(x),ne=z.size(),ue=[];for(let ae=0;ae<ne;ae++)ue.push(d(z.get(ae)));y.push(ue)}return y}function a(l){return l[0].length<3&&(l=[l]),e(new t.Vector2_vec2,l,d=>e(new t.Vector_vec2,d,y=>y instanceof Array?{x:y[0],y:y[1]}:y))}function f(l){for(let d=0;d<l.size();d++)l.get(d).delete();l.delete()}function v(l){return l[0]instanceof Array?{x:l[0][0],y:l[0][1]}:typeof l[0]=="number"?{x:l[0]||0,y:l[1]||0}:l[0]}function m(l){return l[0]instanceof Array?{x:l[0][0],y:l[0][1],z:l[0][2]}:typeof l[0]=="number"?{x:l[0]||0,y:l[1]||0,z:l[2]||0}:l[0]}function M(l){return l=="EvenOdd"?0:l=="NonZero"?1:l=="Negative"?3:2}function S(l){return l=="Round"?1:l=="Miter"?2:0}const w=t.CrossSection;function E(l,d="Positive"){if(l instanceof w)return l;{const y=a(l),F=new w(y,M(d));return f(y),F}}t.CrossSection.prototype.translate=function(...l){return this._Translate(v(l))},t.CrossSection.prototype.scale=function(l){return typeof l=="number"?this._Scale({x:l,y:l}):this._Scale(v([l]))},t.CrossSection.prototype.mirror=function(l){return this._Mirror(v([l]))},t.CrossSection.prototype.warp=function(l){const d=De(function(F){const x=me(F,"double"),z=me(F+8,"double"),ne=[x,z];l(ne),Ee(F,ne[0],"double"),Ee(F+8,ne[1],"double")},"vi"),y=this._Warp(d);return je(d),y},t.CrossSection.prototype.decompose=function(){const l=this._Decompose(),d=r(l);return l.delete(),d},t.CrossSection.prototype.bounds=function(){const l=this._Bounds();return{min:["x","y"].map(d=>l.min[d]),max:["x","y"].map(d=>l.max[d])}},t.CrossSection.prototype.offset=function(l,d="Round",y=2,F=0){return this._Offset(l,S(d),y,F)},t.CrossSection.prototype.simplify=function(l=1e-6){return this._Simplify(l)},t.CrossSection.prototype.extrude=function(l,d=0,y=0,F=[1,1],x=!1){F=v([F]);const z=t._Extrude(this._ToPolygons(),l,d,y,F);return x?z.translate([0,0,-l/2]):z},t.CrossSection.prototype.revolve=function(l=0,d=360){return t._Revolve(this._ToPolygons(),l,d)},t.CrossSection.prototype.add=function(l){return this._add(E(l))},t.CrossSection.prototype.subtract=function(l){return this._subtract(E(l))},t.CrossSection.prototype.intersect=function(l){return this._intersect(E(l))},t.CrossSection.prototype.toPolygons=function(){const l=this._ToPolygons(),d=i(l,y=>[y.x,y.y]);return l.delete(),d},t.Manifold.prototype.smoothOut=function(l=52.5,d=0){return this._SmoothOut(l,d)},t.Manifold.prototype.warp=function(l){const d=De(function(x){const z=me(x,"double"),ne=me(x+8,"double"),ue=me(x+16,"double"),ae=[z,ne,ue];l(ae),Ee(x,ae[0],"double"),Ee(x+8,ae[1],"double"),Ee(x+16,ae[2],"double")},"vi"),y=this._Warp(d);je(d);const F=y.status();if(F!=="NoError")throw new t.ManifoldError(F);return y},t.Manifold.prototype.warpBatch=function(l){const d=De(function(x,z){const ne=t.HEAPF64??k;if(!ne)throw new Error("WASM heap is not initialized (HEAPF64 unavailable)");const ue=new Float64Array(ne.buffer,x,z*3);l(ue,z)},"vii"),y=this._WarpBatch(d);je(d);const F=y.status();if(F!=="NoError")throw new t.ManifoldError(F);return y},t.Manifold.prototype.calculateNormals=function(l=0,d=52.5){return this._CalculateNormals(l,d)},t.Manifold.prototype.smoothByNormals=function(l=0){return this._SmoothByNormals(l)},t.Manifold.prototype.setProperties=function(l,d){const y=this.numProp(),F=De(function(z,ne,ue){const ae=[];for(let ce=0;ce<l;++ce)ae[ce]=me(z+8*ce,"double");const Te=[];for(let ce=0;ce<3;++ce)Te[ce]=me(ne+8*ce,"double");const Ye=[];for(let ce=0;ce<y;++ce)Ye[ce]=me(ue+8*ce,"double");d(ae,Te,Ye);for(let ce=0;ce<l;++ce)Ee(z+8*ce,ae[ce],"double")},"viii"),x=this._SetProperties(l,F);return je(F),x},t.Manifold.prototype.translate=function(...l){return this._Translate(m(l))},t.Manifold.prototype.rotate=function(l,d,y){return Array.isArray(l)?this._Rotate(...l):this._Rotate(l,d||0,y||0)},t.Manifold.prototype.scale=function(l){return typeof l=="number"?this._Scale({x:l,y:l,z:l}):this._Scale(m([l]))},t.Manifold.prototype.mirror=function(l){return this._Mirror(m([l]))},t.Manifold.prototype.trimByPlane=function(l,d=0){return this._TrimByPlane(m([l]),d)},t.Manifold.prototype.slice=function(l=0){const d=this._Slice(l),y=new w(d,M("Positive"));return f(d),y},t.Manifold.prototype.project=function(){const l=this._Project(),d=new w(l,M("Positive"));return f(l),d},t.Manifold.prototype.rayCast=function(l,d){const y=this._RayCast(m([l]),m([d])),F=r(y,x=>({faceID:x.faceID,distance:x.distance,position:["x","y","z"].map(z=>x.position[z]),normal:["x","y","z"].map(z=>x.normal[z])}));return y.delete(),F},t.Manifold.prototype.split=function(l){const d=this._Split(l),y=r(d);return d.delete(),y},t.Manifold.prototype.splitByPlane=function(l,d=0){const y=this._SplitByPlane(m([l]),d),F=r(y);return y.delete(),F},t.Manifold.prototype.decompose=function(){const l=this._Decompose(),d=r(l);return l.delete(),d},t.Manifold.prototype.boundingBox=function(){const l=this._boundingBox();return{min:["x","y","z"].map(d=>l.min[d]),max:["x","y","z"].map(d=>l.max[d])}},t.Manifold.prototype.simplify=function(l=0){return this._Simplify(l)};class T{constructor({numProp:d=3,triVerts:y=new Uint32Array,vertProperties:F=new Float32Array,mergeFromVert:x,mergeToVert:z,runIndex:ne,runOriginalID:ue,faceID:ae,halfedgeTangent:Te,runTransform:Ye,runFlags:ce,tolerance:ft=0}={}){this.numProp=d,this.triVerts=y,this.vertProperties=F,this.mergeFromVert=x,this.mergeToVert=z,this.runIndex=ne,this.runOriginalID=ue,this.faceID=ae,this.halfedgeTangent=Te,this.runTransform=Ye,this.runFlags=ce,this.tolerance=ft}get numTri(){return this.triVerts.length/3}get numVert(){return this.vertProperties.length/this.numProp}get numRun(){return this.runOriginalID.length}merge(){const{changed:d,mesh:y}=t._Merge(this);return Object.assign(this,{...y}),d}verts(d){return this.triVerts.subarray(3*d,3*(d+1))}position(d){return this.vertProperties.subarray(this.numProp*d,this.numProp*d+3)}extras(d){return this.vertProperties.subarray(this.numProp*d+3,this.numProp*(d+1))}tangent(d){return this.halfedgeTangent.subarray(4*d,4*(d+1))}transform(d){const y=new Array(16);for(const F of[0,1,2,3])for(const x of[0,1,2])y[4*F+x]=this.runTransform[12*d+3*F+x];return y[15]=1,y}backside(d){return this.runFlags!=null&&d<this.runFlags.length&&(this.runFlags[d]&1)!==0}hasNormals(d){return this.runFlags!=null&&d<this.runFlags.length&&(this.runFlags[d]&2)!==0}}t.Mesh=T,t.Manifold.prototype.getMesh=function(l=-1){return new T(this._GetMeshJS(l))},t.ManifoldError=function(d,...y){let F="Unknown error";switch(d){case"NonFiniteVertex":F="Non-finite vertex";break;case"NotManifold":F="Not manifold";break;case"VertexOutOfBounds":F="Vertex index out of bounds";break;case"PropertiesWrongLength":F="Properties have wrong length";break;case"MissingPositionProperties":F="Less than three properties";break;case"MergeVectorsDifferentLengths":F="Merge vectors have different lengths";break;case"MergeIndexOutOfBounds":F="Merge index out of bounds";break;case"TransformWrongLength":F="Transform vector has wrong length";break;case"RunIndexWrongLength":F="Run index vector has wrong length";break;case"FaceIDWrongLength":F="Face ID vector has wrong length";break;case"InvalidConstruction":F="Manifold constructed with invalid parameters";break;case"ResultTooLarge":F="Result exceeds maximum size";break;case"InvalidTangents":F="Invalid halfedge tangents";break}const x=Error.apply(this,[F,...y]);x.name=this.name="ManifoldError",this.message=x.message,this.stack=x.stack,this.code=d},t.ManifoldError.prototype=Object.create(Error.prototype,{constructor:{value:t.ManifoldError,writable:!0,configurable:!0}}),t.CrossSection=function(l,d="Positive"){const y=a(l),F=new w(y,M(d));return f(y),F},t.CrossSection.ofPolygons=function(l,d="Positive"){return new t.CrossSection(l,d)},t.CrossSection.square=function(...l){let d;l.length==0?d={x:1,y:1}:typeof l[0]=="number"?d={x:l[0],y:l[0]}:d=v(l);const y=l[1]||!1;return t._Square(d,y)},t.CrossSection.circle=function(l,d=0){return t._Circle(l,d)};function X(l){return function(...d){d.length==1&&(d=d[0]);const y=new t.Vector_crossSection;for(const x of d)y.push_back(E(x));const F=t["_crossSection"+l](y);return y.delete(),F}}t.CrossSection.compose=X("Compose"),t.CrossSection.union=X("UnionN"),t.CrossSection.difference=X("DifferenceN"),t.CrossSection.intersection=X("IntersectionN");function W(l,d){e(l,d,y=>y instanceof Array?{x:y[0],y:y[1]}:y)}t.CrossSection.hull=function(...l){l.length==1&&(l=l[0]);let d=new t.Vector_vec2;for(const F of l)if(F instanceof w)t._crossSectionCollectVertices(d,F);else if(F instanceof Array&&F.length==2&&typeof F[0]=="number")d.push_back({x:F[0],y:F[1]});else if(F.x)d.push_back(F);else{const z=F[0].length==2&&typeof F[0][0]=="number"||F[0].x?[F]:F;for(const ne of z)W(d,ne)}const y=t._crossSectionHullPoints(d);return d.delete(),y},t.CrossSection.prototype=Object.create(w.prototype),Object.defineProperty(t.CrossSection,Symbol.hasInstance,{get:()=>l=>l instanceof w});const R=t.Manifold;t.Manifold=function(l){const d=new R(l),y=d.status();if(y!=="NoError")throw new t.ManifoldError(y);return d},t.Manifold.ofMesh=function(l){return new t.Manifold(l)},t.Manifold.tetrahedron=function(){return t._Tetrahedron()},t.Manifold.cube=function(...l){let d;l.length==0?d={x:1,y:1,z:1}:typeof l[0]=="number"?d={x:l[0],y:l[0],z:l[0]}:d=m(l);const y=l[1]||!1;return t._Cube(d,y)},t.Manifold.cylinder=function(l,d,y=-1,F=0,x=!1){return t._Cylinder(l,d,y,F,x)},t.Manifold.sphere=function(l,d=0){return t._Sphere(l,d)},t.Manifold.smooth=function(l,d=[]){const y=new t.Vector_smoothness;e(y,d);const F=t._Smooth(l,y);return y.delete(),F},t.Manifold.extrude=function(l,d,y=0,F=0,x=[1,1],z=!1){return(l instanceof w?l:t.CrossSection(l,"Positive")).extrude(d,y,F,x,z)},t.Manifold.revolve=function(l,d=0,y=360){return(l instanceof w?l:t.CrossSection(l,"Positive")).revolve(d,y)},t.Manifold.reserveIDs=function(l){return t._ReserveIDs(l)};function D(l){return function(...d){d.length==1&&(d=d[0]);const y=new t.Vector_manifold;for(const x of d)y.push_back(x);const F=t["_manifold"+l+"N"](y);return y.delete(),F}}t.Manifold.union=D("Union"),t.Manifold.compose=t.Manifold.union,t.Manifold.difference=D("Difference"),t.Manifold.intersection=D("Intersection"),t.Manifold.levelSet=function(l,d,y,F=0,x=-1){const z={min:{x:d.min[0],y:d.min[1],z:d.min[2]},max:{x:d.max[0],y:d.max[1],z:d.max[2]}},ne=De(function(ae){const Te=me(ae,"double"),Ye=me(ae+8,"double"),ce=me(ae+16,"double");return l([Te,Ye,ce])},"di"),ue=t._LevelSet(ne,z,y,F,x);return je(ne),ue},t.ExecutionContext.prototype.fromMesh=function(l){return this._FromMesh(l)},t.ExecutionContext.prototype.smooth=function(l,d=[]){const y=new t.Vector_smoothness;e(y,d);const F=this._Smooth(l,y);return y.delete(),F},t.ExecutionContext.prototype.levelSet=function(l,d,y,F=0,x=-1){const z={min:{x:d.min[0],y:d.min[1],z:d.min[2]},max:{x:d.max[0],y:d.max[1],z:d.max[2]}},ne=De(function(ae){const Te=me(ae,"double"),Ye=me(ae+8,"double"),ce=me(ae+16,"double");return l([Te,Ye,ce])},"di"),ue=this._LevelSet(ne,z,y,F,x);return je(ne),ue};function H(l,d){e(l,d,y=>y instanceof Array?{x:y[0],y:y[1],z:y[2]}:y)}t.Manifold.hull=function(...l){l.length==1&&(l=l[0]);let d=new t.Vector_vec3;for(const F of l)F instanceof R?t._manifoldCollectVertices(d,F):F instanceof Array&&F.length==3&&typeof F[0]=="number"?d.push_back({x:F[0],y:F[1],z:F[2]}):F.x?d.push_back(F):H(d,F);const y=t._manifoldHullPoints(d);return d.delete(),y},t.Manifold.prototype=Object.create(R.prototype),Object.defineProperty(t.Manifold,Symbol.hasInstance,{get:()=>l=>l instanceof R}),t.triangulate=function(l,d=-1,y=!0){const F=a(l),x=r(t._Triangulate(F,d,y),z=>[z[0],z[1],z[2]]);return f(F),x}};var g=self.location.href,b="";function G(e){return t.locateFile?t.locateFile(e,b):b+e}var _,$;if(c){var A=h("node:fs");g.startsWith("file:")&&(b=h("node:path").dirname(h("node:url").fileURLToPath(g))+"/"),$=e=>{e=j(e)?new URL(e):e;var r=A.readFileSync(e);return r},_=async(e,r=!0)=>{e=j(e)?new URL(e):e;var i=A.readFileSync(e,r?void 0:"utf8");return i},process.argv.length>1&&process.argv[1].replace(/\\/g,"/"),process.argv.slice(2)}else if(s||u){try{b=new URL(".",g).href}catch{}u&&($=e=>{var r=new XMLHttpRequest;return r.open("GET",e,!1),r.responseType="arraybuffer",r.send(null),new Uint8Array(r.response)}),_=async e=>{if(j(e))return new Promise((i,a)=>{var f=new XMLHttpRequest;f.open("GET",e,!0),f.responseType="arraybuffer",f.onload=()=>{if(f.status==200||f.status==0&&f.response){i(f.response);return}a(f.status)},f.onerror=a,f.send(null)});var r=await fetch(e,{credentials:"same-origin"});if(r.ok)return r.arrayBuffer();throw new Error(r.status+" : "+r.url)}}console.log.bind(console);var Z=console.error.bind(console),Y,B=!1,j=e=>e.startsWith("file://"),J,U,I,O,ee,Q,C,P,q,k,re,L,fe=!1;function N(){var e=Wr.buffer;I=new Int8Array(e),ee=new Int16Array(e),O=new Uint8Array(e),Q=new Uint16Array(e),C=new Int32Array(e),P=new Uint32Array(e),q=new Float32Array(e),k=new Float64Array(e),re=new BigInt64Array(e),L=new BigUint64Array(e)}function le(){if(t.preRun)for(typeof t.preRun=="function"&&(t.preRun=[t.preRun]);t.preRun.length;)wr(t.preRun.shift());Oe(rr)}function K(){fe=!0,Ne.J()}function ie(){if(t.postRun)for(typeof t.postRun=="function"&&(t.postRun=[t.postRun]);t.postRun.length;)Fr(t.postRun.shift());Oe(Sr)}function V(e){t.onAbort?.(e),e="Aborted("+e+")",Z(e),B=!0,e+=". Build with -sASSERTIONS for more info.";var r=new WebAssembly.RuntimeError(e);throw U?.(r),r}var te;function ge(){return t.locateFile?G("manifold.wasm"):new URL("/assets/manifold-BE4c7gO-.wasm",self.location.href).href}function Pe(e){if(e==te&&Y)return new Uint8Array(Y);if($)return $(e);throw"both async and sync fetching of the wasm failed"}async function be(e){if(!Y)try{var r=await _(e);return new Uint8Array(r)}catch{}return Pe(e)}async function Fe(e,r){try{var i=await be(e),a=await WebAssembly.instantiate(i,r);return a}catch(f){Z(`failed to asynchronously prepare wasm: ${f}`),V(f)}}async function ve(e,r,i){if(!e&&!j(r)&&!c)try{var a=fetch(r,{credentials:"same-origin"}),f=await WebAssembly.instantiateStreaming(a,i);return f}catch(v){Z(`wasm streaming compile failed: ${v}`),Z("falling back to ArrayBuffer instantiation")}return Fe(r,i)}function xe(){var e={a:qo};return e}async function Gr(){function e(v,m){return Ne=v.exports,Ne=ei(Ne),Qo(Ne),N(),Ne}function r(v){return e(v.instance)}var i=xe();if(t.instantiateWasm)return new Promise((v,m)=>{t.instantiateWasm(i,(M,S)=>{v(e(M))})});te??=ge();var a=await ve(Y,te,i),f=r(a);return f}var Oe=e=>{for(;e.length>0;)e.shift()(t)},Sr=[],Fr=e=>Sr.push(e),rr=[],wr=e=>rr.push(e);function me(e,r="i8"){switch(r.endsWith("*")&&(r="*"),r){case"i1":return I[e>>>0];case"i8":return I[e>>>0];case"i16":return ee[e>>>1>>>0];case"i32":return C[e>>>2>>>0];case"i64":return re[e>>>3>>>0];case"float":return q[e>>>2>>>0];case"double":return k[e>>>3>>>0];case"*":return P[e>>>2>>>0];default:V(`invalid type for getValue: ${r}`)}}function Ee(e,r,i="i8"){switch(i.endsWith("*")&&(i="*"),i){case"i1":I[e>>>0]=r;break;case"i8":I[e>>>0]=r;break;case"i16":ee[e>>>1>>>0]=r;break;case"i32":C[e>>>2>>>0]=r;break;case"i64":re[e>>>3>>>0]=BigInt(r);break;case"float":q[e>>>2>>>0]=r;break;case"double":k[e>>>3>>>0]=r;break;case"*":P[e>>>2>>>0]=r;break;default:V(`invalid type for setValue: ${i}`)}}class G0{constructor(r){this.excPtr=r,this.ptr=r-24}set_type(r){P[this.ptr+4>>>2>>>0]=r}get_type(){return P[this.ptr+4>>>2>>>0]}set_destructor(r){P[this.ptr+8>>>2>>>0]=r}get_destructor(){return P[this.ptr+8>>>2>>>0]}set_caught(r){r=r?1:0,I[this.ptr+12>>>0]=r}get_caught(){return I[this.ptr+12>>>0]!=0}set_rethrown(r){r=r?1:0,I[this.ptr+13>>>0]=r}get_rethrown(){return I[this.ptr+13>>>0]!=0}init(r,i){this.set_adjusted_ptr(0),this.set_type(r),this.set_destructor(i)}set_adjusted_ptr(r){P[this.ptr+16>>>2>>>0]=r}get_adjusted_ptr(){return P[this.ptr+16>>>2>>>0]}}var Ut=0;function S0(e,r,i){e>>>=0,r>>>=0,i>>>=0;var a=new G0(e);throw a.init(r,i),Ut=e,Ut}var F0=()=>V(""),br={},Qr=e=>{for(;e.length;){var r=e.pop(),i=e.pop();i(r)}};function tr(e){return this.fromWireType(P[e>>>2>>>0])}var Ve={},Re={},$r={},w0=class extends Error{constructor(r){super(r),this.name="InternalError"}},Pr=e=>{throw new w0(e)},We=(e,r,i)=>{e.forEach(M=>$r[M]=r);function a(M){var S=i(M);S.length!==e.length&&Pr("Mismatched type converter count");for(var w=0;w<e.length;++w)Ge(e[w],S[w])}var f=new Array(r.length),v=[],m=0;for(let[M,S]of r.entries())Re.hasOwnProperty(S)?f[M]=Re[S]:(v.push(S),Ve.hasOwnProperty(S)||(Ve[S]=[]),Ve[S].push(()=>{f[M]=Re[S],++m,m===v.length&&a(f)}));v.length===0&&a(f)},b0=function(e){e>>>=0;var r=br[e];delete br[e];var i=r.rawConstructor,a=r.rawDestructor,f=r.fields,v=f.map(m=>m.getterReturnType).concat(f.map(m=>m.setterArgumentType));We([e],v,m=>{var M={};for(var[S,w]of f.entries()){const E=m[S],T=w.getter,X=w.getterContext,W=m[S+f.length],R=w.setter,D=w.setterContext;M[w.fieldName]={read:H=>E.fromWireType(T(X,H)),write:(H,l)=>{var d=[];R(D,H,W.toWireType(d,l)),Qr(d)},optional:E.optional}}return[{name:r.name,fromWireType:E=>{var T={};for(var X in M)T[X]=M[X].read(E);return a(E),T},toWireType:(E,T)=>{for(var X in M)if(!(X in T)&&!M[X].optional)throw new TypeError(`Missing field: "${X}"`);var W=i();for(X in M)M[X].write(W,T[X]);return E!==null&&E.push(a,W),W},readValueFromPointer:tr,destructorFunction:a}]})},he=e=>{e>>>=0;for(var r="";;){var i=O[e++>>>0];if(!i)return r;r+=String.fromCharCode(i)}},nr=class extends Error{constructor(r){super(r),this.name="BindingError"}},oe=e=>{throw new nr(e)};function $0(e,r,i={}){var a=r.name;if(e||oe(`type "${a}" must have a positive integer typeid pointer`),Re.hasOwnProperty(e)){if(i.ignoreDuplicateRegistrations)return;oe(`Cannot register type '${a}' twice`)}if(Re[e]=r,delete $r[e],Ve.hasOwnProperty(e)){var f=Ve[e];delete Ve[e],f.forEach(v=>v())}}function Ge(e,r,i={}){return $0(e,r,i)}var zt=(e,r,i)=>{switch(r){case 1:return i?a=>I[a>>>0]:a=>O[a>>>0];case 2:return i?a=>ee[a>>>1>>>0]:a=>Q[a>>>1>>>0];case 4:return i?a=>C[a>>>2>>>0]:a=>P[a>>>2>>>0];case 8:return i?a=>re[a>>>3>>>0]:a=>L[a>>>3>>>0];default:throw new TypeError(`invalid integer width (${r}): ${e}`)}},P0=function(e,r,i,a,f){e>>>=0,r>>>=0,i>>>=0,r=he(r);const v=a===0n;let m=M=>M;if(v){const M=i*8;m=S=>BigInt.asUintN(M,S),f=m(f)}Ge(e,{name:r,fromWireType:m,toWireType:(M,S)=>(typeof S=="number"&&(S=BigInt(S)),S),readValueFromPointer:zt(r,i,!v),destructorFunction:null})};function E0(e,r,i,a){e>>>=0,r>>>=0,r=he(r),Ge(e,{name:r,fromWireType:function(f){return!!f},toWireType:function(f,v){return v?i:a},readValueFromPointer:function(f){return this.fromWireType(O[f>>>0])},destructorFunction:null})}var T0=e=>({count:e.count,deleteScheduled:e.deleteScheduled,preservePointerOnDelete:e.preservePointerOnDelete,ptr:e.ptr,ptrType:e.ptrType,smartPtr:e.smartPtr,smartPtrType:e.smartPtrType}),qr=e=>{function r(i){return i.$$.ptrType.registeredClass.name}oe(r(e)+" instance already deleted")},et=!1,Ot=e=>{},X0=e=>{e.smartPtr?e.smartPtrType.rawDestructor(e.smartPtr):e.ptrType.registeredClass.rawDestructor(e.ptr)},Vt=e=>{e.count.value-=1;var r=e.count.value===0;r&&X0(e)},or=e=>globalThis.FinalizationRegistry?(et=new FinalizationRegistry(r=>{Vt(r.$$)}),or=r=>{var i=r.$$,a=!!i.smartPtr;if(a){var f={$$:i};et.register(r,f,r)}return r},Ot=r=>et.unregister(r),or(e)):(or=r=>r,e),A0=()=>{let e=Er.prototype;Object.assign(e,{isAliasOf(i){if(!(this instanceof Er)||!(i instanceof Er))return!1;var a=this.$$.ptrType.registeredClass,f=this.$$.ptr;i.$$=i.$$;for(var v=i.$$.ptrType.registeredClass,m=i.$$.ptr;a.baseClass;)f=a.upcast(f),a=a.baseClass;for(;v.baseClass;)m=v.upcast(m),v=v.baseClass;return a===v&&f===m},clone(){if(this.$$.ptr||qr(this),this.$$.preservePointerOnDelete)return this.$$.count.value+=1,this;var i=or(Object.create(Object.getPrototypeOf(this),{$$:{value:T0(this.$$)}}));return i.$$.count.value+=1,i.$$.deleteScheduled=!1,i},delete(){this.$$.ptr||qr(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&oe("Object already scheduled for deletion"),Ot(this),Vt(this.$$),this.$$.preservePointerOnDelete||(this.$$.smartPtr=void 0,this.$$.ptr=void 0)},isDeleted(){return!this.$$.ptr},deleteLater(){return this.$$.ptr||qr(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&oe("Object already scheduled for deletion"),this.$$.deleteScheduled=!0,this}});const r=Symbol.dispose;r&&(e[r]=e.delete)};function Er(){}var Tr=(e,r)=>Object.defineProperty(r,"name",{value:e}),Lt={},Ht=(e,r,i)=>{if(e[r].overloadTable===void 0){var a=e[r];e[r]=function(...f){return e[r].overloadTable.hasOwnProperty(f.length)||oe(`Function '${i}' called with an invalid number of arguments (${f.length}) - expects one of (${e[r].overloadTable})!`),e[r].overloadTable[f.length].apply(this,f)},e[r].overloadTable=[],e[r].overloadTable[a.argCount]=a}},ir=(e,r,i)=>{t.hasOwnProperty(e)?((i===void 0||t[e].overloadTable!==void 0&&t[e].overloadTable[i]!==void 0)&&oe(`Cannot register public name '${e}' twice`),Ht(t,e,e),t[e].overloadTable.hasOwnProperty(i)&&oe(`Cannot register multiple overloads of a function with the same number of arguments (${i})!`),t[e].overloadTable[i]=r):(t[e]=r,t[e].argCount=i)},C0=48,x0=57,W0=e=>{e=e.replace(/[^a-zA-Z0-9_]/g,"$");var r=e.charCodeAt(0);return r>=C0&&r<=x0?`_${e}`:e};function Z0(e,r,i,a,f,v,m,M){this.name=e,this.constructor=r,this.instancePrototype=i,this.rawDestructor=a,this.baseClass=f,this.getActualType=v,this.upcast=m,this.downcast=M,this.pureVirtualFunctions=[]}var rt=(e,r,i)=>{for(;r!==i;)r.upcast||oe(`Expected null or instance of ${i.name}, got an instance of ${r.name}`),e=r.upcast(e),r=r.baseClass;return e},tt=e=>{if(e===null)return"null";var r=typeof e;return r==="object"||r==="array"||r==="function"?e.toString():""+e};function Y0(e,r){if(r===null)return this.isReference&&oe(`null is not a valid ${this.name}`),0;r.$$||oe(`Cannot pass "${tt(r)}" as a ${this.name}`),r.$$.ptr||oe(`Cannot pass deleted object as a pointer of type ${this.name}`);var i=r.$$.ptrType.registeredClass,a=rt(r.$$.ptr,i,this.registeredClass);return a}function B0(e,r){var i;if(r===null)return this.isReference&&oe(`null is not a valid ${this.name}`),this.isSmartPointer?(i=this.rawConstructor(),e!==null&&e.push(this.rawDestructor,i),i):0;(!r||!r.$$)&&oe(`Cannot pass "${tt(r)}" as a ${this.name}`),r.$$.ptr||oe(`Cannot pass deleted object as a pointer of type ${this.name}`),!this.isConst&&r.$$.ptrType.isConst&&oe(`Cannot convert argument of type ${r.$$.smartPtrType?r.$$.smartPtrType.name:r.$$.ptrType.name} to parameter type ${this.name}`);var a=r.$$.ptrType.registeredClass;if(i=rt(r.$$.ptr,a,this.registeredClass),this.isSmartPointer)switch(r.$$.smartPtr===void 0&&oe("Passing raw pointer to smart pointer is illegal"),this.sharingPolicy){case 0:r.$$.smartPtrType===this?i=r.$$.smartPtr:oe(`Cannot convert argument of type ${r.$$.smartPtrType?r.$$.smartPtrType.name:r.$$.ptrType.name} to parameter type ${this.name}`);break;case 1:i=r.$$.smartPtr;break;case 2:if(r.$$.smartPtrType===this)i=r.$$.smartPtr;else{var f=r.clone();i=this.rawShare(i,de.toHandle(()=>f.delete())),e!==null&&e.push(this.rawDestructor,i)}break;default:oe("Unsupported sharing policy")}return i}function R0(e,r){if(r===null)return this.isReference&&oe(`null is not a valid ${this.name}`),0;r.$$||oe(`Cannot pass "${tt(r)}" as a ${this.name}`),r.$$.ptr||oe(`Cannot pass deleted object as a pointer of type ${this.name}`),r.$$.ptrType.isConst&&oe(`Cannot convert argument of type ${r.$$.ptrType.name} to parameter type ${this.name}`);var i=r.$$.ptrType.registeredClass,a=rt(r.$$.ptr,i,this.registeredClass);return a}var Jt=(e,r,i)=>{if(r===i)return e;if(i.baseClass===void 0)return null;var a=Jt(e,r,i.baseClass);return a===null?null:i.downcast(a)},k0={},I0=(e,r)=>{for(r===void 0&&oe("ptr should not be undefined");e.baseClass;)r=e.upcast(r),e=e.baseClass;return r},D0=(e,r)=>(r=I0(e,r),k0[r]),Xr=(e,r)=>{(!r.ptrType||!r.ptr)&&Pr("makeClassHandle requires ptr and ptrType");var i=!!r.smartPtrType,a=!!r.smartPtr;return i!==a&&Pr("Both smartPtrType and smartPtr must be specified"),r.count={value:1},or(Object.create(e,{$$:{value:r,writable:!0}}))};function j0(e){var r=this.getPointee(e);if(!r)return this.destructor(e),null;var i=D0(this.registeredClass,r);if(i!==void 0){if(i.$$.count.value===0)return i.$$.ptr=r,i.$$.smartPtr=e,i.clone();var a=i.clone();return this.destructor(e),a}function f(){return this.isSmartPointer?Xr(this.registeredClass.instancePrototype,{ptrType:this.pointeeType,ptr:r,smartPtrType:this,smartPtr:e}):Xr(this.registeredClass.instancePrototype,{ptrType:this,ptr:e})}var v=this.registeredClass.getActualType(r),m=Lt[v];if(!m)return f.call(this);var M;this.isConst?M=m.constPointerType:M=m.pointerType;var S=Jt(r,this.registeredClass,M.registeredClass);return S===null?f.call(this):this.isSmartPointer?Xr(M.registeredClass.instancePrototype,{ptrType:M,ptr:S,smartPtrType:this,smartPtr:e}):Xr(M.registeredClass.instancePrototype,{ptrType:M,ptr:S})}var N0=()=>{Object.assign(Ar.prototype,{getPointee(e){return this.rawGetPointee&&(e=this.rawGetPointee(e)),e},destructor(e){this.rawDestructor?.(e)},readValueFromPointer:tr,fromWireType:j0})};function Ar(e,r,i,a,f,v,m,M,S,w,E){this.name=e,this.registeredClass=r,this.isReference=i,this.isConst=a,this.isSmartPointer=f,this.pointeeType=v,this.sharingPolicy=m,this.rawGetPointee=M,this.rawConstructor=S,this.rawShare=w,this.rawDestructor=E,!f&&r.baseClass===void 0?a?(this.toWireType=Y0,this.destructorFunction=null):(this.toWireType=R0,this.destructorFunction=null):this.toWireType=B0}var Kt=(e,r,i)=>{t.hasOwnProperty(e)||Pr("Replacing nonexistent public symbol"),t[e].overloadTable!==void 0&&i!==void 0?t[e].overloadTable[i]=r:(t[e]=r,t[e].argCount=i)},Cr=e=>ar.get(e),U0=(e,r,i=[],a=!1)=>{var f=Cr(r),v=f(...i);function m(M){return e[0]=="p"?M>>>0:M}return m(v)},z0=(e,r,i=!1)=>(...a)=>U0(e,r,a,i),$e=(e,r,i=!1)=>{e=he(e);function a(){if(e.includes("p"))return z0(e,r,i);var v=Cr(r);return v}var f=a();return typeof f!="function"&&oe(`unknown function pointer with signature ${e}: ${r}`),f};class O0 extends Error{}var Qt=e=>{var r=cn(e),i=he(r);return Ze(r),i},xr=(e,r)=>{var i=[],a={};function f(v){if(!a[v]&&!Re[v]){if($r[v]){$r[v].forEach(f);return}i.push(v),a[v]=!0}}throw r.forEach(f),new O0(`${e}: `+i.map(Qt).join([", "]))};function V0(e,r,i,a,f,v,m,M,S,w,E,T,X){e>>>=0,r>>>=0,i>>>=0,a>>>=0,f>>>=0,v>>>=0,m>>>=0,M>>>=0,S>>>=0,w>>>=0,E>>>=0,T>>>=0,X>>>=0,E=he(E),v=$e(f,v),M&&=$e(m,M),w&&=$e(S,w),X=$e(T,X);var W=W0(E);ir(W,function(){xr(`Cannot construct ${E} due to unbound types`,[a])}),We([e,r,i],a?[a]:[],R=>{R=R[0];var D,H;a?(D=R.registeredClass,H=D.instancePrototype):H=Er.prototype;var l=Tr(E,function(...ne){if(Object.getPrototypeOf(this)!==d)throw new nr(`Use 'new' to construct ${E}`);if(y.constructor_body===void 0)throw new nr(`${E} has no accessible constructor`);var ue=y.constructor_body[ne.length];if(ue===void 0)throw new nr(`Tried to invoke ctor of ${E} with invalid number of parameters (${ne.length}) - expected (${Object.keys(y.constructor_body).toString()}) parameters instead!`);return ue.apply(this,ne)}),d=Object.create(H,{constructor:{value:l}});l.prototype=d;var y=new Z0(E,l,d,X,D,v,M,w);y.baseClass&&(y.baseClass.__derivedClasses??=[],y.baseClass.__derivedClasses.push(y));var F=new Ar(E,y,!0,!1,!1),x=new Ar(E+"*",y,!1,!1,!1),z=new Ar(E+" const*",y,!1,!0,!1);return Lt[e]={pointerType:x,constPointerType:z},Kt(W,l),[F,x,z]})}var nt=(e,r)=>{for(var i=[],a=0;a<e;a++)i.push(P[r+a*4>>>2>>>0]);return i};function L0(e){for(var r=1;r<e.length;++r)if(e[r]!==null&&e[r].destructorFunction===void 0)return!0;return!1}var H0={ftf:function(r,i,a,f,v,m,M){return function(){var S=a(f),w=m(S);return w}},tffn:function(r,i,a,f,v,m,M){return function(){var S=M(null,this);a(f,S)}},ttfn:function(r,i,a,f,v,m,M){return function(){var S=M(null,this),w=a(f,S),E=m(w);return E}},ttfnn:function(r,i,a,f,v,m,M,S){return function(w){var E=M(null,this),T=S(null,w),X=a(f,E,T),W=m(X);return W}},ttfnnn:function(r,i,a,f,v,m,M,S,w){return function(E,T){var X=M(null,this),W=S(null,E),R=w(null,T),D=a(f,X,W,R),H=m(D);return H}},ttfnntnnn:function(r,i,a,f,v,m,M,S,w,E,T,X,W){return function(R,D,H,l,d){var y=M(null,this),F=S(null,R),x=w(null,D),z=E(null,H),ne=T(null,l),ue=X(null,d),ae=a(f,y,F,x,z,ne,ue);W(x);var Te=m(ae);return Te}},tffnt:function(r,i,a,f,v,m,M,S,w){return function(E){var T=M(null,this),X=S(null,E);a(f,T,X),w(X)}},tffnnt:function(r,i,a,f,v,m,M,S,w,E){return function(T,X){var W=M(null,this),R=S(null,T),D=w(null,X);a(f,W,R,D),E(D)}},ttfnnt:function(r,i,a,f,v,m,M,S,w,E){return function(T,X){var W=M(null,this),R=S(null,T),D=w(null,X),H=a(f,W,R,D);E(D);var l=m(H);return l}},tffnn:function(r,i,a,f,v,m,M,S){return function(w){var E=M(null,this),T=S(null,w);a(f,E,T)}},tffnnn:function(r,i,a,f,v,m,M,S,w){return function(E,T){var X=M(null,this),W=S(null,E),R=w(null,T);a(f,X,W,R)}},ftfnn:function(r,i,a,f,v,m,M,S,w){return function(E,T){var X=S(null,E),W=w(null,T),R=a(f,X,W),D=m(R);return D}},ttfnt:function(r,i,a,f,v,m,M,S,w){return function(E){var T=M(null,this),X=S(null,E),W=a(f,T,X);w(X);var R=m(W);return R}},ttfnnnnn:function(r,i,a,f,v,m,M,S,w,E,T){return function(X,W,R,D){var H=M(null,this),l=S(null,X),d=w(null,W),y=E(null,R),F=T(null,D),x=a(f,H,l,d,y,F),z=m(x);return z}},ftftn:function(r,i,a,f,v,m,M,S,w,E){return function(T,X){var W=S(null,T),R=w(null,X),D=a(f,W,R);E(W);var H=m(D);return H}},ftfn:function(r,i,a,f,v,m,M,S){return function(w){var E=S(null,w),T=a(f,E),X=m(T);return X}},fffnn:function(r,i,a,f,v,m,M,S,w){return function(E,T){var X=S(null,E),W=w(null,T);a(f,X,W)}},ttfntn:function(r,i,a,f,v,m,M,S,w,E){return function(T,X){var W=M(null,this),R=S(null,T),D=w(null,X),H=a(f,W,R,D);E(R);var l=m(H);return l}},ttfnnnn:function(r,i,a,f,v,m,M,S,w,E){return function(T,X,W){var R=M(null,this),D=S(null,T),H=w(null,X),l=E(null,W),d=a(f,R,D,H,l),y=m(d);return y}},ttfntt:function(r,i,a,f,v,m,M,S,w,E,T){return function(X,W){var R=M(null,this),D=S(null,X),H=w(null,W),l=a(f,R,D,H);E(D),T(H);var d=m(l);return d}},ftfnnnnn:function(r,i,a,f,v,m,M,S,w,E,T,X){return function(W,R,D,H,l){var d=S(null,W),y=w(null,R),F=E(null,D),x=T(null,H),z=X(null,l),ne=a(f,d,y,F,x,z),ue=m(ne);return ue}},ftfnnnnt:function(r,i,a,f,v,m,M,S,w,E,T,X,W){return function(R,D,H,l,d){var y=S(null,R),F=w(null,D),x=E(null,H),z=T(null,l),ne=X(null,d),ue=a(f,y,F,x,z,ne);W(ne);var ae=m(ue);return ae}},ftfnnn:function(r,i,a,f,v,m,M,S,w,E){return function(T,X,W){var R=S(null,T),D=w(null,X),H=E(null,W),l=a(f,R,D,H),d=m(l);return d}},ftfntnnn:function(r,i,a,f,v,m,M,S,w,E,T,X,W){return function(R,D,H,l,d){var y=S(null,R),F=w(null,D),x=E(null,H),z=T(null,l),ne=X(null,d),ue=a(f,y,F,x,z,ne);W(F);var ae=m(ue);return ae}},fffn:function(r,i,a,f,v,m,M,S){return function(w){var E=S(null,w);a(f,E)}},fff:function(r,i,a,f,v,m,M){return function(){a(f)}}};function J0(e,r,i,a){const f=[r?"t":"f",i?"t":"f",a?"t":"f"];for(let v=r?1:2;v<e.length;++v){const m=e[v];let M="";m.destructorFunction===void 0?M="u":m.destructorFunction===null?M="n":M="t",f.push(M)}return f.join("")}function ot(e,r,i,a,f,v){var m=r.length;m<2&&oe("argTypes array size mismatch! Must at least get return value and 'this' types!");for(var M=r[1]!==null&&i!==null,S=L0(r),w=!r[0].isVoid,E=r[0],T=r[1],X=[e,oe,a,f,Qr,E.fromWireType.bind(E),T?.toWireType.bind(T)],W=2;W<m;++W){var R=r[W];X.push(R.toWireType.bind(R))}if(!S)for(var W=M?1:2;W<r.length;++W)r[W].destructorFunction!==null&&X.push(r[W].destructorFunction);var D=J0(r,M,w,v),H=H0[D](...X);return Tr(e,H)}var K0=function(e,r,i,a,f,v){e>>>=0,i>>>=0,a>>>=0,f>>>=0,v>>>=0;var m=nt(r,i);f=$e(a,f),We([],[e],M=>{M=M[0];var S=`constructor ${M.name}`;if(M.registeredClass.constructor_body===void 0&&(M.registeredClass.constructor_body=[]),M.registeredClass.constructor_body[r-1]!==void 0)throw new nr(`Cannot register multiple constructors with identical number of parameters (${r-1}) for class '${M.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);return M.registeredClass.constructor_body[r-1]=()=>{xr(`Cannot construct ${M.name} due to unbound types`,m)},We([],m,w=>(w.splice(1,0,null),M.registeredClass.constructor_body[r-1]=ot(S,w,null,f,v),[])),[]})},qt=e=>{e=e.trim();const r=e.indexOf("(");return r===-1?e:e.slice(0,r)},Q0=function(e,r,i,a,f,v,m,M,S,w){e>>>=0,r>>>=0,a>>>=0,f>>>=0,v>>>=0,m>>>=0;var E=nt(i,a);r=he(r),r=qt(r),v=$e(f,v,S),We([],[e],T=>{T=T[0];var X=`${T.name}.${r}`;r.startsWith("@@")&&(r=Symbol[r.substring(2)]),M&&T.registeredClass.pureVirtualFunctions.push(r);function W(){xr(`Cannot call ${X} due to unbound types`,E)}var R=T.registeredClass.instancePrototype,D=R[r];return D===void 0||D.overloadTable===void 0&&D.className!==T.name&&D.argCount===i-2?(W.argCount=i-2,W.className=T.name,R[r]=W):(Ht(R,r,X),R[r].overloadTable[i-2]=W),We([],E,H=>{var l=ot(X,H,T,v,m,S);return R[r].overloadTable===void 0?(l.argCount=i-2,R[r]=l):R[r].overloadTable[i-2]=l,[]}),[]})},en=[],ke=[0,1,,1,null,1,!0,1,!1,1];function it(e){e>>>=0,e>9&&--ke[e+1]===0&&(ke[e]=void 0,en.push(e))}var de={toValue:e=>(e||oe(`Cannot use deleted val. handle = ${e}`),ke[e]),toHandle:e=>{switch(e){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:{const r=en.pop()||ke.length;return ke[r]=e,ke[r+1]=1,r}}}},rn={name:"emscripten::val",fromWireType:e=>{var r=de.toValue(e);return it(e),r},toWireType:(e,r)=>de.toHandle(r),readValueFromPointer:tr,destructorFunction:null};function q0(e){return e>>>=0,Ge(e,rn)}var at=(e,r,i)=>{switch(r){case 1:return i?function(a){return this.fromWireType(I[a>>>0])}:function(a){return this.fromWireType(O[a>>>0])};case 2:return i?function(a){return this.fromWireType(ee[a>>>1>>>0])}:function(a){return this.fromWireType(Q[a>>>1>>>0])};case 4:return i?function(a){return this.fromWireType(C[a>>>2>>>0])}:function(a){return this.fromWireType(P[a>>>2>>>0])};default:throw new TypeError(`invalid integer width (${r}): ${e}`)}};function eo(e){return e===0?"object":e===1?"number":"string"}function ro(e,r,i,a,f){e>>>=0,r>>>=0,i>>>=0,r=he(r);const v=eo(f);switch(v){case"object":{let w=function(){};w.values={},Ge(e,{name:r,constructor:w,valueType:v,fromWireType:function(E){return this.constructor.values[E]},toWireType:(E,T)=>T.value,readValueFromPointer:at(r,i,a),destructorFunction:null}),ir(r,w);break}case"number":{var m={};Ge(e,{name:r,keysMap:m,valueType:v,fromWireType:w=>w,toWireType:(w,E)=>E,readValueFromPointer:at(r,i,a),destructorFunction:null}),ir(r,m),delete t[r].argCount;break}case"string":{var M={},S={},m={};Ge(e,{name:r,valuesMap:M,reverseMap:S,keysMap:m,valueType:v,fromWireType:function(E){return this.reverseMap[E]},toWireType:function(E,T){return this.valuesMap[T]},readValueFromPointer:at(r,i,a),destructorFunction:null}),ir(r,m),delete t[r].argCount;break}}}var tn=(e,r)=>{var i=Re[e];return i===void 0&&oe(`${r} has unknown type ${Qt(e)}`),i};function to(e,r,i){e>>>=0,r>>>=0;var a=tn(e,"enum");switch(r=he(r),a.valueType){case"object":{var f=a.constructor,v=Object.create(a.constructor.prototype,{value:{value:i},constructor:{value:Tr(`${a.name}_${r}`,function(){})}});f.values[i]=v,f[r]=v;break}case"number":{a.keysMap[r]=i;break}case"string":{a.valuesMap[r]=i,a.reverseMap[i]=r,a.keysMap[r]=r;break}}}var no=(e,r)=>{switch(r){case 4:return function(i){return this.fromWireType(q[i>>>2>>>0])};case 8:return function(i){return this.fromWireType(k[i>>>3>>>0])};default:throw new TypeError(`invalid float width (${r}): ${e}`)}},oo=function(e,r,i){e>>>=0,r>>>=0,i>>>=0,r=he(r),Ge(e,{name:r,fromWireType:a=>a,toWireType:(a,f)=>f,readValueFromPointer:no(r,i),destructorFunction:null})};function io(e,r,i,a,f,v,m,M){e>>>=0,i>>>=0,a>>>=0,f>>>=0,v>>>=0;var S=nt(r,i);e=he(e),e=qt(e),f=$e(a,f,m),ir(e,function(){xr(`Cannot call ${e} due to unbound types`,S)},r-1),We([],S,w=>{var E=[w[0],null].concat(w.slice(1));return Kt(e,ot(e,E,null,f,v,m),r-1),[]})}var ao=function(e,r,i,a,f){e>>>=0,r>>>=0,i>>>=0,r=he(r);const v=a===0;let m=S=>S;if(v){var M=32-8*i;m=S=>S<<M>>>M,f=m(f)}Ge(e,{name:r,fromWireType:m,toWireType:(S,w)=>w,readValueFromPointer:zt(r,i,a!==0),destructorFunction:null})},so=(e,r,i)=>{const a=(f,v)=>{let m=0;return{next(){if(m>=f)return{done:!0};const M=m;return m++,{value:v(M),done:!1}},[Symbol.iterator](){return this}}};e[Symbol.iterator]||(e[Symbol.iterator]=function(){const f=this[r]();return a(f,v=>this[i](v))})},lo=function(e,r,i,a){e>>>=0,r>>>=0,i>>>=0,a>>>=0,i=he(i),a=he(a),We([],[e,r],f=>{const v=f[0];return so(v.registeredClass.instancePrototype,i,a),[]})};function uo(e,r,i){e>>>=0,i>>>=0;var a=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array],f=a[r];function v(m){var M=P[m>>>2>>>0],S=P[m+4>>>2>>>0];return new f(I.buffer,S,M)}i=he(i),Ge(e,{name:i,fromWireType:v,readValueFromPointer:v},{ignoreDuplicateRegistrations:!0})}var co=Object.assign({optional:!0},rn);function fo(e,r){e>>>=0,Ge(e,co)}var ho=(e,r,i,a)=>{if(i>>>=0,!(a>0))return 0;for(var f=i,v=i+a-1,m=0;m<e.length;++m){var M=e.codePointAt(m);if(M<=127){if(i>=v)break;r[i++>>>0]=M}else if(M<=2047){if(i+1>=v)break;r[i++>>>0]=192|M>>6,r[i++>>>0]=128|M&63}else if(M<=65535){if(i+2>=v)break;r[i++>>>0]=224|M>>12,r[i++>>>0]=128|M>>6&63,r[i++>>>0]=128|M&63}else{if(i+3>=v)break;r[i++>>>0]=240|M>>18,r[i++>>>0]=128|M>>12&63,r[i++>>>0]=128|M>>6&63,r[i++>>>0]=128|M&63,m++}}return r[i>>>0]=0,i-f},po=(e,r,i)=>ho(e,O,r,i),vo=e=>{for(var r=0,i=0;i<e.length;++i){var a=e.charCodeAt(i);a<=127?r++:a<=2047?r+=2:a>=55296&&a<=57343?(r+=4,++i):r+=3}return r},nn=globalThis.TextDecoder&&new TextDecoder,on=(e,r,i,a)=>{var f=r+i;if(a)return f;for(;e[r]&&!(r>=f);)++r;return r},mo=(e,r=0,i,a)=>{r>>>=0;var f=on(e,r,i,a);if(f-r>16&&e.buffer&&nn)return nn.decode(e.subarray(r,f));for(var v="";r<f;){var m=e[r++];if(!(m&128)){v+=String.fromCharCode(m);continue}var M=e[r++]&63;if((m&224)==192){v+=String.fromCharCode((m&31)<<6|M);continue}var S=e[r++]&63;if((m&240)==224?m=(m&15)<<12|M<<6|S:m=(m&7)<<18|M<<12|S<<6|e[r++]&63,m<65536)v+=String.fromCharCode(m);else{var w=m-65536;v+=String.fromCharCode(55296|w>>10,56320|w&1023)}}return v},Mo=(e,r,i)=>(e>>>=0,e?mo(O,e,r,i):"");function go(e,r){e>>>=0,r>>>=0,r=he(r),Ge(e,{name:r,fromWireType(i){var a=P[i>>>2>>>0],f=i+4,v;return v=Mo(f,a,!0),Ze(i),v},toWireType(i,a){a instanceof ArrayBuffer&&(a=new Uint8Array(a));var f,v=typeof a=="string";v||ArrayBuffer.isView(a)&&a.BYTES_PER_ELEMENT==1||oe("Cannot pass non-string to std::string"),v?f=vo(a):f=a.length;var m=ct(4+f+1),M=m+4;return P[m>>>2>>>0]=f,v?po(a,M,f+1):O.set(a,M>>>0),i!==null&&i.push(Ze,m),m},readValueFromPointer:tr,destructorFunction(i){Ze(i)}})}var an=globalThis.TextDecoder?new TextDecoder("utf-16le"):void 0,yo=(e,r,i)=>{var a=e>>>1,f=on(Q,a,r/2,i);if(f-a>16&&an)return an.decode(Q.subarray(a>>>0,f>>>0));for(var v="",m=a;m<f;++m){var M=Q[m>>>0];v+=String.fromCharCode(M)}return v},_o=(e,r,i)=>{if(i??=2147483647,i<2)return 0;i-=2;for(var a=r,f=i<e.length*2?i/2:e.length,v=0;v<f;++v){var m=e.charCodeAt(v);ee[r>>>1>>>0]=m,r+=2}return ee[r>>>1>>>0]=0,r-a},Go=e=>e.length*2,So=(e,r,i)=>{for(var a="",f=e>>>2,v=0;!(v>=r/4);v++){var m=P[f+v>>>0];if(!m&&!i)break;a+=String.fromCodePoint(m)}return a},Fo=(e,r,i)=>{if(r>>>=0,i??=2147483647,i<4)return 0;for(var a=r,f=a+i-4,v=0;v<e.length;++v){var m=e.codePointAt(v);if(m>65535&&v++,C[r>>>2>>>0]=m,r+=4,r+4>f)break}return C[r>>>2>>>0]=0,r-a},wo=e=>{for(var r=0,i=0;i<e.length;++i){var a=e.codePointAt(i);a>65535&&i++,r+=4}return r};function bo(e,r,i){e>>>=0,r>>>=0,i>>>=0,i=he(i);var a,f,v;r===2?(a=yo,f=_o,v=Go):(a=So,f=Fo,v=wo),Ge(e,{name:i,fromWireType:m=>{var M=P[m>>>2>>>0],S=a(m+4,M*r,!0);return Ze(m),S},toWireType:(m,M)=>{typeof M!="string"&&oe(`Cannot pass non-string to C++ string type ${i}`);var S=v(M),w=ct(4+S+r);return P[w>>>2>>>0]=S/r,f(M,w+4,S+r),m!==null&&m.push(Ze,w),w},readValueFromPointer:tr,destructorFunction(m){Ze(m)}})}function $o(e,r,i,a,f,v){e>>>=0,r>>>=0,i>>>=0,a>>>=0,f>>>=0,v>>>=0,br[e]={name:he(r),rawConstructor:$e(i,a),rawDestructor:$e(f,v),fields:[]}}function Po(e,r,i,a,f,v,m,M,S,w){e>>>=0,r>>>=0,i>>>=0,a>>>=0,f>>>=0,v>>>=0,m>>>=0,M>>>=0,S>>>=0,w>>>=0,br[e].fields.push({fieldName:he(r),getterReturnType:i,getter:$e(a,f),getterContext:v,setterArgumentType:m,setter:$e(M,S),setterContext:w})}var Eo=function(e,r){e>>>=0,r>>>=0,r=he(r),Ge(e,{isVoid:!0,name:r,fromWireType:()=>{},toWireType:(i,a)=>{}})};function To(e,r){e>>>=0,r>>>=0,e=de.toValue(e),r=de.toValue(r),e.set(r)}var st=[],Xo=e=>{var r=st.length;return st.push(e),r},Ao=(e,r)=>{for(var i=new Array(e),a=0;a<e;++a)i[a]=tn(P[r+a*4>>>2>>>0],`parameter ${a}`);return i},Co=(e,r,i)=>{var a=[],f=e(a,i);return a.length&&(P[r>>>2>>>0]=de.toHandle(a)),f},xo={},sn=e=>{var r=xo[e];return r===void 0?he(e):r},Wo=function(e,r,i){r>>>=0;var a=8,[f,...v]=Ao(e,r),m=f.toWireType.bind(f),M=v.map(T=>T.readValueFromPointer.bind(T));e--;var S=new Array(e),w=(T,X,W,R)=>{for(var D=0,H=0;H<e;++H)S[H]=M[H](R+D),D+=a;var l;switch(i){case 0:l=de.toValue(T).apply(null,S);break;case 2:l=Reflect.construct(de.toValue(T),S);break;case 3:l=S[0];break;case 1:l=de.toValue(T)[sn(X)](...S);break}return Co(m,W,l)},E=`methodCaller<(${v.map(T=>T.name)}) => ${f.name}>`;return Xo(Tr(E,w))};function Zo(e,r){return e>>>=0,r>>>=0,e=de.toValue(e),r=de.toValue(r),e==r}function Yo(e,r){return e>>>=0,r>>>=0,e=de.toValue(e),r=de.toValue(r),de.toHandle(e[r])}function Bo(e){e>>>=0,e>9&&(ke[e+1]+=1)}function Ro(e,r,i,a,f){return e>>>=0,r>>>=0,i>>>=0,a>>>=0,f>>>=0,st[e](r,i,a,f)}function ko(e){return e>>>=0,de.toHandle(sn(e))}function Io(){return de.toHandle({})}function Do(e){e>>>=0;var r=de.toValue(e);Qr(r),it(e)}function jo(e,r,i){e>>>=0,r>>>=0,i>>>=0,e=de.toValue(e),r=de.toValue(r),i=de.toValue(i),e[r]=i}var No=()=>4294901760,Uo=(e,r)=>Math.ceil(e/r)*r,zo=e=>{var r=Wr.buffer.byteLength,i=(e-r+65535)/65536|0;try{return Wr.grow(i),N(),1}catch{}};function Oo(e){e>>>=0;var r=O.length,i=No();if(e>i)return!1;for(var a=1;a<=4;a*=2){var f=r*(1+.2/a);f=Math.min(f,e+100663296);var v=Math.min(i,Uo(Math.max(e,f),65536)),m=zo(v);if(m)return!0}return!1}var Vo=(e,r)=>{if(Ie)for(var i=e;i<e+r;i++){var a=Cr(i);a&&Ie.set(a,i)}},Ie,Lo=e=>(Ie||(Ie=new WeakMap,Vo(0,ar.length)),Ie.get(e)||0),lt=[],Ho=()=>lt.length?lt.pop():ar.grow(1),ut=(e,r)=>ar.set(e,r),ln=e=>{const r=e.length;return[r%128|128,r>>7,...e]},Jo={i:127,p:127,j:126,f:125,d:124,e:111},un=e=>ln(Array.from(e,r=>{var i=Jo[r];return i})),Ko=(e,r)=>{var i=Uint8Array.of(0,97,115,109,1,0,0,0,1,...ln([1,96,...un(r.slice(1)),...un(r[0]==="v"?"":r[0])]),2,7,1,1,101,1,102,0,0,7,5,1,1,102,0,0),a=new WebAssembly.Module(i),f=new WebAssembly.Instance(a,{e:{f:e}}),v=f.exports.f;return v},De=(e,r)=>{var i=Lo(e);if(i)return i;var a=Ho();try{ut(a,e)}catch(v){if(!(v instanceof TypeError))throw v;var f=Ko(e,r);ut(a,f)}return Ie.set(e,a),a},je=e=>{Ie.delete(Cr(e)),ut(e,null),lt.push(e)};if(A0(),N0(),t.noExitRuntime&&t.noExitRuntime,t.print&&t.print,t.printErr&&(Z=t.printErr),t.wasmBinary&&(Y=t.wasmBinary),t.arguments&&t.arguments,t.thisProgram&&t.thisProgram,t.preInit)for(typeof t.preInit=="function"&&(t.preInit=[t.preInit]);t.preInit.length>0;)t.preInit.shift()();t.addFunction=De,t.removeFunction=je;var cn,ct,Ze,Wr,ar;function Qo(e){cn=e.K,ct=e.M,Ze=e.N,Wr=e.I,ar=e.L}var qo={l:S0,C:F0,q:b0,z:P0,G:E0,j:V0,i:K0,a:Q0,E:q0,x:ro,d:to,y:oo,c:io,p:ao,m:lo,h:uo,n:fo,F:go,w:bo,r:$o,k:Po,H:Eo,u:To,g:Wo,b:it,o:Zo,B:Yo,t:Bo,f:Ro,s:ko,A:Io,e:Do,v:jo,D:Oo};function ei(e){e=Object.assign({},e);var r=a=>f=>a(f)>>>0,i=a=>()=>a()>>>0;return e.K=r(e.K),e.M=r(e.M),e._emscripten_stack_alloc=r(e._emscripten_stack_alloc),e.emscripten_stack_get_current=i(e.emscripten_stack_get_current),e}function ri(){le();function e(){t.calledRun=!0,!B&&(K(),J?.(t),t.onRuntimeInitialized?.(),ie())}t.setStatus?(t.setStatus("Running..."),setTimeout(()=>{setTimeout(()=>t.setStatus(""),1),e()},1)):e()}var Ne;return Ne=await Gr(),ri(),fe?n=t:n=new Promise((e,r)=>{J=e,U=r}),n}var i0="/assets/manifold-BE4c7gO-.wasm";let Bt;function a0(){return Bt??=o0({locateFile:()=>i0}).then(o=>(o.setup(),o)).catch(()=>{throw Bt=void 0,new Error("Could not load the modeling engine. Check your connection and try again.")})}const s0=5e5,l0="Use a closed STL with consistently oriented faces. Repair holes or flipped faces and try again.";function u0(o){const{vertProperties:n,triVerts:t}=o.getMesh();return{positions:new Float32Array(n),triangles:new Uint32Array(t)}}function c0(o,n,t=!1){const s=new o.Mesh({numProp:3,vertProperties:n.positions,triVerts:n.triangles});t&&s.merge();const u=new o.Manifold(s);try{const c=u.volume();if(u.status()!=="NoError"||u.isEmpty()||!Number.isFinite(c)||c<=0)throw new Error(l0);return u}catch(c){throw u.delete(),c}}function Rt(o){return[...Array.from({length:o?13:20},(t,s)=>`G380 S3 Z-5 F1200
G1 Z2 F1200
G1 X${o?Math.min(91+s,99):110+2*s} F10000`),"G380 S3 Z-5 F1200"].join(`
`)}const Hr=`G91
G2 I1 J0 X2 Y0 F2000.1
G2 I-0.75 J0 X-1.5${`
G2 I1 J0 X2
G2 I-0.75 J0 X-1.5`.repeat(9)}`,kt=`G1 Z5 F30000
G1 X25 Y175 F30000.1
G1 Z0.2 F30000.1
G1 Y185
G91
G1 X-30 F30000
G1 Y-2
G1 X27
G1 Y1.5
G1 X-28
G1 Y-2
G1 X30
G1 Y1.5
G1 X-30
G90
M83`;function It(o,n){const t=o?0:-28.5,s=o?"G1 X-13.5 F3000":"G1 X-48.2 F3000",u=`G1 X${t} F18000
${s}
G1 X${t} F18000
${s}
G1 X${t} F12000`,c=`M983 F${n?5:6.28466} A0.3 H0.4
M106 P1 S${o?178:255}
M400 S${o?7:5}
${u}`;return`G1 E10 F${n?300:377.08}
${c}
${s}
M400
M106 P1 S0
M1002 judge_last_extrude_cali_success
M622 J0
${c}
M400
M106 P1 S0
M623
${s}
M400
M984 A0.1 E1 S1 F${n?5:6.28466} H0.4
M106 P1 S178
M400 S7
${u}
${s}
M400
M106 P1 S0
M623`}function f0(o,n){const{material:t,initial:s,bed:u,high:c,nozzle:h,flush:p,probe:g,slow:b,fast:G,flex:_}=o,$=Y=>{const B=n?88:128,j=`G0 X${B} E${Y} F${_?720:904.991}`,J=Array.from({length:5},(U,I)=>`G0 X${B+5*(I+1)} E.3742 F${I%2?G:b}`);return[j,...J].join(`
`)},A=`M1002 gcode_claim_action : 0
M400
G29.1 Z-0.02
M960 S1 P0
M960 S2 P0
M106 S0
M106 P2 S0
M106 P3 S0
M975 S1
G90
M83
T1000
M211 X0 Y0 Z0
M1007 S1`;if(n)return`M201 X6000 Y6000 Z1500 E5000
M203 X500 Y500 Z30 E30
M204 P20000 R5000 T20000
M205 X9.00 Y9.00 Z5.00 E3.00
M1002 gcode_claim_action : 2
M1002 set_filament_type:${t}
M104 S170
M140 S${u}
G392 S0
M9833.2
M18
G91
G380 S2 Z30 F1200
G380 S3 Z-20 F1200
G1 Z5 F1200
G90
M204 S6000
M630 S0 P0
G91
M17 Z0.3
G90
M17 X0.7 Y0.9 Z0.5
M960 S5 P1
G90
M83
M220 S100
M221 S100
M73.2 R1.0
M982.2 S1
M400
M18
M109 S100 H170
M104 S170
M400
M17
M400
G28 X
M211 X0 Y0 Z0
M975 S1
G1 X0.0 F30000
G1 X-13.5 F3000
M620 M
M620 S0A
G392 S0
M1002 gcode_claim_action : 4
M400
M1002 set_filament_type:UNKNOWN
M109 S${s}
M104 S250
M400
T0
G1 X-13.5 F3000
M400
M620.1 E F${p} T${c}
M109 S250
M106 P1 S0
G92 E0
G1 E50 F200
M400
M1002 set_filament_type:${t}
M104 S${c}
G92 E0
G1 E50 F${p}
M400
M106 P1 S178
G92 E0
G1 E5 F${p}
M109 S${s-20}
M104 S${s-40}
G92 E0
G1 E-0.5 F300
G1 X0 F30000
G1 X-13.5 F3000
G1 X0 F30000
G1 X-13.5 F3000
G1 X0 F12000
G1 X0 F30000
G1 X-13.5 F3000
M109 S${s-40}
G392 S0
M621 S0A
M400
M106 P1 S0
M1002 gcode_claim_action : 3
G0 X25 Y175 F20000
G28 Z P0 T300
G29.2 S0
M104 S170
M1002 judge_flag build_plate_detect_flag
M622 S1
G39.4
M400
M623
G1 Z5 F3000
G1 X90 Y-1 F30000
M400 P200
M970.3 Q1 A7 K0 O2
M974 Q1 S2 P0
G1 X90 Y0 Z5 F30000
M400 P200
M970 Q0 A10 B50 C90 H15 K0 M20 O3
M974 Q0 S2 P0
M975 S1
G1 F30000
G1 X-1 Y10
G28 X
M1002 gcode_claim_action : 14
M975 S1
M104 S170
M106 S255
M211 S
M211 X0 Y0 Z0
M83
G1 E-1 F500
G90
M83
M109 S170
M104 S140
G0 X90 Y-4 F30000
${Rt(!0)}
${kt}
G1 Z5 F3000
G0 X50 Y175 F20000
G28 Z P0 T300
G29.2 S0
G0 X85 Y185 F10000
G0 Z-1.01 F10000
${Hr}
G90
${kt}
G1 Z5
G0 X55 Y175 F20000
G28 Z P0 T300
G29.2 S0
G1 Z10
G1 X85 Y185
G1 Z-1.01
G1 X95
G1 X90
M211 R
M106 S0
M1002 gcode_claim_action : 2
M104 S0
M190 S${u}
M109 S140
G1 Z5 F3000
G29.2 S1
G1 X10 Y10 F20000
M1002 judge_flag g29_before_print_flag
M622 J1
M1002 gcode_claim_action : 1
${g}
M400
M500
M623
M1002 judge_flag g29_before_print_flag
M622 J0
M1002 gcode_claim_action : 13
G28 T145
M623
M975 S1
M975 S1
G90
M83
T1000
G1 X-13.5 Y0 Z10 F10000
G1 E1.2 F500
M400
M1002 set_filament_type:UNKNOWN
M109 S${h}
M400
M412 S1
M400 P10
G392 S0
M620.3 W1
M400 S2
M1002 set_filament_type:${t}
M1002 judge_flag extrude_cali_flag
M622 J1
M1002 gcode_claim_action : 8
M400
M900 K0.0 L1000.0 M1.0
G90
M83
G0 X68 Y-4 F30000
G0 Z0.3 F18000
M400
${$(10)}
G0 Y0 Z0 F20000
M400
G1 X-13.5 Y0 Z10 F10000
M400
${It(!0,_)}
M104 S${s}
G90
M83
G0 X68 Y-2.5 F30000
G0 Z0.3 F18000
${$(10)}
G0 X115 Z0 F20000
G0 Z5
M400
${A}`;const Z=`G91
G1 X1 Z-0.300
G1 X4
G1 Z1 F1200
G90
M400`;return`M201 X6000 Y6000 Z1500 E5000
M203 X500 Y500 Z30 E30
M204 P12000 R5000 T12000
M205 X9.00 Y9.00 Z3.00 E3.00
G392 S0
M9833.2
M1002 gcode_claim_action : 2
M1002 set_filament_type:${t}
M104 S140
M140 S${u}
M18
G91
G380 S2 Z40 F1200
G380 S3 Z-15 F1200
G90
M204 S6000
M630 S0 P0
G91
M17 Z0.3
G90
M17 X0.65 Y1.2 Z0.6
M960 S5 P1
G90
M220 S100
M221 S100
M73.2 R1.0
M982.2 S1
M1002 gcode_claim_action : 13
G28 X
G91
G1 Z5 F1200
G90
G0 X128 F30000
G0 Y254 F3000
G91
G1 Z-5 F1200
M109 S25 H140
M17 E0.3
M83
G1 E10 F1200
G1 E-0.5 F30
M17 D
G28 Z P0 T140
M104 S${s}
M1002 judge_flag build_plate_detect_flag
M622 S1
G39.4
G90
G1 Z5 F1200
M623
M1002 gcode_claim_action : 24
M400
M211 X0 Y0 Z0
M975 S1
G90
G1 X-28.5 F30000
G1 X-48.2 F3000
M620 M
M620 S0A
M1002 gcode_claim_action : 4
M400
M1002 set_filament_type:UNKNOWN
M109 S${s}
M104 S250
M400
T0
G1 X-48.2 F3000
M400
M620.1 E F${p} T${c}
M109 S250
M106 P1 S0
G92 E0
G1 E50 F200
M400
M1002 set_filament_type:${t}
M621 S0A
M109 S${c} H300
G92 E0
G1 E50 F200
M400
M106 P1 S178
G92 E0
G1 E5 F200
M104 S${s}
G92 E0
G1 E-0.5 F300
G1 X-28.5 F30000
G1 X-48.2 F3000
G1 X-28.5 F30000
G1 X-48.2 F3000
G1 X-28.5 F30000
G1 X-48.2 F3000
M400
M106 P1 S0
M975 S1
G90
M83
T1000
G1 X-48.2 Y0 Z10 F10000
M400
M1002 set_filament_type:UNKNOWN
M412 S1
M400 P10
M620.3 W1
M400 S2
M1002 set_filament_type:${t}
M1002 judge_flag extrude_cali_flag
M622 J1
M1002 gcode_claim_action : 8
M109 S${h}
${It(!1,_)}
M104 S170
M106 S255
M1002 gcode_claim_action : 3
G1 X128 Y128 F20000
G1 Z5 F1200
M400 P200
M970.3 Q1 A5 K0 O3
M974 Q1 S2 P0
M970.2 Q1 K1 W58 Z0.1
M974 S2
G1 X128 Y128 F20000
G1 Z5 F1200
M400 P200
M970.3 Q0 A10 K0 O1
M974 Q0 S2 P0
M970.2 Q0 K1 W78 Z0.1
M974 S2
M975 S1
G1 F30000
G1 X0 Y5
G28 X
G1 Z4 F1200
M1002 gcode_claim_action : 14
M975 S1
M106 S255
M211 S
M211 X0 Y0 Z0
M104 S170
M83
G1 E-1 F500
G90
M83
M109 S170
G0 X108 Y-0.5 F30000
${Rt(!1)}
G1 Z5 F30000
G1 Z10 F1200
G0 X118 Y261 F30000
G1 Z5 F1200
M109 S${s-50}
G28 Z P0 T300
G29.2 S0
M104 S140
G0 Z5 F20000
G0 X128 Y261 F20000
G0 Z-1.01 F1200
${Hr}
G90
G1 Z10 F1200
G90
G1 Y250 F30000
G1 X55
G1 Z1.300 F1200
G1 Y262.5 F6000
G91
G1 X-35 F30000
G1 Y-0.5
G1 X45
G1 Y-0.5
G1 X-45
G1 Y-0.5
G1 X45
G1 Y-0.5
G1 X-45
G1 Y-0.5
G1 X45
G1 Z5.000 F1200
G90
G1 X30 Y250.000 F30000
G1 Z1.300 F1200
G1 Y262.5 F6000
G91
G1 X35 F30000
G1 Y-0.5
G1 X-45
G1 Y-0.5
G1 X45
G1 Y-0.5
G1 X-45
G1 Y-0.5
G1 X45
G1 Y-0.5
G1 X-45
G1 Z10.000 F1200
G90
G1 Y250 F30000
G1 X138
G1 Y261
G0 Z-1.01 F1200
${Hr}
M109 S140
M106 S255
M211 R
M1002 judge_flag g29_before_print_flag
G90
G1 Z5 F1200
G1 X0 Y0 F30000
G29.2 S1
M190 S${u}
M109 S140
M106 S0
M622 J1
M1002 gcode_claim_action : 1
${g}
M400
M500
M623
M1002 judge_flag g29_before_print_flag
M622 J0
M1002 gcode_claim_action : 13
G28
M623
G1 X108.000 Y-0.500 F30000
G1 Z0.300 F1200
M400
G2814 Z0.32
M104 S${s}
M400
M900 S
M900 C
G90
M83
M109 S${s}
${$(8)}
${Z}
M900 R
M1002 judge_flag extrude_cali_flag
M622 J1
G90
G1 X108.000 Y1.000 F30000
G91
G1 Z-0.700 F1200
G90
M83
${$(10)}
${Z}
M623
G1 Z0.2
${A}
G29.4`}const h0=[262.5,260,262,260.5,261.5,261].map(o=>`G0 Z0.5 F20000
G0 X125 Y${o.toFixed(1)}
G0 Z-1.01
G0 X131 F211
G0 X124`).join(`
`),Dt=`G0 F6000 X228.500 Y4.500 Z0.000
M960 S0 P1
M973 S1
M400 P800
M971 S6 P0
M973 S2 P0
M400 P500
G0 Z0.000 F12000
M960 S0 P0
M960 S1 P1
G0 X221.00 Y4.50
M400 P200
M971 S5 P1
M973 S2 P1
M400 P500
M960 S0 P0
M960 S2 P1
G0 X228.5 Y11.0
M400 P200
M971 S5 P3
G0 Z0.500 F12000
M960 S0 P0
M960 S2 P1
G0 X228.5 Y11.0
M400 P200
M971 S5 P4
M973 S2 P0
M400 P500
M960 S0 P0
M960 S1 P1
G0 X221.00 Y4.50
M400 P500
M971 S5 P2
M963 S1
M400 P1500
M964
T1100`;function d0({slow:o,fast:n,flex:t,nozzle:s,initial:u}){function c(p,g,b=!1){const G=[];for(let _=p;_<=g;_+=5){const $=_%10===5||b&&_===g?n:o;G.push(`G1 X${_}.000 E0.31181 F${$}`)}return G.join(`
`)}const h=["0.040","0.020","0.000"].map((p,g)=>`M900 K${p}
G0 X45.000 F30000
G0 Y${8+2*g}.000 F30000
G1 F1500.000 E0.800
G1 X65.000 E1.24726 F${o}
${c(70,180,!0)}
G1 F1500.000 E-0.800
G1 X183 Z0.15 F30000
G1 X185
G1 Z1.0
G0 Y6.000 F30000
G1 Z0.3
${g===2?"":`M400
`}G0 X45.000 F30000`);return`M1002 judge_flag extrude_cali_flag
M622 J1
M1002 gcode_claim_action : 8
T1000
G0 F1200.0 X231 Y15 Z0.2 E0.741
G0 F1200.0 X226 Y15 Z0.2 E0.275
G0 F1200.0 X226 Y8 Z0.2 E0.384
G0 F1200.0 X216 Y8 Z0.2 E0.549
G0 F1200.0 X216 Y1.5 Z0.2 E0.357
G0 X48.0 E12.0 F${n}
G0 X48.0 Y14 E0.92 F1200.0
G0 X35.0 Y6.0 E1.03 F1200.0
T1000
M83
M204 S5000
G0 X35.000 Y6.000 Z0.300 F30000 E0
G1 F1500.000 E0.800
M106 S0
G0 X185.000 E9.35441 F${n}
G0 X187 Z0
G1 F1500.000 E-0.800
G0 Z1
G0 X180 Z0.3 F18000
M900 L1000.0 M1.0
${h.join(`
`)}
M623
M1002 judge_flag extrude_cali_flag
M622 J0
G0 X231 Y1.5 F30000
G0 X18 E14.3 F${n}
M623
M104 S140
M400
M18 E
M500 R
M973 S3 P14
G1 X120 Y1.0 Z0.3 F18000.0
T1100
G1 X235.0 Y1.0 Z0.3 F18000.0
M400 P100
M960 S1 P1
M400 P100
M973 S6 P0
M960 S0 P0
G1 X240.0 Y6.0 Z0.3 F18000.0
M960 S2 P1
M400 P100
M973 S6 P1
M960 S0 P0
M1002 judge_flag extrude_cali_flag
M622 J1
M973 S3 P1
M400 P500
M973 S1
${Dt}
${Dt}
G1 Z3 F3000
M400
M500
M104 S${s}
T1100
M400 P400
M960 S0 P0
G0 F30000.000 Y10.000 X65.000 Z0.000
M400 P400
M960 S1 P1
M400 P50
M969 S1 N3 A2000
G0 F360.000 X181.000 Z0.000
M980.3 A70.000 B${t?74.8733:94.1106} C5.000 D${t?299.493:376.442} E5.000 F175.000 H1.000 I0.000 J0.020 K0.040
M400 P100
G0 F20000
G0 Z1
T1000
G0 X45.000 Y4.000 F30000
M969 S0
M960 S0 P0
G1 Z2 F20000
T1000
G0 X45.000 Y4.000 F30000 E0
M109 S${s}
G0 Z0.3
G1 F1500.000 E3.600
G1 X65.000 E1.24726 F${o}
${c(70,135)}
M1002 judge_last_extrude_cali_success
M622 J0
M400
M900 K0.02 M${t?.099831:.125481}
M623
${c(140,225)}
M973 S4
M623
M1002 gcode_claim_action : 0
M973 S4
M400
M109 S${u}
M960 S1 P0
M960 S2 P0
M106 S0
M106 P2 S0
M106 P3 S0
M975 S1
G90
M83
T1000
G1 E-0.8 F1800
G1 X18.0 Y2.5 Z0.8 F18000.0
G1 E0.8 F1800
M109 S${u}
G1 Z0.2
G0 X239 E15 F${n}
G0 Y12 E0.7 F${o}`}function p0(o,n){const{material:t,bed:s,initial:u,nozzle:c,flush:h,high:p,probe:g,slow:b,fast:G}=o,_=t!=="PLA"?"":n?`M106 P3 S180
M142 P1 R35 S40`:"M106 P3 S180",$=n?`G1 X128 Y128
G29.2 S1
M106 S0
G1 X128 Y128 F24000
G28 Z P0
M972 S5 P0
G1 X230 Y15 F24000`:`G1 X230 Y15
G29.2 S1
M106 S0`,A=n?`M976 S2 P1
G90
G1 X128 Y128 F20000
M976 S3 P2`:"";return`M201 X20000 Y20000 Z500 E5000
M203 X500 Y500 Z20 E30
M204 P20000 R5000 T20000
M205 X9.00 Y9.00 Z3.00 E2.50
M106 S0
M106 P2 S0
M104 S75
${n?"":"M710 A1 S255"}
M290 X40 Y40 Z2.6666666
G91
M17 Z0.4
G380 S2 Z30 F300
G380 S2 Z-25 F300
G1 Z5 F300
G90
M17 X1.2 Y1.2 Z0.75
M960 S5 P1
G90
M220 S100
M221 S100
M73.2 R1.0
M1002 set_gcode_claim_speed_level : 5
M221 X0 Y0 Z0
G29.1 Z0
M204 S10000
M1002 gcode_claim_action : 2
M140 S${s}
M190 S${s}
${n?"M977 S1 P60":""}
${_}
M106 P2 S100
M104 S${u}
G91
G0 Z10 F1200
G90
G28 X
M975 S1
G1 X60 F12000
G1 Y245
G1 Y265 F3000
M620 M
M620 S0A
M109 S${u}
G1 X120 F12000
G1 X20 Y50 F12000
G1 Y-3
T0
G1 X54 F12000
G1 Y265
M400
M621 S0A
M620.1 E F${h} T${p}
M412 S1
M109 S250
M106 P1 S0
G92 E0
G1 E50 F200
M400
M104 S${u}
G92 E0
G1 E50 F200
M400
M106 P1 S255
G92 E0
G1 E5 F300
M109 S${u-20}
G92 E0
G1 E-0.5 F300
G1 X70 F9000
G1 X76 F15000
G1 X65 F15000
G1 X76 F15000
G1 X65 F15000
G1 X80 F6000
G1 X95 F15000
G1 X80 F15000
G1 X165 F15000
M400
M106 P1 S0
M1002 gcode_claim_action : 14
M975 S1
M106 S255
G1 X65 Y230 F18000
G1 Y264 F6000
M109 S${u-20}
G1 X100 F18000
G0 X135 Y253 F20000
G28 Z P0 T300
G29.2 S0
G0 Z5 F20000
G1 X60 Y265
G92 E0
G1 E-0.5 F300
G1 X100 F5000
G1 X70 F15000
G1 X100 F5000
G1 X70 F15000
G1 X100 F5000
G1 X70 F15000
G1 X100 F5000
G1 X70 F15000
G1 X90 F5000
G0 X128 Y261 Z-1.5 F20000
M104 S140
M106 S255
M221 S
M221 Z0
G0 Z0.5 F20000
G0 X125 Y259.5 Z-1.01
G0 X131 F211
G0 X124
${h0}
G0 X128
${`G2 I0.5 J0 F300
`.repeat(4)}M109 S140
${`G2 I0.5 J0 F3000
`.repeat(4)}M221 R
G1 Z10 F1200
M400
G1 Z10
G1 F30000
${$}
M1002 judge_flag g29_before_print_flag
M622 J1
M1002 gcode_claim_action : 1
${g}
M400
M500
M623
M1002 judge_flag g29_before_print_flag
M622 J0
M1002 gcode_claim_action : 13
G28
M623
M975 S1
${_}
M106 P2 S100
M104 S${u}
G1 X128 Y128 Z10 F20000
M400 P200
M970.3 Q1 A7 B30 C80 H15 K0
M974 Q1 S2 P0
G1 X128 Y128 Z10 F20000
M400 P200
M970.3 Q0 A7 B30 C90 Q0 H15 K0
M974 Q0 S2 P0
M975 S1
G1 F30000
G1 X230 Y15
G28 X
${A}
M975 S1
G90
M83
T1000
G1 X18.0 Y1.0 Z0.8 F18000
M109 S${n?c:u}
G1 Z0.2
G0 E2 F300
G0 X240 E15 F${G}
G0 Y11 E0.700 F${b}
G0 X239.5
G0 E0.2
G0 Y1.5 E0.700
${n?"G0 X231 E0.700":"G0 X25 E15"} F${G}
M400
G29.1 Z-0.04
${n?d0(o):`M1002 gcode_claim_action : 0
M106 S0
M106 P2 S0
M106 P3 S0
M975 S1`}`}const jt={"PLA Basic":{material:"PLA",high:240,flush:523.843},"PETG HF":{material:"PETG",high:270,flush:523.843},"TPU 95A HF":{material:"TPU",high:250,flush:299.339},ABS:{material:"ABS",high:280,flush:399.119}};function Ae(o){return Number(o.toFixed(3))}function v0(o,n,t){const{printer:s,filament:u}=o,c=s==="A1 mini",h=c||s==="A1",{height:p}=ze(s),g=t+100>=p,b=g?p:Ae(t+100),G=Math.max(Ae(t+.5),g&&h?p:Ae(b-2)),_=["M106 P3 S0"];if(h&&_.push("G392 S0"),_.push("M400","G92 E0","G1 E-0.8 F1800",`G1 Z${Ae(t+.5)} F900`),h){_.push(`G1 X0 Y${Ae(n)} F18000`,"G1 X-13.0 F3000","M1002 judge_flag timelapse_record_flag","M622 J1");for(let $=0;$<30;$++)_.push("M400 P100","M971 S11 C11 O0");_.push("M991 S0 P-1","M623")}else for(let $=0;$<2;$++)_.push("G1 X65 Y245 F12000","G1 Y265 F3000");return _.push("M140 S0","M106 S0","M106 P2 S0","M106 P3 S0"),c?_.push("M620 S255","G1 X181 F12000","T255","G1 X0 F18000","G1 X-13.0 F3000","G1 X0 F18000"):h?_.push("M620 S255","G1 X267 F15000","T255","G1 X-28.5 F18000","G1 X-48.2 F3000","G1 X-28.5 F18000","G1 X-48.2 F3000"):_.push("G1 X100 F12000","M620 S255","G1 X20 Y50 F12000","G1 Y-3","T255","G1 X65 F12000","G1 Y265","G1 X100 F12000"),_.push("M621 S255","M104 S0"),h||_.push("M622.1 S1","M1002 judge_flag timelapse_record_flag","M622 J1","M400","M991 S0 P-1","M400 S3","M623"),_.push("M400","M17 S","M17 Z0.4",`G1 Z${b} F600`,`G1 Z${G}`,"M400 P100","M17 R"),h&&_.push("G90",c?"G1 X-13 Y180 F3600":"G1 X-48 Y180 F3600"),c&&G-1>=t+.5&&_.push("G91","G1 Z-1 F600","G90","M83"),_.push("M220 S100","M201.2 K1.0","M73.2 R1.0","M1002 set_gcode_claim_speed_level : 0"),h?_.push("M400","M18 X Y Z"):_.push("M17 X0.8 Y0.8 Z0.5"),s==="X1 Carbon"&&_.push("M960 S5 P0"),u==="ABS"&&_.push("M106 P3 S178"),_}function m0(o,{min:n,max:t},s){if(!zr(o)||o.printer==="Generic Marlin")throw new Error("Check the print settings.");const{printer:u,filament:c}=o,h=ze(u).width/2,[p,g]=n,[b,G]=t;if(!(b>p&&G>g&&s>0)||!Tt(u,p-h,g-h,b-h,G-h,s))throw new Error("The model exceeds the printable area.");const _=u==="A1 mini",$=_||u==="A1",A=c==="TPU 95A HF",Z=`G29 ${$?"A1":"A"} X${Ae(p-2)} Y${Ae(g-2)} I${Ae(b-p+4)} J${Ae(G-g+4)}`,Y={...jt[c],...Or(o),initial:Vr(o),probe:Z,flex:A,flush:$&&c==="PETG HF"?449.008:jt[c].flush,fast:A?4800:6033.27,slow:A?1200:1508.32},j=($?f0(Y,_):p0(Y,u==="X1 Carbon")).split(`
`).filter(Boolean);return c==="ABS"&&j.push("M106 P3 S178"),j.push("G90","G21","M83"),c==="PLA Basic"?$?j.push("M106 P3 S200"):j.push("M106 P3 S150","M142 P1 R35 S40"):A&&$?_||j.push("M106 P3 S255"):c!=="ABS"&&j.push("M106 P3 S180"),j.push("M981 S1 P20000","M106 S0"),$||j.push("M106 P2 S0"),j.push(`M109 S${Y.initial}`,"G90","G21","M83","G92 E0","G1 E-0.8 F1800","G1 Z5 F900"),{start:j,end:v0(o,(g+G)/2,s)}}function M0(o,n,t,s,u){const c=[];let h,p=n(o-1);try{for(let g=o-1;g>0;g--){let b=function($){return _.push($),$};const G=p;p=n(g-1);const _=[G];try{const $=b(p.offset(t,"Miter"));if(h&&b(h.intersect($)).area()>.01)throw new Error("The model blocks a support’s path to the plate. Reorient the model or use Bambu Studio.");const A=b(G.subtract($));if(A.area()<=.01)continue;const Z=b(A.offset(-s,"Miter")),Y=b(Z.offset(s+.01,"Miter"));if(g<2||Z.isEmpty()||b(A.subtract(Y)).area()>.01)throw new Error("There’s too little room for support under this overhang. Reorient the model or use Bambu Studio.");const B=h?h.add(A):A.simplify();if(h?.delete(),h=B,h.numVert()>5e4)throw new Error("These supports are too complex. Try a simpler model.");c.push({top:g-2,walls:b(A.offset(-s/2,"Miter")).toPolygons(),fill:b(A.offset(-u,"Miter")).toPolygons()})}finally{_.forEach($=>$.delete())}}return c}finally{p.delete(),h?.delete()}}const Nt=Math.PI*(1.75/2)**2,yr=3,er="This job exceeds the browser slicer’s limit. Try a simpler model or a larger layer height.",_r="Use a closed STL with consistent face normals.",Jr="The model has a layer too thin for this nozzle. Try a different orientation or model.";function*Kr(o,n,t){const s=new Map;let u=0;const c=t?1:0,h=1-c;for(const p of o){let g=p[p.length-1];for(const b of p){const G=Math.min(g[h],b[h]),_=Math.max(g[h],b[h]);for(let $=Math.ceil(G/n);$<Math.ceil(_/n);$++){if(++u>25e4)throw new Error(er);const A=g[c]+($*n-g[h])*(b[c]-g[c])/(b[h]-g[h]);s.has($)||s.set($,[]),s.get($).push(A)}g=b}}for(const p of[...s.keys()].sort((g,b)=>g-b)){const g=s.get(p).sort((G,_)=>G-_);if(g.length%2)throw new Error(_r);p%2&&g.reverse();const b=G=>t?[p*n,G]:[G,p*n];for(let G=0;G<g.length;G+=2)Math.abs(g[G]-g[G+1])>=.1&&(yield[b(g[G]),b(g[G+1])])}}function g0(o,n,t,s){const{width:u,height:c}=ze(o.printer),h=u/2,p=h-4,{nozzle:g,bed:b,density:G,fan:_,fanAfter:$,retraction:A,retractSpeed:Z,flow:Y}=Xt(o),B=o.printer==="Generic Marlin"?null:m0(o,s,n*o.layer),j=[],J=`G1 E-${A} F${Z*60}`,U=B?[`; printer_model = ${Ke(o.printer)}`,`; printer_settings_id = ${Ke(o.printer)} 0.4 nozzle`,`; filament_settings_id = Bambu ${o.filament}`,"; curr_bed_type = Textured PEI Plate",...B.start]:["; WebCAD Generic Marlin 220x220x250 / 0.4 mm nozzle / 1.75 mm filament","G21","G90","M83","M107",`M140 S${b}`,"M104 S150",`M190 S${b}`,"G28","G0 Z5 F600","G0 X4.5 Y5 F6000",`M109 S${g}`,"G92 E0"];let I=[4.5-h,5-h],O=0,ee=0,Q=0;const C=([k,re])=>Math.hypot(k-I[0],re-I[1]);function P([k,re]){if(!(Math.abs(k)<=p&&Math.abs(re)<=p))throw new Error(_r);return`X${(k+h).toFixed(3)} Y${(re+h).toFixed(3)}`}function q(k,re,L=!1){if(U.length>9e5)throw new Error(er);const fe=B&&O===0,N=C(k[0]),le=N>2&&O>0;le&&U.push(J),(fe||N>0)&&U.push(`G0 ${P(k[0])} F6000`),fe&&U.push(`G0 Z${Q.toFixed(3)} F600`,"G1 E0.8 F1800"),le&&U.push(`G1 E${A} F${Z*60}`),ee+=N/100+(le?2*A/Z:0),I=k[0];for(let K=1;K<k.length+Number(L);K++){const ie=k[K%k.length],V=C(ie);if(V<.001)continue;const te=V*t*o.layer*Y;O+=te,ee+=V/re,U.push(`G1 ${P(ie)} E${(te/Nt).toFixed(5)} F${re*60}`),I=ie}}return!B&&s.min[0]>6&&(U.push(`G0 Z${o.layer} F600`),q([I,[I[0],I[1]+70]],15)),{path:q,feature(k){B&&U.push(`; FEATURE: ${k}`)},layer(k){Q=(k+1)*o.layer,B?(U.push("; CHANGE_LAYER",`; Z_HEIGHT: ${Q.toFixed(3)}`,`; LAYER_HEIGHT: ${o.layer}`,"G92 E0",`M73 L${k+1}`,`M991 S0 P${k}`),j.push({index:U.length,elapsed:ee}),U.push(""),k===1&&Vr(o)!==g&&U.push(`M104 S${g}`)):U.push(`;LAYER:${k}`),(!B||k>0)&&U.push(`G0 Z${Q.toFixed(3)} F600`),k===$&&_&&U.push(`M106 S${_}`)},finish(){if(B){for(const{index:re,elapsed:L}of j)U[re]=`M73 P${Math.floor(100*L/ee)} R${Math.ceil((ee-L)/60)}`;U.push("; filament end gcode",...B.end,"M73 P100 R0","")}else U.push(J,"M104 S0","M140 S0","M107",`G0 Z${Math.min(c,Q+5).toFixed(3)} F600`,"M400","M84","");const k=Math.ceil(ee);return["; generated by WebCAD",`; ${o.filament} / ${o.layer} mm / ${o.walls} walls / ${o.infill}% infill`,`; filament used [mm] = ${(O/Nt).toFixed(2)}`,`; filament used [g] = ${(O*G/1e3).toFixed(2)}`,`; total estimated time: ${Math.floor(k/60)}m ${k%60}s`,`; total layer number: ${n}`,U.join(`
`)].join(`
`)}}}async function y0(o,n){if(!zr(n))throw new Error("Check the print settings.");const{layer:t,walls:s,infill:u,filament:c}=n,{width:h,maxZ:p}=ze(n.printer),g=h/2;if(!o.length||o.length%9||o.length>9*s0||!o.every(Number.isFinite))throw new Error(_r);const b=await a0(),G=new Uint32Array(o.length/3);for(let Z=0;Z<G.length;Z++)G[Z]=Z;let _;try{_=c0(b,{positions:o.slice(),triangles:G},!0)}catch{throw new Error(_r)}const $=new Map,A=performance.now();try{let Z=function(C){if(performance.now()-A>3e4)throw new Error(er);const P=_.slice(Math.min((C+.5)*t,B[2]-1e-5));if(P.numVert()>5e4)throw P.delete(),new Error(er);return P};const{min:Y,max:B}=_.boundingBox();if(Y[2]<0||!Tt(n.printer,Y[0],Y[1],B[0],B[1],B[2]))throw new Error("The model exceeds the printable area.");const j=Math.min(Math.floor(p/t),Math.round(B[2]/t));if(Y[2]!==0||j<1)throw new Error(Jr);const J=Ue-t*(1-Math.PI/4),{wallSpeed:U,fillSpeed:I}=vr[c],O=g0(n,j,J,{min:[Y[0]+g,Y[1]+g],max:[B[0]+g,B[1]+g]}),ee=Math.max(t,Ue/2)+.025,Q=n.supports?M0(j,Z,ee,Ue,J):[];for(let C=0;C<j;C++){let P=function(L){return re.push(L),L};if(performance.now()-A>3e4)throw new Error(er);const q=C-yr-1;$.get(q)?.delete(),$.delete(q);for(let L=C;L<j&&L<=C+yr;L++)$.has(L)||$.set(L,Z(L));const k=$.get(C);if(k.isEmpty())throw new Error(Jr);const re=[];try{if(C>0&&!n.supports){const N=P($.get(C-1).offset(ee,"Miter"));if(P(k.subtract(N)).area()>.01)throw n.printer!=="Generic Marlin"?new Error("Turn on supports or reorient the model."):new Error("This model needs support. Reorient it or use a slicer with supports.")}O.layer(C);for(const N of Q){if(C>N.top)break;O.feature("Support");const le=C?U:18;for(const ie of N.walls)O.path(ie,le,!0);const K=C===0||C>=N.top-1?J:J*6;for(const ie of Kr(N.fill,K,C%2===1))O.path(ie,le)}for(let N=s-1;N>=0;N--){const le=P(k.offset(-Ue/2-N*J,"Miter")),K=P(le.simplify(.01)).toPolygons();if(!N&&!K.length)throw new Error(Jr);K.length&&O.feature(N?"Inner wall":"Outer wall");for(const ie of K)O.path(ie,C?U:18,!0)}const L=P(k.offset(-s*J,"Miter"));if(L.isEmpty())continue;let fe=L;if(C>=yr&&C<j-yr&&u<100){const N=P(b.CrossSection.intersection([...$.values()])),le=P(N.offset(-J,"Miter"));if(fe=P(L.subtract(le)),u){const K=P(L.intersect(le));O.feature("Sparse infill");for(const ie of Kr(K.toPolygons(),J*100/u,C%2===1))O.path(ie,I)}}O.feature(C===0?"Bottom surface":C===j-1?"Top surface":"Internal solid infill");for(const N of Kr(fe.toPolygons(),J,C%2===1))O.path(N,C?U:18)}finally{re.forEach(L=>L.delete())}}return{gcode:O.finish(),mesh:n.printer==="Generic Marlin"?void 0:u0(_)}}finally{$.forEach(Z=>Z.delete()),_.delete()}}self.onmessage=async({data:o})=>{try{const{gcode:n,mesh:t}=await y0(o.positions,o.settings),s=n0(n,!!t),u=new Blob([n],{type:"text/plain;charset=utf-8"}),c=t&&Kn(t,o.settings,n,s);self.postMessage({...s,file:u,job:c},{transfer:[s.path.deposition.buffer,s.path.travel.buffer]})}catch(n){self.postMessage({error:n instanceof Error?n.message:"Could not slice this model."})}};var _0=Object.freeze({__proto__:null})})();
