/* Shared booking helpers (front end only). Bookings live in localStorage until the backend is connected. */
window.CXB=(()=>{
 const pad=n=>String(n).padStart(2,"0");
 /* Slots are in Cairo time, so every viewer sees the same real moment. */
 const cairoMs=(d,t)=>{const[y,m,da]=d.split("-").map(Number),[h,mi]=t.split(":").map(Number),g=Date.UTC(y,m-1,da,h,mi);
  const off=ms=>{const p=new Intl.DateTimeFormat("en-US",{timeZone:"Africa/Cairo",hourCycle:"h23",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"}).formatToParts(new Date(ms)).reduce((o,x)=>(o[x.type]=x.value,o),{});return Date.UTC(p.year,p.month-1,p.day,p.hour,p.minute)-Math.floor(ms/6e4)*6e4};
  let u=g-off(g);u=g-off(u);return u};
 const startMs=b=>b.date&&b.start?cairoMs(b.date,b.start):0,endMs=b=>b.date&&b.end?cairoMs(b.date,b.end):0;
 const keyFor=(ag,acc)=>k=>(ag==="demo@creatix.com"||(acc&&acc[ag]&&acc[ag].isDemo))?k:`${k}:${ag||"guest"}`;
 const joinUrl=(id,ag)=>new URL("join.html",location.href).href+"?b="+encodeURIComponent(id)+"&a="+encodeURIComponent(ag||"");
 const slug=s=>String(s).normalize("NFKD").replace(/[^a-zA-Z0-9]+/g,"").slice(0,20)||"meeting";
 const room=brand=>"CreatiX-"+slug(brand)+"-"+Math.random().toString(36).slice(2,8);
 const demoBooking=()=>{const d=new Date(Date.now()+864e5).toLocaleDateString("sv");return{id:"demo",status:"confirmed",kind:"new",client:"Nile Thread",contact:"Lina Mansour",email:"hana@nilethread.example",topic:"Discovery call",date:d,start:"11:00",end:"11:45",slot:"11:00 – 11:45",room:"CreatiX-NileThread-demo"}};
 const esc=s=>String(s??"").replace(/[\\;,]/g,"\\$&").replace(/\r?\n/g," ");
 const ics=(b,agencyName,ag)=>{const f=ms=>new Date(ms).toISOString().replace(/[-:]/g,"").replace(/\.\d{3}/,""),url=joinUrl(b.id,ag);
  return["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//CreatiX//Booking//EN","BEGIN:VEVENT","UID:"+b.id+"@creatix","DTSTAMP:"+f(Date.now()),"DTSTART:"+f(startMs(b)),"DTEND:"+f(endMs(b)),
   "SUMMARY:"+esc("Meeting with "+(agencyName||"your agency")+" · "+b.client),"DESCRIPTION:"+esc("Join the meeting: "+url),"URL:"+url,
   "BEGIN:VALARM","TRIGGER:-P1D","ACTION:DISPLAY","DESCRIPTION:Meeting tomorrow","END:VALARM","BEGIN:VALARM","TRIGGER:-PT1H","ACTION:DISPLAY","DESCRIPTION:Meeting in 1 hour","END:VALARM","END:VEVENT","END:VCALENDAR"].join("\r\n")};
 const download=(name,text)=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([text],{type:"text/calendar"}));a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)};
 return{pad,cairoMs,startMs,endMs,keyFor,joinUrl,slug,room,demoBooking,ics,download}})();
