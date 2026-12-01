const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/build-CfBJxSPi.js","assets/STLExporter-BExu1CFc.js","assets/three.module-DHLk-87x.js","assets/BufferGeometryUtils-BLhkFWFe.js","assets/preload-helper-BXl3LOEh.js","assets/mesh-Cq_MWlSY.js","assets/length-units-BoIjDk5s.js","assets/kernel-DYl0GoBz.js"])))=>i.map(i=>d[i]);
import{S as He}from"./STLExporter-BExu1CFc.js";import{t as ke}from"./BufferGeometryUtils-BLhkFWFe.js";import{_ as Se}from"./preload-helper-BXl3LOEh.js";import{g as Xe}from"./mesh-Cq_MWlSY.js";import{G as Ze,M as me,b as Ye,x as Q,f as Ke,e as Je,i as Qe,aj as et,l as be,ak as le,al as O,am as tt,B as ge,an as Ie,V as T,ao as nt,ap as X,aq as Oe,h as ee,ar as Z,a8 as R,a1 as rt,c as ot}from"./three.module-DHLk-87x.js";import{L as Fe,l as de}from"./length-units-BoIjDk5s.js";const Y=new WeakMap;function it(t){return Y.get(t)}async function zt(t){const e=Y.get(t);if(e)return e;const[{buildPart:n},{loadKernel:r}]=await Promise.all([Se(()=>import("./build-CfBJxSPi.js"),__vite__mapDeps([0,1,2,3,4,5,6])),Se(()=>import("./kernel-DYl0GoBz.js"),__vite__mapDeps([7,4]))]),o=await r(),i=Y.get(t)??n(o,t);return Y.set(t,i),i}function st(t,e=!1){const n=Xe(t.mesh),r=ke(n,Math.PI/5);return n.dispose(),e&&r.translate(-t.center[0],-t.center[1],-t.center[2]),r}function at(t){if(t.features){const o=it(t.features);if(!o)throw new Error("Wait for the modeled body to finish rebuilding.");return st(o,!0)}const[e,n,r]=t.size;return t.kind==="cylinder"?new Ke(e/2,e/2,n,64):t.kind==="sphere"?new Je(e/2,64,32):new Qe(e,n,r)}function ct(t){const e=at(t),n=new Ye({color:t.color,metalness:.22,roughness:.42}),r=new me(e,n);return r.position.fromArray(t.position),r.rotation.y=Q.degToRad(t.rotation),r.visible=t.visible,r.name=t.name,r.userData.bodyId=t.id,r.updateMatrixWorld(!0),r}function Tt(t){const e=t.bodies.filter(r=>r.visible);if(e.length===0)throw new Error("No visible bodies to export. Show or create a body.");const n=new Ze;try{for(const r of e)n.add(ct(r));return n.updateMatrixWorld(!0),new He().parse(n,{binary:!1})}finally{for(const r of n.children)r instanceof me&&(r.geometry.dispose(),r.material.dispose())}}const fe=["XZ","XY","YZ"],lt={XZ:[0,2,1],XY:[0,1,2],YZ:[1,2,0]},je=[[-1,-1],[1,-1],[1,1],[-1,1]];function N(t,e){return t[0]*e[0]+t[1]*e[1]+t[2]*e[2]}function Ee([t,e,n],[r,o,i]){return[e*i-n*o,n*r-t*i,t*o-e*r]}function ue([t,e,n]){const r=Math.hypot(t,e,n);return[t/r,e/r,n/r]}function Ne(t){return{u:J(t,[1,0],0),v:J(t,[0,1],0),n:J(t,[0,0],1)}}function We(t){const e=ue(t),n=ue(Ee(Math.hypot(e[0],e[2])>1e-7?[0,1,0]:[0,0,-1],e));return{u:n,v:Ee(e,n),n:e}}function dt(t){return"plane"in t?Ne(t.plane):We(t.normal)}function te(t){return"plane"in t?J(t.plane,[0,0],t.sign):ue(t.normal)}function ft(t){return"plane"in t?t.sign*(t.plane==="XZ"?-1:1):1}function Lt(t,e){const[n,r,o]=t.anchor,[i,s,a]=te(t);return{...t,anchor:[n+i*e,r+s*e,o+a*e]}}function ut(t,e){return N(te(t),te(e))>=1-1e-8}function Bt(t,e){return ut(t,e)&&t.anchor.every((n,r)=>n===e.anchor[r])}function Pt({u:t,v:e,n},[r,o],i){return[t[0]*r+e[0]*o+n[0]*i,t[1]*r+e[1]*o+n[1]*i,t[2]*r+e[2]*o+n[2]*i]}function Ct(t){return t.axis?Ne(t.axis):We(t.normal)}const P=.01,f=1e4,he=24,Me=12,pe=256;function Re(t){return t.shape!=="polyline"||t.closed}function ye([t,e],[n,r],[o,i]){return(n-t)*(i-e)-(r-e)*(o-t)}function ht(t,e,n,r){if([0,1].some(i=>Math.max(t[i],e[i])<Math.min(n[i],r[i])||Math.max(n[i],r[i])<Math.min(t[i],e[i])))return!1;const o=(i,s,a)=>{const c=ye(i,s,a);return Math.abs(c)<1e-10?0:Math.sign(c)};return o(t,e,n)*o(t,e,r)<=0&&o(n,r,t)*o(n,r,e)<=0}function qe(t){return t.reduce((e,n,r)=>e+ye(t[0],n,t[(r+1)%t.length]),0)}function pt(t,e){const n=e?3:2;if(t.length<n||t.length>pe)return`Use ${n} to ${pe} vertices.`;if(t.some(o=>o.some(i=>!Number.isFinite(i))))return"Enter finite vertex coordinates.";const r=e?t.length:t.length-1;for(let o=0;o<r;o++){const i=t[o],s=t[(o+1)%t.length];if(Math.hypot(s[0]-i[0],s[1]-i[1])<P-1e-10)return"Separate coincident or nearly coincident vertices.";if(!e)continue;const a=t[(o+2)%t.length];if(Math.abs(ye(i,s,a))<1e-10&&(s[0]-i[0])*(a[0]-s[0])+(s[1]-i[1])*(a[1]-s[1])<0)return"The contour doubles back over a segment.";for(let c=o+2;c<r;c++)if(!(o===0&&c===r-1)&&ht(i,s,t[c],t[(c+1)%t.length]))return"The contour crosses or touches itself."}if(e&&Math.abs(qe(t))<1e-10)return"The contour must enclose an area."}function W(t){if(!t||typeof t!="object"||Array.isArray(t))throw new Error("Invalid feature data.");return t}function v(t,e,n){if(typeof t!="number"||!Number.isFinite(t)||t<e||t>n)throw new Fe(r=>`Enter a feature value from ${de(e,r)} to ${de(n,r)} ${r}.`);return t}function ne(t,e){if(typeof t!="number"||!Number.isInteger(t)||t<0||t>=e)throw new Error("A feature or constraint must refer to an earlier item.");return t}function K(t){if(t!==void 0&&typeof t!="boolean")throw new Error("Invalid sketch constraint.");return t===!0||void 0}function _e(t){const e=W(t);if(!Array.isArray(e.anchor)||e.anchor.length!==3)throw new Error("Choose a planar face.");const n=f*(he+1),r=[v(e.anchor[0],-n,n),v(e.anchor[1],-n,n),v(e.anchor[2],-n,n)];if("normal"in e){const i=e.normal;if(!Array.isArray(i)||i.length!==3||!i.every(a=>typeof a=="number"&&Number.isFinite(a))||Math.abs(Math.hypot(...i)-1)>1e-6||"plane"in e||"sign"in e)throw new Error("Invalid face normal.");const s=[i[0],i[1],i[2]];return{anchor:r,normal:s}}const o=fe.find(i=>i===e.plane);if(!o||e.sign!==1&&e.sign!==-1)throw new Error("Choose a planar face.");return{plane:o,sign:e.sign,anchor:r}}function mt(t,e){const n=W(t);if(!Array.isArray(n.center)||n.center.length!==2)throw new Error("Invalid sketch center.");const r={center:[v(n.center[0],-f,f),v(n.center[1],-f,f)],centerU:K(n.centerU),centerV:K(n.centerV),mirrorTo:n.mirrorTo===void 0?void 0:ne(n.mirrorTo,e.length)};if(r.mirrorTo!==void 0&&(r.centerU||r.centerV))throw new Error("A mirrored center already has a position constraint.");if(n.shape==="rectangle")return{...r,shape:n.shape,width:v(n.width,P,f),height:v(n.height,P,f),square:K(n.square)};if(n.shape==="circle"){const o=n.equalTo===void 0?void 0:ne(n.equalTo,e.length);if(o!==void 0&&e[o].shape!=="circle")throw new Error("Equal diameter requires an earlier circle.");return{...r,shape:n.shape,diameter:v(n.diameter,P,f),equalTo:o}}if(n.shape==="polyline"){if(typeof n.closed!="boolean"||!Array.isArray(n.points)||n.points.length>pe)throw new Error("Invalid polyline.");const o=n.points.map(s=>{if(!Array.isArray(s)||s.length!==2)throw new Error("Invalid polyline vertex.");return[v(s[0],-2*f,2*f),v(s[1],-2*f,2*f)]}),i=pt(o,n.closed);if(i)throw new Error(i);return{...r,shape:n.shape,points:o,closed:n.closed}}throw new Error("Unknown sketch shape.")}function gt(t){if(t?.type!=="extrude"||t.mode!=="add")return!1;const e=t.profiles.filter(Re);return e.length===1&&e[0].shape==="rectangle"}function Dt(t){if(!Array.isArray(t)||!t.length||t.length>he)throw new Error(`A body must have 1 to ${he} features.`);const e=[];for(const n of t){const r=W(n);if(r.type==="extrude"){if(r.mode!=="add"&&(r.mode!=="cut"||!e.length))throw new Error("Start with an additive extrusion.");const o=W(r.plane);let i;if("cap"in o){const a=ne(o.cap,e.length),c=e[a];if(c.type!=="extrude"||c.mode!=="add")throw new Error("Choose an additive extrusion face.");i={cap:a}}else if("face"in o){if(!e.length)throw new Error("Create a body before sketching on a face.");const a=K(o.join);i={face:_e(o.face),...a&&{join:a}}}else{if(!fe.some(a=>a===o.axis))throw new Error("Choose a sketch plane.");i={axis:o.axis,offset:v(o.offset,-f,f)}}if(!Array.isArray(r.profiles)||!r.profiles.length||r.profiles.length>Me)throw new Error(`Draw 1 to ${Me} profiles before extruding.`);const s=[];for(const a of r.profiles)s.push(mt(a,s));if(!s.some(Re))throw new Error("Close at least one profile before extruding.");for(const a of yt(s))if(a.shape==="polyline")for(const[c,d]of Ge(a))v(c,-f,f),v(d,-f,f);e.push({type:"extrude",mode:r.mode,plane:i,profiles:s,depth:v(r.depth,P,f)})}else if(r.type==="face-extrude"){if(!e.length)throw new Error("Create a body before extruding its face.");const o=v(r.depth,-f,f);if(Math.abs(o)<P)throw new Fe(i=>`Enter a depth of at least ${de(P,i)} ${i}.`);e.push({type:"face-extrude",face:_e(r.face),depth:o})}else if(r.type==="finish"){const o=ne(r.target,e.length),i=e[o];if(!gt(i))throw new Error("Choose a rectangular extrusion.");if(r.style!=="chamfer"&&r.style!=="fillet")throw new Error("Choose a chamfer or fillet.");const s=Ve(e,i.plane).axis;let a;if(r.edge!==void 0){if(!s)throw new Error("Choose a valid rectangular edge.");const c=W(r.edge),d=fe.find(l=>l===c.plane);if(!d||typeof c.corner!="number"||!Number.isInteger(c.corner)||!je[c.corner])throw new Error("Choose a valid rectangular edge.");a={plane:d,corner:c.corner}}if(e.some(c=>c.type==="finish"&&c.target===o&&(c.edge?.plane??s)===(a?.plane??s)&&(!a||!c.edge||c.edge.corner===a.corner)))throw new Error("An edge can have only one finish.");e.push({type:"finish",target:o,style:r.style,size:v(r.size,P,f),...a&&{edge:a}})}else throw new Error("Unknown modeling feature.")}return e}function Ve(t,e){if("axis"in e)return e;if("face"in e){if("normal"in e.face)return{normal:e.face.normal,offset:N(e.face.anchor,te(e.face))};const{plane:o,anchor:i,sign:s}=e.face;return{axis:o,offset:i[lt[o][2]],...s<0&&{sign:-1}}}const n=t[e.cap];if(n?.type!=="extrude"||n.mode!=="add")throw new Error("Choose an additive extrusion face.");const r=Ve(t,n.plane);return{...r,offset:r.offset+n.depth*(r.sign??1)}}function yt(t){const e=[];for(const n of t){const r=n.mirrorTo===void 0?void 0:e[n.mirrorTo],[o,i]=n.center,s=r?[-r.center[0],r.center[1]]:[n.centerU?0:o,n.centerV?0:i];if(n.shape==="rectangle")e.push({...n,center:s,height:n.square?n.width:n.height});else if(n.shape==="circle"){const a=n.equalTo===void 0?void 0:e[n.equalTo];e.push({...n,center:s,diameter:a?.shape==="circle"?a.diameter:n.diameter})}else e.push({...n,center:s})}return e}function J(t,[e,n],r){return t==="XZ"?[e,r,n]:t==="YZ"?[r,e,n]:[e,n,r]}function Ge(t,e=[]){const[n,r]=t.center;if(t.shape==="polyline")return t.points.map(([s,a])=>[s+n,a+r]);if(t.shape==="circle")return Array.from({length:80},(s,a)=>{const c=a*Math.PI/40;return[n+t.diameter*.5*Math.cos(c),r+t.diameter*.5*Math.sin(c)]});const o=t.width/2,i=t.height/2;return je.flatMap(([s,a],c)=>{const d=e.find(u=>!u.edge||u.edge.corner===c);if(!d)return[[n+s*o,r+a*i]];const l=d.size;if(l>=Math.min(o,i))throw new Error("The edge finish must be smaller than half the shorter side.");const p=d.style==="fillet"?12:1;return Array.from({length:p+1},(u,S)=>{const C=(c+2+S/p)*Math.PI/2;return[n+s*(o-l)+Math.cos(C)*l,r+a*(i-l)+Math.sin(C)*l]})})}function It(t,e){const n=Ge(t,e);return t.shape==="polyline"&&qe(n)<0?n.reverse():n}const Ae=new ge,$=new T;class wt extends et{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],n=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],r=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(r),this.setAttribute("position",new be(e,3)),this.setAttribute("uv",new be(n,2))}applyMatrix4(e){const n=this.attributes.instanceStart,r=this.attributes.instanceEnd;return n!==void 0&&(n.applyMatrix4(e),r.applyMatrix4(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let n;e instanceof Float32Array?n=e:Array.isArray(e)&&(n=new Float32Array(e));const r=new le(n,6,1);return this.setAttribute("instanceStart",new O(r,3,0)),this.setAttribute("instanceEnd",new O(r,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let n;e instanceof Float32Array?n=e:Array.isArray(e)&&(n=new Float32Array(e));const r=new le(n,6,1);return this.setAttribute("instanceColorStart",new O(r,3,0)),this.setAttribute("instanceColorEnd",new O(r,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new tt(e.geometry)),this}fromLineSegments(e){const n=e.geometry;return this.setPositions(n.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ge);const e=this.attributes.instanceStart,n=this.attributes.instanceEnd;e!==void 0&&n!==void 0&&(this.boundingBox.setFromBufferAttribute(e),Ae.setFromBufferAttribute(n),this.boundingBox.union(Ae))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ie),this.boundingBox===null&&this.computeBoundingBox();const e=this.attributes.instanceStart,n=this.attributes.instanceEnd;if(e!==void 0&&n!==void 0){const r=this.boundingSphere.center;this.boundingBox.getCenter(r);let o=0;for(let i=0,s=e.count;i<s;i++)$.fromBufferAttribute(e,i),o=Math.max(o,r.distanceToSquared($)),$.fromBufferAttribute(n,i),o=Math.max(o,r.distanceToSquared($));this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}Z.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new ee(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};X.line={uniforms:Oe.merge([Z.common,Z.fog,Z.line]),vertexShader:`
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
		`};class vt extends nt{constructor(e){super({type:"LineMaterial",uniforms:Oe.clone(X.line.uniforms),vertexShader:X.line.vertexShader,fragmentShader:X.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const se=new R,Ue=new T,ze=new T,g=new R,y=new R,_=new R,ae=new T,ce=new ot,w=new rt,Te=new T,H=new ge,k=new Ie,A=new R;let U,I;function Le(t,e,n){return A.set(0,0,-e,1).applyMatrix4(t.projectionMatrix),A.multiplyScalar(1/A.w),A.x=I/n.width,A.y=I/n.height,A.applyMatrix4(t.projectionMatrixInverse),A.multiplyScalar(1/A.w),Math.abs(Math.max(A.x,A.y))}function xt(t,e){const n=t.matrixWorld,r=t.geometry,o=r.attributes.instanceStart,i=r.attributes.instanceEnd,s=Math.min(r.instanceCount,o.count);for(let a=0,c=s;a<c;a++){w.start.fromBufferAttribute(o,a),w.end.fromBufferAttribute(i,a),w.applyMatrix4(n);const d=new T,l=new T;U.distanceSqToSegment(w.start,w.end,l,d),l.distanceTo(d)<I*.5&&e.push({point:l,pointOnLine:d,distance:U.origin.distanceTo(l),object:t,face:null,faceIndex:a,uv:null,uv1:null})}}function St(t,e,n){const r=e.projectionMatrix,i=t.material.resolution,s=t.matrixWorld,a=t.geometry,c=a.attributes.instanceStart,d=a.attributes.instanceEnd,l=Math.min(a.instanceCount,c.count),p=-e.near;U.at(1,_),_.w=1,_.applyMatrix4(e.matrixWorldInverse),_.applyMatrix4(r),_.multiplyScalar(1/_.w),_.x*=i.x/2,_.y*=i.y/2,_.z=0,ae.copy(_),ce.multiplyMatrices(e.matrixWorldInverse,s);for(let u=0,S=l;u<S;u++){if(g.fromBufferAttribute(c,u),y.fromBufferAttribute(d,u),g.w=1,y.w=1,g.applyMatrix4(ce),y.applyMatrix4(ce),g.z>p&&y.z>p)continue;if(g.z>p){const E=g.z-y.z,M=(g.z-p)/E;g.lerp(y,M)}else if(y.z>p){const E=y.z-g.z,M=(y.z-p)/E;y.lerp(g,M)}g.applyMatrix4(r),y.applyMatrix4(r),g.multiplyScalar(1/g.w),y.multiplyScalar(1/y.w),g.x*=i.x/2,g.y*=i.y/2,y.x*=i.x/2,y.y*=i.y/2,w.start.copy(g),w.start.z=0,w.end.copy(y),w.end.z=0;const F=w.closestPointToPointParameter(ae,!0);w.at(F,Te);const z=Q.lerp(g.z,y.z,F),j=z>=-1&&z<=1,re=ae.distanceTo(Te)<I*.5;if(j&&re){w.start.fromBufferAttribute(c,u),w.end.fromBufferAttribute(d,u),w.start.applyMatrix4(s),w.end.applyMatrix4(s);const E=new T,M=new T;U.distanceSqToSegment(w.start,w.end,M,E),n.push({point:M,pointOnLine:E,distance:U.origin.distanceTo(M),object:t,face:null,faceIndex:u,uv:null,uv1:null})}}}class Ot extends me{constructor(e=new wt,n=new vt({color:Math.random()*16777215})){super(e,n),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const e=this.geometry,n=e.attributes.instanceStart,r=e.attributes.instanceEnd,o=new Float32Array(2*n.count);for(let s=0,a=0,c=n.count;s<c;s++,a+=2)Ue.fromBufferAttribute(n,s),ze.fromBufferAttribute(r,s),o[a]=a===0?0:o[a-1],o[a+1]=o[a]+Ue.distanceTo(ze);const i=new le(o,2,1);return e.setAttribute("instanceDistanceStart",new O(i,1,0)),e.setAttribute("instanceDistanceEnd",new O(i,1,1)),this}raycast(e,n){const r=this.material.worldUnits,o=e.camera;o===null&&!r&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');const i=e.params.Line2!==void 0&&e.params.Line2.threshold||0;U=e.ray;const s=this.matrixWorld,a=this.geometry,c=this.material;I=c.linewidth+i,a.boundingSphere===null&&a.computeBoundingSphere(),k.copy(a.boundingSphere).applyMatrix4(s);let d;if(r)d=I*.5;else{const p=Math.max(o.near,k.distanceToPoint(U.origin));d=Le(o,p,c.resolution)}if(k.radius+=d,U.intersectsSphere(k)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),H.copy(a.boundingBox).applyMatrix4(s);let l;if(r)l=I*.5;else{const p=Math.max(o.near,H.distanceToPoint(U.origin));l=Le(o,p,c.resolution)}H.expandByScalar(l),U.intersectsBox(H)!==!1&&(r?xt(this,n):St(this,o,n))}onBeforeRender(e){const n=this.material.uniforms;n&&n.resolution&&(e.getViewport(se),this.material.uniforms.resolution.value.set(se.z,se.w))}}function Be(t,e,n,r){const o=t.clone().project(e);return new ee((o.x+1)*n/2,(1-o.y)*r/2)}function Ft(t,e,n,r,o,i=!1){if(r<=0||o<=0)return null;const s=Be(t,n,r,o);if(!i&&(s.x<0||s.y<0||s.x>r||s.y>o))return null;const a=o*n.zoom/(n.top-n.bottom),c=Be(t.clone().addScaledVector(e,1/a),n,r,o).sub(s),d=c.length(),l=d<.1?new ee(0,-1):c.divideScalar(d),p=S=>new ee(Q.clamp(s.x+l.x*S,24,r-24),Q.clamp(s.y+l.y*S,24,o-24));let u=p(34);return s.distanceToSquared(u)<30**2&&(u=p(-34)),{x:s.x,y:s.y,handleX:u.x,handleY:u.y,dx:l.x,dy:l.y,pixelsPerMillimeter:a*Math.max(.35,d),fieldOnLeft:u.x>r-220,fieldAbove:u.y>o-100}}const Pe=(t,e,n)=>(e[0]-t[0])*(n[1]-t[1])-(e[1]-t[1])*(n[0]-t[0]);function jt({positions:t,triangles:e},n){const{anchor:r}=n,{u:o,v:i,n:s}=dt(n),a=N(r,s),c="normal"in n,d=c?Math.max(...r.map(Math.abs)):Math.abs(a),l=Math.max(1e-6,d*(c?4e-7:2e-7)),p=[N(r,o),N(r,i)],u=ft(n),S=[],C=new Map,F=new Map;let z=-1;const j=(h,x)=>t[h*3]*x[0]+t[h*3+1]*x[1]+t[h*3+2]*x[2],re=h=>{let x=F.get(h);return x===void 0&&(x=`${t[h*3]},${t[h*3+1]},${t[h*3+2]}`,F.set(h,x)),x},E=s.map(h=>Math.abs(h)*2e-7);for(let h=0;h<e.length;h+=3){const x=[e[h],e[h+1],e[h+2]],q=x.map(m=>j(m,s));if(q.some((m,B)=>{const b=x[B]*3,$e=Math.abs(t[b])*E[0]+Math.abs(t[b+1])*E[1]+Math.abs(t[b+2])*E[2];return Math.abs(m-a)>Math.max(l,$e)}))continue;const L=x.map(m=>[j(m,o),j(m,i)]),V=Pe(...L);if(V*u<=0)continue;V<0&&L.reverse();const G=x.map(re),xe=G.map((m,B)=>{const b=G[(B+1)%3];return m<b?`${m}:${b}`:`${b}:${m}`}),ie=S.length;S.push({points:L,edges:xe,offset:q[0],triangle:h/3});for(const m of xe){const B=C.get(m);B?B.push(ie):C.set(m,[ie])}z===-1&&L.every((m,B)=>{const b=L[(B+1)%3];return Pe(m,b,p)>=-l*Math.hypot(b[0]-m[0],b[1]-m[1])})&&(z=ie)}if(z===-1)return null;const M=new Set([z]);let oe=S[z].triangle;const we=[],ve=[];for(const h of M){const{points:x,edges:q,triangle:L}=S[h];oe=Math.min(oe,L),we.push(x),ve.push(L);for(const V of q)for(const G of C.get(V))M.add(G)}return{paths:we,triangleIndices:ve,offset:S[z].offset,epsilon:l,component:oe}}function Nt(t){const e=new Map;for(const o of t)for(const[i,s]of o.entries()){const a=o[(i+1)%o.length];e.delete(`${a}:${s}`)||e.set(`${s}:${a}`,[s,a])}const n=new Map;for(const[o,i]of e.values()){const s=n.get(String(o));s?s.push(i):n.set(String(o),[i])}const r=[];for(const[o]of e.values()){if(!n.get(String(o))?.length)continue;const i=[o];let s=n.get(String(o))?.pop();for(;s&&String(s)!==String(o);)i.push(s),s=n.get(String(s))?.pop();s&&i.length>=3&&r.push(i)}return r}const Ce=(t,e,n=0)=>({shape:"rectangle",center:[0,n],centerU:!0,width:t,height:e}),D=(t,e,n)=>({shape:"circle",center:[e,n],diameter:t,centerU:e===0||void 0});function De(t,e,n,r){return[D(t,-e,n),{...D(t*.72,e+6,n+5),equalTo:0,mirrorTo:0},{...D(t*1.25,-e,r),equalTo:0},{...D(t*.8,e-6,r-5),equalTo:0,mirrorTo:2}]}const Wt="motor-mount";function Rt(t=134,e=9){return[{type:"extrude",mode:"add",plane:{axis:"XZ",offset:0},profiles:[Ce(t,72,4)],depth:12},{type:"extrude",mode:"add",plane:{axis:"XY",offset:-10},profiles:[Ce(78,64,39)],depth:14},{type:"extrude",mode:"add",plane:{cap:1},profiles:[D(48,0,44)],depth:10},{type:"extrude",mode:"cut",plane:{cap:2},profiles:[D(30,0,44)],depth:25},{type:"extrude",mode:"cut",plane:{cap:2},profiles:[D(38,0,44)],depth:3.5},{type:"extrude",mode:"cut",plane:{cap:1},profiles:De(7,28,28,60),depth:15},{type:"extrude",mode:"cut",plane:{cap:0},profiles:De(e,48,-19,26),depth:13},{type:"finish",target:0,style:"chamfer",size:7},{type:"finish",target:1,style:"fillet",size:9}]}export{P as A,pe as B,je as C,Wt as D,Rt as E,Tt as F,st as G,It as H,Ct as I,Ne as J,f as K,Ot as L,he as M,lt as P,gt as a,yt as b,it as c,J as d,fe as e,zt as f,wt as g,vt as h,Re as i,jt as j,dt as k,Nt as l,Ge as m,N as n,Pt as o,Dt as p,Ft as q,Ve as r,Bt as s,Lt as t,te as u,Be as v,ut as w,ct as x,Me as y,pt as z};
