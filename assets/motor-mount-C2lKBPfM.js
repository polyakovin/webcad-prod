const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/build-D9NP3i8_.js","assets/STLExporter-CArNtk-5.js","assets/three.module-GoCmv7k-.js","assets/BufferGeometryUtils-zymXrtzd.js","assets/preload-helper-BXl3LOEh.js","assets/mesh-D39Rb_Wl.js","assets/workspace-stl-Vu0pket7.js","assets/length-preference-DuTQS29_.js","assets/kernel-Zt18h6bu.js"])))=>i.map(i=>d[i]);
import{S as nt}from"./STLExporter-CArNtk-5.js";import{a as rt}from"./BufferGeometryUtils-zymXrtzd.js";import{_ as ze}from"./preload-helper-BXl3LOEh.js";import{g as ot}from"./mesh-D39Rb_Wl.js";import{w as st}from"./workspace-stl-Vu0pket7.js";import{G as it,ad as at,b as $e,g as fe,av as ct,aq as lt,at as ft,b6 as dt,a as Ue,b7 as we,ai as X,b8 as ut,ak as Ee,al as ke,V,b9 as ht,ba as oe,bb as Ve,k as de,bc as se,I as Q,aZ as pt,e as mt}from"./three.module-GoCmv7k-.js";import{L as qe,c as ve,e as gt}from"./length-preference-DuTQS29_.js";const ie=new WeakMap;function yt(t){return ie.get(t)}async function Gt(t){const e=ie.get(t);if(e)return e;const[{buildPart:n},{loadKernel:r}]=await Promise.all([ze(()=>import("./build-D9NP3i8_.js"),__vite__mapDeps([0,1,2,3,4,5,6,7])),ze(()=>import("./kernel-Zt18h6bu.js"),__vite__mapDeps([8,4]))]).catch(i=>{throw new Error("WebCAD couldn’t build this part. Reload the page and try again.",{cause:i})}),o=await r(),s=ie.get(t)??n(o,t);return ie.set(t,s),s}function wt(t,e=!1){const n=ot(t.mesh),r=rt(n,Math.PI/5);return n.dispose(),e&&r.translate(-t.center[0],-t.center[1],-t.center[2]),r}function vt(t){if(t.features){const o=yt(t.features);if(!o)throw new Error("Wait for the modeled body to finish rebuilding.");return wt(o,!0)}const[e,n,r]=t.size;return t.kind==="cylinder"?new ct(e/2,e/2,n,64):t.kind==="sphere"?new lt(e/2,64,32):new ft(e,n,r)}function bt(t){const e=vt(t),n=new at({color:t.color,metalness:.22,roughness:.42}),r=new $e(e,n);return r.position.fromArray(t.position),r.rotation.y=fe.degToRad(t.rotation),r.visible=t.visible,r.name=t.name,r.userData.bodyId=t.id,r.updateMatrixWorld(!0),r}function xt(t){const e=[];try{for(const n of t.bodies)n.visible&&e.push(bt(n));if(!e.length)throw new Error("No visible bodies to export. Show or create a body.");return e}catch(n){throw Ge(e),n}}function Ge(t){for(const e of t)e.geometry.dispose(),e.material.dispose()}function Ht(t){const e=xt(t);try{return new nt().parse(new it().add(...e),{binary:!1}).replace(/^(solid|endsolid) exported$/gm,`$1 ${st}`)}finally{Ge(e)}}const be=["XZ","XY","YZ"],St={XZ:[0,2,1],XY:[0,1,2],YZ:[1,2,0]},ee=[[-1,-1],[1,-1],[1,1],[-1,1]];function C(t,e){return t[0]*e[0]+t[1]*e[1]+t[2]*e[2]}function Z([t,e,n],[r,o,s]){return[e*s-n*o,n*r-t*s,t*o-e*r]}function xe([t,e,n]){const r=Math.hypot(t,e,n);return[t/r,e/r,n/r]}function He(t){return{u:le(t,[1,0],0),v:le(t,[0,1],0),n:le(t,[0,0],1)}}function Xe(t){const e=xe(t),n=xe(Z(Math.hypot(e[0],e[2])>1e-7?[0,1,0]:[0,0,-1],e));return{u:n,v:Z(e,n),n:e}}function Mt(t){return"plane"in t?He(t.plane):Xe(t.normal)}function ue(t){return"plane"in t?le(t.plane,[0,0],t.sign):xe(t.normal)}function Et(t){return"plane"in t?t.sign*(t.plane==="XZ"?-1:1):1}function Xt(t,e){const[n,r,o]=t.anchor,[s,i,a]=ue(t);return{...t,anchor:[n+s*e,r+i*e,o+a*e]}}function _t(t,e){return C(ue(t),ue(e))>=1-1e-8}function Zt(t,e){return _t(t,e)&&t.anchor.every((n,r)=>n===e.anchor[r])}function Yt({u:t,v:e,n},[r,o],s){return[t[0]*r+e[0]*o+n[0]*s,t[1]*r+e[1]*o+n[1]*s,t[2]*r+e[2]*o+n[2]*s]}function Kt(t){return t.axis?He(t.axis):Xe(t.normal)}const D=.01,b=1e4,ae=24,Te=12,Se=256;function he(t){return t.shape!=="polyline"||t.closed}function At(t,e){return Number.isInteger(e)?t.shape==="rectangle"?e>=0&&e<ee.length:t.closed?e>=0&&e<t.points.length:e>0&&e<t.points.length-1:!1}function _e(t){return t.shape==="polyline"?t.points:ee.map(([e,n])=>[e*t.width/2,n*t.height/2])}function Ze(t){const[e,n]=t.center;return _e(t).map(([r,o])=>[e+r,n+o])}function Ae([t,e],[n,r],[o,s]){return(n-t)*(s-e)-(r-e)*(o-t)}function Ye(t,e,n,r){if([0,1].some(s=>Math.max(t[s],e[s])<Math.min(n[s],r[s])||Math.max(n[s],r[s])<Math.min(t[s],e[s])))return!1;const o=(s,i,a)=>{const f=Ae(s,i,a);return Math.abs(f)<1e-10?0:Math.sign(f)};return o(t,e,n)*o(t,e,r)<=0&&o(n,r,t)*o(n,r,e)<=0}function Ke(t){return t.reduce((e,n,r)=>e+Ae(t[0],n,t[(r+1)%t.length]),0)}function zt(t,e){const n=e?3:2;if(t.length<n||t.length>Se)return`Use ${n} to ${Se} vertices.`;if(t.some(o=>o.some(s=>!Number.isFinite(s))))return"Enter finite vertex coordinates.";const r=e?t.length:t.length-1;for(let o=0;o<r;o++){const s=t[o],i=t[(o+1)%t.length];if(Math.hypot(i[0]-s[0],i[1]-s[1])<D-1e-10)return"Separate coincident or nearly coincident vertices.";if(!e)continue;const a=t[(o+2)%t.length];if(Math.abs(Ae(s,i,a))<1e-10&&(i[0]-s[0])*(a[0]-i[0])+(i[1]-s[1])*(a[1]-i[1])<0)return"The contour doubles back over a segment.";for(let f=o+2;f<r;f++)if(!(o===0&&f===r-1)&&Ye(s,i,t[f],t[(f+1)%t.length]))return"The contour crosses or touches itself."}if(e&&Math.abs(Ke(t))<1e-10)return"The contour must enclose an area."}function G(t){if(!t||typeof t!="object"||Array.isArray(t))throw new Error("Invalid feature data.");return t}function E(t,e,n){if(typeof t!="number"||!Number.isFinite(t)||t<e||t>n)throw new qe(r=>`Enter a feature value from ${ve(e,r)} to ${ve(n,r)} ${r}.`);return t}function pe(t,e){if(typeof t!="number"||!Number.isInteger(t)||t<0||t>=e)throw new Error("A feature or constraint must refer to an earlier item.");return t}function ce(t){if(t!==void 0&&typeof t!="boolean")throw new Error("Invalid sketch constraint.");return t===!0||void 0}function Ce(t,e){if(t===void 0)return e;if(!Array.isArray(t)||t.length>_e(e).length)throw new Error("Invalid corner rounding data.");const n=new Set,r=t.map(o=>{const{vertex:s,size:i}=G(o);if(typeof s!="number"||!At(e,s)||n.has(s))throw new Error("Each rounding needs a different corner with two adjoining segments.");return n.add(s),{vertex:s,size:E(i,D,b)}});return r.length?{...e,roundings:r}:e}function Be(t){const e=G(t);if(!Array.isArray(e.anchor)||e.anchor.length!==3)throw new Error("Choose a planar face.");const n=b*(ae+1),r=[E(e.anchor[0],-n,n),E(e.anchor[1],-n,n),E(e.anchor[2],-n,n)];if("normal"in e){const s=e.normal;if(!Array.isArray(s)||s.length!==3||!s.every(a=>typeof a=="number"&&Number.isFinite(a))||Math.abs(Math.hypot(...s)-1)>1e-6||"plane"in e||"sign"in e)throw new Error("Invalid face normal.");const i=[s[0],s[1],s[2]];return{anchor:r,normal:i}}const o=be.find(s=>s===e.plane);if(!o||e.sign!==1&&e.sign!==-1)throw new Error("Choose a planar face.");return{plane:o,sign:e.sign,anchor:r}}function Ut(t,e){const n=G(t);if(!Array.isArray(n.center)||n.center.length!==2)throw new Error("Invalid sketch center.");const r={center:[E(n.center[0],-b,b),E(n.center[1],-b,b)],centerU:ce(n.centerU),centerV:ce(n.centerV),mirrorTo:n.mirrorTo===void 0?void 0:pe(n.mirrorTo,e.length)};if(r.mirrorTo!==void 0&&(r.centerU||r.centerV))throw new Error("A mirrored center already has a position constraint.");if(n.shape==="rectangle")return Ce(n.roundings,{...r,shape:n.shape,width:E(n.width,D,b),height:E(n.height,D,b),square:ce(n.square)});if(n.shape==="circle"){if(n.roundings!==void 0)throw new Error("A circle has no corners to round.");const o=n.equalTo===void 0?void 0:pe(n.equalTo,e.length);if(o!==void 0&&e[o].shape!=="circle")throw new Error("Equal diameter requires an earlier circle.");return{...r,shape:n.shape,diameter:E(n.diameter,D,b),equalTo:o}}if(n.shape==="polyline"){if(typeof n.closed!="boolean"||!Array.isArray(n.points)||n.points.length>Se)throw new Error("Invalid polyline.");const o=n.points.map(i=>{if(!Array.isArray(i)||i.length!==2)throw new Error("Invalid polyline vertex.");return[E(i[0],-2*b,2*b),E(i[1],-2*b,2*b)]}),s=zt(o,n.closed);if(s)throw new Error(s);return Ce(n.roundings,{...r,shape:n.shape,points:o,closed:n.closed})}throw new Error("Unknown sketch shape.")}function Tt(t){if(t?.type!=="extrude"||t.mode!=="add")return!1;const e=t.profiles.filter(he);return e.length===1&&e[0].shape==="rectangle"}function Jt(t){if(!Array.isArray(t)||!t.length||t.length>ae)throw new Error(`A body must have 1 to ${ae} features.`);const e=[];for(const n of t){const r=G(n);if(r.type==="extrude"){if(r.mode!=="add"&&(r.mode!=="cut"||!e.length))throw new Error("Start with an additive extrusion.");const o=G(r.plane);let s;if("cap"in o){const a=pe(o.cap,e.length),f=e[a];if(f.type!=="extrude"||f.mode!=="add")throw new Error("Choose an additive extrusion face.");s={cap:a}}else if("face"in o){if(!e.length)throw new Error("Create a body before sketching on a face.");const a=ce(o.join);s={face:Be(o.face),...a&&{join:a}}}else{if(!be.some(a=>a===o.axis))throw new Error("Choose a sketch plane.");s={axis:o.axis,offset:E(o.offset,-b,b)}}if(!Array.isArray(r.profiles)||!r.profiles.length||r.profiles.length>Te)throw new Error(`Draw 1 to ${Te} profiles before extruding.`);const i=[];for(const a of r.profiles)i.push(Ut(a,i));if(!i.some(he))throw new Error("Close at least one profile before extruding.");for(const a of Le(i)){if(a.shape==="polyline")for(const[f,d]of Ze(a))E(f,-b,b),E(d,-b,b);a.shape!=="circle"&&a.roundings?.length&&Me(a)}e.push({type:"extrude",mode:r.mode,plane:s,profiles:i,depth:E(r.depth,D,b)})}else if(r.type==="face-extrude"){if(!e.length)throw new Error("Create a body before extruding its face.");const o=E(r.depth,-b,b);if(Math.abs(o)<D)throw new qe(s=>`Enter a depth of at least ${ve(D,s)} ${s}.`);e.push({type:"face-extrude",face:Be(r.face),depth:o})}else if(r.type==="mesh-edge-finish"){if(!e.length)throw new Error("Create a body before finishing an edge.");if(r.style!=="chamfer"&&r.style!=="fillet")throw new Error("Choose a chamfer or fillet.");const o=G(r.edge),s=f=>{if(!Array.isArray(f)||f.length!==3)throw new Error("Choose a straight edge.");const d=b*(ae+1);return[E(f[0],-d,d),E(f[1],-d,d),E(f[2],-d,d)]},i=s(o.from),a=s(o.to);if(Math.hypot(i[0]-a[0],i[1]-a[1],i[2]-a[2])<D-1e-10)throw new Error("Choose a straight edge.");e.push({type:"mesh-edge-finish",edge:{from:i,to:a},style:r.style,size:E(r.size,D,b)})}else if(r.type==="finish"){const o=pe(r.target,e.length),s=e[o];if(!Tt(s))throw new Error("Choose a rectangular extrusion.");if(r.style!=="chamfer"&&r.style!=="fillet")throw new Error("Choose a chamfer or fillet.");const i=Je(e,s.plane).axis;let a;if(r.edge!==void 0){if(!i)throw new Error("Choose a valid rectangular edge.");const c=G(r.edge),l=be.find(u=>u===c.plane);if(!l||typeof c.corner!="number"||!Number.isInteger(c.corner)||!ee[c.corner])throw new Error("Choose a valid rectangular edge.");a={plane:l,corner:c.corner}}if(e.some(c=>c.type==="finish"&&c.target===o&&(c.edge?.plane??i)===(a?.plane??i)&&(!a||!c.edge||c.edge.corner===a.corner)))throw new Error("An edge can have only one finish.");const f={type:"finish",target:o,style:r.style,size:E(r.size,D,b),...a&&{edge:a}},d=Le(s.profiles).find(he);if(d?.shape==="rectangle"&&d.roundings?.length&&(!a||a.plane===i)){const c=e.filter(l=>l.type==="finish"&&l.target===o&&(!l.edge||l.edge.plane===i));Me(d,[...c,f])}e.push(f)}else throw new Error("Unknown modeling feature.")}return e}function Je(t,e){if("axis"in e)return e;if("face"in e){if("normal"in e.face)return{normal:e.face.normal,offset:C(e.face.anchor,ue(e.face))};const{plane:o,anchor:s,sign:i}=e.face;return{axis:o,offset:s[St[o][2]],...i<0&&{sign:-1}}}const n=t[e.cap];if(n?.type!=="extrude"||n.mode!=="add")throw new Error("Choose an additive extrusion face.");const r=Je(t,n.plane);return{...r,offset:r.offset+n.depth*(r.sign??1)}}function Le(t){const e=[];for(const n of t){const r=n.mirrorTo===void 0?void 0:e[n.mirrorTo],[o,s]=n.center,i=r?[-r.center[0],r.center[1]]:[n.centerU?0:o,n.centerV?0:s];if(n.shape==="rectangle")e.push({...n,center:i,height:n.square?n.width:n.height});else if(n.shape==="circle"){const a=n.equalTo===void 0?void 0:e[n.equalTo];e.push({...n,center:i,diameter:a?.shape==="circle"?a.diameter:n.diameter})}else e.push({...n,center:i})}return e}function le(t,[e,n],r){return t==="XZ"?[e,r,n]:t==="YZ"?[r,e,n]:[e,n,r]}function Ct(t){const e=t.map((n,r)=>{const o=t[(r+1)%t.length];return{start:n,end:o,i:r,left:Math.min(n[0],o[0]),right:Math.max(n[0],o[0])}}).sort((n,r)=>n.left-r.left);for(const[n,r]of e.entries())for(let o=n+1;o<e.length&&e[o].left<=r.right;o++){const s=e[o],i=Math.abs(r.i-s.i);if(i!==1&&i!==t.length-1&&Ye(r.start,r.end,s.start,s.end))return!0}return!1}function Bt(t,e){const[n,r]=t[e],[o,s]=t[(e+t.length-1)%t.length],[i,a]=t[(e+1)%t.length],f=Math.hypot(n-o,r-s),d=Math.hypot(i-n,a-r),c=(n-o)/f,l=(r-s)/f,u=(i-n)/d,h=(a-r)/d,p=Math.atan2(c*h-l*u,c*u+l*h);if(!(!Number.isFinite(p)||Math.abs(p)<1e-7||Math.PI-Math.abs(p)<1e-7))return{ax:c,ay:l,bx:u,by:h,turn:p}}function Pe(t,e,n){const r=_e(t),o=he(t),s=r.map(([c,l],u)=>{const h=t.roundings?.find(({vertex:L})=>L===u),p=e.find(({edge:L})=>!L||L.corner===u);if(p&&t.shape==="rectangle"){if(h)throw new Error("This corner already has a 3D edge finish.");return{trim:p.size,points:Qe(t.width/2,t.height/2,u,p),finish:p}}if(!h)return{trim:0,points:[r[u]]};const y=Bt(r,u);if(!y)throw new Error("Choose a corner where two segments meet at an angle.");const{ax:x,ay:M,bx:S,by:w,turn:m}=y,v=h.size,N=[c-x*v,l-M*v],O=[c+S*v,l+w*v],g=Math.max(2,Math.ceil(Math.abs(m)/(Math.PI/24)-1e-10)),_=Array.from({length:g-1},(L,P)=>{const I=(P+1)/g,B=(1-I)**2,q=I**2;return[c-x*v*B+S*v*q,l-M*v*B+w*v*q]});return{trim:v,points:[N,..._,O]}});for(let c=0;c<(o?r.length:r.length-1);c++){const l=(c+1)%r.length,u=s[c].trim+s[l].trim;if(u&&u>=Math.hypot(r[c][0]-r[l][0],r[c][1]-r[l][1])-1e-7)throw new Error("Reduce the rounding size to fit between adjoining corners.")}const i=s.flatMap(c=>c.points);if(o&&Ct(i))throw new Error("The rounded contour crosses or touches itself.");const[a,f]=t.center,d=([c,l])=>[c+a,l+f];for(const{points:c,finish:l}of s)c.length>2&&n?.push({points:c.map(d),finish:l});return i.map(d)}function Lt(t,e,n,r){return Math.min(t-r[n^1],e-r[3-n])}function Qe(t,e,n,r){const[o,s]=ee[n];if(!r)return[[o*t,s*e]];const i=r.size;if(!r.edge&&i>=Math.min(t,e))throw new Error("The edge finish must be smaller than half the shorter side.");const a=r.style==="fillet"?12:1;return Array.from({length:a+1},(f,d)=>{const c=(n+2+d/a)*Math.PI/2;return[o*(t-i)+Math.cos(c)*i,s*(e-i)+Math.sin(c)*i]})}function Me(t,e=[],n){const[r,o]=t.center;if(t.shape==="polyline")return t.roundings?.length?Pe(t,[],n):Ze(t);if(t.shape==="circle"){const d=Array.from({length:80},(c,l)=>{const u=l*Math.PI/40;return[r+t.diameter*.5*Math.cos(u),o+t.diameter*.5*Math.sin(u)]});return n?.push({points:[...d,d[0]]}),d}if(t.roundings?.length)return Pe(t,e,n);const s=t.width/2,i=t.height/2,a=ee.map((d,c)=>e.find(({edge:l})=>!l||l.corner===c)),f=a.map(d=>d?.size??0);return a.flatMap((d,c)=>{if(d?.edge&&d.size>=Lt(t.width,t.height,c,f))throw new Error("Reduce the finish size to fit between adjoining corners.");const l=Qe(s,i,c,d).map(([u,h])=>[r+u,o+h]);return l.length>2&&n?.push({points:l,finish:d}),l})}function Qt(t,e,n){const r=Me(t,e,n);return t.shape==="polyline"&&Ke(r)<0?r.reverse():r}const k=(t,e)=>[t[0]-e[0],t[1]-e[1],t[2]-e[2]],K=([t,e,n],r)=>[t*r,e*r,n*r],J=t=>Math.hypot(...t);function et({from:t,to:e}){const n=t.join(","),r=e.join(",");return n<r?`${n}|${r}`:`${r}|${n}`}const Ie=new WeakMap;function Pt(t,e,n,r,o,s){let i=1/0,a=0;for(const{from:f,to:d}of t){const c=k(f,e),l=k(d,e),u=C(c,n),h=C(l,n),p=Math.max(0,Math.min(u,h)),y=Math.min(o,Math.max(u,h));if(p>y+s)continue;const x=C(c,r),M=C(l,r),S=h-u;if(Math.abs(S)<=s&&(u<=s||u>=o-s))continue;const w=v=>x+(M-x)*(v-u)/S,m=Math.abs(S)<=s?[x,M]:[w(p),w(y)];Math.max(...m)<=s||(a=Math.max(a,...m),Math.min(...m)>s&&(i=Math.min(i,...m)))}return Number.isFinite(i)?i:a}function It(t){const e=Ie.get(t);if(e)return e;const{positions:n,triangles:r}=t,o=new Map,s=[],i=c=>[n[c*3],n[c*3+1],n[c*3+2]];for(let c=0;c<r.length;c+=3){const l=[i(r[c]),i(r[c+1]),i(r[c+2])],[u,h,p]=l,y=Z(k(h,u),k(p,u)),x=J(y);if(!x)continue;const M=K(y,1/x),S=c/3;s[S]=[];for(let w=0;w<3;w++){const m={from:l[w],to:l[(w+1)%3]},v=et(m),N={normal:M,opposite:l[(w+2)%3],triangle:S},O=o.get(v)??{...m,incidents:[]};O.incidents.push(N),o.set(v,O),s[S].push(O)}}const a=new Map;function f(c,l,u){const h=a.get(c.triangle);if(h)return h;const p=new Set([c.triangle]),y=new Set,x=K(c.normal.map(Math.abs),2e-7);for(const S of p)for(const w of s[S]){const m=w.incidents.find(v=>v.triangle!==S);m&&C(m.normal,c.normal)>=1-1e-8&&Math.abs(C(k(m.opposite,l),c.normal))<=Math.max(u,C(m.opposite.map(Math.abs),x))?p.add(m.triangle):y.add(w)}const M=[...y];for(const S of p)a.set(S,M);return M}const d=new Map;for(const[c,{from:l,to:u,incidents:h}]of o){if(h.length!==2)continue;const[p,y]=h,x=k(u,l),M=J(x);if(M<D-1e-10)continue;const S=C(p.normal,y.normal);if(Math.abs(S)>=.9999)continue;const w=k(p.opposite,l),m=k(y.opposite,l),v=Math.max(1e-6,...l.map(B=>Math.abs(B)*2e-7),...u.map(B=>Math.abs(B)*2e-7)),N=C(w,y.normal),O=C(m,p.normal);if(Math.abs(N)<=v||Math.abs(O)<=v||Math.sign(N)!==Math.sign(O))continue;const g=K(x,1/M),_=[p.normal[0]+y.normal[0],p.normal[1]+y.normal[1],p.normal[2]+y.normal[2]],L=K(_,1/J(_)),P=Math.acos(S)/2;let I;d.set(c,{from:l,to:u,length:M,frame:{u:L,v:Z(g,L),n:g},halfAngle:P,concave:N>0,epsilon:v,get limits(){if(I)return I;const B=(Y,A)=>{const F=Z(g,Z(A,g));return Pt(f(Y,l,v),l,g,K(F,1/J(F)),M,v)},q=Math.max(0,Math.min(B(p,w),B(y,m))-8*v);return I={chamfer:Math.min(b,q),fillet:Math.min(b,q/Math.tan(P))},I}})}return Ie.set(t,d),d}function en(t,e){const n=It(t),r=n.get(et(e));if(r)return r;for(const o of n.values()){const s=(i,a)=>J(k(i,a))<=o.epsilon;if(s(e.from,o.from)&&s(e.to,o.to)||s(e.from,o.to)&&s(e.to,o.from))return o}}function tn(t,e){const n=Math.sin(t.halfAngle),r=Math.cos(t.halfAngle),o=Math.abs(e),s=e>0?Array.from({length:17},(h,p)=>{const y=t.halfAngle*(1-p/8);return[o*(Math.cos(y)-1/r),o*Math.sin(y)]}):[[-o*n,o*r],[-o*n,-o*r]],[i,a]=s[0],[f,d]=s[s.length-1],c=t.epsilon*4,l=[[2*c,0],[i+c*r,a+c*n],...s,[f+c*r,d-c*n]],u=([h,p])=>[-h,p];return{section:t.concave?l.reverse().map(u):l,curve:t.concave?s.map(u):s}}function nn(t,e){const n=e>0?e*(1-1/Math.cos(t.halfAngle)):e*Math.sin(t.halfAngle);return t.concave?-n:n}const De=new Ee,te=new V;class Dt extends dt{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],n=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],r=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(r),this.setAttribute("position",new Ue(e,3)),this.setAttribute("uv",new Ue(n,2))}applyMatrix4(e){const n=this.attributes.instanceStart,r=this.attributes.instanceEnd;return n!==void 0&&(n.applyMatrix4(e),r.applyMatrix4(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let n;e instanceof Float32Array?n=e:Array.isArray(e)&&(n=new Float32Array(e));const r=new we(n,6,1);return this.setAttribute("instanceStart",new X(r,3,0)),this.setAttribute("instanceEnd",new X(r,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let n;e instanceof Float32Array?n=e:Array.isArray(e)&&(n=new Float32Array(e));const r=new we(n,6,1);return this.setAttribute("instanceColorStart",new X(r,3,0)),this.setAttribute("instanceColorEnd",new X(r,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new ut(e.geometry)),this}fromLineSegments(e){const n=e.geometry;return this.setPositions(n.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ee);const e=this.attributes.instanceStart,n=this.attributes.instanceEnd;e!==void 0&&n!==void 0&&(this.boundingBox.setFromBufferAttribute(e),De.setFromBufferAttribute(n),this.boundingBox.union(De))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ke),this.boundingBox===null&&this.computeBoundingBox();const e=this.attributes.instanceStart,n=this.attributes.instanceEnd;if(e!==void 0&&n!==void 0){const r=this.boundingSphere.center;this.boundingBox.getCenter(r);let o=0;for(let s=0,i=e.count;s<i;s++)te.fromBufferAttribute(e,s),o=Math.max(o,r.distanceToSquared(te)),te.fromBufferAttribute(n,s),o=Math.max(o,r.distanceToSquared(te));this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}se.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new de(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};oe.line={uniforms:Ve.merge([se.common,se.fog,se.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		void trimSegment( const in vec4 start, inout vec4 end ) {

			// trim end segment so it terminates between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
			float nearEstimate = - 0.5 * b / a;

			float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

			end.xyz = mix( start.xyz, end.xyz, alpha );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
				vUv = uv;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					trimSegment( start, end );

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					trimSegment( end, start );

				}

			}

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = normalize( mix( start.xyz, end.xyz, 0.5 ) );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
				clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			float alpha = opacity;
			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			#ifdef WORLD_UNITS

				// Find the closest points on the view ray and the line segment
				vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
				vec3 lineDir = worldEnd - worldStart;
				vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

				vec3 p1 = worldStart + lineDir * params.x;
				vec3 p2 = rayEnd * params.y;
				vec3 delta = p1 - p2;
				float len = length( delta );
				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};class Ot extends ht{constructor(e){super({type:"LineMaterial",uniforms:Ve.clone(oe.line.uniforms),vertexShader:oe.line.vertexShader,fragmentShader:oe.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const me=new Q,Oe=new V,Fe=new V,z=new Q,U=new Q,R=new Q,ge=new V,ye=new mt,T=new pt,je=new V,ne=new Ee,re=new ke,W=new Q;let $,H;function Ne(t,e,n){return W.set(0,0,-e,1).applyMatrix4(t.projectionMatrix),W.multiplyScalar(1/W.w),W.x=H/n.width,W.y=H/n.height,W.applyMatrix4(t.projectionMatrixInverse),W.multiplyScalar(1/W.w),Math.abs(Math.max(W.x,W.y))}function Ft(t,e){const n=t.matrixWorld,r=t.geometry,o=r.attributes.instanceStart,s=r.attributes.instanceEnd,i=Math.min(r.instanceCount,o.count);for(let a=0,f=i;a<f;a++){T.start.fromBufferAttribute(o,a),T.end.fromBufferAttribute(s,a),T.applyMatrix4(n);const d=new V,c=new V;$.distanceSqToSegment(T.start,T.end,c,d),c.distanceTo(d)<H*.5&&e.push({point:c,pointOnLine:d,distance:$.origin.distanceTo(c),object:t,face:null,faceIndex:a,uv:null,uv1:null})}}function jt(t,e,n){const r=e.projectionMatrix,s=t.material.resolution,i=t.matrixWorld,a=t.geometry,f=a.attributes.instanceStart,d=a.attributes.instanceEnd,c=Math.min(a.instanceCount,f.count),l=-e.near;$.at(1,R),R.w=1,R.applyMatrix4(e.matrixWorldInverse),R.applyMatrix4(r),R.multiplyScalar(1/R.w),R.x*=s.x/2,R.y*=s.y/2,R.z=0,ge.copy(R),ye.multiplyMatrices(e.matrixWorldInverse,i);for(let u=0,h=c;u<h;u++){if(z.fromBufferAttribute(f,u),U.fromBufferAttribute(d,u),z.w=1,U.w=1,z.applyMatrix4(ye),U.applyMatrix4(ye),z.z>l&&U.z>l)continue;if(z.z>l){const w=z.z-U.z,m=(z.z-l)/w;z.lerp(U,m)}else if(U.z>l){const w=U.z-z.z,m=(U.z-l)/w;U.lerp(z,m)}z.applyMatrix4(r),U.applyMatrix4(r),z.multiplyScalar(1/z.w),U.multiplyScalar(1/U.w),z.x*=s.x/2,z.y*=s.y/2,U.x*=s.x/2,U.y*=s.y/2,T.start.copy(z),T.start.z=0,T.end.copy(U),T.end.z=0;const y=T.closestPointToPointParameter(ge,!0);T.at(y,je);const x=fe.lerp(z.z,U.z,y),M=x>=-1&&x<=1,S=ge.distanceTo(je)<H*.5;if(M&&S){T.start.fromBufferAttribute(f,u),T.end.fromBufferAttribute(d,u),T.start.applyMatrix4(i),T.end.applyMatrix4(i);const w=new V,m=new V;$.distanceSqToSegment(T.start,T.end,m,w),n.push({point:m,pointOnLine:w,distance:$.origin.distanceTo(m),object:t,face:null,faceIndex:u,uv:null,uv1:null})}}}class rn extends $e{constructor(e=new Dt,n=new Ot({color:Math.random()*16777215})){super(e,n),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const e=this.geometry,n=e.attributes.instanceStart,r=e.attributes.instanceEnd,o=new Float32Array(2*n.count);for(let i=0,a=0,f=n.count;i<f;i++,a+=2)Oe.fromBufferAttribute(n,i),Fe.fromBufferAttribute(r,i),o[a]=a===0?0:o[a-1],o[a+1]=o[a]+Oe.distanceTo(Fe);const s=new we(o,2,1);return e.setAttribute("instanceDistanceStart",new X(s,1,0)),e.setAttribute("instanceDistanceEnd",new X(s,1,1)),this}raycast(e,n){const r=this.material.worldUnits,o=e.camera;o===null&&!r&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');const s=e.params.Line2!==void 0&&e.params.Line2.threshold||0;$=e.ray;const i=this.matrixWorld,a=this.geometry,f=this.material;H=f.linewidth+s,a.boundingSphere===null&&a.computeBoundingSphere(),re.copy(a.boundingSphere).applyMatrix4(i);let d;if(r)d=H*.5;else{const l=Math.max(o.near,re.distanceToPoint($.origin));d=Ne(o,l,f.resolution)}if(re.radius+=d,$.intersectsSphere(re)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),ne.copy(a.boundingBox).applyMatrix4(i);let c;if(r)c=H*.5;else{const l=Math.max(o.near,ne.distanceToPoint($.origin));c=Ne(o,l,f.resolution)}ne.expandByScalar(c),$.intersectsBox(ne)!==!1&&(r?Ft(this,n):jt(this,o,n))}onBeforeRender(e){const n=this.material.uniforms;n&&n.resolution&&(e.getViewport(me),this.material.uniforms.resolution.value.set(me.z,me.w))}}function Re(t,e,n,r){const o=t.clone().project(e);return new de((o.x+1)*n/2,(1-o.y)*r/2)}function on(t,e,n,r,o,s=!1){if(r<=0||o<=0)return null;const i=Re(t,n,r,o);if(!s&&(i.x<0||i.y<0||i.x>r||i.y>o))return null;const a=o*n.zoom/(n.top-n.bottom),f=Re(t.clone().addScaledVector(e,1/a),n,r,o).sub(i),d=f.length(),c=d<.1?new de(0,-1):f.divideScalar(d),l=h=>new de(fe.clamp(i.x+c.x*h,24,r-24),fe.clamp(i.y+c.y*h,24,o-24));let u=l(34);return i.distanceToSquared(u)<30**2&&(u=l(-34)),{x:i.x,y:i.y,handleX:u.x,handleY:u.y,dx:c.x,dy:c.y,pixelsPerMillimeter:a*Math.max(.35,d),fieldOnLeft:u.x>r-220,fieldAbove:u.y>o-100}}const We=(t,e,n)=>(e[0]-t[0])*(n[1]-t[1])-(e[1]-t[1])*(n[0]-t[0]);function sn({positions:t,triangles:e},n){const{anchor:r}=n,{u:o,v:s,n:i}=Mt(n),a=C(r,i),f="normal"in n,d=f?Math.max(...r.map(Math.abs)):Math.abs(a),c=Math.max(1e-6,d*(f?4e-7:2e-7)),l=[C(r,o),C(r,s)],u=Et(n),h=[],p=new Map,y=new Map;let x=-1;const M=(g,_)=>t[g*3]*_[0]+t[g*3+1]*_[1]+t[g*3+2]*_[2],S=g=>{let _=y.get(g);return _===void 0&&(_=`${t[g*3]},${t[g*3+1]},${t[g*3+2]}`,y.set(g,_)),_},w=i.map(g=>Math.abs(g)*2e-7);for(let g=0;g<e.length;g+=3){const _=[e[g],e[g+1],e[g+2]],L=_.map(A=>M(A,i));if(L.some((A,F)=>{const j=_[F]*3,tt=Math.abs(t[j])*w[0]+Math.abs(t[j+1])*w[1]+Math.abs(t[j+2])*w[2];return Math.abs(A-a)>Math.max(c,tt)}))continue;const P=_.map(A=>[M(A,o),M(A,s)]),I=We(...P);if(I*u<=0)continue;I<0&&P.reverse();const B=_.map(S),q=B.map((A,F)=>{const j=B[(F+1)%3];return A<j?`${A}:${j}`:`${j}:${A}`}),Y=h.length;h.push({points:P,edges:q,offset:L[0],triangle:g/3});for(const A of q){const F=p.get(A);F?F.push(Y):p.set(A,[Y])}x===-1&&P.every((A,F)=>{const j=P[(F+1)%3];return We(A,j,l)>=-c*Math.hypot(j[0]-A[0],j[1]-A[1])})&&(x=Y)}if(x===-1)return null;const m=new Set([x]);let v=h[x].triangle;const N=[],O=[];for(const g of m){const{points:_,edges:L,triangle:P}=h[g];v=Math.min(v,P),N.push(_),O.push(P);for(const I of L)for(const B of p.get(I))m.add(B)}return{paths:N,triangleIndices:O,offset:h[x].offset,epsilon:c,component:v}}function an(t){const e=new Map;for(const o of t)for(const[s,i]of o.entries()){const a=o[(s+1)%o.length];e.delete(`${a}:${i}`)||e.set(`${i}:${a}`,[i,a])}const n=new Map;for(const[o,s]of e.values()){const i=n.get(String(o));i?i.push(s):n.set(String(o),[s])}const r=[];for(const[o]of e.values()){if(!n.get(String(o))?.length)continue;const s=[o];let i=n.get(String(o))?.pop();for(;i&&String(i)!==String(o);)s.push(i),i=n.get(String(i))?.pop();i&&s.length>=3&&r.push(s)}return r}const cn="motor-mount";function ln(t="mm",e=134){const n=a=>gt(a,t),r=(a,f,d)=>({shape:"rectangle",center:[0,n(d)],centerU:!0,width:n(a),height:n(f)}),o=(a,f,d)=>({shape:"circle",center:[n(f),n(d)],diameter:n(a),centerU:f===0||void 0});function s(a,f,d,c){return[o(a,-f,d),{...o(a*.72,f+6,d+5),equalTo:0,mirrorTo:0},{...o(a*1.25,-f,c),equalTo:0},{...o(a*.8,f-6,c-5),equalTo:0,mirrorTo:2}]}const i=(a,f,d,c)=>({type:"extrude",mode:a,plane:f,profiles:c,depth:n(d)});return[i("add",{axis:"XZ",offset:0},12,[r(e,72,4)]),i("add",{axis:"XY",offset:n(-10)},14,[r(78,64,39)]),i("add",{cap:1},10,[o(48,0,44)]),i("cut",{cap:2},25,[o(30,0,44)]),i("cut",{cap:2},3.5,[o(38,0,44)]),i("cut",{cap:1},15,s(7,28,28,60)),i("cut",{cap:0},13,s(9,48,-19,26)),{type:"finish",target:0,style:"chamfer",size:n(7)},{type:"finish",target:1,style:"fillet",size:n(9)}]}export{Re as A,_t as B,ee as C,bt as D,Ze as E,b as F,D as G,At as H,Bt as I,Te as J,zt as K,rn as L,ae as M,Se as N,cn as O,St as P,Ht as Q,ln as R,xt as S,Ge as T,wt as U,tn as V,Qt as W,Kt as X,He as Y,Tt as a,Le as b,yt as c,le as d,be as e,en as f,Lt as g,Gt as h,he as i,Dt as j,Ot as k,sn as l,et as m,Mt as n,an as o,Jt as p,Me as q,Je as r,Zt as s,C as t,Yt as u,on as v,Xt as w,It as x,nn as y,ue as z};
