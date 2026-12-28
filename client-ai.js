// CreatiX Client AI Demo (client-ai.js)
// Same human-in-the-loop draft pattern as ai.js:
// - Drafts only; client reviews and submits manually.
// - Never sends, publishes, or invoices automatically.
// - Scoped strictly to the client's workspace/brand.
(()=>{
const $=id=>document.getElementById(id);
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const isAr=()=>localStorage.getItem("cx-lang")==="ar";
const T=(en,ar)=>isAr()?ar:en;

const style=document.createElement("style");
style.textContent=`
.cx-ai-box{border:1px solid #b7e4c7;background:linear-gradient(180deg,#f5fbf7,#ffffff);border-radius:14px;padding:16px 18px;margin-top:16px}
.cx-ai-head{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px}
.cx-ai-tag{font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;background:#e3f5ea;color:#12544F;padding:3px 9px;border-radius:999px}
.cx-ai-note{font-size:12.5px;color:#52706f;margin:0 0 10px}
.cx-ai-out{width:100%;min-height:110px;border:1px solid #cfe0d6;border-radius:10px;padding:10px;font:inherit;background:#fff;color:#092328}
.cx-ai-actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}
.cx-ai-status{font-size:12.5px;color:#12544F;font-weight:600;align-self:center}
`;
document.head.appendChild(style);

function buildDraft(section,ctx){
  const brand=ctx.brand||"Your brand";
  const agency=ctx.agency||"your agency";
  const planName=ctx.planName||"Plan 1";
  switch(section){
    case "home":
      return T(
        `Draft summary for ${brand} (${planName} with ${agency}):\n- Focus: clear launch preparation without repeating intake answers.\n- Next step: review your current status and confirm open items with ${agency}.`,
        `مسودة ملخص لـ ${brand} (${planName} مع ${agency}):\n- التركيز: تجهيز الإطلاق دون تكرار الأسئلة.\n- الخطوة التالية: مراجعة الحالة وتأكيد النقاط المفتوحة مع ${agency}.`
      );
    case "intake":
      return T(
        `Guided brief draft for ${brand}:\n1. Main goal: Brand awareness through followers.\n2. Budget: 50,000 EGP (40% content, 45% paid ads, 15% influencers; up to 60,000 EGP subject to confirmation).\n3. Timeline: 8-week launch, teasers in week 3.\n4. Contacts: Brand lead & photographer.\n5. Open question: Target audience (to be confirmed).`,
        `مسودة موجّهة للملخص (${brand}):\n1. الهدف الرئيسي: الوعي بالعلامة عبر المتابعين.\n2. الميزانية: 50,000 ج.م (40% محتوى، 45% إعلانات، 15% مؤثرون؛ حتى 60,000 ج.م بعد التأكيد).\n3. الجدول: إطلاق خلال 8 أسابيع، تشويقات في الأسبوع 3.\n4. جهات الاتصال: مسؤول العلامة والمصور.\n5. سؤال مفتوح: الجمهور المستهدف.`
      );
    case "meet":
      return T(
        `Meeting checklist for ${brand}:\n- Confirm recording consent before starting.\n- Bring Instagram/TikTok links and visual references.\n- Questions to ask ${agency}: What is the exact week-3 teaser deliverable? Who owns final ad approval?`,
        `قائمة تحضير الاجتماع لـ ${brand}:\n- تأكيد الموافقة على التسجيل قبل البدء.\n- إحضار روابط إنستغرام وتيك توك والمراجع البصرية.\n- أسئلة لـ ${agency}: ما مخرجات الأسبوع 3؟ من يعتمد الإعلانات نهائياً؟`
      );
    case "contact":
      return T(
        `Draft message to ${agency} (polite & concise):\nHi ${agency} team, could you confirm the next milestone date for ${brand} and whether the target audience note is ready for review? Thanks!`,
        `مسودة رسالة إلى ${agency}:\nمرحباً فريق ${agency}، هل يمكن تأكيد موعد المرحلة القادمة لـ ${brand} وهل ملاحظة الجمهور المستهدف جاهزة للمراجعة؟`
      );
    default:
      return T(
        `Draft note for ${brand}: Please review and confirm before sending to ${agency}.`,
        `مسودة ملاحظة لـ ${brand}: يرجى المراجعة والتأكيد قبل الإرسال إلى ${agency}.`
      );
  }
}

window.CX_CLIENT_AI={
  render(containerId,section,ctx,onApply){
    const host=$(containerId);
    if(!host)return;
    const usageKey="cx-client-ai-demo-count";
    let count=0;
    try{count=Number(localStorage.getItem(usageKey)||0)}catch(e){}
    host.innerHTML=`
      <div class="cx-ai-box">
        <div class="cx-ai-head">
          <strong>${esc(T("AI Assistant (Draft Only)","مساعد الذكاء الاصطناعي (مسودة فقط)"))}</strong>
          <span class="cx-ai-tag">${esc(T("Human confirms","تأكيد بشري"))}</span>
        </div>
        <p class="cx-ai-note">${esc(T(
          "Drafts only — AI never sends, publishes, or invoices. Demo usage counter (agency quota applies in production): ",
          "مسودات فقط — الذكاء الاصطناعي لا يرسل أو ينشر أو يصدر فواتير. عداد تجريبي: "
        ))}<b id="cxAiCount">${count}</b>/25</p>
        <textarea class="cx-ai-out" id="cxAiDraft" aria-label="AI draft">${esc(buildDraft(section,ctx))}</textarea>
        <div class="cx-ai-actions">
          <button type="button" class="btn primary sm" id="cxAiApply">${esc(T("Copy draft into form","اعتماد المسودة في النموذج"))}</button>
          <button type="button" class="btn ghost sm" id="cxAiRegen">${esc(T("Regenerate draft","إعادة توليد المسودة"))}</button>
          <span class="cx-ai-status" id="cxAiStatus" role="status"></span>
        </div>
      </div>`;
    const ta=$("cxAiDraft"),st=$("cxAiStatus"),cntEl=$("cxAiCount");
    const bump=()=>{
      count+=1;
      try{localStorage.setItem(usageKey,String(count))}catch(e){}
      if(cntEl)cntEl.textContent=String(count);
    };
    $("cxAiRegen").onclick=()=>{
      ta.value=buildDraft(section,ctx);
      bump();
      st.textContent=T("Draft refreshed (demo).","تم تحديث المسودة (تجريبي).");
    };
    $("cxAiApply").onclick=()=>{
      bump();
      if(typeof onApply==="function")onApply(ta.value);
      st.textContent=T("Draft copied — review before submitting.","تم نسخ المسودة — راجعها قبل الإرسال.");
    };
  }
};
})();
