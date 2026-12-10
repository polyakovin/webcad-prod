const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/build-53eo1CjJ.js","assets/STLExporter-C8AUzfIt.js","assets/three.module-BWTO2jQY.js","assets/BufferGeometryUtils-CkMssgle.js","assets/preload-helper-BXl3LOEh.js","assets/mesh-DfRbQtq8.js","assets/workspace-stl-Vu0pket7.js","assets/site-header-DdHzZ2pg.js","assets/site-header-C3iddXYy.css","assets/kernel-Zt18h6bu.js"])))=>i.map(i=>d[i]);
import{S as ot}from"./STLExporter-C8AUzfIt.js";import{a as it}from"./BufferGeometryUtils-CkMssgle.js";import{_ as Te}from"./preload-helper-BXl3LOEh.js";import{g as st}from"./mesh-DfRbQtq8.js";import{w as at}from"./workspace-stl-Vu0pket7.js";import{G as ct,r as _e,an as lt,b as fe,aB as dt,aw as ft,az as ut,b4 as ht,y as Ce,b5 as ve,ao as Z,b6 as pt,aq as Ae,ar as Ge,V as k,b7 as mt,b8 as ie,b9 as He,O as ue,ba as se,a7 as ee,aX as gt,M as yt}from"./three.module-BWTO2jQY.js";import{L as Xe,e as xe}from"./site-header-DdHzZ2pg.js";const ae=new WeakMap;function wt(t){return ae.get(t)}async function Gt(t){const e=ae.get(t);if(e)return e;const[{buildPart:n},{loadKernel:r}]=await Promise.all([Te(()=>import("./build-53eo1CjJ.js"),__vite__mapDeps([0,1,2,3,4,5,6,7,8])),Te(()=>import("./kernel-Zt18h6bu.js"),__vite__mapDeps([9,4]))]).catch(s=>{throw new Error("WebCAD couldn’t build this part. Reload the page and try again.",{cause:s})}),o=await r(),i=ae.get(t)??n(o,t);return ae.set(t,i),i}function vt(t,e=!1){const n=st(t.mesh),r=it(n,Math.PI/5);return n.dispose(),e&&r.translate(-t.center[0],-t.center[1],-t.center[2]),r}function xt(t){if(t.features){const o=wt(t.features);if(!o)throw new Error("Wait for the modeled body to finish rebuilding.");return vt(o,!0)}const[e,n,r]=t.size;return t.kind==="cylinder"?new dt(e/2,e/2,n,64):t.kind==="sphere"?new ft(e/2,64,32):new ut(e,n,r)}function bt(t){const e=xt(t),n=new lt({color:t.color,metalness:.22,roughness:.42}),r=new _e(e,n);return r.position.fromArray(t.position),r.rotation.y=fe.degToRad(t.rotation),r.visible=t.visible,r.name=t.name,r.userData.bodyId=t.id,r.updateMatrixWorld(!0),r}function Ht(t){const e=t.bodies.filter(r=>r.visible);if(e.length===0)throw new Error("No visible bodies to export. Show or create a body.");const n=new ct;try{for(const o of e)n.add(bt(o));return n.updateMatrixWorld(!0),new ot().parse(n,{binary:!1}).replace(/^(solid|endsolid) exported$/gm,`$1 ${at}`)}finally{for(const r of n.children)r instanceof _e&&(r.geometry.dispose(),r.material.dispose())}}const be=["XZ","XY","YZ"],St={XZ:[0,2,1],XY:[0,1,2],YZ:[1,2,0]},te=[[-1,-1],[1,-1],[1,1],[-1,1]];function C(t,e){return t[0]*e[0]+t[1]*e[1]+t[2]*e[2]}function Y([t,e,n],[r,o,i]){return[e*i-n*o,n*r-t*i,t*o-e*r]}function Se([t,e,n]){const r=Math.hypot(t,e,n);return[t/r,e/r,n/r]}function Ze(t){return{u:de(t,[1,0],0),v:de(t,[0,1],0),n:de(t,[0,0],1)}}function Ye(t){const e=Se(t),n=Se(Y(Math.hypot(e[0],e[2])>1e-7?[0,1,0]:[0,0,-1],e));return{u:n,v:Y(e,n),n:e}}function Mt(t){return"plane"in t?Ze(t.plane):Ye(t.normal)}function he(t){return"plane"in t?de(t.plane,[0,0],t.sign):Se(t.normal)}function Et(t){return"plane"in t?t.sign*(t.plane==="XZ"?-1:1):1}function Xt(t,e){const[n,r,o]=t.anchor,[i,s,a]=he(t);return{...t,anchor:[n+i*e,r+s*e,o+a*e]}}function _t(t,e){return C(he(t),he(e))>=1-1e-8}function Zt(t,e){return _t(t,e)&&t.anchor.every((n,r)=>n===e.anchor[r])}function Yt({u:t,v:e,n},[r,o],i){return[t[0]*r+e[0]*o+n[0]*i,t[1]*r+e[1]*o+n[1]*i,t[2]*r+e[2]*o+n[2]*i]}function Kt(t){return t.axis?Ze(t.axis):Ye(t.normal)}const D=.01,x=1e4,ce=24,Be=12,Me=256;function pe(t){return t.shape!=="polyline"||t.closed}function At(t,e){return Number.isInteger(e)?t.shape==="rectangle"?e>=0&&e<te.length:t.closed?e>=0&&e<t.points.length:e>0&&e<t.points.length-1:!1}function ze(t){return t.shape==="polyline"?t.points:te.map(([e,n])=>[e*t.width/2,n*t.height/2])}function Ke(t){const[e,n]=t.center;return ze(t).map(([r,o])=>[e+r,n+o])}function Ue([t,e],[n,r],[o,i]){return(n-t)*(i-e)-(r-e)*(o-t)}function Je(t,e,n,r){if([0,1].some(i=>Math.max(t[i],e[i])<Math.min(n[i],r[i])||Math.max(n[i],r[i])<Math.min(t[i],e[i])))return!1;const o=(i,s,a)=>{const u=Ue(i,s,a);return Math.abs(u)<1e-10?0:Math.sign(u)};return o(t,e,n)*o(t,e,r)<=0&&o(n,r,t)*o(n,r,e)<=0}function Qe(t){return t.reduce((e,n,r)=>e+Ue(t[0],n,t[(r+1)%t.length]),0)}function zt(t,e){const n=e?3:2;if(t.length<n||t.length>Me)return`Use ${n} to ${Me} vertices.`;if(t.some(o=>o.some(i=>!Number.isFinite(i))))return"Enter finite vertex coordinates.";const r=e?t.length:t.length-1;for(let o=0;o<r;o++){const i=t[o],s=t[(o+1)%t.length];if(Math.hypot(s[0]-i[0],s[1]-i[1])<D-1e-10)return"Separate coincident or nearly coincident vertices.";if(!e)continue;const a=t[(o+2)%t.length];if(Math.abs(Ue(i,s,a))<1e-10&&(s[0]-i[0])*(a[0]-s[0])+(s[1]-i[1])*(a[1]-s[1])<0)return"The contour doubles back over a segment.";for(let u=o+2;u<r;u++)if(!(o===0&&u===r-1)&&Je(i,s,t[u],t[(u+1)%t.length]))return"The contour crosses or touches itself."}if(e&&Math.abs(Qe(t))<1e-10)return"The contour must enclose an area."}function G(t){if(!t||typeof t!="object"||Array.isArray(t))throw new Error("Invalid feature data.");return t}function E(t,e,n){if(typeof t!="number"||!Number.isFinite(t)||t<e||t>n)throw new Xe(r=>`Enter a feature value from ${xe(e,r)} to ${xe(n,r)} ${r}.`);return t}function me(t,e){if(typeof t!="number"||!Number.isInteger(t)||t<0||t>=e)throw new Error("A feature or constraint must refer to an earlier item.");return t}function le(t){if(t!==void 0&&typeof t!="boolean")throw new Error("Invalid sketch constraint.");return t===!0||void 0}function Le(t,e){if(t===void 0)return e;if(!Array.isArray(t)||t.length>ze(e).length)throw new Error("Invalid corner rounding data.");const n=new Set,r=t.map(o=>{const{vertex:i,size:s}=G(o);if(typeof i!="number"||!At(e,i)||n.has(i))throw new Error("Each rounding needs a different corner with two adjoining segments.");return n.add(i),{vertex:i,size:E(s,D,x)}});return r.length?{...e,roundings:r}:e}function Pe(t){const e=G(t);if(!Array.isArray(e.anchor)||e.anchor.length!==3)throw new Error("Choose a planar face.");const n=x*(ce+1),r=[E(e.anchor[0],-n,n),E(e.anchor[1],-n,n),E(e.anchor[2],-n,n)];if("normal"in e){const i=e.normal;if(!Array.isArray(i)||i.length!==3||!i.every(a=>typeof a=="number"&&Number.isFinite(a))||Math.abs(Math.hypot(...i)-1)>1e-6||"plane"in e||"sign"in e)throw new Error("Invalid face normal.");const s=[i[0],i[1],i[2]];return{anchor:r,normal:s}}const o=be.find(i=>i===e.plane);if(!o||e.sign!==1&&e.sign!==-1)throw new Error("Choose a planar face.");return{plane:o,sign:e.sign,anchor:r}}function Ut(t,e){const n=G(t);if(!Array.isArray(n.center)||n.center.length!==2)throw new Error("Invalid sketch center.");const r={center:[E(n.center[0],-x,x),E(n.center[1],-x,x)],centerU:le(n.centerU),centerV:le(n.centerV),mirrorTo:n.mirrorTo===void 0?void 0:me(n.mirrorTo,e.length)};if(r.mirrorTo!==void 0&&(r.centerU||r.centerV))throw new Error("A mirrored center already has a position constraint.");if(n.shape==="rectangle")return Le(n.roundings,{...r,shape:n.shape,width:E(n.width,D,x),height:E(n.height,D,x),square:le(n.square)});if(n.shape==="circle"){if(n.roundings!==void 0)throw new Error("A circle has no corners to round.");const o=n.equalTo===void 0?void 0:me(n.equalTo,e.length);if(o!==void 0&&e[o].shape!=="circle")throw new Error("Equal diameter requires an earlier circle.");return{...r,shape:n.shape,diameter:E(n.diameter,D,x),equalTo:o}}if(n.shape==="polyline"){if(typeof n.closed!="boolean"||!Array.isArray(n.points)||n.points.length>Me)throw new Error("Invalid polyline.");const o=n.points.map(s=>{if(!Array.isArray(s)||s.length!==2)throw new Error("Invalid polyline vertex.");return[E(s[0],-2*x,2*x),E(s[1],-2*x,2*x)]}),i=zt(o,n.closed);if(i)throw new Error(i);return Le(n.roundings,{...r,shape:n.shape,points:o,closed:n.closed})}throw new Error("Unknown sketch shape.")}function Tt(t){if(t?.type!=="extrude"||t.mode!=="add")return!1;const e=t.profiles.filter(pe);return e.length===1&&e[0].shape==="rectangle"}function Jt(t){if(!Array.isArray(t)||!t.length||t.length>ce)throw new Error(`A body must have 1 to ${ce} features.`);const e=[];for(const n of t){const r=G(n);if(r.type==="extrude"){if(r.mode!=="add"&&(r.mode!=="cut"||!e.length))throw new Error("Start with an additive extrusion.");const o=G(r.plane);let i;if("cap"in o){const a=me(o.cap,e.length),u=e[a];if(u.type!=="extrude"||u.mode!=="add")throw new Error("Choose an additive extrusion face.");i={cap:a}}else if("face"in o){if(!e.length)throw new Error("Create a body before sketching on a face.");const a=le(o.join);i={face:Pe(o.face),...a&&{join:a}}}else{if(!be.some(a=>a===o.axis))throw new Error("Choose a sketch plane.");i={axis:o.axis,offset:E(o.offset,-x,x)}}if(!Array.isArray(r.profiles)||!r.profiles.length||r.profiles.length>Be)throw new Error(`Draw 1 to ${Be} profiles before extruding.`);const s=[];for(const a of r.profiles)s.push(Ut(a,s));if(!s.some(pe))throw new Error("Close at least one profile before extruding.");for(const a of Ie(s)){if(a.shape==="polyline")for(const[u,d]of Ke(a))E(u,-x,x),E(d,-x,x);a.shape!=="circle"&&a.roundings?.length&&Ee(a)}e.push({type:"extrude",mode:r.mode,plane:i,profiles:s,depth:E(r.depth,D,x)})}else if(r.type==="face-extrude"){if(!e.length)throw new Error("Create a body before extruding its face.");const o=E(r.depth,-x,x);if(Math.abs(o)<D)throw new Xe(i=>`Enter a depth of at least ${xe(D,i)} ${i}.`);e.push({type:"face-extrude",face:Pe(r.face),depth:o})}else if(r.type==="mesh-edge-finish"){if(!e.length)throw new Error("Create a body before finishing an edge.");if(r.style!=="chamfer"&&r.style!=="fillet")throw new Error("Choose a chamfer or fillet.");const o=G(r.edge),i=u=>{if(!Array.isArray(u)||u.length!==3)throw new Error("Choose a straight edge.");const d=x*(ce+1);return[E(u[0],-d,d),E(u[1],-d,d),E(u[2],-d,d)]},s=i(o.from),a=i(o.to);if(Math.hypot(s[0]-a[0],s[1]-a[1],s[2]-a[2])<D-1e-10)throw new Error("Choose a straight edge.");e.push({type:"mesh-edge-finish",edge:{from:s,to:a},style:r.style,size:E(r.size,D,x)})}else if(r.type==="finish"){const o=me(r.target,e.length),i=e[o];if(!Tt(i))throw new Error("Choose a rectangular extrusion.");if(r.style!=="chamfer"&&r.style!=="fillet")throw new Error("Choose a chamfer or fillet.");const s=et(e,i.plane).axis;let a;if(r.edge!==void 0){if(!s)throw new Error("Choose a valid rectangular edge.");const c=G(r.edge),l=be.find(f=>f===c.plane);if(!l||typeof c.corner!="number"||!Number.isInteger(c.corner)||!te[c.corner])throw new Error("Choose a valid rectangular edge.");a={plane:l,corner:c.corner}}if(e.some(c=>c.type==="finish"&&c.target===o&&(c.edge?.plane??s)===(a?.plane??s)&&(!a||!c.edge||c.edge.corner===a.corner)))throw new Error("An edge can have only one finish.");const u={type:"finish",target:o,style:r.style,size:E(r.size,D,x),...a&&{edge:a}},d=Ie(i.profiles).find(pe);if(d?.shape==="rectangle"&&d.roundings?.length&&(!a||a.plane===s)){const c=e.filter(l=>l.type==="finish"&&l.target===o&&(!l.edge||l.edge.plane===s));Ee(d,[...c,u])}e.push(u)}else throw new Error("Unknown modeling feature.")}return e}function et(t,e){if("axis"in e)return e;if("face"in e){if("normal"in e.face)return{normal:e.face.normal,offset:C(e.face.anchor,he(e.face))};const{plane:o,anchor:i,sign:s}=e.face;return{axis:o,offset:i[St[o][2]],...s<0&&{sign:-1}}}const n=t[e.cap];if(n?.type!=="extrude"||n.mode!=="add")throw new Error("Choose an additive extrusion face.");const r=et(t,n.plane);return{...r,offset:r.offset+n.depth*(r.sign??1)}}function Ie(t){const e=[];for(const n of t){const r=n.mirrorTo===void 0?void 0:e[n.mirrorTo],[o,i]=n.center,s=r?[-r.center[0],r.center[1]]:[n.centerU?0:o,n.centerV?0:i];if(n.shape==="rectangle")e.push({...n,center:s,height:n.square?n.width:n.height});else if(n.shape==="circle"){const a=n.equalTo===void 0?void 0:e[n.equalTo];e.push({...n,center:s,diameter:a?.shape==="circle"?a.diameter:n.diameter})}else e.push({...n,center:s})}return e}function de(t,[e,n],r){return t==="XZ"?[e,r,n]:t==="YZ"?[r,e,n]:[e,n,r]}function Ct(t){const e=t.map((n,r)=>{const o=t[(r+1)%t.length];return{start:n,end:o,i:r,left:Math.min(n[0],o[0]),right:Math.max(n[0],o[0])}}).sort((n,r)=>n.left-r.left);for(const[n,r]of e.entries())for(let o=n+1;o<e.length&&e[o].left<=r.right;o++){const i=e[o],s=Math.abs(r.i-i.i);if(s!==1&&s!==t.length-1&&Je(r.start,r.end,i.start,i.end))return!0}return!1}function Bt(t,e){const[n,r]=t[e],[o,i]=t[(e+t.length-1)%t.length],[s,a]=t[(e+1)%t.length],u=Math.hypot(n-o,r-i),d=Math.hypot(s-n,a-r),c=(n-o)/u,l=(r-i)/u,f=(s-n)/d,h=(a-r)/d,p=Math.atan2(c*h-l*f,c*f+l*h);if(!(!Number.isFinite(p)||Math.abs(p)<1e-7||Math.PI-Math.abs(p)<1e-7))return{ax:c,ay:l,bx:f,by:h,turn:p}}function De(t,e,n){const r=ze(t),o=pe(t),i=r.map(([c,l],f)=>{const h=t.roundings?.find(({vertex:L})=>L===f),p=e.find(({edge:L})=>!L||L.corner===f);if(p&&t.shape==="rectangle"){if(h)throw new Error("This corner already has a 3D edge finish.");return{trim:p.size,points:tt(t.width/2,t.height/2,f,p),finish:p}}if(!h)return{trim:0,points:[r[f]]};const y=Bt(r,f);if(!y)throw new Error("Choose a corner where two segments meet at an angle.");const{ax:b,ay:M,bx:S,by:w,turn:m}=y,v=h.size,N=[c-b*v,l-M*v],O=[c+S*v,l+w*v],g=Math.max(2,Math.ceil(Math.abs(m)/(Math.PI/24)-1e-10)),_=Array.from({length:g-1},(L,P)=>{const I=(P+1)/g,B=(1-I)**2,q=I**2;return[c-b*v*B+S*v*q,l-M*v*B+w*v*q]});return{trim:v,points:[N,..._,O]}});for(let c=0;c<(o?r.length:r.length-1);c++){const l=(c+1)%r.length,f=i[c].trim+i[l].trim;if(f&&f>=Math.hypot(r[c][0]-r[l][0],r[c][1]-r[l][1])-1e-7)throw new Error("Reduce the rounding size to fit between adjoining corners.")}const s=i.flatMap(c=>c.points);if(o&&Ct(s))throw new Error("The rounded contour crosses or touches itself.");const[a,u]=t.center,d=([c,l])=>[c+a,l+u];for(const{points:c,finish:l}of i)c.length>2&&n?.push({points:c.map(d),finish:l});return s.map(d)}function Lt(t,e,n,r){return Math.min(t-r[n^1],e-r[3-n])}function tt(t,e,n,r){const[o,i]=te[n];if(!r)return[[o*t,i*e]];const s=r.size;if(!r.edge&&s>=Math.min(t,e))throw new Error("The edge finish must be smaller than half the shorter side.");const a=r.style==="fillet"?12:1;return Array.from({length:a+1},(u,d)=>{const c=(n+2+d/a)*Math.PI/2;return[o*(t-s)+Math.cos(c)*s,i*(e-s)+Math.sin(c)*s]})}function Ee(t,e=[],n){const[r,o]=t.center;if(t.shape==="polyline")return t.roundings?.length?De(t,[],n):Ke(t);if(t.shape==="circle"){const d=Array.from({length:80},(c,l)=>{const f=l*Math.PI/40;return[r+t.diameter*.5*Math.cos(f),o+t.diameter*.5*Math.sin(f)]});return n?.push({points:[...d,d[0]]}),d}if(t.roundings?.length)return De(t,e,n);const i=t.width/2,s=t.height/2,a=te.map((d,c)=>e.find(({edge:l})=>!l||l.corner===c)),u=a.map(d=>d?.size??0);return a.flatMap((d,c)=>{if(d?.edge&&d.size>=Lt(t.width,t.height,c,u))throw new Error("Reduce the finish size to fit between adjoining corners.");const l=tt(i,s,c,d).map(([f,h])=>[r+f,o+h]);return l.length>2&&n?.push({points:l,finish:d}),l})}function Qt(t,e,n){const r=Ee(t,e,n);return t.shape==="polyline"&&Qe(r)<0?r.reverse():r}const V=(t,e)=>[t[0]-e[0],t[1]-e[1],t[2]-e[2]],J=([t,e,n],r)=>[t*r,e*r,n*r],Q=t=>Math.hypot(...t);function nt({from:t,to:e}){const n=t.join(","),r=e.join(",");return n<r?`${n}|${r}`:`${r}|${n}`}const Oe=new WeakMap;function Pt(t,e,n,r,o,i){let s=1/0,a=0;for(const{from:u,to:d}of t){const c=V(u,e),l=V(d,e),f=C(c,n),h=C(l,n),p=Math.max(0,Math.min(f,h)),y=Math.min(o,Math.max(f,h));if(p>y+i)continue;const b=C(c,r),M=C(l,r),S=h-f;if(Math.abs(S)<=i&&(f<=i||f>=o-i))continue;const w=v=>b+(M-b)*(v-f)/S,m=Math.abs(S)<=i?[b,M]:[w(p),w(y)];Math.max(...m)<=i||(a=Math.max(a,...m),Math.min(...m)>i&&(s=Math.min(s,...m)))}return Number.isFinite(s)?s:a}function It(t){const e=Oe.get(t);if(e)return e;const{positions:n,triangles:r}=t,o=new Map,i=[],s=c=>[n[c*3],n[c*3+1],n[c*3+2]];for(let c=0;c<r.length;c+=3){const l=[s(r[c]),s(r[c+1]),s(r[c+2])],[f,h,p]=l,y=Y(V(h,f),V(p,f)),b=Q(y);if(!b)continue;const M=J(y,1/b),S=c/3;i[S]=[];for(let w=0;w<3;w++){const m={from:l[w],to:l[(w+1)%3]},v=nt(m),N={normal:M,opposite:l[(w+2)%3],triangle:S},O=o.get(v)??{...m,incidents:[]};O.incidents.push(N),o.set(v,O),i[S].push(O)}}const a=new Map;function u(c,l,f){const h=a.get(c.triangle);if(h)return h;const p=new Set([c.triangle]),y=new Set,b=J(c.normal.map(Math.abs),2e-7);for(const S of p)for(const w of i[S]){const m=w.incidents.find(v=>v.triangle!==S);m&&C(m.normal,c.normal)>=1-1e-8&&Math.abs(C(V(m.opposite,l),c.normal))<=Math.max(f,C(m.opposite.map(Math.abs),b))?p.add(m.triangle):y.add(w)}const M=[...y];for(const S of p)a.set(S,M);return M}const d=new Map;for(const[c,{from:l,to:f,incidents:h}]of o){if(h.length!==2)continue;const[p,y]=h,b=V(f,l),M=Q(b);if(M<D-1e-10)continue;const S=C(p.normal,y.normal);if(Math.abs(S)>=.9999)continue;const w=V(p.opposite,l),m=V(y.opposite,l),v=Math.max(1e-6,...l.map(B=>Math.abs(B)*2e-7),...f.map(B=>Math.abs(B)*2e-7)),N=C(w,y.normal),O=C(m,p.normal);if(Math.abs(N)<=v||Math.abs(O)<=v||Math.sign(N)!==Math.sign(O))continue;const g=J(b,1/M),_=[p.normal[0]+y.normal[0],p.normal[1]+y.normal[1],p.normal[2]+y.normal[2]],L=J(_,1/Q(_)),P=Math.acos(S)/2;let I;d.set(c,{from:l,to:f,length:M,frame:{u:L,v:Y(g,L),n:g},halfAngle:P,concave:N>0,epsilon:v,get limits(){if(I)return I;const B=(K,A)=>{const F=Y(g,Y(A,g));return Pt(u(K,l,v),l,g,J(F,1/Q(F)),M,v)},q=Math.max(0,Math.min(B(p,w),B(y,m))-8*v);return I={chamfer:Math.min(x,q),fillet:Math.min(x,q/Math.tan(P))},I}})}return Oe.set(t,d),d}function en(t,e){const n=It(t),r=n.get(nt(e));if(r)return r;for(const o of n.values()){const i=(s,a)=>Q(V(s,a))<=o.epsilon;if(i(e.from,o.from)&&i(e.to,o.to)||i(e.from,o.to)&&i(e.to,o.from))return o}}function tn(t,e){const n=Math.sin(t.halfAngle),r=Math.cos(t.halfAngle),o=Math.abs(e),i=e>0?Array.from({length:17},(h,p)=>{const y=t.halfAngle*(1-p/8);return[o*(Math.cos(y)-1/r),o*Math.sin(y)]}):[[-o*n,o*r],[-o*n,-o*r]],[s,a]=i[0],[u,d]=i[i.length-1],c=t.epsilon*4,l=[[2*c,0],[s+c*r,a+c*n],...i,[u+c*r,d-c*n]],f=([h,p])=>[-h,p];return{section:t.concave?l.reverse().map(f):l,curve:t.concave?i.map(f):i}}function nn(t,e){const n=e>0?e*(1-1/Math.cos(t.halfAngle)):e*Math.sin(t.halfAngle);return t.concave?-n:n}const Fe=new Ae,ne=new k;class Dt extends ht{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],n=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],r=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(r),this.setAttribute("position",new Ce(e,3)),this.setAttribute("uv",new Ce(n,2))}applyMatrix4(e){const n=this.attributes.instanceStart,r=this.attributes.instanceEnd;return n!==void 0&&(n.applyMatrix4(e),r.applyMatrix4(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let n;e instanceof Float32Array?n=e:Array.isArray(e)&&(n=new Float32Array(e));const r=new ve(n,6,1);return this.setAttribute("instanceStart",new Z(r,3,0)),this.setAttribute("instanceEnd",new Z(r,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let n;e instanceof Float32Array?n=e:Array.isArray(e)&&(n=new Float32Array(e));const r=new ve(n,6,1);return this.setAttribute("instanceColorStart",new Z(r,3,0)),this.setAttribute("instanceColorEnd",new Z(r,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new pt(e.geometry)),this}fromLineSegments(e){const n=e.geometry;return this.setPositions(n.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ae);const e=this.attributes.instanceStart,n=this.attributes.instanceEnd;e!==void 0&&n!==void 0&&(this.boundingBox.setFromBufferAttribute(e),Fe.setFromBufferAttribute(n),this.boundingBox.union(Fe))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ge),this.boundingBox===null&&this.computeBoundingBox();const e=this.attributes.instanceStart,n=this.attributes.instanceEnd;if(e!==void 0&&n!==void 0){const r=this.boundingSphere.center;this.boundingBox.getCenter(r);let o=0;for(let i=0,s=e.count;i<s;i++)ne.fromBufferAttribute(e,i),o=Math.max(o,r.distanceToSquared(ne)),ne.fromBufferAttribute(n,i),o=Math.max(o,r.distanceToSquared(ne));this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}se.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new ue(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};ie.line={uniforms:He.merge([se.common,se.fog,se.line]),vertexShader:`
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
		`};class Ot extends mt{constructor(e){super({type:"LineMaterial",uniforms:He.clone(ie.line.uniforms),vertexShader:ie.line.vertexShader,fragmentShader:ie.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const ge=new ee,je=new k,Ne=new k,z=new ee,U=new ee,W=new ee,ye=new k,we=new yt,T=new gt,We=new k,re=new Ae,oe=new Ge,R=new ee;let $,X;function Re(t,e,n){return R.set(0,0,-e,1).applyMatrix4(t.projectionMatrix),R.multiplyScalar(1/R.w),R.x=X/n.width,R.y=X/n.height,R.applyMatrix4(t.projectionMatrixInverse),R.multiplyScalar(1/R.w),Math.abs(Math.max(R.x,R.y))}function Ft(t,e){const n=t.matrixWorld,r=t.geometry,o=r.attributes.instanceStart,i=r.attributes.instanceEnd,s=Math.min(r.instanceCount,o.count);for(let a=0,u=s;a<u;a++){T.start.fromBufferAttribute(o,a),T.end.fromBufferAttribute(i,a),T.applyMatrix4(n);const d=new k,c=new k;$.distanceSqToSegment(T.start,T.end,c,d),c.distanceTo(d)<X*.5&&e.push({point:c,pointOnLine:d,distance:$.origin.distanceTo(c),object:t,face:null,faceIndex:a,uv:null,uv1:null})}}function jt(t,e,n){const r=e.projectionMatrix,i=t.material.resolution,s=t.matrixWorld,a=t.geometry,u=a.attributes.instanceStart,d=a.attributes.instanceEnd,c=Math.min(a.instanceCount,u.count),l=-e.near;$.at(1,W),W.w=1,W.applyMatrix4(e.matrixWorldInverse),W.applyMatrix4(r),W.multiplyScalar(1/W.w),W.x*=i.x/2,W.y*=i.y/2,W.z=0,ye.copy(W),we.multiplyMatrices(e.matrixWorldInverse,s);for(let f=0,h=c;f<h;f++){if(z.fromBufferAttribute(u,f),U.fromBufferAttribute(d,f),z.w=1,U.w=1,z.applyMatrix4(we),U.applyMatrix4(we),z.z>l&&U.z>l)continue;if(z.z>l){const w=z.z-U.z,m=(z.z-l)/w;z.lerp(U,m)}else if(U.z>l){const w=U.z-z.z,m=(U.z-l)/w;U.lerp(z,m)}z.applyMatrix4(r),U.applyMatrix4(r),z.multiplyScalar(1/z.w),U.multiplyScalar(1/U.w),z.x*=i.x/2,z.y*=i.y/2,U.x*=i.x/2,U.y*=i.y/2,T.start.copy(z),T.start.z=0,T.end.copy(U),T.end.z=0;const y=T.closestPointToPointParameter(ye,!0);T.at(y,We);const b=fe.lerp(z.z,U.z,y),M=b>=-1&&b<=1,S=ye.distanceTo(We)<X*.5;if(M&&S){T.start.fromBufferAttribute(u,f),T.end.fromBufferAttribute(d,f),T.start.applyMatrix4(s),T.end.applyMatrix4(s);const w=new k,m=new k;$.distanceSqToSegment(T.start,T.end,m,w),n.push({point:m,pointOnLine:w,distance:$.origin.distanceTo(m),object:t,face:null,faceIndex:f,uv:null,uv1:null})}}}class rn extends _e{constructor(e=new Dt,n=new Ot({color:Math.random()*16777215})){super(e,n),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const e=this.geometry,n=e.attributes.instanceStart,r=e.attributes.instanceEnd,o=new Float32Array(2*n.count);for(let s=0,a=0,u=n.count;s<u;s++,a+=2)je.fromBufferAttribute(n,s),Ne.fromBufferAttribute(r,s),o[a]=a===0?0:o[a-1],o[a+1]=o[a]+je.distanceTo(Ne);const i=new ve(o,2,1);return e.setAttribute("instanceDistanceStart",new Z(i,1,0)),e.setAttribute("instanceDistanceEnd",new Z(i,1,1)),this}raycast(e,n){const r=this.material.worldUnits,o=e.camera;o===null&&!r&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');const i=e.params.Line2!==void 0&&e.params.Line2.threshold||0;$=e.ray;const s=this.matrixWorld,a=this.geometry,u=this.material;X=u.linewidth+i,a.boundingSphere===null&&a.computeBoundingSphere(),oe.copy(a.boundingSphere).applyMatrix4(s);let d;if(r)d=X*.5;else{const l=Math.max(o.near,oe.distanceToPoint($.origin));d=Re(o,l,u.resolution)}if(oe.radius+=d,$.intersectsSphere(oe)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),re.copy(a.boundingBox).applyMatrix4(s);let c;if(r)c=X*.5;else{const l=Math.max(o.near,re.distanceToPoint($.origin));c=Re(o,l,u.resolution)}re.expandByScalar(c),$.intersectsBox(re)!==!1&&(r?Ft(this,n):jt(this,o,n))}onBeforeRender(e){const n=this.material.uniforms;n&&n.resolution&&(e.getViewport(ge),this.material.uniforms.resolution.value.set(ge.z,ge.w))}}function $e(t,e,n,r){const o=t.clone().project(e);return new ue((o.x+1)*n/2,(1-o.y)*r/2)}function on(t,e,n,r,o,i=!1){if(r<=0||o<=0)return null;const s=$e(t,n,r,o);if(!i&&(s.x<0||s.y<0||s.x>r||s.y>o))return null;const a=o*n.zoom/(n.top-n.bottom),u=$e(t.clone().addScaledVector(e,1/a),n,r,o).sub(s),d=u.length(),c=d<.1?new ue(0,-1):u.divideScalar(d),l=h=>new ue(fe.clamp(s.x+c.x*h,24,r-24),fe.clamp(s.y+c.y*h,24,o-24));let f=l(34);return s.distanceToSquared(f)<30**2&&(f=l(-34)),{x:s.x,y:s.y,handleX:f.x,handleY:f.y,dx:c.x,dy:c.y,pixelsPerMillimeter:a*Math.max(.35,d),fieldOnLeft:f.x>r-220,fieldAbove:f.y>o-100}}const Ve=(t,e,n)=>(e[0]-t[0])*(n[1]-t[1])-(e[1]-t[1])*(n[0]-t[0]);function sn({positions:t,triangles:e},n){const{anchor:r}=n,{u:o,v:i,n:s}=Mt(n),a=C(r,s),u="normal"in n,d=u?Math.max(...r.map(Math.abs)):Math.abs(a),c=Math.max(1e-6,d*(u?4e-7:2e-7)),l=[C(r,o),C(r,i)],f=Et(n),h=[],p=new Map,y=new Map;let b=-1;const M=(g,_)=>t[g*3]*_[0]+t[g*3+1]*_[1]+t[g*3+2]*_[2],S=g=>{let _=y.get(g);return _===void 0&&(_=`${t[g*3]},${t[g*3+1]},${t[g*3+2]}`,y.set(g,_)),_},w=s.map(g=>Math.abs(g)*2e-7);for(let g=0;g<e.length;g+=3){const _=[e[g],e[g+1],e[g+2]],L=_.map(A=>M(A,s));if(L.some((A,F)=>{const j=_[F]*3,rt=Math.abs(t[j])*w[0]+Math.abs(t[j+1])*w[1]+Math.abs(t[j+2])*w[2];return Math.abs(A-a)>Math.max(c,rt)}))continue;const P=_.map(A=>[M(A,o),M(A,i)]),I=Ve(...P);if(I*f<=0)continue;I<0&&P.reverse();const B=_.map(S),q=B.map((A,F)=>{const j=B[(F+1)%3];return A<j?`${A}:${j}`:`${j}:${A}`}),K=h.length;h.push({points:P,edges:q,offset:L[0],triangle:g/3});for(const A of q){const F=p.get(A);F?F.push(K):p.set(A,[K])}b===-1&&P.every((A,F)=>{const j=P[(F+1)%3];return Ve(A,j,l)>=-c*Math.hypot(j[0]-A[0],j[1]-A[1])})&&(b=K)}if(b===-1)return null;const m=new Set([b]);let v=h[b].triangle;const N=[],O=[];for(const g of m){const{points:_,edges:L,triangle:P}=h[g];v=Math.min(v,P),N.push(_),O.push(P);for(const I of L)for(const B of p.get(I))m.add(B)}return{paths:N,triangleIndices:O,offset:h[b].offset,epsilon:c,component:v}}function an(t){const e=new Map;for(const o of t)for(const[i,s]of o.entries()){const a=o[(i+1)%o.length];e.delete(`${a}:${s}`)||e.set(`${s}:${a}`,[s,a])}const n=new Map;for(const[o,i]of e.values()){const s=n.get(String(o));s?s.push(i):n.set(String(o),[i])}const r=[];for(const[o]of e.values()){if(!n.get(String(o))?.length)continue;const i=[o];let s=n.get(String(o))?.pop();for(;s&&String(s)!==String(o);)i.push(s),s=n.get(String(s))?.pop();s&&i.length>=3&&r.push(i)}return r}const ke=(t,e,n=0)=>({shape:"rectangle",center:[0,n],centerU:!0,width:t,height:e}),H=(t,e,n)=>({shape:"circle",center:[e,n],diameter:t,centerU:e===0||void 0});function qe(t,e,n,r){return[H(t,-e,n),{...H(t*.72,e+6,n+5),equalTo:0,mirrorTo:0},{...H(t*1.25,-e,r),equalTo:0},{...H(t*.8,e-6,r-5),equalTo:0,mirrorTo:2}]}const cn="motor-mount";function ln(t=134,e=9){return[{type:"extrude",mode:"add",plane:{axis:"XZ",offset:0},profiles:[ke(t,72,4)],depth:12},{type:"extrude",mode:"add",plane:{axis:"XY",offset:-10},profiles:[ke(78,64,39)],depth:14},{type:"extrude",mode:"add",plane:{cap:1},profiles:[H(48,0,44)],depth:10},{type:"extrude",mode:"cut",plane:{cap:2},profiles:[H(30,0,44)],depth:25},{type:"extrude",mode:"cut",plane:{cap:2},profiles:[H(38,0,44)],depth:3.5},{type:"extrude",mode:"cut",plane:{cap:1},profiles:qe(7,28,28,60),depth:15},{type:"extrude",mode:"cut",plane:{cap:0},profiles:qe(e,48,-19,26),depth:13},{type:"finish",target:0,style:"chamfer",size:7},{type:"finish",target:1,style:"fillet",size:9}]}export{$e as A,_t as B,te as C,bt as D,Ke as E,x as F,D as G,At as H,Bt as I,Be as J,zt as K,rn as L,ce as M,Me as N,cn as O,St as P,Ht as Q,ln as R,vt as S,tn as T,Qt as U,Kt as V,Ze as W,Tt as a,Ie as b,wt as c,de as d,be as e,en as f,Lt as g,Gt as h,pe as i,Dt as j,Ot as k,sn as l,nt as m,Mt as n,an as o,Jt as p,Ee as q,et as r,Zt as s,C as t,Yt as u,on as v,Xt as w,It as x,nn as y,he as z};
