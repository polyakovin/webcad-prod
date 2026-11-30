const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/build-zWHlIeCS.js","assets/STLExporter-BExu1CFc.js","assets/three.module-DHLk-87x.js","assets/BufferGeometryUtils-BLhkFWFe.js","assets/preload-helper-BXl3LOEh.js","assets/mesh-Cq_MWlSY.js","assets/length-units-BoIjDk5s.js","assets/kernel-DYl0GoBz.js"])))=>i.map(i=>d[i]);
import{S as _e}from"./STLExporter-BExu1CFc.js";import{t as Ae}from"./BufferGeometryUtils-BLhkFWFe.js";import{_ as oe}from"./preload-helper-BXl3LOEh.js";import{g as Me}from"./mesh-Cq_MWlSY.js";import{G as Ue,M as ne,b as ze,x as $,f as Te,e as Le,i as Be,aj as Pe,l as se,ak as K,al as O,am as De,B as re,an as we,V as U,ao as Ce,ap as q,aq as ve,h as ie,ar as V,a8 as W,a1 as Oe,c as Ie}from"./three.module-DHLk-87x.js";import{L as xe,l as Q}from"./length-units-BoIjDk5s.js";const G=new WeakMap;function je(r){return G.get(r)}async function Qe(r){const e=G.get(r);if(e)return e;const[{buildPart:t},{loadKernel:n}]=await Promise.all([oe(()=>import("./build-zWHlIeCS.js"),__vite__mapDeps([0,1,2,3,4,5,6])),oe(()=>import("./kernel-DYl0GoBz.js"),__vite__mapDeps([7,4]))]),i=await n(),a=G.get(r)??t(i,r);return G.set(r,a),a}function We(r,e=!1){const t=Me(r.mesh),n=Ae(t,Math.PI/5);return t.dispose(),e&&n.translate(-r.center[0],-r.center[1],-r.center[2]),n}function Ne(r){if(r.features){const i=je(r.features);if(!i)throw new Error("Wait for the modeled body to finish rebuilding.");return We(i,!0)}const[e,t,n]=r.size;return r.kind==="cylinder"?new Te(e/2,e/2,t,64):r.kind==="sphere"?new Le(e/2,64,32):new Be(e,t,n)}function Re(r){const e=Ne(r),t=new ze({color:r.color,metalness:.22,roughness:.42}),n=new ne(e,t);return n.position.fromArray(r.position),n.rotation.y=$.degToRad(r.rotation),n.visible=r.visible,n.name=r.name,n.userData.bodyId=r.id,n.updateMatrixWorld(!0),n}function et(r){const e=r.bodies.filter(n=>n.visible);if(e.length===0)throw new Error("No visible bodies to export. Show or create a body.");const t=new Ue;try{for(const n of e)t.add(Re(n));return t.updateMatrixWorld(!0),new _e().parse(t,{binary:!1})}finally{for(const n of t.children)n instanceof ne&&(n.geometry.dispose(),n.material.dispose())}}const ee=["XZ","XY","YZ"],Se={XZ:[0,2,1],XY:[0,1,2],YZ:[1,2,0]},be=[[-1,-1],[1,-1],[1,1],[-1,1]],L=.01,y=1e4,te=24,ae=12;function j(r){if(!r||typeof r!="object"||Array.isArray(r))throw new Error("Invalid feature data.");return r}function v(r,e,t){if(typeof r!="number"||!Number.isFinite(r)||r<e||r>t)throw new xe(n=>`Enter a feature value from ${Q(e,n)} to ${Q(t,n)} ${n}.`);return r}function k(r,e){if(typeof r!="number"||!Number.isInteger(r)||r<0||r>=e)throw new Error("A feature or constraint must refer to an earlier item.");return r}function H(r){if(r!==void 0&&typeof r!="boolean")throw new Error("Invalid sketch constraint.");return r===!0||void 0}function ce(r){const e=j(r),t=ee.find(a=>a===e.plane);if(!t||e.sign!==1&&e.sign!==-1||!Array.isArray(e.anchor)||e.anchor.length!==3)throw new Error("Choose a planar face.");const n=y*(te+1),i=[v(e.anchor[0],-n,n),v(e.anchor[1],-n,n),v(e.anchor[2],-n,n)];return{plane:t,sign:e.sign,anchor:i}}function Fe(r,e){const t=j(r);if(!Array.isArray(t.center)||t.center.length!==2)throw new Error("Invalid sketch center.");const n={center:[v(t.center[0],-y,y),v(t.center[1],-y,y)],centerU:H(t.centerU),centerV:H(t.centerV),mirrorTo:t.mirrorTo===void 0?void 0:k(t.mirrorTo,e.length)};if(n.mirrorTo!==void 0&&(n.centerU||n.centerV))throw new Error("A mirrored center already has a position constraint.");if(t.shape==="rectangle")return{...n,shape:t.shape,width:v(t.width,L,y),height:v(t.height,L,y),square:H(t.square)};if(t.shape==="circle"){const i=t.equalTo===void 0?void 0:k(t.equalTo,e.length);if(i!==void 0&&e[i].shape!=="circle")throw new Error("Equal diameter requires an earlier circle.");return{...n,shape:t.shape,diameter:v(t.diameter,L,y),equalTo:i}}throw new Error("Use a rectangle or circle for each sketch profile.")}function qe(r){return r?.type==="extrude"&&r.mode==="add"&&r.profiles.length===1&&r.profiles[0].shape==="rectangle"}function tt(r){if(!Array.isArray(r)||!r.length||r.length>te)throw new Error(`A body must have 1 to ${te} features.`);const e=[];for(const t of r){const n=j(t);if(n.type==="extrude"){if(n.mode!=="add"&&(n.mode!=="cut"||!e.length))throw new Error("Start with an additive extrusion.");const i=j(n.plane);let a;if("cap"in i){const o=k(i.cap,e.length),c=e[o];if(c.type!=="extrude"||c.mode!=="add")throw new Error("Choose an additive extrusion face.");a={cap:o}}else if("face"in i){if(!e.length)throw new Error("Create a body before sketching on a face.");const o=H(i.join);a={face:ce(i.face),...o&&{join:o}}}else{if(!ee.some(o=>o===i.axis))throw new Error("Choose a sketch plane.");a={axis:i.axis,offset:v(i.offset,-y,y)}}if(!Array.isArray(n.profiles)||!n.profiles.length||n.profiles.length>ae)throw new Error(`Draw 1 to ${ae} profiles before extruding.`);const s=[];for(const o of n.profiles)s.push(Fe(o,s));e.push({type:"extrude",mode:n.mode,plane:a,profiles:s,depth:v(n.depth,L,y)})}else if(n.type==="face-extrude"){if(!e.length)throw new Error("Create a body before extruding its face.");const i=v(n.depth,-y,y);if(Math.abs(i)<L)throw new xe(a=>`Enter a depth of at least ${Q(L,a)} ${a}.`);e.push({type:"face-extrude",face:ce(n.face),depth:i})}else if(n.type==="finish"){const i=k(n.target,e.length),a=e[i];if(!qe(a))throw new Error("Choose a rectangular extrusion.");if(n.style!=="chamfer"&&n.style!=="fillet")throw new Error("Choose a chamfer or fillet.");const s=Ee(e,a.plane).axis;let o;if(n.edge!==void 0){const c=j(n.edge),d=ee.find(l=>l===c.plane);if(!d||typeof c.corner!="number"||!Number.isInteger(c.corner)||!be[c.corner])throw new Error("Choose a valid rectangular edge.");o={plane:d,corner:c.corner}}if(e.some(c=>c.type==="finish"&&c.target===i&&(c.edge?.plane??s)===(o?.plane??s)&&(!o||!c.edge||c.edge.corner===o.corner)))throw new Error("An edge can have only one finish.");e.push({type:"finish",target:i,style:n.style,size:v(n.size,L,y),...o&&{edge:o}})}else throw new Error("Unknown modeling feature.")}return e}function Ee(r,e){if("axis"in e)return e;if("face"in e){const{plane:i,anchor:a,sign:s}=e.face;return{axis:i,offset:a[Se[i][2]],...s<0&&{sign:-1}}}const t=r[e.cap];if(t?.type!=="extrude"||t.mode!=="add")throw new Error("Choose an additive extrusion face.");const n=Ee(r,t.plane);return{...n,offset:n.offset+t.depth*(n.sign??1)}}function nt(r){const e=[];for(const t of r){const n=t.mirrorTo===void 0?void 0:e[t.mirrorTo],[i,a]=t.center,s=n?[-n.center[0],n.center[1]]:[t.centerU?0:i,t.centerV?0:a];if(t.shape==="rectangle")e.push({...t,center:s,height:t.square?t.width:t.height});else{const o=t.equalTo===void 0?void 0:e[t.equalTo];e.push({...t,center:s,diameter:o?.shape==="circle"?o.diameter:t.diameter})}}return e}function rt(r,[e,t],n){return r==="XZ"?[e,n,t]:r==="YZ"?[n,e,t]:[e,t,n]}function it(r,e=[]){const[t,n]=r.center;if(r.shape==="circle")return Array.from({length:80},(s,o)=>{const c=o*Math.PI/40;return[t+r.diameter*.5*Math.cos(c),n+r.diameter*.5*Math.sin(c)]});const i=r.width/2,a=r.height/2;return be.flatMap(([s,o],c)=>{const d=e.find(u=>!u.edge||u.edge.corner===c);if(!d)return[[t+s*i,n+o*a]];const l=d.size;if(l>=Math.min(i,a))throw new Error("The edge finish must be smaller than half the shorter side.");const f=d.style==="fillet"?12:1;return Array.from({length:f+1},(u,D)=>{const z=(c+2+D/f)*Math.PI/2;return[t+s*(i-l)+Math.cos(z)*l,n+o*(a-l)+Math.sin(z)*l]})})}const le=new re,N=new U;class Ve extends Pe{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new se(e,3)),this.setAttribute("uv",new se(t,2))}applyMatrix4(e){const t=this.attributes.instanceStart,n=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),n.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));const n=new K(t,6,1);return this.setAttribute("instanceStart",new O(n,3,0)),this.setAttribute("instanceEnd",new O(n,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));const n=new K(t,6,1);return this.setAttribute("instanceColorStart",new O(n,3,0)),this.setAttribute("instanceColorEnd",new O(n,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new De(e.geometry)),this}fromLineSegments(e){const t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new re);const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),le.setFromBufferAttribute(t),this.boundingBox.union(le))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new we),this.boundingBox===null&&this.computeBoundingBox();const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){const n=this.boundingSphere.center;this.boundingBox.getCenter(n);let i=0;for(let a=0,s=e.count;a<s;a++)N.fromBufferAttribute(e,a),i=Math.max(i,n.distanceToSquared(N)),N.fromBufferAttribute(t,a),i=Math.max(i,n.distanceToSquared(N));this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}V.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new ie(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};q.line={uniforms:ve.merge([V.common,V.fog,V.line]),vertexShader:`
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
		`};class Ge extends Ce{constructor(e){super({type:"LineMaterial",uniforms:ve.clone(q.line.uniforms),vertexShader:q.line.vertexShader,fragmentShader:q.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const Z=new W,de=new U,fe=new U,p=new W,h=new W,b=new W,Y=new U,J=new Ie,m=new Oe,ue=new U,R=new re,F=new we,E=new W;let _,P;function pe(r,e,t){return E.set(0,0,-e,1).applyMatrix4(r.projectionMatrix),E.multiplyScalar(1/E.w),E.x=P/t.width,E.y=P/t.height,E.applyMatrix4(r.projectionMatrixInverse),E.multiplyScalar(1/E.w),Math.abs(Math.max(E.x,E.y))}function He(r,e){const t=r.matrixWorld,n=r.geometry,i=n.attributes.instanceStart,a=n.attributes.instanceEnd,s=Math.min(n.instanceCount,i.count);for(let o=0,c=s;o<c;o++){m.start.fromBufferAttribute(i,o),m.end.fromBufferAttribute(a,o),m.applyMatrix4(t);const d=new U,l=new U;_.distanceSqToSegment(m.start,m.end,l,d),l.distanceTo(d)<P*.5&&e.push({point:l,pointOnLine:d,distance:_.origin.distanceTo(l),object:r,face:null,faceIndex:o,uv:null,uv1:null})}}function $e(r,e,t){const n=e.projectionMatrix,a=r.material.resolution,s=r.matrixWorld,o=r.geometry,c=o.attributes.instanceStart,d=o.attributes.instanceEnd,l=Math.min(o.instanceCount,c.count),f=-e.near;_.at(1,b),b.w=1,b.applyMatrix4(e.matrixWorldInverse),b.applyMatrix4(n),b.multiplyScalar(1/b.w),b.x*=a.x/2,b.y*=a.y/2,b.z=0,Y.copy(b),J.multiplyMatrices(e.matrixWorldInverse,s);for(let u=0,D=l;u<D;u++){if(p.fromBufferAttribute(c,u),h.fromBufferAttribute(d,u),p.w=1,h.w=1,p.applyMatrix4(J),h.applyMatrix4(J),p.z>f&&h.z>f)continue;if(p.z>f){const S=p.z-h.z,w=(p.z-f)/S;p.lerp(h,w)}else if(h.z>f){const S=h.z-p.z,w=(h.z-f)/S;h.lerp(p,w)}p.applyMatrix4(n),h.applyMatrix4(n),p.multiplyScalar(1/p.w),h.multiplyScalar(1/h.w),p.x*=a.x/2,p.y*=a.y/2,h.x*=a.x/2,h.y*=a.y/2,m.start.copy(p),m.start.z=0,m.end.copy(h),m.end.z=0;const I=m.closestPointToPointParameter(Y,!0);m.at(I,ue);const x=$.lerp(p.z,h.z,I),A=x>=-1&&x<=1,M=Y.distanceTo(ue)<P*.5;if(A&&M){m.start.fromBufferAttribute(c,u),m.end.fromBufferAttribute(d,u),m.start.applyMatrix4(s),m.end.applyMatrix4(s);const S=new U,w=new U;_.distanceSqToSegment(m.start,m.end,w,S),t.push({point:w,pointOnLine:S,distance:_.origin.distanceTo(w),object:r,face:null,faceIndex:u,uv:null,uv1:null})}}}class ot extends ne{constructor(e=new Ve,t=new Ge({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const e=this.geometry,t=e.attributes.instanceStart,n=e.attributes.instanceEnd,i=new Float32Array(2*t.count);for(let s=0,o=0,c=t.count;s<c;s++,o+=2)de.fromBufferAttribute(t,s),fe.fromBufferAttribute(n,s),i[o]=o===0?0:i[o-1],i[o+1]=i[o]+de.distanceTo(fe);const a=new K(i,2,1);return e.setAttribute("instanceDistanceStart",new O(a,1,0)),e.setAttribute("instanceDistanceEnd",new O(a,1,1)),this}raycast(e,t){const n=this.material.worldUnits,i=e.camera;i===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');const a=e.params.Line2!==void 0&&e.params.Line2.threshold||0;_=e.ray;const s=this.matrixWorld,o=this.geometry,c=this.material;P=c.linewidth+a,o.boundingSphere===null&&o.computeBoundingSphere(),F.copy(o.boundingSphere).applyMatrix4(s);let d;if(n)d=P*.5;else{const f=Math.max(i.near,F.distanceToPoint(_.origin));d=pe(i,f,c.resolution)}if(F.radius+=d,_.intersectsSphere(F)===!1)return;o.boundingBox===null&&o.computeBoundingBox(),R.copy(o.boundingBox).applyMatrix4(s);let l;if(n)l=P*.5;else{const f=Math.max(i.near,R.distanceToPoint(_.origin));l=pe(i,f,c.resolution)}R.expandByScalar(l),_.intersectsBox(R)!==!1&&(n?He(this,t):$e(this,i,t))}onBeforeRender(e){const t=this.material.uniforms;t&&t.resolution&&(e.getViewport(Z),this.material.uniforms.resolution.value.set(Z.z,Z.w))}}function he(r,e,t,n){const i=r.clone().project(e);return new ie((i.x+1)*t/2,(1-i.y)*n/2)}function st(r,e,t,n,i,a=!1){if(n<=0||i<=0)return null;const s=he(r,t,n,i);if(!a&&(s.x<0||s.y<0||s.x>n||s.y>i))return null;const o=i*t.zoom/(t.top-t.bottom),c=he(r.clone().addScaledVector(e,1/o),t,n,i).sub(s),d=c.length(),l=d<.1?new ie(0,-1):c.divideScalar(d),f=$.clamp(s.x+l.x*34,24,n-24),u=$.clamp(s.y+l.y*34,24,i-24);return{x:s.x,y:s.y,handleX:f,handleY:u,dx:l.x,dy:l.y,pixelsPerMillimeter:o*Math.max(.35,d),fieldOnLeft:f>n-200,fieldAbove:u>i-100}}const me=(r,e,t)=>(e[0]-r[0])*(t[1]-r[1])-(e[1]-r[1])*(t[0]-r[0]);function at({positions:r,triangles:e},{plane:t,sign:n,anchor:i}){const[a,s,o]=Se[t],c=Math.max(1e-6,Math.abs(i[o])*2e-7),d=[i[a],i[s]],l=[],f=new Map;let u=-1;for(let x=0;x<e.length;x+=3){const A=[e[x],e[x+1],e[x+2]];if(A.some(g=>Math.abs(r[g*3+o]-i[o])>c))continue;const M=A.map(g=>[r[g*3+a],r[g*3+s]]),S=me(...M);if(S*n*(t==="XZ"?-1:1)<=0)continue;S<0&&M.reverse();const w=A.map((g,C)=>{const T=A[(C+1)%3];return g<T?`${g}:${T}`:`${T}:${g}`}),X=l.length;l.push({points:M,edges:w,offset:r[A[0]*3+o]});for(const g of w){const C=f.get(g);C?C.push(X):f.set(g,[X])}u===-1&&M.every((g,C)=>{const T=M[(C+1)%3];return me(g,T,d)>=-c*Math.hypot(T[0]-g[0],T[1]-g[1])})&&(u=X)}if(u===-1)return null;const D=new Set([u]);let z=u;const I=[];for(const x of D){z=Math.min(z,x);const{points:A,edges:M}=l[x];I.push(A);for(const S of M)for(const w of f.get(S))D.add(w)}return{paths:I,offset:l[u].offset,epsilon:c,component:z}}function ct(r){const e=new Map;for(const i of r)for(const[a,s]of i.entries()){const o=i[(a+1)%i.length];e.delete(`${o}:${s}`)||e.set(`${s}:${o}`,[s,o])}const t=new Map;for(const[i,a]of e.values()){const s=t.get(String(i));s?s.push(a):t.set(String(i),[a])}const n=[];for(const[i]of e.values()){if(!t.get(String(i))?.length)continue;const a=[i];let s=t.get(String(i))?.pop();for(;s&&String(s)!==String(i);)a.push(s),s=t.get(String(s))?.pop();s&&a.length>=3&&n.push(a)}return n}const ge=(r,e,t=0)=>({shape:"rectangle",center:[0,t],centerU:!0,width:r,height:e}),B=(r,e,t)=>({shape:"circle",center:[e,t],diameter:r,centerU:e===0||void 0});function ye(r,e,t,n){return[B(r,-e,t),{...B(r*.72,e+6,t+5),equalTo:0,mirrorTo:0},{...B(r*1.25,-e,n),equalTo:0},{...B(r*.8,e-6,n-5),equalTo:0,mirrorTo:2}]}const lt="motor-mount";function dt(r=134,e=9){return[{type:"extrude",mode:"add",plane:{axis:"XZ",offset:0},profiles:[ge(r,72,4)],depth:12},{type:"extrude",mode:"add",plane:{axis:"XY",offset:-10},profiles:[ge(78,64,39)],depth:14},{type:"extrude",mode:"add",plane:{cap:1},profiles:[B(48,0,44)],depth:10},{type:"extrude",mode:"cut",plane:{cap:2},profiles:[B(30,0,44)],depth:25},{type:"extrude",mode:"cut",plane:{cap:2},profiles:[B(38,0,44)],depth:3.5},{type:"extrude",mode:"cut",plane:{cap:1},profiles:ye(7,28,28,60),depth:15},{type:"extrude",mode:"cut",plane:{cap:0},profiles:ye(e,48,-19,26),depth:13},{type:"finish",target:0,style:"chamfer",size:7},{type:"finish",target:1,style:"fillet",size:9}]}export{be as C,ot as L,te as M,Se as P,rt as a,ee as b,je as c,Qe as d,Ve as e,Ge as f,at as g,ct as h,it as i,st as j,Re as k,qe as l,ae as m,L as n,lt as o,tt as p,dt as q,Ee as r,nt as s,he as t,et as u,We as v,y as w};
