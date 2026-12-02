(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const t of document.querySelectorAll('link[rel="modulepreload"]'))s(t);new MutationObserver(t=>{for(const n of t)if(n.type==="childList")for(const r of n.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&s(r)}).observe(document,{childList:!0,subtree:!0});function i(t){const n={};return t.integrity&&(n.integrity=t.integrity),t.referrerPolicy&&(n.referrerPolicy=t.referrerPolicy),t.crossOrigin==="use-credentials"?n.credentials="include":t.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function s(t){if(t.ep)return;t.ep=!0;const n=i(t);fetch(t.href,n)}})();const f="webcad.length-units",c=new EventTarget;function l(){try{const e=window.localStorage.getItem(f);if(e==="mm"||e==="in")return e}catch{}return"mm"}let d=l();const b=()=>d;function u(e){e!==d&&(d=e,c.dispatchEvent(new Event("change")))}function L(e){u(e);try{window.localStorage.setItem(f,e)}catch{}}function E(e){return c.addEventListener("change",e),()=>c.removeEventListener("change",e)}typeof window<"u"&&(window.addEventListener("storage",e=>{(e.key===f||e.key===null)&&u(l())}),window.addEventListener("pageshow",e=>{e.persisted&&u(l())}));function k(e){e.innerHTML=`
    <button class="settings-toggle" type="button" title="Settings" aria-label="Settings" aria-haspopup="dialog">
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
        <path d="M4 6h16M4 12h16M4 18h16M8 4v4m8 2v4m-6 2v4"/>
      </svg>
    </button>
    <dialog class="site-settings" aria-labelledby="site-settings-title">
      <form method="dialog">
        <h2 id="site-settings-title">Settings</h2>
        <label for="site-length-units">Length units</label>
        <select id="site-length-units" autofocus>
          <option value="mm">Millimeters (mm)</option>
          <option value="in">Inches (in)</option>
        </select>
        <button type="submit">Done</button>
      </form>
    </dialog>`;const o=e.querySelector("button"),i=e.querySelector("dialog"),s=e.querySelector("select"),t=()=>{s.value=b()};o.addEventListener("click",()=>{i.open||i.showModal()}),s.addEventListener("change",()=>{const r=s.value;(r==="mm"||r==="in")&&L(r)}),t();const n=E(t);return()=>{n(),e.replaceChildren()}}const m="webcad.theme",p=document.documentElement,g=new EventTarget,h=document.querySelector('meta[name="theme-color"]'),S=h?.content??"",M=2370099,O=6517125;function a(){return p.dataset.theme==="dark"}function y(){h&&(h.content=a()?"#191d23":S)}function v(e){e!==a()&&(p.dataset.theme=e?"dark":"light",y(),g.dispatchEvent(new Event("change")))}function P(){const e=!a();v(e);try{localStorage.setItem(m,e?"dark":"light")}catch{}}function T(e){return g.addEventListener("change",e),()=>g.removeEventListener("change",e)}function I(e){const o=()=>e(a());return o(),T(o)}function w(){try{v(localStorage.getItem(m)==="dark")}catch{}}y();window.addEventListener("storage",e=>{(e.key===m||e.key===null)&&w()});window.addEventListener("pageshow",e=>{e.persisted&&w()});export{I as a,O as b,E as c,M as d,L as e,b as g,a as i,k as m,T as s,P as t};
