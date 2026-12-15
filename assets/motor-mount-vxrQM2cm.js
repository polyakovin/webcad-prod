const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/build-B0G93-Ba.js","assets/model-DJ1qgGhM.js","assets/length-preference-Fa7bM4zd.js","assets/site-header-DV6pIkuw.js","assets/site-header-BtNhwe_J.css","assets/solid-CAk9FnNt.js","assets/three.module-CYBzxyDN.js","assets/STLExporter-hecWXExg.js","assets/mesh-BLwDam1O.js","assets/BufferGeometryUtils-CEhhATJZ.js","assets/preload-helper-BXl3LOEh.js","assets/workspace-stl-Bx8SeIVY.js","assets/limits-wJqZJrpW.js","assets/stl-DUe_HjuU.js","assets/viewer-source-D0vG72SP.js","assets/save-file-DfOfZZjr.js","assets/language-0uSthbiI.js","assets/save-file-CdG0YzU4.css","assets/kernel-Zt18h6bu.js"])))=>i.map(i=>d[i]);
import{S as Lt}from"./STLExporter-hecWXExg.js";import{t as Wt}from"./BufferGeometryUtils-CEhhATJZ.js";import{L as Q,y as Tt,N as Rt,Z as Nt,_ as V,n as B,x as pt,l as kt,$ as Gt}from"./model-DJ1qgGhM.js";import{aL as $t,b as N,V as L,Q as ht,Z as Dt,k as Ht,d as Vt,X as Xt,au as qt,f as Pt,v as Zt,F as mt,_ as Yt,t as Qt,c as Kt,aM as Jt,a3 as gt,aN as lt,aO as X,aP as te,B as ft,s as Ot,aQ as ee,aR as et,aS as Ct,a as st,aT as nt,av as Y,ar as ne}from"./three.module-CYBzxyDN.js";import{_ as vt}from"./preload-helper-BXl3LOEh.js";import{g as oe}from"./mesh-BLwDam1O.js";import{w as se}from"./workspace-stl-Bx8SeIVY.js";import{a as ie}from"./stl-DUe_HjuU.js";import{s as re}from"./viewer-source-D0vG72SP.js";import{e as ae}from"./length-preference-Fa7bM4zd.js";function dt(e){return new $t(N.degToRad(e.rotationX??0),N.degToRad(e.rotation),N.degToRad(e.rotationZ??0),"XYZ")}function Le(e,t){return new L(...t).applyEuler(dt(e)).add(new L(...e.position)).toArray()}const ce={X:new L(1,0,0),Y:new L(0,1,0),Z:new L(0,0,1)};function le(e){const t=new Dt().makeRotationFromQuaternion(e).elements,n=Math.hypot(t[0],t[4]),o=i=>+N.radToDeg(i).toFixed(12);return{rotationX:o(n<1e-12?Math.atan2(t[6],t[5]):Math.atan2(-t[9],t[10])),rotation:o(Math.atan2(t[8],n)),rotationZ:n<1e-12?0:o(Math.atan2(-t[4],t[0]))}}function Te(e,{offset:t,pivot:n,axis:o,angle:i}){if(!Number.isFinite(i)||Math.abs(i)>Q.maxRotation)throw new Error("Enter an angle between −360000° and 360000°.");if(![...t,...n].every(Number.isFinite)||n.some(c=>Math.abs(c)>Q.maxPosition))throw new Error("Check the offset and pivot coordinates.");const r=new L(...n),s=new ht().setFromAxisAngle(ce[o],N.degToRad(i%360)),a=new L(...e.position);i%360&&a.sub(r).applyQuaternion(s).add(r);const l=a.add(new L(...t)).toArray();if(l.some(c=>!Number.isFinite(c)||Math.abs(c)>Q.maxPosition))throw new Error("The body would be outside the workspace. Reduce the offset or change the pivot.");if(!(i%360))return{...e,position:l};if(o==="Y"&&!e.rotationX&&!e.rotationZ){const c=e.rotation+i;return{...e,position:l,rotation:Math.abs(c)>Q.maxRotation?c%360:c}}const d=s.multiply(new ht().setFromEuler(dt(e))).normalize();return{...e,position:l,...le(d)}}const ot=new WeakMap;function fe(e){return ot.get(e)}async function wt(e){const t=ot.get(e);if(t)return t;const[{buildPart:n},{loadKernel:o}]=await Promise.all([vt(()=>import("./build-B0G93-Ba.js"),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17])),vt(()=>import("./kernel-Zt18h6bu.js"),__vite__mapDeps([18,10]))]).catch(s=>{throw new Error("WebCAD couldn’t build this part. Reload the page and try again.",{cause:s})}),i=await o(),r=ot.get(e)??n(i,e);return ot.set(e,r),r}async function De(e,t){if(e.features){const r=await wt(e.features),[s]=e.features,a=s.type==="imported-mesh"&&e.features.length===1?s.size:r.size;return{...e,size:a}}if(!e.mesh||e.size.some(r=>r<Tt))return e;const{mesh:n,...o}=e,i=[{type:"imported-mesh",mesh:n,size:e.size}];try{return await wt(i),{...o,features:i}}catch(r){return r instanceof Rt||t?.(r),e}}function de(e,t=!1){const n=oe(e.mesh),o=Wt(n,Math.PI/5);return n.dispose(),t&&o.translate(-e.center[0],-e.center[1],-e.center[2]),o}function ue(e){if(e.mesh){const{positions:i,indices:r}=Nt(e.mesh,e.size),s=new Zt().setAttribute("position",new mt(i,3));return r&&s.setIndex(new mt(r,1)),s.computeVertexNormals(),s}if(e.features){const i=fe(e.features);if(!i)throw new Error("Wait for the modeled body to finish rebuilding.");return de(i,!0)}const[t,n,o]=e.size;return e.kind==="cylinder"?new Yt(t/2,t/2,n,64):e.kind==="sphere"?new Qt(t/2,64,32):new Kt(t,n,o)}function jt(e){const t=ue(e),n=new Vt({color:e.color,side:e.mesh?Xt:qt,metalness:.22,roughness:.42}),o=new Pt(t,n);return o.position.fromArray(e.position),o.rotation.copy(dt(e)),o.visible=e.visible,o.name=e.name,o.userData.bodyId=e.id,o.updateMatrixWorld(!0),o}function pe(e,t){const n=[];try{for(const o of e.bodies)o.visible&&(t===void 0||o.id===t)&&n.push(jt(o));if(!n.length&&t!==void 0)throw new Error("Select a visible body to export.");if(!n.length)throw new Error("No visible bodies to export. Show or create a body.");return n}catch(o){throw ut(n),o}}function ut(e){for(const t of e)t.geometry.dispose(),t.material.dispose()}function Pe(e){const t=jt(e);try{if((t.geometry.index?.count??t.geometry.getAttribute("position").count)/3>ie)throw new Error("Choose bodies with up to 500,000 triangles each.");return re(new Lt().parse(t,{binary:!0}),`${e.name}.stl`)}finally{ut([t])}}function Oe(e){const t=pe(e);try{return new Lt().parse(new Ht().add(...t),{binary:!1}).replace(/^(solid|endsolid) exported$/gm,`$1 ${se}`)}finally{ut(t)}}const T=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],G=([e,t,n],o)=>[e*o,t*o,n*o],$=e=>Math.hypot(...e);function it({from:e,to:t}){const n=e.join(","),o=t.join(",");return n<o?`${n}|${o}`:`${o}|${n}`}const yt=new WeakMap,he=25,xt=new WeakMap;function Ce(e){const{positions:t,triangles:n}=e;if(n.length<3*1e4)return e;const o=xt.get(e);if(o)return o;const i=t.length/3,r=Math.cos(he*Math.PI/180),s=new Map,a=new Uint8Array(n.length/3),l=new Float64Array(n.length),d=f=>[t[f*3],t[f*3+1],t[f*3+2]];for(let f=0;f<n.length;f+=3){const u=d(n[f]),w=d(n[f+1]),y=d(n[f+2]),m=V(T(w,u),T(y,u)),p=G(m,1/$(m));l.set(p,f);for(let g=0;g<3;g++){const M=n[f+g],v=n[f+(g+1)%3],h=v*i+M,x=s.get(h);if(x===void 0){s.set(M*i+v,f);continue}s.delete(h);const E=p[0]*l[x]+p[1]*l[x+1]+p[2]*l[x+2];(E<=r+1e-5||E>=1-1e-7)&&(a[f/3]=a[x/3]=1)}}const c=s.size?e:{positions:t,triangles:n.filter((f,u)=>a[Math.floor(u/3)])};return xt.set(e,c),c}function me(e,t,n,o,i,r){let s=1/0,a=0;for(const{from:l,to:d}of e){const c=T(l,t),f=T(d,t),u=B(c,n),w=B(f,n),y=Math.max(0,Math.min(u,w)),m=Math.min(i,Math.max(u,w));if(y>m+r)continue;const p=B(c,o),g=B(f,o),M=w-u;if(Math.abs(M)<=r&&(u<=r||u>=i-r))continue;const v=x=>p+(g-p)*(x-u)/M,h=Math.abs(M)<=r?[p,g]:[v(y),v(m)];Math.max(...h)<=r||(a=Math.max(a,...h),Math.min(...h)>r&&(s=Math.min(s,...h)))}return Number.isFinite(s)?s:a}function Ft(e){const t=yt.get(e);if(t)return t;const{positions:n,triangles:o}=e,i=new Map,r=[],s=c=>[n[c*3],n[c*3+1],n[c*3+2]];for(let c=0;c<o.length;c+=3){const f=[s(o[c]),s(o[c+1]),s(o[c+2])],[u,w,y]=f,m=V(T(w,u),T(y,u)),p=$(m);if(!p)continue;const g=G(m,1/p),M=c/3;r[M]=[];for(let v=0;v<3;v++){const h={from:f[v],to:f[(v+1)%3]},x=it(h),E={normal:g,opposite:f[(v+2)%3],triangle:M},W=i.get(x)??{...h,incidents:[]};W.incidents.push(E),i.set(x,W),r[M].push(W)}}const a=new Map;function l(c,f,u){const w=a.get(c.triangle);if(w)return w;const y=new Set([c.triangle]),m=new Set,p=G(c.normal.map(Math.abs),2e-7);for(const M of y)for(const v of r[M]){const h=v.incidents.find(x=>x.triangle!==M);h&&B(h.normal,c.normal)>=1-1e-8&&Math.abs(B(T(h.opposite,f),c.normal))<=Math.max(u,B(h.opposite.map(Math.abs),p))?y.add(h.triangle):m.add(v)}const g=[...m];for(const M of y)a.set(M,g);return g}const d=new Map;for(const[c,{from:f,to:u,incidents:w}]of i){if(w.length!==2)continue;const[y,m]=w,p=T(u,f),g=$(p);if(g<Tt-1e-10)continue;const M=B(y.normal,m.normal);if(Math.abs(M)>=.9999)continue;const v=T(y.opposite,f),h=T(m.opposite,f),x=Math.max(1e-6,...f.map(P=>Math.abs(P)*2e-7),...u.map(P=>Math.abs(P)*2e-7)),E=B(v,m.normal),W=B(h,y.normal);if(Math.abs(E)<=x||Math.abs(W)<=x||Math.sign(E)!==Math.sign(W))continue;const S=G(p,1/g),_=[y.normal[0]+m.normal[0],y.normal[1]+m.normal[1],y.normal[2]+m.normal[2]],k=G(_,1/$(_)),D=Math.acos(M)/2;let R;d.set(c,{from:f,to:u,length:g,frame:{u:k,v:V(S,k),n:S},halfAngle:D,concave:E>0,epsilon:x,get limits(){if(R)return R;const P=(Z,b)=>{const O=V(S,V(b,S));return me(l(Z,f,x),f,S,G(O,1/$(O)),g,x)},q=Math.max(0,Math.min(P(y,v),P(m,h))-8*x);return R={chamfer:Math.min(pt,q),fillet:Math.min(pt,q/Math.tan(D))},R}})}return yt.set(e,d),d}const St=new WeakMap;function Mt(e){const t=St.get(e);if(t)return t;const n=Ft(e),o=new Map;for(const r of n.values())for(const s of[r.from,r.to]){const a=s.join(","),l=o.get(a);l?l.push(r):o.set(a,[r])}const i=new Map;for(const[r,s]of n){let a=function(p,g){let M=s;for(;;){const v=o.get(p.join(",")).filter(E=>E!==M&&E.concave===s.concave&&Math.abs(E.halfAngle-s.halfAngle)<1e-5&&Math.abs(B(s.frame.n,E.frame.n))>.9999999999&&B(s.frame.u,E.frame.u)>.9999999999);if(v.length!==1)return p;const h=v[0],x=B(s.frame.n,h.frame.n)*g>0?h.to:h.from;if(B(T(x,p),s.frame.n)*g<=0)return p;l.push(h),p=x,M=h}};if(i.has(r))continue;const l=[s],d=a(s.from,-1),c=a(s.to,1);if(l.length===1)continue;const f=$(T(c,d)),u=G(T(c,d),1/f),w=s.frame.u;let y;const m={from:d,to:c,length:f,frame:{n:u,u:w,v:V(u,w)},concave:s.concave,halfAngle:s.halfAngle,epsilon:l.reduce((p,g)=>Math.max(p,g.epsilon),0),get limits(){return y??=l.reduce((p,g)=>({chamfer:Math.min(p.chamfer,g.limits.chamfer),fillet:Math.min(p.fillet,g.limits.fillet)}),s.limits)}};for(const p of l)i.set(it(p),m);i.set(it(m),m)}return St.set(e,i),i}function je(e,t){const n=Ft(e),o=it(t),i=n.get(o)??Mt(e).get(o);if(i)return i;for(const r of[n,Mt(e)])for(const s of r.values()){const a=(l,d)=>$(T(l,d))<=s.epsilon;if(a(t.from,s.from)&&a(t.to,s.to)||a(t.from,s.to)&&a(t.to,s.from))return s}}function Fe(e,t){const n=Math.sin(e.halfAngle),o=Math.cos(e.halfAngle),i=Math.abs(t),r=t>0?Array.from({length:17},(w,y)=>{const m=e.halfAngle*(1-y/8);return[i*(Math.cos(m)-1/o),i*Math.sin(m)]}):[[-i*n,i*o],[-i*n,-i*o]],[s,a]=r[0],[l,d]=r[r.length-1],c=e.epsilon*4,f=[[2*c,0],[s+c*o,a+c*n],...r,[l+c*o,d-c*n]],u=([w,y])=>[-w,y];return{section:e.concave?f.reverse().map(u):f,curve:e.concave?r.map(u):r}}function Ie(e,t){const n=t>0?t*(1-1/Math.cos(e.halfAngle)):t*Math.sin(e.halfAngle);return e.concave?-n:n}const bt=new ft,K=new L;class ge extends Jt{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],n=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],o=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(o),this.setAttribute("position",new gt(t,3)),this.setAttribute("uv",new gt(n,2))}applyMatrix4(t){const n=this.attributes.instanceStart,o=this.attributes.instanceEnd;return n!==void 0&&(n.applyMatrix4(t),o.applyMatrix4(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let n;t instanceof Float32Array?n=t:Array.isArray(t)&&(n=new Float32Array(t));const o=new lt(n,6,1);return this.setAttribute("instanceStart",new X(o,3,0)),this.setAttribute("instanceEnd",new X(o,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let n;t instanceof Float32Array?n=t:Array.isArray(t)&&(n=new Float32Array(t));const o=new lt(n,6,1);return this.setAttribute("instanceColorStart",new X(o,3,0)),this.setAttribute("instanceColorEnd",new X(o,3,3)),this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new te(t.geometry)),this}fromLineSegments(t){const n=t.geometry;return this.setPositions(n.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ft);const t=this.attributes.instanceStart,n=this.attributes.instanceEnd;t!==void 0&&n!==void 0&&(this.boundingBox.setFromBufferAttribute(t),bt.setFromBufferAttribute(n),this.boundingBox.union(bt))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ot),this.boundingBox===null&&this.computeBoundingBox();const t=this.attributes.instanceStart,n=this.attributes.instanceEnd;if(t!==void 0&&n!==void 0){const o=this.boundingSphere.center;this.boundingBox.getCenter(o);let i=0;for(let r=0,s=t.count;r<s;r++)K.fromBufferAttribute(t,r),i=Math.max(i,o.distanceToSquared(K)),K.fromBufferAttribute(n,r),i=Math.max(i,o.distanceToSquared(K));this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}nt.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new st(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};et.line={uniforms:Ct.merge([nt.common,nt.fog,nt.line]),vertexShader:`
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
		`};class ve extends ee{constructor(t){super({type:"LineMaterial",uniforms:Ct.clone(et.line.uniforms),vertexShader:et.line.vertexShader,fragmentShader:et.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const rt=new Y,_t=new L,Et=new L,A=new Y,z=new Y,j=new Y,at=new L,ct=new Dt,U=new ne,At=new L,J=new ft,tt=new Ot,F=new Y;let I,H;function zt(e,t,n){return F.set(0,0,-t,1).applyMatrix4(e.projectionMatrix),F.multiplyScalar(1/F.w),F.x=H/n.width,F.y=H/n.height,F.applyMatrix4(e.projectionMatrixInverse),F.multiplyScalar(1/F.w),Math.abs(Math.max(F.x,F.y))}function we(e,t){const n=e.matrixWorld,o=e.geometry,i=o.attributes.instanceStart,r=o.attributes.instanceEnd,s=Math.min(o.instanceCount,i.count);for(let a=0,l=s;a<l;a++){U.start.fromBufferAttribute(i,a),U.end.fromBufferAttribute(r,a),U.applyMatrix4(n);const d=new L,c=new L;I.distanceSqToSegment(U.start,U.end,c,d),c.distanceTo(d)<H*.5&&t.push({point:c,pointOnLine:d,distance:I.origin.distanceTo(c),object:e,face:null,faceIndex:a,uv:null,uv1:null})}}function ye(e,t,n){const o=t.projectionMatrix,r=e.material.resolution,s=e.matrixWorld,a=e.geometry,l=a.attributes.instanceStart,d=a.attributes.instanceEnd,c=Math.min(a.instanceCount,l.count),f=-t.near;I.at(1,j),j.w=1,j.applyMatrix4(t.matrixWorldInverse),j.applyMatrix4(o),j.multiplyScalar(1/j.w),j.x*=r.x/2,j.y*=r.y/2,j.z=0,at.copy(j),ct.multiplyMatrices(t.matrixWorldInverse,s);for(let u=0,w=c;u<w;u++){if(A.fromBufferAttribute(l,u),z.fromBufferAttribute(d,u),A.w=1,z.w=1,A.applyMatrix4(ct),z.applyMatrix4(ct),A.z>f&&z.z>f)continue;if(A.z>f){const v=A.z-z.z,h=(A.z-f)/v;A.lerp(z,h)}else if(z.z>f){const v=z.z-A.z,h=(z.z-f)/v;z.lerp(A,h)}A.applyMatrix4(o),z.applyMatrix4(o),A.multiplyScalar(1/A.w),z.multiplyScalar(1/z.w),A.x*=r.x/2,A.y*=r.y/2,z.x*=r.x/2,z.y*=r.y/2,U.start.copy(A),U.start.z=0,U.end.copy(z),U.end.z=0;const m=U.closestPointToPointParameter(at,!0);U.at(m,At);const p=N.lerp(A.z,z.z,m),g=p>=-1&&p<=1,M=at.distanceTo(At)<H*.5;if(g&&M){U.start.fromBufferAttribute(l,u),U.end.fromBufferAttribute(d,u),U.start.applyMatrix4(s),U.end.applyMatrix4(s);const v=new L,h=new L;I.distanceSqToSegment(U.start,U.end,h,v),n.push({point:h,pointOnLine:v,distance:I.origin.distanceTo(h),object:e,face:null,faceIndex:u,uv:null,uv1:null})}}}class We extends Pt{constructor(t=new ge,n=new ve({color:Math.random()*16777215})){super(t,n),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const t=this.geometry,n=t.attributes.instanceStart,o=t.attributes.instanceEnd,i=new Float32Array(2*n.count);for(let s=0,a=0,l=n.count;s<l;s++,a+=2)_t.fromBufferAttribute(n,s),Et.fromBufferAttribute(o,s),i[a]=a===0?0:i[a-1],i[a+1]=i[a]+_t.distanceTo(Et);const r=new lt(i,2,1);return t.setAttribute("instanceDistanceStart",new X(r,1,0)),t.setAttribute("instanceDistanceEnd",new X(r,1,1)),this}raycast(t,n){const o=this.material.worldUnits,i=t.camera;i===null&&!o&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');const r=t.params.Line2!==void 0&&t.params.Line2.threshold||0;I=t.ray;const s=this.matrixWorld,a=this.geometry,l=this.material;H=l.linewidth+r,a.boundingSphere===null&&a.computeBoundingSphere(),tt.copy(a.boundingSphere).applyMatrix4(s);let d;if(o)d=H*.5;else{const f=Math.max(i.near,tt.distanceToPoint(I.origin));d=zt(i,f,l.resolution)}if(tt.radius+=d,I.intersectsSphere(tt)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),J.copy(a.boundingBox).applyMatrix4(s);let c;if(o)c=H*.5;else{const f=Math.max(i.near,J.distanceToPoint(I.origin));c=zt(i,f,l.resolution)}J.expandByScalar(c),I.intersectsBox(J)!==!1&&(o?we(this,n):ye(this,i,n))}onBeforeRender(t){const n=this.material.uniforms;n&&n.resolution&&(t.getViewport(rt),this.material.uniforms.resolution.value.set(rt.z,rt.w))}}function Ut(e,t,n,o){const i=e.clone().project(t);return new st((i.x+1)*n/2,(1-i.y)*o/2)}function Re(e,t,n,o,i,r=!1){if(o<=0||i<=0)return null;const s=Ut(e,n,o,i);if(!r&&(s.x<0||s.y<0||s.x>o||s.y>i))return null;const a=i*n.zoom/(n.top-n.bottom),l=Ut(e.clone().addScaledVector(t,1/a),n,o,i).sub(s),d=l.length(),c=d<.1?new st(0,-1):l.divideScalar(d),f=w=>new st(N.clamp(s.x+c.x*w,24,o-24),N.clamp(s.y+c.y*w,24,i-24));let u=f(34);return s.distanceToSquared(u)<30**2&&(u=f(-34)),{x:s.x,y:s.y,handleX:u.x,handleY:u.y,dx:c.x,dy:c.y,pixelsPerMillimeter:a*Math.max(.35,d),fieldOnLeft:u.x>o-220,fieldAbove:u.y>i-100}}const Bt=(e,t,n)=>(t[0]-e[0])*(n[1]-e[1])-(t[1]-e[1])*(n[0]-e[0]);function Ne({positions:e,triangles:t},n){const{anchor:o}=n,{u:i,v:r,n:s}=kt(n),a=B(o,s),l="normal"in n,d=l?Math.max(...o.map(Math.abs)):Math.abs(a),c=Math.max(1e-6,d*(l?4e-7:2e-7)),f=[B(o,i),B(o,r)],u=Gt(n),w=[],y=new Map,m=new Map;let p=-1;const g=(S,_)=>e[S*3]*_[0]+e[S*3+1]*_[1]+e[S*3+2]*_[2],M=S=>{let _=m.get(S);return _===void 0&&(_=`${e[S*3]},${e[S*3+1]},${e[S*3+2]}`,m.set(S,_)),_},v=s.map(S=>Math.abs(S)*2e-7);for(let S=0;S<t.length;S+=3){const _=[t[S],t[S+1],t[S+2]],k=_.map(b=>g(b,s));if(k.some((b,O)=>{const C=_[O]*3,It=Math.abs(e[C])*v[0]+Math.abs(e[C+1])*v[1]+Math.abs(e[C+2])*v[2];return Math.abs(b-a)>Math.max(c,It)}))continue;const D=_.map(b=>[g(b,i),g(b,r)]),R=Bt(...D);if(R*u<=0)continue;R<0&&D.reverse();const P=_.map(M),q=P.map((b,O)=>{const C=P[(O+1)%3];return b<C?`${b}:${C}`:`${C}:${b}`}),Z=w.length;w.push({points:D,edges:q,offset:k[0],triangle:S/3});for(const b of q){const O=y.get(b);O?O.push(Z):y.set(b,[Z])}p===-1&&D.every((b,O)=>{const C=D[(O+1)%3];return Bt(b,C,f)>=-c*Math.hypot(C[0]-b[0],C[1]-b[1])})&&(p=Z)}if(p===-1)return null;const h=new Set([p]);let x=w[p].triangle;const E=[],W=[];for(const S of h){const{points:_,edges:k,triangle:D}=w[S];x=Math.min(x,D),E.push(_),W.push(D);for(const R of k)for(const P of y.get(R))h.add(P)}return{paths:E,triangleIndices:W,offset:w[p].offset,epsilon:c,component:x}}function ke(e){const t=new Map;for(const i of e)for(const[r,s]of i.entries()){const a=i[(r+1)%i.length];t.delete(`${a}:${s}`)||t.set(`${s}:${a}`,[s,a])}const n=new Map;for(const[i,r]of t.values()){const s=n.get(String(i));s?s.push(r):n.set(String(i),[r])}const o=[];for(const[i]of t.values()){if(!n.get(String(i))?.length)continue;const r=[i];let s=n.get(String(i))?.pop();for(;s&&String(s)!==String(i);)r.push(s),s=n.get(String(s))?.pop();s&&r.length>=3&&o.push(r)}return o}const Ge="motor-mount";function $e(e="mm",t=134){const n=a=>ae(a,e),o=(a,l,d)=>({shape:"rectangle",center:[0,n(d)],centerU:!0,width:n(a),height:n(l)}),i=(a,l,d)=>({shape:"circle",center:[n(l),n(d)],diameter:n(a),centerU:l===0||void 0});function r(a,l,d,c){return[i(a,-l,d),{...i(a*.72,l+6,d+5),equalTo:0,mirrorTo:0},{...i(a*1.25,-l,c),equalTo:0},{...i(a*.8,l-6,c-5),equalTo:0,mirrorTo:2}]}const s=(a,l,d,c)=>({type:"extrude",mode:a,plane:l,profiles:c,depth:n(d)});return[s("add",{axis:"XZ",offset:0},12,[o(t,72,4)]),s("add",{axis:"XY",offset:n(-10)},14,[o(78,64,39)]),s("add",{cap:1},10,[i(48,0,44)]),s("cut",{cap:2},25,[i(30,0,44)]),s("cut",{cap:2},3.5,[i(38,0,44)]),s("cut",{cap:1},15,r(7,28,28,60)),s("cut",{cap:0},13,r(9,48,-19,26)),{type:"finish",target:0,style:"chamfer",size:n(7)},{type:"finish",target:1,style:"fillet",size:n(9)}]}export{Fe as A,We as L,Ge as M,ge as a,ve as b,fe as c,Ne as d,ke as e,je as f,dt as g,Re as h,Ce as i,Ie as j,Mt as k,Ft as l,it as m,Te as n,jt as o,wt as p,he as q,Pe as r,Le as s,Ut as t,Oe as u,De as v,$e as w,pe as x,ut as y,de as z};
