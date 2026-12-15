(function(){"use strict";const pn=o=>o/4294967296|0,vn=o=>o>>>0;function mn(o,n,r,a){const u=pn(r),l=vn(r);o.setUint32(n,a?l:u,a),o.setUint32(n+4,a?u:l,a)}function hr(o){return o instanceof Uint8Array||ArrayBuffer.isView(o)&&o.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in o&&o.BYTES_PER_ELEMENT===1}const st=o=>o?`"${o}" `:"";function Zt(o,n=""){if(typeof o!="number")throw new TypeError(st(n)+"expected number, got "+typeof o);if(!Number.isSafeInteger(o)||o<0)throw new RangeError(st(n)+"expected integer >= 0, got "+o);return o}function Mn(o,n=""){if(typeof o!="boolean")throw new TypeError(st(n)+"expected boolean, got type="+typeof o);return o}function Yt(o,n,r=""){if(hr(o)&&n===void 0)return o;const a=hr(o),u="",l=a?`length=${o.length}`:`type=${typeof o}`,h=st(r)+"expected Uint8Array"+u+", got "+l;throw a?new RangeError(h):new TypeError(h)}function dr(o,n=!0){if(n!==!0&&n!==!1)throw new TypeError('"checkFinished" expected boolean, got type='+typeof n);if(o.destroyed)throw new Error("hash was destroyed");if(n&&o.finished)throw new Error("digest() was already called")}function gn(o,n){Yt(o,void 0,"output");const r=n.outputLen;if(!(o.length>=r))throw new RangeError('"output" expected length >= '+r)}function pr(o){return new DataView(o.buffer,o.byteOffset,o.byteLength)}const yn=typeof Uint8Array.from([]).toHex=="function"&&typeof Uint8Array.fromHex=="function",_n=Array.from({length:256},(o,n)=>n.toString(16).padStart(2,"0"));function Gn(o){if(Yt(o),yn)return o.toHex();const n=[];let r="";for(const a of o)n.push(_n[a]),n.length===4096&&(r+=n.join(""),n.length=0);return r+n.join("")}function Sn(o,n,r){const a=n(void 0);return o.outputLen=a.outputLen,o.blockLen=a.blockLen,o.canXOF=a.canXOF,o.create=u=>n(u),Object.freeze(o)}function Fn(o,n){return Sn((a,u)=>{const l=o(u);try{return l.update(a).digest()}catch(h){throw l.destroy(),h}},o)}class wn{blockLen;outputLen;canXOF=!1;padOffset;isLE;buffer;view;finished=!1;length=0;pos=0;destroyed=!1;constructor(n,r,a,u){Zt(n,"blockLen"),Zt(r,"outputLen"),Zt(a,"padOffset"),Mn(u,"isLE"),this.blockLen=n,this.outputLen=r,this.padOffset=a,this.isLE=u,this.buffer=new Uint8Array(n),this.view=pr(this.buffer)}update(n){dr(this),Yt(n);const{view:r,buffer:a,blockLen:u}=this,l=n.length;let h=!1;for(let p=0;p<l;){const g=Math.min(u-this.pos,l-p);if(g===u){if(l-p<2*u&&n.byteLength-p>=u){a.set(l===u?n:n.subarray(p,p+u)),this.process(r,0),a.fill(0),p+=u,h=!0;continue}const b=pr(n);for(;u<=l-p;p+=u)this.process(b,p);h=!0;continue}a.set(p===0&&g===l?n:n.subarray(p,p+g),this.pos),this.pos+=g,p+=g,this.pos===u&&(this.process(r,0),this.pos=0,h=!0)}return this.length+=n.length,h&&this.roundClean(),this}digestInto(n){dr(this),gn(n,this),this.finished=!0;const{buffer:r,view:a,blockLen:u,isLE:l}=this;let{pos:h}=this;r[h++]=128,r.fill(0,h),this.padOffset>u-h&&(this.process(a,0),r.fill(0)),mn(a,u-8,this.length*8,l),this.process(a,0),this.roundClean();const p=this.outputLen,g=p/4,b=this.get();if(p%4||g>b.length)throw new Error("invalid outputLen");for(let G=0,_=0;G<g;G++,_+=4){const S=b[G];l?(n[_]=S,n[_+1]=S>>>8,n[_+2]=S>>>16,n[_+3]=S>>>24):(n[_]=S>>>24,n[_+1]=S>>>16,n[_+2]=S>>>8,n[_+3]=S)}}digest(){const{buffer:n,outputLen:r}=this;this.digestInto(n);const a=n.slice(0,r);return this.destroy(),a}_cloneIntoMeta(n){const{buffer:r,length:a,finished:u,destroyed:l,pos:h}=this;return n.destroyed=l,n.finished=u,n.length=a,n.pos=h,h&&n.buffer.set(r),n}clone(){return this._cloneInto()}}const bn=Uint32Array.from([1732584193,4023233417,2562383102,271733878,3285377520]),$n=Math.pow(2,32),ye=Int32Array.from({length:64},(o,n)=>Math.floor($n*Math.abs(Math.sin(n+1)))),lt=(o,n,r,a,u,l)=>{const h=(o+u|0)+(a^n&(r^a))|0;return n+(h<<l|h>>>32-l)|0},ut=(o,n,r,a,u,l)=>{const h=(o+u|0)+(n&a^r&~a)|0;return n+(h<<l|h>>>32-l)|0},ct=(o,n,r,a,u,l)=>{const h=(o+u|0)+(n^(r^a))|0;return n+(h<<l|h>>>32-l)|0},ft=(o,n,r,a,u,l)=>{const h=(o+u|0)+(r^(n|~a))|0;return n+(h<<l|h>>>32-l)|0},ht=bn.slice(0,4),pe=new Int32Array(new ArrayBuffer(64));class Pn extends wn{A=ht[0]|0;B=ht[1]|0;C=ht[2]|0;D=ht[3]|0;constructor(){super(64,16,8,!0)}get(){const{A:n,B:r,C:a,D:u}=this;return[n,r,a,u]}set(n,r,a,u){this.A=n|0,this.B=r|0,this.C=a|0,this.D=u|0}_cloneInto(n){return(n||=new this.constructor).set(...this.get()),this._cloneIntoMeta(n)}process(n,r){for(let p=0;p<16;p++,r+=4)pe[p]=n.getInt32(r,!0);let{A:a,B:u,C:l,D:h}=this;for(let p=0;p<16;p+=4)a=lt(a,u,l,h,ye[p]+pe[p]|0,7),h=lt(h,a,u,l,ye[p+1]+pe[p+1]|0,12),l=lt(l,h,a,u,ye[p+2]+pe[p+2]|0,17),u=lt(u,l,h,a,ye[p+3]+pe[p+3]|0,22);for(let p=16;p<32;p+=4)a=ut(a,u,l,h,ye[p]+pe[5*p+1&15]|0,5),h=ut(h,a,u,l,ye[p+1]+pe[5*(p+1)+1&15]|0,9),l=ut(l,h,a,u,ye[p+2]+pe[5*(p+2)+1&15]|0,14),u=ut(u,l,h,a,ye[p+3]+pe[5*(p+3)+1&15]|0,20);for(let p=32;p<48;p+=4)a=ct(a,u,l,h,ye[p]+pe[3*p+5&15]|0,4),h=ct(h,a,u,l,ye[p+1]+pe[3*(p+1)+5&15]|0,11),l=ct(l,h,a,u,ye[p+2]+pe[3*(p+2)+5&15]|0,16),u=ct(u,l,h,a,ye[p+3]+pe[3*(p+3)+5&15]|0,23);for(let p=48;p<64;p+=4)a=ft(a,u,l,h,ye[p]+pe[7*p&15]|0,6),h=ft(h,a,u,l,ye[p+1]+pe[7*(p+1)&15]|0,10),l=ft(l,h,a,u,ye[p+2]+pe[7*(p+2)&15]|0,15),u=ft(u,l,h,a,ye[p+3]+pe[7*(p+3)&15]|0,21);this.set(a+this.A|0,u+this.B|0,l+this.C|0,h+this.D|0)}roundClean(){for(let n=0;n<16;n++)pe[n]=0}destroy(){this.destroyed=!0,this.set(0,0,0,0),this.buffer.fill(0)}}const En=Fn(()=>new Pn);var _e=Uint8Array,Se=Uint16Array,Bt=Int32Array,Rt=new _e([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),kt=new _e([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),vr=new _e([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),mr=function(o,n){for(var r=new Se(31),a=0;a<31;++a)r[a]=n+=1<<o[a-1];for(var u=new Bt(r[30]),a=1;a<30;++a)for(var l=r[a];l<r[a+1];++l)u[l]=l-r[a]<<5|a;return{b:r,r:u}},Mr=mr(Rt,2),Tn=Mr.b,It=Mr.r;Tn[28]=258,It[258]=28;for(var Xn=mr(kt,0),gr=Xn.r,Dt=new Se(32768),se=0;se<32768;++se){var xe=(se&43690)>>1|(se&21845)<<1;xe=(xe&52428)>>2|(xe&13107)<<2,xe=(xe&61680)>>4|(xe&3855)<<4,Dt[se]=((xe&65280)>>8|(xe&255)<<8)>>1}for(var Le=(function(o,n,r){for(var a=o.length,u=0,l=new Se(n);u<a;++u)o[u]&&++l[o[u]-1];var h=new Se(n);for(u=1;u<n;++u)h[u]=h[u-1]+l[u-1]<<1;var p;if(r){p=new Se(1<<n);var g=15-n;for(u=0;u<a;++u)if(o[u])for(var b=u<<4|o[u],G=n-o[u],_=h[o[u]-1]++<<G,S=_|(1<<G)-1;_<=S;++_)p[Dt[_]>>g]=b}else for(p=new Se(a),u=0;u<a;++u)o[u]&&(p[u]=Dt[h[o[u]-1]++]>>15-o[u]);return p}),Re=new _e(288),se=0;se<144;++se)Re[se]=8;for(var se=144;se<256;++se)Re[se]=9;for(var se=256;se<280;++se)Re[se]=7;for(var se=280;se<288;++se)Re[se]=8;for(var dt=new _e(32),se=0;se<32;++se)dt[se]=5;var Cn=Le(Re,9,0),xn=Le(dt,5,0),yr=function(o){return(o+7)/8|0},_r=function(o,n,r){return(r==null||r>o.length)&&(r=o.length),new _e(o.subarray(n,r))},An=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],pt=function(o,n,r){var a=new Error(n||An[o]);if(a.code=o,Error.captureStackTrace&&Error.captureStackTrace(a,pt),!r)throw a;return a},Xe=function(o,n,r){r<<=n&7;var a=n/8|0;o[a]|=r,o[a+1]|=r>>8},He=function(o,n,r){r<<=n&7;var a=n/8|0;o[a]|=r,o[a+1]|=r>>8,o[a+2]|=r>>16},jt=function(o,n){for(var r=[],a=0;a<o.length;++a)o[a]&&r.push({s:a,f:o[a]});var u=r.length,l=r.slice();if(!u)return{t:wr,l:0};if(u==1){var h=new _e(r[0].s+1);return h[r[0].s]=1,{t:h,l:1}}r.sort(function(q,re){return q.f-re.f}),r.push({s:-1,f:25001});var p=r[0],g=r[1],b=0,G=1,_=2;for(r[0]={s:-1,f:p.f+g.f,l:p,r:g};G!=u-1;)p=r[r[b].f<r[_].f?b++:_++],g=r[b!=G&&r[b].f<r[_].f?b++:_++],r[G++]={s:-1,f:p.f+g.f,l:p,r:g};for(var S=l[0].s,a=1;a<u;++a)l[a].s>S&&(S=l[a].s);var X=new Se(S+1),k=Nt(r[G-1],X,0);if(k>n){var a=0,R=0,x=k-n,D=1<<x;for(l.sort(function(re,Z){return X[Z.s]-X[re.s]||re.f-Z.f});a<u;++a){var ne=l[a].s;if(X[ne]>n)R+=D-(1<<k-X[ne]),X[ne]=n;else break}for(R>>=x;R>0;){var O=l[a].s;X[O]<n?R-=1<<n-X[O]++-1:++a}for(;a>=0&&R;--a){var Y=l[a].s;X[Y]==n&&(--X[Y],++R)}k=n}return{t:new _e(X),l:k}},Nt=function(o,n,r){return o.s==-1?Math.max(Nt(o.l,n,r+1),Nt(o.r,n,r+1)):n[o.s]=r},Gr=function(o){for(var n=o.length;n&&!o[--n];);for(var r=new Se(++n),a=0,u=o[0],l=1,h=function(g){r[a++]=g},p=1;p<=n;++p)if(o[p]==u&&p!=n)++l;else{if(!u&&l>2){for(;l>138;l-=138)h(32754);l>2&&(h(l>10?l-11<<5|28690:l-3<<5|12305),l=0)}else if(l>3){for(h(u),--l;l>6;l-=6)h(8304);l>2&&(h(l-3<<5|8208),l=0)}for(;l--;)h(u);l=1,u=o[p]}return{c:r.subarray(0,a),n}},Je=function(o,n){for(var r=0,a=0;a<n.length;++a)r+=o[a]*n[a];return r},Sr=function(o,n,r){var a=r.length,u=yr(n+2);o[u]=a&255,o[u+1]=a>>8,o[u+2]=o[u]^255,o[u+3]=o[u+1]^255;for(var l=0;l<a;++l)o[u+l+4]=r[l];return(u+4+a)*8},Fr=function(o,n,r,a,u,l,h,p,g,b,G){Xe(n,G++,r),++u[256];for(var _=jt(u,15),S=_.t,X=_.l,k=jt(l,15),R=k.t,x=k.l,D=Gr(S),ne=D.c,O=D.n,Y=Gr(R),q=Y.c,re=Y.n,Z=new Se(19),B=0;B<ne.length;++B)++Z[ne[B]&31];for(var B=0;B<q.length;++B)++Z[q[B]&31];for(var E=jt(Z,7),J=E.t,j=E.l,N=19;N>4&&!J[vr[N-1]];--N);var ie=b+5<<3,Q=Je(u,Re)+Je(l,dt)+h,H=Je(u,S)+Je(l,R)+h+14+3*N+Je(Z,J)+2*Z[16]+3*Z[17]+7*Z[18];if(g>=0&&ie<=Q&&ie<=H)return Sr(n,G,o.subarray(g,g+b));var le,K,fe,V;if(Xe(n,G,1+(H<Q)),G+=2,H<Q){le=Le(S,X,0),K=S,fe=Le(R,x,0),V=R;var ee=Le(J,j,0);Xe(n,G,O-257),Xe(n,G+5,re-1),Xe(n,G+10,N-4),G+=14;for(var B=0;B<N;++B)Xe(n,G+3*B,J[vr[B]]);G+=3*N;for(var ge=[ne,q],Pe=0;Pe<2;++Pe)for(var be=ge[Pe],B=0;B<be.length;++B){var Fe=be[B]&31;Xe(n,G,ee[Fe]),G+=J[Fe],Fe>15&&(Xe(n,G,be[B]>>5&127),G+=be[B]>>12)}}else le=Cn,K=Re,fe=xn,V=dt;for(var B=0;B<p;++B){var ve=a[B];if(ve>255){var Fe=ve>>18&31;He(n,G,le[Fe+257]),G+=K[Fe+257],Fe>7&&(Xe(n,G,ve>>23&31),G+=Rt[Fe]);var We=ve&31;He(n,G,fe[We]),G+=V[We],We>3&&(He(n,G,ve>>5&8191),G+=kt[We])}else He(n,G,le[ve]),G+=K[ve]}return He(n,G,le[256]),G+K[256]},Wn=new Bt([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),wr=new _e(0),Zn=function(o,n,r,a,u,l){var h=l.z||o.length,p=new _e(a+h+5*(1+Math.ceil(h/7e3))+u),g=p.subarray(a,p.length-u),b=l.l,G=(l.r||0)&7;if(n){G&&(g[0]=l.r>>3);for(var _=Wn[n-1],S=_>>13,X=_&8191,k=(1<<r)-1,R=l.p||new Se(32768),x=l.h||new Se(k+1),D=Math.ceil(r/3),ne=2*D,O=function(Ee){return(o[Ee]^o[Ee+1]<<D^o[Ee+2]<<ne)&k},Y=new Bt(25e3),q=new Se(288),re=new Se(32),Z=0,B=0,E=l.i||0,J=0,j=l.w||0,N=0;E+2<h;++E){var ie=O(E),Q=E&32767,H=x[ie];if(R[Q]=H,x[ie]=Q,j<=E){var le=h-E;if((Z>7e3||J>24576)&&(le>423||!b)){G=Fr(o,g,0,Y,q,re,B,J,N,E-N,G),J=Z=B=0,N=E;for(var K=0;K<286;++K)q[K]=0;for(var K=0;K<30;++K)re[K]=0}var fe=2,V=0,ee=X,ge=Q-H&32767;if(le>2&&ie==O(E-ge))for(var Pe=Math.min(S,le)-1,be=Math.min(32767,E),Fe=Math.min(258,le);ge<=be&&--ee&&Q!=H;){if(o[E+fe]==o[E+fe-ge]){for(var ve=0;ve<Fe&&o[E+ve]==o[E+ve-ge];++ve);if(ve>fe){if(fe=ve,V=ge,ve>Pe)break;for(var We=Math.min(ge,ve-2),Gt=0,K=0;K<We;++K){var Oe=E-ge+K&32767,St=R[Oe],Ft=Oe-St&32767;Ft>Gt&&(Gt=Ft,H=Oe)}}}Q=H,H=R[Q],ge+=Q-H&32767}if(V){Y[J++]=268435456|It[fe]<<18|gr[V];var tt=It[fe]&31,wt=gr[V]&31;B+=Rt[tt]+kt[wt],++q[257+tt],++re[wt],j=E+fe,++Z}else Y[J++]=o[E],++q[o[E]]}}for(E=Math.max(E,j);E<h;++E)Y[J++]=o[E],++q[o[E]];G=Fr(o,g,b,Y,q,re,B,J,N,E-N,G),b||(l.r=G&7|g[G/8|0]<<3,G-=7,l.h=x,l.p=R,l.i=E,l.w=j)}else{for(var E=l.w||0;E<h+b;E+=65535){var me=E+65535;me>=h&&(g[G/8|0]=b,me=h),G=Sr(g,G+1,o.subarray(E,me))}l.i=h}return _r(p,0,a+yr(G)+u)},Yn=(function(){for(var o=new Int32Array(256),n=0;n<256;++n){for(var r=n,a=9;--a;)r=(r&1&&-306674912)^r>>>1;o[n]=r}return o})(),Bn=function(){var o=-1;return{p:function(n){for(var r=o,a=0;a<n.length;++a)r=Yn[r&255^n[a]]^r>>>8;o=r},d:function(){return~o}}},Rn=function(o,n,r,a,u){if(!u&&(u={l:1},n.dictionary)){var l=n.dictionary.subarray(-32768),h=new _e(l.length+o.length);h.set(l),h.set(o,l.length),o=h,u.w=l.length}return Zn(o,n.level==null?6:n.level,n.mem==null?u.l?Math.ceil(Math.max(8,Math.min(13,Math.log(o.length)))*1.5):20:12+n.mem,r,a,u)},br=function(o,n){var r={};for(var a in o)r[a]=o[a];for(var a in n)r[a]=n[a];return r},Me=function(o,n,r){for(;r;++n)o[n]=r,r>>>=8};function kn(o,n){return Rn(o,n||{},0,0)}var $r=function(o,n,r,a){for(var u in o){var l=o[u],h=n+u,p=a;Array.isArray(l)&&(p=br(a,l[1]),l=l[0]),l instanceof _e?r[h]=[l,p]:(r[h+="/"]=[new _e(0),p],$r(l,h,r,a))}},Pr=typeof TextEncoder<"u"&&new TextEncoder,In=typeof TextDecoder<"u"&&new TextDecoder,Dn=0;try{In.decode(wr,{stream:!0}),Dn=1}catch{}function we(o,n){var r;if(Pr)return Pr.encode(o);for(var a=o.length,u=new _e(o.length+(o.length>>1)),l=0,h=function(b){u[l++]=b},r=0;r<a;++r){if(l+5>u.length){var p=new _e(l+8+(a-r<<1));p.set(u),u=p}var g=o.charCodeAt(r);g<128||n?h(g):g<2048?(h(192|g>>6),h(128|g&63)):g>55295&&g<57344?(g=65536+(g&1047552)|o.charCodeAt(++r)&1023,h(240|g>>18),h(128|g>>12&63),h(128|g>>6&63),h(128|g&63)):(h(224|g>>12),h(128|g>>6&63),h(128|g&63))}return _r(u,0,l)}var zt=function(o){var n=0;if(o)for(var r in o){var a=o[r].length;a>65535&&pt(9),n+=a+4}return n},Er=function(o,n,r,a,u,l,h,p){var g=a.length,b=r.extra,G=p&&p.length,_=zt(b);Me(o,n,h!=null?33639248:67324752),n+=4,h!=null&&(o[n++]=20,o[n++]=r.os),o[n]=20,n+=2,o[n++]=r.flag<<1|(l<0&&8),o[n++]=u&&8,o[n++]=r.compression&255,o[n++]=r.compression>>8;var S=new Date(r.mtime==null?Date.now():r.mtime),X=S.getFullYear()-1980;if((X<0||X>119)&&pt(10),Me(o,n,X<<25|S.getMonth()+1<<21|S.getDate()<<16|S.getHours()<<11|S.getMinutes()<<5|S.getSeconds()>>1),n+=4,l!=-1&&(Me(o,n,r.crc),Me(o,n+4,l<0?-l-2:l),Me(o,n+8,r.size)),Me(o,n+12,g),Me(o,n+14,_),n+=16,h!=null&&(Me(o,n,G),Me(o,n+6,r.attrs),Me(o,n+10,h),n+=14),o.set(a,n),n+=g,_)for(var k in b){var R=b[k],x=R.length;Me(o,n,+k),Me(o,n+2,x),o.set(R,n+4),n+=4+x}return G&&(o.set(p,n),n+=G),n},jn=function(o,n,r,a,u){Me(o,n,101010256),Me(o,n+8,r),Me(o,n+10,r),Me(o,n+12,a),Me(o,n+16,u)};function Nn(o,n){n||(n={});var r={},a=[];$r(o,"",r,n);var u=0,l=0;for(var h in r){var p=r[h],g=p[0],b=p[1],G=b.level==0?0:8,_=we(h),S=_.length,X=b.comment,k=X&&we(X),R=k&&k.length,x=zt(b.extra);S>65535&&pt(11);var D=G?kn(g,b):g,ne=D.length,O=Bn();O.p(g),a.push(br(b,{size:g.length,crc:O.d(),c:D,f:_,m:k,u:S!=h.length||k&&X.length!=R,o:u,compression:G})),u+=30+S+x+ne,l+=76+2*(S+x)+(R||0)+ne}for(var Y=new _e(l+22),q=u,re=l-u,Z=0;Z<a.length;++Z){var _=a[Z];Er(Y,_.o,_,_.f,_.u,_.c.length);var B=30+_.f.length+zt(_.extra);Y.set(_.c,_.o+B),Er(Y,u,_,_.f,_.u,_.c.length,_.o,_.m),u+=16+B+(_.m?_.m.length:0)}return jn(Y,u,a.length,re,q),Y}const vt={"PLA Basic":{nozzle:220,bed:60,density:1.26,fan:255,wallSpeed:35,fillSpeed:45,retraction:.8,retractSpeed:30},"PETG HF":{nozzle:240,bed:70,density:1.28,fan:102,wallSpeed:32,fillSpeed:40,retraction:.8,retractSpeed:30},"TPU 95A HF":{nozzle:230,bed:35,density:1.22,fan:255,wallSpeed:20,fillSpeed:25,retraction:.6,retractSpeed:10},ABS:{nozzle:245,bed:95,density:1.04,fan:0,wallSpeed:32,fillSpeed:40,retraction:.8,retractSpeed:30}},zn=["Generic Marlin","A1 mini","A1","P1S","X1 Carbon"],Un=[.12,.16,.2,.24,.28],Ae=.42,On=Object.keys(vt),Vn={printer:"Generic Marlin",filament:"PLA Basic",layer:.2,walls:2,infill:15,supports:!1};function Ke(o){return o==="Generic Marlin"?o:"Bambu Lab "+o}function Ln(o,n){return n!=="ABS"||o!=="A1"&&o!=="A1 mini"}function Ut(o){const n=o;return!!n&&zn.includes(n.printer)&&On.includes(n.filament)&&Ln(n.printer,n.filament)&&Un.includes(n.layer)&&Number.isInteger(n.walls)&&n.walls>=1&&n.walls<=6&&Number.isInteger(n.infill)&&n.infill>=0&&n.infill<=100&&typeof n.supports=="boolean"&&!(n.printer==="Generic Marlin"&&n.supports)&&Object.keys(n).length===Object.keys(Vn).length}function Ue(o){const n=o==="Generic Marlin"?220:o==="A1 mini"?180:256,r=o==="A1 mini"||o==="A1"?n:250,a=o==="Generic Marlin"?r:r-.5,u=[];return(o==="P1S"||o==="X1 Carbon")&&u.push({x:0,width:18,depth:28},o==="P1S"?{x:239,width:17,depth:12}:{x:0,width:n,depth:16}),{width:n,height:r,maxZ:a,reserved:u}}function Tr(o,n,r,a,u,l){const{width:h,maxZ:p,reserved:g}=Ue(o),b=h/2,G=b-4;return n>=-G&&r>=-G&&a<=G&&u<=G&&l<=p&&!g.some(_=>r+b<_.depth&&a+b>=_.x&&n+b<_.x+_.width)}function Ot({filament:o,printer:n}){if(n==="Generic Marlin")return vt[o];const r=n==="A1"||n==="A1 mini";switch(o){case"PLA Basic":return{nozzle:220,bed:r?65:55};case"PETG HF":return{nozzle:r?240:245,bed:70};case"TPU 95A HF":return{nozzle:230,bed:n==="A1"?45:n==="A1 mini"?30:35};case"ABS":return{nozzle:270,bed:90}}}function Vt(o){if(o.printer!=="Generic Marlin"){if(o.filament==="PETG HF")return 230;if(o.filament==="ABS")return 260}return Ot(o).nozzle}function Xr(o){const{printer:n,filament:r}=o,a=vt[r];if(n==="Generic Marlin")return{...a,flow:1,fanAfter:2};const u=n==="A1"||n==="A1 mini",l={"PLA Basic":{flow:.98,fan:u?179:255,fanAfter:1},"PETG HF":{flow:u?.94:.95,fan:u?102:77,fanAfter:3},"TPU 95A HF":{flow:1,fan:255,fanAfter:1},ABS:{flow:.95,fan:26,fanAfter:3}};return{...a,...Ot(o),...l[r],retraction:.8}}const Hn={"A1 mini":"N1",A1:"N2S",P1S:"C12","X1 Carbon":"BL-P001"},Cr={"PLA Basic":"GFA00","PETG HF":"GFG02","TPU 95A HF":"GFU00",ABS:"GFB00"},Lt="#F2754E",mt="Metadata/plate_1.gcode",xr=128*1024*1024,Ar="The 3MF exceeds 128 MiB. Try a simpler model.",Qe='<?xml version="1.0" encoding="UTF-8"?>',Wr="http://schemas.bambulab.com/package/2021";function Zr(o,n){return we(`${Qe}
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
 <Relationship Target="/${o}" Id="rel-1" Type="${n}"/>
</Relationships>`)}function Jn({positions:o,triangles:n},r){const a=[];function u(){a.push(l.join(`
`)),l.length=0}const l=[`${Qe}
<model unit="millimeter" xml:lang="en-US" xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02" xmlns:BambuStudio="${Wr}">
 <metadata name="Application">BambuStudio-2.3.1+WebCAD</metadata>
 <metadata name="BambuStudio:3mfVersion">1</metadata>
 <metadata name="Description">Prepared with WebCAD.</metadata>
 <resources><object id="1" type="model"><mesh><vertices>`];for(let h=0;h<o.length;h+=3)l.push(`<vertex x="${o[h]}" y="${o[h+1]}" z="${o[h+2]}"/>`),l.length>=8192&&u();l.push("</vertices><triangles>");for(let h=0;h<n.length;h+=3)l.push(`<triangle v1="${n[h]}" v2="${n[h+1]}" v3="${n[h+2]}"/>`),l.length>=8192&&u();return l.push(`</triangles></mesh></object></resources>
 <build><item objectid="1" transform="1 0 0 0 1 0 0 0 1 ${r} ${r} 0" printable="1"/></build>
</model>`),u(),we(a.join(`
`))}function Kn({deposition:o,layers:n}){const{z:r,deposition:[a,u]}=n[0];let l=1/0,h=1/0,p=-1/0,g=-1/0,b=0;for(let X=a*3;X<u*3;X+=6){const k=o[X],R=-o[X+2],x=o[X+3],D=-o[X+5];l=Math.min(l,k,x),h=Math.min(h,R,D),p=Math.max(p,k,x),g=Math.max(g,R,D),b+=Math.hypot(x-k,D-R)}const G=Ae/2,_=[l-G,h-G,p+G,g+G].map(X=>Number(X.toFixed(3))),S=b*(Ae-r*(1-Math.PI/4));return we(JSON.stringify({version:2,bbox_all:_,bbox_objects:[{id:1,name:"model.stl",bbox:_,area:S,layer_height:r}],bed_type:"textured_plate",filament_colors:[Lt],filament_ids:[0],first_extruder:0,is_seq_print:!1,nozzle_diameter:.4}))}function Qn(o,n,r,a){const{printer:u,filament:l,layer:h,walls:p,infill:g,supports:b}=o,{nozzle:G,bed:_,density:S,flow:X}=Xr(o),k=u==="A1 mini"?"A1M":u==="A1"?"A1":"X1C",R=u!=="P1S"?k:l==="TPU 95A HF"?"P1S":a?"P1S 0.4 nozzle":"X1C",x={.12:"Fine",.16:"Optimal",.2:"Standard",.24:"Draft",.28:"Extra Draft"}[h],D={layer_height:String(h),initial_layer_print_height:String(h),wall_loops:String(p),sparse_infill_density:g+"%",sparse_infill_pattern:"zig-zag",enable_support:b?"1":"0",support_on_build_plate_only:"1"};return we(JSON.stringify({name:"project_settings",printer_model:Ke(u),printer_variant:"0.4",printer_technology:"FFF",printer_settings_id:Ke(u)+" 0.4 nozzle",nozzle_diameter:["0.4"],printable_area:["0x0",`${n}x0`,`${n}x${n}`,`0x${n}`],printable_height:String(r),curr_bed_type:"Textured PEI Plate",textured_plate_temp:[String(_)],textured_plate_temp_initial_layer:[String(_)],nozzle_temperature:[String(G)],nozzle_temperature_initial_layer:[String(Vt(o))],filament_settings_id:[`Bambu ${l} @BBL ${R}`],filament_ids:[Cr[l]],filament_type:[l.split(" ")[0]],filament_density:[String(S)],filament_flow_ratio:[String(X)],filament_diameter:["1.75"],filament_colour:[Lt],use_relative_e_distances:"1",print_settings_id:`${h.toFixed(2)}mm ${x} @BBL ${k}`,...D,different_settings_to_system:[Object.keys(D).join(";"),"",""]}))}function qn(o,n,r,{grams:a,time:u}){const l=/^; filament used \[mm\] = ([\d.]+)/m.exec(r)?.[1];if(!l||!a||!u)throw new Error("The print estimate is missing.");const h=Number(/(\d+)h/.exec(u)?.[1]??0)*3600+Number(/(\d+)m/.exec(u)?.[1]??0)*60+Number(/(\d+)s/.exec(u)?.[1]??0);return we(`${Qe}
<config>
 <header><header_item key="X-BBL-Client-Type" value="slicer"/></header>
 <plate>
  <metadata key="index" value="1"/>
  <metadata key="printer_model_id" value="${o}"/>
  <metadata key="nozzle_diameters" value="0.4"/>
  <metadata key="timelapse_type" value="0"/>
  <metadata key="prediction" value="${h}"/>
  <metadata key="weight" value="${a}"/>
  <metadata key="outside" value="false"/>
  <metadata key="support_used" value="${r.includes("; FEATURE: Support")}"/>
  <metadata key="label_object_enabled" value="false"/>
  <metadata key="filament_maps" value="1"/>
  <filament id="1" tray_info_idx="${Cr[n]}" type="${n.split(" ")[0]}" color="${Lt}" used_m="${Number(l)/1e3}" used_g="${a}"/>
 </plate>
</config>`)}function Yr(o,n,r){const{printer:a,filament:u}=n;if(!Ut(n)||a==="Generic Marlin")throw new Error("Check the printer and filament.");const{width:l,height:h}=Ue(a),p={"[Content_Types].xml":we(`${Qe}
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
 <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
 <Default Extension="model" ContentType="application/vnd.ms-package.3dmanufacturing-3dmodel+xml"/>
 <Default Extension="config" ContentType="application/xml"/>
 <Default Extension="json" ContentType="application/json"/>
 <Default Extension="gcode" ContentType="text/x.gcode"/>
 <Default Extension="md5" ContentType="text/plain"/>
 <Override PartName="/Metadata/project_settings.config" ContentType="application/json"/>
</Types>`),"_rels/.rels":Zr("3D/3dmodel.model","http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"),"3D/3dmodel.model":Jn(o,l/2),"Metadata/project_settings.config":Qn(n,l,h,!r),"Metadata/model_settings.config":we(`${Qe}
<config>
 <object id="1">
  <metadata key="name" value="model.stl"/>
  <metadata key="extruder" value="1"/>
  <part id="1" subtype="normal_part"><metadata key="name" value="model.stl"/></part>
 </object>
 <plate>
  <metadata key="plater_id" value="1"/>
  <metadata key="locked" value="false"/>
  <metadata key="filament_maps" value="1"/>${r?`
  <metadata key="gcode_file" value="${mt}"/>`:""}
  <model_instance>
   <metadata key="object_id" value="1"/>
   <metadata key="instance_id" value="0"/>
   <metadata key="identify_id" value="1"/>
  </model_instance>
 </plate>
</config>`)};if(r){const{gcode:b,preview:G}=r,_=b.slice(0,4096).split(`
`);if(!_.includes("; printer_model = "+Ke(a))||!_.includes("; filament_settings_id = Bambu "+u))throw new Error("The sliced job doesn’t match the selected printer or filament.");const S=we(b);p["Metadata/plate_1.json"]=Kn(G.path),p["Metadata/_rels/model_settings.config.rels"]=Zr(mt,Wr+"/gcode"),p["Metadata/slice_info.config"]=qn(Hn[a],u,b,G),p[mt+".md5"]=we(Gn(En(S)).toUpperCase()),p[mt]=S}if(Object.values(p).reduce((b,G)=>b+G.length,0)>xr)throw new Error(Ar);const g=Nn(p,{level:1});if(g.length>xr)throw new Error(Ar);return new Blob([g.buffer],{type:"model/3mf"})}function e0(o,n,r,a){return Yr(o,n,{gcode:r,preview:a})}function t0(o,n){return Yr(o,n)}const r0=/([A-Z])\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+))/gi,Mt=1e-4,gt=2*Math.PI,n0=2e6;function Br(o,n,r){const u=((r?o-n:n-o)%gt+gt)%gt;return u<1e-10?gt:u}function o0(o,n,r,a,u){if(r.I!==void 0||r.J!==void 0)return[o[0]+(r.I??0)*a,o[1]+(r.J??0)*a];if(r.R===void 0)return null;const l=Math.abs(r.R*a),h=n[0]-o[0],p=n[1]-o[1],g=Math.hypot(h,p);if(!g||l<g/2-Mt)return null;const b=-p/g,G=h/g,_=Math.sqrt(Math.max(0,l**2-g**2/4)),S=(o[0]+n[0])/2,X=(o[1]+n[1])/2;for(const k of[1,-1]){const R=S+k*b*_,x=X+k*G*_,D=Br(Math.atan2(o[1]-x,o[0]-R),Math.atan2(n[1]-x,n[0]-R),u);if(r.R>=0?D<=Math.PI+1e-8:D>=Math.PI-1e-8)return[R,x]}return null}function i0(o,n,r,a,u,l){const h=l?o0(o,n,r,a,u):null;if(!h)return null;const[p,g]=h,b=Math.hypot(o[0]-p,o[1]-g);if(b<=Mt||Math.abs(Math.hypot(n[0]-p,n[1]-g)-b)>Math.max(.02,b*.001))return null;const G=Math.atan2(o[1]-g,o[0]-p),_=Br(G,Math.atan2(n[1]-g,n[0]-p),u),S=Math.ceil(Math.max(_/(Math.PI/18),_*b/2));return S>4096?null:{x:p,y:g,start:G,sweep:_,radius:b,segments:S,clockwise:u}}const qe=["X","Y","Z"];function a0(o){const n=[],r=[],a=[],u=[0,0,0];let l=[0,0,0],h=1,p=!1,g=null,b=!0;const G=new Map;let _=0,S=0,X=!1,k=!1,R=0;const x=ne=>ne.length/3,D=(ne,O,Y)=>{if(n.length+r.length>=n0*6)throw new Error("This toolpath exceeds two million line segments.");ne.push(O[0],O[2],-O[1],Y[0],Y[2],-Y[1])};for(const[ne]of o.matchAll(/[^\r\n]+/g)){const O=ne.indexOf(";"),Y=O<0?"":ne.slice(O+1);/^\s*(?:(?:BEFORE_)?LAYER_CHANGE|CHANGE_LAYER|LAYER\s*:\s*-?\d+)\b/i.test(Y)&&(!X&&/^\s*LAYER\s*:\s*0\b/i.test(Y)&&(a.length=n.length=r.length=S=R=0),X=!0,k=a.length>0);const q=(O<0?ne:ne.slice(0,O)).replace(/\([^)]*\)/g,"").split("*",1)[0],re=[...q.matchAll(r0)],Z=re.findIndex(V=>V[1].toUpperCase()!=="N");if(Z<0)continue;const B=re[Z][1].toUpperCase(),E=Number(re[Z][2]);if(B==="N"||!Number.isInteger(E))continue;const J={};for(const[,V,ee]of re.slice(Z+1))J[V.toUpperCase()]=Number(ee);if(!Object.values(J).every(Number.isFinite))throw new Error("This toolpath contains invalid coordinates.");if(B==="T"){_=E;continue}if(B==="M"){(E===82||E===83)&&(g=E===83);continue}if(B!=="G")continue;if(E===20||E===21){h=E===20?25.4:1;continue}if(E===90||E===91){p=E===91,g=null;continue}if(E===17||E===18||E===19){b=E===17;continue}if(E===28){const V=new Set(q.replace(/^\s*(?:N\d+\s*)?G\s*28/i,"").toUpperCase().match(/[XYZ]/g)??[]);l=l.map((ee,ge)=>!V.size||V.has(qe[ge])?0:ee);for(let ee=0;ee<3;ee++)(!V.size||V.has(qe[ee]))&&(u[ee]=0);continue}if(E!==0&&E!==1&&E!==2&&E!==3&&E!==92)continue;let j=G.get(_);if(j||(j={position:0,retract:0},G.set(_,j)),E===92){for(const[V,ee]of qe.entries())J[ee]!==void 0&&(u[V]=l[V]-J[ee]*h);J.E!==void 0&&(j.position=J.E*h);continue}let N=!1;if(J.E!==void 0){const V=g??p?j.position+J.E*h:J.E*h,ee=V-j.position;j.position=V,N=ee-j.retract>1e-7,j.retract=Math.max(0,j.retract-ee)}const ie=l.map((V,ee)=>J[qe[ee]]===void 0?V:J[qe[ee]]*h+(p?V:u[ee]));if(ie.some(V=>!Number.isFinite(V)||Math.abs(V)>1e6))throw new Error("This toolpath contains coordinates outside the preview range.");const Q=E===2||E===3,H=Q?i0(l,ie,J,h,E===2,b):null;if(Q&&!H){R++,l=ie;continue}if(!l.some((V,ee)=>Math.abs(V-ie[ee])>1e-9)&&!H)continue;let K=a.at(-1);const fe=N?n:r;if(N){const V=Math.abs(l[2]-ie[2])<=Mt;(!K||k||V&&Math.abs(K.z-ie[2])>Mt)&&(K={z:ie[2],deposition:[x(n),x(n)],travel:[S,x(r)]},a.push(K)),k=!1}if(H){let V=l;for(let ee=1;ee<=H.segments;ee++){const ge=ee/H.segments,Pe=H.start+(H.clockwise?-1:1)*H.sweep*ge,be=ee===H.segments?ie:[H.x+Math.cos(Pe)*H.radius,H.y+Math.sin(Pe)*H.radius,l[2]+(ie[2]-l[2])*ge];D(fe,V,be),V=be}}else D(fe,l,ie);N&&K&&(K.deposition[1]=x(n),K.travel[1]=S=x(r)),l=ie}if(!n.length&&!r.length)throw new Error("This file contains no supported toolpath moves.");return a.length?a[a.length-1].travel[1]=x(r):a.push({z:l[2],deposition:[0,0],travel:[0,x(r)]}),{deposition:new Float32Array(n),travel:new Float32Array(r),layers:a,omittedArcs:R}}function s0(o,n){const r=o.search(/^; CHANGE_LAYER\s*$/m),a=o.search(/^; filament end gcode/m);if(n&&(r<0||a<=r))throw new Error("Could not find the print layers.");const u=n?`G90
M83
`+o.slice(r,a):o,l=a0(u);if(!l.deposition.length)throw new Error("No extrusion found. Check the model and layer height.");const h=/; total estimated time:\s*([\d dhms]+)/.exec(o)?.[1].trim().replace(/^(\d{2,})m /,(g,b)=>b<60?g:Math.floor(b/60)+"h "+b%60+"m "),p=/; filament used \[g\] = ([\d.]+)/.exec(o)?.[1];return{path:l,time:h,grams:p}}async function l0({deposition:o,layers:n}){if(typeof OffscreenCanvas>"u"||!o.length)return;const r=new OffscreenCanvas(512,512),a=r.getContext("2d");if(!a)return;const u=S=>.87*o[S]-.5*o[S+2],l=S=>.3*o[S]+.52*o[S+2]-.8*o[S+1];let h=1/0,p=-1/0,g=1/0,b=-1/0;for(let S=0;S<o.length;S+=3)h=Math.min(h,u(S)),p=Math.max(p,u(S)),g=Math.min(g,l(S)),b=Math.max(b,l(S));const G=448/(Math.max(p-h,b-g)+Ae);a.translate(256,256),a.scale(G,G),a.translate(-(p+h)/2,-(g+b)/2),a.lineCap="round";const _=Math.max(1,Math.ceil(n.length/400));for(let S=0;S<n.length;S++){if(S%_&&S!==n.length-1)continue;const[X,k]=n[S].deposition,R=38+19*(S+1)/n.length;a.strokeStyle=`hsl(20 79% ${R}%)`,a.lineWidth=Math.max(1.25/G,Ae,(n[S].z-(n[S-_]?.z??0))*1.1),a.beginPath();for(let x=X*3;x<k*3;x+=6)a.moveTo(u(x),l(x)),a.lineTo(u(x+3),l(x+3));a.stroke()}return r.convertToBlob({type:"image/png"})}async function u0(o={}){var n,r=o,a=!!globalThis.window,u=!!globalThis.WorkerGlobalScope,l=globalThis.process?.versions?.node&&globalThis.process?.type!="renderer";if(l){const{createRequire:e}=await Promise.resolve().then(function(){return b0});var h=e(self.location.href)}var p=!1;r.setup=function(){if(p)return;p=!0,r.initTBB();function e(c,d,y=(w=>w)){if(d)for(let w of d)c.push_back(y(w));return c}function t(c,d=(y=>y)){const y=[],w=c.size();for(let A=0;A<w;A++)y.push(d(c.get(A)));return y}function i(c,d=(y=>y)){const y=[],w=c.size();for(let A=0;A<w;A++){const U=c.get(A),te=U.size(),ue=[];for(let ae=0;ae<te;ae++)ue.push(d(U.get(ae)));y.push(ue)}return y}function s(c){return c[0].length<3&&(c=[c]),e(new r.Vector2_vec2,c,d=>e(new r.Vector_vec2,d,y=>y instanceof Array?{x:y[0],y:y[1]}:y))}function f(c){for(let d=0;d<c.size();d++)c.get(d).delete();c.delete()}function v(c){return c[0]instanceof Array?{x:c[0][0],y:c[0][1]}:typeof c[0]=="number"?{x:c[0]||0,y:c[1]||0}:c[0]}function m(c){return c[0]instanceof Array?{x:c[0][0],y:c[0][1],z:c[0][2]}:typeof c[0]=="number"?{x:c[0]||0,y:c[1]||0,z:c[2]||0}:c[0]}function M(c){return c=="EvenOdd"?0:c=="NonZero"?1:c=="Negative"?3:2}function F(c){return c=="Round"?1:c=="Miter"?2:0}const $=r.CrossSection;function P(c,d="Positive"){if(c instanceof $)return c;{const y=s(c),w=new $(y,M(d));return f(y),w}}r.CrossSection.prototype.translate=function(...c){return this._Translate(v(c))},r.CrossSection.prototype.scale=function(c){return typeof c=="number"?this._Scale({x:c,y:c}):this._Scale(v([c]))},r.CrossSection.prototype.mirror=function(c){return this._Mirror(v([c]))},r.CrossSection.prototype.warp=function(c){const d=je(function(w){const A=me(w,"double"),U=me(w+8,"double"),te=[A,U];c(te),Ee(w,te[0],"double"),Ee(w+8,te[1],"double")},"vi"),y=this._Warp(d);return Ne(d),y},r.CrossSection.prototype.decompose=function(){const c=this._Decompose(),d=t(c);return c.delete(),d},r.CrossSection.prototype.bounds=function(){const c=this._Bounds();return{min:["x","y"].map(d=>c.min[d]),max:["x","y"].map(d=>c.max[d])}},r.CrossSection.prototype.offset=function(c,d="Round",y=2,w=0){return this._Offset(c,F(d),y,w)},r.CrossSection.prototype.simplify=function(c=1e-6){return this._Simplify(c)},r.CrossSection.prototype.extrude=function(c,d=0,y=0,w=[1,1],A=!1){w=v([w]);const U=r._Extrude(this._ToPolygons(),c,d,y,w);return A?U.translate([0,0,-c/2]):U},r.CrossSection.prototype.revolve=function(c=0,d=360){return r._Revolve(this._ToPolygons(),c,d)},r.CrossSection.prototype.add=function(c){return this._add(P(c))},r.CrossSection.prototype.subtract=function(c){return this._subtract(P(c))},r.CrossSection.prototype.intersect=function(c){return this._intersect(P(c))},r.CrossSection.prototype.toPolygons=function(){const c=this._ToPolygons(),d=i(c,y=>[y.x,y.y]);return c.delete(),d},r.Manifold.prototype.smoothOut=function(c=52.5,d=0){return this._SmoothOut(c,d)},r.Manifold.prototype.warp=function(c){const d=je(function(A){const U=me(A,"double"),te=me(A+8,"double"),ue=me(A+16,"double"),ae=[U,te,ue];c(ae),Ee(A,ae[0],"double"),Ee(A+8,ae[1],"double"),Ee(A+16,ae[2],"double")},"vi"),y=this._Warp(d);Ne(d);const w=y.status();if(w!=="NoError")throw new r.ManifoldError(w);return y},r.Manifold.prototype.warpBatch=function(c){const d=je(function(A,U){const te=r.HEAPF64??j;if(!te)throw new Error("WASM heap is not initialized (HEAPF64 unavailable)");const ue=new Float64Array(te.buffer,A,U*3);c(ue,U)},"vii"),y=this._WarpBatch(d);Ne(d);const w=y.status();if(w!=="NoError")throw new r.ManifoldError(w);return y},r.Manifold.prototype.calculateNormals=function(c=0,d=52.5){return this._CalculateNormals(c,d)},r.Manifold.prototype.smoothByNormals=function(c=0){return this._SmoothByNormals(c)},r.Manifold.prototype.setProperties=function(c,d){const y=this.numProp(),w=je(function(U,te,ue){const ae=[];for(let ce=0;ce<c;++ce)ae[ce]=me(U+8*ce,"double");const Te=[];for(let ce=0;ce<3;++ce)Te[ce]=me(te+8*ce,"double");const Be=[];for(let ce=0;ce<y;++ce)Be[ce]=me(ue+8*ce,"double");d(ae,Te,Be);for(let ce=0;ce<c;++ce)Ee(U+8*ce,ae[ce],"double")},"viii"),A=this._SetProperties(c,w);return Ne(w),A},r.Manifold.prototype.translate=function(...c){return this._Translate(m(c))},r.Manifold.prototype.rotate=function(c,d,y){return Array.isArray(c)?this._Rotate(...c):this._Rotate(c,d||0,y||0)},r.Manifold.prototype.scale=function(c){return typeof c=="number"?this._Scale({x:c,y:c,z:c}):this._Scale(m([c]))},r.Manifold.prototype.mirror=function(c){return this._Mirror(m([c]))},r.Manifold.prototype.trimByPlane=function(c,d=0){return this._TrimByPlane(m([c]),d)},r.Manifold.prototype.slice=function(c=0){const d=this._Slice(c),y=new $(d,M("Positive"));return f(d),y},r.Manifold.prototype.project=function(){const c=this._Project(),d=new $(c,M("Positive"));return f(c),d},r.Manifold.prototype.rayCast=function(c,d){const y=this._RayCast(m([c]),m([d])),w=t(y,A=>({faceID:A.faceID,distance:A.distance,position:["x","y","z"].map(U=>A.position[U]),normal:["x","y","z"].map(U=>A.normal[U])}));return y.delete(),w},r.Manifold.prototype.split=function(c){const d=this._Split(c),y=t(d);return d.delete(),y},r.Manifold.prototype.splitByPlane=function(c,d=0){const y=this._SplitByPlane(m([c]),d),w=t(y);return y.delete(),w},r.Manifold.prototype.decompose=function(){const c=this._Decompose(),d=t(c);return c.delete(),d},r.Manifold.prototype.boundingBox=function(){const c=this._boundingBox();return{min:["x","y","z"].map(d=>c.min[d]),max:["x","y","z"].map(d=>c.max[d])}},r.Manifold.prototype.simplify=function(c=0){return this._Simplify(c)};class T{constructor({numProp:d=3,triVerts:y=new Uint32Array,vertProperties:w=new Float32Array,mergeFromVert:A,mergeToVert:U,runIndex:te,runOriginalID:ue,faceID:ae,halfedgeTangent:Te,runTransform:Be,runFlags:ce,tolerance:fr=0}={}){this.numProp=d,this.triVerts=y,this.vertProperties=w,this.mergeFromVert=A,this.mergeToVert=U,this.runIndex=te,this.runOriginalID=ue,this.faceID=ae,this.halfedgeTangent=Te,this.runTransform=Be,this.runFlags=ce,this.tolerance=fr}get numTri(){return this.triVerts.length/3}get numVert(){return this.vertProperties.length/this.numProp}get numRun(){return this.runOriginalID.length}merge(){const{changed:d,mesh:y}=r._Merge(this);return Object.assign(this,{...y}),d}verts(d){return this.triVerts.subarray(3*d,3*(d+1))}position(d){return this.vertProperties.subarray(this.numProp*d,this.numProp*d+3)}extras(d){return this.vertProperties.subarray(this.numProp*d+3,this.numProp*(d+1))}tangent(d){return this.halfedgeTangent.subarray(4*d,4*(d+1))}transform(d){const y=new Array(16);for(const w of[0,1,2,3])for(const A of[0,1,2])y[4*w+A]=this.runTransform[12*d+3*w+A];return y[15]=1,y}backside(d){return this.runFlags!=null&&d<this.runFlags.length&&(this.runFlags[d]&1)!==0}hasNormals(d){return this.runFlags!=null&&d<this.runFlags.length&&(this.runFlags[d]&2)!==0}}r.Mesh=T,r.Manifold.prototype.getMesh=function(c=-1){return new T(this._GetMeshJS(c))},r.ManifoldError=function(d,...y){let w="Unknown error";switch(d){case"NonFiniteVertex":w="Non-finite vertex";break;case"NotManifold":w="Not manifold";break;case"VertexOutOfBounds":w="Vertex index out of bounds";break;case"PropertiesWrongLength":w="Properties have wrong length";break;case"MissingPositionProperties":w="Less than three properties";break;case"MergeVectorsDifferentLengths":w="Merge vectors have different lengths";break;case"MergeIndexOutOfBounds":w="Merge index out of bounds";break;case"TransformWrongLength":w="Transform vector has wrong length";break;case"RunIndexWrongLength":w="Run index vector has wrong length";break;case"FaceIDWrongLength":w="Face ID vector has wrong length";break;case"InvalidConstruction":w="Manifold constructed with invalid parameters";break;case"ResultTooLarge":w="Result exceeds maximum size";break;case"InvalidTangents":w="Invalid halfedge tangents";break}const A=Error.apply(this,[w,...y]);A.name=this.name="ManifoldError",this.message=A.message,this.stack=A.stack,this.code=d},r.ManifoldError.prototype=Object.create(Error.prototype,{constructor:{value:r.ManifoldError,writable:!0,configurable:!0}}),r.CrossSection=function(c,d="Positive"){const y=s(c),w=new $(y,M(d));return f(y),w},r.CrossSection.ofPolygons=function(c,d="Positive"){return new r.CrossSection(c,d)},r.CrossSection.square=function(...c){let d;c.length==0?d={x:1,y:1}:typeof c[0]=="number"?d={x:c[0],y:c[0]}:d=v(c);const y=c[1]||!1;return r._Square(d,y)},r.CrossSection.circle=function(c,d=0){return r._Circle(c,d)};function C(c){return function(...d){d.length==1&&(d=d[0]);const y=new r.Vector_crossSection;for(const A of d)y.push_back(P(A));const w=r["_crossSection"+c](y);return y.delete(),w}}r.CrossSection.compose=C("Compose"),r.CrossSection.union=C("UnionN"),r.CrossSection.difference=C("DifferenceN"),r.CrossSection.intersection=C("IntersectionN");function W(c,d){e(c,d,y=>y instanceof Array?{x:y[0],y:y[1]}:y)}r.CrossSection.hull=function(...c){c.length==1&&(c=c[0]);let d=new r.Vector_vec2;for(const w of c)if(w instanceof $)r._crossSectionCollectVertices(d,w);else if(w instanceof Array&&w.length==2&&typeof w[0]=="number")d.push_back({x:w[0],y:w[1]});else if(w.x)d.push_back(w);else{const U=w[0].length==2&&typeof w[0][0]=="number"||w[0].x?[w]:w;for(const te of U)W(d,te)}const y=r._crossSectionHullPoints(d);return d.delete(),y},r.CrossSection.prototype=Object.create($.prototype),Object.defineProperty(r.CrossSection,Symbol.hasInstance,{get:()=>c=>c instanceof $});const I=r.Manifold;r.Manifold=function(c){const d=new I(c),y=d.status();if(y!=="NoError")throw new r.ManifoldError(y);return d},r.Manifold.ofMesh=function(c){return new r.Manifold(c)},r.Manifold.tetrahedron=function(){return r._Tetrahedron()},r.Manifold.cube=function(...c){let d;c.length==0?d={x:1,y:1,z:1}:typeof c[0]=="number"?d={x:c[0],y:c[0],z:c[0]}:d=m(c);const y=c[1]||!1;return r._Cube(d,y)},r.Manifold.cylinder=function(c,d,y=-1,w=0,A=!1){return r._Cylinder(c,d,y,w,A)},r.Manifold.sphere=function(c,d=0){return r._Sphere(c,d)},r.Manifold.smooth=function(c,d=[]){const y=new r.Vector_smoothness;e(y,d);const w=r._Smooth(c,y);return y.delete(),w},r.Manifold.extrude=function(c,d,y=0,w=0,A=[1,1],U=!1){return(c instanceof $?c:r.CrossSection(c,"Positive")).extrude(d,y,w,A,U)},r.Manifold.revolve=function(c,d=0,y=360){return(c instanceof $?c:r.CrossSection(c,"Positive")).revolve(d,y)},r.Manifold.reserveIDs=function(c){return r._ReserveIDs(c)};function z(c){return function(...d){d.length==1&&(d=d[0]);const y=new r.Vector_manifold;for(const A of d)y.push_back(A);const w=r["_manifold"+c+"N"](y);return y.delete(),w}}r.Manifold.union=z("Union"),r.Manifold.compose=r.Manifold.union,r.Manifold.difference=z("Difference"),r.Manifold.intersection=z("Intersection"),r.Manifold.levelSet=function(c,d,y,w=0,A=-1){const U={min:{x:d.min[0],y:d.min[1],z:d.min[2]},max:{x:d.max[0],y:d.max[1],z:d.max[2]}},te=je(function(ae){const Te=me(ae,"double"),Be=me(ae+8,"double"),ce=me(ae+16,"double");return c([Te,Be,ce])},"di"),ue=r._LevelSet(te,U,y,w,A);return Ne(te),ue},r.ExecutionContext.prototype.fromMesh=function(c){return this._FromMesh(c)},r.ExecutionContext.prototype.smooth=function(c,d=[]){const y=new r.Vector_smoothness;e(y,d);const w=this._Smooth(c,y);return y.delete(),w},r.ExecutionContext.prototype.levelSet=function(c,d,y,w=0,A=-1){const U={min:{x:d.min[0],y:d.min[1],z:d.min[2]},max:{x:d.max[0],y:d.max[1],z:d.max[2]}},te=je(function(ae){const Te=me(ae,"double"),Be=me(ae+8,"double"),ce=me(ae+16,"double");return c([Te,Be,ce])},"di"),ue=this._LevelSet(te,U,y,w,A);return Ne(te),ue};function L(c,d){e(c,d,y=>y instanceof Array?{x:y[0],y:y[1],z:y[2]}:y)}r.Manifold.hull=function(...c){c.length==1&&(c=c[0]);let d=new r.Vector_vec3;for(const w of c)w instanceof I?r._manifoldCollectVertices(d,w):w instanceof Array&&w.length==3&&typeof w[0]=="number"?d.push_back({x:w[0],y:w[1],z:w[2]}):w.x?d.push_back(w):L(d,w);const y=r._manifoldHullPoints(d);return d.delete(),y},r.Manifold.prototype=Object.create(I.prototype),Object.defineProperty(r.Manifold,Symbol.hasInstance,{get:()=>c=>c instanceof I}),r.triangulate=function(c,d=-1,y=!0){const w=s(c),A=t(r._Triangulate(w,d,y),U=>[U[0],U[1],U[2]]);return f(w),A}};var g=self.location.href,b="";function G(e){return r.locateFile?r.locateFile(e,b):b+e}var _,S;if(l){var X=h("node:fs");g.startsWith("file:")&&(b=h("node:path").dirname(h("node:url").fileURLToPath(g))+"/"),S=e=>{e=D(e)?new URL(e):e;var t=X.readFileSync(e);return t},_=async(e,t=!0)=>{e=D(e)?new URL(e):e;var i=X.readFileSync(e,t?void 0:"utf8");return i},process.argv.length>1&&process.argv[1].replace(/\\/g,"/"),process.argv.slice(2)}else if(a||u){try{b=new URL(".",g).href}catch{}u&&(S=e=>{var t=new XMLHttpRequest;return t.open("GET",e,!1),t.responseType="arraybuffer",t.send(null),new Uint8Array(t.response)}),_=async e=>{if(D(e))return new Promise((i,s)=>{var f=new XMLHttpRequest;f.open("GET",e,!0),f.responseType="arraybuffer",f.onload=()=>{if(f.status==200||f.status==0&&f.response){i(f.response);return}s(f.status)},f.onerror=s,f.send(null)});var t=await fetch(e,{credentials:"same-origin"});if(t.ok)return t.arrayBuffer();throw new Error(t.status+" : "+t.url)}}console.log.bind(console);var k=console.error.bind(console),R,x=!1,D=e=>e.startsWith("file://"),ne,O,Y,q,re,Z,B,E,J,j,N,ie,Q=!1;function H(){var e=Wt.buffer;Y=new Int8Array(e),re=new Int16Array(e),q=new Uint8Array(e),Z=new Uint16Array(e),B=new Int32Array(e),E=new Uint32Array(e),J=new Float32Array(e),j=new Float64Array(e),N=new BigInt64Array(e),ie=new BigUint64Array(e)}function le(){if(r.preRun)for(typeof r.preRun=="function"&&(r.preRun=[r.preRun]);r.preRun.length;)wt(r.preRun.shift());Oe(tt)}function K(){Q=!0,ze.J()}function fe(){if(r.postRun)for(typeof r.postRun=="function"&&(r.postRun=[r.postRun]);r.postRun.length;)Ft(r.postRun.shift());Oe(St)}function V(e){r.onAbort?.(e),e="Aborted("+e+")",k(e),x=!0,e+=". Build with -sASSERTIONS for more info.";var t=new WebAssembly.RuntimeError(e);throw O?.(t),t}var ee;function ge(){return r.locateFile?G("manifold.wasm"):new URL("/assets/manifold-BE4c7gO-.wasm",self.location.href).href}function Pe(e){if(e==ee&&R)return new Uint8Array(R);if(S)return S(e);throw"both async and sync fetching of the wasm failed"}async function be(e){if(!R)try{var t=await _(e);return new Uint8Array(t)}catch{}return Pe(e)}async function Fe(e,t){try{var i=await be(e),s=await WebAssembly.instantiate(i,t);return s}catch(f){k(`failed to asynchronously prepare wasm: ${f}`),V(f)}}async function ve(e,t,i){if(!e&&!D(t)&&!l)try{var s=fetch(t,{credentials:"same-origin"}),f=await WebAssembly.instantiateStreaming(s,i);return f}catch(v){k(`wasm streaming compile failed: ${v}`),k("falling back to ArrayBuffer instantiation")}return Fe(t,i)}function We(){var e={a:oi};return e}async function Gt(){function e(v,m){return ze=v.exports,ze=ii(ze),ni(ze),H(),ze}function t(v){return e(v.instance)}var i=We();if(r.instantiateWasm)return new Promise((v,m)=>{r.instantiateWasm(i,(M,F)=>{v(e(M))})});ee??=ge();var s=await ve(R,ee,i),f=t(s);return f}var Oe=e=>{for(;e.length>0;)e.shift()(r)},St=[],Ft=e=>St.push(e),tt=[],wt=e=>tt.push(e);function me(e,t="i8"){switch(t.endsWith("*")&&(t="*"),t){case"i1":return Y[e>>>0];case"i8":return Y[e>>>0];case"i16":return re[e>>>1>>>0];case"i32":return B[e>>>2>>>0];case"i64":return N[e>>>3>>>0];case"float":return J[e>>>2>>>0];case"double":return j[e>>>3>>>0];case"*":return E[e>>>2>>>0];default:V(`invalid type for getValue: ${t}`)}}function Ee(e,t,i="i8"){switch(i.endsWith("*")&&(i="*"),i){case"i1":Y[e>>>0]=t;break;case"i8":Y[e>>>0]=t;break;case"i16":re[e>>>1>>>0]=t;break;case"i32":B[e>>>2>>>0]=t;break;case"i64":N[e>>>3>>>0]=BigInt(t);break;case"float":J[e>>>2>>>0]=t;break;case"double":j[e>>>3>>>0]=t;break;case"*":E[e>>>2>>>0]=t;break;default:V(`invalid type for setValue: ${i}`)}}class $0{constructor(t){this.excPtr=t,this.ptr=t-24}set_type(t){E[this.ptr+4>>>2>>>0]=t}get_type(){return E[this.ptr+4>>>2>>>0]}set_destructor(t){E[this.ptr+8>>>2>>>0]=t}get_destructor(){return E[this.ptr+8>>>2>>>0]}set_caught(t){t=t?1:0,Y[this.ptr+12>>>0]=t}get_caught(){return Y[this.ptr+12>>>0]!=0}set_rethrown(t){t=t?1:0,Y[this.ptr+13>>>0]=t}get_rethrown(){return Y[this.ptr+13>>>0]!=0}init(t,i){this.set_adjusted_ptr(0),this.set_type(t),this.set_destructor(i)}set_adjusted_ptr(t){E[this.ptr+16>>>2>>>0]=t}get_adjusted_ptr(){return E[this.ptr+16>>>2>>>0]}}var Vr=0;function P0(e,t,i){e>>>=0,t>>>=0,i>>>=0;var s=new $0(e);throw s.init(t,i),Vr=e,Vr}var E0=()=>V(""),bt={},Qt=e=>{for(;e.length;){var t=e.pop(),i=e.pop();i(t)}};function rt(e){return this.fromWireType(E[e>>>2>>>0])}var Ve={},ke={},$t={},T0=class extends Error{constructor(t){super(t),this.name="InternalError"}},Pt=e=>{throw new T0(e)},Ze=(e,t,i)=>{e.forEach(M=>$t[M]=t);function s(M){var F=i(M);F.length!==e.length&&Pt("Mismatched type converter count");for(var $=0;$<e.length;++$)Ge(e[$],F[$])}var f=new Array(t.length),v=[],m=0;for(let[M,F]of t.entries())ke.hasOwnProperty(F)?f[M]=ke[F]:(v.push(F),Ve.hasOwnProperty(F)||(Ve[F]=[]),Ve[F].push(()=>{f[M]=ke[F],++m,m===v.length&&s(f)}));v.length===0&&s(f)},X0=function(e){e>>>=0;var t=bt[e];delete bt[e];var i=t.rawConstructor,s=t.rawDestructor,f=t.fields,v=f.map(m=>m.getterReturnType).concat(f.map(m=>m.setterArgumentType));Ze([e],v,m=>{var M={};for(var[F,$]of f.entries()){const P=m[F],T=$.getter,C=$.getterContext,W=m[F+f.length],I=$.setter,z=$.setterContext;M[$.fieldName]={read:L=>P.fromWireType(T(C,L)),write:(L,c)=>{var d=[];I(z,L,W.toWireType(d,c)),Qt(d)},optional:P.optional}}return[{name:t.name,fromWireType:P=>{var T={};for(var C in M)T[C]=M[C].read(P);return s(P),T},toWireType:(P,T)=>{for(var C in M)if(!(C in T)&&!M[C].optional)throw new TypeError(`Missing field: "${C}"`);var W=i();for(C in M)M[C].write(W,T[C]);return P!==null&&P.push(s,W),W},readValueFromPointer:rt,destructorFunction:s}]})},he=e=>{e>>>=0;for(var t="";;){var i=q[e++>>>0];if(!i)return t;t+=String.fromCharCode(i)}},nt=class extends Error{constructor(t){super(t),this.name="BindingError"}},oe=e=>{throw new nt(e)};function C0(e,t,i={}){var s=t.name;if(e||oe(`type "${s}" must have a positive integer typeid pointer`),ke.hasOwnProperty(e)){if(i.ignoreDuplicateRegistrations)return;oe(`Cannot register type '${s}' twice`)}if(ke[e]=t,delete $t[e],Ve.hasOwnProperty(e)){var f=Ve[e];delete Ve[e],f.forEach(v=>v())}}function Ge(e,t,i={}){return C0(e,t,i)}var Lr=(e,t,i)=>{switch(t){case 1:return i?s=>Y[s>>>0]:s=>q[s>>>0];case 2:return i?s=>re[s>>>1>>>0]:s=>Z[s>>>1>>>0];case 4:return i?s=>B[s>>>2>>>0]:s=>E[s>>>2>>>0];case 8:return i?s=>N[s>>>3>>>0]:s=>ie[s>>>3>>>0];default:throw new TypeError(`invalid integer width (${t}): ${e}`)}},x0=function(e,t,i,s,f){e>>>=0,t>>>=0,i>>>=0,t=he(t);const v=s===0n;let m=M=>M;if(v){const M=i*8;m=F=>BigInt.asUintN(M,F),f=m(f)}Ge(e,{name:t,fromWireType:m,toWireType:(M,F)=>(typeof F=="number"&&(F=BigInt(F)),F),readValueFromPointer:Lr(t,i,!v),destructorFunction:null})};function A0(e,t,i,s){e>>>=0,t>>>=0,t=he(t),Ge(e,{name:t,fromWireType:function(f){return!!f},toWireType:function(f,v){return v?i:s},readValueFromPointer:function(f){return this.fromWireType(q[f>>>0])},destructorFunction:null})}var W0=e=>({count:e.count,deleteScheduled:e.deleteScheduled,preservePointerOnDelete:e.preservePointerOnDelete,ptr:e.ptr,ptrType:e.ptrType,smartPtr:e.smartPtr,smartPtrType:e.smartPtrType}),qt=e=>{function t(i){return i.$$.ptrType.registeredClass.name}oe(t(e)+" instance already deleted")},er=!1,Hr=e=>{},Z0=e=>{e.smartPtr?e.smartPtrType.rawDestructor(e.smartPtr):e.ptrType.registeredClass.rawDestructor(e.ptr)},Jr=e=>{e.count.value-=1;var t=e.count.value===0;t&&Z0(e)},ot=e=>globalThis.FinalizationRegistry?(er=new FinalizationRegistry(t=>{Jr(t.$$)}),ot=t=>{var i=t.$$,s=!!i.smartPtr;if(s){var f={$$:i};er.register(t,f,t)}return t},Hr=t=>er.unregister(t),ot(e)):(ot=t=>t,e),Y0=()=>{let e=Et.prototype;Object.assign(e,{isAliasOf(i){if(!(this instanceof Et)||!(i instanceof Et))return!1;var s=this.$$.ptrType.registeredClass,f=this.$$.ptr;i.$$=i.$$;for(var v=i.$$.ptrType.registeredClass,m=i.$$.ptr;s.baseClass;)f=s.upcast(f),s=s.baseClass;for(;v.baseClass;)m=v.upcast(m),v=v.baseClass;return s===v&&f===m},clone(){if(this.$$.ptr||qt(this),this.$$.preservePointerOnDelete)return this.$$.count.value+=1,this;var i=ot(Object.create(Object.getPrototypeOf(this),{$$:{value:W0(this.$$)}}));return i.$$.count.value+=1,i.$$.deleteScheduled=!1,i},delete(){this.$$.ptr||qt(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&oe("Object already scheduled for deletion"),Hr(this),Jr(this.$$),this.$$.preservePointerOnDelete||(this.$$.smartPtr=void 0,this.$$.ptr=void 0)},isDeleted(){return!this.$$.ptr},deleteLater(){return this.$$.ptr||qt(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&oe("Object already scheduled for deletion"),this.$$.deleteScheduled=!0,this}});const t=Symbol.dispose;t&&(e[t]=e.delete)};function Et(){}var Tt=(e,t)=>Object.defineProperty(t,"name",{value:e}),Kr={},Qr=(e,t,i)=>{if(e[t].overloadTable===void 0){var s=e[t];e[t]=function(...f){return e[t].overloadTable.hasOwnProperty(f.length)||oe(`Function '${i}' called with an invalid number of arguments (${f.length}) - expects one of (${e[t].overloadTable})!`),e[t].overloadTable[f.length].apply(this,f)},e[t].overloadTable=[],e[t].overloadTable[s.argCount]=s}},it=(e,t,i)=>{r.hasOwnProperty(e)?((i===void 0||r[e].overloadTable!==void 0&&r[e].overloadTable[i]!==void 0)&&oe(`Cannot register public name '${e}' twice`),Qr(r,e,e),r[e].overloadTable.hasOwnProperty(i)&&oe(`Cannot register multiple overloads of a function with the same number of arguments (${i})!`),r[e].overloadTable[i]=t):(r[e]=t,r[e].argCount=i)},B0=48,R0=57,k0=e=>{e=e.replace(/[^a-zA-Z0-9_]/g,"$");var t=e.charCodeAt(0);return t>=B0&&t<=R0?`_${e}`:e};function I0(e,t,i,s,f,v,m,M){this.name=e,this.constructor=t,this.instancePrototype=i,this.rawDestructor=s,this.baseClass=f,this.getActualType=v,this.upcast=m,this.downcast=M,this.pureVirtualFunctions=[]}var tr=(e,t,i)=>{for(;t!==i;)t.upcast||oe(`Expected null or instance of ${i.name}, got an instance of ${t.name}`),e=t.upcast(e),t=t.baseClass;return e},rr=e=>{if(e===null)return"null";var t=typeof e;return t==="object"||t==="array"||t==="function"?e.toString():""+e};function D0(e,t){if(t===null)return this.isReference&&oe(`null is not a valid ${this.name}`),0;t.$$||oe(`Cannot pass "${rr(t)}" as a ${this.name}`),t.$$.ptr||oe(`Cannot pass deleted object as a pointer of type ${this.name}`);var i=t.$$.ptrType.registeredClass,s=tr(t.$$.ptr,i,this.registeredClass);return s}function j0(e,t){var i;if(t===null)return this.isReference&&oe(`null is not a valid ${this.name}`),this.isSmartPointer?(i=this.rawConstructor(),e!==null&&e.push(this.rawDestructor,i),i):0;(!t||!t.$$)&&oe(`Cannot pass "${rr(t)}" as a ${this.name}`),t.$$.ptr||oe(`Cannot pass deleted object as a pointer of type ${this.name}`),!this.isConst&&t.$$.ptrType.isConst&&oe(`Cannot convert argument of type ${t.$$.smartPtrType?t.$$.smartPtrType.name:t.$$.ptrType.name} to parameter type ${this.name}`);var s=t.$$.ptrType.registeredClass;if(i=tr(t.$$.ptr,s,this.registeredClass),this.isSmartPointer)switch(t.$$.smartPtr===void 0&&oe("Passing raw pointer to smart pointer is illegal"),this.sharingPolicy){case 0:t.$$.smartPtrType===this?i=t.$$.smartPtr:oe(`Cannot convert argument of type ${t.$$.smartPtrType?t.$$.smartPtrType.name:t.$$.ptrType.name} to parameter type ${this.name}`);break;case 1:i=t.$$.smartPtr;break;case 2:if(t.$$.smartPtrType===this)i=t.$$.smartPtr;else{var f=t.clone();i=this.rawShare(i,de.toHandle(()=>f.delete())),e!==null&&e.push(this.rawDestructor,i)}break;default:oe("Unsupported sharing policy")}return i}function N0(e,t){if(t===null)return this.isReference&&oe(`null is not a valid ${this.name}`),0;t.$$||oe(`Cannot pass "${rr(t)}" as a ${this.name}`),t.$$.ptr||oe(`Cannot pass deleted object as a pointer of type ${this.name}`),t.$$.ptrType.isConst&&oe(`Cannot convert argument of type ${t.$$.ptrType.name} to parameter type ${this.name}`);var i=t.$$.ptrType.registeredClass,s=tr(t.$$.ptr,i,this.registeredClass);return s}var qr=(e,t,i)=>{if(t===i)return e;if(i.baseClass===void 0)return null;var s=qr(e,t,i.baseClass);return s===null?null:i.downcast(s)},z0={},U0=(e,t)=>{for(t===void 0&&oe("ptr should not be undefined");e.baseClass;)t=e.upcast(t),e=e.baseClass;return t},O0=(e,t)=>(t=U0(e,t),z0[t]),Xt=(e,t)=>{(!t.ptrType||!t.ptr)&&Pt("makeClassHandle requires ptr and ptrType");var i=!!t.smartPtrType,s=!!t.smartPtr;return i!==s&&Pt("Both smartPtrType and smartPtr must be specified"),t.count={value:1},ot(Object.create(e,{$$:{value:t,writable:!0}}))};function V0(e){var t=this.getPointee(e);if(!t)return this.destructor(e),null;var i=O0(this.registeredClass,t);if(i!==void 0){if(i.$$.count.value===0)return i.$$.ptr=t,i.$$.smartPtr=e,i.clone();var s=i.clone();return this.destructor(e),s}function f(){return this.isSmartPointer?Xt(this.registeredClass.instancePrototype,{ptrType:this.pointeeType,ptr:t,smartPtrType:this,smartPtr:e}):Xt(this.registeredClass.instancePrototype,{ptrType:this,ptr:e})}var v=this.registeredClass.getActualType(t),m=Kr[v];if(!m)return f.call(this);var M;this.isConst?M=m.constPointerType:M=m.pointerType;var F=qr(t,this.registeredClass,M.registeredClass);return F===null?f.call(this):this.isSmartPointer?Xt(M.registeredClass.instancePrototype,{ptrType:M,ptr:F,smartPtrType:this,smartPtr:e}):Xt(M.registeredClass.instancePrototype,{ptrType:M,ptr:F})}var L0=()=>{Object.assign(Ct.prototype,{getPointee(e){return this.rawGetPointee&&(e=this.rawGetPointee(e)),e},destructor(e){this.rawDestructor?.(e)},readValueFromPointer:rt,fromWireType:V0})};function Ct(e,t,i,s,f,v,m,M,F,$,P){this.name=e,this.registeredClass=t,this.isReference=i,this.isConst=s,this.isSmartPointer=f,this.pointeeType=v,this.sharingPolicy=m,this.rawGetPointee=M,this.rawConstructor=F,this.rawShare=$,this.rawDestructor=P,!f&&t.baseClass===void 0?s?(this.toWireType=D0,this.destructorFunction=null):(this.toWireType=N0,this.destructorFunction=null):this.toWireType=j0}var en=(e,t,i)=>{r.hasOwnProperty(e)||Pt("Replacing nonexistent public symbol"),r[e].overloadTable!==void 0&&i!==void 0?r[e].overloadTable[i]=t:(r[e]=t,r[e].argCount=i)},xt=e=>at.get(e),H0=(e,t,i=[],s=!1)=>{var f=xt(t),v=f(...i);function m(M){return e[0]=="p"?M>>>0:M}return m(v)},J0=(e,t,i=!1)=>(...s)=>H0(e,t,s,i),$e=(e,t,i=!1)=>{e=he(e);function s(){if(e.includes("p"))return J0(e,t,i);var v=xt(t);return v}var f=s();return typeof f!="function"&&oe(`unknown function pointer with signature ${e}: ${t}`),f};class K0 extends Error{}var tn=e=>{var t=dn(e),i=he(t);return Ye(t),i},At=(e,t)=>{var i=[],s={};function f(v){if(!s[v]&&!ke[v]){if($t[v]){$t[v].forEach(f);return}i.push(v),s[v]=!0}}throw t.forEach(f),new K0(`${e}: `+i.map(tn).join([", "]))};function Q0(e,t,i,s,f,v,m,M,F,$,P,T,C){e>>>=0,t>>>=0,i>>>=0,s>>>=0,f>>>=0,v>>>=0,m>>>=0,M>>>=0,F>>>=0,$>>>=0,P>>>=0,T>>>=0,C>>>=0,P=he(P),v=$e(f,v),M&&=$e(m,M),$&&=$e(F,$),C=$e(T,C);var W=k0(P);it(W,function(){At(`Cannot construct ${P} due to unbound types`,[s])}),Ze([e,t,i],s?[s]:[],I=>{I=I[0];var z,L;s?(z=I.registeredClass,L=z.instancePrototype):L=Et.prototype;var c=Tt(P,function(...te){if(Object.getPrototypeOf(this)!==d)throw new nt(`Use 'new' to construct ${P}`);if(y.constructor_body===void 0)throw new nt(`${P} has no accessible constructor`);var ue=y.constructor_body[te.length];if(ue===void 0)throw new nt(`Tried to invoke ctor of ${P} with invalid number of parameters (${te.length}) - expected (${Object.keys(y.constructor_body).toString()}) parameters instead!`);return ue.apply(this,te)}),d=Object.create(L,{constructor:{value:c}});c.prototype=d;var y=new I0(P,c,d,C,z,v,M,$);y.baseClass&&(y.baseClass.__derivedClasses??=[],y.baseClass.__derivedClasses.push(y));var w=new Ct(P,y,!0,!1,!1),A=new Ct(P+"*",y,!1,!1,!1),U=new Ct(P+" const*",y,!1,!0,!1);return Kr[e]={pointerType:A,constPointerType:U},en(W,c),[w,A,U]})}var nr=(e,t)=>{for(var i=[],s=0;s<e;s++)i.push(E[t+s*4>>>2>>>0]);return i};function q0(e){for(var t=1;t<e.length;++t)if(e[t]!==null&&e[t].destructorFunction===void 0)return!0;return!1}var eo={ftf:function(t,i,s,f,v,m,M){return function(){var F=s(f),$=m(F);return $}},tffn:function(t,i,s,f,v,m,M){return function(){var F=M(null,this);s(f,F)}},ttfn:function(t,i,s,f,v,m,M){return function(){var F=M(null,this),$=s(f,F),P=m($);return P}},ttfnn:function(t,i,s,f,v,m,M,F){return function($){var P=M(null,this),T=F(null,$),C=s(f,P,T),W=m(C);return W}},ttfnnn:function(t,i,s,f,v,m,M,F,$){return function(P,T){var C=M(null,this),W=F(null,P),I=$(null,T),z=s(f,C,W,I),L=m(z);return L}},ttfnntnnn:function(t,i,s,f,v,m,M,F,$,P,T,C,W){return function(I,z,L,c,d){var y=M(null,this),w=F(null,I),A=$(null,z),U=P(null,L),te=T(null,c),ue=C(null,d),ae=s(f,y,w,A,U,te,ue);W(A);var Te=m(ae);return Te}},tffnt:function(t,i,s,f,v,m,M,F,$){return function(P){var T=M(null,this),C=F(null,P);s(f,T,C),$(C)}},tffnnt:function(t,i,s,f,v,m,M,F,$,P){return function(T,C){var W=M(null,this),I=F(null,T),z=$(null,C);s(f,W,I,z),P(z)}},ttfnnt:function(t,i,s,f,v,m,M,F,$,P){return function(T,C){var W=M(null,this),I=F(null,T),z=$(null,C),L=s(f,W,I,z);P(z);var c=m(L);return c}},tffnn:function(t,i,s,f,v,m,M,F){return function($){var P=M(null,this),T=F(null,$);s(f,P,T)}},tffnnn:function(t,i,s,f,v,m,M,F,$){return function(P,T){var C=M(null,this),W=F(null,P),I=$(null,T);s(f,C,W,I)}},ftfnn:function(t,i,s,f,v,m,M,F,$){return function(P,T){var C=F(null,P),W=$(null,T),I=s(f,C,W),z=m(I);return z}},ttfnt:function(t,i,s,f,v,m,M,F,$){return function(P){var T=M(null,this),C=F(null,P),W=s(f,T,C);$(C);var I=m(W);return I}},ttfnnnnn:function(t,i,s,f,v,m,M,F,$,P,T){return function(C,W,I,z){var L=M(null,this),c=F(null,C),d=$(null,W),y=P(null,I),w=T(null,z),A=s(f,L,c,d,y,w),U=m(A);return U}},ftftn:function(t,i,s,f,v,m,M,F,$,P){return function(T,C){var W=F(null,T),I=$(null,C),z=s(f,W,I);P(W);var L=m(z);return L}},ftfn:function(t,i,s,f,v,m,M,F){return function($){var P=F(null,$),T=s(f,P),C=m(T);return C}},fffnn:function(t,i,s,f,v,m,M,F,$){return function(P,T){var C=F(null,P),W=$(null,T);s(f,C,W)}},ttfntn:function(t,i,s,f,v,m,M,F,$,P){return function(T,C){var W=M(null,this),I=F(null,T),z=$(null,C),L=s(f,W,I,z);P(I);var c=m(L);return c}},ttfnnnn:function(t,i,s,f,v,m,M,F,$,P){return function(T,C,W){var I=M(null,this),z=F(null,T),L=$(null,C),c=P(null,W),d=s(f,I,z,L,c),y=m(d);return y}},ttfntt:function(t,i,s,f,v,m,M,F,$,P,T){return function(C,W){var I=M(null,this),z=F(null,C),L=$(null,W),c=s(f,I,z,L);P(z),T(L);var d=m(c);return d}},ftfnnnnn:function(t,i,s,f,v,m,M,F,$,P,T,C){return function(W,I,z,L,c){var d=F(null,W),y=$(null,I),w=P(null,z),A=T(null,L),U=C(null,c),te=s(f,d,y,w,A,U),ue=m(te);return ue}},ftfnnnnt:function(t,i,s,f,v,m,M,F,$,P,T,C,W){return function(I,z,L,c,d){var y=F(null,I),w=$(null,z),A=P(null,L),U=T(null,c),te=C(null,d),ue=s(f,y,w,A,U,te);W(te);var ae=m(ue);return ae}},ftfnnn:function(t,i,s,f,v,m,M,F,$,P){return function(T,C,W){var I=F(null,T),z=$(null,C),L=P(null,W),c=s(f,I,z,L),d=m(c);return d}},ftfntnnn:function(t,i,s,f,v,m,M,F,$,P,T,C,W){return function(I,z,L,c,d){var y=F(null,I),w=$(null,z),A=P(null,L),U=T(null,c),te=C(null,d),ue=s(f,y,w,A,U,te);W(w);var ae=m(ue);return ae}},fffn:function(t,i,s,f,v,m,M,F){return function($){var P=F(null,$);s(f,P)}},fff:function(t,i,s,f,v,m,M){return function(){s(f)}}};function to(e,t,i,s){const f=[t?"t":"f",i?"t":"f",s?"t":"f"];for(let v=t?1:2;v<e.length;++v){const m=e[v];let M="";m.destructorFunction===void 0?M="u":m.destructorFunction===null?M="n":M="t",f.push(M)}return f.join("")}function or(e,t,i,s,f,v){var m=t.length;m<2&&oe("argTypes array size mismatch! Must at least get return value and 'this' types!");for(var M=t[1]!==null&&i!==null,F=q0(t),$=!t[0].isVoid,P=t[0],T=t[1],C=[e,oe,s,f,Qt,P.fromWireType.bind(P),T?.toWireType.bind(T)],W=2;W<m;++W){var I=t[W];C.push(I.toWireType.bind(I))}if(!F)for(var W=M?1:2;W<t.length;++W)t[W].destructorFunction!==null&&C.push(t[W].destructorFunction);var z=to(t,M,$,v),L=eo[z](...C);return Tt(e,L)}var ro=function(e,t,i,s,f,v){e>>>=0,i>>>=0,s>>>=0,f>>>=0,v>>>=0;var m=nr(t,i);f=$e(s,f),Ze([],[e],M=>{M=M[0];var F=`constructor ${M.name}`;if(M.registeredClass.constructor_body===void 0&&(M.registeredClass.constructor_body=[]),M.registeredClass.constructor_body[t-1]!==void 0)throw new nt(`Cannot register multiple constructors with identical number of parameters (${t-1}) for class '${M.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);return M.registeredClass.constructor_body[t-1]=()=>{At(`Cannot construct ${M.name} due to unbound types`,m)},Ze([],m,$=>($.splice(1,0,null),M.registeredClass.constructor_body[t-1]=or(F,$,null,f,v),[])),[]})},rn=e=>{e=e.trim();const t=e.indexOf("(");return t===-1?e:e.slice(0,t)},no=function(e,t,i,s,f,v,m,M,F,$){e>>>=0,t>>>=0,s>>>=0,f>>>=0,v>>>=0,m>>>=0;var P=nr(i,s);t=he(t),t=rn(t),v=$e(f,v,F),Ze([],[e],T=>{T=T[0];var C=`${T.name}.${t}`;t.startsWith("@@")&&(t=Symbol[t.substring(2)]),M&&T.registeredClass.pureVirtualFunctions.push(t);function W(){At(`Cannot call ${C} due to unbound types`,P)}var I=T.registeredClass.instancePrototype,z=I[t];return z===void 0||z.overloadTable===void 0&&z.className!==T.name&&z.argCount===i-2?(W.argCount=i-2,W.className=T.name,I[t]=W):(Qr(I,t,C),I[t].overloadTable[i-2]=W),Ze([],P,L=>{var c=or(C,L,T,v,m,F);return I[t].overloadTable===void 0?(c.argCount=i-2,I[t]=c):I[t].overloadTable[i-2]=c,[]}),[]})},nn=[],Ie=[0,1,,1,null,1,!0,1,!1,1];function ir(e){e>>>=0,e>9&&--Ie[e+1]===0&&(Ie[e]=void 0,nn.push(e))}var de={toValue:e=>(e||oe(`Cannot use deleted val. handle = ${e}`),Ie[e]),toHandle:e=>{switch(e){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:{const t=nn.pop()||Ie.length;return Ie[t]=e,Ie[t+1]=1,t}}}},on={name:"emscripten::val",fromWireType:e=>{var t=de.toValue(e);return ir(e),t},toWireType:(e,t)=>de.toHandle(t),readValueFromPointer:rt,destructorFunction:null};function oo(e){return e>>>=0,Ge(e,on)}var ar=(e,t,i)=>{switch(t){case 1:return i?function(s){return this.fromWireType(Y[s>>>0])}:function(s){return this.fromWireType(q[s>>>0])};case 2:return i?function(s){return this.fromWireType(re[s>>>1>>>0])}:function(s){return this.fromWireType(Z[s>>>1>>>0])};case 4:return i?function(s){return this.fromWireType(B[s>>>2>>>0])}:function(s){return this.fromWireType(E[s>>>2>>>0])};default:throw new TypeError(`invalid integer width (${t}): ${e}`)}};function io(e){return e===0?"object":e===1?"number":"string"}function ao(e,t,i,s,f){e>>>=0,t>>>=0,i>>>=0,t=he(t);const v=io(f);switch(v){case"object":{let $=function(){};$.values={},Ge(e,{name:t,constructor:$,valueType:v,fromWireType:function(P){return this.constructor.values[P]},toWireType:(P,T)=>T.value,readValueFromPointer:ar(t,i,s),destructorFunction:null}),it(t,$);break}case"number":{var m={};Ge(e,{name:t,keysMap:m,valueType:v,fromWireType:$=>$,toWireType:($,P)=>P,readValueFromPointer:ar(t,i,s),destructorFunction:null}),it(t,m),delete r[t].argCount;break}case"string":{var M={},F={},m={};Ge(e,{name:t,valuesMap:M,reverseMap:F,keysMap:m,valueType:v,fromWireType:function(P){return this.reverseMap[P]},toWireType:function(P,T){return this.valuesMap[T]},readValueFromPointer:ar(t,i,s),destructorFunction:null}),it(t,m),delete r[t].argCount;break}}}var an=(e,t)=>{var i=ke[e];return i===void 0&&oe(`${t} has unknown type ${tn(e)}`),i};function so(e,t,i){e>>>=0,t>>>=0;var s=an(e,"enum");switch(t=he(t),s.valueType){case"object":{var f=s.constructor,v=Object.create(s.constructor.prototype,{value:{value:i},constructor:{value:Tt(`${s.name}_${t}`,function(){})}});f.values[i]=v,f[t]=v;break}case"number":{s.keysMap[t]=i;break}case"string":{s.valuesMap[t]=i,s.reverseMap[i]=t,s.keysMap[t]=t;break}}}var lo=(e,t)=>{switch(t){case 4:return function(i){return this.fromWireType(J[i>>>2>>>0])};case 8:return function(i){return this.fromWireType(j[i>>>3>>>0])};default:throw new TypeError(`invalid float width (${t}): ${e}`)}},uo=function(e,t,i){e>>>=0,t>>>=0,i>>>=0,t=he(t),Ge(e,{name:t,fromWireType:s=>s,toWireType:(s,f)=>f,readValueFromPointer:lo(t,i),destructorFunction:null})};function co(e,t,i,s,f,v,m,M){e>>>=0,i>>>=0,s>>>=0,f>>>=0,v>>>=0;var F=nr(t,i);e=he(e),e=rn(e),f=$e(s,f,m),it(e,function(){At(`Cannot call ${e} due to unbound types`,F)},t-1),Ze([],F,$=>{var P=[$[0],null].concat($.slice(1));return en(e,or(e,P,null,f,v,m),t-1),[]})}var fo=function(e,t,i,s,f){e>>>=0,t>>>=0,i>>>=0,t=he(t);const v=s===0;let m=F=>F;if(v){var M=32-8*i;m=F=>F<<M>>>M,f=m(f)}Ge(e,{name:t,fromWireType:m,toWireType:(F,$)=>$,readValueFromPointer:Lr(t,i,s!==0),destructorFunction:null})},ho=(e,t,i)=>{const s=(f,v)=>{let m=0;return{next(){if(m>=f)return{done:!0};const M=m;return m++,{value:v(M),done:!1}},[Symbol.iterator](){return this}}};e[Symbol.iterator]||(e[Symbol.iterator]=function(){const f=this[t]();return s(f,v=>this[i](v))})},po=function(e,t,i,s){e>>>=0,t>>>=0,i>>>=0,s>>>=0,i=he(i),s=he(s),Ze([],[e,t],f=>{const v=f[0];return ho(v.registeredClass.instancePrototype,i,s),[]})};function vo(e,t,i){e>>>=0,i>>>=0;var s=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array],f=s[t];function v(m){var M=E[m>>>2>>>0],F=E[m+4>>>2>>>0];return new f(Y.buffer,F,M)}i=he(i),Ge(e,{name:i,fromWireType:v,readValueFromPointer:v},{ignoreDuplicateRegistrations:!0})}var mo=Object.assign({optional:!0},on);function Mo(e,t){e>>>=0,Ge(e,mo)}var go=(e,t,i,s)=>{if(i>>>=0,!(s>0))return 0;for(var f=i,v=i+s-1,m=0;m<e.length;++m){var M=e.codePointAt(m);if(M<=127){if(i>=v)break;t[i++>>>0]=M}else if(M<=2047){if(i+1>=v)break;t[i++>>>0]=192|M>>6,t[i++>>>0]=128|M&63}else if(M<=65535){if(i+2>=v)break;t[i++>>>0]=224|M>>12,t[i++>>>0]=128|M>>6&63,t[i++>>>0]=128|M&63}else{if(i+3>=v)break;t[i++>>>0]=240|M>>18,t[i++>>>0]=128|M>>12&63,t[i++>>>0]=128|M>>6&63,t[i++>>>0]=128|M&63,m++}}return t[i>>>0]=0,i-f},yo=(e,t,i)=>go(e,q,t,i),_o=e=>{for(var t=0,i=0;i<e.length;++i){var s=e.charCodeAt(i);s<=127?t++:s<=2047?t+=2:s>=55296&&s<=57343?(t+=4,++i):t+=3}return t},sn=globalThis.TextDecoder&&new TextDecoder,ln=(e,t,i,s)=>{var f=t+i;if(s)return f;for(;e[t]&&!(t>=f);)++t;return t},Go=(e,t=0,i,s)=>{t>>>=0;var f=ln(e,t,i,s);if(f-t>16&&e.buffer&&sn)return sn.decode(e.subarray(t,f));for(var v="";t<f;){var m=e[t++];if(!(m&128)){v+=String.fromCharCode(m);continue}var M=e[t++]&63;if((m&224)==192){v+=String.fromCharCode((m&31)<<6|M);continue}var F=e[t++]&63;if((m&240)==224?m=(m&15)<<12|M<<6|F:m=(m&7)<<18|M<<12|F<<6|e[t++]&63,m<65536)v+=String.fromCharCode(m);else{var $=m-65536;v+=String.fromCharCode(55296|$>>10,56320|$&1023)}}return v},So=(e,t,i)=>(e>>>=0,e?Go(q,e,t,i):"");function Fo(e,t){e>>>=0,t>>>=0,t=he(t),Ge(e,{name:t,fromWireType(i){var s=E[i>>>2>>>0],f=i+4,v;return v=So(f,s,!0),Ye(i),v},toWireType(i,s){s instanceof ArrayBuffer&&(s=new Uint8Array(s));var f,v=typeof s=="string";v||ArrayBuffer.isView(s)&&s.BYTES_PER_ELEMENT==1||oe("Cannot pass non-string to std::string"),v?f=_o(s):f=s.length;var m=cr(4+f+1),M=m+4;return E[m>>>2>>>0]=f,v?yo(s,M,f+1):q.set(s,M>>>0),i!==null&&i.push(Ye,m),m},readValueFromPointer:rt,destructorFunction(i){Ye(i)}})}var un=globalThis.TextDecoder?new TextDecoder("utf-16le"):void 0,wo=(e,t,i)=>{var s=e>>>1,f=ln(Z,s,t/2,i);if(f-s>16&&un)return un.decode(Z.subarray(s>>>0,f>>>0));for(var v="",m=s;m<f;++m){var M=Z[m>>>0];v+=String.fromCharCode(M)}return v},bo=(e,t,i)=>{if(i??=2147483647,i<2)return 0;i-=2;for(var s=t,f=i<e.length*2?i/2:e.length,v=0;v<f;++v){var m=e.charCodeAt(v);re[t>>>1>>>0]=m,t+=2}return re[t>>>1>>>0]=0,t-s},$o=e=>e.length*2,Po=(e,t,i)=>{for(var s="",f=e>>>2,v=0;!(v>=t/4);v++){var m=E[f+v>>>0];if(!m&&!i)break;s+=String.fromCodePoint(m)}return s},Eo=(e,t,i)=>{if(t>>>=0,i??=2147483647,i<4)return 0;for(var s=t,f=s+i-4,v=0;v<e.length;++v){var m=e.codePointAt(v);if(m>65535&&v++,B[t>>>2>>>0]=m,t+=4,t+4>f)break}return B[t>>>2>>>0]=0,t-s},To=e=>{for(var t=0,i=0;i<e.length;++i){var s=e.codePointAt(i);s>65535&&i++,t+=4}return t};function Xo(e,t,i){e>>>=0,t>>>=0,i>>>=0,i=he(i);var s,f,v;t===2?(s=wo,f=bo,v=$o):(s=Po,f=Eo,v=To),Ge(e,{name:i,fromWireType:m=>{var M=E[m>>>2>>>0],F=s(m+4,M*t,!0);return Ye(m),F},toWireType:(m,M)=>{typeof M!="string"&&oe(`Cannot pass non-string to C++ string type ${i}`);var F=v(M),$=cr(4+F+t);return E[$>>>2>>>0]=F/t,f(M,$+4,F+t),m!==null&&m.push(Ye,$),$},readValueFromPointer:rt,destructorFunction(m){Ye(m)}})}function Co(e,t,i,s,f,v){e>>>=0,t>>>=0,i>>>=0,s>>>=0,f>>>=0,v>>>=0,bt[e]={name:he(t),rawConstructor:$e(i,s),rawDestructor:$e(f,v),fields:[]}}function xo(e,t,i,s,f,v,m,M,F,$){e>>>=0,t>>>=0,i>>>=0,s>>>=0,f>>>=0,v>>>=0,m>>>=0,M>>>=0,F>>>=0,$>>>=0,bt[e].fields.push({fieldName:he(t),getterReturnType:i,getter:$e(s,f),getterContext:v,setterArgumentType:m,setter:$e(M,F),setterContext:$})}var Ao=function(e,t){e>>>=0,t>>>=0,t=he(t),Ge(e,{isVoid:!0,name:t,fromWireType:()=>{},toWireType:(i,s)=>{}})};function Wo(e,t){e>>>=0,t>>>=0,e=de.toValue(e),t=de.toValue(t),e.set(t)}var sr=[],Zo=e=>{var t=sr.length;return sr.push(e),t},Yo=(e,t)=>{for(var i=new Array(e),s=0;s<e;++s)i[s]=an(E[t+s*4>>>2>>>0],`parameter ${s}`);return i},Bo=(e,t,i)=>{var s=[],f=e(s,i);return s.length&&(E[t>>>2>>>0]=de.toHandle(s)),f},Ro={},cn=e=>{var t=Ro[e];return t===void 0?he(e):t},ko=function(e,t,i){t>>>=0;var s=8,[f,...v]=Yo(e,t),m=f.toWireType.bind(f),M=v.map(T=>T.readValueFromPointer.bind(T));e--;var F=new Array(e),$=(T,C,W,I)=>{for(var z=0,L=0;L<e;++L)F[L]=M[L](I+z),z+=s;var c;switch(i){case 0:c=de.toValue(T).apply(null,F);break;case 2:c=Reflect.construct(de.toValue(T),F);break;case 3:c=F[0];break;case 1:c=de.toValue(T)[cn(C)](...F);break}return Bo(m,W,c)},P=`methodCaller<(${v.map(T=>T.name)}) => ${f.name}>`;return Zo(Tt(P,$))};function Io(e,t){return e>>>=0,t>>>=0,e=de.toValue(e),t=de.toValue(t),e==t}function Do(e,t){return e>>>=0,t>>>=0,e=de.toValue(e),t=de.toValue(t),de.toHandle(e[t])}function jo(e){e>>>=0,e>9&&(Ie[e+1]+=1)}function No(e,t,i,s,f){return e>>>=0,t>>>=0,i>>>=0,s>>>=0,f>>>=0,sr[e](t,i,s,f)}function zo(e){return e>>>=0,de.toHandle(cn(e))}function Uo(){return de.toHandle({})}function Oo(e){e>>>=0;var t=de.toValue(e);Qt(t),ir(e)}function Vo(e,t,i){e>>>=0,t>>>=0,i>>>=0,e=de.toValue(e),t=de.toValue(t),i=de.toValue(i),e[t]=i}var Lo=()=>4294901760,Ho=(e,t)=>Math.ceil(e/t)*t,Jo=e=>{var t=Wt.buffer.byteLength,i=(e-t+65535)/65536|0;try{return Wt.grow(i),H(),1}catch{}};function Ko(e){e>>>=0;var t=q.length,i=Lo();if(e>i)return!1;for(var s=1;s<=4;s*=2){var f=t*(1+.2/s);f=Math.min(f,e+100663296);var v=Math.min(i,Ho(Math.max(e,f),65536)),m=Jo(v);if(m)return!0}return!1}var Qo=(e,t)=>{if(De)for(var i=e;i<e+t;i++){var s=xt(i);s&&De.set(s,i)}},De,qo=e=>(De||(De=new WeakMap,Qo(0,at.length)),De.get(e)||0),lr=[],ei=()=>lr.length?lr.pop():at.grow(1),ur=(e,t)=>at.set(e,t),fn=e=>{const t=e.length;return[t%128|128,t>>7,...e]},ti={i:127,p:127,j:126,f:125,d:124,e:111},hn=e=>fn(Array.from(e,t=>{var i=ti[t];return i})),ri=(e,t)=>{var i=Uint8Array.of(0,97,115,109,1,0,0,0,1,...fn([1,96,...hn(t.slice(1)),...hn(t[0]==="v"?"":t[0])]),2,7,1,1,101,1,102,0,0,7,5,1,1,102,0,0),s=new WebAssembly.Module(i),f=new WebAssembly.Instance(s,{e:{f:e}}),v=f.exports.f;return v},je=(e,t)=>{var i=qo(e);if(i)return i;var s=ei();try{ur(s,e)}catch(v){if(!(v instanceof TypeError))throw v;var f=ri(e,t);ur(s,f)}return De.set(e,s),s},Ne=e=>{De.delete(xt(e)),ur(e,null),lr.push(e)};if(Y0(),L0(),r.noExitRuntime&&r.noExitRuntime,r.print&&r.print,r.printErr&&(k=r.printErr),r.wasmBinary&&(R=r.wasmBinary),r.arguments&&r.arguments,r.thisProgram&&r.thisProgram,r.preInit)for(typeof r.preInit=="function"&&(r.preInit=[r.preInit]);r.preInit.length>0;)r.preInit.shift()();r.addFunction=je,r.removeFunction=Ne;var dn,cr,Ye,Wt,at;function ni(e){dn=e.K,cr=e.M,Ye=e.N,Wt=e.I,at=e.L}var oi={l:P0,C:E0,q:X0,z:x0,G:A0,j:Q0,i:ro,a:no,E:oo,x:ao,d:so,y:uo,c:co,p:fo,m:po,h:vo,n:Mo,F:Fo,w:Xo,r:Co,k:xo,H:Ao,u:Wo,g:ko,b:ir,o:Io,B:Do,t:jo,f:No,s:zo,A:Uo,e:Oo,v:Vo,D:Ko};function ii(e){e=Object.assign({},e);var t=s=>f=>s(f)>>>0,i=s=>()=>s()>>>0;return e.K=t(e.K),e.M=t(e.M),e._emscripten_stack_alloc=t(e._emscripten_stack_alloc),e.emscripten_stack_get_current=i(e.emscripten_stack_get_current),e}function ai(){le();function e(){r.calledRun=!0,!x&&(K(),ne?.(r),r.onRuntimeInitialized?.(),fe())}r.setStatus?(r.setStatus("Running..."),setTimeout(()=>{setTimeout(()=>r.setStatus(""),1),e()},1)):e()}var ze;return ze=await Gt(),ai(),Q?n=r:n=new Promise((e,t)=>{ne=e,O=t}),n}var c0="/assets/manifold-BE4c7gO-.wasm";let Rr;function f0(){return Rr??=u0({locateFile:()=>c0}).then(o=>(o.setup(),o)).catch(()=>{throw Rr=void 0,new Error("Could not load the modeling engine. Check your connection and try again.")})}const h0=5e5,d0="Use a closed STL with consistently oriented faces. Repair holes or flipped faces and try again.";function kr(o){const{vertProperties:n,triVerts:r}=o.getMesh();return{positions:new Float32Array(n),triangles:new Uint32Array(r)}}function p0(o,n,r=!1){const a=new o.Mesh({numProp:3,vertProperties:n.positions,triVerts:n.triangles});r&&a.merge();const u=new o.Manifold(a);try{const l=u.volume();if(u.status()!=="NoError"||u.isEmpty()||!Number.isFinite(l)||l<=0)throw new Error(d0);return u}catch(l){throw u.delete(),l}}function Ir(o){return[...Array.from({length:o?13:20},(r,a)=>`G380 S3 Z-5 F1200
G1 Z2 F1200
G1 X${o?Math.min(91+a,99):110+2*a} F10000`),"G380 S3 Z-5 F1200"].join(`
`)}const Ht=`G91
G2 I1 J0 X2 Y0 F2000.1
G2 I-0.75 J0 X-1.5${`
G2 I1 J0 X2
G2 I-0.75 J0 X-1.5`.repeat(9)}`,Dr=`G1 Z5 F30000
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
M83`;function jr(o,n){const r=o?0:-28.5,a=o?"G1 X-13.5 F3000":"G1 X-48.2 F3000",u=`G1 X${r} F18000
${a}
G1 X${r} F18000
${a}
G1 X${r} F12000`,l=`M983 F${n?5:6.28466} A0.3 H0.4
M106 P1 S${o?178:255}
M400 S${o?7:5}
${u}`;return`G1 E10 F${n?300:377.08}
${l}
${a}
M400
M106 P1 S0
M1002 judge_last_extrude_cali_success
M622 J0
${l}
M400
M106 P1 S0
M623
${a}
M400
M984 A0.1 E1 S1 F${n?5:6.28466} H0.4
M106 P1 S178
M400 S7
${u}
${a}
M400
M106 P1 S0
M623`}function v0(o,n){const{material:r,initial:a,bed:u,high:l,nozzle:h,flush:p,probe:g,slow:b,fast:G,flex:_}=o,S=R=>{const x=n?88:128,D=`G0 X${x} E${R} F${_?720:904.991}`,ne=Array.from({length:5},(O,Y)=>`G0 X${x+5*(Y+1)} E.3742 F${Y%2?G:b}`);return[D,...ne].join(`
`)},X=`M1002 gcode_claim_action : 0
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
M1002 set_filament_type:${r}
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
M109 S${a}
M104 S250
M400
T0
G1 X-13.5 F3000
M400
M620.1 E F${p} T${l}
M109 S250
M106 P1 S0
G92 E0
G1 E50 F200
M400
M1002 set_filament_type:${r}
M104 S${l}
G92 E0
G1 E50 F${p}
M400
M106 P1 S178
G92 E0
G1 E5 F${p}
M109 S${a-20}
M104 S${a-40}
G92 E0
G1 E-0.5 F300
G1 X0 F30000
G1 X-13.5 F3000
G1 X0 F30000
G1 X-13.5 F3000
G1 X0 F12000
G1 X0 F30000
G1 X-13.5 F3000
M109 S${a-40}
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
${Ir(!0)}
${Dr}
G1 Z5 F3000
G0 X50 Y175 F20000
G28 Z P0 T300
G29.2 S0
G0 X85 Y185 F10000
G0 Z-1.01 F10000
${Ht}
G90
${Dr}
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
M1002 set_filament_type:${r}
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
${S(10)}
G0 Y0 Z0 F20000
M400
G1 X-13.5 Y0 Z10 F10000
M400
${jr(!0,_)}
M104 S${a}
G90
M83
G0 X68 Y-2.5 F30000
G0 Z0.3 F18000
${S(10)}
G0 X115 Z0 F20000
G0 Z5
M400
${X}`;const k=`G91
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
M1002 set_filament_type:${r}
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
M104 S${a}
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
M109 S${a}
M104 S250
M400
T0
G1 X-48.2 F3000
M400
M620.1 E F${p} T${l}
M109 S250
M106 P1 S0
G92 E0
G1 E50 F200
M400
M1002 set_filament_type:${r}
M621 S0A
M109 S${l} H300
G92 E0
G1 E50 F200
M400
M106 P1 S178
G92 E0
G1 E5 F200
M104 S${a}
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
M1002 set_filament_type:${r}
M1002 judge_flag extrude_cali_flag
M622 J1
M1002 gcode_claim_action : 8
M109 S${h}
${jr(!1,_)}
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
${Ir(!1)}
G1 Z5 F30000
G1 Z10 F1200
G0 X118 Y261 F30000
G1 Z5 F1200
M109 S${a-50}
G28 Z P0 T300
G29.2 S0
M104 S140
G0 Z5 F20000
G0 X128 Y261 F20000
G0 Z-1.01 F1200
${Ht}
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
${Ht}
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
M104 S${a}
M400
M900 S
M900 C
G90
M83
M109 S${a}
${S(8)}
${k}
M900 R
M1002 judge_flag extrude_cali_flag
M622 J1
G90
G1 X108.000 Y1.000 F30000
G91
G1 Z-0.700 F1200
G90
M83
${S(10)}
${k}
M623
G1 Z0.2
${X}
G29.4`}const m0=[262.5,260,262,260.5,261.5,261].map(o=>`G0 Z0.5 F20000
G0 X125 Y${o.toFixed(1)}
G0 Z-1.01
G0 X131 F211
G0 X124`).join(`
`),Nr=`G0 F6000 X228.500 Y4.500 Z0.000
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
T1100`;function M0({slow:o,fast:n,flex:r,nozzle:a,initial:u}){function l(p,g,b=!1){const G=[];for(let _=p;_<=g;_+=5){const S=_%10===5||b&&_===g?n:o;G.push(`G1 X${_}.000 E0.31181 F${S}`)}return G.join(`
`)}const h=["0.040","0.020","0.000"].map((p,g)=>`M900 K${p}
G0 X45.000 F30000
G0 Y${8+2*g}.000 F30000
G1 F1500.000 E0.800
G1 X65.000 E1.24726 F${o}
${l(70,180,!0)}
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
${Nr}
${Nr}
G1 Z3 F3000
M400
M500
M104 S${a}
T1100
M400 P400
M960 S0 P0
G0 F30000.000 Y10.000 X65.000 Z0.000
M400 P400
M960 S1 P1
M400 P50
M969 S1 N3 A2000
G0 F360.000 X181.000 Z0.000
M980.3 A70.000 B${r?74.8733:94.1106} C5.000 D${r?299.493:376.442} E5.000 F175.000 H1.000 I0.000 J0.020 K0.040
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
M109 S${a}
G0 Z0.3
G1 F1500.000 E3.600
G1 X65.000 E1.24726 F${o}
${l(70,135)}
M1002 judge_last_extrude_cali_success
M622 J0
M400
M900 K0.02 M${r?.099831:.125481}
M623
${l(140,225)}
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
G0 Y12 E0.7 F${o}`}function g0(o,n){const{material:r,bed:a,initial:u,nozzle:l,flush:h,high:p,probe:g,slow:b,fast:G}=o,_=r!=="PLA"?"":n?`M106 P3 S180
M142 P1 R35 S40`:"M106 P3 S180",S=n?`G1 X128 Y128
G29.2 S1
M106 S0
G1 X128 Y128 F24000
G28 Z P0
M972 S5 P0
G1 X230 Y15 F24000`:`G1 X230 Y15
G29.2 S1
M106 S0`,X=n?`M976 S2 P1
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
M140 S${a}
M190 S${a}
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
${m0}
G0 X128
${`G2 I0.5 J0 F300
`.repeat(4)}M109 S140
${`G2 I0.5 J0 F3000
`.repeat(4)}M221 R
G1 Z10 F1200
M400
G1 Z10
G1 F30000
${S}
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
${X}
M975 S1
G90
M83
T1000
G1 X18.0 Y1.0 Z0.8 F18000
M109 S${n?l:u}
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
${n?M0(o):`M1002 gcode_claim_action : 0
M106 S0
M106 P2 S0
M106 P3 S0
M975 S1`}`}const zr={"PLA Basic":{material:"PLA",high:240,flush:523.843},"PETG HF":{material:"PETG",high:270,flush:523.843},"TPU 95A HF":{material:"TPU",high:250,flush:299.339},ABS:{material:"ABS",high:280,flush:399.119}};function Ce(o){return Number(o.toFixed(3))}function y0(o,n,r){const{printer:a,filament:u}=o,l=a==="A1 mini",h=l||a==="A1",{height:p}=Ue(a),g=r+100>=p,b=g?p:Ce(r+100),G=Math.max(Ce(r+.5),g&&h?p:Ce(b-2)),_=["M106 P3 S0"];if(h&&_.push("G392 S0"),_.push("M400","G92 E0","G1 E-0.8 F1800",`G1 Z${Ce(r+.5)} F900`),h){_.push(`G1 X0 Y${Ce(n)} F18000`,"G1 X-13.0 F3000","M1002 judge_flag timelapse_record_flag","M622 J1");for(let S=0;S<30;S++)_.push("M400 P100","M971 S11 C11 O0");_.push("M991 S0 P-1","M623")}else for(let S=0;S<2;S++)_.push("G1 X65 Y245 F12000","G1 Y265 F3000");return _.push("M140 S0","M106 S0","M106 P2 S0","M106 P3 S0"),l?_.push("M620 S255","G1 X181 F12000","T255","G1 X0 F18000","G1 X-13.0 F3000","G1 X0 F18000"):h?_.push("M620 S255","G1 X267 F15000","T255","G1 X-28.5 F18000","G1 X-48.2 F3000","G1 X-28.5 F18000","G1 X-48.2 F3000"):_.push("G1 X100 F12000","M620 S255","G1 X20 Y50 F12000","G1 Y-3","T255","G1 X65 F12000","G1 Y265","G1 X100 F12000"),_.push("M621 S255","M104 S0"),h||_.push("M622.1 S1","M1002 judge_flag timelapse_record_flag","M622 J1","M400","M991 S0 P-1","M400 S3","M623"),_.push("M400","M17 S","M17 Z0.4",`G1 Z${b} F600`,`G1 Z${G}`,"M400 P100","M17 R"),h&&_.push("G90",l?"G1 X-13 Y180 F3600":"G1 X-48 Y180 F3600"),l&&G-1>=r+.5&&_.push("G91","G1 Z-1 F600","G90","M83"),_.push("M220 S100","M201.2 K1.0","M73.2 R1.0","M1002 set_gcode_claim_speed_level : 0"),h?_.push("M400","M18 X Y Z"):_.push("M17 X0.8 Y0.8 Z0.5"),a==="X1 Carbon"&&_.push("M960 S5 P0"),u==="ABS"&&_.push("M106 P3 S178"),_}function _0(o,{min:n,max:r},a){if(!Ut(o)||o.printer==="Generic Marlin")throw new Error("Check the print settings.");const{printer:u,filament:l}=o,h=Ue(u).width/2,[p,g]=n,[b,G]=r;if(!(b>p&&G>g&&a>0)||!Tr(u,p-h,g-h,b-h,G-h,a))throw new Error("The model exceeds the printable area.");const _=u==="A1 mini",S=_||u==="A1",X=l==="TPU 95A HF",k=`G29 ${S?"A1":"A"} X${Ce(p-2)} Y${Ce(g-2)} I${Ce(b-p+4)} J${Ce(G-g+4)}`,R={...zr[l],...Ot(o),initial:Vt(o),probe:k,flex:X,flush:S&&l==="PETG HF"?449.008:zr[l].flush,fast:X?4800:6033.27,slow:X?1200:1508.32},D=(S?v0(R,_):g0(R,u==="X1 Carbon")).split(`
`).filter(Boolean);return l==="ABS"&&D.push("M106 P3 S178"),D.push("G90","G21","M83"),l==="PLA Basic"?S?D.push("M106 P3 S200"):D.push("M106 P3 S150","M142 P1 R35 S40"):X&&S?_||D.push("M106 P3 S255"):l!=="ABS"&&D.push("M106 P3 S180"),D.push("M981 S1 P20000","M106 S0"),S||D.push("M106 P2 S0"),D.push(`M109 S${R.initial}`,"G90","G21","M83","G92 E0","G1 E-0.8 F1800","G1 Z5 F900"),{start:D,end:y0(o,(g+G)/2,a)}}function G0(o,n,r,a,u){const l=[];let h,p=n(o-1);try{for(let g=o-1;g>0;g--){let b=function(S){return _.push(S),S};const G=p;p=n(g-1);const _=[G];try{const S=b(p.offset(r,"Miter"));if(h&&b(h.intersect(S)).area()>.01)throw new Error("The model blocks a support’s path to the plate. Reorient the model or use Bambu Studio.");const X=b(G.subtract(S));if(X.area()<=.01)continue;const k=b(X.offset(-a,"Miter")),R=b(k.offset(a+.01,"Miter"));if(g<2||k.isEmpty()||b(X.subtract(R)).area()>.01)throw new Error("There’s too little room for support under this overhang. Reorient the model or use Bambu Studio.");const x=h?h.add(X):X.simplify();if(h?.delete(),h=x,h.numVert()>5e4)throw new Error("These supports are too complex. Try a simpler model.");l.push({top:g-2,walls:b(X.offset(-a/2,"Miter")).toPolygons(),fill:b(X.offset(-u,"Miter")).toPolygons()})}finally{_.forEach(S=>S.delete())}}return l}finally{p.delete(),h?.delete()}}const Ur=Math.PI*(1.75/2)**2,yt=3,et="This job exceeds the browser slicer’s limit. Try a simpler model or a larger layer height.",_t="Use a closed STL with consistent face normals.",Jt="The model has a layer too thin for this nozzle. Try a different orientation or model.";function*Kt(o,n,r){const a=new Map;let u=0;const l=r?1:0,h=1-l;for(const p of o){let g=p[p.length-1];for(const b of p){const G=Math.min(g[h],b[h]),_=Math.max(g[h],b[h]);for(let S=Math.ceil(G/n);S<Math.ceil(_/n);S++){if(++u>25e4)throw new Error(et);const X=g[l]+(S*n-g[h])*(b[l]-g[l])/(b[h]-g[h]);a.has(S)||a.set(S,[]),a.get(S).push(X)}g=b}}for(const p of[...a.keys()].sort((g,b)=>g-b)){const g=a.get(p).sort((G,_)=>G-_);if(g.length%2)throw new Error(_t);p%2&&g.reverse();const b=G=>r?[p*n,G]:[G,p*n];for(let G=0;G<g.length;G+=2)Math.abs(g[G]-g[G+1])>=.1&&(yield[b(g[G]),b(g[G+1])])}}function S0(o,n,r,a){const{width:u,height:l}=Ue(o.printer),h=u/2,p=h-4,{nozzle:g,bed:b,density:G,fan:_,fanAfter:S,retraction:X,retractSpeed:k,flow:R}=Xr(o),x=o.printer==="Generic Marlin"?null:_0(o,a,n*o.layer),D=[],ne=`G1 E-${X} F${k*60}`,O=x?[`; printer_model = ${Ke(o.printer)}`,`; printer_settings_id = ${Ke(o.printer)} 0.4 nozzle`,`; filament_settings_id = Bambu ${o.filament}`,"; curr_bed_type = Textured PEI Plate",...x.start]:["; WebCAD Generic Marlin 220x220x250 / 0.4 mm nozzle / 1.75 mm filament","G21","G90","M83","M107",`M140 S${b}`,"M104 S150",`M190 S${b}`,"G28","G0 Z5 F600","G0 X4.5 Y5 F6000",`M109 S${g}`,"G92 E0"];let Y=[4.5-h,5-h],q=0,re=0,Z=0;const B=([j,N])=>Math.hypot(j-Y[0],N-Y[1]);function E([j,N]){if(!(Math.abs(j)<=p&&Math.abs(N)<=p))throw new Error(_t);return`X${(j+h).toFixed(3)} Y${(N+h).toFixed(3)}`}function J(j,N,ie=!1){if(O.length>9e5)throw new Error(et);const Q=x&&q===0,H=B(j[0]),le=H>2&&q>0;le&&O.push(ne),(Q||H>0)&&O.push(`G0 ${E(j[0])} F6000`),Q&&O.push(`G0 Z${Z.toFixed(3)} F600`,"G1 E0.8 F1800"),le&&O.push(`G1 E${X} F${k*60}`),re+=H/100+(le?2*X/k:0),Y=j[0];for(let K=1;K<j.length+Number(ie);K++){const fe=j[K%j.length],V=B(fe);if(V<.001)continue;const ee=V*r*o.layer*R;q+=ee,re+=V/N,O.push(`G1 ${E(fe)} E${(ee/Ur).toFixed(5)} F${N*60}`),Y=fe}}return!x&&a.min[0]>6&&(O.push(`G0 Z${o.layer} F600`),J([Y,[Y[0],Y[1]+70]],15)),{path:J,feature(j){x&&O.push(`; FEATURE: ${j}`)},layer(j){Z=(j+1)*o.layer,x?(O.push("; CHANGE_LAYER",`; Z_HEIGHT: ${Z.toFixed(3)}`,`; LAYER_HEIGHT: ${o.layer}`,"G92 E0",`M73 L${j+1}`,`M991 S0 P${j}`),D.push({index:O.length,elapsed:re}),O.push(""),j===1&&Vt(o)!==g&&O.push(`M104 S${g}`)):O.push(`;LAYER:${j}`),(!x||j>0)&&O.push(`G0 Z${Z.toFixed(3)} F600`),j===S&&_&&O.push(`M106 S${_}`)},finish(){if(x){for(const{index:N,elapsed:ie}of D)O[N]=`M73 P${Math.floor(100*ie/re)} R${Math.ceil((re-ie)/60)}`;O.push("; filament end gcode",...x.end,"M73 P100 R0","")}else O.push(ne,"M104 S0","M140 S0","M107",`G0 Z${Math.min(l,Z+5).toFixed(3)} F600`,"M400","M84","");const j=Math.ceil(re);return["; generated by WebCAD",`; ${o.filament} / ${o.layer} mm / ${o.walls} walls / ${o.infill}% infill`,`; filament used [mm] = ${(q/Ur).toFixed(2)}`,`; filament used [g] = ${(q*G/1e3).toFixed(2)}`,`; total estimated time: ${Math.floor(j/60)}m ${j%60}s`,`; total layer number: ${n}`,O.join(`
`)].join(`
`)}}}async function Or(o,n){if(!Ut(n))throw new Error("Check the print settings.");if(!o.length||o.length%9||o.length>9*h0||!o.every(Number.isFinite))throw new Error(_t);const r=await f0(),a=new Uint32Array(o.length/3);for(let p=0;p<a.length;p++)a[p]=p;let u;try{u=p0(r,{positions:o.slice(),triangles:a},!0)}catch{throw new Error(_t)}const{min:l,max:h}=u.boundingBox();if(l[2]<0||!Tr(n.printer,l[0],l[1],h[0],h[1],h[2]))throw u.delete(),new Error("The model exceeds the printable area.");return{kernel:r,solid:u,min:l,max:h}}async function F0(o,n){const{solid:r}=await Or(o,n);try{return kr(r)}finally{r.delete()}}async function w0(o,n){const{kernel:r,solid:a,min:u,max:l}=await Or(o,n),{layer:h,walls:p,infill:g,filament:b}=n,{width:G,maxZ:_}=Ue(n.printer),S=G/2,X=new Map,k=performance.now();try{let R=function(Z){if(performance.now()-k>3e4)throw new Error(et);const B=a.slice(Math.min((Z+.5)*h,l[2]-1e-5));if(B.numVert()>5e4)throw B.delete(),new Error(et);return B};const x=Math.min(Math.floor(_/h),Math.round(l[2]/h));if(u[2]!==0||x<1)throw new Error(Jt);const D=Ae-h*(1-Math.PI/4),{wallSpeed:ne,fillSpeed:O}=vt[b],Y=S0(n,x,D,{min:[u[0]+S,u[1]+S],max:[l[0]+S,l[1]+S]}),q=Math.max(h,Ae/2)+.025,re=n.supports?G0(x,R,q,Ae,D):[];for(let Z=0;Z<x;Z++){let B=function(N){return j.push(N),N};if(performance.now()-k>3e4)throw new Error(et);const E=Z-yt-1;X.get(E)?.delete(),X.delete(E);for(let N=Z;N<x&&N<=Z+yt;N++)X.has(N)||X.set(N,R(N));const J=X.get(Z);if(J.isEmpty())throw new Error(Jt);const j=[];try{if(Z>0&&!n.supports){const Q=B(X.get(Z-1).offset(q,"Miter"));if(B(J.subtract(Q)).area()>.01)throw n.printer!=="Generic Marlin"?new Error("Turn on supports or reorient the model."):new Error("This model needs support. Reorient it or use a slicer with supports.")}Y.layer(Z);for(const Q of re){if(Z>Q.top)break;Y.feature("Support");const H=Z?ne:18;for(const K of Q.walls)Y.path(K,H,!0);const le=Z===0||Z>=Q.top-1?D:D*6;for(const K of Kt(Q.fill,le,Z%2===1))Y.path(K,H)}for(let Q=p-1;Q>=0;Q--){const H=B(J.offset(-Ae/2-Q*D,"Miter")),le=B(H.simplify(.01)).toPolygons();if(!Q&&!le.length)throw new Error(Jt);le.length&&Y.feature(Q?"Inner wall":"Outer wall");for(const K of le)Y.path(K,Z?ne:18,!0)}const N=B(J.offset(-p*D,"Miter"));if(N.isEmpty())continue;let ie=N;if(Z>=yt&&Z<x-yt&&g<100){const Q=B(r.CrossSection.intersection([...X.values()])),H=B(Q.offset(-D,"Miter"));if(ie=B(N.subtract(H)),g){const le=B(N.intersect(H));Y.feature("Sparse infill");for(const K of Kt(le.toPolygons(),D*100/g,Z%2===1))Y.path(K,O)}}Y.feature(Z===0?"Bottom surface":Z===x-1?"Top surface":"Internal solid infill");for(const Q of Kt(ie.toPolygons(),D,Z%2===1))Y.path(Q,Z?ne:18)}finally{j.forEach(N=>N.delete())}}return{gcode:Y.finish(),mesh:n.printer==="Generic Marlin"?void 0:kr(a)}}finally{X.forEach(R=>R.delete()),a.delete()}}self.onmessage=async({data:o})=>{try{if(o.operation==="project"){const p=await F0(o.positions,o.settings);self.postMessage(t0(p,o.settings));return}const{gcode:n,mesh:r}=await w0(o.positions,o.settings),a=s0(n,!!r),u=new Blob([n],{type:"text/plain;charset=utf-8"}),l=r&&await l0(a.path).catch(()=>{}),h=r&&e0(r,o.settings,n,a);self.postMessage({...a,file:u,job:h,thumbnail:l},{transfer:[a.path.deposition.buffer,a.path.travel.buffer]})}catch(n){self.postMessage({error:n instanceof Error?n.message:"Could not slice this model."})}};var b0=Object.freeze({__proto__:null})})();
