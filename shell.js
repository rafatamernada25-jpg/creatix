// Menu commun, langue et rôle
window.CX={ar:false,role:"f",t(e,a){return this.ar?a:e}};
try{CX.ar=localStorage.getItem("cx-lang")=="ar"}catch(e){}
// Offres (Concept v2) et accès par personne. Démo front-end : la vraie protection se fait côté serveur.
CX.plans=["Briefing","Basic plan","Client interface","Full plan"];
CX.pages={dashboard:[1,"Home"],booking:[1,"Client Requests"],meeting:[1,"Meeting"],brief:[1,"Brief"],proposals:[1,"Quote"],tasks:[1,"Tasks"],content:[1,"Team Briefs"],marketing:[2,"Marketing Plan"],portal:[3,"Client View"],teams:[1,"Team"]};
const read=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}};
CX.hash=async p=>{try{return[...new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode("creatix:"+p)))].map(b=>b.toString(16).padStart(2,"0")).join("")}catch(e){return"x:"+btoa(unescape(encodeURIComponent(p)))}};
CX.roles=["Account Manager","Media Buyer","Social Media","Creative","Shopify Specialist"];
CX.defaults={"Account Manager":["dashboard","booking","meeting","brief","proposals","tasks","content","portal"]};
CX.pagesFor=a=>a.pages||CX.defaults[a.role]||["dashboard","tasks","content","marketing"];
CX.accounts=read("cx-accounts",{});CX.session=read("cx-session","");
const guest=new URLSearchParams(location.search).has("guest");
let me=CX.accounts[CX.session];if(!me&&!guest)location.replace("login.html");
me=me||{name:"Guest",role:"Owner",plan:1};if(me.role=="Client"&&!new URLSearchParams(location.search).has("guest"))location.replace("client.html");CX.me=me;
CX.ownerEmail=(me.owner||CX.session||"").toLowerCase();CX.isDemo=(CX.ownerEmail==="demo@creatix.com"||Boolean((CX.accounts[CX.ownerEmail]||me).isDemo));CX.key=k=>CX.isDemo?k:`${k}:${CX.ownerEmail||"guest"}`;CX.plan=(CX.accounts[CX.ownerEmail]||me).plan||1;CX.isOwner=!me.owner;
CX.allowed=(a,p)=>!a.owner?true:(p!="teams"&&CX.pagesFor(a).includes(p));
CX.members=Object.entries(CX.accounts).filter(([e,a])=>(e==CX.ownerEmail||a.owner==CX.ownerEmail)&&a.role!="Client");
CX.teamOf=(ag,demo)=>{const L=Object.entries(CX.accounts).filter(([e,a])=>(e==ag||a.owner==ag)&&a.role!="Client").map(([e,a])=>({email:e,name:a.name,role:e==ag?"Owner":a.role}));
 if(!L.some(x=>x.role=="Owner"))L.unshift({email:ag||"owner",name:demo?"Salma":"Owner",role:"Owner"});
 if(demo)[["Youssef","Account Manager"],["Karim","Media Buyer"],["Mariam","Creative"],["Nour","Social Media"],["Omar","Shopify Specialist"]].forEach(([n,r])=>{if(!L.some(x=>x.name==n))L.push({email:n.toLowerCase()+"@demo",name:n,role:r})});
 return L};
CX.name=me.name;CX.role=!me.owner?"f":me.role=="Account Manager"?"am":"sp";


(()=>{const raw=location.pathname.split("/").pop(),AL={"ai-prep":"meeting","marketing-detail":"marketing"},key=AL[raw.replace(".html","")]||raw.replace(".html",""),here=raw?key+".html":raw,lock=p=>!CX.pages[p]||(CX.pages[p][0]<=CX.plan&&CX.allowed(me,p))?"":" 🔒",t=(e,a)=>CX.t(e,a),keep=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const FLOW=[["booking","Client Requests","طلبات العملاء","New requests and bookings","الطلبات والحجوزات الجديدة"],["meeting","Meeting","الاجتماع","Run the call and take notes","أدر الاجتماع ودوّن الملاحظات"],["brief","Brief","الملخص","Check what was agreed","راجع ما تم الاتفاق عليه"],["proposals","Quote","عرض السعر","Set the price and get it signed","حدد السعر واحصل على التوقيع"],["marketing","Marketing Plan","خطة التسويق","Strategy and content calendar","الاستراتيجية وتقويم المحتوى"],["content","Team Briefs","ملخصات الفريق","What each person must make","ما يجب أن ينتجه كل شخص"],["tasks","Tasks","المهام","Track the work and chat","تابع العمل وتحدث مع الفريق"],["portal","Client View","واجهة العميل","What your client sees","ما يراه عميلك"]];
CX.flow=FLOW;
const groups=[[["Home","الرئيسية"],"dashboard.html"],
[["Win a client","اكسب عميلًا"],["Steps 1-4 · before the client signs","الخطوات ١-٤ · قبل توقيع العميل"],FLOW.slice(0,4),0],
[["Deliver the work","نفّذ العمل"],["Steps 5-8 · after the client signs","الخطوات ٥-٨ · بعد توقيع العميل"],FLOW.slice(4),4],
[["Team","الفريق"],"teams.html"]];
const nav=groups.map(g=>{const[[e,a],x]=g;if(typeof x=="string"){const k=x.replace(".html","");return`<div class="item ${here==x?"on":""}"><a href="${x}">${t(e,a)}${k=="teams"?lock(k):""}</a></div>`}
const[cap,list,off]=[g[1],g[2],g[3]],on=list.some(p=>p[0]==key);return`<div class="item ${on?"on":""}"><button type="button" aria-haspopup="true">${t(e,a)}</button><div class="sub"><div class="subhead">${t(cap[0],cap[1])}</div>${list.map(([f,en,ar,d,da],i)=>`<a href="${f}.html" ${f==key?'aria-current="page"':""}><i class="n">${off+i+1}</i><span><b>${t(en,ar)}${lock(f)}</b><small>${t(d,da)}</small></span></a>`).join("")}</div></div>`}).join("");
document.documentElement.lang=CX.ar?"ar":"en";document.documentElement.dir=CX.ar?"rtl":"ltr";
document.body.insertAdjacentHTML("afterbegin",`<header><div class="nav"><a class="brand" href="index.html">CREATI<svg viewBox="226 210 726 728" aria-label="X"><path fill="currentColor" d="M280 210H400L588 399L703 286L763 346L588 520ZM952 264V384L763 574L876 688L816 748L641 574ZM589 628L899 938H779L589 748L475 861L415 801ZM226 764V884L535 574L360 402L300 461L414 574Z"/></svg></a><button class="ctl" id="burger" type="button">☰ Menu</button><nav class="menu" style="display:contents">${nav}</nav>
<div class="end"><span class="plan">Plan ${CX.plan} · ${CX.plans[CX.plan-1]}</span><span><b>${CX.name}</b> <small class="mute">${CX.isOwner?"Owner":CX.me.role}</small></span><button class="ctl" id="out" type="button">${t("Log out","خروج")}</button><button class="ctl" id="lang" type="button">${t("العربية","English")}</button></div></div></header>`);
const $=i=>document.getElementById(i),menu=document.querySelector(".menu");
const size=()=>{menu.style.display=innerWidth>900?"contents":""};size();addEventListener("resize",size);
$("burger").onclick=()=>menu.classList.toggle("show");
document.querySelectorAll(".item>button").forEach(b=>b.onclick=()=>b.parentNode.classList.toggle("open"));
$("out").onclick=()=>{keep("cx-session",'""');location.href="index.html"};
if(lock(key)&&!new URLSearchParams(location.search).has("guest")){const need=CX.pages[key][0],main=document.querySelector("main");
main.innerHTML=`<section style="max-width:520px;margin:60px auto;text-align:center;background:#fff;border:1px solid var(--line);border-radius:18px;padding:36px"><div style="font-size:44px">🔒</div><h1>${CX.pages[key][1]}</h1><p>${need>CX.plan?t(`Included from Plan ${need} · ${CX.plans[need-1]}.`,`متاحة ابتداءً من الخطة ${need}.`):t("Your account has no access. Ask the agency owner.","حسابك لا يملك الصلاحية. اطلبها من مالك الوكالة.")}</p>${need>CX.plan?`<a class="btn" href="index.html#plans">${t("See the plans","شاهد الخطط")}</a>`:`<a class="btn" href="dashboard.html">Dashboard</a>`}</section>`;
const up=document.getElementById("up");if(up)up.onclick=()=>{keep("cx-plan",need);location.reload()}}
/* Journey: simple step bar, matching page titles and a "next step" button */
{const m=document.querySelector("main"),h=m&&m.querySelector("h1");if(h&&key=="teams"&&raw=="teams.html"&&!lock(key))h.textContent=t("Team","الفريق")}
{const main=document.querySelector("main"),idx=FLOW.findIndex(f=>f[0]==key),isDash=key=="dashboard",sub=raw.replace(".html","")!=key,locked=lock(key)&&!new URLSearchParams(location.search).has("guest");
 if(main&&(idx>=0||isDash)&&!document.querySelector(".journey")){
  const h1=main.querySelector("h1");if(h1&&idx>=0&&!sub&&!locked)h1.textContent=t(FLOW[idx][1],FLOW[idx][2]);
  const li=FLOW.map(([f,en,ar],i)=>`<li class="${i<idx?"done":i==idx?"cur":""}"><a href="${f}.html" ${i==idx?'aria-current="step"':""}><i>${i<idx?"✓":i+1}</i><span>${t(en,ar)}</span></a></li>`).join("");
  main.insertAdjacentHTML("afterbegin",`<nav class="journey no-print" aria-label="${t("Your journey","رحلتك")}"><p class="jt">${isDash?t("How it works: follow the steps from left to right","كيف يعمل: اتبع الخطوات من اليسار إلى اليمين"):t("Step "+(idx+1)+" of "+FLOW.length,"الخطوة "+(idx+1)+" من "+FLOW.length)}</p><ol>${li}</ol></nav>`);
  if(idx>=0&&!sub&&!locked){const pv=FLOW[idx-1],nx=FLOW[idx+1];
   main.insertAdjacentHTML("beforeend",`<div class="flownav no-print">${pv?`<a class="btn alt" href="${pv[0]}.html">${CX.ar?"→":"←"} ${t(pv[1],pv[2])}</a>`:`<a class="btn alt" href="dashboard.html">${CX.ar?"→":"←"} ${t("Home","الرئيسية")}</a>`}${nx?`<a class="btn" href="${nx[0]}.html">${t("Next step: ","الخطوة التالية: ")}${t(nx[1],nx[2])} ${CX.ar?"←":"→"}</a>`:`<a class="btn" href="dashboard.html">${t("All done · back to Home","انتهيت · العودة للرئيسية")}</a>`}</div>`)}}}
$("lang").onclick=()=>{keep("cx-lang",CX.ar?"en":"ar");location.reload()};
document.addEventListener("cx-ready",()=>{try{const f=JSON.parse(localStorage.getItem(CX.key("cx-files")))||[];document.querySelectorAll("select#cl,select#client").forEach(s=>{if(s.closest("dialog"))return;f.forEach(x=>{if(![...s.options].some(o=>o.value==x.n))s.add(new Option(x.n))})})}catch(e){}});
document.dispatchEvent(new Event("cx-ready"));
})();

/* Rappels de meeting */
(()=>{if(new URLSearchParams(location.search).has("guest"))return;const l=u=>new Promise(r=>{const e=document.createElement("script");e.src=u;e.onload=r;document.head.appendChild(e)});(window.CXB?Promise.resolve():l("cxbook.js")).then(()=>l("notify.js"))})();
