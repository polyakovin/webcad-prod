const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/build-DWp19Z7R.js","assets/STLExporter-BExu1CFc.js","assets/three.module-DHLk-87x.js","assets/BufferGeometryUtils-BLhkFWFe.js","assets/preload-helper-BXl3LOEh.js","assets/mesh-Cq_MWlSY.js","assets/length-units-BoIjDk5s.js","assets/kernel-DYl0GoBz.js"])))=>i.map(i=>d[i]);
import{S as ot}from"./STLExporter-BExu1CFc.js";import{t as it}from"./BufferGeometryUtils-BLhkFWFe.js";import{_ as Te}from"./preload-helper-BXl3LOEh.js";import{g as st}from"./mesh-Cq_MWlSY.js";import{G as at,M as _e,b as ct,x as de,f as lt,e as dt,i as ft,aj as ut,l as Ce,ak as ve,al as Y,am as ht,B as Ae,an as Ge,V as R,ao as pt,ap as oe,aq as He,h as fe,ar as ie,a8 as J,a1 as mt,c as gt}from"./three.module-DHLk-87x.js";import{L as Xe,l as xe}from"./length-units-BoIjDk5s.js";const se=new WeakMap;function yt(t){return se.get(t)}async function Rt(t){const e=se.get(t);if(e)return e;const[{buildPart:n},{loadKernel:r}]=await Promise.all([Te(()=>import("./build-DWp19Z7R.js"),__vite__mapDeps([0,1,2,3,4,5,6])),Te(()=>import("./kernel-DYl0GoBz.js"),__vite__mapDeps([7,4]))]),o=await r(),i=se.get(t)??n(o,t);return se.set(t,i),i}function wt(t,e=!1){const n=st(t.mesh),r=it(n,Math.PI/5);return n.dispose(),e&&r.translate(-t.center[0],-t.center[1],-t.center[2]),r}function vt(t){if(t.features){const o=yt(t.features);if(!o)throw new Error("Wait for the modeled body to finish rebuilding.");return wt(o,!0)}const[e,n,r]=t.size;return t.kind==="cylinder"?new lt(e/2,e/2,n,64):t.kind==="sphere"?new dt(e/2,64,32):new ft(e,n,r)}function xt(t){const e=vt(t),n=new ct({color:t.color,metalness:.22,roughness:.42}),r=new _e(e,n);return r.position.fromArray(t.position),r.rotation.y=de.degToRad(t.rotation),r.visible=t.visible,r.name=t.name,r.userData.bodyId=t.id,r.updateMatrixWorld(!0),r}function Vt(t){const e=t.bodies.filter(r=>r.visible);if(e.length===0)throw new Error("No visible bodies to export. Show or create a body.");const n=new at;try{for(const r of e)n.add(xt(r));return n.updateMatrixWorld(!0),new ot().parse(n,{binary:!1})}finally{for(const r of n.children)r instanceof _e&&(r.geometry.dispose(),r.material.dispose())}}const Se=["XZ","XY","YZ"],St={XZ:[0,2,1],XY:[0,1,2],YZ:[1,2,0]},Q=[[-1,-1],[1,-1],[1,1],[-1,1]];function V(t,e){return t[0]*e[0]+t[1]*e[1]+t[2]*e[2]}function K([t,e,n],[r,o,i]){return[e*i-n*o,n*r-t*i,t*o-e*r]}function be([t,e,n]){const r=Math.hypot(t,e,n);return[t/r,e/r,n/r]}function Ze(t){return{u:le(t,[1,0],0),v:le(t,[0,1],0),n:le(t,[0,0],1)}}function Ye(t){const e=be(t),n=be(K(Math.hypot(e[0],e[2])>1e-7?[0,1,0]:[0,0,-1],e));return{u:n,v:K(e,n),n:e}}function bt(t){return"plane"in t?Ze(t.plane):Ye(t.normal)}function ue(t){return"plane"in t?le(t.plane,[0,0],t.sign):be(t.normal)}function Mt(t){return"plane"in t?t.sign*(t.plane==="XZ"?-1:1):1}function $t(t,e){const[n,r,o]=t.anchor,[i,s,a]=ue(t);return{...t,anchor:[n+i*e,r+s*e,o+a*e]}}function Et(t,e){return V(ue(t),ue(e))>=1-1e-8}function qt(t,e){return Et(t,e)&&t.anchor.every((n,r)=>n===e.anchor[r])}function kt({u:t,v:e,n},[r,o],i){return[t[0]*r+e[0]*o+n[0]*i,t[1]*r+e[1]*o+n[1]*i,t[2]*r+e[2]*o+n[2]*i]}function Gt(t){return t.axis?Ze(t.axis):Ye(t.normal)}const L=.01,p=1e4,ae=24,Le=12,Me=256;function he(t){return t.shape!=="polyline"||t.closed}function _t(t,e){return Number.isInteger(e)?t.shape==="rectangle"?e>=0&&e<Q.length:t.closed?e>=0&&e<t.points.length:e>0&&e<t.points.length-1:!1}function ze(t){return t.shape==="polyline"?t.points:Q.map(([e,n])=>[e*t.width/2,n*t.height/2])}function Ke(t){const[e,n]=t.center;return ze(t).map(([r,o])=>[e+r,n+o])}function Ue([t,e],[n,r],[o,i]){return(n-t)*(i-e)-(r-e)*(o-t)}function Je(t,e,n,r){if([0,1].some(i=>Math.max(t[i],e[i])<Math.min(n[i],r[i])||Math.max(n[i],r[i])<Math.min(t[i],e[i])))return!1;const o=(i,s,a)=>{const c=Ue(i,s,a);return Math.abs(c)<1e-10?0:Math.sign(c)};return o(t,e,n)*o(t,e,r)<=0&&o(n,r,t)*o(n,r,e)<=0}function Qe(t){return t.reduce((e,n,r)=>e+Ue(t[0],n,t[(r+1)%t.length]),0)}function At(t,e){const n=e?3:2;if(t.length<n||t.length>Me)return`Use ${n} to ${Me} vertices.`;if(t.some(o=>o.some(i=>!Number.isFinite(i))))return"Enter finite vertex coordinates.";const r=e?t.length:t.length-1;for(let o=0;o<r;o++){const i=t[o],s=t[(o+1)%t.length];if(Math.hypot(s[0]-i[0],s[1]-i[1])<L-1e-10)return"Separate coincident or nearly coincident vertices.";if(!e)continue;const a=t[(o+2)%t.length];if(Math.abs(Ue(i,s,a))<1e-10&&(s[0]-i[0])*(a[0]-s[0])+(s[1]-i[1])*(a[1]-s[1])<0)return"The contour doubles back over a segment.";for(let c=o+2;c<r;c++)if(!(o===0&&c===r-1)&&Je(i,s,t[c],t[(c+1)%t.length]))return"The contour crosses or touches itself."}if(e&&Math.abs(Qe(t))<1e-10)return"The contour must enclose an area."}function $(t){if(!t||typeof t!="object"||Array.isArray(t))throw new Error("Invalid feature data.");return t}function y(t,e,n){if(typeof t!="number"||!Number.isFinite(t)||t<e||t>n)throw new Xe(r=>`Enter a feature value from ${xe(e,r)} to ${xe(n,r)} ${r}.`);return t}function pe(t,e){if(typeof t!="number"||!Number.isInteger(t)||t<0||t>=e)throw new Error("A feature or constraint must refer to an earlier item.");return t}function ce(t){if(t!==void 0&&typeof t!="boolean")throw new Error("Invalid sketch constraint.");return t===!0||void 0}function Be(t,e){if(t===void 0)return e;if(!Array.isArray(t)||t.length>ze(e).length)throw new Error("Invalid corner rounding data.");const n=new Set,r=t.map(o=>{const{vertex:i,size:s}=$(o);if(typeof i!="number"||!_t(e,i)||n.has(i))throw new Error("Each rounding needs a different corner with two adjoining segments.");return n.add(i),{vertex:i,size:y(s,L,p)}});return r.length?{...e,roundings:r}:e}function Pe(t){const e=$(t);if(!Array.isArray(e.anchor)||e.anchor.length!==3)throw new Error("Choose a planar face.");const n=p*(ae+1),r=[y(e.anchor[0],-n,n),y(e.anchor[1],-n,n),y(e.anchor[2],-n,n)];if("normal"in e){const i=e.normal;if(!Array.isArray(i)||i.length!==3||!i.every(a=>typeof a=="number"&&Number.isFinite(a))||Math.abs(Math.hypot(...i)-1)>1e-6||"plane"in e||"sign"in e)throw new Error("Invalid face normal.");const s=[i[0],i[1],i[2]];return{anchor:r,normal:s}}const o=Se.find(i=>i===e.plane);if(!o||e.sign!==1&&e.sign!==-1)throw new Error("Choose a planar face.");return{plane:o,sign:e.sign,anchor:r}}function zt(t,e){const n=$(t);if(!Array.isArray(n.center)||n.center.length!==2)throw new Error("Invalid sketch center.");const r={center:[y(n.center[0],-p,p),y(n.center[1],-p,p)],centerU:ce(n.centerU),centerV:ce(n.centerV),mirrorTo:n.mirrorTo===void 0?void 0:pe(n.mirrorTo,e.length)};if(r.mirrorTo!==void 0&&(r.centerU||r.centerV))throw new Error("A mirrored center already has a position constraint.");if(n.shape==="rectangle")return Be(n.roundings,{...r,shape:n.shape,width:y(n.width,L,p),height:y(n.height,L,p),square:ce(n.square)});if(n.shape==="circle"){if(n.roundings!==void 0)throw new Error("A circle has no corners to round.");const o=n.equalTo===void 0?void 0:pe(n.equalTo,e.length);if(o!==void 0&&e[o].shape!=="circle")throw new Error("Equal diameter requires an earlier circle.");return{...r,shape:n.shape,diameter:y(n.diameter,L,p),equalTo:o}}if(n.shape==="polyline"){if(typeof n.closed!="boolean"||!Array.isArray(n.points)||n.points.length>Me)throw new Error("Invalid polyline.");const o=n.points.map(s=>{if(!Array.isArray(s)||s.length!==2)throw new Error("Invalid polyline vertex.");return[y(s[0],-2*p,2*p),y(s[1],-2*p,2*p)]}),i=At(o,n.closed);if(i)throw new Error(i);return Be(n.roundings,{...r,shape:n.shape,points:o,closed:n.closed})}throw new Error("Unknown sketch shape.")}function Ut(t){if(t?.type!=="extrude"||t.mode!=="add")return!1;const e=t.profiles.filter(he);return e.length===1&&e[0].shape==="rectangle"}function Ht(t){if(!Array.isArray(t)||!t.length||t.length>ae)throw new Error(`A body must have 1 to ${ae} features.`);const e=[];for(const n of t){const r=$(n);if(r.type==="extrude"){if(r.mode!=="add"&&(r.mode!=="cut"||!e.length))throw new Error("Start with an additive extrusion.");const o=$(r.plane);let i;if("cap"in o){const a=pe(o.cap,e.length),c=e[a];if(c.type!=="extrude"||c.mode!=="add")throw new Error("Choose an additive extrusion face.");i={cap:a}}else if("face"in o){if(!e.length)throw new Error("Create a body before sketching on a face.");const a=ce(o.join);i={face:Pe(o.face),...a&&{join:a}}}else{if(!Se.some(a=>a===o.axis))throw new Error("Choose a sketch plane.");i={axis:o.axis,offset:y(o.offset,-p,p)}}if(!Array.isArray(r.profiles)||!r.profiles.length||r.profiles.length>Le)throw new Error(`Draw 1 to ${Le} profiles before extruding.`);const s=[];for(const a of r.profiles)s.push(zt(a,s));if(!s.some(he))throw new Error("Close at least one profile before extruding.");for(const a of Ie(s)){if(a.shape==="polyline")for(const[c,d]of Ke(a))y(c,-p,p),y(d,-p,p);a.shape!=="circle"&&a.roundings?.length&&Ee(a)}e.push({type:"extrude",mode:r.mode,plane:i,profiles:s,depth:y(r.depth,L,p)})}else if(r.type==="face-extrude"){if(!e.length)throw new Error("Create a body before extruding its face.");const o=y(r.depth,-p,p);if(Math.abs(o)<L)throw new Xe(i=>`Enter a depth of at least ${xe(L,i)} ${i}.`);e.push({type:"face-extrude",face:Pe(r.face),depth:o})}else if(r.type==="mesh-edge-finish"){if(!e.length)throw new Error("Create a body before finishing an edge.");if(r.style!=="chamfer"&&r.style!=="fillet")throw new Error("Choose a chamfer or fillet.");const o=$(r.edge),i=c=>{if(!Array.isArray(c)||c.length!==3)throw new Error("Choose a straight edge.");const d=p*(ae+1);return[y(c[0],-d,d),y(c[1],-d,d),y(c[2],-d,d)]},s=i(o.from),a=i(o.to);if(Math.hypot(s[0]-a[0],s[1]-a[1],s[2]-a[2])<L-1e-10)throw new Error("Choose a straight edge.");e.push({type:"mesh-edge-finish",edge:{from:s,to:a},style:r.style,size:y(r.size,L,p)})}else if(r.type==="finish"){const o=pe(r.target,e.length),i=e[o];if(!Ut(i))throw new Error("Choose a rectangular extrusion.");if(r.style!=="chamfer"&&r.style!=="fillet")throw new Error("Choose a chamfer or fillet.");const s=et(e,i.plane).axis;let a;if(r.edge!==void 0){if(!s)throw new Error("Choose a valid rectangular edge.");const l=$(r.edge),f=Se.find(u=>u===l.plane);if(!f||typeof l.corner!="number"||!Number.isInteger(l.corner)||!Q[l.corner])throw new Error("Choose a valid rectangular edge.");a={plane:f,corner:l.corner}}if(e.some(l=>l.type==="finish"&&l.target===o&&(l.edge?.plane??s)===(a?.plane??s)&&(!a||!l.edge||l.edge.corner===a.corner)))throw new Error("An edge can have only one finish.");const c={type:"finish",target:o,style:r.style,size:y(r.size,L,p),...a&&{edge:a}},d=Ie(i.profiles).find(he);if(d?.shape==="rectangle"&&d.roundings?.length&&(!a||a.plane===s)){const l=e.filter(f=>f.type==="finish"&&f.target===o&&(!f.edge||f.edge.plane===s));Ee(d,[...l,c])}e.push(c)}else throw new Error("Unknown modeling feature.")}return e}function et(t,e){if("axis"in e)return e;if("face"in e){if("normal"in e.face)return{normal:e.face.normal,offset:V(e.face.anchor,ue(e.face))};const{plane:o,anchor:i,sign:s}=e.face;return{axis:o,offset:i[St[o][2]],...s<0&&{sign:-1}}}const n=t[e.cap];if(n?.type!=="extrude"||n.mode!=="add")throw new Error("Choose an additive extrusion face.");const r=et(t,n.plane);return{...r,offset:r.offset+n.depth*(r.sign??1)}}function Ie(t){const e=[];for(const n of t){const r=n.mirrorTo===void 0?void 0:e[n.mirrorTo],[o,i]=n.center,s=r?[-r.center[0],r.center[1]]:[n.centerU?0:o,n.centerV?0:i];if(n.shape==="rectangle")e.push({...n,center:s,height:n.square?n.width:n.height});else if(n.shape==="circle"){const a=n.equalTo===void 0?void 0:e[n.equalTo];e.push({...n,center:s,diameter:a?.shape==="circle"?a.diameter:n.diameter})}else e.push({...n,center:s})}return e}function le(t,[e,n],r){return t==="XZ"?[e,r,n]:t==="YZ"?[r,e,n]:[e,n,r]}function Tt(t){const e=t.map((n,r)=>{const o=t[(r+1)%t.length];return{start:n,end:o,i:r,left:Math.min(n[0],o[0]),right:Math.max(n[0],o[0])}}).sort((n,r)=>n.left-r.left);for(const[n,r]of e.entries())for(let o=n+1;o<e.length&&e[o].left<=r.right;o++){const i=e[o],s=Math.abs(r.i-i.i);if(s!==1&&s!==t.length-1&&Je(r.start,r.end,i.start,i.end))return!0}return!1}function Oe(t,e){const n=ze(t),r=he(t),o=n.map(([c,d],l)=>{const f=t.roundings?.find(({vertex:F})=>F===l),u=e.find(({edge:F})=>!F||F.corner===l);if(u&&t.shape==="rectangle"){if(f)throw new Error("This corner already has a 3D edge finish.");return{trim:u.size,points:tt(t.width/2,t.height/2,l,u)}}if(!f)return{trim:0,points:[n[l]]};const[m,A]=n[(l+n.length-1)%n.length],[b,x]=n[(l+1)%n.length],U=Math.hypot(c-m,d-A),T=Math.hypot(b-c,x-d),g=(c-m)/U,S=(d-A)/U,C=(b-c)/T,I=(x-d)/T,O=Math.atan2(g*I-S*C,g*C+S*I);if(!Number.isFinite(O)||Math.abs(O)<1e-7||Math.PI-Math.abs(O)<1e-7)throw new Error("Choose a corner where two segments meet at an angle.");const h=f.size,w=[c-g*h,d-S*h],D=[c+C*h,d+I*h],z=Math.max(2,Math.ceil(Math.abs(O)/(Math.PI/24)-1e-10)),G=Array.from({length:z-1},(F,ee)=>{const H=(ee+1)/z,v=(1-H)**2,B=H**2;return[c-g*h*v+C*h*B,d-S*h*v+I*h*B]});return{trim:h,points:[w,...G,D]}});for(let c=0;c<(r?n.length:n.length-1);c++){const d=(c+1)%n.length,l=o[c].trim+o[d].trim;if(l&&l>=Math.hypot(n[c][0]-n[d][0],n[c][1]-n[d][1])-1e-7)throw new Error("Reduce the rounding size to fit between adjoining corners.")}const i=o.flatMap(c=>c.points);if(r&&Tt(i))throw new Error("The rounded contour crosses or touches itself.");const[s,a]=t.center;return i.map(([c,d])=>[c+s,d+a])}function tt(t,e,n,r){const[o,i]=Q[n];if(!r)return[[o*t,i*e]];const s=r.size;if(s>=Math.min(t,e))throw new Error("The edge finish must be smaller than half the shorter side.");const a=r.style==="fillet"?12:1;return Array.from({length:a+1},(c,d)=>{const l=(n+2+d/a)*Math.PI/2;return[o*(t-s)+Math.cos(l)*s,i*(e-s)+Math.sin(l)*s]})}function Ee(t,e=[]){const[n,r]=t.center;if(t.shape==="polyline")return t.roundings?.length?Oe(t,[]):Ke(t);if(t.shape==="circle")return Array.from({length:80},(s,a)=>{const c=a*Math.PI/40;return[n+t.diameter*.5*Math.cos(c),r+t.diameter*.5*Math.sin(c)]});if(t.roundings?.length)return Oe(t,e);const o=t.width/2,i=t.height/2;return Q.flatMap((s,a)=>tt(o,i,a,e.find(({edge:c})=>!c||c.corner===a))).map(([s,a])=>[n+s,r+a])}function Xt(t,e){const n=Ee(t,e);return t.shape==="polyline"&&Qe(n)<0?n.reverse():n}const X=(t,e)=>[t[0]-e[0],t[1]-e[1],t[2]-e[2]],me=([t,e,n],r)=>[t*r,e*r,n*r],Z=t=>Math.hypot(...t);function nt({from:t,to:e}){const n=t.join(","),r=e.join(",");return n<r?`${n}|${r}`:`${r}|${n}`}const De=new WeakMap;function Ct(t){const e=De.get(t);if(e)return e;const{positions:n,triangles:r}=t,o=new Map,i=a=>[n[a*3],n[a*3+1],n[a*3+2]];for(let a=0;a<r.length;a+=3){const c=[i(r[a]),i(r[a+1]),i(r[a+2])],[d,l,f]=c,u=K(X(l,d),X(f,d)),m=Z(u);if(!m)continue;const A=me(u,1/m);for(let b=0;b<3;b++){const x={from:c[b],to:c[(b+1)%3]},U=nt(x),T={normal:A,opposite:c[(b+2)%3]},g=o.get(U);g?g.incidents.push(T):o.set(U,{...x,incidents:[T]})}}const s=new Map;for(const[a,{from:c,to:d,incidents:l}]of o){if(l.length!==2)continue;const[f,u]=l,m=X(d,c),A=Z(m);if(A<L-1e-10)continue;const b=V(f.normal,u.normal);if(Math.abs(b)>=.9999)continue;const x=X(f.opposite,c),U=X(u.opposite,c),T=Math.max(1e-6,...c.map(z=>Math.abs(z)*2e-7),...d.map(z=>Math.abs(z)*2e-7)),g=V(x,u.normal),S=V(U,f.normal);if(Math.abs(g)<=T||Math.abs(S)<=T||Math.sign(g)!==Math.sign(S))continue;const C=me(m,1/A),I=[f.normal[0]+u.normal[0],f.normal[1]+u.normal[1],f.normal[2]+u.normal[2]],O=me(I,1/Z(I)),h=Math.min(Z(K(C,x)),Z(K(C,U))),w=Math.acos(b)/2,D=Math.min(p,.49*h/Math.max(1,Math.tan(w)));D<=L||T>=D/10||s.set(a,{from:c,to:d,length:A,frame:{u:O,v:K(C,O),n:C},halfAngle:w,concave:g>0,limit:D,epsilon:T})}return De.set(t,s),s}function Zt(t,e){const n=Ct(t),r=n.get(nt(e));if(r)return r;for(const o of n.values()){const i=(s,a)=>Z(X(s,a))<=o.epsilon;if(i(e.from,o.from)&&i(e.to,o.to)||i(e.from,o.to)&&i(e.to,o.from))return o}}function Yt(t,e){const n=Math.sin(t.halfAngle),r=Math.cos(t.halfAngle),o=Math.abs(e),i=e>0?Array.from({length:17},(u,m)=>{const A=t.halfAngle*(1-m/8);return[o*(Math.cos(A)-1/r),o*Math.sin(A)]}):[[-o*n,o*r],[-o*n,-o*r]],[s,a]=i[0],[c,d]=i[i.length-1],l=t.epsilon*4,f=[[2*l,0],[s+l*r,a+l*n],...i,[c+l*r,d-l*n]];return t.concave?f.reverse().map(([u,m])=>[-u,m]):f}function Kt(t,e){const n=e>0?e*(1-1/Math.cos(t.halfAngle)):e*Math.sin(t.halfAngle);return t.concave?-n:n}const Fe=new Ae,te=new R;class Lt extends ut{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],n=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],r=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(r),this.setAttribute("position",new Ce(e,3)),this.setAttribute("uv",new Ce(n,2))}applyMatrix4(e){const n=this.attributes.instanceStart,r=this.attributes.instanceEnd;return n!==void 0&&(n.applyMatrix4(e),r.applyMatrix4(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let n;e instanceof Float32Array?n=e:Array.isArray(e)&&(n=new Float32Array(e));const r=new ve(n,6,1);return this.setAttribute("instanceStart",new Y(r,3,0)),this.setAttribute("instanceEnd",new Y(r,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let n;e instanceof Float32Array?n=e:Array.isArray(e)&&(n=new Float32Array(e));const r=new ve(n,6,1);return this.setAttribute("instanceColorStart",new Y(r,3,0)),this.setAttribute("instanceColorEnd",new Y(r,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new ht(e.geometry)),this}fromLineSegments(e){const n=e.geometry;return this.setPositions(n.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ae);const e=this.attributes.instanceStart,n=this.attributes.instanceEnd;e!==void 0&&n!==void 0&&(this.boundingBox.setFromBufferAttribute(e),Fe.setFromBufferAttribute(n),this.boundingBox.union(Fe))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ge),this.boundingBox===null&&this.computeBoundingBox();const e=this.attributes.instanceStart,n=this.attributes.instanceEnd;if(e!==void 0&&n!==void 0){const r=this.boundingSphere.center;this.boundingBox.getCenter(r);let o=0;for(let i=0,s=e.count;i<s;i++)te.fromBufferAttribute(e,i),o=Math.max(o,r.distanceToSquared(te)),te.fromBufferAttribute(n,i),o=Math.max(o,r.distanceToSquared(te));this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}ie.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new fe(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};oe.line={uniforms:He.merge([ie.common,ie.fog,ie.line]),vertexShader:`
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
		`};class Bt extends pt{constructor(e){super({type:"LineMaterial",uniforms:He.clone(oe.line.uniforms),vertexShader:oe.line.vertexShader,fragmentShader:oe.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const ge=new J,je=new R,Ne=new R,M=new J,E=new J,j=new J,ye=new R,we=new gt,_=new mt,We=new R,ne=new Ae,re=new Ge,N=new J;let W,k;function Re(t,e,n){return N.set(0,0,-e,1).applyMatrix4(t.projectionMatrix),N.multiplyScalar(1/N.w),N.x=k/n.width,N.y=k/n.height,N.applyMatrix4(t.projectionMatrixInverse),N.multiplyScalar(1/N.w),Math.abs(Math.max(N.x,N.y))}function Pt(t,e){const n=t.matrixWorld,r=t.geometry,o=r.attributes.instanceStart,i=r.attributes.instanceEnd,s=Math.min(r.instanceCount,o.count);for(let a=0,c=s;a<c;a++){_.start.fromBufferAttribute(o,a),_.end.fromBufferAttribute(i,a),_.applyMatrix4(n);const d=new R,l=new R;W.distanceSqToSegment(_.start,_.end,l,d),l.distanceTo(d)<k*.5&&e.push({point:l,pointOnLine:d,distance:W.origin.distanceTo(l),object:t,face:null,faceIndex:a,uv:null,uv1:null})}}function It(t,e,n){const r=e.projectionMatrix,i=t.material.resolution,s=t.matrixWorld,a=t.geometry,c=a.attributes.instanceStart,d=a.attributes.instanceEnd,l=Math.min(a.instanceCount,c.count),f=-e.near;W.at(1,j),j.w=1,j.applyMatrix4(e.matrixWorldInverse),j.applyMatrix4(r),j.multiplyScalar(1/j.w),j.x*=i.x/2,j.y*=i.y/2,j.z=0,ye.copy(j),we.multiplyMatrices(e.matrixWorldInverse,s);for(let u=0,m=l;u<m;u++){if(M.fromBufferAttribute(c,u),E.fromBufferAttribute(d,u),M.w=1,E.w=1,M.applyMatrix4(we),E.applyMatrix4(we),M.z>f&&E.z>f)continue;if(M.z>f){const g=M.z-E.z,S=(M.z-f)/g;M.lerp(E,S)}else if(E.z>f){const g=E.z-M.z,S=(E.z-f)/g;E.lerp(M,S)}M.applyMatrix4(r),E.applyMatrix4(r),M.multiplyScalar(1/M.w),E.multiplyScalar(1/E.w),M.x*=i.x/2,M.y*=i.y/2,E.x*=i.x/2,E.y*=i.y/2,_.start.copy(M),_.start.z=0,_.end.copy(E),_.end.z=0;const b=_.closestPointToPointParameter(ye,!0);_.at(b,We);const x=de.lerp(M.z,E.z,b),U=x>=-1&&x<=1,T=ye.distanceTo(We)<k*.5;if(U&&T){_.start.fromBufferAttribute(c,u),_.end.fromBufferAttribute(d,u),_.start.applyMatrix4(s),_.end.applyMatrix4(s);const g=new R,S=new R;W.distanceSqToSegment(_.start,_.end,S,g),n.push({point:S,pointOnLine:g,distance:W.origin.distanceTo(S),object:t,face:null,faceIndex:u,uv:null,uv1:null})}}}class Jt extends _e{constructor(e=new Lt,n=new Bt({color:Math.random()*16777215})){super(e,n),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const e=this.geometry,n=e.attributes.instanceStart,r=e.attributes.instanceEnd,o=new Float32Array(2*n.count);for(let s=0,a=0,c=n.count;s<c;s++,a+=2)je.fromBufferAttribute(n,s),Ne.fromBufferAttribute(r,s),o[a]=a===0?0:o[a-1],o[a+1]=o[a]+je.distanceTo(Ne);const i=new ve(o,2,1);return e.setAttribute("instanceDistanceStart",new Y(i,1,0)),e.setAttribute("instanceDistanceEnd",new Y(i,1,1)),this}raycast(e,n){const r=this.material.worldUnits,o=e.camera;o===null&&!r&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');const i=e.params.Line2!==void 0&&e.params.Line2.threshold||0;W=e.ray;const s=this.matrixWorld,a=this.geometry,c=this.material;k=c.linewidth+i,a.boundingSphere===null&&a.computeBoundingSphere(),re.copy(a.boundingSphere).applyMatrix4(s);let d;if(r)d=k*.5;else{const f=Math.max(o.near,re.distanceToPoint(W.origin));d=Re(o,f,c.resolution)}if(re.radius+=d,W.intersectsSphere(re)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),ne.copy(a.boundingBox).applyMatrix4(s);let l;if(r)l=k*.5;else{const f=Math.max(o.near,ne.distanceToPoint(W.origin));l=Re(o,f,c.resolution)}ne.expandByScalar(l),W.intersectsBox(ne)!==!1&&(r?Pt(this,n):It(this,o,n))}onBeforeRender(e){const n=this.material.uniforms;n&&n.resolution&&(e.getViewport(ge),this.material.uniforms.resolution.value.set(ge.z,ge.w))}}function Ve(t,e,n,r){const o=t.clone().project(e);return new fe((o.x+1)*n/2,(1-o.y)*r/2)}function Qt(t,e,n,r,o,i=!1){if(r<=0||o<=0)return null;const s=Ve(t,n,r,o);if(!i&&(s.x<0||s.y<0||s.x>r||s.y>o))return null;const a=o*n.zoom/(n.top-n.bottom),c=Ve(t.clone().addScaledVector(e,1/a),n,r,o).sub(s),d=c.length(),l=d<.1?new fe(0,-1):c.divideScalar(d),f=m=>new fe(de.clamp(s.x+l.x*m,24,r-24),de.clamp(s.y+l.y*m,24,o-24));let u=f(34);return s.distanceToSquared(u)<30**2&&(u=f(-34)),{x:s.x,y:s.y,handleX:u.x,handleY:u.y,dx:l.x,dy:l.y,pixelsPerMillimeter:a*Math.max(.35,d),fieldOnLeft:u.x>r-220,fieldAbove:u.y>o-100}}const $e=(t,e,n)=>(e[0]-t[0])*(n[1]-t[1])-(e[1]-t[1])*(n[0]-t[0]);function en({positions:t,triangles:e},n){const{anchor:r}=n,{u:o,v:i,n:s}=bt(n),a=V(r,s),c="normal"in n,d=c?Math.max(...r.map(Math.abs)):Math.abs(a),l=Math.max(1e-6,d*(c?4e-7:2e-7)),f=[V(r,o),V(r,i)],u=Mt(n),m=[],A=new Map,b=new Map;let x=-1;const U=(h,w)=>t[h*3]*w[0]+t[h*3+1]*w[1]+t[h*3+2]*w[2],T=h=>{let w=b.get(h);return w===void 0&&(w=`${t[h*3]},${t[h*3+1]},${t[h*3+2]}`,b.set(h,w)),w},g=s.map(h=>Math.abs(h)*2e-7);for(let h=0;h<e.length;h+=3){const w=[e[h],e[h+1],e[h+2]],D=w.map(v=>U(v,s));if(D.some((v,B)=>{const P=w[B]*3,rt=Math.abs(t[P])*g[0]+Math.abs(t[P+1])*g[1]+Math.abs(t[P+2])*g[2];return Math.abs(v-a)>Math.max(l,rt)}))continue;const z=w.map(v=>[U(v,o),U(v,i)]),G=$e(...z);if(G*u<=0)continue;G<0&&z.reverse();const F=w.map(T),ee=F.map((v,B)=>{const P=F[(B+1)%3];return v<P?`${v}:${P}`:`${P}:${v}`}),H=m.length;m.push({points:z,edges:ee,offset:D[0],triangle:h/3});for(const v of ee){const B=A.get(v);B?B.push(H):A.set(v,[H])}x===-1&&z.every((v,B)=>{const P=z[(B+1)%3];return $e(v,P,f)>=-l*Math.hypot(P[0]-v[0],P[1]-v[1])})&&(x=H)}if(x===-1)return null;const S=new Set([x]);let C=m[x].triangle;const I=[],O=[];for(const h of S){const{points:w,edges:D,triangle:z}=m[h];C=Math.min(C,z),I.push(w),O.push(z);for(const G of D)for(const F of A.get(G))S.add(F)}return{paths:I,triangleIndices:O,offset:m[x].offset,epsilon:l,component:C}}function tn(t){const e=new Map;for(const o of t)for(const[i,s]of o.entries()){const a=o[(i+1)%o.length];e.delete(`${a}:${s}`)||e.set(`${s}:${a}`,[s,a])}const n=new Map;for(const[o,i]of e.values()){const s=n.get(String(o));s?s.push(i):n.set(String(o),[i])}const r=[];for(const[o]of e.values()){if(!n.get(String(o))?.length)continue;const i=[o];let s=n.get(String(o))?.pop();for(;s&&String(s)!==String(o);)i.push(s),s=n.get(String(s))?.pop();s&&i.length>=3&&r.push(i)}return r}const qe=(t,e,n=0)=>({shape:"rectangle",center:[0,n],centerU:!0,width:t,height:e}),q=(t,e,n)=>({shape:"circle",center:[e,n],diameter:t,centerU:e===0||void 0});function ke(t,e,n,r){return[q(t,-e,n),{...q(t*.72,e+6,n+5),equalTo:0,mirrorTo:0},{...q(t*1.25,-e,r),equalTo:0},{...q(t*.8,e-6,r-5),equalTo:0,mirrorTo:2}]}const nn="motor-mount";function rn(t=134,e=9){return[{type:"extrude",mode:"add",plane:{axis:"XZ",offset:0},profiles:[qe(t,72,4)],depth:12},{type:"extrude",mode:"add",plane:{axis:"XY",offset:-10},profiles:[qe(78,64,39)],depth:14},{type:"extrude",mode:"add",plane:{cap:1},profiles:[q(48,0,44)],depth:10},{type:"extrude",mode:"cut",plane:{cap:2},profiles:[q(30,0,44)],depth:25},{type:"extrude",mode:"cut",plane:{cap:2},profiles:[q(38,0,44)],depth:3.5},{type:"extrude",mode:"cut",plane:{cap:1},profiles:ke(7,28,28,60),depth:15},{type:"extrude",mode:"cut",plane:{cap:0},profiles:ke(e,48,-19,26),depth:13},{type:"finish",target:0,style:"chamfer",size:7},{type:"finish",target:1,style:"fillet",size:9}]}export{Et as A,xt as B,Q as C,Ke as D,Le as E,_t as F,At as G,L as H,Me as I,p as J,nn as K,Jt as L,ae as M,rn as N,Vt as O,St as P,wt as Q,Yt as R,Xt as S,Gt as T,Ze as U,Ut as a,Ie as b,yt as c,le as d,Se as e,Zt as f,Rt as g,Lt as h,he as i,Bt as j,en as k,bt as l,nt as m,tn as n,Ee as o,Ht as p,V as q,et as r,qt as s,kt as t,Qt as u,$t as v,Ct as w,Kt as x,ue as y,Ve as z};
