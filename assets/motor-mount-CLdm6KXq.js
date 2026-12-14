const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/build-C0uZ_cUO.js","assets/STLExporter-BWTjNwPX.js","assets/three.module-D8fAnA6V.js","assets/BufferGeometryUtils--iRcySff.js","assets/preload-helper-BXl3LOEh.js","assets/mesh-B7co4B87.js","assets/workspace-stl-Vu0pket7.js","assets/stl-GQAcx_r2.js","assets/viewer-source-DlGqn5dA.js","assets/length-preference-DDDHqbtb.js","assets/kernel-Zt18h6bu.js"])))=>i.map(i=>d[i]);
import{S as st}from"./STLExporter-BWTjNwPX.js";import{a as _t}from"./BufferGeometryUtils--iRcySff.js";import{_ as zt,g as Y,V as D,Q as $e,e as at,G as Ct,ad as Tt,b as ct,av as Ut,aq as Pt,at as Bt,bc as Lt,a as We,bd as Ue,ai as ee,be as kt,ak as Ie,al as lt,bf as It,bg as ue,bh as ft,k as ye,bi as pe,I as le,aX as Dt}from"./three.module-D8fAnA6V.js";import{_ as Xe}from"./preload-helper-BXl3LOEh.js";import{g as Rt}from"./mesh-B7co4B87.js";import{w as Ft}from"./workspace-stl-Vu0pket7.js";import{a as jt}from"./stl-GQAcx_r2.js";import{s as Ot}from"./viewer-source-DlGqn5dA.js";import{L as Se,c as ve,m as Nt,e as $t}from"./length-preference-DDDHqbtb.js";const ie=64,Wt=8192;function Pe(t,e){const{pattern:n}=t;if(!n)return[];const{count:r}=n;if(!Number.isInteger(r)||r<2||r>ie)throw new Error(`Enter a pattern count from 2 to ${ie}.`);if(e.length*(r-1)>Wt)throw new Error("Reduce the pattern count or simplify the profile.");if(n.type==="linear"){const{spacing:l,axis:f}=n;return Array.from({length:r-1},(c,h)=>{const d=l*(h+1);return([p,y])=>f==="U"?[p+d,y]:[p,y+d]})}const{center:[o,i],angle:s}=n;if(t.shape==="circle"&&Math.hypot(t.center[0]-o,t.center[1]-i)<1e-7)throw new Error("Move the pattern center away from the circle center.");const a=s*Math.PI/180/(Math.abs(s)===360?r:r-1);return Array.from({length:r-1},(l,f)=>{const c=a*(f+1),h=Math.cos(c),d=Math.sin(c),p=Math.abs(h)<1e-14?0:h,y=Math.abs(d)<1e-14?0:d;return([b,g])=>[o+(b-o)*p-(g-i)*y,i+(b-o)*y+(g-i)*p]})}function Xt(t){if(t.reduce((n,r)=>n+(r.pattern?.count??1),0)>ie)throw new Error(`Use up to ${ie} profiles per sketch, including pattern copies.`)}const re=["XZ","XY","YZ"],De={XZ:[0,2,1],XY:[0,1,2],YZ:[1,2,0]},ht=12,q=[[-1,-1],[1,-1],[1,1],[-1,1]],Vt=["left","right","bottom","top","center","horizontal","vertical","coincident"];class qt extends Se{constructor(e,n){super(r=>"Feature "+(e+1)+". "+Nt(n,r,"Could not build this feature.")),this.index=e}index}function U(t,e){return t[0]*e[0]+t[1]*e[1]+t[2]*e[2]}function K([t,e,n],[r,o,i]){return[e*i-n*o,n*r-t*i,t*o-e*r]}function Be([t,e,n]){const r=Math.hypot(t,e,n);return[t/r,e/r,n/r]}function dt(t){return{u:oe(t,[1,0],0),v:oe(t,[0,1],0),n:oe(t,[0,0],1)}}function ut(t){const e=Be(t),n=Be(K(Math.hypot(e[0],e[2])>1e-7?[0,1,0]:[0,0,-1],e));return{u:n,v:K(e,n),n:e}}function Zt(t){return"plane"in t?dt(t.plane):ut(t.normal)}function xe(t){return"plane"in t?oe(t.plane,[0,0],t.sign):Be(t.normal)}function Gt(t){return"plane"in t?t.sign*(t.plane==="XZ"?-1:1):1}function On(t,e){const[n,r,o]=t.anchor,[i,s,a]=xe(t);return{...t,anchor:[n+i*e,r+s*e,o+a*e]}}function Ht(t,e){return U(xe(t),xe(e))>=1-1e-8}function Nn(t,e){return Ht(t,e)&&t.anchor.every((n,r)=>n===e.anchor[r])}function $n({u:t,v:e,n},[r,o],i){return[t[0]*r+e[0]*o+n[0]*i,t[1]*r+e[1]*o+n[1]*i,t[2]*r+e[2]*o+n[2]*i]}function Wn(t){return t.axis?dt(t.axis):ut(t.normal)}const _=.01,w=1e4,me=24,Le=12,ke=256;function Re(t){return t.shape!=="polyline"||t.closed}function Ae(t){return Re(t)&&t.role!=="construction"}function se(t){return Ae(t)&&t.role!=="exclude"}function Yt(t,e){return Number.isInteger(e)?t.shape==="rectangle"?e>=0&&e<q.length:t.closed?e>=0&&e<t.points.length:e>0&&e<t.points.length-1:!1}function Fe(t){return t.shape==="polyline"?t.points:q.map(([e,n])=>[e*t.width/2,n*t.height/2])}function pt(t){const[e,n]=t.center;return Fe(t).map(([r,o])=>[e+r,n+o])}function je([t,e],[n,r],[o,i]){return(n-t)*(i-e)-(r-e)*(o-t)}function mt(t,e,n,r){if([0,1].some(i=>Math.max(t[i],e[i])<Math.min(n[i],r[i])||Math.max(n[i],r[i])<Math.min(t[i],e[i])))return!1;const o=(i,s,a)=>{const l=je(i,s,a);return Math.abs(l)<1e-10?0:Math.sign(l)};return o(t,e,n)*o(t,e,r)<=0&&o(n,r,t)*o(n,r,e)<=0}function gt(t){return t.reduce((e,n,r)=>e+je(t[0],n,t[(r+1)%t.length]),0)}function Kt(t,e){const n=e?3:2;if(t.length<n||t.length>ke)return`Use ${n} to ${ke} vertices.`;if(t.some(o=>o.some(i=>!Number.isFinite(i))))return"Enter finite vertex coordinates.";const r=e?t.length:t.length-1;for(let o=0;o<r;o++){const i=t[o],s=t[(o+1)%t.length];if(Math.hypot(s[0]-i[0],s[1]-i[1])<_-1e-10)return"Separate coincident or nearly coincident vertices.";if(!e)continue;const a=t[(o+2)%t.length];if(Math.abs(je(i,s,a))<1e-10&&(s[0]-i[0])*(a[0]-s[0])+(s[1]-i[1])*(a[1]-s[1])<0)return"The contour doubles back over a segment.";for(let l=o+2;l<r;l++)if(!(o===0&&l===r-1)&&mt(i,s,t[l],t[(l+1)%t.length]))return"The contour crosses or touches itself."}if(e&&Math.abs(gt(t))<1e-10)return"The contour must enclose an area."}function O(t){if(!t||typeof t!="object"||Array.isArray(t))throw new Error("Invalid feature data.");return t}function E(t,e,n){if(typeof t!="number"||!Number.isFinite(t)||t<e||t>n)throw new Se(r=>`Enter a feature value from ${ve(e,r)} to ${ve(n,r)} ${r}.`);return t}function ae(t,e){if(typeof t!="number"||!Number.isInteger(t)||t<0||t>=e)throw new Error("A feature or constraint must refer to an earlier item.");return t}function ce(t){if(t!==void 0&&typeof t!="boolean")throw new Error("Invalid sketch constraint.");return t===!0||void 0}function Jt(t,e,n){const r=[],o=E(t.diameter,_,w);if(t.type!=="counterbore"&&t.type!=="countersink")throw new Error("Choose a hole type.");if(t.type==="countersink"&&(!Number.isFinite(t.angle)||t.angle<=0||t.angle>=180))throw new Error("Enter an included angle greater than 0° and less than 180°.");for(const i of e.filter(Ae)){if(i.shape!=="circle"||!se(i))throw new Error("Use only filled circles for holes. Set other shapes to Construction.");const s=E(i.diameter,_,w);if(o<=s)throw new Error("The recess diameter must exceed each hole diameter.");const a=t.type==="counterbore"?E(t.depth,_,w):(o-s)/(2*Math.tan(t.angle*Math.PI/360));if(a<_||a>w||n!==void 0&&a>=n-1e-9)throw new Error("Choose a recess depth that leaves room for the straight bore.");for(const l of[void 0,...Pe(i,te(i))]){const f=l?l(i.center):i.center;if(r.some(c=>Math.hypot(f[0]-c.center[0],f[1]-c.center[1])<=o))throw new Error("Move the holes apart so their recesses do not touch.");r.push({center:f,diameter:s,recess:a})}}if(!r.length)throw new Error("Draw a circle for the hole.");return r}function Qt(t){const e=O(t),n=E(e.diameter,_,w);if(e.type==="counterbore"&&e.angle===void 0)return{type:e.type,diameter:n,depth:E(e.depth,_,w)};if(e.type==="countersink"&&e.depth===void 0&&typeof e.angle=="number")return{type:e.type,diameter:n,angle:e.angle};throw new Error("A counterbore needs a depth. A countersink needs an included angle.")}function Ve(t,e){if(t===void 0)return e;if(!Array.isArray(t)||t.length>Fe(e).length)throw new Error("Invalid corner rounding data.");const n=new Set,r=t.map(o=>{const{vertex:i,size:s,curve:a}=O(o);if(a!==void 0&&a!=="arc")throw new Error("Unknown corner curve.");if(typeof i!="number"||!Yt(e,i)||n.has(i))throw new Error("Each rounding needs a different corner with two adjoining segments.");return n.add(i),{vertex:i,size:E(s,_,w),...a&&{curve:a}}});return r.length?{...e,roundings:r}:e}function qe(t){const e=O(t);if(!Array.isArray(e.anchor)||e.anchor.length!==3)throw new Error("Choose a planar face.");const n=w*(me+1),r=[E(e.anchor[0],-n,n),E(e.anchor[1],-n,n),E(e.anchor[2],-n,n)];if("normal"in e){const i=e.normal;if(!Array.isArray(i)||i.length!==3||!i.every(a=>typeof a=="number"&&Number.isFinite(a))||Math.abs(Math.hypot(...i)-1)>1e-6||"plane"in e||"sign"in e)throw new Error("Invalid face normal.");const s=[i[0],i[1],i[2]];return{anchor:r,normal:s}}const o=re.find(i=>i===e.plane);if(!o||e.sign!==1&&e.sign!==-1)throw new Error("Choose a planar face.");return{plane:o,sign:e.sign,anchor:r}}function en(t,e){const n="cap"in e&&t[e.cap];return n&&n.type==="extrude"&&!n.revolve?Ee(n.profiles):[]}function tn(t,e,n,r){const{kind:o,source:i,offset:s}=e,[a,l]=t;if(o==="horizontal"||o==="vertical"||o==="coincident"){const d=r[i];if(!d)throw new Error("Choose an earlier center.");return[o==="horizontal"?a:d.center[0],o==="vertical"?l:d.center[1]]}const f=n[i];if(!f||f.shape==="polyline")throw new Error("Choose an extrusion end face with a circle or rectangle.");const[c,h]=f.center;if(o==="center")return[c,h];if(f.shape!=="rectangle")throw new Error("Choose a rectangular support for the edge offset.");return o==="left"||o==="right"?[c+(o==="left"?-1:1)*(f.width/2-s),l]:[a,h+(o==="bottom"?-1:1)*(f.height/2-s)]}function Xn(t,e){const n=new Map,r=({dimension:o})=>{o?.value!==void 0&&n.set(o.name,o.value)};for(const o of t)o.type==="extrude"&&o.profiles.forEach(r);return e.forEach(r),n}function nn(t,e){const n=O(t),{field:r,name:o}=n;if(typeof o!="string"||!o.trim()||o.length>64||o!==o.trim())throw new Error("Name the dimension using 1 to 64 characters without leading or trailing spaces.");if(r!=="width"&&r!=="height"&&r!=="diameter")throw new Error("Choose a valid dimension.");const i=E(n.allowance,-w,w),s={field:r,name:o,allowance:i};if(n.value!==void 0){if(e.has(o))throw new Error("This dimension name is already in use.");s.value=E(n.value,_,w),e.set(o,s.value)}const a=e.get(o);if(a===void 0)throw new Error("Choose a dimension defined earlier in the part.");return{dimension:s,size:E(a+i,_,w)}}function rn(t,e,n,r){const o=O(t);if(!Array.isArray(o.center)||o.center.length!==2)throw new Error("Invalid sketch center.");const i={center:[E(o.center[0],-w,w),E(o.center[1],-w,w)],centerU:ce(o.centerU),centerV:ce(o.centerV),mirrorTo:o.mirrorTo===void 0?void 0:ae(o.mirrorTo,e.length)};let s=o.width,a=o.height,l=o.diameter;if(o.dimension!==void 0){const{dimension:f,size:c}=nn(o.dimension,r);if(o.shape==="circle"&&f.field==="diameter"&&o.equalTo===void 0)l=c;else if(o.shape==="rectangle"&&f.field==="width")s=c;else if(o.shape==="rectangle"&&f.field==="height"&&!o.square)a=c;else throw new Error("Remove conflicting constraints or choose another dimension.");i.dimension=f}if(o.role!==void 0){if(o.role!=="fill"&&o.role!=="exclude"&&o.role!=="construction")throw new Error("Choose Fill, Exclude or Construction for the profile.");if(o.shape==="polyline"&&o.closed!==!0)throw new Error("Only closed profiles can define a region.");i.role=o.role}if(o.pattern!==void 0){if(o.shape==="polyline"&&o.closed!==!0)throw new Error("Close the path before adding a pattern.");i.pattern=dn(o.pattern)}if(i.mirrorTo!==void 0&&(i.centerU||i.centerV))throw new Error("A mirrored center already has a position constraint.");if(o.anchor!==void 0){if(o.shape==="polyline"||i.mirrorTo!==void 0||i.centerU||i.centerV)throw new Error("Remove the other center constraints before linking this center.");const f=O(o.anchor),c=Vt.find(y=>y===f.kind);if(!c)throw new Error("Choose a valid center constraint.");const h={kind:c,source:ae(f.source,Le),offset:E(f.offset,0,w)},[d,p]=tn(i.center,h,n,Ee(e));i.anchor=h,i.center=[E(d,-w,w),E(p,-w,w)]}if(o.shape==="rectangle")return Ve(o.roundings,{...i,shape:o.shape,width:E(s,_,w),height:E(a,_,w),square:ce(o.square)});if(o.shape==="circle"){if(o.roundings!==void 0)throw new Error("A circle has no corners to round.");const f=o.equalTo===void 0?void 0:ae(o.equalTo,e.length);if(f!==void 0&&e[f].shape!=="circle")throw new Error("Equal diameter requires an earlier circle.");return{...i,shape:o.shape,diameter:E(l,_,w),equalTo:f}}if(o.shape==="polyline"){if(typeof o.closed!="boolean"||!Array.isArray(o.points)||o.points.length>ke)throw new Error("Invalid polyline.");const f=o.points.map(h=>{if(!Array.isArray(h)||h.length!==2)throw new Error("Invalid polyline vertex.");return[E(h[0],-2*w,2*w),E(h[1],-2*w,2*w)]}),c=Kt(f,o.closed);if(c)throw new Error(c);return Ve(o.roundings,{...i,shape:o.shape,points:f,closed:o.closed})}throw new Error("Unknown sketch shape.")}function wt(t,e,n,r){const[o,i]=q[e],s=oe(t,[o,i],n),[a,l]=De[r];return q.findIndex(([f,c])=>f===s[a]&&c===s[l])}function yt(t){return re.filter(e=>e!==t.plane).flatMap(e=>{const n=t.corners.map(r=>wt(t.plane,r,t.sign,e));return[...new Set(n)].sort().map(r=>({plane:e,corner:r}))})}function be(t,e){return t.chain?yt(t.chain):t.edge?[t.edge]:q.map((n,r)=>({plane:e,corner:r}))}function on(t,e,n=[]){const r={XZ:[0,0,0,0],XY:[0,0,0,0],YZ:[0,0,0,0]};for(const{vertex:o,size:i}of n)r[t][o]=i;for(const o of e)for(const{plane:i,corner:s}of be(o,t))r[i][s]=o.size;return r}function sn({plane:t,sign:e},n,r,o){const i=new Map;if(t===n)for(const s of o.roundings??[])s.curve==="arc"&&i.set(s.vertex,s.size);for(const s of r)if(s.style==="fillet")for(const a of be(s,n)){if(a.plane!==t)continue;const{chain:l}=s;l&&l.corners.includes(wt(t,a.corner,e,l.plane))||i.set(a.corner,s.size)}return i}function Vn(t){const e=q.findIndex((o,i)=>!t.has(i)),n=[];let r=[];for(let o=1;o<=4;o++){const i=(e+o)%4;if(!t.has(i)){r=[];continue}r.length||n.push(r),r.push(i)}return n}function an(t,e){const n=O(t),r=re.find(a=>a===n.plane),{sign:o,corners:i}=n;if(!r||!e||o!==1&&o!==-1||!Array.isArray(i)||!i.length||i.length>4||i.some(a=>!Number.isInteger(a)||!q[a])||new Set(i).size!==i.length||i.length===2&&Math.abs(i[0]-i[1])===2)throw new Error("Choose connected rounded corners on one end of the box.");const s={plane:r,sign:o,corners:[...i]};if(!yt(s).some(a=>a.plane===e.plane&&a.corner===e.corner))throw new Error("Choose an edge that meets the rounded corner.");return s}function cn(t){if(t?.type!=="extrude"||t.mode!=="add"||t.revolve||t.shell)return!1;const e=t.profiles.filter(Ae);return e.length===1&&!e[0].pattern&&e[0].shape==="rectangle"&&se(e[0])}function ln(t){const{axis:e,angle:n}=O(t);if(e!=="U"&&e!=="V")throw new Error("Choose U or V for the revolve axis.");if(typeof n!="number"||!Number.isFinite(n)||Math.abs(n)<.01||Math.abs(n)>360)throw new Error("Revolve by 0.01° to 360° in either direction.");return{axis:e,angle:n}}function fn(t,e){const n=t.axis==="U"?1:0;let r=0;for(const o of e)for(const i of o){const s=i[n];if(!(Math.abs(s)<1e-8)){if(r&&r*s<0)throw new Error("Keep all filled profiles on one side of the revolve axis.");r=Math.sign(s)}}if(!r)throw new Error("Move the profile away from the revolve axis.");return r}function hn(t,e){const{shell:n,mode:r,depth:o}=t;if(!n)return;if(t.revolve||r!=="add")throw new Error("Choose an additive extrusion for a shell.");const{thickness:i}=n;if(!Number.isFinite(i)||i<_||i>=o)throw new Se(s=>`Enter a wall thickness of at least ${ve(_,s)} ${s} and less than the depth.`);if(e.length===1&&!e[0].pattern){const s=e[0],a=s.shape==="circle"?s.diameter:s.shape==="rectangle"?Math.min(s.width,s.height):void 0;if(a!==void 0&&i*2>=a)throw new Error("Reduce the wall thickness to leave a cavity.")}}function dn(t){const e=O(t),n=e.count;if(typeof n!="number"||!Number.isInteger(n)||n<2||n>ie)throw new Error(`Enter a pattern count from 2 to ${ie}.`);if(e.type==="linear"){if(e.axis!=="U"&&e.axis!=="V")throw new Error("Choose U or V for the pattern axis.");const r=E(e.spacing,-w,w);if(Math.abs(r)<_)throw new Error("Increase the spacing between copies.");return{type:"linear",count:n,axis:e.axis,spacing:r}}if(e.type==="circular"){if(!Array.isArray(e.center)||e.center.length!==2)throw new Error("Enter the pattern center.");const r=[E(e.center[0],-w,w),E(e.center[1],-w,w)];if(typeof e.angle!="number"||!Number.isFinite(e.angle)||Math.abs(e.angle)<.01||Math.abs(e.angle)>360)throw new Error("Use a sweep of 0.01° to 360° in either direction.");return{type:"circular",count:n,center:r,angle:e.angle}}throw new Error("Choose a linear or circular pattern.")}function un(t){if(!Array.isArray(t)||!t.length||t.length>me)throw new Error(`A body must have 1 to ${me} features.`);const e=[],n=new Map;for(const[o,i]of t.entries())try{r(i)}catch(s){throw new qt(o,s)}return e;function r(o){const i=O(o),s=ce(i.suppressed);if(!e.length&&s)throw new Error("Keep the first feature enabled.");if(i.label!==void 0&&(typeof i.label!="string"||i.label.length>128))throw new Error("Use up to 128 characters for the feature name.");if(i.extent!==void 0&&(i.type!=="extrude"||i.mode!=="cut"||i.extent!=="through"))throw new Error("Choose Through body only for an extrusion cut.");if(i.revolve!==void 0&&(i.type!=="extrude"||i.extent!==void 0))throw new Error("Revolve needs a sketch without a Through body extent.");if(i.chain!==void 0&&i.type!=="finish")throw new Error("Choose an edge finish.");if(i.shell!==void 0&&i.type!=="extrude")throw new Error("Choose an additive extrusion for a shell.");if(i.hole!==void 0&&(i.type!=="extrude"||i.mode!=="cut"||i.revolve!==void 0||i.shell!==void 0))throw new Error("Choose Extrude cut to make a hole.");if(i.type==="extrude"){if(i.mode!=="add"&&(i.mode!=="cut"||!e.length))throw new Error("Start with an additive extrusion.");const l=O(i.plane);let f;if("cap"in l){const u=ae(l.cap,e.length),m=e[u];if(m.type!=="extrude"||m.mode!=="add"||m.revolve)throw new Error("Choose an additive extrusion face.");if(!s&&m.suppressed)throw new Error("Enable the support or choose another sketch plane.");f={cap:u}}else if("face"in l){if(!e.length)throw new Error("Create a body before sketching on a face.");const u=ce(l.join);f={face:qe(l.face),...u&&{join:u}}}else{if(!re.some(u=>u===l.axis))throw new Error("Choose a sketch plane.");f={axis:l.axis,offset:E(l.offset,-w,w)}}const c=i.revolve===void 0?void 0:ln(i.revolve);if(c&&!("axis"in f))throw new Error("Choose XY, XZ or YZ for Revolve.");if(!Array.isArray(i.profiles)||!i.profiles.length||i.profiles.length>Le)throw new Error(`Draw 1 to ${Le} profiles before extruding.`);const h=[],d=en(e,f);for(const u of i.profiles)h.push(rn(u,h,d,n));if(!h.some(Re))throw new Error("Close at least one profile before extruding.");if(!h.some(se))throw new Error("Set at least one closed profile to Fill.");Xt(h);const p=[],y=Ee(h);for(const u of y){if(c&&se(u)){const m=te(u);p.push(m,...Pe(u,m).map(x=>m.map(x)))}if(u.shape==="polyline")for(const[m,x]of pt(u))E(m,-w,w),E(x,-w,w);if(u.pattern){const m=te(u);for(const x of Pe(u,m))for(const M of m){const[A,P]=x(M);E(A,-w,w),E(P,-w,w)}}else u.shape!=="circle"&&u.roundings?.length&&te(u)}c&&fn(c,p);const b=E(i.depth,_,w),g=i.hole===void 0?void 0:Qt(i.hole);g&&Jt(g,y,i.extent==="through"?void 0:b);const v={type:"extrude",mode:i.mode,plane:f,profiles:h,depth:b,...g&&{hole:g},...c&&{revolve:c},...i.extent==="through"&&{extent:i.extent}};i.shell!==void 0&&(v.shell={thickness:E(O(i.shell).thickness,_,w)},hn(v,y.filter(Ae))),e.push(v)}else if(i.type==="face-extrude"){if(!e.length)throw new Error("Create a body before extruding its face.");const l=E(i.depth,-w,w);if(Math.abs(l)<_)throw new Se(f=>`Enter a depth of at least ${ve(_,f)} ${f}.`);e.push({type:"face-extrude",face:qe(i.face),depth:l})}else if(i.type==="mesh-edge-finish"){if(!e.length)throw new Error("Create a body before finishing an edge.");if(i.style!=="chamfer"&&i.style!=="fillet")throw new Error("Choose a chamfer or fillet.");const l=O(i.edge),f=d=>{if(!Array.isArray(d)||d.length!==3)throw new Error("Choose a straight edge.");const p=w*(me+1);return[E(d[0],-p,p),E(d[1],-p,p),E(d[2],-p,p)]},c=f(l.from),h=f(l.to);if(Math.hypot(c[0]-h[0],c[1]-h[1],c[2]-h[2])<_-1e-10)throw new Error("Choose a straight edge.");e.push({type:"mesh-edge-finish",edge:{from:c,to:h},style:i.style,size:E(i.size,_,w)})}else if(i.type==="finish"){const l=ae(i.target,e.length),f=e[l];if(!s&&f.suppressed)throw new Error("Enable the source extrusion first.");if(!cn(f))throw new Error("Choose a rectangular extrusion.");if(i.style!=="chamfer"&&i.style!=="fillet")throw new Error("Choose a chamfer or fillet.");const c=vt(e,f.plane).axis;let h;if(i.edge!==void 0){if(!c)throw new Error("Choose a valid rectangular edge.");const v=O(i.edge),u=re.find(m=>m===v.plane);if(!u||typeof v.corner!="number"||!Number.isInteger(v.corner)||!q[v.corner])throw new Error("Choose a valid rectangular edge.");h={plane:u,corner:v.corner}}const d=i.chain===void 0?void 0:an(i.chain,h),p={type:"finish",target:l,style:i.style,size:E(i.size,_,w),...h&&{edge:h},...d&&{chain:d}},y=e.filter(v=>v.type==="finish"&&v.target===l),b=c&&be(p,c);if(y.some(v=>!c||!b||be(v,c).some(u=>b.some(m=>u.plane===m.plane&&u.corner===m.corner))))throw new Error("An edge can have only one finish.");const g=Ee(f.profiles).find(se);if(!s&&g?.shape==="rectangle"){const v=y.filter(u=>!u.suppressed);if(d&&c){const u=sn(d,c,v,g);if(d.corners.some(m=>!u.has(m)))throw new Error("Restore the rounded corners before finishing this edge.");if(d.corners.some(m=>p.size>=u.get(m)))throw new Error("Use a size smaller than the corner radius.")}if(g.roundings?.length&&!d&&(!h||h.plane===c)){const u=v.filter(m=>!m.chain&&(!m.edge||m.edge.plane===c));te(g,[...u,p])}if(c&&(d||v.some(u=>u.chain))){const u=oe(c,[g.width,g.height],f.depth),m=on(c,[...v,p],g.roundings);for(const x of re){const[M,A]=De[x],P=m[x];if(P.some((S,z)=>S>=xt(u[M],u[A],z,P)))throw new Error("Reduce the finish size to fit between adjoining corners.")}}}e.push(p)}else throw new Error("Unknown modeling feature.");const a=e[e.length-1];i.label&&(a.label=i.label),s&&(a.suppressed=!0)}}function vt(t,e){if("axis"in e)return e;if("face"in e){if("normal"in e.face)return{normal:e.face.normal,offset:U(e.face.anchor,xe(e.face))};const{plane:o,anchor:i,sign:s}=e.face;return{axis:o,offset:i[De[o][2]],...s<0&&{sign:-1}}}const n=t[e.cap];if(n?.type!=="extrude"||n.mode!=="add"||n.revolve)throw new Error("Choose an additive extrusion face.");const r=vt(t,n.plane);return{...r,offset:r.offset+n.depth*(r.sign??1)}}function Ee(t){const e=[];for(const n of t){const r=n.mirrorTo===void 0?void 0:e[n.mirrorTo],[o,i]=n.center,s=r?[-r.center[0],r.center[1]]:[n.centerU?0:o,n.centerV?0:i],a=n.anchor;if(a&&["horizontal","vertical","coincident"].includes(a.kind)){const l=e[a.source];l&&a.kind!=="horizontal"&&(s[0]=l.center[0]),l&&a.kind!=="vertical"&&(s[1]=l.center[1])}if(n.shape==="rectangle")e.push({...n,center:s,height:n.square?n.width:n.height});else if(n.shape==="circle"){const l=n.equalTo===void 0?void 0:e[n.equalTo];e.push({...n,center:s,diameter:l?.shape==="circle"?l.diameter:n.diameter})}else e.push({...n,center:s})}return e}function oe(t,[e,n],r){return t==="XZ"?[e,r,n]:t==="YZ"?[r,e,n]:[e,n,r]}function pn(t){const e=t.map((n,r)=>{const o=t[(r+1)%t.length];return{start:n,end:o,i:r,left:Math.min(n[0],o[0]),right:Math.max(n[0],o[0])}}).sort((n,r)=>n.left-r.left);for(const[n,r]of e.entries())for(let o=n+1;o<e.length&&e[o].left<=r.right;o++){const i=e[o],s=Math.abs(r.i-i.i);if(s!==1&&s!==t.length-1&&mt(r.start,r.end,i.start,i.end))return!0}return!1}function mn(t,e){const[n,r]=t[e],[o,i]=t[(e+t.length-1)%t.length],[s,a]=t[(e+1)%t.length],l=Math.hypot(n-o,r-i),f=Math.hypot(s-n,a-r),c=(n-o)/l,h=(r-i)/l,d=(s-n)/f,p=(a-r)/f,y=Math.atan2(c*p-h*d,c*d+h*p);if(!(!Number.isFinite(y)||Math.abs(y)<1e-7||Math.PI-Math.abs(y)<1e-7))return{ax:c,ay:h,bx:d,by:p,turn:y}}function gn(t){return Math.abs(t)===Math.PI/2?1:Math.tan(Math.abs(t)/2)}function Ze(t,e,n){const r=Fe(t),o=Re(t),i=r.map(([c,h],d)=>{const p=t.roundings?.find(({vertex:B})=>B===d),y=e.find(({edge:B,chain:N})=>!N&&(!B||B.corner===d));if(y&&t.shape==="rectangle"){if(p)throw new Error("This corner already has a 3D edge finish.");return{trim:y.size,points:bt(t.width/2,t.height/2,d,y),finish:y}}if(!p)return{trim:0,points:[r[d]]};const b=mn(r,d);if(!b)throw new Error("Choose a corner where two segments meet at an angle.");const{ax:g,ay:v,bx:u,by:m,turn:x}=b,M=p.curve==="arc"?p.size:void 0,A=M===void 0?p.size:M*gn(x),P=[c-g*A,h-v*A],S=[c+u*A,h+m*A],z=Math.max(2,Math.ceil(Math.abs(x)/(Math.PI/24)-1e-10)),Z=Array.from({length:z-1},(B,N)=>{const R=(N+1)/z;if(M!==void 0){const C=Math.abs(x)*R,F=M*Math.sin(C),j=Math.sign(x)*M*(1-Math.cos(C));return[P[0]+g*F-v*j,P[1]+v*F+g*j]}const G=(1-R)**2,H=R**2;return[c-g*A*G+u*A*H,h-v*A*G+m*A*H]});return{trim:A,points:[P,...Z,S],radius:M}});for(let c=0;c<(o?r.length:r.length-1);c++){const h=(c+1)%r.length,d=i[c].trim+i[h].trim;if(d&&d>=Math.hypot(r[c][0]-r[h][0],r[c][1]-r[h][1])-1e-7)throw new Error("Reduce the rounding size to fit between adjoining corners.")}const s=i.flatMap(c=>c.points);if(o&&pn(s))throw new Error("The rounded contour crosses or touches itself.");const[a,l]=t.center,f=([c,h])=>[c+a,h+l];for(const{points:c,finish:h,radius:d}of i)(c.length>2||h?.edge)&&n?.push({points:c.map(f),finish:h,radius:d});return s.map(f)}function xt(t,e,n,r){return Math.min(t-r[n^1],e-r[3-n])}function bt(t,e,n,r){const[o,i]=q[n];if(!r)return[[o*t,i*e]];const s=r.size;if(!r.edge&&s>=Math.min(t,e))throw new Error("The edge finish must be smaller than half the shorter side.");return wn(o*(t-s),i*(e-s),n,s,r.style==="fillet"?ht:1)}function wn(t,e,n,r,o=ht){return Array.from({length:o+1},(i,s)=>{const a=(n+2+s/o)*Math.PI/2;return[t+Math.cos(a)*r,e+Math.sin(a)*r]})}function te(t,e=[],n){const[r,o]=t.center;if(t.shape==="polyline")return t.roundings?.length?Ze(t,[],n):pt(t);if(t.shape==="circle"){const f=Array.from({length:80},(c,h)=>{const d=h*Math.PI/40;return[r+t.diameter*.5*Math.cos(d),o+t.diameter*.5*Math.sin(d)]});return n?.push({points:[...f,f[0]]}),f}if(t.roundings?.length)return Ze(t,e,n);const i=t.width/2,s=t.height/2,a=q.map((f,c)=>e.find(({edge:h,chain:d})=>!d&&(!h||h.corner===c))),l=a.map(f=>f?.size??0);return a.flatMap((f,c)=>{if(f?.edge&&f.size>=xt(t.width,t.height,c,l))throw new Error("Reduce the finish size to fit between adjoining corners.");const h=bt(i,s,c,f).map(([d,p])=>[r+d,o+p]);return(h.length>2||f?.edge)&&n?.push({points:h,finish:f}),h})}function qn(t,e,n){const r=te(t,e,n);return t.shape==="polyline"&&gt(r)<0?r.reverse():r}const T=Object.freeze({minDimension:.01,maxDimension:1e4,maxPosition:1e5,maxRotation:36e4,maxBodies:200,maxNameLength:128,maxFileLength:2e6}),yn={box:"Box",cylinder:"Cylinder",sphere:"Sphere"};function Zn(t,e=1){const n=t==="box"?[40,30,30]:[30,30,30];return{id:crypto.randomUUID(),name:`${yn[t]} ${e}`,kind:t,size:n,position:[0,n[1]/2,0],rotation:0,visible:!0,color:"#b7c4d0",source:"primitive"}}function Gn(t){return{...t,id:crypto.randomUUID(),name:`${t.name.slice(0,T.maxNameLength-7)} (copy)`,size:[...t.size],position:[Math.min(T.maxPosition,t.position[0]+15),t.position[1],t.position[2]]}}function Hn(t){const[e,n,r]=t.size;return t.kind==="sphere"?Math.PI*e**3/6:t.kind==="cylinder"?Math.PI*(e/2)**2*n:e*n*r}function Ge(t,e){if(!t||typeof t!="object"||Array.isArray(t))throw new Error(`${e}: expected an object.`);return t}function _e(t,e,n=T.maxNameLength){if(typeof t!="string"||!t.trim()||t.length>n)throw new Error(`${e}: expected text between 1 and ${n} characters.`);return t}function ge(t,e,n,r){if(typeof t!="number"||!Number.isFinite(t)||t<n||t>r)throw new Error(`${e}: expected a number between ${n} and ${r}.`);return t}function He(t,e,n,r){if(!Array.isArray(t)||t.length!==3)throw new Error(`${e}: expected three coordinates.`);return t.map((o,i)=>ge(o,`${e} ${"XYZ"[i]}`,n,r))}function Yn(t){if(t.length>T.maxFileLength)throw new Error("The project exceeds the 2,000,000-character limit.");let e;try{e=JSON.parse(t)}catch{throw new Error("The file contains invalid JSON. Try opening a copy exported from WebCAD.")}return Et(e)}function Et(t){const e=Ge(t,"Project");if(e.version!==1)throw new Error("WebCAD can only open version 1 project files.");const n=_e(e.name,"Project name");if(!Array.isArray(e.bodies)||e.bodies.length>T.maxBodies)throw new Error(`A project must contain no more than ${T.maxBodies} bodies.`);const r=new Set,o=e.bodies.map((i,s)=>{const a=Ge(i,`Body ${s+1}`),l=_e(a.id,"Identifier");if(r.has(l))throw new Error("Body identifiers must be unique.");if(r.add(l),a.kind!=="box"&&a.kind!=="cylinder"&&a.kind!=="sphere")throw new Error("Unknown body type. Supported types are box, cylinder and sphere.");if(typeof a.visible!="boolean")throw new Error("Body visibility must be true or false.");if(typeof a.color!="string"||!/^#[\da-f]{6}$/i.test(a.color))throw new Error("Body color must use the #RRGGBB format.");if(a.source!==void 0&&a.source!=="primitive"&&a.source!=="extrusion")throw new Error("Unknown body creation method.");return{id:l,name:_e(a.name,"Body name"),kind:a.kind,size:He(a.size,"Size",T.minDimension,T.maxDimension),position:He(a.position,"Position",-T.maxPosition,T.maxPosition),rotation:ge(a.rotation,"Rotation",-T.maxRotation,T.maxRotation),...a.rotationX!==void 0&&{rotationX:ge(a.rotationX,"X rotation",-T.maxRotation,T.maxRotation)},...a.rotationZ!==void 0&&{rotationZ:ge(a.rotationZ,"Z rotation",-T.maxRotation,T.maxRotation)},visible:a.visible,color:a.color,...a.source?{source:a.source}:{},...a.features===void 0?{}:{features:un(a.features)}}});return{version:1,name:n,bodies:o}}class vn extends Error{constructor(e){super("This project exceeds the 2 MB limit. WebCAD can’t reopen this backup. Download it anyway?"),this.json=e}json}function Kn(t){const e=Et(t),n=new TextEncoder,r=JSON.stringify(e);if(n.encode(r).byteLength>T.maxFileLength)throw new vn(r);const o=JSON.stringify(e,null,2);return n.encode(o).byteLength<=T.maxFileLength?o:r}function Oe(t){return new zt(Y.degToRad(t.rotationX??0),Y.degToRad(t.rotation),Y.degToRad(t.rotationZ??0),"XYZ")}function Jn(t,e){return new D(...e).applyEuler(Oe(t)).add(new D(...t.position)).toArray()}const xn={X:new D(1,0,0),Y:new D(0,1,0),Z:new D(0,0,1)};function bn(t){const e=new at().makeRotationFromQuaternion(t).elements,n=Math.hypot(e[0],e[4]),r=o=>+Y.radToDeg(o).toFixed(12);return{rotationX:r(n<1e-12?Math.atan2(e[6],e[5]):Math.atan2(-e[9],e[10])),rotation:r(Math.atan2(e[8],n)),rotationZ:n<1e-12?0:r(Math.atan2(-e[4],e[0]))}}function Qn(t,{offset:e,pivot:n,axis:r,angle:o}){if(!Number.isFinite(o)||Math.abs(o)>T.maxRotation)throw new Error("Enter an angle between −360000° and 360000°.");if(![...e,...n].every(Number.isFinite)||n.some(c=>Math.abs(c)>T.maxPosition))throw new Error("Check the offset and pivot coordinates.");const i=new D(...n),s=new $e().setFromAxisAngle(xn[r],Y.degToRad(o%360)),a=new D(...t.position);o%360&&a.sub(i).applyQuaternion(s).add(i);const l=a.add(new D(...e)).toArray();if(l.some(c=>!Number.isFinite(c)||Math.abs(c)>T.maxPosition))throw new Error("The body would be outside the workspace. Reduce the offset or change the pivot.");if(!(o%360))return{...t,position:l};if(r==="Y"&&!t.rotationX&&!t.rotationZ){const c=t.rotation+o;return{...t,position:l,rotation:Math.abs(c)>T.maxRotation?c%360:c}}const f=s.multiply(new $e().setFromEuler(Oe(t))).normalize();return{...t,position:l,...bn(f)}}const we=new WeakMap;function En(t){return we.get(t)}async function er(t){const e=we.get(t);if(e)return e;const[{buildPart:n},{loadKernel:r}]=await Promise.all([Xe(()=>import("./build-C0uZ_cUO.js"),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9])),Xe(()=>import("./kernel-Zt18h6bu.js"),__vite__mapDeps([10,4]))]).catch(s=>{throw new Error("WebCAD couldn’t build this part. Reload the page and try again.",{cause:s})}),o=await r(),i=we.get(t)??n(o,t);return we.set(t,i),i}function Mn(t,e=!1){const n=Rt(t.mesh),r=_t(n,Math.PI/5);return n.dispose(),e&&r.translate(-t.center[0],-t.center[1],-t.center[2]),r}function Sn(t){if(t.features){const o=En(t.features);if(!o)throw new Error("Wait for the modeled body to finish rebuilding.");return Mn(o,!0)}const[e,n,r]=t.size;return t.kind==="cylinder"?new Ut(e/2,e/2,n,64):t.kind==="sphere"?new Pt(e/2,64,32):new Bt(e,n,r)}function Mt(t){const e=Sn(t),n=new Tt({color:t.color,metalness:.22,roughness:.42}),r=new ct(e,n);return r.position.fromArray(t.position),r.rotation.copy(Oe(t)),r.visible=t.visible,r.name=t.name,r.userData.bodyId=t.id,r.updateMatrixWorld(!0),r}function An(t,e){const n=[];try{for(const r of t.bodies)r.visible&&(e===void 0||r.id===e)&&n.push(Mt(r));if(!n.length&&e!==void 0)throw new Error("Select a visible body to export.");if(!n.length)throw new Error("No visible bodies to export. Show or create a body.");return n}catch(r){throw Ne(n),r}}function Ne(t){for(const e of t)e.geometry.dispose(),e.material.dispose()}function tr(t){const e=Mt(t);try{if((e.geometry.index?.count??e.geometry.getAttribute("position").count)/3>jt)throw new Error("Choose bodies with up to 500,000 triangles each.");return Ot(new st().parse(e,{binary:!0}),`${t.name}.stl`)}finally{Ne([e])}}function nr(t){const e=An(t);try{return new st().parse(new Ct().add(...e),{binary:!1}).replace(/^(solid|endsolid) exported$/gm,`$1 ${Ft}`)}finally{Ne(e)}}const $=(t,e)=>[t[0]-e[0],t[1]-e[1],t[2]-e[2]],Q=([t,e,n],r)=>[t*r,e*r,n*r],ne=t=>Math.hypot(...t);function Me({from:t,to:e}){const n=t.join(","),r=e.join(",");return n<r?`${n}|${r}`:`${r}|${n}`}const Ye=new WeakMap;function _n(t,e,n,r,o,i){let s=1/0,a=0;for(const{from:l,to:f}of t){const c=$(l,e),h=$(f,e),d=U(c,n),p=U(h,n),y=Math.max(0,Math.min(d,p)),b=Math.min(o,Math.max(d,p));if(y>b+i)continue;const g=U(c,r),v=U(h,r),u=p-d;if(Math.abs(u)<=i&&(d<=i||d>=o-i))continue;const m=M=>g+(v-g)*(M-d)/u,x=Math.abs(u)<=i?[g,v]:[m(y),m(b)];Math.max(...x)<=i||(a=Math.max(a,...x),Math.min(...x)>i&&(s=Math.min(s,...x)))}return Number.isFinite(s)?s:a}function St(t){const e=Ye.get(t);if(e)return e;const{positions:n,triangles:r}=t,o=new Map,i=[],s=c=>[n[c*3],n[c*3+1],n[c*3+2]];for(let c=0;c<r.length;c+=3){const h=[s(r[c]),s(r[c+1]),s(r[c+2])],[d,p,y]=h,b=K($(p,d),$(y,d)),g=ne(b);if(!g)continue;const v=Q(b,1/g),u=c/3;i[u]=[];for(let m=0;m<3;m++){const x={from:h[m],to:h[(m+1)%3]},M=Me(x),A={normal:v,opposite:h[(m+2)%3],triangle:u},P=o.get(M)??{...x,incidents:[]};P.incidents.push(A),o.set(M,P),i[u].push(P)}}const a=new Map;function l(c,h,d){const p=a.get(c.triangle);if(p)return p;const y=new Set([c.triangle]),b=new Set,g=Q(c.normal.map(Math.abs),2e-7);for(const u of y)for(const m of i[u]){const x=m.incidents.find(M=>M.triangle!==u);x&&U(x.normal,c.normal)>=1-1e-8&&Math.abs(U($(x.opposite,h),c.normal))<=Math.max(d,U(x.opposite.map(Math.abs),g))?y.add(x.triangle):b.add(m)}const v=[...b];for(const u of y)a.set(u,v);return v}const f=new Map;for(const[c,{from:h,to:d,incidents:p}]of o){if(p.length!==2)continue;const[y,b]=p,g=$(d,h),v=ne(g);if(v<_-1e-10)continue;const u=U(y.normal,b.normal);if(Math.abs(u)>=.9999)continue;const m=$(y.opposite,h),x=$(b.opposite,h),M=Math.max(1e-6,...h.map(R=>Math.abs(R)*2e-7),...d.map(R=>Math.abs(R)*2e-7)),A=U(m,b.normal),P=U(x,y.normal);if(Math.abs(A)<=M||Math.abs(P)<=M||Math.sign(A)!==Math.sign(P))continue;const S=Q(g,1/v),z=[y.normal[0]+b.normal[0],y.normal[1]+b.normal[1],y.normal[2]+b.normal[2]],Z=Q(z,1/ne(z)),B=Math.acos(u)/2;let N;f.set(c,{from:h,to:d,length:v,frame:{u:Z,v:K(S,Z),n:S},halfAngle:B,concave:A>0,epsilon:M,get limits(){if(N)return N;const R=(H,C)=>{const F=K(S,K(C,S));return _n(l(H,h,M),h,S,Q(F,1/ne(F)),v,M)},G=Math.max(0,Math.min(R(y,m),R(b,x))-8*M);return N={chamfer:Math.min(w,G),fillet:Math.min(w,G/Math.tan(B))},N}})}return Ye.set(t,f),f}const Ke=new WeakMap;function Je(t){const e=Ke.get(t);if(e)return e;const n=St(t),r=new Map;for(const i of n.values())for(const s of[i.from,i.to]){const a=s.join(","),l=r.get(a);l?l.push(i):r.set(a,[i])}const o=new Map;for(const[i,s]of n){let a=function(g,v){let u=s;for(;;){const m=r.get(g.join(",")).filter(A=>A!==u&&A.concave===s.concave&&Math.abs(A.halfAngle-s.halfAngle)<1e-5&&Math.abs(U(s.frame.n,A.frame.n))>.9999999999&&U(s.frame.u,A.frame.u)>.9999999999);if(m.length!==1)return g;const x=m[0],M=U(s.frame.n,x.frame.n)*v>0?x.to:x.from;if(U($(M,g),s.frame.n)*v<=0)return g;l.push(x),g=M,u=x}};if(o.has(i))continue;const l=[s],f=a(s.from,-1),c=a(s.to,1);if(l.length===1)continue;const h=ne($(c,f)),d=Q($(c,f),1/h),p=s.frame.u;let y;const b={from:f,to:c,length:h,frame:{n:d,u:p,v:K(d,p)},concave:s.concave,halfAngle:s.halfAngle,epsilon:l.reduce((g,v)=>Math.max(g,v.epsilon),0),get limits(){return y??=l.reduce((g,v)=>({chamfer:Math.min(g.chamfer,v.limits.chamfer),fillet:Math.min(g.fillet,v.limits.fillet)}),s.limits)}};for(const g of l)o.set(Me(g),b);o.set(Me(b),b)}return Ke.set(t,o),o}function rr(t,e){const n=St(t),r=Me(e),o=n.get(r)??Je(t).get(r);if(o)return o;for(const i of[n,Je(t)])for(const s of i.values()){const a=(l,f)=>ne($(l,f))<=s.epsilon;if(a(e.from,s.from)&&a(e.to,s.to)||a(e.from,s.to)&&a(e.to,s.from))return s}}function or(t,e){const n=Math.sin(t.halfAngle),r=Math.cos(t.halfAngle),o=Math.abs(e),i=e>0?Array.from({length:17},(p,y)=>{const b=t.halfAngle*(1-y/8);return[o*(Math.cos(b)-1/r),o*Math.sin(b)]}):[[-o*n,o*r],[-o*n,-o*r]],[s,a]=i[0],[l,f]=i[i.length-1],c=t.epsilon*4,h=[[2*c,0],[s+c*r,a+c*n],...i,[l+c*r,f-c*n]],d=([p,y])=>[-p,y];return{section:t.concave?h.reverse().map(d):h,curve:t.concave?i.map(d):i}}function ir(t,e){const n=e>0?e*(1-1/Math.cos(t.halfAngle)):e*Math.sin(t.halfAngle);return t.concave?-n:n}const Qe=new Ie,fe=new D;class zn extends Lt{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],n=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],r=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(r),this.setAttribute("position",new We(e,3)),this.setAttribute("uv",new We(n,2))}applyMatrix4(e){const n=this.attributes.instanceStart,r=this.attributes.instanceEnd;return n!==void 0&&(n.applyMatrix4(e),r.applyMatrix4(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let n;e instanceof Float32Array?n=e:Array.isArray(e)&&(n=new Float32Array(e));const r=new Ue(n,6,1);return this.setAttribute("instanceStart",new ee(r,3,0)),this.setAttribute("instanceEnd",new ee(r,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let n;e instanceof Float32Array?n=e:Array.isArray(e)&&(n=new Float32Array(e));const r=new Ue(n,6,1);return this.setAttribute("instanceColorStart",new ee(r,3,0)),this.setAttribute("instanceColorEnd",new ee(r,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new kt(e.geometry)),this}fromLineSegments(e){const n=e.geometry;return this.setPositions(n.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ie);const e=this.attributes.instanceStart,n=this.attributes.instanceEnd;e!==void 0&&n!==void 0&&(this.boundingBox.setFromBufferAttribute(e),Qe.setFromBufferAttribute(n),this.boundingBox.union(Qe))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new lt),this.boundingBox===null&&this.computeBoundingBox();const e=this.attributes.instanceStart,n=this.attributes.instanceEnd;if(e!==void 0&&n!==void 0){const r=this.boundingSphere.center;this.boundingBox.getCenter(r);let o=0;for(let i=0,s=e.count;i<s;i++)fe.fromBufferAttribute(e,i),o=Math.max(o,r.distanceToSquared(fe)),fe.fromBufferAttribute(n,i),o=Math.max(o,r.distanceToSquared(fe));this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}pe.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new ye(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};ue.line={uniforms:ft.merge([pe.common,pe.fog,pe.line]),vertexShader:`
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
		`};class Cn extends It{constructor(e){super({type:"LineMaterial",uniforms:ft.clone(ue.line.uniforms),vertexShader:ue.line.vertexShader,fragmentShader:ue.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const ze=new le,et=new D,tt=new D,L=new le,k=new le,W=new le,Ce=new D,Te=new at,I=new Dt,nt=new D,he=new Ie,de=new lt,X=new le;let V,J;function rt(t,e,n){return X.set(0,0,-e,1).applyMatrix4(t.projectionMatrix),X.multiplyScalar(1/X.w),X.x=J/n.width,X.y=J/n.height,X.applyMatrix4(t.projectionMatrixInverse),X.multiplyScalar(1/X.w),Math.abs(Math.max(X.x,X.y))}function Tn(t,e){const n=t.matrixWorld,r=t.geometry,o=r.attributes.instanceStart,i=r.attributes.instanceEnd,s=Math.min(r.instanceCount,o.count);for(let a=0,l=s;a<l;a++){I.start.fromBufferAttribute(o,a),I.end.fromBufferAttribute(i,a),I.applyMatrix4(n);const f=new D,c=new D;V.distanceSqToSegment(I.start,I.end,c,f),c.distanceTo(f)<J*.5&&e.push({point:c,pointOnLine:f,distance:V.origin.distanceTo(c),object:t,face:null,faceIndex:a,uv:null,uv1:null})}}function Un(t,e,n){const r=e.projectionMatrix,i=t.material.resolution,s=t.matrixWorld,a=t.geometry,l=a.attributes.instanceStart,f=a.attributes.instanceEnd,c=Math.min(a.instanceCount,l.count),h=-e.near;V.at(1,W),W.w=1,W.applyMatrix4(e.matrixWorldInverse),W.applyMatrix4(r),W.multiplyScalar(1/W.w),W.x*=i.x/2,W.y*=i.y/2,W.z=0,Ce.copy(W),Te.multiplyMatrices(e.matrixWorldInverse,s);for(let d=0,p=c;d<p;d++){if(L.fromBufferAttribute(l,d),k.fromBufferAttribute(f,d),L.w=1,k.w=1,L.applyMatrix4(Te),k.applyMatrix4(Te),L.z>h&&k.z>h)continue;if(L.z>h){const m=L.z-k.z,x=(L.z-h)/m;L.lerp(k,x)}else if(k.z>h){const m=k.z-L.z,x=(k.z-h)/m;k.lerp(L,x)}L.applyMatrix4(r),k.applyMatrix4(r),L.multiplyScalar(1/L.w),k.multiplyScalar(1/k.w),L.x*=i.x/2,L.y*=i.y/2,k.x*=i.x/2,k.y*=i.y/2,I.start.copy(L),I.start.z=0,I.end.copy(k),I.end.z=0;const b=I.closestPointToPointParameter(Ce,!0);I.at(b,nt);const g=Y.lerp(L.z,k.z,b),v=g>=-1&&g<=1,u=Ce.distanceTo(nt)<J*.5;if(v&&u){I.start.fromBufferAttribute(l,d),I.end.fromBufferAttribute(f,d),I.start.applyMatrix4(s),I.end.applyMatrix4(s);const m=new D,x=new D;V.distanceSqToSegment(I.start,I.end,x,m),n.push({point:x,pointOnLine:m,distance:V.origin.distanceTo(x),object:t,face:null,faceIndex:d,uv:null,uv1:null})}}}class sr extends ct{constructor(e=new zn,n=new Cn({color:Math.random()*16777215})){super(e,n),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const e=this.geometry,n=e.attributes.instanceStart,r=e.attributes.instanceEnd,o=new Float32Array(2*n.count);for(let s=0,a=0,l=n.count;s<l;s++,a+=2)et.fromBufferAttribute(n,s),tt.fromBufferAttribute(r,s),o[a]=a===0?0:o[a-1],o[a+1]=o[a]+et.distanceTo(tt);const i=new Ue(o,2,1);return e.setAttribute("instanceDistanceStart",new ee(i,1,0)),e.setAttribute("instanceDistanceEnd",new ee(i,1,1)),this}raycast(e,n){const r=this.material.worldUnits,o=e.camera;o===null&&!r&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');const i=e.params.Line2!==void 0&&e.params.Line2.threshold||0;V=e.ray;const s=this.matrixWorld,a=this.geometry,l=this.material;J=l.linewidth+i,a.boundingSphere===null&&a.computeBoundingSphere(),de.copy(a.boundingSphere).applyMatrix4(s);let f;if(r)f=J*.5;else{const h=Math.max(o.near,de.distanceToPoint(V.origin));f=rt(o,h,l.resolution)}if(de.radius+=f,V.intersectsSphere(de)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),he.copy(a.boundingBox).applyMatrix4(s);let c;if(r)c=J*.5;else{const h=Math.max(o.near,he.distanceToPoint(V.origin));c=rt(o,h,l.resolution)}he.expandByScalar(c),V.intersectsBox(he)!==!1&&(r?Tn(this,n):Un(this,o,n))}onBeforeRender(e){const n=this.material.uniforms;n&&n.resolution&&(e.getViewport(ze),this.material.uniforms.resolution.value.set(ze.z,ze.w))}}function ot(t,e,n,r){const o=t.clone().project(e);return new ye((o.x+1)*n/2,(1-o.y)*r/2)}function ar(t,e,n,r,o,i=!1){if(r<=0||o<=0)return null;const s=ot(t,n,r,o);if(!i&&(s.x<0||s.y<0||s.x>r||s.y>o))return null;const a=o*n.zoom/(n.top-n.bottom),l=ot(t.clone().addScaledVector(e,1/a),n,r,o).sub(s),f=l.length(),c=f<.1?new ye(0,-1):l.divideScalar(f),h=p=>new ye(Y.clamp(s.x+c.x*p,24,r-24),Y.clamp(s.y+c.y*p,24,o-24));let d=h(34);return s.distanceToSquared(d)<30**2&&(d=h(-34)),{x:s.x,y:s.y,handleX:d.x,handleY:d.y,dx:c.x,dy:c.y,pixelsPerMillimeter:a*Math.max(.35,f),fieldOnLeft:d.x>r-220,fieldAbove:d.y>o-100}}const it=(t,e,n)=>(e[0]-t[0])*(n[1]-t[1])-(e[1]-t[1])*(n[0]-t[0]);function cr({positions:t,triangles:e},n){const{anchor:r}=n,{u:o,v:i,n:s}=Zt(n),a=U(r,s),l="normal"in n,f=l?Math.max(...r.map(Math.abs)):Math.abs(a),c=Math.max(1e-6,f*(l?4e-7:2e-7)),h=[U(r,o),U(r,i)],d=Gt(n),p=[],y=new Map,b=new Map;let g=-1;const v=(S,z)=>t[S*3]*z[0]+t[S*3+1]*z[1]+t[S*3+2]*z[2],u=S=>{let z=b.get(S);return z===void 0&&(z=`${t[S*3]},${t[S*3+1]},${t[S*3+2]}`,b.set(S,z)),z},m=s.map(S=>Math.abs(S)*2e-7);for(let S=0;S<e.length;S+=3){const z=[e[S],e[S+1],e[S+2]],Z=z.map(C=>v(C,s));if(Z.some((C,F)=>{const j=z[F]*3,At=Math.abs(t[j])*m[0]+Math.abs(t[j+1])*m[1]+Math.abs(t[j+2])*m[2];return Math.abs(C-a)>Math.max(c,At)}))continue;const B=z.map(C=>[v(C,o),v(C,i)]),N=it(...B);if(N*d<=0)continue;N<0&&B.reverse();const R=z.map(u),G=R.map((C,F)=>{const j=R[(F+1)%3];return C<j?`${C}:${j}`:`${j}:${C}`}),H=p.length;p.push({points:B,edges:G,offset:Z[0],triangle:S/3});for(const C of G){const F=y.get(C);F?F.push(H):y.set(C,[H])}g===-1&&B.every((C,F)=>{const j=B[(F+1)%3];return it(C,j,h)>=-c*Math.hypot(j[0]-C[0],j[1]-C[1])})&&(g=H)}if(g===-1)return null;const x=new Set([g]);let M=p[g].triangle;const A=[],P=[];for(const S of x){const{points:z,edges:Z,triangle:B}=p[S];M=Math.min(M,B),A.push(z),P.push(B);for(const N of Z)for(const R of y.get(N))x.add(R)}return{paths:A,triangleIndices:P,offset:p[g].offset,epsilon:c,component:M}}function lr(t){const e=new Map;for(const o of t)for(const[i,s]of o.entries()){const a=o[(i+1)%o.length];e.delete(`${a}:${s}`)||e.set(`${s}:${a}`,[s,a])}const n=new Map;for(const[o,i]of e.values()){const s=n.get(String(o));s?s.push(i):n.set(String(o),[i])}const r=[];for(const[o]of e.values()){if(!n.get(String(o))?.length)continue;const i=[o];let s=n.get(String(o))?.pop();for(;s&&String(s)!==String(o);)i.push(s),s=n.get(String(s))?.pop();s&&i.length>=3&&r.push(i)}return r}const fr="motor-mount";function hr(t="mm",e=134){const n=a=>$t(a,t),r=(a,l,f)=>({shape:"rectangle",center:[0,n(f)],centerU:!0,width:n(a),height:n(l)}),o=(a,l,f)=>({shape:"circle",center:[n(l),n(f)],diameter:n(a),centerU:l===0||void 0});function i(a,l,f,c){return[o(a,-l,f),{...o(a*.72,l+6,f+5),equalTo:0,mirrorTo:0},{...o(a*1.25,-l,c),equalTo:0},{...o(a*.8,l-6,c-5),equalTo:0,mirrorTo:2}]}const s=(a,l,f,c)=>({type:"extrude",mode:a,plane:l,profiles:c,depth:n(f)});return[s("add",{axis:"XZ",offset:0},12,[r(e,72,4)]),s("add",{axis:"XY",offset:n(-10)},14,[r(78,64,39)]),s("add",{cap:1},10,[o(48,0,44)]),s("cut",{cap:2},25,[o(30,0,44)]),s("cut",{cap:2},3.5,[o(38,0,44)]),s("cut",{cap:1},15,i(7,28,28,60)),s("cut",{cap:0},13,i(9,48,-19,26)),{type:"finish",target:0,style:"chamfer",size:n(7)},{type:"finish",target:1,style:"fillet",size:n(9)}]}export{Le as $,te as A,U as B,q as C,$n as D,Oe as E,ot as F,ar as G,On as H,ir as I,xe as J,Je as K,T as L,me as M,St as N,Ht as O,De as P,Qn as Q,Mt as R,Yn as S,tr as T,pt as U,w as V,_ as W,Yt as X,mn as Y,gn as Z,Kt as _,cn as a,Re as a0,ke as a1,Pe as a2,Xn as a3,en as a4,tn as a5,qt as a6,Vt as a7,ie as a8,Hn as a9,fr as aa,Gn as ab,nr as ac,Zn as ad,hr as ae,Kn as af,vn as ag,An as ah,Ne as ai,Mn as aj,wn as ak,ht as al,K as am,Jt as an,or as ao,Wn as ap,hn as aq,Xt as ar,qn as as,dt as at,ln as au,fn as av,Ee as b,En as c,Ae as d,on as e,rr as f,re as g,be as h,se as i,sn as j,yt as k,un as l,Me as m,er as n,Jn as o,oe as p,xt as q,vt as r,Nn as s,Vn as t,sr as u,zn as v,Cn as w,cr as x,Zt as y,lr as z};
