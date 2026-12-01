const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/recipes-BjkYQLPs.js","assets/firebase-CRZSv78j.js","assets/recipe-Cdw5T-ed.js","assets/core-CQB0EkGh.js","assets/browser-B3dvwGXV.js","assets/relay-C0h7HlZE.js","assets/page-content-CdMRQm9I.js","assets/session-u0NfHcjN.js"])))=>i.map(i=>d[i]);
(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function e(e){let t;try{t=new URL(e.trim())}catch{return null}if(t.protocol!==`http:`&&t.protocol!==`https:`)return null;t.hash=``;for(let e of[...t.searchParams.keys()])(e.startsWith(`utm_`)||e===`fbclid`||e===`igshid`)&&t.searchParams.delete(e);return t.toString()}function t(e){try{return new URL(e).hostname.replace(/^www\./,``)}catch{return e}}var n=`modulepreload`,r=function(e){return`/recettes-app/`+e},i={},a={},o=function(e){return e.pathname.endsWith(`.css`)},s=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},c=function(e,t,c){let l=Promise.resolve();if(t&&t.length>0){let e,u=document.querySelector(`meta[property=csp-nonce]`),d=u?.nonce||u?.getAttribute(`nonce`);function f(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function p(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}l=f(t.map(t=>{t=r(t,c);let l=p(t),u=o(l);return s(i,l.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=u?e.styles:e.all,r=u?a[l.href]:void 0;if(!r&&t.has(l.href))return;let i=document.createElement(`link`);if(i.rel=u?`stylesheet`:n,u||(i.as=`script`),i.crossOrigin=``,i.href=l.href,d&&i.setAttribute(`nonce`,d),r&&delete a[l.href],r?.isConnected?r.replaceWith(i):document.head.appendChild(i),u)return new Promise((e,t)=>{let n=r=>{i.removeEventListener(`load`,n),i.removeEventListener(`error`,n),r.type===`error`?(a[l.href]=i,t(Error(`Unable to preload CSS for ${l}`))):e(r)};i.addEventListener(`load`,n),i.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function u(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return l.then(t=>{for(let e of t||[])e.status===`rejected`&&u(e.reason);return e().catch(u)})},l=class extends Error{status;body;constructor(e,t){super(t?.error??`HTTP ${e}`),this.status=e,this.body=t}},u=()=>c(()=>import(`./recipes-BjkYQLPs.js`).then(e=>e.recipeStore),__vite__mapDeps([0,1,2])),d=e=>{if(!e)throw new l(404,{error:`not_found`});return e},f=()=>c(()=>import(`./core-CQB0EkGh.js`),__vite__mapDeps([3,2,4])),p=0xa00000,m=e=>e.length>5&&String.fromCharCode(...e.subarray(0,5))===`%PDF-`;async function h(n){let r=e(n);if(!r)throw new l(400,{error:`invalid_url`});let i=await u(),a=await i.findBySourceUrl(r);if(a)return{recipe:a,duplicate:!0};let[{fetchViaRelay:o,RELAY_URL:s},{parseHtml:d},{recipeFromPage:p}]=await Promise.all([c(()=>import(`./relay-C0h7HlZE.js`),__vite__mapDeps([5,1])),c(()=>import(`./page-content-CdMRQm9I.js`),__vite__mapDeps([6,4])),f()]);if(!s)throw new l(501,{error:`no_recipe`,reason:`L’import depuis un lien n’est pas encore disponible dans la version en ligne.`});let m;try{m=(await o(r)).html}catch{throw new l(502,{error:`no_recipe`,reason:`Impossible de lire le contenu de ${t(r)}.`})}let h=p(r,d(m));if(!h.ok)throw new l(422,{error:`no_recipe`,reason:h.reason});return{recipe:await i.create(h.recipe),duplicate:!1}}var g={list:async()=>(await u()).list(),get:async e=>d(await(await u()).get(e)),import:async e=>{if(e.url)return h(e.url);let t=(await f()).importText(e.text??``,e.sourceLabel);if(!t.ok)throw new l(422,{error:`no_recipe`,reason:t.reason});return{recipe:await(await u()).create(t.recipe),duplicate:!1}},importPdf:async(e,t)=>{if(e.size>p)throw new l(413,{error:`too_large`});let n=new Uint8Array(await e.arrayBuffer());if(!m(n))throw new l(400,{error:`not_pdf`});let r=await(await f()).importPdf({data:n,name:e.name},t);if(!r.ok)throw new l(422,{error:`no_recipe`,reason:r.reason});let i=await u(),a=[];for(let e of r.recipes)a.push(await i.create(e));return{recipes:a}},update:async(e,t)=>d(await(await u()).update(e,t)),setValidated:async(e,t)=>d(await(await u()).setValidated(e,t)),remove:async e=>(await(await u()).remove(e),null)};function _(...e){for(let t of e){let e=t?.match(/https?:\/\/[^\s<>"']+/i);if(e)return e[0].replace(/[).,;!?]+$/,``)}return null}function v(e){try{return new URL(e).hostname.replace(/^www\.|^m\./,``)}catch{return e}}var y={recipes:null,tab:`favorites`,imports:[],listeners:new Set},b=1;function x(){y.listeners.forEach(e=>e())}function ee(e){return y.listeners.add(e),()=>y.listeners.delete(e)}async function S(e=!1){return y.recipes&&!e||(y.recipes=await g.list(),x()),y.recipes}function te(){y.recipes=null,y.imports=[],x()}function C(e){if(!y.recipes)return;let t=y.recipes.findIndex(t=>t.id===e.id);t>=0?y.recipes[t]=e:y.recipes.unshift(e),x()}function ne(e){y.recipes&&=y.recipes.filter(t=>t.id!==e),x()}async function w(e){e.status=`loading`,e.reason=void 0,x();try{let{file:t,...n}=e.req;if(t){let{recipes:r}=await g.importPdf(t,n.sourceLabel);r.forEach(C),e.status=`done`,e.message=`${r.length} ${r.length>1?`recettes ajoutées`:`recette ajoutée`} depuis ${t.name}`,x(),setTimeout(()=>E(e.id),8e3);return}let{recipe:r}=await g.import(n);y.imports=y.imports.filter(t=>t!==e),C(r),x()}catch(t){e.status=`error`,e.reason=t instanceof l&&t.body?.error===`invalid_url`?`Ce n’est pas un lien valide.`:t instanceof l&&t.body?.error===`too_large`?`Ce PDF est trop lourd (10 Mo au maximum).`:t instanceof l&&t.body?.error===`not_pdf`?`Ce fichier n’est pas un PDF.`:t instanceof l&&t.body?.reason?t.body.reason:`L’ajout a échoué. Vérifiez la connexion puis réessayez.`,x()}}function T(e){let t=e.url?v(e.url):null,n={id:b++,req:e,label:t??e.file?.name??`texte collé`,isVideo:!1,status:`loading`};y.imports.unshift(n),y.tab=`all`,w(n)}function re(e){let t=y.imports.find(t=>t.id===e);t&&w(t)}function E(e){y.imports=y.imports.filter(t=>t.id!==e),x()}function D(e){return String(e??``).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#39;`)}function O(e){if(e==null)return null;if(e<60)return`${e} min`;let t=Math.floor(e/60),n=e%60;return n?`${t} h ${String(n).padStart(2,`0`)}`:`${t} h`}function k(e){return e.sourceUrl?v(e.sourceUrl):e.sourceLabel||`Texte collé`}var A={plus:`<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>`,search:`<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.3-4.3"/></svg>`,star:`<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.8l2.8 5.8 6.3.8-4.6 4.4 1.2 6.3L12 17l-5.7 3.1 1.2-6.3-4.6-4.4 6.3-.8z"/></svg>`,spinner:`<svg class="spin" aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 3a9 9 0 1 0 9 9"/></svg>`,alert:`<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7.5v5.5M12 16.5v.5"/></svg>`,back:`<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>`,minus:`<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M5 12h14"/></svg>`,sun:`<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>`,up:`<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 15l6-6 6 6"/></svg>`,down:`<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>`,check:`<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>`,close:`<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>`};function ie(e){let t=document.createElement(`dialog`);t.className=`sheet`,t.setAttribute(`aria-labelledby`,`sheet-title`),t.innerHTML=`
    <form method="dialog" class="sheet-form" novalidate>
      <h2 id="sheet-title" class="sheet-title">Nouvelle recette</h2>
      <div class="field">
        <label for="add-url">URL</label>
        <input id="add-url" name="url" type="url" inputmode="url" autocomplete="off"
          placeholder="Collez le lien d’une page de recette" class="input-dashed">
        <p class="field-error" id="add-url-error" role="alert" hidden></p>
      </div>
      <div class="or" aria-hidden="true"><span></span>ou<span></span></div>
      <div class="field">
        <label for="add-text">Recette</label>
        <textarea id="add-text" name="text" rows="7" maxlength="30000" class="input-dashed"
          placeholder="Collez la recette en vrac : titre, ingrédients, étapes… On la met en forme pour vous."></textarea>
      </div>
      <div class="or" aria-hidden="true"><span></span>ou<span></span></div>
      <div class="field">
        <label for="add-pdf">PDF</label>
        <div class="pdf-pick">
          <input id="add-pdf" name="pdf" type="file" accept="application/pdf,.pdf" class="sr">
          <label for="add-pdf" class="pdf-drop" id="add-pdf-drop" aria-hidden="true">
            <span class="pdf-drop-touch">Importer un PDF</span>
            <span class="pdf-drop-desk">Glissez un PDF ici <span class="pdf-drop-or">ou cliquez pour en choisir un</span></span>
          </label>
          <div class="pdf-picked" id="add-pdf-picked" hidden>
            <span class="pdf-name" id="add-pdf-name"></span>
            <button type="button" class="icon-btn" id="add-pdf-clear" aria-label="Retirer le PDF">×</button>
          </div>
        </div>
        <p class="field-error" id="add-pdf-error" role="alert" hidden></p>
      </div>
      <div class="field" id="add-source-field" hidden>
        <label for="add-source">Source <span class="label-hint">(facultatif)</span></label>
        <input id="add-source" name="source" type="text" maxlength="200" class="input-dashed"
          placeholder="D’où vient cette recette ? (livre, magazine, une amie…)">
      </div>
      <p class="help">Un seul choix à la fois : les autres champs se désactivent.</p>
      <div class="sheet-actions">
        <button type="button" class="btn btn-ghost-ink" value="cancel">Annuler</button>
        <button type="submit" class="btn btn-primary btn-ok" disabled>OK</button>
      </div>
    </form>`,document.body.append(t);let n=t.querySelector(`form`),r=t.querySelector(`#add-url`),i=t.querySelector(`#add-url-error`),a=t.querySelector(`#add-text`),o=t.querySelector(`#add-source-field`),s=t.querySelector(`#add-source`),c=t.querySelector(`.btn-ok`),l=t.querySelector(`#add-pdf`),u=t.querySelector(`#add-pdf-name`),d=t.querySelector(`#add-pdf-clear`),f=t.querySelector(`#add-pdf-drop`),p=t.querySelector(`#add-pdf-picked`),m=t.querySelector(`#add-pdf-error`),h=null,g=()=>{let e=!!r.value.trim(),t=!!a.value.trim();r.disabled=t||!!h,a.disabled=e||!!h,l.disabled=e||t,c.disabled=!e&&!t&&!h,o.hidden=!t&&!h,s.placeholder=h?`Par défaut : ${h.name}`:`D’où vient cette recette ? (livre, magazine, une amie…)`,u.textContent=h?.name??``,p.hidden=!h,f.hidden=!!h,i.hidden=!0};n.addEventListener(`input`,g);let v=e=>{m.hidden=!0,e&&!/\.pdf$/i.test(e.name)&&e.type!==`application/pdf`?(m.textContent=`Ce fichier n’est pas un PDF.`,m.hidden=!1):e&&e.size>0xa00000?(m.textContent=`Ce PDF est trop lourd (10 Mo au maximum).`,m.hidden=!1):h=e,h||(l.value=``),g()};l.addEventListener(`change`,()=>v(l.files?.[0]??null));let y=0,b=e=>f.classList.toggle(`is-dragover`,e);f.addEventListener(`dragenter`,e=>{e.preventDefault(),l.disabled||b(++y>0)}),f.addEventListener(`dragover`,e=>{e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect=l.disabled?`none`:`copy`)}),f.addEventListener(`dragleave`,()=>{--y<=0&&(y=0,b(!1))}),f.addEventListener(`drop`,e=>{e.preventDefault(),y=0,b(!1),l.disabled||v(e.dataTransfer?.files?.[0]??null)}),t.addEventListener(`dragover`,e=>e.preventDefault()),t.addEventListener(`drop`,e=>e.preventDefault()),d.addEventListener(`click`,()=>{h=null,l.value=``,g(),l.focus()});let x=()=>{t.close(),t.remove()};t.querySelector(`[value="cancel"]`).addEventListener(`click`,x),t.addEventListener(`cancel`,e=>{e.preventDefault(),x()}),t.addEventListener(`click`,e=>{e.target===t&&x()}),n.addEventListener(`submit`,t=>{if(t.preventDefault(),r.value.trim()){let t=_(r.value);if(!t){i.textContent=`Ce n’est pas un lien valide.`,i.hidden=!1,r.focus();return}e({url:t})}else if(h)e({file:h,sourceLabel:s.value.trim()||void 0});else if(a.value.trim())e({text:a.value.trim(),sourceLabel:s.value.trim()||void 0});else return;x()}),t.showModal(),r.focus()}function j(e){return e.normalize(`NFD`).replace(/[̀-ͯ]/g,``).replace(/œ/g,`oe`).replace(/æ/g,`ae`).toLowerCase()}var M=(e,t)=>{let n=j(t.join(` `));return e.every(e=>n.includes(e))};function ae(e,t){let n=t.trim();if(n.length<2)return null;let r=j(n).split(/\s+/).filter(Boolean),i=[],a=[];for(let t of e)if(M(r,[t.name]))i.push(t);else{let e=[...t.ingredientGroups,...t.stepGroups].map(e=>e.title??``);M(r,[t.name,...e])&&a.push(t)}return[...i,...a]}var N=!1,P=``,oe=new Intl.Collator(`fr`,{sensitivity:`base`,numeric:!0}),F=[{id:`favorites`,label:`Favoris`,empty:`Aucun favori pour l’instant. Ouvrez une recette et touchez Favoris.`},{id:`all`,label:`Toutes`,empty:`Aucune recette pour l’instant. Touchez + pour ajouter votre première recette.`}];function se(e){if(e.status===`loading`){let t=e.req.url?`Lecture de ${e.isVideo?`la vidéo`:`la page`} ${D(e.label)}.`:e.req.file?`Lecture du PDF ${D(e.label)}.`:`Mise en forme du texte collé.`;return`
      <div class="state-block is-loading" role="status">
        ${A.spinner}
        <div class="state-text">
          <p class="state-title">Ajout en cours…</p>
          <p class="state-body">${t} La fiche apparaîtra ici dans quelques secondes.</p>
        </div>
      </div>`}return e.status===`done`?`
      <div class="state-block is-done" role="status">
        ${A.check}
        <div class="state-text state-text-row">
          <p class="state-title">${D(e.message??``)}</p>
          <button type="button" class="btn btn-ghost" data-dismiss="${e.id}">Fermer</button>
        </div>
      </div>`:`
    <div class="state-block is-error" role="alert">
      ${A.alert}
      <div class="state-text">
        <div>
          <p class="state-title">Pas de recette exploitable</p>
          <p class="state-body">${D(e.reason??``)}</p>
        </div>
        <div class="state-actions">
          <button type="button" class="btn btn-outline" data-retry="${e.id}">Réessayer</button>
          <button type="button" class="btn btn-ghost" data-dismiss="${e.id}">Fermer</button>
        </div>
      </div>
    </div>`}function ce(e){e.innerHTML=`
    <main class="page home">
      <header class="home-header" id="home-header">
        <h1 class="title">Mes recettes</h1>
      </header>
      <div class="tabs" id="tabs" role="tablist" aria-label="Statut des recettes">
        ${F.map(e=>`
          <button type="button" class="tab" role="tab" id="tab-${e.id}" data-tab="${e.id}" aria-controls="panel">
            ${e.id===`favorites`?`<span class="tab-star">${A.star}</span>`:``}<span>${e.label}</span><span class="tab-count" data-count="${e.id}"></span>
          </button>`).join(``)}
      </div>
      <section class="recent" id="panel" role="tabpanel">
        <div id="imports"></div>
        <ul class="recipe-list" id="list" aria-live="polite"></ul>
      </section>
      <footer class="account" id="account"><span id="account-email"></span><button type="button" class="btn btn-ghost" id="sign-out">Se déconnecter</button></footer>
    </main>
    <nav class="tabbar" id="tabbar" aria-label="Actions">
      <button type="button" class="fab fab-outline" id="add" aria-label="Ajouter une recette">${A.plus}</button>
      <div class="search" id="search-bar">
        <button type="button" class="fab search-toggle" id="search-toggle" aria-label="Rechercher" aria-controls="search">${A.search}</button>
        <label for="search" class="sr">Rechercher une recette</label>
        <input id="search" type="search" enterkeyhint="search" autocomplete="off" placeholder="Nom ou préparation" tabindex="-1">
        <button type="button" class="search-clear" id="search-close" aria-label="Fermer la recherche" tabindex="-1">${A.close}</button>
      </div>
    </nav>`;let t=e.querySelector(`#imports`),n=e.querySelector(`#list`),r=e.querySelector(`#panel`),i=[...e.querySelectorAll(`[data-tab]`)],a=e.querySelector(`#tabs`),o=e.querySelector(`#tabbar`),s=e.querySelector(`#search-close`),l=e.querySelector(`#search`),u=e.querySelector(`#search-toggle`),d=()=>{let e=[...y.recipes??[]].sort((e,t)=>oe.compare(e.name,t.name)),o=ae(e,P);a.hidden=N,t.innerHTML=y.tab===`all`&&!o?y.imports.map(se).join(``):``;let s=t=>e.filter(e=>t===`all`||e.validated);for(let e of i){let t=e.dataset.tab,n=t===y.tab;e.setAttribute(`aria-selected`,String(n)),e.tabIndex=n?0:-1,n&&r.setAttribute(`aria-labelledby`,e.id),e.querySelector(`.tab-count`).textContent=y.recipes?String(s(t).length):``}if(!y.recipes){n.innerHTML=`<li class="empty">Chargement…</li>`;return}let c=o??s(y.tab);c.length===0?n.innerHTML=o?`<li class="empty">Aucune recette ne correspond.</li>`:y.tab===`all`&&y.imports.length?``:y.recipes.length===0?`<li class="empty">Aucune recette pour l’instant. Touchez + pour ajouter votre première recette.</li>`:`<li class="empty">${F.find(e=>e.id===y.tab).empty}</li>`:n.innerHTML=c.map(e=>`
        <li>
          <a class="recipe-row" href="#/r/${encodeURIComponent(e.id)}">
            <span class="recipe-name">${D(e.name)}${(y.tab===`all`||o)&&e.validated?`<span class="fav-star">${A.star}<span class="sr">Favori</span></span>`:``}</span>
            <span class="recipe-source">${D(k(e))}</span>
          </a>
        </li>`).join(``)},f=e=>{N=e,o.classList.toggle(`is-searching`,e),u.setAttribute(`aria-expanded`,String(e)),u.tabIndex=e?-1:0,l.tabIndex=s.tabIndex=e?0:-1,e||(P=l.value=``,l.blur())};l.value=P,f(N),u.addEventListener(`click`,()=>{if(N)return l.focus();f(!0),l.focus({preventScroll:!0}),d()}),s.addEventListener(`click`,()=>{f(!1),d(),u.focus()});let p=window.visualViewport,m=()=>{if(!p)return;let e=Math.max(0,window.innerHeight-p.height-p.offsetTop);o.style.transform=e>0?`translateY(${-e}px)`:``,o.classList.toggle(`has-keyboard`,e>0)};p?.addEventListener(`resize`,m),p?.addEventListener(`scroll`,m),l.addEventListener(`input`,()=>{P=l.value,d()});let h=e=>{y.tab=e,d()};for(let e of i)e.addEventListener(`click`,()=>h(e.dataset.tab)),e.addEventListener(`keydown`,t=>{if(t.key!==`ArrowLeft`&&t.key!==`ArrowRight`)return;let n=i[(i.indexOf(e)+1)%i.length];h(n.dataset.tab),n.focus()});t.addEventListener(`click`,e=>{let t=e.target.closest(`[data-retry],[data-dismiss]`);t&&(t.dataset.retry&&re(Number(t.dataset.retry)),t.dataset.dismiss&&E(Number(t.dataset.dismiss)))}),e.querySelector(`#add`).addEventListener(`click`,()=>ie(e=>T(e)));let g=ee(d);return d(),S().catch(e=>{n.innerHTML=e?.code===`permission-denied`?`<li class="empty">Ce compte Google n’a pas accès à ces recettes. Déconnectez-vous et choisissez le bon compte.</li>`:`<li class="empty">Impossible de charger les recettes. Vérifiez la connexion.</li>`}),c(async()=>{let{session:e}=await import(`./session-u0NfHcjN.js`);return{session:e}},__vite__mapDeps([7,1])).then(({session:t})=>{let n=e.querySelector(`#account-email`);n&&(n.textContent=t.email()??``),e.querySelector(`#sign-out`)?.addEventListener(`click`,()=>void t.signOut())}),()=>{g(),p?.removeEventListener(`resize`,m),p?.removeEventListener(`scroll`,m)}}var le=new Set([`g`,`mg`,`ml`]),ue=new Set([`kg`,`l`,`cl`,`dl`,`litre`,`litres`]),de=[[.125,`⅛`],[1/6,`⅙`],[.25,`¼`],[1/3,`⅓`],[.5,`½`],[2/3,`⅔`],[.75,`¾`]];function fe(e,t){return e>0?t/e:1}function I(e){return(Math.round(e*10)/10).toString().replace(`.`,`,`)}function L(e,t){if(e==null)return``;let n=t?.trim().toLowerCase()??``;if(le.has(n)){let t=e>=100?Math.round(e/5)*5:Math.round(e);return String(Math.max(t,1))}if(ue.has(n))return I(e);let r=Math.floor(e),i=e-r;if(i<.05)return r?String(r):String(Math.round(e*100)/100).replace(`.`,`,`);if(i>.95)return String(r+1);let[a,o]=de.reduce((e,t)=>Math.abs(i-t[0])<Math.abs(i-e[0])?t:e);return Math.abs(i-a)<.05?r?`${r} ${o}`:o:I(e)}function pe(e,t,n){if(e==null)return t?.trim()??``;let r=e*n;return[L(r,t),r==null?``:t??``].filter(Boolean).join(` `)}var R=.5,z=1e-6,me=/^(?:(?:gros|petits?|moyens?)\s+)?(?:œ|oe)ufs?\b/i;function he(e){let t=0;for(let n of e){let e=n.unit==null||/^pi[eè]ces?$/i.test(n.unit.trim());n.quantity!=null&&e&&Number.isInteger(n.quantity)&&me.test(n.name.trim())&&(t=Math.max(t,n.quantity))}return t}function B(e){return e>=3?Array.from({length:e-1},(t,n)=>(n+1)/e):[R]}function V(e,t){if(e>1.000001)return e-R;let n=B(t).filter(t=>t<e-z);return n.length?n[n.length-1]:e}function ge(e,t){return e>=.999999?e+R:B(t).find(t=>t>e+z)??1}function _e(e){let t=navigator.wakeLock;if(!t)return()=>{};let n=null,r=!1,i=async()=>{if(!(r||document.visibilityState!==`visible`||n&&!n.released))try{n=await t.request(`screen`),e(!0),n.addEventListener(`release`,()=>e(!1))}catch{e(!1)}},a=()=>void i();return document.addEventListener(`visibilitychange`,a),i(),()=>{r=!0,document.removeEventListener(`visibilitychange`,a),n?.release(),n=null}}function H(e,t,n=``){return e.length===1&&e[0].title===null?t(e[0].items):e.map(e=>`
      <div class="prep${n}">
        ${e.title?`<h3 class="prep-title">${D(e.title)}</h3>`:``}
        ${t(e.items)}
      </div>`).join(``)}function ve(e){let t=[O(e.prepTimeMin)&&`<span><span class="meta-label">Préparation</span> ${O(e.prepTimeMin)}</span>`,O(e.cookTimeMin)&&`<span><span class="meta-label">Cuisson</span> ${O(e.cookTimeMin)}</span>`].filter(Boolean);return t.length?`<p class="meta">${t.join(``)}</p>`:``}function ye(e,t){let n=0,r=1,i=y.recipes?.find(e=>e.id===t)??null,a=()=>{},o=!1,s=()=>i?he(i.ingredientGroups.flatMap(e=>e.items)):0,c=()=>{if(!i)return;let t=i.servings!=null,a=t?fe(i.servings,n):r,o=e.querySelector(`#servings-value`);t?(o.textContent=`${n} pers.`,o.setAttribute(`aria-label`,`${n} ${n>1?`personnes`:`personne`}`)):(o.textContent=`× ${L(r,null)}`,o.removeAttribute(`aria-label`)),e.querySelector(`#less`).disabled=t?n<=1:V(r,s())===r;let c=e=>`<ul class="ingredients">${e.map(e=>{let t=pe(e.quantity,e.unit,a);return`<li class="ingredient">${t?`<span class="ingredient-qty">${D(t)}</span>`:``}<span class="ingredient-name">${D(e.name)}</span></li>`}).join(``)}</ul>`;e.querySelector(`#ingredients`).innerHTML=H(i.ingredientGroups.map(e=>({title:e.title,items:e.items})),c)},u=()=>{if(!i)return;n=i.servings??0,r=1;let t=i.servings!=null,o=i.sourceUrl?`<a class="source-link" href="${D(i.sourceUrl)}" target="_blank" rel="noopener noreferrer">${D(k(i))}</a>`:`<span class="source-link">${D(k(i))}</span>`;e.innerHTML=`
      <main class="page detail">
        <nav class="topbar">
          <a href="#/" class="back">${A.back}<span>Mes recettes</span></a>
          <p class="wakelock" id="wakelock" hidden>${A.sun}<span>Écran maintenu allumé</span></p>
        </nav>
        <header class="detail-header">
          <div class="detail-title-row">
            <h1 class="detail-title">${D(i.name)}</h1>
            <p class="detail-source" title="${D(k(i))}">${o}</p>
          </div>
          ${ve(i)}
        </header>
        <section aria-labelledby="ing-title">
          <div class="section-head">
            <h2 class="eyebrow" id="ing-title">Ingrédients</h2>
            <div class="stepper ${t?`is-persons`:`is-multiplier`}" role="group" aria-label="${t?`Nombre de personnes`:`Multiplier les quantités`}">
              <button type="button" id="less" class="stepper-btn" aria-label="${t?`Une personne de moins`:`Diminuer les quantités`}">${A.minus}</button>
              <output id="servings-value" aria-live="polite"></output>
              <button type="button" id="more" class="stepper-btn" aria-label="${t?`Une personne de plus`:`Augmenter les quantités`}">${A.plus}</button>
            </div>
          </div>
          <div id="ingredients"></div>
        </section>
        <section aria-labelledby="steps-title">
          <h2 class="eyebrow" id="steps-title">Étapes</h2>
          ${H(i.stepGroups.map(e=>({title:e.title,items:e.steps})),e=>`<ol class="steps">${e.map(e=>`<li class="step">${D(e)}</li>`).join(``)}</ol>`,` steps-prep`)}
        </section>
        <footer class="detail-actions">
          <button type="button" class="btn btn-danger" id="delete">Supprimer</button>
          <a class="btn btn-outline" href="#/r/${encodeURIComponent(i.id)}/edit">Modifier</a>
          <button type="button" class="btn btn-primary" id="validate"></button>
        </footer>
      </main>`,e.querySelector(`#less`).addEventListener(`click`,()=>{i?.servings==null?r=V(r,s()):n>1&&n--,c()}),e.querySelector(`#more`).addEventListener(`click`,()=>{i?.servings==null?r=ge(r,s()):n++,c()});let u=e.querySelector(`#validate`),d=()=>{let e=i.validated;u.textContent=e?`Retirer des favoris`:`Favoris`,u.className=`btn ${e?`btn-outline`:`btn-primary`}`};d(),u.addEventListener(`click`,async()=>{if(!i)return;let e=!i.validated;u.disabled=!0;try{i=await g.setValidated(i.id,e)}catch{u.disabled=!1,alert(`${e?`L’ajout aux favoris`:`Le retrait des favoris`} a échoué. Vérifiez la connexion puis réessayez.`);return}C(i),e?(y.tab=`favorites`,location.hash=`#/`):(u.disabled=!1,d())}),e.querySelector(`#delete`).addEventListener(`click`,async()=>{if(i&&confirm(`Supprimer cette recette ? Cette action est définitive.`)){try{await g.remove(i.id)}catch(e){if(!(e instanceof l&&e.status===404)){alert(`La suppression a échoué. Vérifiez la connexion puis réessayez.`);return}}ne(i.id),location.hash=`#/`}}),c();let f=e.querySelector(`#wakelock`);a=_e(e=>{f.hidden=!e})};return i?u():(e.innerHTML=`<main class="page"><p class="empty">Chargement…</p></main>`,g.get(t).then(e=>{o||(i=e,C(e),u())}).catch(()=>{o||(e.innerHTML=`<main class="page"><nav class="topbar"><a href="#/" class="back">${A.back}<span>Mes recettes</span></a></nav><p class="empty">Cette recette n’existe plus.</p></main>`)})),()=>{o=!0,a()}}function be(e){let t=e.trim().replace(`,`,`.`);if(!t)return null;let n=t.match(/^(\d+)?\s*(\d+)\/(\d+)$/);if(n){let e=(n[1]?Number(n[1]):0)+Number(n[2])/Number(n[3]);return e>0&&Number.isFinite(e)?e:`invalid`}let r=Number(t);return r>0&&Number.isFinite(r)?r:`invalid`}function U(e){let t=e.trim();if(!t)return null;let n=Number(t);return Number.isInteger(n)&&n>=0?n:`invalid`}var xe=e=>e==null?``:String(Math.round(e*1e3)/1e3).replace(`.`,`,`);function W(e,t){return`
    <button type="button" class="icon-btn" data-action="up" aria-label="Monter ${e}">${A.up}</button>
    <button type="button" class="icon-btn" data-action="down" aria-label="Descendre ${e}">${A.down}</button>
    <button type="button" class="icon-btn" data-action="remove" aria-label="${t}">${A.close}</button>`}function G(e){return`
    <li class="edit-row ingredient-edit" data-row>
      <input class="input" aria-label="Ingrédient" data-f="name" value="${D(e.name)}" placeholder="Ingrédient">
      <div class="ingredient-edit-line">
        <input class="input" aria-label="Quantité" inputmode="decimal" data-f="quantity" value="${D(xe(e.quantity))}" placeholder="Qté">
        <input class="input" aria-label="Unité" data-f="unit" value="${D(e.unit??``)}" placeholder="Unité">
        <div class="row-tools">${W(`l’ingrédient`,`Retirer cet ingrédient`)}</div>
      </div>
    </li>`}function K(e){return`
    <li class="edit-row step-edit" data-row>
      <textarea class="input" rows="3" aria-label="Étape" data-f="step">${D(e)}</textarea>
      <div class="step-tools">${W(`l’étape`,`Retirer l’étape`)}</div>
    </li>`}function q(e,t,n){let r=e===`ingredients`?`<ul class="edit-list">${n}</ul>`:`<ol class="edit-list numbered">${n}</ol>`;return`
    <div class="prep-edit" data-group>
      <div class="prep-edit-head">
        <input class="input prep-title-input" data-f="title" aria-label="Titre de la préparation" value="${D(t??``)}"
          placeholder="Titre de la préparation (facultatif)">
        <div class="row-tools">${W(`la préparation`,`Supprimer la préparation`)}</div>
      </div>
      ${r}
      <button type="button" class="btn btn-outline btn-small" data-action="add-item">${e===`ingredients`?`Ajouter un ingrédient`:`Ajouter une étape`}</button>
    </div>`}var J=e=>q(`ingredients`,e.title,e.items.map(G).join(``)),Y=e=>q(`steps`,e.title,e.steps.map(K).join(``));function Se(e,t){let n=!1,r=n=>{e.innerHTML=`
      <main class="page edit">
        <nav class="topbar"><a href="#/r/${encodeURIComponent(t)}" class="back">${A.back}<span>Annuler</span></a></nav>
        <h1 class="detail-title">Modifier la recette</h1>
        <form class="stack" novalidate>
          <div class="field"><label for="f-name">Nom</label>
            <input class="input" id="f-name" name="name" value="${D(n.name)}" required>
            <p class="field-error" data-error="name" hidden></p></div>
          <div class="grid-3">
            <div class="field"><label for="f-servings">Personnes</label>
              <input class="input" id="f-servings" name="servings" inputmode="numeric" value="${n.servings??``}" placeholder="?">
              <p class="field-error" data-error="servings" hidden></p></div>
            <div class="field"><label for="f-prep">Préparation <span class="label-hint">(min)</span></label>
              <input class="input" id="f-prep" name="prepTimeMin" inputmode="numeric" value="${n.prepTimeMin??``}">
              <p class="field-error" data-error="prepTimeMin" hidden></p></div>
            <div class="field"><label for="f-cook">Cuisson <span class="label-hint">(min)</span></label>
              <input class="input" id="f-cook" name="cookTimeMin" inputmode="numeric" value="${n.cookTimeMin??``}">
              <p class="field-error" data-error="cookTimeMin" hidden></p></div>
          </div>
          <fieldset class="field" data-kind="ingredients"><legend>Ingrédients</legend>
            <div class="prep-edit-list">${n.ingredientGroups.map(J).join(``)}</div>
            <button type="button" class="btn btn-ghost-ink btn-small" data-action="add-group">＋ Ajouter une préparation</button>
            <p class="field-error" data-error="ingredientGroups" hidden></p></fieldset>
          <fieldset class="field" data-kind="steps"><legend>Étapes</legend>
            <div class="prep-edit-list">${n.stepGroups.map(Y).join(``)}</div>
            <button type="button" class="btn btn-ghost-ink btn-small" data-action="add-group">＋ Ajouter une préparation</button>
            <p class="field-error" data-error="stepGroups" hidden></p></fieldset>
          <div class="field"><label for="f-url">Lien d’origine <span class="label-hint">(facultatif)</span></label>
            <input class="input" id="f-url" name="sourceUrl" type="url" inputmode="url" value="${D(n.sourceUrl??``)}">
            <p class="field-error" data-error="sourceUrl" hidden></p></div>
          <div class="field"><label for="f-label">Source <span class="label-hint">(facultatif)</span></label>
            <input class="input" id="f-label" name="sourceLabel" value="${D(n.sourceLabel??``)}" placeholder="Livre, magazine, une amie…"></div>
          <p class="field-error" id="form-error" role="alert" hidden></p>
          <div class="sheet-actions">
            <a class="btn btn-ghost-ink" href="#/r/${encodeURIComponent(t)}">Annuler</a>
            <button type="submit" class="btn btn-primary">Enregistrer</button>
          </div>
        </form>
      </main>`;let r=e.querySelector(`form`),i=e.querySelector(`[data-kind="ingredients"]`),a=e.querySelector(`[data-kind="steps"]`);r.addEventListener(`click`,e=>{let t=e.target.closest(`[data-action]`);if(!t)return;let n=t.closest(`[data-kind]`).dataset.kind,r=t.dataset.action;if(r===`add-group`){let e=t.closest(`fieldset`).querySelector(`.prep-edit-list`);e.insertAdjacentHTML(`beforeend`,n===`ingredients`?J({title:null,items:[{quantity:null,unit:null,name:``}]}):Y({title:null,steps:[``]})),e.querySelector(`[data-group]:last-child [data-f='title']`).focus();return}if(r===`add-item`){let e=t.closest(`[data-group]`).querySelector(`.edit-list`);e.insertAdjacentHTML(`beforeend`,n===`ingredients`?G({quantity:null,unit:null,name:``}):K(``)),e.querySelector(`li:last-child input, li:last-child textarea`).focus();return}let i=t.closest(`[data-row]`)??t.closest(`[data-group]`);if(i){if(r===`remove`){if(i.matches(`[data-group]`)&&[...i.querySelectorAll(`[data-row] input, [data-row] textarea`)].some(e=>e.value.trim())&&!confirm(`Supprimer cette préparation et tout son contenu ?`))return;i.remove()}r===`up`&&i.previousElementSibling&&i.previousElementSibling.before(i),r===`down`&&i.nextElementSibling&&i.nextElementSibling.after(i)}});let o=(t,n)=>{let r=e.querySelector(`[data-error="${t}"]`)??e.querySelector(`#form-error`);r.textContent=n,r.hidden=!1};r.addEventListener(`submit`,async n=>{n.preventDefault(),e.querySelectorAll(`.field-error`).forEach(e=>e.hidden=!0);let s=e=>r.elements.namedItem(e).value.trim(),c=!0,u=(e,t)=>{c=!1,o(e,t)},d=U(s(`servings`));(d===`invalid`||d===0)&&u(`servings`,`Au moins 1 personne, ou laisser vide.`);let f=U(s(`prepTimeMin`));f===`invalid`&&u(`prepTimeMin`,`Nombre de minutes.`);let p=U(s(`cookTimeMin`));p===`invalid`&&u(`cookTimeMin`,`Nombre de minutes.`),s(`name`)||u(`name`,`Le nom est obligatoire.`);let m=(e,t)=>e.querySelector(`[data-f="${t}"]`).value.trim(),h=[];for(let e of i.querySelectorAll(`[data-group]`)){let t=m(e,`title`)||null,n=[];for(let t of e.querySelectorAll(`[data-row]`)){if(!m(t,`name`)&&!m(t,`quantity`)&&!m(t,`unit`))continue;let e=be(m(t,`quantity`));e===`invalid`?u(`ingredientGroups`,`Quantité invalide pour « ${m(t,`name`)||`?`} ».`):m(t,`name`)?n.push({quantity:e,unit:m(t,`unit`)||null,name:m(t,`name`)}):u(`ingredientGroups`,`Chaque ingrédient doit avoir un nom.`)}n.length?h.push({title:t,items:n}):t&&u(`ingredientGroups`,`La préparation « ${t} » n’a aucun ingrédient.`)}h.length===0&&u(`ingredientGroups`,`Au moins un ingrédient.`);let _=[];for(let e of a.querySelectorAll(`[data-group]`)){let t=m(e,`title`)||null,n=[...e.querySelectorAll(`[data-f='step']`)].map(e=>e.value.trim()).filter(Boolean);n.length?_.push({title:t,steps:n}):t&&u(`stepGroups`,`La préparation « ${t} » n’a aucune étape.`)}_.length===0&&u(`stepGroups`,`Au moins une étape.`);let v=s(`sourceUrl`)||null;if(v&&!/^https?:\/\//i.test(v)&&u(`sourceUrl`,`Lien invalide (doit commencer par https://).`),!c)return;let y={name:s(`name`),sourceUrl:v,sourceLabel:s(`sourceLabel`)||null,servings:d,prepTimeMin:f,cookTimeMin:p,ingredientGroups:h,stepGroups:_};try{C(await g.update(t,y)),location.hash=`#/r/${encodeURIComponent(t)}`}catch(e){if(e instanceof l&&e.body?.issues)for(let t of e.body.issues)o(String(t.path?.[0]??``),t.message);else o(``,`L’enregistrement a échoué. Vérifiez la connexion puis réessayez.`)}})},i=y.recipes?.find(e=>e.id===t);return i?r(i):g.get(t).then(e=>!n&&r(e)).catch(()=>{n||(e.innerHTML=`<main class="page"><p class="empty">Cette recette n’existe plus.</p></main>`)}),()=>{n=!0}}function Ce(e,t){e.innerHTML=`
    <main class="page login">
      <h1 class="title">Mes recettes</h1>
      <p class="login-text">Connectez-vous avec votre compte Google pour retrouver vos recettes.</p>
      <button type="button" class="btn btn-primary" id="sign-in">Se connecter avec Google</button>
      <p class="field-error" id="sign-in-error" role="alert" hidden></p>
    </main>`;let n=e.querySelector(`#sign-in`),r=e.querySelector(`#sign-in-error`);return n.addEventListener(`click`,async()=>{n.disabled=!0,r.hidden=!0;try{await t()}catch(e){let t=e.code??``;t!==`auth/popup-closed-by-user`&&t!==`auth/cancelled-popup-request`&&(r.textContent=t===`auth/popup-blocked`?`La fenêtre de connexion a été bloquée. Autorisez les fenêtres pour ce site, puis réessayez.`:`La connexion a échoué. Réessayez. (${D(t)})`,r.hidden=!1),n.disabled=!1}}),()=>{}}function we(e){e.innerHTML=`
    <main class="page">
      <nav class="topbar"><a href="#/" class="back">${A.back}<span>Mes recettes</span></a></nav>
      <h1 class="title">Restaurer une sauvegarde</h1>
      <p>Choisissez le fichier JSON exporté de l’ancienne app. Les recettes gardent leur statut favori ; une recette déjà présente est remplacée.</p>
      <input type="file" id="backup" accept="application/json,.json">
      <p id="restore-status" role="status"></p>
    </main>`;let t=e.querySelector(`#backup`),n=e.querySelector(`#restore-status`);return t.addEventListener(`change`,async()=>{let e=t.files?.[0];if(e){t.disabled=!0;try{let t=JSON.parse(await e.text());if(!Array.isArray(t))throw Error(`not_a_list`);n.textContent=`Envoi de ${t.length} recettes…`;let{recipeStore:r}=await c(async()=>{let{recipeStore:e}=await import(`./recipes-BjkYQLPs.js`);return{recipeStore:e}},__vite__mapDeps([0,1,2])),i=await r.restore(t);await S(!0),n.textContent=`${i} recettes restaurées.`}catch(e){n.textContent=`La restauration a échoué : ${e.message}`,t.disabled=!1}}}),()=>{}}var X=document.getElementById(`app`),Z=()=>{};function Q(){Z(),window.scrollTo(0,0);let e=location.hash.replace(/^#/,``)||`/`,t=e.match(/^\/r\/([^/]+)\/edit$/),n=e.match(/^\/r\/([^/]+)$/);Z=e===`/restore`?we(X):t?Se(X,decodeURIComponent(t[1])):n?ye(X,decodeURIComponent(n[1])):ce(X)}function Te(){let e=new URLSearchParams(location.search);if(!e.has(`url`)&&!e.has(`text`)&&!e.has(`title`))return;history.replaceState(null,``,`/recettes-app/#/`);let t=_(e.get(`url`),e.get(`text`),e.get(`title`)),n=[e.get(`title`),e.get(`text`)].filter(Boolean).join(`
`).trim();t?T({url:t}):n&&T({text:n})}window.addEventListener(`hashchange`,()=>$&&Q());var $=!1;c(async()=>{let{session:e}=await import(`./session-u0NfHcjN.js`);return{session:e}},__vite__mapDeps([7,1])).then(({session:e})=>e.watch(t=>{if(t){if($)return;$=!0,Te(),Q()}else $=!1,te(),Z(),Z=Ce(X,e.signIn)})),`serviceWorker`in navigator&&navigator.serviceWorker.register(`/recettes-app/sw.js`).catch(()=>{});export{t as n,c as t};