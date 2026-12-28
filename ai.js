// CreatiX AI features (AI-1 to AI-8): DEMO MODE.
// Outputs are simulated in the browser so the team can show the flow now.
// Later, each `gen*` function below is replaced by a call to the AI gateway (Express API).
// Rules from the documents: every output is an editable draft, a named person confirms, nothing is sent by the AI itself.
(()=>{
if(!window.CX)return;
const $=i=>document.getElementById(i),esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const rd=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},wr=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const T=(e,a)=>CX.ar?a:e,key=location.pathname.split("/").pop().replace(".html","")||"index";
const todayS=()=>new Date().toLocaleDateString("en-GB"),isoPlus=n=>{const d=new Date();d.setDate(d.getDate()+n);return d.toLocaleDateString("sv")};
const st=c=>rd("cx-ai",{})[c]||{},setSt=(c,o)=>{const a=rd("cx-ai",{});a[c]={...(a[c]||{}),...o};wr("cx-ai",a)};
const who=()=>CX.name||"Account manager";

/* ---------- styles ---------- */
const css=document.createElement("style");css.textContent=`
.ai{border:1px solid #b7e4c7;background:linear-gradient(180deg,#f3fbf6,#fff 60%);position:relative}
.ai-h{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin-bottom:6px}.ai-h h2{margin:0!important}.ai-h small{margin-inline-start:auto;color:var(--mute);font-size:11.5px}
.ai-badge{background:var(--n);color:#b7e4c7;border-radius:99px;padding:3px 11px;font-size:11.5px;font-weight:700;letter-spacing:.04em}
.ai-sub{margin:0 0 12px;color:var(--mute);font-size:13px}.ai-demo{font-size:11.5px;color:var(--mute);margin:12px 0 0}
.ai-draft{display:inline-block;background:#fff4d6;color:#7a5600;border-radius:6px;padding:1px 8px;font-size:11.5px;font-weight:700}
.ai-ok{background:#e1f5e9;color:#12544f}.ai-chip{display:inline-block;background:#e9f5ee;border-radius:6px;padding:1px 8px;font-size:11.5px;color:var(--deep);white-space:nowrap}
.ai-row{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:10px 0}
.ai-think{color:var(--mute);margin:8px 0}.ai-think i{display:inline-block;width:7px;height:7px;border-radius:50%;background:var(--go);margin-inline-end:4px;animation:aid 1s infinite}.ai-think i:nth-child(2){animation-delay:.15s}.ai-think i:nth-child(3){animation-delay:.3s}
@keyframes aid{0%,100%{opacity:.25}50%{opacity:1}}
.ai textarea,.ai input:not([type=checkbox]),.ai select{width:100%;padding:9px;border:1px solid var(--line);border-radius:9px;font:inherit;background:#fff;color:var(--n)}
.ai .btn{width:auto}.ai input[type=checkbox]{width:auto}
.ai-bub{max-width:88%;padding:8px 12px;border-radius:14px;margin:6px 0;background:#fff;border:1px solid var(--line)}.ai-bub.me{margin-inline-start:auto;background:#e9f5ee}
.ai-chat{max-height:300px;overflow:auto;padding:4px}
.ai-g{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px}
.ai-card{background:#fff;border:1px solid var(--line);border-radius:12px;padding:12px 14px}.ai-card h3{margin:0 0 6px;font-size:14px}.ai-card ul{margin:0;padding-inline-start:18px}.ai-card li{margin:3px 0}
.ai-live{display:grid;grid-template-columns:1.3fr 1fr;gap:12px}@media(max-width:900px){.ai-live{grid-template-columns:1fr}}
.ai-tr{max-height:330px;overflow:auto;background:#fff;border:1px solid var(--line);border-radius:12px;padding:8px 12px}.ai-line{margin:8px 0}.ai-line small{color:var(--mute)}.ai-line .sp{font-weight:700}.ai-line .tx{color:var(--mute);font-style:italic;display:block}
.ai-now{background:var(--n);color:#fff;border-radius:12px;padding:10px 14px;margin-bottom:10px}.ai-now small{color:#b7e4c7;font-weight:700;display:block}
.ai-ck{display:flex;gap:8px;align-items:flex-start;padding:7px 0;border-top:1px solid var(--line)}.ai-ck:first-child{border:0}.ai-ck b{display:block}.ai-ck small{display:block;color:var(--mute)}
.ai-mk{flex:none;width:22px;height:22px;border-radius:50%;display:grid;place-items:center;font-size:13px;font-weight:700;background:#eef2f0;color:#80908d}.ai-mk.ok{background:#2a835f;color:#fff}.ai-mk.bad{background:#c5412b;color:#fff}
.ai-warn{background:#fbe9e5;color:#8f2f1b;border-radius:10px;padding:10px 12px;margin:8px 0}
.ai table{width:100%;border-collapse:collapse;background:#fff}.ai th,.ai td{padding:8px 10px;border-bottom:1px solid var(--line);text-align:start;vertical-align:top;font-size:13px}.ai th{background:#e9f5ee}
.ai td[contenteditable]{outline:0}.ai td[contenteditable]:focus{background:#fffbea}
.ai-meter{height:9px;background:#e9f0ec;border-radius:9px;margin:4px 0 12px}.ai-meter i{display:block;height:100%;background:var(--go);border-radius:9px}
.ai-lock{text-align:center;padding:14px}.ai-tabs{display:flex;gap:8px;margin-bottom:12px;flex-wrap:wrap}
`;document.head.appendChild(css);

/* ---------- shared helpers ---------- */
const LIM={1:[300,100],2:[600,200],3:[600,300],4:[1200,600]}; // demo limits: real limits are not decided yet
const usage=()=>rd("cx-ai-use",{min:0,drafts:0});
const useText=()=>{const u=usage(),l=LIM[CX.plan]||LIM[1];return T(`AI use this month: ${u.drafts}/${l[1]} drafts · ${Math.round(u.min)}/${l[0]} min`,`استخدام الذكاء الاصطناعي هذا الشهر: ${u.drafts}/${l[1]} مسودة · ${Math.round(u.min)}/${l[0]} دقيقة`)};
const use=(d,m)=>{const u=usage();u.drafts+=d||0;u.min+=m||0;wr("cx-ai-use",u);document.querySelectorAll(".ai-use").forEach(e=>e.textContent=useText())};
const over=()=>{const u=usage(),l=LIM[CX.plan]||LIM[1];return u.drafts>=l[1]||u.min>=l[0]};
const OVER=()=>T("Your plan's AI limit is reached for this month (demo limit). Intake, meetings and briefs still work by hand.","وصلت إلى حد الذكاء الاصطناعي لخطتك هذا الشهر. ما زال بإمكانك العمل يدويًا.");
const mk=(id,title,sub,html)=>{const s=document.createElement("section");s.className="panel ai";s.id=id;s.innerHTML=`<div class="ai-h"><span class="ai-badge">✨ AI</span><h2>${title}</h2><small class="ai-use">${useText()}</small></div>${sub?`<p class="ai-sub">${sub}</p>`:""}<div class="ai-b">${html||""}</div>`;return s};
const think=(box,msg,ms,fn)=>{box.innerHTML=`<p class="ai-think"><i></i><i></i><i></i> ${msg}</p>`;setTimeout(fn,ms)};
const DEMO=()=>`<p class="ai-demo">${T("Demo output: simulated in the browser. The real AI connection (API) comes next.","مخرجات تجريبية: محاكاة داخل المتصفح. سيتم ربط الذكاء الاصطناعي الحقيقي لاحقًا.")}</p>`;
const draftBadge=()=>`<span class="ai-draft">${T("AI draft · needs confirmation","مسودة ذكاء اصطناعي · تحتاج تأكيدًا")}</span>`;
const FIELDS=["Objective","Audience","Budget","Media split","Deadline","Deliverables","Access"];
const BASE=[["What is the main goal of this campaign?","Objective"],["Who is your target audience?","Audience"],["What is the total budget?","Budget"],["How much is for ads and how much for agency fees?","Media split"],["When must it launch?","Deadline"],["What do you expect us to deliver?","Deliverables"],["Which accounts and files can you give us access to?","Access"]];
const SEC={
 Fashion:{label:"fashion",ch:["Instagram","TikTok"],pillars:["New collection","Behind the fabric","Styling ideas","Ramadan offers"],qs:[["When is your next collection and which pieces matter most?","Collection","Fashion sells in drops: the plan must follow the launch date."],["Which items sell out or get returned most?","Returns","Returns change ad targeting and margin."],["Do you use influencers or customer photos?","Social proof","Decides the creative approach."]],kpi:"Purchases, cost per purchase, conversion rate, return rate"},
 "F&B":{label:"food and beverage",ch:["Instagram","Facebook"],pillars:["Signature dishes","Behind the kitchen","Offers and combos","Customer moments"],qs:[["Which branches and delivery areas matter most?","Branches","Delivery radius decides the ad areas."],["Which dishes or combos should we push?","Menu","One hero product makes the creative clear."],["Do you sell through delivery apps or your own channel?","Channels","Decides the call to action."]],kpi:"Orders, cost per order, repeat customers, delivery-area reach"},
 "E-commerce":{label:"e-commerce",ch:["Instagram","Facebook"],pillars:["Best sellers","How it works","Customer reviews","Offers"],qs:[["What is your average order value and best-selling product?","Order value","Sets the target cost per purchase."],["What are your shipping times and return policy?","Shipping","Affects conversion and ad promises."],["Which sales channels do you use (site, marketplace, WhatsApp)?","Channels","Decides where tracking is needed."]],kpi:"Purchases, cost per purchase, average order value, conversion rate"}};
const sec=s=>SEC[s]||SEC["E-commerce"];
const SEED={goal:"Grow online sales before Ramadan",aud:"Women 18-30, Cairo and Alexandria",budget:"20,000 EGP",formBudget:"30,000 EGP",dead:"Launch in the first week of February, one week before Ramadan",deliv:"Shopify and tracking audit, paid social (1 month), 4 Reels"};
const norm=s=>String(s||"").replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/,/g,"");
const money=s=>{const m=norm(s).match(/(\d+(?:\.\d+)?)\s*(k|K|ألف)?/);if(!m)return 0;let n=parseFloat(m[1]);if(m[2])n*=1000;return n};
const fmtM=n=>Math.round(n).toLocaleString("en")+" EGP";
const intakeFor=c=>{const a=rd("cx-intakes",{})[c];
 if(a&&(a.a||a.b))return{goal:a.b||a.a,budget:((a.c||"").match(/budget[^0-9]{0,20}([\d,.]+\s*[kK]?)/i)||[])[1]||"",aud:"",links:a.e||"",src:"Intake form"};
 const b=st(c).intake;if(b)return{...b,src:"Intake form"};
 return c=="Nile Thread"?{goal:SEED.goal,budget:SEED.formBudget,aud:"Women 18-30",links:"nilethread.example · instagram.com/nilethread",src:"Intake form (demo)"}:{goal:"",budget:"",aud:"",links:"",src:"Intake form"}};
function briefData(c){const M=rd("cx-meet",{})[c]||{},B=rd("cx-brief",{})[c]||{},qs=M.qs||[],I=intakeFor(c),v={},src={};
 FIELDS.forEach(f=>{const x=qs.find(q=>q.f==f&&q.a);
  if(B[f]!=null&&B[f]!==""){v[f]=B[f];src[f]="Edited by the agency"}
  else if(x){v[f]=x.a;src[f]=x.t?"Meeting "+x.t:"Meeting notes"}
  else{const iv={Objective:I.goal,Audience:I.aud,Budget:I.budget}[f];if(iv){v[f]=iv;src[f]=I.src}}});
 const seeded=!Object.keys(v).length&&c=="Nile Thread";
 if(seeded){Object.assign(v,{Objective:SEED.goal,Audience:SEED.aud,Budget:SEED.budget,Deadline:SEED.dead,Deliverables:SEED.deliv});FIELDS.forEach(f=>v[f]&&(src[f]="Demo brief"))}
 return{v,src,qs,M,B,I,seeded}}
function conflictsFor(c){const d=briefData(c),x=d.qs.find(q=>q.f=="Budget"&&q.a);if(!x||!d.I.budget||d.B.Budget!=null)return[];
 const a=money(d.I.budget),b=money(x.a);return a&&b&&a!=b?[{f:"Budget",a:{l:"Intake form",v:fmtM(a)},b:{l:"Meeting "+(x.t||"notes"),v:fmtM(b)}}]:[]}
const getClient=()=>($("cl")||$("client"))?.value||"Nile Thread";
const defaultS=()=>({tasks:[{g:"Creative",c:"Nile Thread",t:"Prepare 4 Reels",w:"Mariam",d:"2026-12-20",b:"Warm tone, Ramadan collection.",s:0},{g:"Media ads",c:"Nile Thread",t:"Fix purchase tracking",w:"Karim",d:"2026-12-18",b:"Meta pixel does not send purchases.",s:1},{g:"Shopify",c:"Nile Thread",t:"Check Shopify access",w:"Omar",d:"2026-12-12",b:"",s:2}],chat:{},notes:{},teams:{"Account":"Salma, Youssef","Creative":"Mariam","Media ads":"Karim","Social media":"Nour","Shopify":"Omar"}});
const freshMkt=c=>c=="Nile Thread"?{secs:[["Goal","Grow online sales before Ramadan."],["Content pillars","New collection\nBehind the fabric\nStyling ideas\nRamadan offers"],["Phases","January: prepare\nEarly February: launch\nRamadan: sell and retarget"],["KPIs","Purchases, cost per purchase, conversion rate"]],posts:[{t:"Collection teaser",d:"2027-01-10",c:"Instagram",m:"Reel",s:"In production",o:"Mariam",n:""},{t:"Behind the fabric",d:"2027-01-17",c:"TikTok",m:"Reel",s:"Idea",o:"Nour",n:""},{t:"Early access email",d:"2027-01-28",c:"Email",m:"Email",s:"Idea",o:"Nour",n:""}]}:{secs:[["Goal",""],["Content pillars",""]],posts:[]};
const reload=()=>location.reload();

/* ================= AI-1 Guiding questions (Booking & intake, page 9) ================= */
if(key=="booking"&&$("intakeForm")){
 const Q=[["What does your brand sell, and who buys it?","Brand and customers"],["What is the one result you want from marketing in the next 3 months?","Main goal"],["Roughly what budget can you invest, for ads and for the agency?","Budget"],["Which website and social accounts should we look at?","Links"],["What has already worked, or failed, in your marketing before?","History"]];
 const panel=mk("ai1",T("No brief yet? Let the AI guide you","ليس لديك ملخص؟ دع الذكاء الاصطناعي يرشدك"),T("Answer a few short questions. The AI builds a draft brand brief that you review and send yourself.","أجب عن بضعة أسئلة قصيرة. يكتب الذكاء الاصطناعي مسودة ملخص تراجعها وترسلها بنفسك."),`<button class="btn primary" id="a1go" type="button">${T("Start the questions","ابدأ الأسئلة")}</button><div id="a1"></div>`);
 document.querySelector("main .panel").after(panel);
 let i=0,ans=[],asked=false;const box=$("a1");
 const say=(who,t)=>{box.querySelector(".ai-chat").insertAdjacentHTML("beforeend",`<div class="ai-bub ${who}">${esc(t)}</div>`);const c=box.querySelector(".ai-chat");c.scrollTop=c.scrollHeight};
 const ask=()=>{say("ai",`${i+1}/${Q.length} · ${Q[i][0]}`);$("a1in").value="";$("a1in").focus()};
 $("a1go").onclick=()=>{if(over()){box.innerHTML=`<p class="ai-warn">${OVER()}</p>`;return}i=0;ans=[];asked=false;$("a1go").hidden=true;
  box.innerHTML=`<div class="ai-chat" aria-live="polite"></div><form class="ai-row" id="a1f"><input id="a1in" required aria-label="${T("Your answer","إجابتك")}" placeholder="${T("Type your answer","اكتب إجابتك")}"><button class="btn primary">${T("Send","إرسال")}</button></form>`;ask();
  $("a1f").onsubmit=e=>{e.preventDefault();const v=$("a1in").value.trim();say("me",v);
   if(v.length<14&&!asked){asked=true;setTimeout(()=>{say("ai",T("Could you add a little more, for example a number or an example? It helps the agency prepare.","هل يمكنك إضافة تفصيل، مثل رقم أو مثال؟ هذا يساعد الوكالة."));$("a1in").value="";$("a1in").focus();ans[i]=v},500);return}
   ans[i]=(ans[i]&&asked&&v!==ans[i]?ans[i]+". ":"")+v;asked=false;i++;
   if(i<Q.length)setTimeout(ask,400);else{$("a1f").hidden=true;think(box.querySelector(".ai-chat").parentNode.appendChild(document.createElement("div")),T("Building your draft brand brief…","جارٍ كتابة مسودة الملخص…"),1100,()=>{use(1);const dr=Q.map((q,k)=>`${q[1]}: ${ans[k]||"-"}`).join("\n");
    const out=box.lastElementChild;out.innerHTML=`<p>${draftBadge()} ${T("Check it, edit it, then add it to your intake notes. Your agency's account manager confirms it.","راجعها وعدلها ثم أضفها إلى ملاحظاتك. يؤكدها مدير الحساب في الوكالة.")}</p><textarea id="a1out" rows="7">${esc(dr)}</textarea><div class="ai-row"><button class="btn primary" id="a1use" type="button">${T("Add to my intake notes","أضفها إلى ملاحظاتي")}</button><button class="btn ghost" id="a1re" type="button">${T("Start again","ابدأ من جديد")}</button></div><p id="a1m" role="status"></p>${DEMO()}`;
    $("a1use").onclick=()=>{const n=$("intakeNotes");n.value=(n.value?n.value+"\n\n":"")+$("a1out").value;$("a1m").textContent=T("Added. Review the form and send it.","تمت الإضافة. راجع النموذج وأرسله.");n.scrollIntoView({behavior:"smooth",block:"center"})};
    $("a1re").onclick=()=>{box.innerHTML="";$("a1go").hidden=false;$("a1go").click()}})}}};
 const f=$("intakeForm");f.addEventListener("submit",()=>{const b=$("brandName").value.trim(),n=$("intakeNotes").value;if(b)setSt(b,{intake:{goal:(n.split(/[.\n]/)[0]||"").slice(0,140),budget:(n.match(/budget[^0-9]{0,20}([\d,.]+\s*[kK]?)/i)||[])[1]||"",aud:"",links:(n.match(/https?:\/\/\S+|www\.\S+/g)||[]).join(" · ")}})});
}

/* ================= AI-2 / AI-3 launcher on the meeting room: the details open on their own page ================= */
if(key=="meeting"&&$("end")){
 const panel=mk("ai23",T("AI preparation","التحضير بالذكاء الاصطناعي"),T("Analyse the brand and prepare the meeting questions. Each one opens on its own page.","حلّل العلامة وحضّر أسئلة الاجتماع. كل خطوة تُفتح في صفحتها."),
 `<div class="ai-row"><a class="btn primary" id="a2" href="ai-prep.html?step=brand&run=1">${T("1. Analyse the brand","١. حلّل العلامة")} →</a><a class="btn primary" id="a3" href="ai-prep.html?step=questions&run=1">${T("2. Suggest the meeting questions","٢. اقترح أسئلة الاجتماع")} →</a></div>`);
 $("mhead").after(panel);
}

/* ================= AI-2 Brand analysis + AI-3 Suggested questions (own page: ai-prep.html) ================= */
if(key=="ai-prep"&&$("a2")){
 const dflt=s=>({sector:s||"Fashion",date:"",who:"Youssef",att:"",info:"",notes:"",qs:[]});
 const keepM=o=>{const all=rd("cx-meet",{}),c=$("cl").value;Object.assign(all[c]??=dflt($("sector").value),o);all.last=c;wr("cx-meet",all)};
 const fill=()=>{const c=$("cl").value,M=rd("cx-meet",{})[c]||{},f=(rd(CX.key("cx-files"),[])||[]).find(x=>x.n==c),ok=v=>v&&[...$("sector").options].some(o=>o.value==v);$("sector").value=ok(M.sector)?M.sector:ok(f&&f.s)?f.s:"Fashion";$("info").value=M.info||""};
 {const l=rd("cx-meet",{}).last;if(l&&[...$("cl").options].some(o=>o.value==l))$("cl").value=l}fill();
 $("sector").onchange=()=>keepM({sector:$("sector").value});$("info").oninput=()=>keepM({info:$("info").value});
 $("cl").onchange=()=>{fill();prof=null;list=[];$("a2out").innerHTML=$("a3out").innerHTML=""};
 const go=n=>{[1,2].forEach(i=>{$("s"+i).setAttribute("aria-selected",i==n);$("p"+i).hidden=i!=n})};
 $("s1").onclick=()=>go(1);$("s2").onclick=()=>go(2);
 let prof=null,list=[];
 const gen2=()=>{const c=$("cl").value,s=$("sector").value,S=sec(s),I=intakeFor(c),info=$("info").value.trim(),audit=$("a2audit").checked;
  return{c,s,S,I,audit,info,
   summary:`${c} is a ${S.label} brand in Egypt that sells mainly online. Main goal from the intake: ${I.goal||"not stated yet"}. Budget in the form: ${I.budget||"not stated"}.${info?" Notes from the team: "+info.slice(0,160):""}`,
   site:[ "Collection pages are clear and load fast on mobile.","Product pages have no size guide or customer reviews (a gap for conversion).","Checkout needs account creation: a guest checkout would remove a step."],
   channels:[["Instagram","Active, about 3 posts a week, strong product photos, only a few Reels."],["TikTok","No brand account found."],["Facebook","Page exists, low activity, no ads library entries seen."]],
   needs:["Clear main goal (one result, not a list).","A tracking setup that counts purchases.","A content rhythm that fits the next season."],
   risks:["Budget in the form may not match what the client will say in the meeting.","Small social following limits organic reach: paid support is needed."],
   auditF:audit?["Meta Ads: the purchase event does not fire, so purchases are not counted.","Google Analytics: 68% of visits are on mobile; collection pages lose 61% of visitors.","Shopify: 14% of checkouts are abandoned at the shipping step."]:[],
   src:[I.src,"Public website","Instagram (public)"].concat(audit?["Read-only audit access (client allowed)"]:[])}};
 const card=(t,l)=>`<div class="ai-card"><h3>${t}</h3><ul>${l.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>`;

 const showProf=()=>{if(!prof)return;const p=prof;$("a2out").innerHTML=`<h3 style="margin:14px 0 6px">${T("Brand profile","ملف العلامة")}: ${esc(p.c)} ${draftBadge()}</h3><p>${esc(p.summary)}</p><div class="ai-g">${card(T("Website findings","ملاحظات الموقع"),p.site)}${card(T("Channel findings","ملاحظات القنوات"),p.channels.map(x=>x[0]+": "+x[1]))}${card(T("What the brand needs","احتياجات العلامة"),p.needs)}${card(T("Risks","المخاطر"),p.risks)}${p.auditF.length?card(T("Audit findings (client-allowed access)","نتائج التدقيق (بإذن العميل)"),p.auditF):""}</div><p style="margin-top:8px">${p.src.map(x=>`<span class="ai-chip">${esc(x)}</span>`).join(" ")}</p><div class="ai-row"><button class="btn ghost" id="a2ok" type="button">${st(p.c).profileOk?"✓ "+T("Confirmed by ","أكده ")+esc(st(p.c).profileOk.by)+" · "+esc(st(p.c).profileOk.at):T("Confirm this analysis","أكّد هذا التحليل")}</button></div>${DEMO()}`;
  $("a2ok").onclick=()=>{setSt(p.c,{profileOk:{by:who(),at:todayS()},profile:{audit:p.audit,findings:p.auditF}});showProf()}};
 $("a2").onclick=()=>{if(over()){$("a2out").innerHTML=`<p class="ai-warn">${OVER()}</p>`;return}think($("a2out"),T("Reading the intake, the website and the social accounts…","جارٍ قراءة الطلب والموقع وحسابات التواصل…"),1300,()=>{use(1);prof=gen2();showProf()})};

 const drawQ=()=>{$("a3out").innerHTML=`<h3 style="margin:14px 0 6px">${T("Suggested questions","الأسئلة المقترحة")} ${draftBadge()}</h3><p class="ai-sub">${T("Reorder, edit, add or remove. Nothing reaches the meeting room until you confirm.","أعد الترتيب أو عدّل أو أضف أو احذف. لا شيء يصل إلى غرفة الاجتماع قبل التأكيد.")}</p>
  <div id="a3l">${list.map((x,i)=>`<div class="ai-ck" data-i="${i}"><span class="ai-mk">${i+1}</span><div style="flex:1"><input value="${esc(x.q)}" aria-label="${T("Question","السؤال")} ${i+1}"><small>${x.f?esc(x.f)+" · ":""}${esc(x.why||"")}</small></div><button class="btn ghost sm" data-a="up" type="button" aria-label="Up">↑</button><button class="btn ghost sm" data-a="dn" type="button" aria-label="Down">↓</button><button class="btn ghost sm" data-a="rm" type="button" aria-label="Remove">✕</button></div>`).join("")}</div>
  <div class="ai-row"><input id="a3n" placeholder="${T("Add your own question","أضف سؤالك")}" style="flex:1;width:auto"><button class="btn ghost" id="a3add" type="button">${T("Add","إضافة")}</button></div>
  <div class="ai-row"><button class="btn primary" id="a3ok" type="button">${T("Confirm and send to the meeting room","أكّد وأرسل إلى غرفة الاجتماع")}</button><span id="a3m" role="status"></span></div>${DEMO()}`;
  const L=$("a3l");L.oninput=e=>{const r=e.target.closest(".ai-ck");if(r)list[r.dataset.i].q=e.target.value};
  L.onclick=e=>{const b=e.target.closest("button"),r=e.target.closest(".ai-ck");if(!b)return;const i=+r.dataset.i,a=b.dataset.a;if(a=="rm")list.splice(i,1);else{const j=a=="up"?i-1:i+1;if(j<0||j>=list.length)return;[list[i],list[j]]=[list[j],list[i]]}drawQ()};
  $("a3add").onclick=()=>{const v=$("a3n").value.trim();if(v){list.push({q:v,f:"",why:T("Added by you","أضفته أنت")});drawQ()}};
  $("a3ok").onclick=()=>{const c=$("cl").value,all=rd("cx-meet",{}),M=all[c]??={sector:$("sector").value,date:"",who:"Youssef",att:"",info:"",notes:"",qs:[]},old=M.qs||[],nq=[];
   list.filter(x=>x.q.trim()).forEach(x=>{const o=old.find(y=>y.q==x.q);nq.push(o||{q:x.q,f:x.f&&FIELDS.includes(x.f)?x.f:"",a:""})});old.forEach(o=>{if(!nq.some(y=>y.q==o.q)&&o.a)nq.push(o)});
   M.qs=nq;all.last=c;wr("cx-meet",all);setSt(c,{qConfirmed:{by:who(),at:todayS()}});$("a3m").textContent=T("Confirmed. Questions sent to the meeting room…","تم التأكيد. أُرسلت الأسئلة إلى غرفة الاجتماع…");setTimeout(()=>{location.href="meeting.html"},800)}};
 $("a3").onclick=()=>{if(over()){$("a3out").innerHTML=`<p class="ai-warn">${OVER()}</p>`;return}const s=$("sector").value,S=sec(s),au=$("a2audit").checked;
  think($("a3out"),T("Adapting the questions to the industry…","جارٍ تكييف الأسئلة مع القطاع…"),1100,()=>{use(1);
   list=[...BASE.map(([q,f])=>({q,f,why:T("Standard question every brief needs","سؤال أساسي في كل ملخص")})),...S.qs.map(([q,f,why])=>({q,f,why:s+" · "+why})),{q:"Who set up your Meta pixel, and can we get read-only access to check it?",f:"Access",why:"From the brand analysis: purchases may not be tracked."}];
   if(au)list.splice(3,0,{q:"Our audit shows purchases are not counted in Meta Ads. Since when, and was anything changed?",f:"",why:"From the audit findings."});drawQ()})};

 const q=new URLSearchParams(location.search),step=q.get("step")=="questions"?2:1;go(step);
 if(q.get("run")){history.replaceState(null,"","ai-prep.html?step="+(step==2?"questions":"brand"));$(step==2?"a3":"a2").click()}
}

/* ================= AI-4 Live meeting assistant (Meeting room, page 4) ================= */
if(key=="meeting"&&$("end")){
 const SC=[
  ["AM","00:05","Welcome Lina, thanks for joining. Let's start with the main goal of this campaign.",null,"Objective"],
  ["CL","00:14","نحب نزود الـ awareness والـ engagement، وكمان نبيع أكتر قبل رمضان.","We want more awareness and engagement, and also to sell more before Ramadan.",{f:"Objective",ok:0,note:"Three objectives, not one main goal. Ask which result matters most."}],
  ["AM","00:33","If you could only pick one result, which one would it be?",null,null],
  ["CL","00:40","المبيعات أونلاين. هدفنا نوصل لـ ٣٠٠ طلب في الشهر.","Online sales. Our target is 300 orders per month.",{f:"Objective",ok:1,sum:"Main goal: 300 online orders per month before Ramadan.",ans:"Online sales: 300 orders per month before Ramadan"}],
  ["AM","00:58","Who is your target audience?",null,"Audience"],
  ["CL","01:03","بنات من ١٨ لـ ٣٠ في القاهرة والإسكندرية.","Girls and women, 18 to 30, in Cairo and Alexandria.",{f:"Audience",ok:1,sum:"Women 18-30, Cairo and Alexandria.",ans:"Women 18-30 in Cairo and Alexandria"}],
  ["AM","01:20","What is the total budget?",null,"Budget"],
  ["CL","01:26","Around 20k EGP for ads, مش أكتر.","Around 20k EGP for ads, no more.",{f:"Budget",ok:1,sum:"20,000 EGP for ads.",ans:"20,000 EGP for ads",conflict:1}],
  ["AM","01:44","When must it launch?",null,"Deadline"],
  ["CL","01:50","لازم نبدأ أول أسبوع في فبراير، قبل رمضان بأسبوع.","We must start in the first week of February, one week before Ramadan.",{f:"Deadline",ok:1,sum:"Launch first week of February, one week before Ramadan.",ans:"Launch in the first week of February, one week before Ramadan"}]];
 const FU={"Media split":"How much of the budget is for ads and how much for agency fees?","Deliverables":"What do you expect us to deliver?","Access":"Which accounts (Shopify, Meta, Google Analytics) can you give us access to?"};
 const panel=mk("ai4",T("AI live assistant (agency only)","مساعد الاجتماع المباشر (للوكالة فقط)"),T("Transcribes Arabic, English and mixed speech, translates, and checks each answer. The client does not see this panel. It starts only after everyone agreed to be recorded.","ينسخ الكلام بالعربية والإنجليزية والمختلط ويترجم ويفحص كل إجابة. لا يراه العميل. يبدأ فقط بعد موافقة الجميع على التسجيل."),
 `<div class="ai-row"><button class="btn dark" id="a4go" type="button">${T("▶ Run the demo meeting","▶ شغّل اجتماعًا تجريبيًا")}</button><label style="margin:0"><input type="checkbox" id="a4tr" checked> ${T("Show English translation","أظهر الترجمة الإنجليزية")}</label><small id="a4w" role="alert" style="color:#a6381f"></small></div>
 <div class="ai-live"><div><div class="ai-now" id="a4now"><small>${T("CURRENT QUESTION","السؤال الحالي")}</small><span>${T("Press “Run the demo meeting”.","اضغط «شغّل اجتماعًا تجريبيًا».")}</span></div><div class="ai-tr" id="a4tr2" aria-live="polite"></div></div><div><h3 style="margin:0 0 6px;font-size:14px">${T("Answer check","فحص الإجابات")}</h3><div id="a4ck"></div></div></div><div id="a4end"></div>`);
 $("pane-ai").append(panel);
 const state={};let timer=null;
 const drawCk=()=>{$("a4ck").innerHTML=FIELDS.map(f=>{const s=state[f]||{};return`<div class="ai-ck"><span class="ai-mk ${s.ok==1?"ok":s.ok===0?"bad":""}">${s.ok==1?"✓":s.ok===0?"✗":"○"}</span><div><b>${esc(f)}</b><small>${esc(s.ok==1?s.sum:s.ok===0?s.note:T("Not asked yet","لم يُسأل بعد"))}</small>${s.warn?`<small style="color:#a6381f">⚠ ${esc(s.warn)}</small>`:""}</div></div>`}).join("")};
 drawCk();
 const line=(l)=>{const[sp,t,tx,tr]=l,show=$("a4tr").checked&&tr;$("a4tr2").insertAdjacentHTML("beforeend",`<div class="ai-line"><small>${t}</small> <span class="sp">${sp=="AM"?T("Account manager","مدير الحساب"):T("Client","العميل")}:</span> <span dir="auto">${esc(tx)}</span>${show?`<span class="tx">→ ${esc(tr)}</span>`:""}</div>`);$("a4tr2").scrollTop=1e5};
 $("a4go").onclick=()=>{if(!$("ok").checked){$("a4w").textContent=T("Tick “Everyone agrees to be recorded” above first.","علّم «الجميع يوافق على التسجيل» أعلاه أولًا.");return}if(over()){$("a4w").textContent=OVER();return}
  $("a4w").textContent="";clearInterval(timer);for(const k in state)delete state[k];$("a4tr2").innerHTML="";$("a4end").innerHTML="";drawCk();$("a4go").disabled=true;let i=0;
  const I=intakeFor($("cl").value);
  timer=setInterval(()=>{if(i>=SC.length){clearInterval(timer);$("a4go").disabled=false;$("a4go").textContent=T("↻ Run again","↻ أعد التشغيل");finish();return}
   const s=SC[i++];line([s[0],s[1],s[2],s[3]]);const x=s[4];
   if(typeof x=="string")$("a4now").innerHTML=`<small>${T("CURRENT QUESTION","السؤال الحالي")}</small>${esc(BASE.find(b=>b[1]==x)[0])}`;
   else if(x){state[x.f]={...x};if(x.conflict){const fb=I.budget||SEED.formBudget;state[x.f].warn=T(`The intake form says ${fb}. Conflict flagged for the brief.`,`نموذج الطلب يذكر ${fb}. تم تمييز التعارض للملخص.`)}
    $("a4now").innerHTML=x.ok?`<small>${T("ANSWER CHECKED ✓","تم فحص الإجابة ✓")}</small>${esc(x.sum)}`:`<small style="color:#ffb4a5">${T("FOLLOW-UP NEEDED ✗","مطلوب سؤال متابعة ✗")}</small>${esc(x.note)}`}
   drawCk()},1500)};
 function finish(){const open=FIELDS.filter(f=>!state[f]),ok=FIELDS.filter(f=>state[f]?.ok==1).length,cf=Object.values(state).some(s=>s.conflict);
  $("a4now").innerHTML=`<small>${T("NEXT QUESTIONS TO ASK","الأسئلة التالية")}</small>${open.map(f=>esc(FU[f]||f)).join("<br>")}`;
  $("a4end").innerHTML=`<div class="ai-row"><b>${ok} ${T("of","من")} ${FIELDS.length} ${T("answers confirmed","إجابات مؤكدة")} · ${cf?"1 "+T("conflict flagged","تعارض مُعلَّم"):""}</b><button class="btn primary" id="a4save" type="button">${T("Save these answers to the meeting","احفظ هذه الإجابات في الاجتماع")}</button><span id="a4m" role="status"></span></div>${DEMO()}`;
  $("a4save").onclick=()=>{const c=$("cl").value,all=rd("cx-meet",{}),M=all[c]??={sector:$("sector").value,date:"",who:"Youssef",att:"",info:"",notes:"",qs:[]};
   FIELDS.forEach(f=>{const s=state[f];if(s?.ok!=1)return;let q=M.qs.find(x=>x.f==f);if(!q){q={q:BASE.find(b=>b[1]==f)[0],f,a:""};M.qs.push(q)}q.a=s.ans;q.t=SC.find(l=>l[4]&&typeof l[4]=="object"&&l[4].f==f&&l[4].ok==1)?.[1]||"";q.star=true});
   M.who=M.who||"Youssef";all.last=c;wr("cx-meet",all);setSt(c,{live:{at:todayS(),by:who()}});use(1,4);$("a4m").textContent=T("Saved. Opening the refreshed meeting room…","تم الحفظ. جارٍ تحديث غرفة الاجتماع…");setTimeout(reload,700)}}
 // answer check on typed text
 const man=document.createElement("div");man.className="ai-row";man.innerHTML=`<select id="a4f" aria-label="${T("Question","السؤال")}" style="width:auto">${FIELDS.map(f=>`<option>${f}</option>`).join("")}</select><input id="a4t" placeholder="${T("Or paste what the client said, to check it","أو الصق ما قاله العميل لفحصه")}" style="flex:1;width:auto"><button class="btn ghost" id="a4c" type="button">${T("Check answer","افحص الإجابة")}</button><span id="a4r" role="status"></span>`;
 $("a4end").before(man);
 const judge=(f,s)=>{s=s.trim();const n=money(s),cut=x=>x.length>70?x.slice(0,67)+"…":x;
  if(s.length<4)return{ok:0,note:"No answer yet."};
  if(f=="Objective"){const k=(s.match(/awareness|engagement|reach|traffic|sales|leads|followers|brand|وعي|تفاعل|مبيعات/gi)||[]).length;return k>=2?{ok:0,note:"Several objectives, not one main goal. Ask which one matters most."}:{ok:1,sum:"Main goal: "+cut(s)}}
  if(f=="Budget"||f=="Media split")return n?{ok:1,sum:"Amount noted: "+fmtM(n)}:{ok:0,note:"No amount given. Ask for a number or a range."};
  if(f=="Deadline")return /jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec|week|month|\d|يناير|فبراير|مارس|رمضان|أسبوع|شهر/i.test(s)?{ok:1,sum:"Date noted: "+cut(s)}:{ok:0,note:"No date or period. Ask when it must start."};
  if(f=="Audience"){const k=[/\d{2}/.test(norm(s)),/women|men|girls|boys|female|male|بنات|نساء|رجال|شباب/i.test(s),/cairo|alex|giza|egypt|القاهرة|الإسكندرية|مصر/i.test(s)].filter(Boolean).length;return k>=2?{ok:1,sum:"Audience: "+cut(s)}:{ok:0,note:"Too broad. Ask for age, gender and city."}}
  return s.length>=12?{ok:1,sum:cut(s)}:{ok:0,note:"Too short to use. Ask for details."}};
 $("a4c").onclick=()=>{const f=$("a4f").value,r=judge(f,$("a4t").value);$("a4r").innerHTML=r.ok?`<b style="color:#2a835f">✓ ${esc(r.sum)}</b> <button class="btn ghost sm" id="a4ap" type="button">${T("Add to the meeting","أضف إلى الاجتماع")}</button>`:`<b style="color:#c5412b">✗ ${esc(r.note)}</b>`;use(0,0.5);
  if(r.ok)$("a4ap").onclick=()=>{const c=$("cl").value,all=rd("cx-meet",{}),M=all[c]??={sector:$("sector").value,date:"",who:"Youssef",att:"",info:"",notes:"",qs:[]};let q=M.qs.find(x=>x.f==f);if(!q){q={q:BASE.find(b=>b[1]==f)[0],f,a:""};M.qs.push(q)}q.a=$("a4t").value.trim();q.t=$("time").textContent;all.last=c;wr("cx-meet",all);reload()}};
}

/* ================= AI-5 Brief and minutes generator (page 5) ================= */
if(key=="brief"&&$("doc")){
 const panel=mk("ai5",T("AI brief and minutes","الملخص والمحضر بالذكاء الاصطناعي"),T("Every value shows where it came from. Conflicts and open questions are listed. Nothing is final until the account manager approves.","كل قيمة تُظهر مصدرها. تُعرض التعارضات والأسئلة المفتوحة. لا شيء نهائي قبل موافقة مدير الحساب."),`<div id="a5b"></div>`);
 $("status").before(panel);
 const draw=()=>{const c=$("cl").value,d=briefData(c),answered=d.qs.filter(q=>q.a).length,cfs=conflictsFor(c),box=$("a5b"),ok=st(c).brief;
  if(!answered&&!d.seeded){box.innerHTML=`<p>${T("No meeting answers yet for "+esc(c)+". Run the meeting first (the AI live assistant has a demo).","لا توجد إجابات اجتماع بعد. أجرِ الاجتماع أولًا (للمساعد المباشر عرض تجريبي).")}</p><a class="btn primary" href="meeting.html">${T("Go to the meeting room","اذهب إلى غرفة الاجتماع")}</a>`;return}
  if(!ok){box.innerHTML=`<button class="btn primary" id="a5g" type="button">${T("Generate the brief and minutes from the meeting","أنشئ الملخص والمحضر من الاجتماع")}</button>${d.seeded?`<p class="ai-sub">${T("No meeting data yet: the AI will use the demo brief.","لا توجد بيانات اجتماع: سيستخدم الذكاء الاصطناعي ملخصًا تجريبيًا.")}</p>`:""}`;
   $("a5g").onclick=()=>{if(over()){box.innerHTML=`<p class="ai-warn">${OVER()}</p>`;return}think(box,T("Reading the transcript and the intake…","جارٍ قراءة النص وبيانات الطلب…"),1400,()=>{use(1);setSt(c,{brief:{at:todayS()}});draw()})};return}
  const miss=FIELDS.filter(f=>!d.v[f]),openQs=[...miss.map(f=>BASE.find(b=>b[1]==f)[0]),...d.qs.filter(q=>!q.a&&!miss.includes(q.f)).map(q=>q.q)];
  box.innerHTML=`<p>${draftBadge()} ${esc(c)}</p>
  <table><thead><tr><th>${T("Field","الحقل")}</th><th>${T("Value","القيمة")}</th><th>${T("Source","المصدر")}</th></tr></thead><tbody>${FIELDS.map(f=>`<tr><td><b>${f}</b></td><td>${d.v[f]?esc(d.v[f]):`<i style="color:#a6381f">${T("Missing","ناقص")}</i>`}</td><td>${d.src[f]?`<span class="ai-chip">${esc(d.src[f])}</span>`:"-"}</td></tr>`).join("")}</tbody></table>
  ${cfs.map(x=>`<div class="ai-warn" data-f="${x.f}"><b>⚠ ${T("Conflict","تعارض")}: ${x.f}</b><br>${esc(x.a.l)}: <b>${esc(x.a.v)}</b> · ${esc(x.b.l)}: <b>${esc(x.b.v)}</b><div class="ai-row"><button class="btn primary sm" data-use="b" type="button">${T("Use","استخدم")} ${esc(x.b.v)} (${T("meeting","الاجتماع")})</button><button class="btn ghost sm" data-use="a" type="button">${T("Use","استخدم")} ${esc(x.a.v)} (${T("form","النموذج")})</button><button class="btn ghost sm" data-use="ask" type="button">${T("Ask the client","اسأل العميل")}</button></div></div>`).join("")||`<p>✓ ${T("No conflicts between the form and the meeting.","لا تعارض بين النموذج والاجتماع.")}</p>`}
  <div class="ai-card" style="margin:10px 0"><h3>${T("Open questions","أسئلة مفتوحة")} (${openQs.length})</h3><ul>${openQs.map(q=>`<li>${esc(q)}</li>`).join("")||`<li>${T("Nothing.","لا شيء.")}</li>`}</ul></div>
  <div class="ai-row"><button class="btn primary" id="a5ap" type="button">${T("Put this AI draft into the brief and the minutes","ضع مسودة الذكاء الاصطناعي في الملخص والمحضر")}</button><span id="a5m" role="status"></span></div><p class="ai-sub">${T("Only empty fields are filled. What you already edited is kept.","تُملأ الحقول الفارغة فقط. ما عدّلته يبقى كما هو.")}</p>${DEMO()}`;
  box.querySelectorAll("[data-use]").forEach(b=>b.onclick=()=>{const x=cfs[0],u=b.dataset.use;if(u=="ask"){$("a5m").textContent=T("Marked: ask the client to confirm the budget. Nothing was sent.","تم التعليم: اطلب من العميل تأكيد الميزانية. لم يُرسل شيء.");return}
   const all=rd("cx-brief",{}),B=all[c]??={};B.Budget=u=="a"?x.a.v:x.b.v;wr("cx-brief",all);reload()});
  $("a5ap").onclick=()=>{const all=rd("cx-brief",{}),B=all[c]??={},done=d.qs.filter(q=>q.a);
   FIELDS.forEach(f=>{if(d.v[f]&&B[f]==null)B[f]=d.v[f]});
   if(B.summary==null)B.summary=`Meeting with ${c}${d.M.date?" on "+d.M.date:""}. ${done.map(q=>(q.f||q.q)+": "+q.a).join(". ")}.`;
   if(B.decisions==null)B.decisions=FIELDS.filter(f=>d.v[f]&&["Objective","Budget","Deadline"].includes(f)).map(f=>"- "+f+": "+d.v[f]).join("\n");
   if(B.actions==null)B.actions="- Account manager: send the draft plan for confirmation.\n- Client: share the accounts and files listed under Access.\n- Agency: check tracking before any ad spend.";
   if(B.risks==null)B.risks=[...cfs.map(x=>`${x.f} differs: ${x.a.l} says ${x.a.v}, ${x.b.l} says ${x.b.v}. Confirm before quoting.`),...miss.map(f=>f+" is still missing.")].join("\n");
   wr("cx-brief",all);$("a5m").textContent=T("Done. Refreshing…","تم. جارٍ التحديث…");setTimeout(reload,500)}};
 draw();$("cl").addEventListener("change",draw);
}

/* ================= AI-6 Hand-off router (Deliverables / role briefs, page 6; posts into the work chat, page 7) ================= */
if(key=="content"&&$("tabs")){
 const C="Nile Thread",map={"Creative Director":"Creative","Media Buyer":"Media ads","Social Media":"Social media","Shopify Specialist":"Shopify"};
 const panel=mk("ai6",T("AI hand-off: one short brief per role","التسليم بالذكاء الاصطناعي: ملخص قصير لكل دور"),T("The AI writes a short brief for each role and the first tasks. The account manager confirms the recipients, then it is posted in the team chat.","يكتب الذكاء الاصطناعي ملخصًا قصيرًا لكل دور والمهام الأولى. يؤكد مدير الحساب المستلمين ثم يُنشر في محادثة الفريق."),`<div id="a6b"></div>`);
 $("tabs").before(panel);
 const S0=()=>rd("cx-board2",null)||defaultS();
 const roleBriefs=()=>{const d=briefData(C),v=d.v,A=v.Audience||"to confirm",O=v.Objective||"to confirm",Bd=v.Budget||"to confirm",DL=v.Deadline||"to confirm",DV=v.Deliverables||"to confirm";
  return{"Creative Director":{brief:`Goal: ${O}.\nAudience: ${A}.\nLook: warm, Egyptian, textile close-ups. Deliver: ${DV}.\nTiming: ${DL}.\nMissing: product photos (ask the client).`,tasks:["Draft the visual direction (3 moodboards)","List the shots for the 4 Reels"]},
   "Media Buyer":{brief:`Media budget: ${Bd}.\nAudience: ${A}.\nBefore any spend, fix the Meta purchase event.\nKPIs: purchases, cost per purchase.\nTiming: ${DL}.`,tasks:["Check pixel and purchase event","Propose the budget split by campaign"]},
   "Social Media":{brief:`Goal: ${O}.\nPillars: new collection, behind the fabric, styling, Ramadan offers.\nFormats: Reels and stories.\nTiming: ${DL}.`,tasks:["Draft the first 4 weeks of the calendar"]},
   "Shopify Specialist":{brief:`Prepare a Ramadan collection page.\nCheck guest checkout and size guide.\nGet read-only access to the store and tracking.\nTiming: ${DL}.`,tasks:["Check Shopify access","List the changes for the Ramadan collection page"]}}};
 const draw=()=>{const box=$("a6b"),h=st(C).handoff,B=rd("cx-brief",{})[C]||{},d=briefData(C);
  const status=B.approved?`<span class="ai-draft ai-ok">${T("Brief approved on ","الملخص معتمد في ")}${esc(B.approved)}</span>`:`<span class="ai-draft">${T("Brief not approved yet: this is a draft hand-off","الملخص غير معتمد بعد: هذا تسليم تجريبي")}</span>`;
  if(h){box.innerHTML=`<p>✓ ${T("Sent to the team chat by ","أُرسل إلى محادثة الفريق بواسطة ")}<b>${esc(h.by)}</b> · ${esc(h.at)} · ${h.roles.map(r=>`<span class="ai-chip">${esc(r)}</span>`).join(" ")}</p><div class="ai-row"><a class="btn primary" href="tasks.html">${T("Open the team chat and tasks","افتح محادثة الفريق والمهام")}</a><button class="btn ghost" id="a6again" type="button">${T("Draft again","اكتب من جديد")}</button></div>${DEMO()}`;$("a6again").onclick=()=>{setSt(C,{handoff:null});draw()};return}
  box.innerHTML=`<p>${status}${d.seeded?` <small class="mute">${T("(no meeting yet: using the demo brief)","(لا اجتماع بعد: يستخدم ملخصًا تجريبيًا)")}</small>`:""}</p><button class="btn primary" id="a6g" type="button">${T("Draft the role briefs","اكتب ملخصات الأدوار")}</button>`;
  $("a6g").onclick=()=>{if(over()){box.innerHTML=`<p class="ai-warn">${OVER()}</p>`;return}think(box,T("Writing one short brief per role…","جارٍ كتابة ملخص قصير لكل دور…"),1300,()=>{use(1);const R=roleBriefs(),S=S0();
   box.innerHTML=`<p>${status} ${draftBadge()}</p><div class="ai-g">${Object.keys(R).map(r=>{const names=(S.teams[map[r]]||"").split(",").map(s=>s.trim()).filter(Boolean);return`<div class="ai-card" data-r="${esc(r)}"><h3>${esc(r)}</h3><div class="ai-row" style="margin:0 0 6px">${names.map(n=>`<label style="margin:0"><input type="checkbox" checked data-n="${esc(n)}"> ${esc(n)}</label>`).join("")||`<small>${T("No member in this team","لا أعضاء في هذا الفريق")}</small>`}</div><textarea rows="6" aria-label="${esc(r)}">${esc(R[r].brief)}</textarea><small>${T("First tasks","المهام الأولى")}:</small><ul>${R[r].tasks.map(t=>`<li>${esc(t)}</li>`).join("")}</ul></div>`}).join("")}</div>
   <div class="ai-row"><button class="btn primary" id="a6ok" type="button">${T("Confirm recipients and post in the team chat","أكّد المستلمين وانشر في محادثة الفريق")}</button><span id="a6m" role="status"></span></div><p class="ai-sub">${T("The AI never sends anything by itself: this button is the confirmation.","لا يرسل الذكاء الاصطناعي شيئًا بنفسه: هذا الزر هو التأكيد.")}</p>${DEMO()}`;
   $("a6ok").onclick=()=>{const S=S0(),D=rd("cx-deliv",null)||{"Creative Director":[["Art direction","Warm, Egyptian, textile close-ups."],["Assets","Brand guide received. Product photos missing."]],"Media Buyer":[["Audiences","Women 18-30, Cairo and Alexandria."],["Tracking","Fix the Meta purchase event."],["Net budget","20,000 EGP"]],"Social Media":[["Pillars","New collection, behind the fabric, styling."],["Formats","Reels and stories."]],"Shopify Specialist":[["Architecture and specs","Collection page for Ramadan."]]};
    const sent=[];(S.chat[C]??=[]);
    box.querySelectorAll(".ai-card").forEach(cd=>{const r=cd.dataset.r,team=map[r],txt=cd.querySelector("textarea").value,picked=[...cd.querySelectorAll("input:checked")].map(x=>x.dataset.n);if(!picked.length)return;sent.push(r);
     D[r]=(D[r]||[]).filter(x=>x[0]!="AI role brief");D[r].unshift(["AI role brief",txt]);
     S.chat[C].push(`🤖 AI hand-off · ${r} (${picked.join(", ")}) · confirmed by ${who()} on ${todayS()}\n${txt}`);
     R_tasks(r).forEach((t,k)=>{if(!S.tasks.some(x=>x.c==C&&x.t==t))S.tasks.push({g:team,c:C,t,w:picked[0],d:isoPlus(5+k*2),b:txt.split("\n")[0],s:0,ai:1})})});
    if(!sent.length){$("a6m").textContent=T("Pick at least one recipient.","اختر مستلمًا واحدًا على الأقل.");return}
    S.chat[C].push(`🤖 AI hand-off · minutes and brief posted for the team · confirmed by ${who()} on ${todayS()}`);
    wr("cx-board2",S);wr("cx-deliv",D);setSt(C,{handoff:{by:who(),at:todayS(),roles:sent}});reload()}})};
  function R_tasks(r){return roleBriefs()[r].tasks}};
 draw();
}

/* ================= AI-7 Basic plan and calendar (Plan 2) + AI-8 Full plan (Plan 4) (Marketing, page 6) ================= */
if(key=="marketing-detail"&&$("aiHost")){
 const panel=mk("ai78",T("AI marketing plan","خطة التسويق بالذكاء الاصطناعي"),T("Drafts for the social media manager (basic plan, Plan 2) and for the whole team (full plan, Plan 4). A person confirms every plan.","مسودات لمدير التواصل الاجتماعي (الخطة الأساسية) وللفريق كله (الخطة الكاملة). يؤكد شخص كل خطة."),
 `<div class="ai-tabs"><button class="btn primary sm" id="t7" type="button">AI-7 · ${T("Basic plan and calendar","الخطة الأساسية والتقويم")}</button><button class="btn ghost sm" id="t8" type="button">AI-8 · ${T("Full marketing plan","خطة التسويق الكاملة")} ${CX.plan<4?"🔒":""}</button></div><div id="a7"></div><div id="a8" hidden></div>`);
 $("aiHost").append(panel);
 $("t7").onclick=()=>{$("a7").hidden=false;$("a8").hidden=true;$("t7").className="btn primary sm";$("t8").className="btn ghost sm"};
 $("t8").onclick=()=>{$("a8").hidden=false;$("a7").hidden=true;$("t8").className="btn primary sm";$("t7").className="btn ghost sm"};
 const cl=()=>$("client").value;
 /* AI-7 */
 const plan7=c=>{const d=briefData(c),sc=sec(rd("cx-meet",{})[c]?.sector||"Fashion"),v=d.v,P=sc.pillars,m=money(v.Budget)||20000,ch=["Instagram","TikTok","Instagram","Email","Facebook","Instagram"],fm=["Reel","Reel","Carousel","Email","Post","Story"],own=["Mariam","Nour","Nour","Nour","Nour","Mariam"];
  const posts=[];for(let i=0;i<12;i++){const k=i%P.length,dt=new Date(2027,0,4+i*4);posts.push({t:P[k]+(i>=P.length?" #"+(Math.floor(i/P.length)+1):""),d:dt.toLocaleDateString("sv"),c:ch[i%ch.length],m:fm[i%fm.length],s:"Idea",o:own[i%own.length],n:"AI draft: confirm the caption and visuals.",ai:1})}
  return{secs:[["AI · Goal",v.Objective?v.Objective+".":"Grow online sales before Ramadan."],["AI · Content pillars",P.join("\n")],["AI · Phases","January: prepare content and fix tracking\nFirst week of February: launch\nRamadan: sell and retarget"],["AI · KPIs",sc.kpi],["AI · Budget split",`Media budget: ${fmtM(m)}\nMeta ads (prospecting): ${fmtM(m*.6)}\nRetargeting: ${fmtM(m*.3)}\nTesting new creatives: ${fmtM(m*.1)}`]],posts}};
 let p7=null;
 const d7=()=>{const c=cl(),ok=st(c).plan7,box=$("a7");
  if(!p7)box.innerHTML=`<div class="ai-row"><button class="btn primary" id="g7" type="button">${T("Draft the basic plan and calendar","اكتب الخطة الأساسية والتقويم")}</button>${ok?`<span class="ai-draft ai-ok">✓ ${T("Confirmed by ","أكدها ")}${esc(ok.by)} · ${esc(ok.at)}</span>`:""}</div>`;
  else box.innerHTML=`<p>${draftBadge()} ${T("Edit it in the plan below after confirming.","عدّلها في الخطة أدناه بعد التأكيد.")}</p><div class="ai-g">${p7.secs.map(s=>`<div class="ai-card"><h3>${esc(s[0].replace("AI · ",""))}</h3><div style="white-space:pre-line">${esc(s[1])}</div></div>`).join("")}</div><div class="scroll" style="margin-top:10px"><table><thead><tr><th>${T("Date","التاريخ")}</th><th>${T("Content","المحتوى")}</th><th>${T("Channel","القناة")}</th><th>${T("Format","الصيغة")}</th><th>${T("Owner","المسؤول")}</th></tr></thead><tbody>${p7.posts.map(p=>`<tr><td>${p.d}</td><td>${esc(p.t)}</td><td>${p.c}</td><td>${p.m}</td><td>${p.o}</td></tr>`).join("")}</tbody></table></div><div class="ai-row"><button class="btn primary" id="c7" type="button">${T("Confirm (social media manager) and add to the plan and calendar","أكّد (مدير التواصل) وأضف إلى الخطة والتقويم")}</button><span id="m7" role="status"></span></div>${DEMO()}`;
  if($("g7"))$("g7").onclick=()=>{if(over()){box.innerHTML=`<p class="ai-warn">${OVER()}</p>`;return}think(box,T("Drafting the plan and the calendar from the approved brief…","جارٍ كتابة الخطة والتقويم من الملخص المعتمد…"),1500,()=>{use(1);p7=plan7(c);d7()})};
  if($("c7"))$("c7").onclick=()=>{const all=rd("cx-mkt",{}),D=all[c]??=freshMkt(c);D.secs=D.secs.filter(s=>!String(s[0]).startsWith("AI · ")).concat(p7.secs);D.posts=D.posts.filter(p=>!p.ai).concat(p7.posts);wr("cx-mkt",all);setSt(c,{plan7:{by:who(),at:todayS()}});$("m7").textContent=T("Added. Refreshing…","تمت الإضافة. جارٍ التحديث…");setTimeout(reload,600)}};
 /* AI-8 */
 const plan8=c=>{const d=briefData(c),v=d.v,m=money(v.Budget)||20000,live=(st(c).profile?.findings)||[];return[
  ["1 · Prepare","January","Website, tracking, content","Fix the purchase event, add a size guide, shoot the collection.",live.length?"Purchases counted in Meta Ads before launch (audit finding fixed)":"Tracking verified before launch"],
  ["2 · Launch","First week of February","Instagram, TikTok, Meta ads","“The new collection is here: made in Egypt, ready for Ramadan.”","Cost per purchase under target, 100 orders in week 1"],
  ["3 · Sell","Ramadan","Instagram, Email, Meta ads","“Gifts and outfits for every iftar.”",`${v.Objective?"300 orders per month":"Monthly orders target"} within ${fmtM(m)} media budget`],
  ["4 · Retarget","Last 10 days and Eid","Meta retargeting, Email","“Last chance before Eid.”","Repeat purchase rate, return rate under 12%"]]};
 let p8=null;
 const d8=()=>{const c=cl(),box=$("a8");
  if(CX.plan<4){const canUp=!!CX.accounts[CX.ownerEmail];box.innerHTML=`<div class="ai-lock"><div style="font-size:38px">🔒</div><h3>${T("AI-8 Full marketing plan is included in Plan 4","خطة التسويق الكاملة ضمن الخطة 4")}</h3><p>${T("A full plan by phase, channel, key message and success metric, with remote approval by the client.","خطة كاملة حسب المرحلة والقناة والرسالة ومقياس النجاح مع موافقة العميل عن بعد.")}</p>${canUp?`<button class="btn primary" id="up8" type="button">${T("Switch to Plan 4 (demo)","انتقل إلى الخطة 4 (تجريبي)")}</button>`:`<a class="btn primary" href="index.html#plans">${T("See the plans","شاهد الخطط")}</a>`}</div>`;
   if($("up8"))$("up8").onclick=()=>{CX.accounts[CX.ownerEmail].plan=4;wr("cx-accounts",CX.accounts);reload()};return}
  const f=st(c).full,ap=rd("cx-approvals",{})[c];
  if(!p8)box.innerHTML=`<div class="ai-row"><button class="btn primary" id="g8" type="button">${T("Draft the full marketing plan","اكتب خطة التسويق الكاملة")}</button>${f?`<span class="ai-draft ai-ok">✓ ${T("Sent to the client by ","أُرسلت للعميل بواسطة ")}${esc(f.by)} · ${esc(f.at)}</span>`:""}${ap?.ok?`<span class="ai-draft ai-ok">✓ ${T("Client approved on ","وافق العميل في ")}${esc(ap.at)}</span>`:f?`<span class="ai-draft">${T("Waiting for the client","بانتظار العميل")}</span>`:""}</div>`;
  else box.innerHTML=`<p>${draftBadge()} ${T("Click a cell to adjust it. The employee confirms; the client then approves in the portal.","انقر على خلية لتعديلها. يؤكد الموظف ثم يوافق العميل في البوابة.")}</p><div class="scroll"><table id="t8t"><thead><tr><th>${T("Phase","المرحلة")}</th><th>${T("When","متى")}</th><th>${T("Channel","القناة")}</th><th>${T("Key message","الرسالة")}</th><th>${T("Success metric","مقياس النجاح")}</th></tr></thead><tbody>${p8.map(r=>`<tr>${r.map(x=>`<td contenteditable="true">${esc(x)}</td>`).join("")}</tr>`).join("")}</tbody></table></div><div class="ai-row"><button class="btn primary" id="c8" type="button">${T("Confirm and publish to the client portal","أكّد وانشر في بوابة العميل")}</button><span id="m8" role="status"></span></div>${DEMO()}`;
  if($("g8"))$("g8").onclick=()=>{if(over()){box.innerHTML=`<p class="ai-warn">${OVER()}</p>`;return}think(box,T("Drafting the full plan from the brief, the minutes and the audit findings…","جارٍ كتابة الخطة الكاملة من الملخص والمحضر ونتائج التدقيق…"),1800,()=>{use(2);p8=plan8(c);d8()})};
  if($("c8"))$("c8").onclick=()=>{const rows=[...document.querySelectorAll("#t8t tbody tr")].map(r=>[...r.cells].map(x=>x.textContent.trim())),all=rd("cx-mkt",{}),D=all[c]??=freshMkt(c);
   D.secs=D.secs.filter(s=>!String(s[0]).startsWith("Full plan · ")).concat(rows.map(r=>["Full plan · "+r[0],`When: ${r[1]}\nChannel: ${r[2]}\nKey message: ${r[3]}\nSuccess metric: ${r[4]}`]));wr("cx-mkt",all);
   const ap=rd("cx-approvals",{});delete ap[c];wr("cx-approvals",ap);setSt(c,{full:{by:who(),at:todayS()}});$("m8").textContent=T("Published to the client portal. Refreshing…","نُشرت في بوابة العميل. جارٍ التحديث…");setTimeout(reload,700)}};
 d7();d8();$("client").addEventListener("change",()=>{p7=null;p8=null;d7();d8()});
}

/* ================= Agency settings: AI usage against the plan limit (page 8) ================= */
if(key=="teams"&&$("acc")){
 const FE=[["AI-1","Guiding questions",1,"Account manager"],["AI-2","Brand analysis",1,"Account manager"],["AI-3","Suggested meeting questions",1,"Account manager"],["AI-4","Live meeting assistant",1,"Account manager"],["AI-5","Brief and minutes",1,"Account manager approves"],["AI-6","Hand-off router",1,"Account manager"],["AI-7","Basic plan and calendar",2,"Social media manager"],["AI-8","Full marketing plan",4,"Employee, then the client"]];
 const panel=mk("ai8s",T("AI usage and AI features in your plan","استخدام الذكاء الاصطناعي وميزاته في خطتك"),T("The admin sees usage against the plan limit. The platform admin sees only these numbers, never your briefs or transcripts. Limits shown are demo values: the real ones are not decided yet.","يرى المسؤول الاستخدام مقابل حد الخطة. مسؤول المنصة يرى هذه الأرقام فقط وليس ملخصاتك أو نصوصك. الحدود المعروضة تجريبية."),`<div id="a8u"></div>`);
 document.querySelector("main").append(panel);
 const draw=()=>{const u=usage(),l=LIM[CX.plan]||LIM[1],pc=(a,b)=>Math.min(100,a/b*100);
  $("a8u").innerHTML=`<div class="ai-g"><div><b>${T("Meeting minutes transcribed","دقائق الاجتماعات المنسوخة")}: ${Math.round(u.min)} / ${l[0]}</b><div class="ai-meter"><i style="width:${pc(u.min,l[0])}%"></i></div></div><div><b>${T("AI drafts generated","المسودات المولّدة")}: ${u.drafts} / ${l[1]}</b><div class="ai-meter"><i style="width:${pc(u.drafts,l[1])}%"></i></div></div></div>
  <table><thead><tr><th>ID</th><th>${T("Feature","الميزة")}</th><th>${T("Plan","الخطة")}</th><th>${T("Confirmed by","يؤكدها")}</th><th></th></tr></thead><tbody>${FE.map(f=>`<tr><td>${f[0]}</td><td>${f[1]}</td><td>${f[2]}</td><td>${f[3]}</td><td>${f[2]<=CX.plan?`<span class="ai-draft ai-ok">✓ ${T("Included","مضمّنة")}</span>`:"🔒 "+T("Not in your plan","ليست في خطتك")}</td></tr>`).join("")}</tbody></table>
  <div class="ai-row"><button class="btn ghost sm" id="a8r" type="button">${T("Reset demo usage","صفّر الاستخدام التجريبي")}</button></div>`;
  $("a8r").onclick=()=>{wr("cx-ai-use",{min:0,drafts:0});draw();document.querySelectorAll(".ai-use").forEach(e=>e.textContent=useText())}};
 draw();
}

/* ================= Proposal and quote draft (optional, page 12) ================= */
if(key=="proposals"&&$("scope")){
 const box=mk("ai12",T("AI draft proposal and quote (optional)","مسودة عرض وسعر بالذكاء الاصطناعي (اختياري)"),T("Builds the scope and the lines from the approved brief and your price list. You check the prices before sending.","يبني النطاق والبنود من الملخص المعتمد وقائمة أسعارك. راجع الأسعار قبل الإرسال."),`<button class="btn primary" id="a12" type="button">${T("Draft from the brief","اكتب من الملخص")}</button> <span id="a12m" role="status"></span>`);
 document.querySelector(".pq .no-print").prepend(box);
 $("a12").onclick=()=>{if(over()){$("a12m").textContent=OVER();return}const c=$("client").value,d=briefData(c),v=d.v;
  think($("a12m"),T("Drafting…","جارٍ الكتابة…"),1100,()=>{use(1);
   $("scope").value=`${v.Objective||"Marketing project"}. ${v.Audience?"Audience: "+v.Audience+". ":""}${v.Deliverables?"Scope: "+v.Deliverables+". ":""}${v.Deadline?v.Deadline+".":""}`.trim();
   const m=money(v.Budget);if(m)$("media").value=m;
   if(![...document.querySelectorAll("#lines input[data-k='0']")].some(i=>/calendar/i.test(i.value))){const k=[...$("cat").options].findIndex(o=>/calendar/i.test(o.text));if(k>0){$("cat").value=k-1;$("cat").dispatchEvent(new Event("change"))}}
   document.querySelector(".pq").dispatchEvent(new Event("input",{bubbles:true}));
   $("a12m").innerHTML=`${draftBadge()} ${T("Scope and lines filled. Check the prices.","تم ملء النطاق والبنود. راجع الأسعار.")}`})}
}
})();
