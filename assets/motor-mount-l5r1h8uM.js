const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/build-BtZwBjU_.js","assets/STLExporter-BExu1CFc.js","assets/three.module-DHLk-87x.js","assets/BufferGeometryUtils-BLhkFWFe.js","assets/preload-helper-BXl3LOEh.js","assets/mesh-Cq_MWlSY.js","assets/length-units-BoIjDk5s.js","assets/kernel-DYl0GoBz.js"])))=>i.map(i=>d[i]);
import{S as Ke}from"./STLExporter-BExu1CFc.js";import{t as Je}from"./BufferGeometryUtils-BLhkFWFe.js";import{_ as _e}from"./preload-helper-BXl3LOEh.js";import{g as Qe}from"./mesh-Cq_MWlSY.js";import{G as et,M as Se,b as tt,x as ae,f as nt,e as rt,i as ot,aj as it,l as Ae,ak as ge,al as V,am as st,B as be,an as Ne,V as D,ao as at,ap as te,aq as We,h as ce,ar as ne,a8 as Z,a1 as ct,c as lt}from"./three.module-DHLk-87x.js";import{L as Re,l as ye}from"./length-units-BoIjDk5s.js";const re=new WeakMap;function ft(t){return re.get(t)}async function Ot(t){const e=re.get(t);if(e)return e;const[{buildPart:n},{loadKernel:r}]=await Promise.all([_e(()=>import("./build-BtZwBjU_.js"),__vite__mapDeps([0,1,2,3,4,5,6])),_e(()=>import("./kernel-DYl0GoBz.js"),__vite__mapDeps([7,4]))]),o=await r(),i=re.get(t)??n(o,t);return re.set(t,i),i}function dt(t,e=!1){const n=Qe(t.mesh),r=Je(n,Math.PI/5);return n.dispose(),e&&r.translate(-t.center[0],-t.center[1],-t.center[2]),r}function ut(t){if(t.features){const o=ft(t.features);if(!o)throw new Error("Wait for the modeled body to finish rebuilding.");return dt(o,!0)}const[e,n,r]=t.size;return t.kind==="cylinder"?new nt(e/2,e/2,n,64):t.kind==="sphere"?new rt(e/2,64,32):new ot(e,n,r)}function ht(t){const e=ut(t),n=new tt({color:t.color,metalness:.22,roughness:.42}),r=new Se(e,n);return r.position.fromArray(t.position),r.rotation.y=ae.degToRad(t.rotation),r.visible=t.visible,r.name=t.name,r.userData.bodyId=t.id,r.updateMatrixWorld(!0),r}function Dt(t){const e=t.bodies.filter(r=>r.visible);if(e.length===0)throw new Error("No visible bodies to export. Show or create a body.");const n=new et;try{for(const r of e)n.add(ht(r));return n.updateMatrixWorld(!0),new Ke().parse(n,{binary:!1})}finally{for(const r of n.children)r instanceof Se&&(r.geometry.dispose(),r.material.dispose())}}const we=["XZ","XY","YZ"],pt={XZ:[0,2,1],XY:[0,1,2],YZ:[1,2,0]},$e=[[-1,-1],[1,-1],[1,1],[-1,1]];function N(t,e){return t[0]*e[0]+t[1]*e[1]+t[2]*e[2]}function k([t,e,n],[r,o,i]){return[e*i-n*o,n*r-t*i,t*o-e*r]}function ve([t,e,n]){const r=Math.hypot(t,e,n);return[t/r,e/r,n/r]}function qe(t){return{u:se(t,[1,0],0),v:se(t,[0,1],0),n:se(t,[0,0],1)}}function Ve(t){const e=ve(t),n=ve(k(Math.hypot(e[0],e[2])>1e-7?[0,1,0]:[0,0,-1],e));return{u:n,v:k(e,n),n:e}}function mt(t){return"plane"in t?qe(t.plane):Ve(t.normal)}function le(t){return"plane"in t?se(t.plane,[0,0],t.sign):ve(t.normal)}function gt(t){return"plane"in t?t.sign*(t.plane==="XZ"?-1:1):1}function It(t,e){const[n,r,o]=t.anchor,[i,s,a]=le(t);return{...t,anchor:[n+i*e,r+s*e,o+a*e]}}function yt(t,e){return N(le(t),le(e))>=1-1e-8}function Ft(t,e){return yt(t,e)&&t.anchor.every((n,r)=>n===e.anchor[r])}function jt({u:t,v:e,n},[r,o],i){return[t[0]*r+e[0]*o+n[0]*i,t[1]*r+e[1]*o+n[1]*i,t[2]*r+e[2]*o+n[2]*i]}function Nt(t){return t.axis?qe(t.axis):Ve(t.normal)}const U=.01,h=1e4,oe=24,ze=12,xe=256;function ke(t){return t.shape!=="polyline"||t.closed}function Me([t,e],[n,r],[o,i]){return(n-t)*(i-e)-(r-e)*(o-t)}function wt(t,e,n,r){if([0,1].some(i=>Math.max(t[i],e[i])<Math.min(n[i],r[i])||Math.max(n[i],r[i])<Math.min(t[i],e[i])))return!1;const o=(i,s,a)=>{const c=Me(i,s,a);return Math.abs(c)<1e-10?0:Math.sign(c)};return o(t,e,n)*o(t,e,r)<=0&&o(n,r,t)*o(n,r,e)<=0}function Ge(t){return t.reduce((e,n,r)=>e+Me(t[0],n,t[(r+1)%t.length]),0)}function vt(t,e){const n=e?3:2;if(t.length<n||t.length>xe)return`Use ${n} to ${xe} vertices.`;if(t.some(o=>o.some(i=>!Number.isFinite(i))))return"Enter finite vertex coordinates.";const r=e?t.length:t.length-1;for(let o=0;o<r;o++){const i=t[o],s=t[(o+1)%t.length];if(Math.hypot(s[0]-i[0],s[1]-i[1])<U-1e-10)return"Separate coincident or nearly coincident vertices.";if(!e)continue;const a=t[(o+2)%t.length];if(Math.abs(Me(i,s,a))<1e-10&&(s[0]-i[0])*(a[0]-s[0])+(s[1]-i[1])*(a[1]-s[1])<0)return"The contour doubles back over a segment.";for(let c=o+2;c<r;c++)if(!(o===0&&c===r-1)&&wt(i,s,t[c],t[(c+1)%t.length]))return"The contour crosses or touches itself."}if(e&&Math.abs(Ge(t))<1e-10)return"The contour must enclose an area."}function G(t){if(!t||typeof t!="object"||Array.isArray(t))throw new Error("Invalid feature data.");return t}function g(t,e,n){if(typeof t!="number"||!Number.isFinite(t)||t<e||t>n)throw new Re(r=>`Enter a feature value from ${ye(e,r)} to ${ye(n,r)} ${r}.`);return t}function fe(t,e){if(typeof t!="number"||!Number.isInteger(t)||t<0||t>=e)throw new Error("A feature or constraint must refer to an earlier item.");return t}function ie(t){if(t!==void 0&&typeof t!="boolean")throw new Error("Invalid sketch constraint.");return t===!0||void 0}function Ue(t){const e=G(t);if(!Array.isArray(e.anchor)||e.anchor.length!==3)throw new Error("Choose a planar face.");const n=h*(oe+1),r=[g(e.anchor[0],-n,n),g(e.anchor[1],-n,n),g(e.anchor[2],-n,n)];if("normal"in e){const i=e.normal;if(!Array.isArray(i)||i.length!==3||!i.every(a=>typeof a=="number"&&Number.isFinite(a))||Math.abs(Math.hypot(...i)-1)>1e-6||"plane"in e||"sign"in e)throw new Error("Invalid face normal.");const s=[i[0],i[1],i[2]];return{anchor:r,normal:s}}const o=we.find(i=>i===e.plane);if(!o||e.sign!==1&&e.sign!==-1)throw new Error("Choose a planar face.");return{plane:o,sign:e.sign,anchor:r}}function xt(t,e){const n=G(t);if(!Array.isArray(n.center)||n.center.length!==2)throw new Error("Invalid sketch center.");const r={center:[g(n.center[0],-h,h),g(n.center[1],-h,h)],centerU:ie(n.centerU),centerV:ie(n.centerV),mirrorTo:n.mirrorTo===void 0?void 0:fe(n.mirrorTo,e.length)};if(r.mirrorTo!==void 0&&(r.centerU||r.centerV))throw new Error("A mirrored center already has a position constraint.");if(n.shape==="rectangle")return{...r,shape:n.shape,width:g(n.width,U,h),height:g(n.height,U,h),square:ie(n.square)};if(n.shape==="circle"){const o=n.equalTo===void 0?void 0:fe(n.equalTo,e.length);if(o!==void 0&&e[o].shape!=="circle")throw new Error("Equal diameter requires an earlier circle.");return{...r,shape:n.shape,diameter:g(n.diameter,U,h),equalTo:o}}if(n.shape==="polyline"){if(typeof n.closed!="boolean"||!Array.isArray(n.points)||n.points.length>xe)throw new Error("Invalid polyline.");const o=n.points.map(s=>{if(!Array.isArray(s)||s.length!==2)throw new Error("Invalid polyline vertex.");return[g(s[0],-2*h,2*h),g(s[1],-2*h,2*h)]}),i=vt(o,n.closed);if(i)throw new Error(i);return{...r,shape:n.shape,points:o,closed:n.closed}}throw new Error("Unknown sketch shape.")}function St(t){if(t?.type!=="extrude"||t.mode!=="add")return!1;const e=t.profiles.filter(ke);return e.length===1&&e[0].shape==="rectangle"}function Wt(t){if(!Array.isArray(t)||!t.length||t.length>oe)throw new Error(`A body must have 1 to ${oe} features.`);const e=[];for(const n of t){const r=G(n);if(r.type==="extrude"){if(r.mode!=="add"&&(r.mode!=="cut"||!e.length))throw new Error("Start with an additive extrusion.");const o=G(r.plane);let i;if("cap"in o){const a=fe(o.cap,e.length),c=e[a];if(c.type!=="extrude"||c.mode!=="add")throw new Error("Choose an additive extrusion face.");i={cap:a}}else if("face"in o){if(!e.length)throw new Error("Create a body before sketching on a face.");const a=ie(o.join);i={face:Ue(o.face),...a&&{join:a}}}else{if(!we.some(a=>a===o.axis))throw new Error("Choose a sketch plane.");i={axis:o.axis,offset:g(o.offset,-h,h)}}if(!Array.isArray(r.profiles)||!r.profiles.length||r.profiles.length>ze)throw new Error(`Draw 1 to ${ze} profiles before extruding.`);const s=[];for(const a of r.profiles)s.push(xt(a,s));if(!s.some(ke))throw new Error("Close at least one profile before extruding.");for(const a of bt(s))if(a.shape==="polyline")for(const[c,l]of Xe(a))g(c,-h,h),g(l,-h,h);e.push({type:"extrude",mode:r.mode,plane:i,profiles:s,depth:g(r.depth,U,h)})}else if(r.type==="face-extrude"){if(!e.length)throw new Error("Create a body before extruding its face.");const o=g(r.depth,-h,h);if(Math.abs(o)<U)throw new Re(i=>`Enter a depth of at least ${ye(U,i)} ${i}.`);e.push({type:"face-extrude",face:Ue(r.face),depth:o})}else if(r.type==="mesh-edge-finish"){if(!e.length)throw new Error("Create a body before finishing an edge.");if(r.style!=="chamfer"&&r.style!=="fillet")throw new Error("Choose a chamfer or fillet.");const o=G(r.edge),i=c=>{if(!Array.isArray(c)||c.length!==3)throw new Error("Choose a straight edge.");const l=h*(oe+1);return[g(c[0],-l,l),g(c[1],-l,l),g(c[2],-l,l)]},s=i(o.from),a=i(o.to);if(Math.hypot(s[0]-a[0],s[1]-a[1],s[2]-a[2])<U-1e-10)throw new Error("Choose a straight edge.");e.push({type:"mesh-edge-finish",edge:{from:s,to:a},style:r.style,size:g(r.size,U,h)})}else if(r.type==="finish"){const o=fe(r.target,e.length),i=e[o];if(!St(i))throw new Error("Choose a rectangular extrusion.");if(r.style!=="chamfer"&&r.style!=="fillet")throw new Error("Choose a chamfer or fillet.");const s=He(e,i.plane).axis;let a;if(r.edge!==void 0){if(!s)throw new Error("Choose a valid rectangular edge.");const c=G(r.edge),l=we.find(f=>f===c.plane);if(!l||typeof c.corner!="number"||!Number.isInteger(c.corner)||!$e[c.corner])throw new Error("Choose a valid rectangular edge.");a={plane:l,corner:c.corner}}if(e.some(c=>c.type==="finish"&&c.target===o&&(c.edge?.plane??s)===(a?.plane??s)&&(!a||!c.edge||c.edge.corner===a.corner)))throw new Error("An edge can have only one finish.");e.push({type:"finish",target:o,style:r.style,size:g(r.size,U,h),...a&&{edge:a}})}else throw new Error("Unknown modeling feature.")}return e}function He(t,e){if("axis"in e)return e;if("face"in e){if("normal"in e.face)return{normal:e.face.normal,offset:N(e.face.anchor,le(e.face))};const{plane:o,anchor:i,sign:s}=e.face;return{axis:o,offset:i[pt[o][2]],...s<0&&{sign:-1}}}const n=t[e.cap];if(n?.type!=="extrude"||n.mode!=="add")throw new Error("Choose an additive extrusion face.");const r=He(t,n.plane);return{...r,offset:r.offset+n.depth*(r.sign??1)}}function bt(t){const e=[];for(const n of t){const r=n.mirrorTo===void 0?void 0:e[n.mirrorTo],[o,i]=n.center,s=r?[-r.center[0],r.center[1]]:[n.centerU?0:o,n.centerV?0:i];if(n.shape==="rectangle")e.push({...n,center:s,height:n.square?n.width:n.height});else if(n.shape==="circle"){const a=n.equalTo===void 0?void 0:e[n.equalTo];e.push({...n,center:s,diameter:a?.shape==="circle"?a.diameter:n.diameter})}else e.push({...n,center:s})}return e}function se(t,[e,n],r){return t==="XZ"?[e,r,n]:t==="YZ"?[r,e,n]:[e,n,r]}function Xe(t,e=[]){const[n,r]=t.center;if(t.shape==="polyline")return t.points.map(([s,a])=>[s+n,a+r]);if(t.shape==="circle")return Array.from({length:80},(s,a)=>{const c=a*Math.PI/40;return[n+t.diameter*.5*Math.cos(c),r+t.diameter*.5*Math.sin(c)]});const o=t.width/2,i=t.height/2;return $e.flatMap(([s,a],c)=>{const l=e.find(d=>!d.edge||d.edge.corner===c);if(!l)return[[n+s*o,r+a*i]];const f=l.size;if(f>=Math.min(o,i))throw new Error("The edge finish must be smaller than half the shorter side.");const u=l.style==="fillet"?12:1;return Array.from({length:u+1},(d,p)=>{const M=(c+2+p/u)*Math.PI/2;return[n+s*(o-f)+Math.cos(M)*f,r+a*(i-f)+Math.sin(M)*f]})})}function Rt(t,e){const n=Xe(t,e);return t.shape==="polyline"&&Ge(n)<0?n.reverse():n}const $=(t,e)=>[t[0]-e[0],t[1]-e[1],t[2]-e[2]],ue=([t,e,n],r)=>[t*r,e*r,n*r],q=t=>Math.hypot(...t);function Ze({from:t,to:e}){const n=t.join(","),r=e.join(",");return n<r?`${n}|${r}`:`${r}|${n}`}const Te=new WeakMap;function Mt(t){const e=Te.get(t);if(e)return e;const{positions:n,triangles:r}=t,o=new Map,i=a=>[n[a*3],n[a*3+1],n[a*3+2]];for(let a=0;a<r.length;a+=3){const c=[i(r[a]),i(r[a+1]),i(r[a+2])],[l,f,u]=c,d=k($(f,l),$(u,l)),p=q(d);if(!p)continue;const M=ue(d,1/p);for(let _=0;_<3;_++){const E={from:c[_],to:c[(_+1)%3]},T=Ze(E),L={normal:M,opposite:c[(_+2)%3]},w=o.get(T);w?w.incidents.push(L):o.set(T,{...E,incidents:[L]})}}const s=new Map;for(const[a,{from:c,to:l,incidents:f}]of o){if(f.length!==2)continue;const[u,d]=f,p=$(l,c),M=q(p);if(M<U-1e-10)continue;const _=N(u.normal,d.normal);if(Math.abs(_)>=.9999)continue;const E=$(u.opposite,c),T=$(d.opposite,c),L=Math.max(1e-6,...c.map(z=>Math.abs(z)*2e-7),...l.map(z=>Math.abs(z)*2e-7)),w=N(E,d.normal),A=N(T,u.normal);if(Math.abs(w)<=L||Math.abs(A)<=L||Math.sign(w)!==Math.sign(A))continue;const I=ue(p,1/M),H=[u.normal[0]+d.normal[0],u.normal[1]+d.normal[1],u.normal[2]+d.normal[2]],X=ue(H,1/q(H)),m=Math.min(q(k(I,E)),q(k(I,T))),y=Math.acos(_)/2,F=Math.min(h,.49*m/Math.max(1,Math.tan(y)));F<=U||L>=F/10||s.set(a,{from:c,to:l,length:M,frame:{u:X,v:k(I,X),n:I},halfAngle:y,concave:w>0,limit:F,epsilon:L})}return Te.set(t,s),s}function $t(t,e){const n=Mt(t),r=n.get(Ze(e));if(r)return r;for(const o of n.values()){const i=(s,a)=>q($(s,a))<=o.epsilon;if(i(e.from,o.from)&&i(e.to,o.to)||i(e.from,o.to)&&i(e.to,o.from))return o}}function qt(t,e){const n=Math.sin(t.halfAngle),r=Math.cos(t.halfAngle),o=Math.abs(e),i=e>0?Array.from({length:17},(d,p)=>{const M=t.halfAngle*(1-p/8);return[o*(Math.cos(M)-1/r),o*Math.sin(M)]}):[[-o*n,o*r],[-o*n,-o*r]],[s,a]=i[0],[c,l]=i[i.length-1],f=t.epsilon*4,u=[[2*f,0],[s+f*r,a+f*n],...i,[c+f*r,l-f*n]];return t.concave?u.reverse().map(([d,p])=>[-d,p]):u}function Vt(t,e){const n=e>0?e*(1-1/Math.cos(t.halfAngle)):e*Math.sin(t.halfAngle);return t.concave?-n:n}const Le=new be,J=new D;class Et extends it{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],n=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],r=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(r),this.setAttribute("position",new Ae(e,3)),this.setAttribute("uv",new Ae(n,2))}applyMatrix4(e){const n=this.attributes.instanceStart,r=this.attributes.instanceEnd;return n!==void 0&&(n.applyMatrix4(e),r.applyMatrix4(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let n;e instanceof Float32Array?n=e:Array.isArray(e)&&(n=new Float32Array(e));const r=new ge(n,6,1);return this.setAttribute("instanceStart",new V(r,3,0)),this.setAttribute("instanceEnd",new V(r,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let n;e instanceof Float32Array?n=e:Array.isArray(e)&&(n=new Float32Array(e));const r=new ge(n,6,1);return this.setAttribute("instanceColorStart",new V(r,3,0)),this.setAttribute("instanceColorEnd",new V(r,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new st(e.geometry)),this}fromLineSegments(e){const n=e.geometry;return this.setPositions(n.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new be);const e=this.attributes.instanceStart,n=this.attributes.instanceEnd;e!==void 0&&n!==void 0&&(this.boundingBox.setFromBufferAttribute(e),Le.setFromBufferAttribute(n),this.boundingBox.union(Le))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ne),this.boundingBox===null&&this.computeBoundingBox();const e=this.attributes.instanceStart,n=this.attributes.instanceEnd;if(e!==void 0&&n!==void 0){const r=this.boundingSphere.center;this.boundingBox.getCenter(r);let o=0;for(let i=0,s=e.count;i<s;i++)J.fromBufferAttribute(e,i),o=Math.max(o,r.distanceToSquared(J)),J.fromBufferAttribute(n,i),o=Math.max(o,r.distanceToSquared(J));this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}ne.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new ce(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};te.line={uniforms:We.merge([ne.common,ne.fog,ne.line]),vertexShader:`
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
		`};class _t extends at{constructor(e){super({type:"LineMaterial",uniforms:We.clone(te.line.uniforms),vertexShader:te.line.vertexShader,fragmentShader:te.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const he=new Z,Be=new D,Ce=new D,x=new Z,S=new Z,C=new Z,pe=new D,me=new lt,b=new ct,Pe=new D,Q=new be,ee=new Ne,P=new Z;let O,R;function Oe(t,e,n){return P.set(0,0,-e,1).applyMatrix4(t.projectionMatrix),P.multiplyScalar(1/P.w),P.x=R/n.width,P.y=R/n.height,P.applyMatrix4(t.projectionMatrixInverse),P.multiplyScalar(1/P.w),Math.abs(Math.max(P.x,P.y))}function At(t,e){const n=t.matrixWorld,r=t.geometry,o=r.attributes.instanceStart,i=r.attributes.instanceEnd,s=Math.min(r.instanceCount,o.count);for(let a=0,c=s;a<c;a++){b.start.fromBufferAttribute(o,a),b.end.fromBufferAttribute(i,a),b.applyMatrix4(n);const l=new D,f=new D;O.distanceSqToSegment(b.start,b.end,f,l),f.distanceTo(l)<R*.5&&e.push({point:f,pointOnLine:l,distance:O.origin.distanceTo(f),object:t,face:null,faceIndex:a,uv:null,uv1:null})}}function zt(t,e,n){const r=e.projectionMatrix,i=t.material.resolution,s=t.matrixWorld,a=t.geometry,c=a.attributes.instanceStart,l=a.attributes.instanceEnd,f=Math.min(a.instanceCount,c.count),u=-e.near;O.at(1,C),C.w=1,C.applyMatrix4(e.matrixWorldInverse),C.applyMatrix4(r),C.multiplyScalar(1/C.w),C.x*=i.x/2,C.y*=i.y/2,C.z=0,pe.copy(C),me.multiplyMatrices(e.matrixWorldInverse,s);for(let d=0,p=f;d<p;d++){if(x.fromBufferAttribute(c,d),S.fromBufferAttribute(l,d),x.w=1,S.w=1,x.applyMatrix4(me),S.applyMatrix4(me),x.z>u&&S.z>u)continue;if(x.z>u){const w=x.z-S.z,A=(x.z-u)/w;x.lerp(S,A)}else if(S.z>u){const w=S.z-x.z,A=(S.z-u)/w;S.lerp(x,A)}x.applyMatrix4(r),S.applyMatrix4(r),x.multiplyScalar(1/x.w),S.multiplyScalar(1/S.w),x.x*=i.x/2,x.y*=i.y/2,S.x*=i.x/2,S.y*=i.y/2,b.start.copy(x),b.start.z=0,b.end.copy(S),b.end.z=0;const _=b.closestPointToPointParameter(pe,!0);b.at(_,Pe);const E=ae.lerp(x.z,S.z,_),T=E>=-1&&E<=1,L=pe.distanceTo(Pe)<R*.5;if(T&&L){b.start.fromBufferAttribute(c,d),b.end.fromBufferAttribute(l,d),b.start.applyMatrix4(s),b.end.applyMatrix4(s);const w=new D,A=new D;O.distanceSqToSegment(b.start,b.end,A,w),n.push({point:A,pointOnLine:w,distance:O.origin.distanceTo(A),object:t,face:null,faceIndex:d,uv:null,uv1:null})}}}class kt extends Se{constructor(e=new Et,n=new _t({color:Math.random()*16777215})){super(e,n),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const e=this.geometry,n=e.attributes.instanceStart,r=e.attributes.instanceEnd,o=new Float32Array(2*n.count);for(let s=0,a=0,c=n.count;s<c;s++,a+=2)Be.fromBufferAttribute(n,s),Ce.fromBufferAttribute(r,s),o[a]=a===0?0:o[a-1],o[a+1]=o[a]+Be.distanceTo(Ce);const i=new ge(o,2,1);return e.setAttribute("instanceDistanceStart",new V(i,1,0)),e.setAttribute("instanceDistanceEnd",new V(i,1,1)),this}raycast(e,n){const r=this.material.worldUnits,o=e.camera;o===null&&!r&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');const i=e.params.Line2!==void 0&&e.params.Line2.threshold||0;O=e.ray;const s=this.matrixWorld,a=this.geometry,c=this.material;R=c.linewidth+i,a.boundingSphere===null&&a.computeBoundingSphere(),ee.copy(a.boundingSphere).applyMatrix4(s);let l;if(r)l=R*.5;else{const u=Math.max(o.near,ee.distanceToPoint(O.origin));l=Oe(o,u,c.resolution)}if(ee.radius+=l,O.intersectsSphere(ee)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),Q.copy(a.boundingBox).applyMatrix4(s);let f;if(r)f=R*.5;else{const u=Math.max(o.near,Q.distanceToPoint(O.origin));f=Oe(o,u,c.resolution)}Q.expandByScalar(f),O.intersectsBox(Q)!==!1&&(r?At(this,n):zt(this,o,n))}onBeforeRender(e){const n=this.material.uniforms;n&&n.resolution&&(e.getViewport(he),this.material.uniforms.resolution.value.set(he.z,he.w))}}function De(t,e,n,r){const o=t.clone().project(e);return new ce((o.x+1)*n/2,(1-o.y)*r/2)}function Gt(t,e,n,r,o,i=!1){if(r<=0||o<=0)return null;const s=De(t,n,r,o);if(!i&&(s.x<0||s.y<0||s.x>r||s.y>o))return null;const a=o*n.zoom/(n.top-n.bottom),c=De(t.clone().addScaledVector(e,1/a),n,r,o).sub(s),l=c.length(),f=l<.1?new ce(0,-1):c.divideScalar(l),u=p=>new ce(ae.clamp(s.x+f.x*p,24,r-24),ae.clamp(s.y+f.y*p,24,o-24));let d=u(34);return s.distanceToSquared(d)<30**2&&(d=u(-34)),{x:s.x,y:s.y,handleX:d.x,handleY:d.y,dx:f.x,dy:f.y,pixelsPerMillimeter:a*Math.max(.35,l),fieldOnLeft:d.x>r-220,fieldAbove:d.y>o-100}}const Ie=(t,e,n)=>(e[0]-t[0])*(n[1]-t[1])-(e[1]-t[1])*(n[0]-t[0]);function Ht({positions:t,triangles:e},n){const{anchor:r}=n,{u:o,v:i,n:s}=mt(n),a=N(r,s),c="normal"in n,l=c?Math.max(...r.map(Math.abs)):Math.abs(a),f=Math.max(1e-6,l*(c?4e-7:2e-7)),u=[N(r,o),N(r,i)],d=gt(n),p=[],M=new Map,_=new Map;let E=-1;const T=(m,y)=>t[m*3]*y[0]+t[m*3+1]*y[1]+t[m*3+2]*y[2],L=m=>{let y=_.get(m);return y===void 0&&(y=`${t[m*3]},${t[m*3+1]},${t[m*3+2]}`,_.set(m,y)),y},w=s.map(m=>Math.abs(m)*2e-7);for(let m=0;m<e.length;m+=3){const y=[e[m],e[m+1],e[m+2]],F=y.map(v=>T(v,s));if(F.some((v,j)=>{const B=y[j]*3,Ye=Math.abs(t[B])*w[0]+Math.abs(t[B+1])*w[1]+Math.abs(t[B+2])*w[2];return Math.abs(v-a)>Math.max(f,Ye)}))continue;const z=y.map(v=>[T(v,o),T(v,i)]),Y=Ie(...z);if(Y*d<=0)continue;Y<0&&z.reverse();const K=y.map(L),Ee=K.map((v,j)=>{const B=K[(j+1)%3];return v<B?`${v}:${B}`:`${B}:${v}`}),de=p.length;p.push({points:z,edges:Ee,offset:F[0],triangle:m/3});for(const v of Ee){const j=M.get(v);j?j.push(de):M.set(v,[de])}E===-1&&z.every((v,j)=>{const B=z[(j+1)%3];return Ie(v,B,u)>=-f*Math.hypot(B[0]-v[0],B[1]-v[1])})&&(E=de)}if(E===-1)return null;const A=new Set([E]);let I=p[E].triangle;const H=[],X=[];for(const m of A){const{points:y,edges:F,triangle:z}=p[m];I=Math.min(I,z),H.push(y),X.push(z);for(const Y of F)for(const K of M.get(Y))A.add(K)}return{paths:H,triangleIndices:X,offset:p[E].offset,epsilon:f,component:I}}function Xt(t){const e=new Map;for(const o of t)for(const[i,s]of o.entries()){const a=o[(i+1)%o.length];e.delete(`${a}:${s}`)||e.set(`${s}:${a}`,[s,a])}const n=new Map;for(const[o,i]of e.values()){const s=n.get(String(o));s?s.push(i):n.set(String(o),[i])}const r=[];for(const[o]of e.values()){if(!n.get(String(o))?.length)continue;const i=[o];let s=n.get(String(o))?.pop();for(;s&&String(s)!==String(o);)i.push(s),s=n.get(String(s))?.pop();s&&i.length>=3&&r.push(i)}return r}const Fe=(t,e,n=0)=>({shape:"rectangle",center:[0,n],centerU:!0,width:t,height:e}),W=(t,e,n)=>({shape:"circle",center:[e,n],diameter:t,centerU:e===0||void 0});function je(t,e,n,r){return[W(t,-e,n),{...W(t*.72,e+6,n+5),equalTo:0,mirrorTo:0},{...W(t*1.25,-e,r),equalTo:0},{...W(t*.8,e-6,r-5),equalTo:0,mirrorTo:2}]}const Zt="motor-mount";function Yt(t=134,e=9){return[{type:"extrude",mode:"add",plane:{axis:"XZ",offset:0},profiles:[Fe(t,72,4)],depth:12},{type:"extrude",mode:"add",plane:{axis:"XY",offset:-10},profiles:[Fe(78,64,39)],depth:14},{type:"extrude",mode:"add",plane:{cap:1},profiles:[W(48,0,44)],depth:10},{type:"extrude",mode:"cut",plane:{cap:2},profiles:[W(30,0,44)],depth:25},{type:"extrude",mode:"cut",plane:{cap:2},profiles:[W(38,0,44)],depth:3.5},{type:"extrude",mode:"cut",plane:{cap:1},profiles:je(7,28,28,60),depth:15},{type:"extrude",mode:"cut",plane:{cap:0},profiles:je(e,48,-19,26),depth:13},{type:"finish",target:0,style:"chamfer",size:7},{type:"finish",target:1,style:"fillet",size:9}]}export{yt as A,ht as B,$e as C,ze as D,vt as E,U as F,xe as G,Zt as H,Yt as I,Dt as J,dt as K,kt as L,oe as M,qt as N,Rt as O,pt as P,Nt as Q,qe as R,h as S,St as a,bt as b,ft as c,se as d,we as e,$t as f,Ot as g,Et as h,ke as i,_t as j,Ht as k,mt as l,Ze as m,Xt as n,Xe as o,Wt as p,N as q,He as r,Ft as s,jt as t,Gt as u,It as v,Mt as w,Vt as x,le as y,De as z};
