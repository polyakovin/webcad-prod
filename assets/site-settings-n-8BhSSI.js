(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const t of document.querySelectorAll('link[rel="modulepreload"]'))s(t);new MutationObserver(t=>{for(const n of t)if(n.type==="childList")for(const r of n.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&s(r)}).observe(document,{childList:!0,subtree:!0});function i(t){const n={};return t.integrity&&(n.integrity=t.integrity),t.referrerPolicy&&(n.referrerPolicy=t.referrerPolicy),t.crossOrigin==="use-credentials"?n.credentials="include":t.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function s(t){if(t.ep)return;t.ep=!0;const n=i(t);fetch(t.href,n)}})();const f="webcad.theme",p=document.documentElement,c=new EventTarget,l=document.querySelector('meta[name="theme-color"]'),b=l?.content??"",k=2370099,M=6517125;function a(){return p.dataset.theme==="dark"}function y(){l&&(l.content=a()?"#191d23":b)}function v(e){e!==a()&&(p.dataset.theme=e?"dark":"light",y(),c.dispatchEvent(new Event("change")))}function O(){const e=!a();v(e);try{localStorage.setItem(f,e?"dark":"light")}catch{}}function L(e){return c.addEventListener("change",e),()=>c.removeEventListener("change",e)}function P(e){const o=()=>e(a());return o(),L(o)}function w(){try{v(localStorage.getItem(f)==="dark")}catch{}}y();window.addEventListener("storage",e=>{(e.key===f||e.key===null)&&w()});window.addEventListener("pageshow",e=>{e.persisted&&w()});const m="webcad.length-units",d=new EventTarget;function u(){try{const e=window.localStorage.getItem(m);if(e==="mm"||e==="in")return e}catch{}return"mm"}let g=u();const E=()=>g;function h(e){e!==g&&(g=e,d.dispatchEvent(new Event("change")))}function S(e){h(e);try{window.localStorage.setItem(m,e)}catch{}}function T(e){return d.addEventListener("change",e),()=>d.removeEventListener("change",e)}typeof window<"u"&&(window.addEventListener("storage",e=>{(e.key===m||e.key===null)&&h(u())}),window.addEventListener("pageshow",e=>{e.persisted&&h(u())}));function I(e){e.innerHTML=`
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
    </dialog>`;const o=e.querySelector("button"),i=e.querySelector("dialog"),s=e.querySelector("select"),t=()=>{s.value=E()};o.addEventListener("click",()=>{i.open||i.showModal()}),s.addEventListener("change",()=>{const r=s.value;(r==="mm"||r==="in")&&S(r)}),t();const n=T(t);return()=>{n(),e.replaceChildren()}}export{P as a,k as b,T as c,M as d,S as e,E as g,a as i,I as m,L as s,O as t};
