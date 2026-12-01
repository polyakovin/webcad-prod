const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/build-CseyU2B8.js","assets/STLExporter-BExu1CFc.js","assets/three.module-DHLk-87x.js","assets/BufferGeometryUtils-BLhkFWFe.js","assets/preload-helper-BXl3LOEh.js","assets/mesh-Cq_MWlSY.js","assets/length-units-BoIjDk5s.js","assets/kernel-DYl0GoBz.js"])))=>i.map(i=>d[i]);
import{S as Ge}from"./STLExporter-BExu1CFc.js";import{t as He}from"./BufferGeometryUtils-BLhkFWFe.js";import{_ as we}from"./preload-helper-BXl3LOEh.js";import{g as $e}from"./mesh-Cq_MWlSY.js";import{G as ke,M as he,b as Xe,x as Q,f as Ze,e as Ye,i as Je,aj as Ke,l as ve,ak as ae,al as j,am as Qe,B as pe,an as Pe,V as T,ao as et,ap as X,aq as Ce,h as ee,ar as Z,a8 as q,a1 as tt,c as nt}from"./three.module-DHLk-87x.js";import{L as De,l as ce}from"./length-units-BoIjDk5s.js";const Y=new WeakMap;function rt(t){return Y.get(t)}async function At(t){const e=Y.get(t);if(e)return e;const[{buildPart:n},{loadKernel:r}]=await Promise.all([we(()=>import("./build-CseyU2B8.js"),__vite__mapDeps([0,1,2,3,4,5,6])),we(()=>import("./kernel-DYl0GoBz.js"),__vite__mapDeps([7,4]))]),o=await r(),i=Y.get(t)??n(o,t);return Y.set(t,i),i}function ot(t,e=!1){const n=$e(t.mesh),r=He(n,Math.PI/5);return n.dispose(),e&&r.translate(-t.center[0],-t.center[1],-t.center[2]),r}function it(t){if(t.features){const o=rt(t.features);if(!o)throw new Error("Wait for the modeled body to finish rebuilding.");return ot(o,!0)}const[e,n,r]=t.size;return t.kind==="cylinder"?new Ze(e/2,e/2,n,64):t.kind==="sphere"?new Ye(e/2,64,32):new Je(e,n,r)}function st(t){const e=it(t),n=new Xe({color:t.color,metalness:.22,roughness:.42}),r=new he(e,n);return r.position.fromArray(t.position),r.rotation.y=Q.degToRad(t.rotation),r.visible=t.visible,r.name=t.name,r.userData.bodyId=t.id,r.updateMatrixWorld(!0),r}function Ut(t){const e=t.bodies.filter(r=>r.visible);if(e.length===0)throw new Error("No visible bodies to export. Show or create a body.");const n=new ke;try{for(const r of e)n.add(st(r));return n.updateMatrixWorld(!0),new Ge().parse(n,{binary:!1})}finally{for(const r of n.children)r instanceof he&&(r.geometry.dispose(),r.material.dispose())}}const le=["XZ","XY","YZ"],at={XZ:[0,2,1],XY:[0,1,2],YZ:[1,2,0]},Ie=[[-1,-1],[1,-1],[1,1],[-1,1]];function W(t,e){return t[0]*e[0]+t[1]*e[1]+t[2]*e[2]}function xe([t,e,n],[r,o,i]){return[e*i-n*o,n*r-t*i,t*o-e*r]}function de([t,e,n]){const r=Math.hypot(t,e,n);return[t/r,e/r,n/r]}function Oe(t){return{u:K(t,[1,0],0),v:K(t,[0,1],0),n:K(t,[0,0],1)}}function Fe(t){const e=de(t),n=de(xe(Math.hypot(e[0],e[2])>1e-7?[0,1,0]:[0,0,-1],e));return{u:n,v:xe(e,n),n:e}}function ct(t){return"plane"in t?Oe(t.plane):Fe(t.normal)}function te(t){return"plane"in t?K(t.plane,[0,0],t.sign):de(t.normal)}function lt(t){return"plane"in t?t.sign*(t.plane==="XZ"?-1:1):1}function zt(t,e){const[n,r,o]=t.anchor,[i,s,a]=te(t);return{...t,anchor:[n+i*e,r+s*e,o+a*e]}}function dt(t,e){return W(te(t),te(e))>=1-1e-8}function Tt(t,e){return dt(t,e)&&t.anchor.every((n,r)=>n===e.anchor[r])}function Lt({u:t,v:e,n},[r,o],i){return[t[0]*r+e[0]*o+n[0]*i,t[1]*r+e[1]*o+n[1]*i,t[2]*r+e[2]*o+n[2]*i]}function Bt(t){return t.axis?Oe(t.axis):Fe(t.normal)}const P=.01,u=1e4,fe=24,Se=12,ue=256;function je(t){return t.shape!=="polyline"||t.closed}function me([t,e],[n,r],[o,i]){return(n-t)*(i-e)-(r-e)*(o-t)}function ft(t,e,n,r){if([0,1].some(i=>Math.max(t[i],e[i])<Math.min(n[i],r[i])||Math.max(n[i],r[i])<Math.min(t[i],e[i])))return!1;const o=(i,s,a)=>{const c=me(i,s,a);return Math.abs(c)<1e-10?0:Math.sign(c)};return o(t,e,n)*o(t,e,r)<=0&&o(n,r,t)*o(n,r,e)<=0}function Ne(t){return t.reduce((e,n,r)=>e+me(t[0],n,t[(r+1)%t.length]),0)}function ut(t,e){const n=e?3:2;if(t.length<n||t.length>ue)return`Use ${n} to ${ue} vertices.`;if(t.some(o=>o.some(i=>!Number.isFinite(i))))return"Enter finite vertex coordinates.";const r=e?t.length:t.length-1;for(let o=0;o<r;o++){const i=t[o],s=t[(o+1)%t.length];if(Math.hypot(s[0]-i[0],s[1]-i[1])<P-1e-10)return"Separate coincident or nearly coincident vertices.";if(!e)continue;const a=t[(o+2)%t.length];if(Math.abs(me(i,s,a))<1e-10&&(s[0]-i[0])*(a[0]-s[0])+(s[1]-i[1])*(a[1]-s[1])<0)return"The contour doubles back over a segment.";for(let c=o+2;c<r;c++)if(!(o===0&&c===r-1)&&ft(i,s,t[c],t[(c+1)%t.length]))return"The contour crosses or touches itself."}if(e&&Math.abs(Ne(t))<1e-10)return"The contour must enclose an area."}function R(t){if(!t||typeof t!="object"||Array.isArray(t))throw new Error("Invalid feature data.");return t}function v(t,e,n){if(typeof t!="number"||!Number.isFinite(t)||t<e||t>n)throw new De(r=>`Enter a feature value from ${ce(e,r)} to ${ce(n,r)} ${r}.`);return t}function ne(t,e){if(typeof t!="number"||!Number.isInteger(t)||t<0||t>=e)throw new Error("A feature or constraint must refer to an earlier item.");return t}function J(t){if(t!==void 0&&typeof t!="boolean")throw new Error("Invalid sketch constraint.");return t===!0||void 0}function be(t){const e=R(t);if(!Array.isArray(e.anchor)||e.anchor.length!==3)throw new Error("Choose a planar face.");const n=u*(fe+1),r=[v(e.anchor[0],-n,n),v(e.anchor[1],-n,n),v(e.anchor[2],-n,n)];if("normal"in e){const i=e.normal;if(!Array.isArray(i)||i.length!==3||!i.every(a=>typeof a=="number"&&Number.isFinite(a))||Math.abs(Math.hypot(...i)-1)>1e-6||"plane"in e||"sign"in e)throw new Error("Invalid face normal.");const s=[i[0],i[1],i[2]];return{anchor:r,normal:s}}const o=le.find(i=>i===e.plane);if(!o||e.sign!==1&&e.sign!==-1)throw new Error("Choose a planar face.");return{plane:o,sign:e.sign,anchor:r}}function ht(t,e){const n=R(t);if(!Array.isArray(n.center)||n.center.length!==2)throw new Error("Invalid sketch center.");const r={center:[v(n.center[0],-u,u),v(n.center[1],-u,u)],centerU:J(n.centerU),centerV:J(n.centerV),mirrorTo:n.mirrorTo===void 0?void 0:ne(n.mirrorTo,e.length)};if(r.mirrorTo!==void 0&&(r.centerU||r.centerV))throw new Error("A mirrored center already has a position constraint.");if(n.shape==="rectangle")return{...r,shape:n.shape,width:v(n.width,P,u),height:v(n.height,P,u),square:J(n.square)};if(n.shape==="circle"){const o=n.equalTo===void 0?void 0:ne(n.equalTo,e.length);if(o!==void 0&&e[o].shape!=="circle")throw new Error("Equal diameter requires an earlier circle.");return{...r,shape:n.shape,diameter:v(n.diameter,P,u),equalTo:o}}if(n.shape==="polyline"){if(typeof n.closed!="boolean"||!Array.isArray(n.points)||n.points.length>ue)throw new Error("Invalid polyline.");const o=n.points.map(s=>{if(!Array.isArray(s)||s.length!==2)throw new Error("Invalid polyline vertex.");return[v(s[0],-2*u,2*u),v(s[1],-2*u,2*u)]}),i=ut(o,n.closed);if(i)throw new Error(i);return{...r,shape:n.shape,points:o,closed:n.closed}}throw new Error("Unknown sketch shape.")}function pt(t){if(t?.type!=="extrude"||t.mode!=="add")return!1;const e=t.profiles.filter(je);return e.length===1&&e[0].shape==="rectangle"}function Pt(t){if(!Array.isArray(t)||!t.length||t.length>fe)throw new Error(`A body must have 1 to ${fe} features.`);const e=[];for(const n of t){const r=R(n);if(r.type==="extrude"){if(r.mode!=="add"&&(r.mode!=="cut"||!e.length))throw new Error("Start with an additive extrusion.");const o=R(r.plane);let i;if("cap"in o){const a=ne(o.cap,e.length),c=e[a];if(c.type!=="extrude"||c.mode!=="add")throw new Error("Choose an additive extrusion face.");i={cap:a}}else if("face"in o){if(!e.length)throw new Error("Create a body before sketching on a face.");const a=J(o.join);i={face:be(o.face),...a&&{join:a}}}else{if(!le.some(a=>a===o.axis))throw new Error("Choose a sketch plane.");i={axis:o.axis,offset:v(o.offset,-u,u)}}if(!Array.isArray(r.profiles)||!r.profiles.length||r.profiles.length>Se)throw new Error(`Draw 1 to ${Se} profiles before extruding.`);const s=[];for(const a of r.profiles)s.push(ht(a,s));if(!s.some(je))throw new Error("Close at least one profile before extruding.");for(const a of mt(s))if(a.shape==="polyline")for(const[c,d]of Re(a))v(c,-u,u),v(d,-u,u);e.push({type:"extrude",mode:r.mode,plane:i,profiles:s,depth:v(r.depth,P,u)})}else if(r.type==="face-extrude"){if(!e.length)throw new Error("Create a body before extruding its face.");const o=v(r.depth,-u,u);if(Math.abs(o)<P)throw new De(i=>`Enter a depth of at least ${ce(P,i)} ${i}.`);e.push({type:"face-extrude",face:be(r.face),depth:o})}else if(r.type==="finish"){const o=ne(r.target,e.length),i=e[o];if(!pt(i))throw new Error("Choose a rectangular extrusion.");if(r.style!=="chamfer"&&r.style!=="fillet")throw new Error("Choose a chamfer or fillet.");const s=We(e,i.plane).axis;let a;if(r.edge!==void 0){if(!s)throw new Error("Choose a valid rectangular edge.");const c=R(r.edge),d=le.find(l=>l===c.plane);if(!d||typeof c.corner!="number"||!Number.isInteger(c.corner)||!Ie[c.corner])throw new Error("Choose a valid rectangular edge.");a={plane:d,corner:c.corner}}if(e.some(c=>c.type==="finish"&&c.target===o&&(c.edge?.plane??s)===(a?.plane??s)&&(!a||!c.edge||c.edge.corner===a.corner)))throw new Error("An edge can have only one finish.");e.push({type:"finish",target:o,style:r.style,size:v(r.size,P,u),...a&&{edge:a}})}else throw new Error("Unknown modeling feature.")}return e}function We(t,e){if("axis"in e)return e;if("face"in e){if("normal"in e.face)return{normal:e.face.normal,offset:W(e.face.anchor,te(e.face))};const{plane:o,anchor:i,sign:s}=e.face;return{axis:o,offset:i[at[o][2]],...s<0&&{sign:-1}}}const n=t[e.cap];if(n?.type!=="extrude"||n.mode!=="add")throw new Error("Choose an additive extrusion face.");const r=We(t,n.plane);return{...r,offset:r.offset+n.depth*(r.sign??1)}}function mt(t){const e=[];for(const n of t){const r=n.mirrorTo===void 0?void 0:e[n.mirrorTo],[o,i]=n.center,s=r?[-r.center[0],r.center[1]]:[n.centerU?0:o,n.centerV?0:i];if(n.shape==="rectangle")e.push({...n,center:s,height:n.square?n.width:n.height});else if(n.shape==="circle"){const a=n.equalTo===void 0?void 0:e[n.equalTo];e.push({...n,center:s,diameter:a?.shape==="circle"?a.diameter:n.diameter})}else e.push({...n,center:s})}return e}function K(t,[e,n],r){return t==="XZ"?[e,r,n]:t==="YZ"?[r,e,n]:[e,n,r]}function Re(t,e=[]){const[n,r]=t.center;if(t.shape==="polyline")return t.points.map(([s,a])=>[s+n,a+r]);if(t.shape==="circle")return Array.from({length:80},(s,a)=>{const c=a*Math.PI/40;return[n+t.diameter*.5*Math.cos(c),r+t.diameter*.5*Math.sin(c)]});const o=t.width/2,i=t.height/2;return Ie.flatMap(([s,a],c)=>{const d=e.find(h=>!h.edge||h.edge.corner===c);if(!d)return[[n+s*o,r+a*i]];const l=d.size;if(l>=Math.min(o,i))throw new Error("The edge finish must be smaller than half the shorter side.");const m=d.style==="fillet"?12:1;return Array.from({length:m+1},(h,x)=>{const C=(c+2+x/m)*Math.PI/2;return[n+s*(o-l)+Math.cos(C)*l,r+a*(i-l)+Math.sin(C)*l]})})}function Ct(t,e){const n=Re(t,e);return t.shape==="polyline"&&Ne(n)<0?n.reverse():n}const Ee=new pe,H=new T;class gt extends Ke{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],n=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],r=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(r),this.setAttribute("position",new ve(e,3)),this.setAttribute("uv",new ve(n,2))}applyMatrix4(e){const n=this.attributes.instanceStart,r=this.attributes.instanceEnd;return n!==void 0&&(n.applyMatrix4(e),r.applyMatrix4(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let n;e instanceof Float32Array?n=e:Array.isArray(e)&&(n=new Float32Array(e));const r=new ae(n,6,1);return this.setAttribute("instanceStart",new j(r,3,0)),this.setAttribute("instanceEnd",new j(r,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let n;e instanceof Float32Array?n=e:Array.isArray(e)&&(n=new Float32Array(e));const r=new ae(n,6,1);return this.setAttribute("instanceColorStart",new j(r,3,0)),this.setAttribute("instanceColorEnd",new j(r,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new Qe(e.geometry)),this}fromLineSegments(e){const n=e.geometry;return this.setPositions(n.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pe);const e=this.attributes.instanceStart,n=this.attributes.instanceEnd;e!==void 0&&n!==void 0&&(this.boundingBox.setFromBufferAttribute(e),Ee.setFromBufferAttribute(n),this.boundingBox.union(Ee))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pe),this.boundingBox===null&&this.computeBoundingBox();const e=this.attributes.instanceStart,n=this.attributes.instanceEnd;if(e!==void 0&&n!==void 0){const r=this.boundingSphere.center;this.boundingBox.getCenter(r);let o=0;for(let i=0,s=e.count;i<s;i++)H.fromBufferAttribute(e,i),o=Math.max(o,r.distanceToSquared(H)),H.fromBufferAttribute(n,i),o=Math.max(o,r.distanceToSquared(H));this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}Z.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new ee(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};X.line={uniforms:Ce.merge([Z.common,Z.fog,Z.line]),vertexShader:`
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
		`};class yt extends et{constructor(e){super({type:"LineMaterial",uniforms:Ce.clone(X.line.uniforms),vertexShader:X.line.vertexShader,fragmentShader:X.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const oe=new q,_e=new T,Me=new T,g=new q,y=new q,E=new q,ie=new T,se=new nt,w=new tt,Ae=new T,$=new pe,k=new Pe,_=new q;let M,I;function Ue(t,e,n){return _.set(0,0,-e,1).applyMatrix4(t.projectionMatrix),_.multiplyScalar(1/_.w),_.x=I/n.width,_.y=I/n.height,_.applyMatrix4(t.projectionMatrixInverse),_.multiplyScalar(1/_.w),Math.abs(Math.max(_.x,_.y))}function wt(t,e){const n=t.matrixWorld,r=t.geometry,o=r.attributes.instanceStart,i=r.attributes.instanceEnd,s=Math.min(r.instanceCount,o.count);for(let a=0,c=s;a<c;a++){w.start.fromBufferAttribute(o,a),w.end.fromBufferAttribute(i,a),w.applyMatrix4(n);const d=new T,l=new T;M.distanceSqToSegment(w.start,w.end,l,d),l.distanceTo(d)<I*.5&&e.push({point:l,pointOnLine:d,distance:M.origin.distanceTo(l),object:t,face:null,faceIndex:a,uv:null,uv1:null})}}function vt(t,e,n){const r=e.projectionMatrix,i=t.material.resolution,s=t.matrixWorld,a=t.geometry,c=a.attributes.instanceStart,d=a.attributes.instanceEnd,l=Math.min(a.instanceCount,c.count),m=-e.near;M.at(1,E),E.w=1,E.applyMatrix4(e.matrixWorldInverse),E.applyMatrix4(r),E.multiplyScalar(1/E.w),E.x*=i.x/2,E.y*=i.y/2,E.z=0,ie.copy(E),se.multiplyMatrices(e.matrixWorldInverse,s);for(let h=0,x=l;h<x;h++){if(g.fromBufferAttribute(c,h),y.fromBufferAttribute(d,h),g.w=1,y.w=1,g.applyMatrix4(se),y.applyMatrix4(se),g.z>m&&y.z>m)continue;if(g.z>m){const U=g.z-y.z,p=(g.z-m)/U;g.lerp(y,p)}else if(y.z>m){const U=y.z-g.z,p=(y.z-m)/U;y.lerp(g,p)}g.applyMatrix4(r),y.applyMatrix4(r),g.multiplyScalar(1/g.w),y.multiplyScalar(1/y.w),g.x*=i.x/2,g.y*=i.y/2,y.x*=i.x/2,y.y*=i.y/2,w.start.copy(g),w.start.z=0,w.end.copy(y),w.end.z=0;const A=w.closestPointToPointParameter(ie,!0);w.at(A,Ae);const O=Q.lerp(g.z,y.z,A),V=O>=-1&&O<=1,N=ie.distanceTo(Ae)<I*.5;if(V&&N){w.start.fromBufferAttribute(c,h),w.end.fromBufferAttribute(d,h),w.start.applyMatrix4(s),w.end.applyMatrix4(s);const U=new T,p=new T;M.distanceSqToSegment(w.start,w.end,p,U),n.push({point:p,pointOnLine:U,distance:M.origin.distanceTo(p),object:t,face:null,faceIndex:h,uv:null,uv1:null})}}}class Dt extends he{constructor(e=new gt,n=new yt({color:Math.random()*16777215})){super(e,n),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const e=this.geometry,n=e.attributes.instanceStart,r=e.attributes.instanceEnd,o=new Float32Array(2*n.count);for(let s=0,a=0,c=n.count;s<c;s++,a+=2)_e.fromBufferAttribute(n,s),Me.fromBufferAttribute(r,s),o[a]=a===0?0:o[a-1],o[a+1]=o[a]+_e.distanceTo(Me);const i=new ae(o,2,1);return e.setAttribute("instanceDistanceStart",new j(i,1,0)),e.setAttribute("instanceDistanceEnd",new j(i,1,1)),this}raycast(e,n){const r=this.material.worldUnits,o=e.camera;o===null&&!r&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');const i=e.params.Line2!==void 0&&e.params.Line2.threshold||0;M=e.ray;const s=this.matrixWorld,a=this.geometry,c=this.material;I=c.linewidth+i,a.boundingSphere===null&&a.computeBoundingSphere(),k.copy(a.boundingSphere).applyMatrix4(s);let d;if(r)d=I*.5;else{const m=Math.max(o.near,k.distanceToPoint(M.origin));d=Ue(o,m,c.resolution)}if(k.radius+=d,M.intersectsSphere(k)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),$.copy(a.boundingBox).applyMatrix4(s);let l;if(r)l=I*.5;else{const m=Math.max(o.near,$.distanceToPoint(M.origin));l=Ue(o,m,c.resolution)}$.expandByScalar(l),M.intersectsBox($)!==!1&&(r?wt(this,n):vt(this,o,n))}onBeforeRender(e){const n=this.material.uniforms;n&&n.resolution&&(e.getViewport(oe),this.material.uniforms.resolution.value.set(oe.z,oe.w))}}function ze(t,e,n,r){const o=t.clone().project(e);return new ee((o.x+1)*n/2,(1-o.y)*r/2)}function It(t,e,n,r,o,i=!1){if(r<=0||o<=0)return null;const s=ze(t,n,r,o);if(!i&&(s.x<0||s.y<0||s.x>r||s.y>o))return null;const a=o*n.zoom/(n.top-n.bottom),c=ze(t.clone().addScaledVector(e,1/a),n,r,o).sub(s),d=c.length(),l=d<.1?new ee(0,-1):c.divideScalar(d),m=x=>new ee(Q.clamp(s.x+l.x*x,24,r-24),Q.clamp(s.y+l.y*x,24,o-24));let h=m(34);return s.distanceToSquared(h)<30**2&&(h=m(-34)),{x:s.x,y:s.y,handleX:h.x,handleY:h.y,dx:l.x,dy:l.y,pixelsPerMillimeter:a*Math.max(.35,d),fieldOnLeft:h.x>r-220,fieldAbove:h.y>o-100}}const Te=(t,e,n)=>(e[0]-t[0])*(n[1]-t[1])-(e[1]-t[1])*(n[0]-t[0]);function Ot({positions:t,triangles:e},n){const{anchor:r}=n,{u:o,v:i,n:s}=ct(n),a=W(r,s),c="normal"in n,d=c?Math.max(...r.map(Math.abs)):Math.abs(a),l=Math.max(1e-6,d*(c?4e-7:2e-7)),m=[W(r,o),W(r,i)],h=lt(n),x=[],C=new Map;let A=-1;const O=(p,S)=>t[p*3]*S[0]+t[p*3+1]*S[1]+t[p*3+2]*S[2];for(let p=0;p<e.length;p+=3){const S=[e[p],e[p+1],e[p+2]],L=S.map(f=>O(f,s));if(L.some(f=>Math.abs(f-a)>l))continue;const B=S.map(f=>[O(f,o),O(f,i)]),F=Te(...B);if(F*h<=0)continue;if(c){const[f,z,b]=B,ge=L[1]-L[0],ye=L[2]-L[0],qe=(ge*(b[1]-f[1])-ye*(z[1]-f[1]))/F,Ve=((z[0]-f[0])*ye-(b[0]-f[0])*ge)/F;if(Math.hypot(qe,Ve)>.001)continue}F<0&&B.reverse();const G=S.map((f,z)=>{const b=S[(z+1)%3];return f<b?`${f}:${b}`:`${b}:${f}`}),re=x.length;x.push({points:B,edges:G,offset:L[0],triangle:p/3});for(const f of G){const z=C.get(f);z?z.push(re):C.set(f,[re])}A===-1&&B.every((f,z)=>{const b=B[(z+1)%3];return Te(f,b,m)>=-l*Math.hypot(b[0]-f[0],b[1]-f[1])})&&(A=re)}if(A===-1)return null;const V=new Set([A]);let N=x[A].triangle;const U=[];for(const p of V){const{points:S,edges:L,triangle:B}=x[p];N=Math.min(N,B),U.push(S);for(const F of L)for(const G of C.get(F))V.add(G)}return{paths:U,offset:x[A].offset,epsilon:l,component:N}}function Ft(t){const e=new Map;for(const o of t)for(const[i,s]of o.entries()){const a=o[(i+1)%o.length];e.delete(`${a}:${s}`)||e.set(`${s}:${a}`,[s,a])}const n=new Map;for(const[o,i]of e.values()){const s=n.get(String(o));s?s.push(i):n.set(String(o),[i])}const r=[];for(const[o]of e.values()){if(!n.get(String(o))?.length)continue;const i=[o];let s=n.get(String(o))?.pop();for(;s&&String(s)!==String(o);)i.push(s),s=n.get(String(s))?.pop();s&&i.length>=3&&r.push(i)}return r}const Le=(t,e,n=0)=>({shape:"rectangle",center:[0,n],centerU:!0,width:t,height:e}),D=(t,e,n)=>({shape:"circle",center:[e,n],diameter:t,centerU:e===0||void 0});function Be(t,e,n,r){return[D(t,-e,n),{...D(t*.72,e+6,n+5),equalTo:0,mirrorTo:0},{...D(t*1.25,-e,r),equalTo:0},{...D(t*.8,e-6,r-5),equalTo:0,mirrorTo:2}]}const jt="motor-mount";function Nt(t=134,e=9){return[{type:"extrude",mode:"add",plane:{axis:"XZ",offset:0},profiles:[Le(t,72,4)],depth:12},{type:"extrude",mode:"add",plane:{axis:"XY",offset:-10},profiles:[Le(78,64,39)],depth:14},{type:"extrude",mode:"add",plane:{cap:1},profiles:[D(48,0,44)],depth:10},{type:"extrude",mode:"cut",plane:{cap:2},profiles:[D(30,0,44)],depth:25},{type:"extrude",mode:"cut",plane:{cap:2},profiles:[D(38,0,44)],depth:3.5},{type:"extrude",mode:"cut",plane:{cap:1},profiles:Be(7,28,28,60),depth:15},{type:"extrude",mode:"cut",plane:{cap:0},profiles:Be(e,48,-19,26),depth:13},{type:"finish",target:0,style:"chamfer",size:7},{type:"finish",target:1,style:"fillet",size:9}]}export{ut as A,P as B,Ie as C,ue as D,jt as E,Nt as F,Ut as G,ot as H,Ct as I,Bt as J,Oe as K,Dt as L,fe as M,u as N,at as P,pt as a,mt as b,rt as c,K as d,le as e,At as f,gt as g,yt as h,je as i,Ot as j,lt as k,ct as l,Lt as m,Ft as n,Re as o,Pt as p,W as q,We as r,Tt as s,It as t,zt as u,te as v,ze as w,dt as x,st as y,Se as z};
