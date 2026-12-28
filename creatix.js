/* ==========================================================================
   CreatiX – Unified Front-End JavaScript (creatix.js)
   Barre latérale garantie + Barre supérieure (Logo CREATIX + Épinglés + Profil)
   + i18n (EN/AR + RTL) + Interactions de toutes les pages.
   ========================================================================== */

(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     1. DICTIONNAIRE BILINGUE EN / AR
  ------------------------------------------------------------------------ */
  const T = {
    en: {
    "sbn.0": "Dashboard", "sbn.1": "Briefs & Minutes", "sbn.2": "Proposals & Quotes", "sbn.3": "Marketing & Content", "sbn.4": "Tasks & Team Chat", "sbn.5": "Team & Roles", "sbn.6": "Booking & Intake",
      "nav.how": "How it works", "nav.plans": "Plans", "nav.login": "Log in", "cta.start": "Start free", "cta.see": "See how it works",
      "hero.h": "From the first meeting to the team brief, without losing a detail.",
      "hero.p": "CreatiX listens to your client meetings, checks every answer, and turns them into a brief your team can start working on.",
      "pil.1t": "Client Intake", "pil.1d": "Booking & structured form",
      "pil.2t": "AI Questions", "pil.2d": "Tailored meeting guide",
      "pil.3t": "Live Check", "pil.3d": "Real-time answer validation",
      "pil.4t": "Team Brief", "pil.4d": "Dispatched to every role",
      "pil.done": "4 pathways. 1 unified agency system.",
      "how.h": "One flow, from booking to brief", "how.p": "The AI suggests. A person on your team always confirms.",
      "s1": "Client books", "s1d": "Picks a time and fills in the intake form.",
      "s2": "AI reads the brand", "s2d": "Suggests questions for the meeting.",
      "s3": "Manager confirms", "s3d": "Keeps, edits or removes each question.",
      "s4": "Live recorder", "s4d": "Marks each answer as valid or missing.",
      "s5": "Brief to the team", "s5d": "Minutes and brief sent to each role.",
      "two.h1": "For your agency", "two.p1": "Manage clients, meetings, briefs, and tasks. Each team member sees only what their role needs.",
      "two.h2": "For your clients", "two.p2": "Clients book meetings, fill in the intake, follow a simple timeline, and approve proposals.",
      "pl.h": "Choose your plan", "pl.p": "Start with briefing. Add more as your agency grows.",
      "p1": "Briefing", "p1a": "Booking and intake form", "p1b": "AI questions", "p1c": "Live recorder and brief",
      "p2": "Base plan", "p2a": "Everything in Briefing", "p2b": "Marketing plans", "p2c": "Content calendar",
      "p3": "Client portal", "p3a": "Everything in Base plan", "p3b": "Client dashboard", "p3c": "Delivery timeline",
      "p4": "Full plan", "p4a": "Everything in Client portal", "p4b": "Proposal approval", "p4c": "Team tasks and chat",
      "pl.pick": "Choose plan",
      "band.h": "Ready to run your first meeting with CreatiX?", "footer": "© 2026 CreatiX. All rights reserved.",
      "st.r1": "Design", "st.r2": "Content", "st.r3": "Media",
      "au.home": "Home",
      "au.agTag": "Agency Workspace", "au.agTitle": "Brief #104 · Ready for team",
      "au.clTag": "Client Portal", "au.clTitle": "Discovery call & live timeline",
      "au.cl1": "Intake sent", "au.cl2": "Proposal review",
      "a.side": "Every meeting becomes a clear brief.", "a.agency": "Agency", "a.client": "Client",
      "a.login": "Log in", "a.loginp": "Welcome back. Enter your details.",
      "a.signup": "Create your account", "a.signupp": "Set up your workspace in a minute.",
      "a.name": "Full name", "a.org": "Agency name", "a.email": "Email", "a.pass": "Password",
      "a.btnlogin": "Log in", "a.btnsignup": "Create account", "a.noacc": "No account yet?", "a.haveacc": "Already have an account?",
      "a.toSignup": "Create one", "a.toLogin": "Log in", "a.or": "or", "a.link": "Continue without an account",
      "a.err": "Enter a valid email and a password of at least 8 characters.",
      "a.ok": "Looks good. Back end connection comes next.", "a.lang": "العربية",
      "rec.live": "Meeting in progress", "rec.q1": "What is your monthly ad budget?", "rec.a1": "Answered: 40,000 EGP / month",
      "rec.q2": "Who is your main customer?", "rec.a2": "Answered: Women 25–34 in Cairo & Alex",
      "rec.q3": "Which competitors do you watch?", "rec.a3": "Missing answer — ask before closing call",
      "nav.g1": "Core & Meetings", "nav.dash": "Dashboard", "nav.clients": "Clients & Projects", "nav.calendar": "Bookings & Calendar", "nav.live": "Live Meeting Prep",
      "nav.g2": "Deliverables & Team", "nav.briefs": "Briefs & Minutes", "nav.tagBrief": "Pre/Post", "nav.quotes": "Proposals & Quotes",
      "nav.mkt": "Marketing & Content", "nav.tasks": "Tasks & Team Chat", "nav.team": "Team & Roles", "nav.intake": "Booking & Intake",
      "db.plan": "Full Plan · 8 members", "db.roleView": "Filter by role", "db.r.all": "Manager (All)", "db.logout": "Log out",
      "db.title": "Agency Control Center", "db.sub": "Clients, upcoming meetings, pending briefs, and live call preparation.",
      "db.copyLink": "Copy Guest Intake Link", "db.btnNew": "+ New Booking",
      "db.k1": "Active Clients", "db.k1h": "4 active projects · 1 onboarding",
      "db.k2": "Upcoming Meetings", "db.k2h": "Next today at 14:00",
      "db.k3": "Pending Briefs", "db.k3h": "Pre-sale & post-sale audits",
      "db.k4": "Live Prep Ready", "db.k4h": "AI guides & checklists ready",
      "db.m.h": "Upcoming Meetings", "db.m.p": "Next client sessions with intake & AI preparation status.", "db.seeCal": "Full calendar →",
      "db.st.confirm": "2 AI questions to confirm", "db.st.ready": "Ready for live call", "db.st.intake": "Guest intake received",
      "db.btnPrep": "Prepare", "db.btnStart": "Start", "db.btnReview": "Review",
      "db.b.h": "Pending Briefs", "db.b.p": "Pre-sale & post-sale briefs awaiting validation or dispatch.", "db.allBriefs": "All briefs →",
      "db.b.pre": "Pre-sale Brief", "db.b.post": "Post-sale Audit · 1 missing", "db.b.send": "Validate & Send", "db.b.ask": "Request Info",
      "db.c.h": "Clients & Projects", "db.c.p": "Click any client row to inspect their full project sheet, intake, and deliverables.",
      "db.c.search": "Search client or project…",
      "db.th.client": "Client", "db.th.project": "Project", "db.th.stage": "Stage", "db.th.status": "Status",
      "db.active": "Active", "db.pending": "Audit Today", "db.missing": "1 Missing", "db.new": "New",
      "db.cs.tag": "Client Sheet", "db.cs.open": "Open Briefs →", "db.cs.budget": "Budget", "db.cs.models": "Templates", "db.cs.notes": "Latest Minutes & Status",
      "db.cal.h": "Bookings & Meeting Calendar", "db.cal.p": "Client slots booked via account login or guest intake link.", "db.cal.openForm": "Open Booking & Intake Form ↗",
      "db.lv.tag": "Live Meeting Preparation & Recorder · Noor Cosmetics", "db.lv.h": "Real-time Answer Check (✓ / ✕) & Live Transcription",
      "db.lv.p": "Confirm AI questions before the call, then mark each answer green (✓) or red (✕) while transcribing.",
      "db.lv.gen": "Generate Brief & Minutes", "db.lv.qTitle": "Confirmed Questions Checklist", "db.lv.trTitle": "Live Meeting Transcription",
      "db.lv.done": "✓ Minutes & Brief #BR-106 saved in Briefs & Minutes!",
      "db.ai.addPh": "Add a question to check live…", "db.ai.addBtn": "Add"
    },
    ar: {
    "sbn.0": "لوحة التحكم", "sbn.1": "الملخصات والمحاضر", "sbn.2": "العروض وعروض الأسعار", "sbn.3": "التسويق والمحتوى", "sbn.4": "المهام ودردشة الفريق", "sbn.5": "الفريق والأدوار", "sbn.6": "الحجز والاستقبال",
      "nav.how": "كيف يعمل", "nav.plans": "الباقات", "nav.login": "تسجيل الدخول", "cta.start": "ابدأ مجانًا", "cta.see": "شاهد كيف يعمل",
      "hero.h": "من أول اجتماع إلى ملخص الفريق، دون أن تضيع أي تفصيلة.",
      "hero.p": "يستمع CreatiX إلى اجتماعاتك مع العملاء، ويتحقق من كل إجابة، ويحوّلها إلى ملخص يبدأ به فريقك العمل.",
      "pil.1t": "استقبال العميل", "pil.1d": "الحجز ونموذج البيانات",
      "pil.2t": "أسئلة الذكاء الاصطناعي", "pil.2d": "دليل مخصص للاجتماع",
      "pil.3t": "التحقق المباشر", "pil.3d": "فحص الإجابات لحظة بلحظة",
      "pil.4t": "ملخص الفريق", "pil.4d": "توزيع المهام لكل دور",
      "pil.done": "٤ مسارات.. نظام واحد متكامل لوكالتك.",
      "how.h": "مسار واحد من الحجز إلى الملخص", "how.p": "الذكاء الاصطناعي يقترح، وشخص من فريقك يؤكد دائمًا.",
      "s1": "العميل يحجز", "s1d": "يختار موعدًا ويملأ نموذج الاستقبال.",
      "s2": "الذكاء الاصطناعي يحلل العلامة", "s2d": "يقترح أسئلة للاجتماع.",
      "s3": "المدير يؤكد", "s3d": "يُبقي كل سؤال أو يعدّله أو يحذفه.",
      "s4": "المسجّل المباشر", "s4d": "يعلّم كل إجابة كمكتملة أو ناقصة.",
      "s5": "الملخص إلى الفريق", "s5d": "يصل المحضر والملخص لكل دور.",
      "two.h1": "لوكالتك", "two.p1": "أدر العملاء والاجتماعات والملخصات والمهام. كل عضو يرى ما يحتاجه دوره فقط.",
      "two.h2": "لعملائك", "two.p2": "يحجز العملاء الاجتماعات، ويملؤون نموذج الاستقبال، ويتابعون جدولًا زمنيًا بسيطًا، ويوافقون على العروض.",
      "pl.h": "اختر باقتك", "pl.p": "ابدأ بالملخصات. وأضف المزيد مع نمو وكالتك.",
      "p1": "الملخصات", "p1a": "الحجز ونموذج الاستقبال", "p1b": "أسئلة الذكاء الاصطناعي", "p1c": "المسجّل المباشر والملخص",
      "p2": "الباقة الأساسية", "p2a": "كل ما في الملخصات", "p2b": "الخطط التسويقية", "p2c": "تقويم المحتوى",
      "p3": "بوابة العميل", "p3a": "كل ما في الباقة الأساسية", "p3b": "لوحة العميل", "p3c": "جدول التسليم",
      "p4": "الباقة الكاملة", "p4a": "كل ما في بوابة العميل", "p4b": "الموافقة على العروض", "p4c": "مهام الفريق والدردشة",
      "pl.pick": "اختر الباقة",
      "band.h": "هل أنت جاهز لأول اجتماع مع CreatiX؟", "footer": "© 2026 CreatiX. جميع الحقوق محفوظة.",
      "st.r1": "التصميم", "st.r2": "المحتوى", "st.r3": "الوسائط",
      "au.home": "الرئيسية",
      "au.agTag": "مساحة الوكالة", "au.agTitle": "ملخص #104 · جاهز للفريق",
      "au.clTag": "بوابة العميل", "au.clTitle": "اجتماع التعريف والجدول الزمني",
      "au.cl1": "تم إرسال البيانات", "au.cl2": "مراجعة العرض",
      "a.side": "كل اجتماع يصبح ملخصًا واضحًا.", "a.agency": "وكالة", "a.client": "عميل",
      "a.login": "تسجيل الدخول", "a.loginp": "مرحبًا بعودتك. أدخل بياناتك.",
      "a.signup": "أنشئ حسابك", "a.signupp": "جهّز مساحة عملك في دقيقة.",
      "a.name": "الاسم الكامل", "a.org": "اسم الوكالة", "a.email": "البريد الإلكتروني", "a.pass": "كلمة المرور",
      "a.btnlogin": "تسجيل الدخول", "a.btnsignup": "إنشاء حساب", "a.noacc": "ليس لديك حساب؟", "a.haveacc": "لديك حساب بالفعل؟",
      "a.toSignup": "أنشئ حسابًا", "a.toLogin": "سجّل الدخول", "a.or": "أو", "a.link": "المتابعة دون حساب",
      "a.err": "أدخل بريدًا صحيحًا وكلمة مرور من 8 أحرف على الأقل.",
      "a.ok": "تمام. الربط بالخادم يأتي لاحقًا.", "a.lang": "English",
      "rec.live": "الاجتماع جارٍ", "rec.q1": "ما ميزانيتك الشهرية للإعلانات؟", "rec.a1": "تمت الإجابة: 40,000 جنيه شهريًا",
      "rec.q2": "من هو عميلك الرئيسي؟", "rec.a2": "تمت الإجابة: نساء 25–34 في القاهرة والإسكندرية",
      "rec.q3": "ما المنافسون الذين تتابعهم؟", "rec.a3": "إجابة ناقصة — اسأل قبل إنهاء الاجتماع",
      "nav.g1": "لوحة القيادة والاجتماعات", "nav.dash": "لوحة التحكم", "nav.clients": "العملاء والمشاريع", "nav.calendar": "الحجوزات والتقويم", "nav.live": "تحضير الاجتماع المباشر",
      "nav.g2": "المخرجات والفريق", "nav.briefs": "الملخصات والمحاضر", "nav.tagBrief": "قبل/بعد", "nav.quotes": "العروض والتسعير",
      "nav.mkt": "التسويق والمحتوى", "nav.tasks": "المهام ودردشة الفريق", "nav.team": "الفريق والأدوار", "nav.intake": "الحجز ونموذج الاستقبال",
      "db.plan": "الباقة الكاملة · ٨ أعضاء", "db.roleView": "تصفية حسب الدور", "db.r.all": "المدير (الكل)", "db.logout": "تسجيل الخروج",
      "db.title": "مركز تحكم الوكالة", "db.sub": "العملاء، الاجتماعات القادمة، الملخصات المعلّقة، وتحضير المكالمات المباشرة.",
      "db.copyLink": "نسخ رابط استقبال العميل", "db.btnNew": "+ حجز جديد",
      "db.k1": "العملاء النشطون", "db.k1h": "٤ مشاريع نشطة · ١ قيد الإعداد",
      "db.k2": "الاجتماعات القادمة", "db.k2h": "التالي اليوم الساعة ١٤:٠٠",
      "db.k3": "الملخصات المعلّقة", "db.k3h": "ملخصات ما قبل وبعد البيع",
      "db.k4": "جاهزية البث المباشر", "db.k4h": "أدلة الذكاء الاصطناعي جاهزة",
      "db.m.h": "الاجتماعات القادمة", "db.m.p": "جلسات العملاء القادمة وحالة التحضير بالذكاء الاصطناعي.", "db.seeCal": "التقويم الكامل ←",
      "db.st.confirm": "سؤالان بانتظار التأكيد", "db.st.ready": "جاهز للاجتماع", "db.st.intake": "تم استلام نموذج الزائر",
      "db.btnPrep": "تحضير", "db.btnStart": "بدء", "db.btnReview": "مراجعة",
      "db.b.h": "الملخصات المعلّقة", "db.b.p": "ملخصات ما قبل وبعد البيع بانتظار الاعتماد أو الإرسال.", "db.allBriefs": "كل الملخصات ←",
      "db.b.pre": "ملخص ما قبل البيع", "db.b.post": "تدقيق ما بعد البيع · ١ ناقص", "db.b.send": "اعتماد وإرسال", "db.b.ask": "طلب البيانات",
      "db.c.h": "العملاء والمشاريع", "db.c.p": "انقر على أي عميل لعرض ملف مشروعه ونموذج الاستقبال والمخرجات.",
      "db.c.search": "ابحث عن عميل أو مشروع…",
      "db.th.client": "العميل", "db.th.project": "المشروع", "db.th.stage": "المرحلة", "db.th.status": "الحالة",
      "db.active": "نشط", "db.pending": "تدقيق اليوم", "db.missing": "١ ناقص", "db.new": "جديد",
      "db.cs.tag": "ملف العميل", "db.cs.open": "فتح الملخصات ←", "db.cs.budget": "الميزانية", "db.cs.models": "النماذج", "db.cs.notes": "آخر المحاضر والحالة",
      "db.cal.h": "الحجوزات وتقويم الاجتماعات", "db.cal.p": "مواعيد العملاء المحجوزة بحساب أو عبر رابط الزائر.", "db.cal.openForm": "فتح نموذج الحجز والاستقبال ↗",
      "db.lv.tag": "تحضير وتسجيل الاجتماع المباشر · نور لمستحضرات التجميل", "db.lv.h": "التحقق المباشر (✓ / ✕) والنسخ النصي الفوري",
      "db.lv.p": "أكّد أسئلة الذكاء الاصطناعي قبل المكالمة، ثم علّم كل إجابة بالأخضر (✓) أو الأحمر (✕) أثناء التدوين.",
      "db.lv.gen": "إنشاء الملخص والمحضر", "db.lv.qTitle": "قائمة الأسئلة المؤكدة", "db.lv.trTitle": "النص المباشر للاجتماع",
      "db.lv.done": "✓ تم حفظ المحضر والملخص #BR-106 في قسم الملخصات والمحاضر!",
      "db.ai.addPh": "أضف سؤالًا للتحقق المباشر…", "db.ai.addBtn": "إضافة"
    }
  };

  function setLang(l) {
    const lang = T[l] ? l : "en";
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.querySelectorAll("[data-i18n]").forEach((e) => {
      const v = T[lang][e.dataset.i18n];
      if (v) e.textContent = v;
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((e) => {
      const v = T[lang][e.dataset.i18nPlaceholder];
      if (v) e.placeholder = v;
    });
    document.querySelectorAll(".lang").forEach((b) => {
      b.textContent = T[lang]["a.lang"];
    });
    try {
      localStorage.setItem("cx-lang", lang);
    } catch (e) {}
  }

  window.setLang = setLang;

  function initI18n() {
    let saved = "en";
    try {
      saved = localStorage.getItem("cx-lang") || "en";
    } catch (e) {}
    setLang(saved);
    document.querySelectorAll(".lang").forEach((b) => {
      b.onclick = () => setLang(document.documentElement.lang === "ar" ? "en" : "ar");
    });
  }

  /* ------------------------------------------------------------------------
     2. SIDEBAR & TOPBAR (GARANTIS SUR TOUTES LES PAGES)
  ------------------------------------------------------------------------ */
  const PAGES = [
    { href: "dashboard.html", label: "Dashboard", key: "sbn.0", ic: "◈", group: "core" },
    { href: "meeting.html", label: "Smart Meeting Room", key: "sbn.meet", ic: "●", group: "core" },
    { href: "brief.html", label: "Briefs & Minutes", key: "sbn.1", ic: "▤", badge: "Pre/Post", group: "core" },
    { href: "proposals.html", label: "Proposals & Quotes", key: "sbn.2", ic: "✦", group: "deliverables" },
    { href: "marketing.html", label: "Marketing & Content", key: "sbn.3", ic: "▦", group: "deliverables" },
    { href: "tasks.html", label: "Tasks & Team Chat", key: "sbn.4", ic: "☑", group: "deliverables" },
    { href: "teams.html", label: "Team & Roles", key: "sbn.5", ic: "♟", group: "team" },
    { href: "booking.html", label: "Booking & Intake", key: "sbn.6", ic: "↗", group: "team" }
  ];

  function currentPage() {
    const p = location.pathname.split("/").pop();
    return p || "dashboard.html";
  }

  function logoMarkup(extraClass) {
    return `
      <a class="logo ${extraClass || ""}" href="index.html" aria-label="CreatiX Home">
        <span class="logo-word">CREATI</span><svg class="logo-x" viewBox="226 210 726 728" aria-hidden="true"><use href="#fx-x"/></svg>
      </a>`;
  }

  function ensureSvgSymbol() {
    if (document.getElementById("fx-x")) return;
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("width", "0");
    svg.setAttribute("height", "0");
    svg.style.position = "absolute";
    svg.setAttribute("aria-hidden", "true");
    svg.innerHTML = `<symbol id="fx-x" viewBox="226 210 726 728"><path fill="currentColor" d="M280 210H400L588 399L703 286L763 346L588 520ZM952 264V384L763 574L876 688L816 748L641 574ZM589 628L899 938H779L589 748L475 861L415 801ZM226 764V884L535 574L360 402L300 461L414 574Z"/></symbol>`;
    document.body.prepend(svg);
  }

  function ensureAppShell() {
    let app = document.querySelector(".app");
    if (!app) {
      app = document.createElement("div");
      app.className = "app";
      const children = Array.from(document.body.children).filter(
        (el) => el.tagName !== "SCRIPT" && el.tagName !== "SVG"
      );
      const mount = document.createElement("div");
      mount.id = "sidebarMount";
      const mainWrap = document.createElement("div");
      mainWrap.className = "main-wrap";
      const mainEl = document.createElement("main");
      mainEl.className = "content";
      children.forEach((el) => mainEl.appendChild(el));
      mainWrap.appendChild(mainEl);
      app.appendChild(mount);
      app.appendChild(mainWrap);
      document.body.prepend(app);
    }

    let mount = document.getElementById("sidebarMount");
    if (!mount) {
      mount = document.createElement("div");
      mount.id = "sidebarMount";
      app.prepend(mount);
    }

    let mainWrap = app.querySelector(".main-wrap");
    if (!mainWrap) {
      mainWrap = document.createElement("div");
      mainWrap.className = "main-wrap";
      const rest = Array.from(app.children).filter((el) => el !== mount);
      const content = document.createElement("main");
      content.className = "content";
      rest.forEach((el) => content.appendChild(el));
      mainWrap.appendChild(content);
      app.appendChild(mainWrap);
    }

    return { mount, mainWrap };
  }

  function ensureHeader(mainWrap, page) {
    let header = mainWrap.querySelector("header.topbar");
    if (!header) {
      const titleText = document.title.replace(/^CreatiX\s*[–-]\s*/i, "") || "CreatiX";
      header = document.createElement("header");
      header.className = "topbar";
      header.innerHTML = `
        <div class="tb-left">
          <button class="menu-btn" id="sbOpen" type="button" aria-label="Open menu">☰</button>
          <div>
            <h1>${titleText}</h1>
            <p>CreatiX Agency Workspace</p>
          </div>
        </div>
        <div class="tb-actions"></div>`;
      mainWrap.prepend(header);
    }

    const actions = header.querySelector(".tb-actions");
    if (!actions) return;

    if (!actions.querySelector("#pinDropdown")) {
      const pinDrop = document.createElement("div");
      pinDrop.className = "pin-dropdown";
      pinDrop.id = "pinDropdown";
      pinDrop.innerHTML = `
        <button type="button" class="btn ghost-dark sm" id="pinToggleBtn" aria-expanded="false">
          <span>📌 Pinned</span>
          <span class="pin-badge" id="pinCount">0</span>
        </button>
        <div class="pin-menu" id="pinMenu" hidden>
          <div class="pin-menu-head">
            <strong>Pinned Items</strong>
            <small>Quick access</small>
          </div>
          <ul id="pinnedList"></ul>
        </div>`;
      actions.prepend(pinDrop);
    }

    if (page === "proposals.html" && !actions.querySelector(".prop-quick-stat")) {
      const stat = document.createElement("div");
      stat.className = "prop-quick-stat";
      stat.title = "Open quotes value";
      stat.innerHTML = `<span>Pipeline</span><strong id="propPipelineVal">105,000 EGP</strong>`;
      const pinDrop = actions.querySelector("#pinDropdown");
      if (pinDrop) pinDrop.after(stat);
      else actions.prepend(stat);
    }

    if (!actions.querySelector(".lang")) {
      const langBtn = document.createElement("button");
      langBtn.className = "lang";
      langBtn.type = "button";
      langBtn.textContent = "العربية";
      actions.appendChild(langBtn);
    }

    if (!actions.querySelector("#userProfileChip")) {
      const profile = document.createElement("div");
      profile.className = "user-profile-chip";
      profile.id = "userProfileChip";
      profile.innerHTML = `
        <span class="up-avatar">NM</span>
        <div class="up-info">
          <strong>Nadia Mansour</strong>
          <small>Account Manager</small>
        </div>`;
      actions.appendChild(profile);
    }
  }

  function initNavigationChrome() {
    if (document.body.dataset.standalone === "true") return;
    ensureSvgSymbol();
    const { mount, mainWrap } = ensureAppShell();
    const active = currentPage();

    const linkItem = (item) => {
      const isAct = item.href === active ? " active" : "";
      const badgeHtml = item.badge ? `<span class="sb-tag">${item.badge}</span>` : "";
      return `
        <a class="sb-link${isAct}" href="${item.href}">
          <span class="sb-ic">${item.ic}</span>
          <span data-i18n="${item.key}">${item.label}</span>
          ${badgeHtml}
        </a>`;
    };

    const coreLinks = PAGES.filter((x) => x.group === "core").map(linkItem).join("");
    const delivLinks = PAGES.filter((x) => x.group === "deliverables").map(linkItem).join("");
    const teamLinks = PAGES.filter((x) => x.group === "team").map(linkItem).join("");

    mount.innerHTML = `
      <aside class="sidebar" id="sidebar">
        <div class="sb-top">
          ${logoMarkup("sb-logo")}
          <button class="sb-close" id="sbClose" type="button" aria-label="Close menu">✕</button>
        </div>

        <div class="sb-workspace">
          <span class="ws-avatar">CX</span>
          <div>
            <strong>CreatiX Agency</strong>
            <small>Workspace · 8 members</small>
          </div>
        </div>

        <nav class="sb-nav" aria-label="Agency navigation">
          <span class="sb-group">Overview &amp; Briefs</span>
          ${coreLinks}
          <span class="sb-group">Production &amp; Sales</span>
          ${delivLinks}
          <span class="sb-group">Team &amp; Intake</span>
          ${teamLinks}
        </nav>

        <div class="sb-role-box">
          <label for="roleFilter">Role Filter</label>
          <select id="roleFilter">
            <option value="all">Manager (All)</option>
            <option value="design">Design</option>
            <option value="content">Content</option>
            <option value="media">Media</option>
          </select>
        </div>

        <div class="sb-foot">
          <a class="sb-link" href="login.html">
            <span class="sb-ic">↪</span>
            <span>Log out</span>
          </a>
        </div>
      </aside>`;

    ensureHeader(mainWrap, active);

    const sb = document.getElementById("sidebar");
    const openBtn = document.getElementById("sbOpen");
    const closeBtn = document.getElementById("sbClose");
    if (openBtn && sb) openBtn.onclick = () => sb.classList.add("open");
    if (closeBtn && sb) closeBtn.onclick = () => sb.classList.remove("open");

    const roleSel = document.getElementById("roleFilter");
    if (roleSel) {
      roleSel.addEventListener("change", () => {
        document.dispatchEvent(new CustomEvent("cx:roleChange", { detail: roleSel.value }));
      });
    }
  }

  /* ------------------------------------------------------------------------
     3. LOGIQUE DES PAGES (DASHBOARD, BRIEFS, QUOTES, MARKETING, TASKS, BOOKING)
  ------------------------------------------------------------------------ */
  function copyText(text, btn, successLabel) {
    if (navigator.clipboard) navigator.clipboard.writeText(text).catch(() => {});
    if (!btn) return;
    const old = btn.textContent;
    btn.textContent = successLabel;
    setTimeout(() => { btn.textContent = old; }, 1800);
  }

  function initDashboardPage() {
    const copyIntakeBtn = document.getElementById("copyIntakeBtn");
    if (copyIntakeBtn) {
      copyIntakeBtn.onclick = () => {
        const url = location.origin + location.pathname.replace(/[^/]*$/, "booking.html?guest=1");
        copyText(url, copyIntakeBtn, "✓ Link copied!");
      };
    }

    document.querySelectorAll(".dispatch-btn").forEach((btn) => {
      btn.onclick = function () {
        const card = this.closest(".brief-card");
        if (card) card.classList.add("is-sent");
        this.textContent = "✓ Dispatched";
        this.disabled = true;
        const kpi = document.getElementById("kpiBriefCount");
        if (kpi) {
          const left = document.querySelectorAll("#briefList .brief-card:not(.is-sent)").length;
          kpi.textContent = String(left).padStart(2, "0");
        }
      };
    });

    document.querySelectorAll(".remind-btn").forEach((btn) => {
      btn.onclick = function () {
        this.textContent = "✓ Sent";
        this.disabled = true;
      };
    });

    const clientsTable = document.getElementById("clientsTable");
    if (clientsTable) {
      clientsTable.querySelectorAll("tbody tr").forEach((tr) => {
        tr.onclick = function () {
          clientsTable.querySelectorAll("tbody tr").forEach((r) => r.classList.remove("is-active"));
          this.classList.add("is-active");
          const map = {
            csName: this.dataset.name,
            csContact: this.dataset.contact,
            csProject: this.dataset.project,
            csBudget: this.dataset.budget,
            csModels: this.dataset.models,
            csNotes: this.dataset.notes
          };
          Object.entries(map).forEach(([id, val]) => {
            const el = document.getElementById(id);
            if (el && val) el.textContent = val;
          });
        };
      });
    }

    const clientSearch = document.getElementById("clientSearch");
    if (clientSearch && clientsTable) {
      clientSearch.addEventListener("input", function () {
        const q = this.value.toLowerCase().trim();
        clientsTable.querySelectorAll("tbody tr").forEach((tr) => {
          tr.hidden = Boolean(q && !tr.textContent.toLowerCase().includes(q));
        });
      });
    }

    const liveCheckList = document.getElementById("liveCheckList");
    const liveScore = document.getElementById("liveScore");
    function updateLiveScore() {
      if (!liveCheckList || !liveScore) return;
      const g = liveCheckList.querySelectorAll(".chk-row.is-green").length;
      const r = liveCheckList.querySelectorAll(".chk-row.is-red").length;
      liveScore.textContent = `${g} ✓ · ${r} ✕`;
    }

    if (liveCheckList) {
      liveCheckList.addEventListener("click", function (e) {
        const btn = e.target.closest(".c-btn");
        if (!btn) return;
        const row = btn.closest(".chk-row");
        row.querySelectorAll(".c-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        row.classList.toggle("is-green", btn.classList.contains("green"));
        row.classList.toggle("is-red", btn.classList.contains("red"));
        updateLiveScore();
      });
    }

    const liveAddQBtn = document.getElementById("liveAddQBtn");
    const liveNewQ = document.getElementById("liveNewQ");
    if (liveAddQBtn && liveNewQ && liveCheckList) {
      liveAddQBtn.onclick = function () {
        const txt = liveNewQ.value.trim();
        if (!txt) return;
        const div = document.createElement("div");
        div.className = "chk-row is-red";
        div.innerHTML = `<div class="chk-txt"><strong></strong><small>Added live — awaiting answer</small></div><div class="chk-btns"><button type="button" class="c-btn green">✓</button><button type="button" class="c-btn red active">✕</button></div>`;
        div.querySelector("strong").textContent = txt;
        liveCheckList.appendChild(div);
        liveNewQ.value = "";
        updateLiveScore();
      };
    }

    const genBriefLiveBtn = document.getElementById("genBriefLiveBtn");
    const liveToast = document.getElementById("liveToast");
    if (genBriefLiveBtn && liveToast) {
      genBriefLiveBtn.onclick = () => { liveToast.hidden = false; };
    }
  }

  function initBriefsPage() {
    const container = document.getElementById("briefsContainer");
    const editor = document.getElementById("briefEditor");
    const badge = document.getElementById("activeTplBadge");
    if (!container && !editor) return;

    const TEMPLATES = {
      "Content": "CONTENT MODEL\n• Core pillars & messaging angle\n• Formats & cadence (Reels, carousels, stories)\n• Visual references & do/don't list",
      "Ads": "ADS MODEL\n• Campaign objective & CPA/ROAS target\n• Audience segments & creative variations\n• Landing destination & pixel events",
      "Landing Page": "LANDING PAGE MODEL\n• Hero promise & primary CTA\n• Proof blocks, pricing/offer & FAQ\n• Mobile layout & conversion tracking"
    };

    document.querySelectorAll(".tab-btn[data-phase]").forEach((btn) => {
      btn.onclick = () => {
        document.querySelectorAll(".tab-btn[data-phase]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const phase = btn.dataset.phase;
        document.querySelectorAll("#briefsContainer .brief-card").forEach((card) => {
          card.hidden = card.dataset.phase !== phase;
        });
      };
    });

    function selectTemplate(name) {
      if (!TEMPLATES[name] || !editor) return;
      if (badge) badge.textContent = "Selected: " + name;
      editor.value = TEMPLATES[name];
      document.querySelectorAll(".tpl-card").forEach((c) => {
        c.classList.toggle("is-selected", c.dataset.tpl === name);
      });
    }

    document.querySelectorAll(".tpl-card").forEach((c) => {
      c.onclick = () => selectTemplate(c.dataset.tpl);
    });
    document.querySelectorAll(".use-tpl-btn").forEach((b) => {
      b.onclick = () => {
        selectTemplate(b.dataset.tpl);
        const sec = document.getElementById("templatesSec");
        if (sec) sec.scrollIntoView({ behavior: "smooth" });
      };
    });

    const saveBtn = document.getElementById("saveBriefBtn");
    const saveMsg = document.getElementById("saveBriefMsg");
    if (saveBtn && saveMsg) saveBtn.onclick = () => { saveMsg.hidden = false; };

    const newBriefBtn = document.getElementById("newBriefBtn");
    if (newBriefBtn && editor) {
      newBriefBtn.onclick = () => { selectTemplate("Content"); editor.focus(); };
    }
  }

  function initProposalsPage() {
    const quoteForm = document.getElementById("quoteForm");
    const quotesList = document.getElementById("quotesList");
    const pinnedList = document.getElementById("pinnedList");
    const pinCountEl = document.getElementById("pinCount");
    const pinToggleBtn = document.getElementById("pinToggleBtn");
    const pinMenu = document.getElementById("pinMenu");
    const pipelineEl = document.getElementById("propPipelineVal");
    if (!quotesList) return;

    function refreshPinnedAndPipeline() {
      const cards = Array.from(quotesList.querySelectorAll(".brief-card"));
      let total = 0;
      let pinnedCount = 0;

      if (pinnedList) pinnedList.innerHTML = "";

      cards.forEach((card) => {
        const amt = Number(card.dataset.amount || 0);
        if (!Number.isNaN(amt)) total += amt;

        const isPinned = card.dataset.pinned === "true";
        card.classList.toggle("is-pinned", isPinned);
        const pinBtn = card.querySelector(".pin-btn");
        if (pinBtn) {
          pinBtn.classList.toggle("active", isPinned);
          pinBtn.textContent = isPinned ? "★" : "☆";
        }

        if (isPinned) {
          pinnedCount += 1;
          if (pinnedList) {
            const li = document.createElement("li");
            const a = document.createElement("a");
            a.href = "#" + card.id;
            a.textContent = `${card.dataset.code || ""} · ${card.dataset.client || ""}`.trim();
            a.onclick = () => { if (pinMenu) pinMenu.hidden = true; };
            li.appendChild(a);
            pinnedList.appendChild(li);
          }
        }
      });

      if (pinCountEl) pinCountEl.textContent = String(pinnedCount);
      if (pipelineEl) pipelineEl.textContent = `${total.toLocaleString("en-US")} EGP`;
      if (pinnedList && pinnedCount === 0) {
        pinnedList.innerHTML = `<li class="pin-empty">No pinned proposals yet</li>`;
      }
    }

    if (pinToggleBtn && pinMenu) {
      pinToggleBtn.onclick = (e) => {
        e.stopPropagation();
        const next = !pinMenu.hidden;
        pinMenu.hidden = next;
        pinToggleBtn.setAttribute("aria-expanded", String(!next));
      };
      document.addEventListener("click", (e) => {
        if (!e.target.closest("#pinDropdown")) {
          pinMenu.hidden = true;
          pinToggleBtn.setAttribute("aria-expanded", "false");
        }
      });
    }

    function bindCardActions(card) {
      const pill = card.querySelector(".pill");
      const appBtn = card.querySelector(".approve-q-btn");
      const sendBtn = card.querySelector(".send-q-btn");
      const pinBtn = card.querySelector(".pin-btn");

      if (pinBtn) {
        pinBtn.onclick = () => {
          card.dataset.pinned = card.dataset.pinned === "true" ? "false" : "true";
          refreshPinnedAndPipeline();
        };
      }
      if (sendBtn) sendBtn.onclick = () => { sendBtn.textContent = "✓ Sent"; };
      if (appBtn && pill) {
        appBtn.onclick = () => {
          pill.className = "pill ok";
          pill.textContent = "Approved by Client";
          appBtn.textContent = "✓ Approved";
          appBtn.disabled = true;
        };
      }
    }

    quotesList.querySelectorAll(".brief-card").forEach(bindCardActions);
    refreshPinnedAndPipeline();

    if (quoteForm) {
      quoteForm.onsubmit = function (e) {
        e.preventDefault();
        const client = document.getElementById("qClient").value.trim();
        const scope = document.getElementById("qScope").value.trim();
        const rawAmt = Number(document.getElementById("qAmount").value);
        const amount = rawAmt.toLocaleString("en-US");
        const due = document.getElementById("qDue").value;
        const shouldPin = document.getElementById("qPinNew")?.checked ?? true;
        const randNum = Math.floor(13 + Math.random() * 80);
        const code = `#QT-0${randNum}`;
        const id = `quote-qt0${randNum}-${Date.now()}`;

        const card = document.createElement("article");
        card.className = "brief-card";
        card.id = id;
        card.dataset.id = id;
        card.dataset.code = code;
        card.dataset.client = client;
        card.dataset.amount = String(rawAmt);
        card.dataset.pinned = shouldPin ? "true" : "false";
        card.innerHTML = `
          <div class="bc-top">
            <span class="bc-id"></span>
            <div class="bc-top-right">
              <span class="pill warn" data-state="sent">Sent · Awaiting Client</span>
              <button type="button" class="pin-btn" title="Pin to top bar" aria-label="Pin proposal">☆</button>
            </div>
          </div>
          <h3></h3>
          <p></p>
          <div class="bc-foot">
            <button type="button" class="btn sm ghost send-q-btn">Resend Link</button>
            <button type="button" class="btn sm primary approve-q-btn">Client Approved</button>
          </div>`;
        card.querySelector(".bc-id").textContent = `${code} · ${client}`;
        card.querySelector("h3").textContent = scope;
        card.querySelector("p").textContent = `${amount} EGP · Due ${due}`;
        bindCardActions(card);
        quotesList.prepend(card);
        refreshPinnedAndPipeline();
        this.reset();
      };
    }
  }

  function initMarketingPage() {
    const calForm = document.getElementById("calAddForm");
    const calTable = document.getElementById("calTable");
    if (!calForm || !calTable) return;

    calForm.onsubmit = function (e) {
      e.preventDefault();
      const tr = document.createElement("tr");
      tr.innerHTML = `<td></td><td></td><td></td><td></td><td><span class="pill ok">Scheduled</span></td>`;
      tr.children[0].textContent = document.getElementById("cDay").value.trim();
      tr.children[1].textContent = document.getElementById("cClient").value.trim();
      tr.children[2].textContent = document.getElementById("cTitle").value.trim();
      tr.children[3].textContent = document.getElementById("cChannel").value;
      calTable.querySelector("tbody").prepend(tr);
      this.reset();
    };
  }

  function initTasksPage() {
    const pillsWrap = document.getElementById("taskRolePills");
    const taskList = document.getElementById("taskList");

    function applyRoleFilter(role) {
      if (pillsWrap) {
        pillsWrap.querySelectorAll(".r-pill").forEach((b) => {
          b.classList.toggle("active", b.dataset.role === role);
        });
      }
      if (taskList) {
        taskList.querySelectorAll(".task-item").forEach((item) => {
          item.hidden = role !== "all" && item.dataset.role !== role;
        });
      }
      document.querySelectorAll("#briefList .brief-card, #briefsContainer .brief-card").forEach((card) => {
        const roles = (card.dataset.roles || "").split(" ");
        card.hidden = role !== "all" && !roles.includes(role);
      });
    }

    if (pillsWrap) {
      pillsWrap.querySelectorAll(".r-pill").forEach((btn) => {
        btn.onclick = () => applyRoleFilter(btn.dataset.role);
      });
    }
    document.addEventListener("cx:roleChange", (e) => applyRoleFilter(e.detail));

    const chatForm = document.getElementById("chatForm");
    const chatBox = document.getElementById("chatBox");
    const chatInput = document.getElementById("chatInput");
    if (chatForm && chatBox && chatInput) {
      chatForm.onsubmit = function (e) {
        e.preventDefault();
        const txt = chatInput.value.trim();
        if (!txt) return;
        const div = document.createElement("div");
        div.className = "chat-msg";
        div.innerHTML = `<strong>You</strong><p></p>`;
        div.querySelector("p").textContent = txt;
        chatBox.appendChild(div);
        chatBox.scrollTop = chatBox.scrollHeight;
        chatInput.value = "";
      };
    }
  }

  function initBookingPage() {
    const modeLoginBtn = document.getElementById("modeLoginBtn");
    const modeGuestBtn = document.getElementById("modeGuestBtn");
    const loginFields = document.getElementById("loginFields");
    const accessBanner = document.getElementById("accessBanner");
    const clientEmail = document.getElementById("clientEmail");
    const clientPass = document.getElementById("clientPass");

    function setMode(isGuest) {
      if (!modeLoginBtn || !modeGuestBtn || !loginFields || !accessBanner) return;
      modeLoginBtn.classList.toggle("active", !isGuest);
      modeGuestBtn.classList.toggle("active", isGuest);
      loginFields.hidden = isGuest;
      if (clientEmail) clientEmail.required = !isGuest;
      if (clientPass) clientPass.required = !isGuest;
      accessBanner.innerHTML = isGuest
        ? "<strong>Guest Link Mode (No Login):</strong> Anyone with this public link can book a meeting and submit the intake form without creating an account."
        : "<strong>Logged-in Client Mode:</strong> Linked to client portal account and saved project history.";
    }

    if (modeLoginBtn && modeGuestBtn) {
      modeLoginBtn.onclick = () => setMode(false);
      modeGuestBtn.onclick = () => setMode(true);
      if (new URLSearchParams(location.search).get("guest") === "1") setMode(true);
    }

    const copyGuestBtn = document.getElementById("copyGuestBtn");
    if (copyGuestBtn) {
      copyGuestBtn.onclick = () => {
        const guestUrl = location.origin + location.pathname + "?guest=1";
        copyText(guestUrl, copyGuestBtn, "✓ Guest link copied!");
      };
    }

    const intakeForm = document.getElementById("intakeForm");
    const intakeDone = document.getElementById("intakeDone");
    if (intakeForm && intakeDone) {
      intakeForm.onsubmit = function (e) {
        e.preventDefault();
        intakeDone.hidden = false;
      };
    }
  }

  /* ------------------------------------------------------------------------
     4. INITIALISATION GLOBALE
  ------------------------------------------------------------------------ */
  function bootstrap() {
    initNavigationChrome();
    initI18n();
    initDashboardPage();
    initBriefsPage();
    initProposalsPage();
    initMarketingPage();
    initTasksPage();
    initBookingPage();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootstrap);
  } else {
    bootstrap();
  }
})();