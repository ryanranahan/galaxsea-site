/* Galaxsea Cruises & Tours - site script. Content is in the HTML; this only adds interactivity. */
(function(){
  const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
  const q=new URLSearchParams(location.search);
  // Mobile menu
  const dr=$("#drawer");
  $$("[data-drawer]").forEach(b=>b.addEventListener("click",()=>dr.classList.toggle("open",b.dataset.drawer==="open")));
  dr&&dr.addEventListener("click",e=>{if(e.target===dr)dr.classList.remove("open")});
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&dr)dr.classList.remove("open")});
  // Hero rotator
  const slides=$$(".slide"), dots=$("#dots");
  if(slides.length>1&&dots){
    let si=0; dots.innerHTML=slides.map((_,i)=>`<button type="button" aria-label="Show slide ${i+1}" class="${i?"":"on"}"></button>`).join("");
    const db=$$("#dots button"); const go=i=>{slides[si].classList.remove("on");db[si].classList.remove("on");si=i;slides[si].classList.add("on");db[si].classList.add("on")};
    db.forEach((b,i)=>b.addEventListener("click",()=>go(i)));
    if(!matchMedia("(prefers-reduced-motion: reduce)").matches)setInterval(()=>go((si+1)%slides.length),6500);
  }
  // Find a Cruise filter (reads ?d=&l=&len=&w=)
  const sg=$("#sgrid");
  if(sg){
    const f={d:q.get("d")||"",l:q.get("l")||"",len:q.get("len")||"",w:q.get("w")||""};
    [["dest","d"],["line","l"],["len","len"],["who","w"]].forEach(([id,k])=>{const el=$("#s2-"+id);if(el)el.value=f[k]});
    let n=0; $$(".sail",sg).forEach(c=>{const ok=(!f.d||c.dataset.d===f.d)&&(!f.l||c.dataset.l===f.l)&&(!f.len||c.dataset.len===f.len)&&(!f.w||c.dataset.w.split(" ").includes(f.w));c.hidden=!ok;if(ok)n++});
    $("#sempty").hidden=n>0;
    $("#rcount").textContent=`${n} sailing idea${n===1?"":"s"}`+([f.l,f.d].filter(Boolean).length?" · "+[f.l,f.d].filter(Boolean).join(" · "):"");
  }
  // Category chips (cruise lines + blog)
  function chips(attr,items,test){$$(`[data-${attr}]`).filter(b=>b.tagName==="BUTTON").forEach(b=>b.addEventListener("click",()=>{
    $$(`button[data-${attr}]`).forEach(x=>x.classList.toggle("on",x===b));
    const c=b.dataset[attr]; $$(items).forEach(el=>el.hidden=!test(el,c));
  }))}
  chips("cat",".vendor",(el,c)=>c==="All"||(c==="Our favorites"?el.dataset.star==="1":el.dataset.cat===c));
  chips("bcat",".bcard[data-bcat]",(el,c)=>c==="All"||el.dataset.bcat===c);
  // Quote form: prefill + submit
  const qf=$("#quote");
  if(qf){
    if(q.get("line"))$("#q-line").value=q.get("line");
    if(q.get("dest")){const o=[...$("#q-dest").options].find(o=>o.text.startsWith(q.get("dest")));if(o)$("#q-dest").value=o.value}
    qf.addEventListener("submit",async e=>{
      e.preventDefault();
      const ep=qf.dataset.endpoint; // Web3Forms endpoint; the access key is a hidden input in contact.html.
      const er=$("#qerror"), sb=qf.querySelector("button[type=submit]"); if(er)er.style.display="none";
      let ok=false;
      if(ep){if(sb)sb.disabled=true;try{const d={};for(const [k,v] of new FormData(qf))d[k]=k in d?d[k]+", "+v:v;const r=await fetch(ep,{method:"POST",body:JSON.stringify(d),headers:{"Content-Type":"application/json",Accept:"application/json"}});const js=await r.json().catch(()=>({}));ok=r.ok&&js.success!==false}catch(err){}if(sb)sb.disabled=false}
      if(!ok){if(er){er.style.display="block";er.scrollIntoView({behavior:"smooth",block:"center"})}return}
      $("#qsuccess").style.display="block";
      qf.querySelectorAll("input,select,textarea,button[type=submit]").forEach(el=>el.disabled=true);
      $("#qsuccess").scrollIntoView({behavior:"smooth",block:"center"});
    });
  }
  $$(".yr").forEach(y=>y.textContent=new Date().getFullYear());
  // Glass header shadow on scroll
  const hd=$("header.nav"); const onS=()=>hd&&hd.classList.toggle("scrolled",scrollY>8); addEventListener("scroll",onS,{passive:true}); onS();
  // Subtle reveal on scroll
  if("IntersectionObserver" in window&&!matchMedia("(prefers-reduced-motion: reduce)").matches){
    const els=$$(".section .head,.line-card,.vendor,.sail,.deal,.dest a,.step,.bcard,.bfeat,.ship,.trust div,.feature,.split .art,.band");
    const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{rootMargin:"0px 0px -8% 0px"});
    els.forEach((el,i)=>{if(el.getBoundingClientRect().top<innerHeight)return;el.classList.add("rv");el.style.transitionDelay=(i%3)*70+"ms";io.observe(el)});
  }
})();
