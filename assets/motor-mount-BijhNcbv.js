const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/build-CsDBogzC.js","assets/STLExporter-BExu1CFc.js","assets/three.module-DHLk-87x.js","assets/BufferGeometryUtils-BLhkFWFe.js","assets/preload-helper-BXl3LOEh.js","assets/mesh-Cq_MWlSY.js","assets/length-units-BoIjDk5s.js","assets/kernel-DYl0GoBz.js"])))=>i.map(i=>d[i]);
import{S as Te}from"./STLExporter-BExu1CFc.js";import{t as Le}from"./BufferGeometryUtils-BLhkFWFe.js";import{_ as ae}from"./preload-helper-BXl3LOEh.js";import{g as Be}from"./mesh-Cq_MWlSY.js";import{G as Pe,M as re,b as Ce,x as $,f as De,e as Oe,i as Ie,aj as je,l as ce,ak as K,al as O,am as We,B as ie,an as xe,V as U,ao as Ne,ap as V,aq as Se,h as oe,ar as q,a8 as W,a1 as Re,c as Fe}from"./three.module-DHLk-87x.js";import{L as be,l as Q}from"./length-units-BoIjDk5s.js";const G=new WeakMap;function Ve(n){return G.get(n)}async function at(n){const e=G.get(n);if(e)return e;const[{buildPart:t},{loadKernel:r}]=await Promise.all([ae(()=>import("./build-CsDBogzC.js"),__vite__mapDeps([0,1,2,3,4,5,6])),ae(()=>import("./kernel-DYl0GoBz.js"),__vite__mapDeps([7,4]))]),i=await r(),o=G.get(n)??t(i,n);return G.set(n,o),o}function qe(n,e=!1){const t=Be(n.mesh),r=Le(t,Math.PI/5);return t.dispose(),e&&r.translate(-n.center[0],-n.center[1],-n.center[2]),r}function Ge(n){if(n.features){const i=Ve(n.features);if(!i)throw new Error("Wait for the modeled body to finish rebuilding.");return qe(i,!0)}const[e,t,r]=n.size;return n.kind==="cylinder"?new De(e/2,e/2,t,64):n.kind==="sphere"?new Oe(e/2,64,32):new Ie(e,t,r)}function He(n){const e=Ge(n),t=new Ce({color:n.color,metalness:.22,roughness:.42}),r=new re(e,t);return r.position.fromArray(n.position),r.rotation.y=$.degToRad(n.rotation),r.visible=n.visible,r.name=n.name,r.userData.bodyId=n.id,r.updateMatrixWorld(!0),r}function ct(n){const e=n.bodies.filter(r=>r.visible);if(e.length===0)throw new Error("No visible bodies to export. Show or create a body.");const t=new Pe;try{for(const r of e)t.add(He(r));return t.updateMatrixWorld(!0),new Te().parse(t,{binary:!1})}finally{for(const r of t.children)r instanceof re&&(r.geometry.dispose(),r.material.dispose())}}const ee=["XZ","XY","YZ"],Ee={XZ:[0,2,1],XY:[0,1,2],YZ:[1,2,0]},_e=[[-1,-1],[1,-1],[1,1],[-1,1]],z=.01,f=1e4,te=24,le=12,ne=256;function Me(n){return n.shape!=="polyline"||n.closed}function se([n,e],[t,r],[i,o]){return(t-n)*(o-e)-(r-e)*(i-n)}function $e(n,e,t,r){if([0,1].some(o=>Math.max(n[o],e[o])<Math.min(t[o],r[o])||Math.max(t[o],r[o])<Math.min(n[o],e[o])))return!1;const i=(o,s,a)=>{const c=se(o,s,a);return Math.abs(c)<1e-10?0:Math.sign(c)};return i(n,e,t)*i(n,e,r)<=0&&i(t,r,n)*i(t,r,e)<=0}function Ae(n){return n.reduce((e,t,r)=>e+se(n[0],t,n[(r+1)%n.length]),0)}function ke(n,e){const t=e?3:2;if(n.length<t||n.length>ne)return`Use ${t} to ${ne} vertices.`;if(n.some(i=>i.some(o=>!Number.isFinite(o))))return"Enter finite vertex coordinates.";const r=e?n.length:n.length-1;for(let i=0;i<r;i++){const o=n[i],s=n[(i+1)%n.length];if(Math.hypot(s[0]-o[0],s[1]-o[1])<z-1e-10)return"Separate coincident or nearly coincident vertices.";if(!e)continue;const a=n[(i+2)%n.length];if(Math.abs(se(o,s,a))<1e-10&&(s[0]-o[0])*(a[0]-s[0])+(s[1]-o[1])*(a[1]-s[1])<0)return"The contour doubles back over a segment.";for(let c=i+2;c<r;c++)if(!(i===0&&c===r-1)&&$e(o,s,n[c],n[(c+1)%n.length]))return"The contour crosses or touches itself."}if(e&&Math.abs(Ae(n))<1e-10)return"The contour must enclose an area."}function j(n){if(!n||typeof n!="object"||Array.isArray(n))throw new Error("Invalid feature data.");return n}function y(n,e,t){if(typeof n!="number"||!Number.isFinite(n)||n<e||n>t)throw new be(r=>`Enter a feature value from ${Q(e,r)} to ${Q(t,r)} ${r}.`);return n}function k(n,e){if(typeof n!="number"||!Number.isInteger(n)||n<0||n>=e)throw new Error("A feature or constraint must refer to an earlier item.");return n}function H(n){if(n!==void 0&&typeof n!="boolean")throw new Error("Invalid sketch constraint.");return n===!0||void 0}function de(n){const e=j(n),t=ee.find(o=>o===e.plane);if(!t||e.sign!==1&&e.sign!==-1||!Array.isArray(e.anchor)||e.anchor.length!==3)throw new Error("Choose a planar face.");const r=f*(te+1),i=[y(e.anchor[0],-r,r),y(e.anchor[1],-r,r),y(e.anchor[2],-r,r)];return{plane:t,sign:e.sign,anchor:i}}function Xe(n,e){const t=j(n);if(!Array.isArray(t.center)||t.center.length!==2)throw new Error("Invalid sketch center.");const r={center:[y(t.center[0],-f,f),y(t.center[1],-f,f)],centerU:H(t.centerU),centerV:H(t.centerV),mirrorTo:t.mirrorTo===void 0?void 0:k(t.mirrorTo,e.length)};if(r.mirrorTo!==void 0&&(r.centerU||r.centerV))throw new Error("A mirrored center already has a position constraint.");if(t.shape==="rectangle")return{...r,shape:t.shape,width:y(t.width,z,f),height:y(t.height,z,f),square:H(t.square)};if(t.shape==="circle"){const i=t.equalTo===void 0?void 0:k(t.equalTo,e.length);if(i!==void 0&&e[i].shape!=="circle")throw new Error("Equal diameter requires an earlier circle.");return{...r,shape:t.shape,diameter:y(t.diameter,z,f),equalTo:i}}if(t.shape==="polyline"){if(typeof t.closed!="boolean"||!Array.isArray(t.points)||t.points.length>ne)throw new Error("Invalid polyline.");const i=t.points.map(s=>{if(!Array.isArray(s)||s.length!==2)throw new Error("Invalid polyline vertex.");return[y(s[0],-2*f,2*f),y(s[1],-2*f,2*f)]}),o=ke(i,t.closed);if(o)throw new Error(o);return{...r,shape:t.shape,points:i,closed:t.closed}}throw new Error("Unknown sketch shape.")}function Ze(n){if(n?.type!=="extrude"||n.mode!=="add")return!1;const e=n.profiles.filter(Me);return e.length===1&&e[0].shape==="rectangle"}function lt(n){if(!Array.isArray(n)||!n.length||n.length>te)throw new Error(`A body must have 1 to ${te} features.`);const e=[];for(const t of n){const r=j(t);if(r.type==="extrude"){if(r.mode!=="add"&&(r.mode!=="cut"||!e.length))throw new Error("Start with an additive extrusion.");const i=j(r.plane);let o;if("cap"in i){const a=k(i.cap,e.length),c=e[a];if(c.type!=="extrude"||c.mode!=="add")throw new Error("Choose an additive extrusion face.");o={cap:a}}else if("face"in i){if(!e.length)throw new Error("Create a body before sketching on a face.");const a=H(i.join);o={face:de(i.face),...a&&{join:a}}}else{if(!ee.some(a=>a===i.axis))throw new Error("Choose a sketch plane.");o={axis:i.axis,offset:y(i.offset,-f,f)}}if(!Array.isArray(r.profiles)||!r.profiles.length||r.profiles.length>le)throw new Error(`Draw 1 to ${le} profiles before extruding.`);const s=[];for(const a of r.profiles)s.push(Xe(a,s));if(!s.some(Me))throw new Error("Close at least one profile before extruding.");for(const a of Ye(s))if(a.shape==="polyline")for(const[c,d]of ze(a))y(c,-f,f),y(d,-f,f);e.push({type:"extrude",mode:r.mode,plane:o,profiles:s,depth:y(r.depth,z,f)})}else if(r.type==="face-extrude"){if(!e.length)throw new Error("Create a body before extruding its face.");const i=y(r.depth,-f,f);if(Math.abs(i)<z)throw new be(o=>`Enter a depth of at least ${Q(z,o)} ${o}.`);e.push({type:"face-extrude",face:de(r.face),depth:i})}else if(r.type==="finish"){const i=k(r.target,e.length),o=e[i];if(!Ze(o))throw new Error("Choose a rectangular extrusion.");if(r.style!=="chamfer"&&r.style!=="fillet")throw new Error("Choose a chamfer or fillet.");const s=Ue(e,o.plane).axis;let a;if(r.edge!==void 0){const c=j(r.edge),d=ee.find(l=>l===c.plane);if(!d||typeof c.corner!="number"||!Number.isInteger(c.corner)||!_e[c.corner])throw new Error("Choose a valid rectangular edge.");a={plane:d,corner:c.corner}}if(e.some(c=>c.type==="finish"&&c.target===i&&(c.edge?.plane??s)===(a?.plane??s)&&(!a||!c.edge||c.edge.corner===a.corner)))throw new Error("An edge can have only one finish.");e.push({type:"finish",target:i,style:r.style,size:y(r.size,z,f),...a&&{edge:a}})}else throw new Error("Unknown modeling feature.")}return e}function Ue(n,e){if("axis"in e)return e;if("face"in e){const{plane:i,anchor:o,sign:s}=e.face;return{axis:i,offset:o[Ee[i][2]],...s<0&&{sign:-1}}}const t=n[e.cap];if(t?.type!=="extrude"||t.mode!=="add")throw new Error("Choose an additive extrusion face.");const r=Ue(n,t.plane);return{...r,offset:r.offset+t.depth*(r.sign??1)}}function Ye(n){const e=[];for(const t of n){const r=t.mirrorTo===void 0?void 0:e[t.mirrorTo],[i,o]=t.center,s=r?[-r.center[0],r.center[1]]:[t.centerU?0:i,t.centerV?0:o];if(t.shape==="rectangle")e.push({...t,center:s,height:t.square?t.width:t.height});else if(t.shape==="circle"){const a=t.equalTo===void 0?void 0:e[t.equalTo];e.push({...t,center:s,diameter:a?.shape==="circle"?a.diameter:t.diameter})}else e.push({...t,center:s})}return e}function dt(n,[e,t],r){return n==="XZ"?[e,r,t]:n==="YZ"?[r,e,t]:[e,t,r]}function ze(n,e=[]){const[t,r]=n.center;if(n.shape==="polyline")return n.points.map(([s,a])=>[s+t,a+r]);if(n.shape==="circle")return Array.from({length:80},(s,a)=>{const c=a*Math.PI/40;return[t+n.diameter*.5*Math.cos(c),r+n.diameter*.5*Math.sin(c)]});const i=n.width/2,o=n.height/2;return _e.flatMap(([s,a],c)=>{const d=e.find(p=>!p.edge||p.edge.corner===c);if(!d)return[[t+s*i,r+a*o]];const l=d.size;if(l>=Math.min(i,o))throw new Error("The edge finish must be smaller than half the shorter side.");const u=d.style==="fillet"?12:1;return Array.from({length:u+1},(p,C)=>{const T=(c+2+C/u)*Math.PI/2;return[t+s*(i-l)+Math.cos(T)*l,r+a*(o-l)+Math.sin(T)*l]})})}function ft(n,e){const t=ze(n,e);return n.shape==="polyline"&&Ae(t)<0?t.reverse():t}const fe=new ie,N=new U;class Je extends je{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],r=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(r),this.setAttribute("position",new ce(e,3)),this.setAttribute("uv",new ce(t,2))}applyMatrix4(e){const t=this.attributes.instanceStart,r=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),r.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));const r=new K(t,6,1);return this.setAttribute("instanceStart",new O(r,3,0)),this.setAttribute("instanceEnd",new O(r,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));const r=new K(t,6,1);return this.setAttribute("instanceColorStart",new O(r,3,0)),this.setAttribute("instanceColorEnd",new O(r,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new We(e.geometry)),this}fromLineSegments(e){const t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ie);const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),fe.setFromBufferAttribute(t),this.boundingBox.union(fe))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xe),this.boundingBox===null&&this.computeBoundingBox();const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){const r=this.boundingSphere.center;this.boundingBox.getCenter(r);let i=0;for(let o=0,s=e.count;o<s;o++)N.fromBufferAttribute(e,o),i=Math.max(i,r.distanceToSquared(N)),N.fromBufferAttribute(t,o),i=Math.max(i,r.distanceToSquared(N));this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}q.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new oe(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};V.line={uniforms:Se.merge([q.common,q.fog,q.line]),vertexShader:`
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
		`};class Ke extends Ne{constructor(e){super({type:"LineMaterial",uniforms:Se.clone(V.line.uniforms),vertexShader:V.line.vertexShader,fragmentShader:V.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const Z=new W,ue=new U,pe=new U,h=new W,m=new W,b=new W,Y=new U,J=new Fe,g=new Re,he=new U,R=new ie,F=new xe,E=new W;let _,P;function me(n,e,t){return E.set(0,0,-e,1).applyMatrix4(n.projectionMatrix),E.multiplyScalar(1/E.w),E.x=P/t.width,E.y=P/t.height,E.applyMatrix4(n.projectionMatrixInverse),E.multiplyScalar(1/E.w),Math.abs(Math.max(E.x,E.y))}function Qe(n,e){const t=n.matrixWorld,r=n.geometry,i=r.attributes.instanceStart,o=r.attributes.instanceEnd,s=Math.min(r.instanceCount,i.count);for(let a=0,c=s;a<c;a++){g.start.fromBufferAttribute(i,a),g.end.fromBufferAttribute(o,a),g.applyMatrix4(t);const d=new U,l=new U;_.distanceSqToSegment(g.start,g.end,l,d),l.distanceTo(d)<P*.5&&e.push({point:l,pointOnLine:d,distance:_.origin.distanceTo(l),object:n,face:null,faceIndex:a,uv:null,uv1:null})}}function et(n,e,t){const r=e.projectionMatrix,o=n.material.resolution,s=n.matrixWorld,a=n.geometry,c=a.attributes.instanceStart,d=a.attributes.instanceEnd,l=Math.min(a.instanceCount,c.count),u=-e.near;_.at(1,b),b.w=1,b.applyMatrix4(e.matrixWorldInverse),b.applyMatrix4(r),b.multiplyScalar(1/b.w),b.x*=o.x/2,b.y*=o.y/2,b.z=0,Y.copy(b),J.multiplyMatrices(e.matrixWorldInverse,s);for(let p=0,C=l;p<C;p++){if(h.fromBufferAttribute(c,p),m.fromBufferAttribute(d,p),h.w=1,m.w=1,h.applyMatrix4(J),m.applyMatrix4(J),h.z>u&&m.z>u)continue;if(h.z>u){const S=h.z-m.z,v=(h.z-u)/S;h.lerp(m,v)}else if(m.z>u){const S=m.z-h.z,v=(m.z-u)/S;m.lerp(h,v)}h.applyMatrix4(r),m.applyMatrix4(r),h.multiplyScalar(1/h.w),m.multiplyScalar(1/m.w),h.x*=o.x/2,h.y*=o.y/2,m.x*=o.x/2,m.y*=o.y/2,g.start.copy(h),g.start.z=0,g.end.copy(m),g.end.z=0;const I=g.closestPointToPointParameter(Y,!0);g.at(I,he);const x=$.lerp(h.z,m.z,I),M=x>=-1&&x<=1,A=Y.distanceTo(he)<P*.5;if(M&&A){g.start.fromBufferAttribute(c,p),g.end.fromBufferAttribute(d,p),g.start.applyMatrix4(s),g.end.applyMatrix4(s);const S=new U,v=new U;_.distanceSqToSegment(g.start,g.end,v,S),t.push({point:v,pointOnLine:S,distance:_.origin.distanceTo(v),object:n,face:null,faceIndex:p,uv:null,uv1:null})}}}class ut extends re{constructor(e=new Je,t=new Ke({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const e=this.geometry,t=e.attributes.instanceStart,r=e.attributes.instanceEnd,i=new Float32Array(2*t.count);for(let s=0,a=0,c=t.count;s<c;s++,a+=2)ue.fromBufferAttribute(t,s),pe.fromBufferAttribute(r,s),i[a]=a===0?0:i[a-1],i[a+1]=i[a]+ue.distanceTo(pe);const o=new K(i,2,1);return e.setAttribute("instanceDistanceStart",new O(o,1,0)),e.setAttribute("instanceDistanceEnd",new O(o,1,1)),this}raycast(e,t){const r=this.material.worldUnits,i=e.camera;i===null&&!r&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');const o=e.params.Line2!==void 0&&e.params.Line2.threshold||0;_=e.ray;const s=this.matrixWorld,a=this.geometry,c=this.material;P=c.linewidth+o,a.boundingSphere===null&&a.computeBoundingSphere(),F.copy(a.boundingSphere).applyMatrix4(s);let d;if(r)d=P*.5;else{const u=Math.max(i.near,F.distanceToPoint(_.origin));d=me(i,u,c.resolution)}if(F.radius+=d,_.intersectsSphere(F)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),R.copy(a.boundingBox).applyMatrix4(s);let l;if(r)l=P*.5;else{const u=Math.max(i.near,R.distanceToPoint(_.origin));l=me(i,u,c.resolution)}R.expandByScalar(l),_.intersectsBox(R)!==!1&&(r?Qe(this,t):et(this,i,t))}onBeforeRender(e){const t=this.material.uniforms;t&&t.resolution&&(e.getViewport(Z),this.material.uniforms.resolution.value.set(Z.z,Z.w))}}function ge(n,e,t,r){const i=n.clone().project(e);return new oe((i.x+1)*t/2,(1-i.y)*r/2)}function pt(n,e,t,r,i,o=!1){if(r<=0||i<=0)return null;const s=ge(n,t,r,i);if(!o&&(s.x<0||s.y<0||s.x>r||s.y>i))return null;const a=i*t.zoom/(t.top-t.bottom),c=ge(n.clone().addScaledVector(e,1/a),t,r,i).sub(s),d=c.length(),l=d<.1?new oe(0,-1):c.divideScalar(d),u=$.clamp(s.x+l.x*34,24,r-24),p=$.clamp(s.y+l.y*34,24,i-24);return{x:s.x,y:s.y,handleX:u,handleY:p,dx:l.x,dy:l.y,pixelsPerMillimeter:a*Math.max(.35,d),fieldOnLeft:u>r-200,fieldAbove:p>i-100}}const ye=(n,e,t)=>(e[0]-n[0])*(t[1]-n[1])-(e[1]-n[1])*(t[0]-n[0]);function ht({positions:n,triangles:e},{plane:t,sign:r,anchor:i}){const[o,s,a]=Ee[t],c=Math.max(1e-6,Math.abs(i[a])*2e-7),d=[i[o],i[s]],l=[],u=new Map;let p=-1;for(let x=0;x<e.length;x+=3){const M=[e[x],e[x+1],e[x+2]];if(M.some(w=>Math.abs(n[w*3+a]-i[a])>c))continue;const A=M.map(w=>[n[w*3+o],n[w*3+s]]),S=ye(...A);if(S*r*(t==="XZ"?-1:1)<=0)continue;S<0&&A.reverse();const v=M.map((w,D)=>{const L=M[(D+1)%3];return w<L?`${w}:${L}`:`${L}:${w}`}),X=l.length;l.push({points:A,edges:v,offset:n[M[0]*3+a]});for(const w of v){const D=u.get(w);D?D.push(X):u.set(w,[X])}p===-1&&A.every((w,D)=>{const L=A[(D+1)%3];return ye(w,L,d)>=-c*Math.hypot(L[0]-w[0],L[1]-w[1])})&&(p=X)}if(p===-1)return null;const C=new Set([p]);let T=p;const I=[];for(const x of C){T=Math.min(T,x);const{points:M,edges:A}=l[x];I.push(M);for(const S of A)for(const v of u.get(S))C.add(v)}return{paths:I,offset:l[p].offset,epsilon:c,component:T}}function mt(n){const e=new Map;for(const i of n)for(const[o,s]of i.entries()){const a=i[(o+1)%i.length];e.delete(`${a}:${s}`)||e.set(`${s}:${a}`,[s,a])}const t=new Map;for(const[i,o]of e.values()){const s=t.get(String(i));s?s.push(o):t.set(String(i),[o])}const r=[];for(const[i]of e.values()){if(!t.get(String(i))?.length)continue;const o=[i];let s=t.get(String(i))?.pop();for(;s&&String(s)!==String(i);)o.push(s),s=t.get(String(s))?.pop();s&&o.length>=3&&r.push(o)}return r}const we=(n,e,t=0)=>({shape:"rectangle",center:[0,t],centerU:!0,width:n,height:e}),B=(n,e,t)=>({shape:"circle",center:[e,t],diameter:n,centerU:e===0||void 0});function ve(n,e,t,r){return[B(n,-e,t),{...B(n*.72,e+6,t+5),equalTo:0,mirrorTo:0},{...B(n*1.25,-e,r),equalTo:0},{...B(n*.8,e-6,r-5),equalTo:0,mirrorTo:2}]}const gt="motor-mount";function yt(n=134,e=9){return[{type:"extrude",mode:"add",plane:{axis:"XZ",offset:0},profiles:[we(n,72,4)],depth:12},{type:"extrude",mode:"add",plane:{axis:"XY",offset:-10},profiles:[we(78,64,39)],depth:14},{type:"extrude",mode:"add",plane:{cap:1},profiles:[B(48,0,44)],depth:10},{type:"extrude",mode:"cut",plane:{cap:2},profiles:[B(30,0,44)],depth:25},{type:"extrude",mode:"cut",plane:{cap:2},profiles:[B(38,0,44)],depth:3.5},{type:"extrude",mode:"cut",plane:{cap:1},profiles:ve(7,28,28,60),depth:15},{type:"extrude",mode:"cut",plane:{cap:0},profiles:ve(e,48,-19,26),depth:13},{type:"finish",target:0,style:"chamfer",size:7},{type:"finish",target:1,style:"fillet",size:9}]}export{f as A,_e as C,ut as L,te as M,Ee as P,Ze as a,dt as b,Ve as c,ee as d,at as e,Je as f,Ke as g,ht as h,Me as i,mt as j,ze as k,pt as l,He as m,le as n,ke as o,lt as p,z as q,Ue as r,Ye as s,ge as t,ne as u,gt as v,yt as w,ct as x,qe as y,ft as z};
