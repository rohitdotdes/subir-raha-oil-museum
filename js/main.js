/* Shared: storage, header, footer, accessibility bar, helpers */
const SR = {
  get(k,d){try{const v=localStorage.getItem("sr_"+k);return v?JSON.parse(v):d}catch(e){return d}},
  set(k,v){try{localStorage.setItem("sr_"+k,JSON.stringify(v))}catch(e){}},
  scanned(){return SR.get("scanned",["SROM-S1-001","SROM-S1-002"])},
  answers(){return SR.get("answers",{})},
  toast(m){const t=document.createElement("div");t.className="toast";t.textContent=m;document.body.append(t);setTimeout(()=>t.remove(),2600)},
  img(n,alt=""){return `<img src="images/${n}.jpg" alt="${alt}" loading="lazy" onerror="this.remove()">`}
};
SR.QR = `<svg class="qr" viewBox="0 0 48 48" fill="none" stroke="#3d403b" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="14" height="14"/><rect x="31" y="3" width="14" height="14"/><rect x="3" y="31" width="14" height="14"/><path d="M24 4v10M24 22h8M38 24v8M24 30v14M32 38h12M8 8h4v4H8zM36 8h4v4h-4zM8 36h4v4H8z"/></svg>`;

const PAGES = [["index","Visit & Demos"],["exhibits","Exhibits & QR"],["collection","Collection"],["passport","Passport"]];
const page = document.body.dataset.page;
const active = page==="exhibit" ? "exhibits" : page;

document.getElementById("site-header").outerHTML = `
<header class="site ${page==="index"?"photo":""}">
  <div class="bar"><span>Mon–Fri 10:00–17:00 · Tel Bhawan, Dehradun</span>
    <span><button id="lang-en">EN</button> / <button id="lang-hi" lang="hi">हिन्दी</button></span>
    <span><button data-fs="16px">A</button> <button data-fs="18px">A+</button> <button data-fs="20px">A++</button></span>
    <button id="hc">◐ High contrast</button></div>
  <nav class="nav" aria-label="Main">
   <a class="crest" href="index.html" aria-label="Home"><img src="images/logo.png" alt="Subir Raha Oil Museum" onerror="this.replaceWith('SR')"></a>
    <div class="brand"><b>Subir Raha Oil Museum</b><small>TEL BHAWAN · DEHRADUN</small></div>
    ${PAGES.map(([f,l])=>`<a class="tab ${f===active?"on":""}" href="${f}.html">${l}</a>`).join("")}
  </nav></header>`;
document.getElementById("site-footer").outerHTML = `
<footer class="site"><hr class="rule"><div><b>Subir Raha Oil Museum</b><span>Tel Bhawan, ONGC HQ · Dehradun</span><span>Preserving the past. Inspiring what’s next.</span></div></footer>`;

/* accessibility bar */
const root = document.documentElement;
root.style.setProperty("--fs", SR.get("fs","16px"));
document.body.classList.toggle("hc", SR.get("hc",false));
document.querySelectorAll("[data-fs]").forEach(b=>b.onclick=()=>{SR.set("fs",b.dataset.fs);root.style.setProperty("--fs",b.dataset.fs)});
document.getElementById("hc").onclick=()=>{const v=!document.body.classList.contains("hc");document.body.classList.toggle("hc",v);SR.set("hc",v)};
function setLang(l){SR.set("lang",l);document.getElementById("lang-en").classList.toggle("on",l==="en");document.getElementById("lang-hi").classList.toggle("on",l==="hi")}
document.getElementById("lang-en").onclick=()=>setLang("en");
document.getElementById("lang-hi").onclick=()=>{setLang("hi");SR.toast("Audio guide will now speak Hindi (needs a Hindi voice on your device).")};
setLang(SR.get("lang","en"));
