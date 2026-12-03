/* Page behaviour. Each block only runs on its own page (body data-page). */
const $ = (s,r=document)=>r.querySelector(s);
const secName = e => SECTORS[e.s-1];
const priCls = {Low:"ok",Medium:"warn",High:"bad"};

/* ---------- 1. Visit & demos: booking ---------- */
if (page==="index") {
  const slots = SR.get("slots", SLOTS);
  const st = {slot:1,n:2};
  const side = $("#pass-side");
  $("#qr-slot").innerHTML = SR.QR;
  const awaiting = side.innerHTML;
  const drawSlots = () => $("#slots").innerHTML = slots.map(s=>`
    <button type="button" class="slot ${s.id===st.slot?"on":""}" data-id="${s.id}" aria-pressed="${s.id===st.slot}">
      <span class="t">${s.time}<i>${s.id===st.slot?"●":"○"}</i></span><span class="small">${s.date}</span>
      <span class="meter"><i style="width:${Math.min(100,s.n*10)}%"></i></span>
      <span class="s"><span>${Math.min(s.n,10)} / 10 pooled visitors</span>
      ${s.n>=10?'<span class="ok">Demo confirmed</span>':`<span class="warn">${10-s.n} more needed</span>`}</span></button>`).join("");
  const total = () => { const p=TIERS[$("#tier").selectedIndex].price; $("#total").textContent="₹"+p*st.n; $("#count").textContent=st.n; $("#tcount").textContent=st.n };
  $("#profile").innerHTML = PROFILES.map(p=>`<option>${p}</option>`).join("");
  $("#tier").innerHTML = TIERS.map(t=>`<option>${t.name}</option>`).join("");
  $("#slots").onclick = e => { const b=e.target.closest(".slot"); if(b){st.slot=+b.dataset.id;drawSlots()} };
  $("#minus").onclick = () => {st.n=Math.max(1,st.n-1);total()};
  $("#plus").onclick = () => {st.n=Math.min(10,st.n+1);total()};
  $("#tier").onchange = total;
  const showPass = p => side.innerHTML = `
    <p class="label" style="color:var(--ink)">Subir Raha Oil Museum</p><div class="pass">
    <p class="serif" style="font:1.75rem var(--serif)">Your visit is reserved.</p><span class="ok small">Demo confirmed</span><hr class="rule">
    <div class="id">${p.id}</div><div style="font-size:.9rem">${p.name} · ${p.n} visitors<br>${p.date} · ${p.time}<br>${p.tier} · ₹${p.total}</div>
    <div class="gate">${SR.QR}<div><b>Tel Bhawan Gate Pass</b><div class="small">Show your pass and photo ID at entry.</div></div></div>
    <button class="btn plain" id="newpass" type="button">Book another visit</button></div>`;
  $("#book").onsubmit = e => {
    e.preventDefault();
    const name=$("#name").value.trim();
    if(!name){$("#err").textContent="Enter a visitor or group name to continue.";$("#name").focus();return}
    $("#err").textContent="";
    const s=slots.find(x=>x.id===st.slot); s.n=Math.min(10,s.n+st.n);
    const p={id:"SROM-"+Math.floor(100000+Math.random()*900000),name,n:st.n,date:s.long,time:s.time,tier:TIERS[$("#tier").selectedIndex].name.split(" · ")[0],total:TIERS[$("#tier").selectedIndex].price*st.n};
    SR.set("slots",slots); SR.set("pass",p); showPass(p); drawSlots();
  };
  side.onclick = e => { if(e.target.id==="newpass"){SR.set("pass",null);side.innerHTML=awaiting} };
  drawSlots(); total(); const saved=SR.get("pass",null); if(saved) showPass(saved);
}

/* ---------- 2. Exhibits & QR ---------- */
if (page==="exhibits") {
  let f=0;
  const draw = () => {
    const done=SR.scanned();
    $("#count").textContent=done.length+" / "+EXHIBITS.length; $("#fill").style.width=done.length/EXHIBITS.length*100+"%";
    $("#grid").innerHTML = EXHIBITS.filter(e=>!f||e.s===f).map(e=>`
      <article class="ex"><div class="ph">${SR.img(e.img,e.title)}</div>
      <div class="id"><span class="label">${secName(e)}</span><span class="mono small">${e.id}</span></div>
      <h3>${e.title}</h3><p>${e.blurb}</p>
      <div class="foot">${done.includes(e.id)?'<span class="ok small">✓ Scanned</span>':'<span class="small">QR plaque ready</span>'}
      <a class="btn plain" href="exhibit.html?id=${e.id}">Scan exhibit</a></div></article>`).join("");
  };
  $("#filters").innerHTML = ["All 5 sectors",...SECTORS.map((s,i)=>`${i+1}. ${s}`)].map((l,i)=>`<button class="${i?"":"on"}" data-f="${i}">${l}</button>`).join("");
  $("#filters").onclick = e => { const b=e.target.closest("button"); if(!b)return; f=+b.dataset.f; [...$("#filters").children].forEach(x=>x.classList.toggle("on",x===b)); draw() };
  draw();
}

/* ---------- 3. Collection register ---------- */
if (page==="collection") {
  const draw = q => {
    const rows=EXHIBITS.filter(e=>[e.id,e.title,secName(e)].join(" ").toLowerCase().includes(q.toLowerCase()));
    $("#rows").innerHTML = rows.map(e=>`<tr><td>${e.id}</td><td>${e.title}</td><td>${secName(e)}</td><td>${e.method}</td><td class="${priCls[e.pri]}">${e.pri} priority</td></tr>`).join("") || '<tr><td colspan="5">No records match. Try an ID, exhibit name or sector.</td></tr>';
    $("#total").textContent=`${rows.length} collection record${rows.length===1?"":"s"} · 5 museum sectors`;
  };
  $("#q").oninput = e => draw(e.target.value); draw("");
}

/* ---------- 4. Quiz & passport ---------- */
if (page==="passport") {
  const draw = () => {
    const a=SR.answers(), done=SR.scanned(), n=Object.keys(a).length, score=QUIZ.filter((q,i)=>a[i]===q.ok).length;
    $("#quiz").innerHTML = QUIZ.map((q,i)=>`<div class="q"><h3><span>0${i+1}</span>${q.q}</h3>
      ${q.o.map((o,j)=>{const d=a[i]!==undefined,c=d&&j===q.ok?"right":d&&j===a[i]?"wrong":"";return `<button class="ans ${c}" data-q="${i}" data-a="${j}" ${d?"disabled":""}><span>${c==="right"?"✓":c==="wrong"?"×":"○"}</span>${o}</button>`}).join("")}
      <p class="small ${a[i]===undefined?"":a[i]===q.ok?"ok":"bad"}">${a[i]===undefined?"Choose an answer.":a[i]===q.ok?"Correct. "+q.o[q.ok]+".":"It’s "+q.o[q.ok]+"."}</p></div>`).join("");
    $("#answered").textContent=`${n} OF 3 ANSWERED`;
    const unlocked = done.length===6 && n===3;
    $("#pp").className="pp"+(unlocked?" done":"");
    $("#scan").textContent=`${done.length} / 6`; $("#score").textContent=`${score} / 3`;
    $("#state").textContent = unlocked?"✓ Unlocked":"◷ In progress";
    $("#pno").textContent = "No. 000241";
  };
  $("#quiz").onclick = e => { const b=e.target.closest(".ans"); if(!b)return; const a=SR.answers(); a[b.dataset.q]=+b.dataset.a; SR.set("answers",a); draw() };
  $("#copy").onclick = async () => {
    const a=SR.answers(), t=`Subir Raha Oil Museum — my visit\nExhibits scanned: ${SR.scanned().length}/6\nQuiz score: ${QUIZ.filter((q,i)=>a[i]===q.ok).length}/3`;
    try{await navigator.clipboard.writeText(t);SR.toast("Visit summary copied.")}catch(e){SR.toast("Copy blocked by the browser. Select the text on the passport instead.")}
  };
  $("#reset").onclick = () => { SR.set("answers",{}); SR.set("scanned",[]); draw() };
  draw();
}

/* ---------- 5. In-gallery exhibit companion ---------- */
if (page==="exhibit") {
  const id=new URLSearchParams(location.search).get("id")||"SROM-S1-002";
  const i=Math.max(0,EXHIBITS.findIndex(e=>e.id===id)), e=EXHIBITS[i];
  const done=SR.scanned(); if(!done.includes(e.id)){done.push(e.id);SR.set("scanned",done)}
  document.title=e.title+" · Subir Raha Oil Museum";
  const mode={quick:e.quick||["Look closer.",e.blurb],tech:e.tech||["Technical notes.","Detailed technical notes for this object are awaiting curatorial review."]};
  $("#photo").insertAdjacentHTML("afterbegin",SR.img(e.img,e.title));
  $("#sector").textContent=`${secName(e)} / SECTOR 0${e.s}`.toUpperCase();
  $("#title").textContent=e.title; $("#eid").textContent=e.id;
  $("#scanned").textContent=`✓ Scanned · ${done.length} / ${EXHIBITS.length} exhibits`;
  $("#next").href="exhibit.html?id="+EXHIBITS[(i+1)%EXHIBITS.length].id;
  let m="quick";
  const show=()=>{ $("#lead").textContent=mode[m][0]; $("#body").textContent=mode[m][1]; document.querySelectorAll("[data-m]").forEach(b=>b.classList.toggle("on",b.dataset.m===m)); speechSynthesis.cancel(); $("#play").textContent="▷ Play audio guide" };
  document.querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>{m=b.dataset.m;show()});
  $("#play").onclick=()=>{
    if(!("speechSynthesis" in window)){SR.toast("Audio isn’t supported in this browser.");return}
    if(speechSynthesis.speaking){speechSynthesis.cancel();$("#play").textContent="▷ Play audio guide";return}
    const u=new SpeechSynthesisUtterance(`${e.title}. ${mode[m][0]} ${mode[m][1]}`); u.lang=SR.get("lang","en")==="hi"?"hi-IN":"en-IN";
    u.onend=()=>$("#play").textContent="▷ Play audio guide"; speechSynthesis.speak(u); $("#play").textContent="❚❚ Pause audio guide";
  };
  document.querySelectorAll(".acc button").forEach(b=>b.onclick=()=>{const p=b.nextElementSibling;p.hidden=!p.hidden;b.lastElementChild.textContent=p.hidden?"+":"−"});
  show();
}
