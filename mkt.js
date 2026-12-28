// Shared data for the Marketing overview and its detail page (same storage key and format as before).
window.MKT=(()=>{const K="cx-mkt",C="cx-mkt-client";
const chans={Instagram:"#c13584",TikTok:"#092328",Facebook:"#1877f2",Email:"#c77700",Website:"#2A835F"};
const fresh=c=>c=="Nile Thread"?{secs:[["Goal","Grow online sales before Ramadan."],["Content pillars","New collection\nBehind the fabric\nStyling ideas\nRamadan offers"],["Phases","January: prepare\nEarly February: launch\nRamadan: sell and retarget"],["KPIs","Purchases, cost per purchase, conversion rate"]],posts:[{t:"Collection teaser",d:"2027-01-10",c:"Instagram",m:"Reel",s:"In production",o:"Mariam",n:""},{t:"Behind the fabric",d:"2027-01-17",c:"TikTok",m:"Reel",s:"Idea",o:"Nour",n:""},{t:"Early access email",d:"2027-01-28",c:"Email",m:"Email",s:"Idea",o:"Nour",n:""}]}:{secs:[["Goal",""],["Content pillars",""]],posts:[]};
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
let all={};const read=()=>{try{all=JSON.parse(localStorage.getItem(K))||{}}catch(e){all={}}};read();
const save=()=>{try{localStorage.setItem(K,JSON.stringify(all))}catch(e){}};
const data=c=>(read(),all[c]??=fresh(c));
const client=()=>{try{return localStorage.getItem(C)||"Nile Thread"}catch(e){return"Nile Thread"}};
const setClient=c=>{try{localStorage.setItem(C,c)}catch(e){}};
return{chans,fresh,esc,save,data,client,setClient}})();
