const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/build-DvG4nc0b.js","assets/workspace-stl-BcXvdNg7.js","assets/length-preference-DwIhdKFW.js","assets/STLExporter-BWTjNwPX.js","assets/three.module-D8fAnA6V.js","assets/BufferGeometryUtils--iRcySff.js","assets/preload-helper-BXl3LOEh.js","assets/mesh-B7co4B87.js","assets/stl-GQAcx_r2.js","assets/viewer-source-DlGqn5dA.js","assets/kernel-Zt18h6bu.js"])))=>i.map(i=>d[i]);
import{S as Ut}from"./STLExporter-BWTjNwPX.js";import{a as jt}from"./BufferGeometryUtils--iRcySff.js";import{L as K,w as It,a0 as Ft,a1 as Z,D as Wt,u as U,B as pt,o as Rt,a2 as Nt}from"./workspace-stl-BcXvdNg7.js";import{_ as kt,g as N,V as B,Q as ht,e as Bt,G as Gt,ad as Ht,l as $t,m as Vt,b as Lt,B as qt,H as mt,av as Xt,aq as Zt,at as Yt,bc as Kt,a as gt,bd as lt,ai as $,be as Qt,ak as dt,al as Tt,bf as Jt,bg as et,bh as Dt,k as it,bi as nt,I as Y,aX as te}from"./three.module-D8fAnA6V.js";import{_ as vt}from"./preload-helper-BXl3LOEh.js";import{g as ee}from"./mesh-B7co4B87.js";import{a as ne}from"./stl-GQAcx_r2.js";import{s as oe}from"./viewer-source-DlGqn5dA.js";import{e as ie}from"./length-preference-DwIhdKFW.js";function ft(e){return new kt(N.degToRad(e.rotationX??0),N.degToRad(e.rotation),N.degToRad(e.rotationZ??0),"XYZ")}function Ee(e,t){return new B(...t).applyEuler(ft(e)).add(new B(...e.position)).toArray()}const se={X:new B(1,0,0),Y:new B(0,1,0),Z:new B(0,0,1)};function re(e){const t=new Bt().makeRotationFromQuaternion(e).elements,n=Math.hypot(t[0],t[4]),o=i=>+N.radToDeg(i).toFixed(12);return{rotationX:o(n<1e-12?Math.atan2(t[6],t[5]):Math.atan2(-t[9],t[10])),rotation:o(Math.atan2(t[8],n)),rotationZ:n<1e-12?0:o(Math.atan2(-t[4],t[0]))}}function Ae(e,{offset:t,pivot:n,axis:o,angle:i}){if(!Number.isFinite(i)||Math.abs(i)>K.maxRotation)throw new Error("Enter an angle between −360000° and 360000°.");if(![...t,...n].every(Number.isFinite)||n.some(c=>Math.abs(c)>K.maxPosition))throw new Error("Check the offset and pivot coordinates.");const a=new B(...n),s=new ht().setFromAxisAngle(se[o],N.degToRad(i%360)),r=new B(...e.position);i%360&&r.sub(a).applyQuaternion(s).add(a);const l=r.add(new B(...t)).toArray();if(l.some(c=>!Number.isFinite(c)||Math.abs(c)>K.maxPosition))throw new Error("The body would be outside the workspace. Reduce the offset or change the pivot.");if(!(i%360))return{...e,position:l};if(o==="Y"&&!e.rotationX&&!e.rotationZ){const c=e.rotation+i;return{...e,position:l,rotation:Math.abs(c)>K.maxRotation?c%360:c}}const d=s.multiply(new ht().setFromEuler(ft(e))).normalize();return{...e,position:l,...re(d)}}const ot=new WeakMap;function ae(e){return ot.get(e)}async function ze(e){const t=ot.get(e);if(t)return t;const[{buildPart:n},{loadKernel:o}]=await Promise.all([vt(()=>import("./build-DvG4nc0b.js"),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9])),vt(()=>import("./kernel-Zt18h6bu.js"),__vite__mapDeps([10,6]))]).catch(s=>{throw new Error("WebCAD couldn’t build this part. Reload the page and try again.",{cause:s})}),i=await o(),a=ot.get(e)??n(i,e);return ot.set(e,a),a}function ce(e,t=!1){const n=ee(e.mesh),o=jt(n,Math.PI/5);return n.dispose(),t&&o.translate(-e.center[0],-e.center[1],-e.center[2]),o}function le(e){if(e.mesh){const{positions:i,indices:a}=Ft(e.mesh),s=i.map((l,d)=>l*e.size[d%3]),r=new qt().setAttribute("position",new mt(s,3));return a&&r.setIndex(new mt(a,1)),r.computeVertexNormals(),r}if(e.features){const i=ae(e.features);if(!i)throw new Error("Wait for the modeled body to finish rebuilding.");return ce(i,!0)}const[t,n,o]=e.size;return e.kind==="cylinder"?new Xt(t/2,t/2,n,64):e.kind==="sphere"?new Zt(t/2,64,32):new Yt(t,n,o)}function Pt(e){const t=le(e),n=new Ht({color:e.color,side:e.kind==="mesh"?$t:Vt,metalness:.22,roughness:.42}),o=new Lt(t,n);return o.position.fromArray(e.position),o.rotation.copy(ft(e)),o.visible=e.visible,o.name=e.name,o.userData.bodyId=e.id,o.updateMatrixWorld(!0),o}function de(e,t){const n=[];try{for(const o of e.bodies)o.visible&&(t===void 0||o.id===t)&&n.push(Pt(o));if(!n.length&&t!==void 0)throw new Error("Select a visible body to export.");if(!n.length)throw new Error("No visible bodies to export. Show or create a body.");return n}catch(o){throw ut(n),o}}function ut(e){for(const t of e)t.geometry.dispose(),t.material.dispose()}function Ue(e){const t=Pt(e);try{if((t.geometry.index?.count??t.geometry.getAttribute("position").count)/3>ne)throw new Error("Choose bodies with up to 500,000 triangles each.");return oe(new Ut().parse(t,{binary:!0}),`${e.name}.stl`)}finally{ut([t])}}function Be(e){const t=de(e);try{return new Ut().parse(new Gt().add(...t),{binary:!1}).replace(/^(solid|endsolid) exported$/gm,`$1 ${It}`)}finally{ut(t)}}const T=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],H=([e,t,n],o)=>[e*o,t*o,n*o],V=e=>Math.hypot(...e);function st({from:e,to:t}){const n=e.join(","),o=t.join(",");return n<o?`${n}|${o}`:`${o}|${n}`}const wt=new WeakMap;function fe(e,t,n,o,i,a){let s=1/0,r=0;for(const{from:l,to:d}of e){const c=T(l,t),f=T(d,t),u=U(c,n),g=U(f,n),w=Math.max(0,Math.min(u,g)),m=Math.min(i,Math.max(u,g));if(w>m+a)continue;const p=U(c,o),y=U(f,o),S=g-u;if(Math.abs(S)<=a&&(u<=a||u>=i-a))continue;const v=b=>p+(y-p)*(b-u)/S,h=Math.abs(S)<=a?[p,y]:[v(w),v(m)];Math.max(...h)<=a||(r=Math.max(r,...h),Math.min(...h)>a&&(s=Math.min(s,...h)))}return Number.isFinite(s)?s:r}function Ot(e){const t=wt.get(e);if(t)return t;const{positions:n,triangles:o}=e,i=new Map,a=[],s=c=>[n[c*3],n[c*3+1],n[c*3+2]];for(let c=0;c<o.length;c+=3){const f=[s(o[c]),s(o[c+1]),s(o[c+2])],[u,g,w]=f,m=Z(T(g,u),T(w,u)),p=V(m);if(!p)continue;const y=H(m,1/p),S=c/3;a[S]=[];for(let v=0;v<3;v++){const h={from:f[v],to:f[(v+1)%3]},b=st(h),L={normal:y,opposite:f[(v+2)%3],triangle:S},W=i.get(b)??{...h,incidents:[]};W.incidents.push(L),i.set(b,W),a[S].push(W)}}const r=new Map;function l(c,f,u){const g=r.get(c.triangle);if(g)return g;const w=new Set([c.triangle]),m=new Set,p=H(c.normal.map(Math.abs),2e-7);for(const S of w)for(const v of a[S]){const h=v.incidents.find(b=>b.triangle!==S);h&&U(h.normal,c.normal)>=1-1e-8&&Math.abs(U(T(h.opposite,f),c.normal))<=Math.max(u,U(h.opposite.map(Math.abs),p))?w.add(h.triangle):m.add(v)}const y=[...m];for(const S of w)r.set(S,y);return y}const d=new Map;for(const[c,{from:f,to:u,incidents:g}]of i){if(g.length!==2)continue;const[w,m]=g,p=T(u,f),y=V(p);if(y<Wt-1e-10)continue;const S=U(w.normal,m.normal);if(Math.abs(S)>=.9999)continue;const v=T(w.opposite,f),h=T(m.opposite,f),b=Math.max(1e-6,...f.map(P=>Math.abs(P)*2e-7),...u.map(P=>Math.abs(P)*2e-7)),L=U(v,m.normal),W=U(h,w.normal);if(Math.abs(L)<=b||Math.abs(W)<=b||Math.sign(L)!==Math.sign(W))continue;const x=H(p,1/y),_=[w.normal[0]+m.normal[0],w.normal[1]+m.normal[1],w.normal[2]+m.normal[2]],k=H(_,1/V(_)),D=Math.acos(S)/2;let R;d.set(c,{from:f,to:u,length:y,frame:{u:k,v:Z(x,k),n:x},halfAngle:D,concave:L>0,epsilon:b,get limits(){if(R)return R;const P=(X,M)=>{const O=Z(x,Z(M,x));return fe(l(X,f,b),f,x,H(O,1/V(O)),y,b)},q=Math.max(0,Math.min(P(w,v),P(m,h))-8*b);return R={chamfer:Math.min(pt,q),fillet:Math.min(pt,q/Math.tan(D))},R}})}return wt.set(e,d),d}const yt=new WeakMap;function xt(e){const t=yt.get(e);if(t)return t;const n=Ot(e),o=new Map;for(const a of n.values())for(const s of[a.from,a.to]){const r=s.join(","),l=o.get(r);l?l.push(a):o.set(r,[a])}const i=new Map;for(const[a,s]of n){let r=function(p,y){let S=s;for(;;){const v=o.get(p.join(",")).filter(L=>L!==S&&L.concave===s.concave&&Math.abs(L.halfAngle-s.halfAngle)<1e-5&&Math.abs(U(s.frame.n,L.frame.n))>.9999999999&&U(s.frame.u,L.frame.u)>.9999999999);if(v.length!==1)return p;const h=v[0],b=U(s.frame.n,h.frame.n)*y>0?h.to:h.from;if(U(T(b,p),s.frame.n)*y<=0)return p;l.push(h),p=b,S=h}};if(i.has(a))continue;const l=[s],d=r(s.from,-1),c=r(s.to,1);if(l.length===1)continue;const f=V(T(c,d)),u=H(T(c,d),1/f),g=s.frame.u;let w;const m={from:d,to:c,length:f,frame:{n:u,u:g,v:Z(u,g)},concave:s.concave,halfAngle:s.halfAngle,epsilon:l.reduce((p,y)=>Math.max(p,y.epsilon),0),get limits(){return w??=l.reduce((p,y)=>({chamfer:Math.min(p.chamfer,y.limits.chamfer),fillet:Math.min(p.fillet,y.limits.fillet)}),s.limits)}};for(const p of l)i.set(st(p),m);i.set(st(m),m)}return yt.set(e,i),i}function Le(e,t){const n=Ot(e),o=st(t),i=n.get(o)??xt(e).get(o);if(i)return i;for(const a of[n,xt(e)])for(const s of a.values()){const r=(l,d)=>V(T(l,d))<=s.epsilon;if(r(t.from,s.from)&&r(t.to,s.to)||r(t.from,s.to)&&r(t.to,s.from))return s}}function Te(e,t){const n=Math.sin(e.halfAngle),o=Math.cos(e.halfAngle),i=Math.abs(t),a=t>0?Array.from({length:17},(g,w)=>{const m=e.halfAngle*(1-w/8);return[i*(Math.cos(m)-1/o),i*Math.sin(m)]}):[[-i*n,i*o],[-i*n,-i*o]],[s,r]=a[0],[l,d]=a[a.length-1],c=e.epsilon*4,f=[[2*c,0],[s+c*o,r+c*n],...a,[l+c*o,d-c*n]],u=([g,w])=>[-g,w];return{section:e.concave?f.reverse().map(u):f,curve:e.concave?a.map(u):a}}function De(e,t){const n=t>0?t*(1-1/Math.cos(e.halfAngle)):t*Math.sin(e.halfAngle);return e.concave?-n:n}const St=new dt,Q=new B;class ue extends Kt{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],n=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],o=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(o),this.setAttribute("position",new gt(t,3)),this.setAttribute("uv",new gt(n,2))}applyMatrix4(t){const n=this.attributes.instanceStart,o=this.attributes.instanceEnd;return n!==void 0&&(n.applyMatrix4(t),o.applyMatrix4(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let n;t instanceof Float32Array?n=t:Array.isArray(t)&&(n=new Float32Array(t));const o=new lt(n,6,1);return this.setAttribute("instanceStart",new $(o,3,0)),this.setAttribute("instanceEnd",new $(o,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let n;t instanceof Float32Array?n=t:Array.isArray(t)&&(n=new Float32Array(t));const o=new lt(n,6,1);return this.setAttribute("instanceColorStart",new $(o,3,0)),this.setAttribute("instanceColorEnd",new $(o,3,3)),this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new Qt(t.geometry)),this}fromLineSegments(t){const n=t.geometry;return this.setPositions(n.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new dt);const t=this.attributes.instanceStart,n=this.attributes.instanceEnd;t!==void 0&&n!==void 0&&(this.boundingBox.setFromBufferAttribute(t),St.setFromBufferAttribute(n),this.boundingBox.union(St))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Tt),this.boundingBox===null&&this.computeBoundingBox();const t=this.attributes.instanceStart,n=this.attributes.instanceEnd;if(t!==void 0&&n!==void 0){const o=this.boundingSphere.center;this.boundingBox.getCenter(o);let i=0;for(let a=0,s=t.count;a<s;a++)Q.fromBufferAttribute(t,a),i=Math.max(i,o.distanceToSquared(Q)),Q.fromBufferAttribute(n,a),i=Math.max(i,o.distanceToSquared(Q));this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}nt.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new it(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};et.line={uniforms:Dt.merge([nt.common,nt.fog,nt.line]),vertexShader:`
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
		`};class pe extends Jt{constructor(t){super({type:"LineMaterial",uniforms:Dt.clone(et.line.uniforms),vertexShader:et.line.vertexShader,fragmentShader:et.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const rt=new Y,bt=new B,Mt=new B,E=new Y,A=new Y,j=new Y,at=new B,ct=new Bt,z=new te,_t=new B,J=new dt,tt=new Tt,I=new Y;let F,G;function Et(e,t,n){return I.set(0,0,-t,1).applyMatrix4(e.projectionMatrix),I.multiplyScalar(1/I.w),I.x=G/n.width,I.y=G/n.height,I.applyMatrix4(e.projectionMatrixInverse),I.multiplyScalar(1/I.w),Math.abs(Math.max(I.x,I.y))}function he(e,t){const n=e.matrixWorld,o=e.geometry,i=o.attributes.instanceStart,a=o.attributes.instanceEnd,s=Math.min(o.instanceCount,i.count);for(let r=0,l=s;r<l;r++){z.start.fromBufferAttribute(i,r),z.end.fromBufferAttribute(a,r),z.applyMatrix4(n);const d=new B,c=new B;F.distanceSqToSegment(z.start,z.end,c,d),c.distanceTo(d)<G*.5&&t.push({point:c,pointOnLine:d,distance:F.origin.distanceTo(c),object:e,face:null,faceIndex:r,uv:null,uv1:null})}}function me(e,t,n){const o=t.projectionMatrix,a=e.material.resolution,s=e.matrixWorld,r=e.geometry,l=r.attributes.instanceStart,d=r.attributes.instanceEnd,c=Math.min(r.instanceCount,l.count),f=-t.near;F.at(1,j),j.w=1,j.applyMatrix4(t.matrixWorldInverse),j.applyMatrix4(o),j.multiplyScalar(1/j.w),j.x*=a.x/2,j.y*=a.y/2,j.z=0,at.copy(j),ct.multiplyMatrices(t.matrixWorldInverse,s);for(let u=0,g=c;u<g;u++){if(E.fromBufferAttribute(l,u),A.fromBufferAttribute(d,u),E.w=1,A.w=1,E.applyMatrix4(ct),A.applyMatrix4(ct),E.z>f&&A.z>f)continue;if(E.z>f){const v=E.z-A.z,h=(E.z-f)/v;E.lerp(A,h)}else if(A.z>f){const v=A.z-E.z,h=(A.z-f)/v;A.lerp(E,h)}E.applyMatrix4(o),A.applyMatrix4(o),E.multiplyScalar(1/E.w),A.multiplyScalar(1/A.w),E.x*=a.x/2,E.y*=a.y/2,A.x*=a.x/2,A.y*=a.y/2,z.start.copy(E),z.start.z=0,z.end.copy(A),z.end.z=0;const m=z.closestPointToPointParameter(at,!0);z.at(m,_t);const p=N.lerp(E.z,A.z,m),y=p>=-1&&p<=1,S=at.distanceTo(_t)<G*.5;if(y&&S){z.start.fromBufferAttribute(l,u),z.end.fromBufferAttribute(d,u),z.start.applyMatrix4(s),z.end.applyMatrix4(s);const v=new B,h=new B;F.distanceSqToSegment(z.start,z.end,h,v),n.push({point:h,pointOnLine:v,distance:F.origin.distanceTo(h),object:e,face:null,faceIndex:u,uv:null,uv1:null})}}}class Pe extends Lt{constructor(t=new ue,n=new pe({color:Math.random()*16777215})){super(t,n),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const t=this.geometry,n=t.attributes.instanceStart,o=t.attributes.instanceEnd,i=new Float32Array(2*n.count);for(let s=0,r=0,l=n.count;s<l;s++,r+=2)bt.fromBufferAttribute(n,s),Mt.fromBufferAttribute(o,s),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+bt.distanceTo(Mt);const a=new lt(i,2,1);return t.setAttribute("instanceDistanceStart",new $(a,1,0)),t.setAttribute("instanceDistanceEnd",new $(a,1,1)),this}raycast(t,n){const o=this.material.worldUnits,i=t.camera;i===null&&!o&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');const a=t.params.Line2!==void 0&&t.params.Line2.threshold||0;F=t.ray;const s=this.matrixWorld,r=this.geometry,l=this.material;G=l.linewidth+a,r.boundingSphere===null&&r.computeBoundingSphere(),tt.copy(r.boundingSphere).applyMatrix4(s);let d;if(o)d=G*.5;else{const f=Math.max(i.near,tt.distanceToPoint(F.origin));d=Et(i,f,l.resolution)}if(tt.radius+=d,F.intersectsSphere(tt)===!1)return;r.boundingBox===null&&r.computeBoundingBox(),J.copy(r.boundingBox).applyMatrix4(s);let c;if(o)c=G*.5;else{const f=Math.max(i.near,J.distanceToPoint(F.origin));c=Et(i,f,l.resolution)}J.expandByScalar(c),F.intersectsBox(J)!==!1&&(o?he(this,n):me(this,i,n))}onBeforeRender(t){const n=this.material.uniforms;n&&n.resolution&&(t.getViewport(rt),this.material.uniforms.resolution.value.set(rt.z,rt.w))}}function At(e,t,n,o){const i=e.clone().project(t);return new it((i.x+1)*n/2,(1-i.y)*o/2)}function Oe(e,t,n,o,i,a=!1){if(o<=0||i<=0)return null;const s=At(e,n,o,i);if(!a&&(s.x<0||s.y<0||s.x>o||s.y>i))return null;const r=i*n.zoom/(n.top-n.bottom),l=At(e.clone().addScaledVector(t,1/r),n,o,i).sub(s),d=l.length(),c=d<.1?new it(0,-1):l.divideScalar(d),f=g=>new it(N.clamp(s.x+c.x*g,24,o-24),N.clamp(s.y+c.y*g,24,i-24));let u=f(34);return s.distanceToSquared(u)<30**2&&(u=f(-34)),{x:s.x,y:s.y,handleX:u.x,handleY:u.y,dx:c.x,dy:c.y,pixelsPerMillimeter:r*Math.max(.35,d),fieldOnLeft:u.x>o-220,fieldAbove:u.y>i-100}}const zt=(e,t,n)=>(t[0]-e[0])*(n[1]-e[1])-(t[1]-e[1])*(n[0]-e[0]);function Ce({positions:e,triangles:t},n){const{anchor:o}=n,{u:i,v:a,n:s}=Rt(n),r=U(o,s),l="normal"in n,d=l?Math.max(...o.map(Math.abs)):Math.abs(r),c=Math.max(1e-6,d*(l?4e-7:2e-7)),f=[U(o,i),U(o,a)],u=Nt(n),g=[],w=new Map,m=new Map;let p=-1;const y=(x,_)=>e[x*3]*_[0]+e[x*3+1]*_[1]+e[x*3+2]*_[2],S=x=>{let _=m.get(x);return _===void 0&&(_=`${e[x*3]},${e[x*3+1]},${e[x*3+2]}`,m.set(x,_)),_},v=s.map(x=>Math.abs(x)*2e-7);for(let x=0;x<t.length;x+=3){const _=[t[x],t[x+1],t[x+2]],k=_.map(M=>y(M,s));if(k.some((M,O)=>{const C=_[O]*3,Ct=Math.abs(e[C])*v[0]+Math.abs(e[C+1])*v[1]+Math.abs(e[C+2])*v[2];return Math.abs(M-r)>Math.max(c,Ct)}))continue;const D=_.map(M=>[y(M,i),y(M,a)]),R=zt(...D);if(R*u<=0)continue;R<0&&D.reverse();const P=_.map(S),q=P.map((M,O)=>{const C=P[(O+1)%3];return M<C?`${M}:${C}`:`${C}:${M}`}),X=g.length;g.push({points:D,edges:q,offset:k[0],triangle:x/3});for(const M of q){const O=w.get(M);O?O.push(X):w.set(M,[X])}p===-1&&D.every((M,O)=>{const C=D[(O+1)%3];return zt(M,C,f)>=-c*Math.hypot(C[0]-M[0],C[1]-M[1])})&&(p=X)}if(p===-1)return null;const h=new Set([p]);let b=g[p].triangle;const L=[],W=[];for(const x of h){const{points:_,edges:k,triangle:D}=g[x];b=Math.min(b,D),L.push(_),W.push(D);for(const R of k)for(const P of w.get(R))h.add(P)}return{paths:L,triangleIndices:W,offset:g[p].offset,epsilon:c,component:b}}function je(e){const t=new Map;for(const i of e)for(const[a,s]of i.entries()){const r=i[(a+1)%i.length];t.delete(`${r}:${s}`)||t.set(`${s}:${r}`,[s,r])}const n=new Map;for(const[i,a]of t.values()){const s=n.get(String(i));s?s.push(a):n.set(String(i),[a])}const o=[];for(const[i]of t.values()){if(!n.get(String(i))?.length)continue;const a=[i];let s=n.get(String(i))?.pop();for(;s&&String(s)!==String(i);)a.push(s),s=n.get(String(s))?.pop();s&&a.length>=3&&o.push(a)}return o}const Ie="motor-mount";function Fe(e="mm",t=134){const n=r=>ie(r,e),o=(r,l,d)=>({shape:"rectangle",center:[0,n(d)],centerU:!0,width:n(r),height:n(l)}),i=(r,l,d)=>({shape:"circle",center:[n(l),n(d)],diameter:n(r),centerU:l===0||void 0});function a(r,l,d,c){return[i(r,-l,d),{...i(r*.72,l+6,d+5),equalTo:0,mirrorTo:0},{...i(r*1.25,-l,c),equalTo:0},{...i(r*.8,l-6,c-5),equalTo:0,mirrorTo:2}]}const s=(r,l,d,c)=>({type:"extrude",mode:r,plane:l,profiles:c,depth:n(d)});return[s("add",{axis:"XZ",offset:0},12,[o(t,72,4)]),s("add",{axis:"XY",offset:n(-10)},14,[o(78,64,39)]),s("add",{cap:1},10,[i(48,0,44)]),s("cut",{cap:2},25,[i(30,0,44)]),s("cut",{cap:2},3.5,[i(38,0,44)]),s("cut",{cap:1},15,a(7,28,28,60)),s("cut",{cap:0},13,a(9,48,-19,26)),{type:"finish",target:0,style:"chamfer",size:n(7)},{type:"finish",target:1,style:"fillet",size:n(9)}]}export{Pe as L,Ie as M,ue as a,pe as b,ae as c,Ce as d,je as e,Le as f,ft as g,Oe as h,De as i,xt as j,Ot as k,Ae as l,st as m,Pt as n,Ue as o,ze as p,Be as q,Fe as r,Ee as s,At as t,ut as u,de as v,ce as w,Te as x};
