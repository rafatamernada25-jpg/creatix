/* Meeting reminders: 24 hours and 1 hour before, in the page and as a browser notification.
   Front end only: it runs while a Creatix page is open. Emails and background push come with the backend. */
(()=>{if(!window.CXB)return;
 const rd=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},wr=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
 const acc=rd("cx-accounts",{}),em=String(rd("cx-session","")||"").toLowerCase(),me=acc[em];if(!me)return;
 const client=me.role=="Client",ag=client?(me.owner||""):(me.owner||em),owner=acc[ag]||{};if((owner.plan||1)<3)return;
 const K=CXB.keyFor(ag,acc),ar=localStorage.getItem("cx-lang")=="ar",T=(e,a)=>ar?a:e;
 const WIN=[[1440,"24h"],[60,"1h"]];
 const mine=b=>client?((b.email||"").toLowerCase()==em||(me.brand&&b.client==me.brand)):(!me.owner||b.host==em||b.hostName==me.name||(!b.host&&me.role=="Account Manager"));
 const toast=(msg,href)=>{let box=document.getElementById("cx-toasts");if(!box){box=document.createElement("div");box.id="cx-toasts";box.style.cssText="position:fixed;inset-inline-end:16px;bottom:16px;z-index:9999;display:grid;gap:10px;max-width:340px";document.body.appendChild(box)}
  const d=document.createElement("div");d.setAttribute("role","status");d.style.cssText="background:#0e2a26;color:#fff;border-radius:12px;padding:12px 14px;box-shadow:0 6px 24px rgba(0,0,0,.25);font:14px/1.4 inherit";
  d.innerHTML="<b style='color:#b7e4c7'>🔔 "+T("Meeting reminder","تذكير باجتماع")+"</b><br>"+msg+(href?"<br><a style='color:#b7e4c7;font-weight:700' href='"+href+"'>"+T("Open meeting","فتح الاجتماع")+"</a>":"")+"<button type='button' aria-label='Close' style='position:absolute;top:6px;inset-inline-end:8px;background:none;border:0;color:#fff;font-size:18px;cursor:pointer'>×</button>";
  d.style.position="relative";d.querySelector("button").onclick=()=>d.remove();box.appendChild(d)};
 const check=()=>{const bs=rd(K("cx-bookings"),[]),fired=rd("cx-notif-fired",{}),now=Date.now();let ch=false;
  bs.forEach(b=>{if(b.status=="request"||!b.date||!mine(b))return;const s=CXB.startMs(b);if(!s||now>=s)return;
   WIN.forEach(([m,tag])=>{const k=b.id+":"+tag+":"+em;if(fired[k]||now<s-m*6e4)return;fired[k]=now;ch=true;
    const when=m==1440?T("tomorrow","غدًا"):T("in 1 hour","خلال ساعة"),msg=T("Meeting with "+b.client+" "+when+" · "+b.slot,"اجتماع مع "+b.client+" "+when+" · "+b.slot),url=CXB.joinUrl(b.id,ag);
    toast(msg,url);try{if("Notification"in window&&Notification.permission=="granted")new Notification("CreatiX · "+T("Meeting reminder","تذكير باجتماع"),{body:msg})}catch(e){}})});
  if(ch)wr("cx-notif-fired",fired)};
 check();setInterval(check,30000)})();
