const $=(s,p=document)=>p.querySelector(s),$$=(s,p=document)=>[...p.querySelectorAll(s)];

const scrollToTarget=selector=>$(selector)?.scrollIntoView({behavior:"smooth",block:"start"});
$$("[data-scroll]").forEach(b=>b.addEventListener("click",()=>scrollToTarget(b.dataset.scroll)));

const menu=$(".menu-btn"),mobile=$(".mobile-nav");
menu.addEventListener("click",()=>{const open=mobile.classList.toggle("open");menu.setAttribute("aria-expanded",open);mobile.setAttribute("aria-hidden",!open)});
$$(".mobile-nav a").forEach(a=>a.addEventListener("click",()=>{mobile.classList.remove("open");menu.setAttribute("aria-expanded","false")}));

const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");observer.unobserve(e.target)}}),{threshold:.12});
$$(".reveal").forEach(e=>observer.observe(e));

const query=$("#query"),ask=$("#ask"),insight=$("#insightText"),metric=$("#metricRevenue"),chartValue=$("#chartValue"),chartTitle=$("#chartTitle");
function runQuery(){
  const q=query.value.trim().toLowerCase(); if(!q){query.focus();return}
  let value="$284,920",title="Revenue overview",text="Revenue increased primarily because of stronger Enterprise sales in Q2. The Enterprise segment contributed <strong>31%</strong> of total growth.";
  if(q.includes("category")||q.includes("product")){value="$92,400";title="Category growth";text="Electronics showed the strongest growth, increasing <strong>24.8%</strong> compared with the previous period."}
  else if(q.includes("region")){value="$92,400";title="Revenue by region";text="The West region generated the highest revenue, contributing <strong>$92.4K</strong> during the selected period."}
  else if(q.includes("growth")||q.includes("drove")){value="+18.4%";title="Growth drivers";text="Revenue increased primarily because of stronger Enterprise sales, which contributed <strong>31%</strong> of total growth."}
  chartTitle.textContent=title;chartValue.textContent=value;metric.textContent=value;insight.innerHTML=text;
  $(".insight").animate([{transform:"scale(.985)",opacity:.5},{transform:"scale(1)",opacity:1}],{duration:350,easing:"ease-out"});
}
ask.addEventListener("click",runQuery);query.addEventListener("keydown",e=>e.key==="Enter"&&runQuery);
$$(".suggestions button").forEach(b=>b.addEventListener("click",()=>{query.value=b.dataset.q;runQuery()}));
$$(".tab").forEach(b=>b.addEventListener("click",()=>{$$(".tab").forEach(x=>x.classList.remove("active"));b.classList.add("active")}));

const demoData={
 region:{q:"Which region generated the most revenue?",v:"$92.4K",l:"West region revenue",c:"↑ 24.8% vs previous period",h:["52%","68%","94%","61%"]},
 product:{q:"Which product grew fastest?",v:"+32.6%",l:"Analytics Pro growth",c:"↑ 11.2% vs previous period",h:["44%","92%","58%","66%"]},
 trend:{q:"What changed this quarter?",v:"+18.4%",l:"Quarterly revenue growth",c:"↑ strongest quarter this year",h:["48%","56%","72%","94%"]}
};
$$(".demo-choices button").forEach(b=>b.addEventListener("click",()=>{
  const d=demoData[b.dataset.type];$$(".demo-choices button").forEach(x=>x.classList.remove("chosen"));b.classList.add("chosen");
  $("#demoQuestion").textContent=d.q;$("#demoValue").textContent=d.v;$("#demoLabel").textContent=d.l;$("#demoChange").textContent=d.c;
  $$(".demo-bars i").forEach((x,i)=>x.style.height=d.h[i]);
  $(".demo-ui").animate([{opacity:.65,transform:"translateY(4px)"},{opacity:1,transform:"none"}],{duration:350,easing:"ease-out"});
}));

const modal=$("#modal");$("#demoOpen").addEventListener("click",()=>{modal.classList.add("open");modal.setAttribute("aria-hidden","false")});
function closeModal(){modal.classList.remove("open");modal.setAttribute("aria-hidden","true")}
$("#modalClose").addEventListener("click",closeModal);$(".backdrop").addEventListener("click",closeModal);document.addEventListener("keydown",e=>e.key==="Escape"&&closeModal());

window.addEventListener("scroll",()=>{const p=$("#product");if(innerWidth>900&&scrollY<700)p.style.translate=`0 ${scrollY*.025}px`},{passive:true});
