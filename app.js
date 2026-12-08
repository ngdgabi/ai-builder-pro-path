(function initProPathApp() {
  "use strict";
  const D = window.PRO_PATH_DATA;
  const KEY = "ai_builder_pro_path_v1";

  const defaultState = {
    lang: "hu",
    theme: "dark",
    view: "dashboard",
    actId: "act1",
    tasks: {},         // "q01_0": true
    questsDone: {},    // "q01": true
    fatherDone: {},    // "m1_1": true
    fatherNotes: {},   // "m1_1": "..."
    triadDone: {},     // "b1": true
    triadNotes: {},    // "b1": "..."
    triadLinks: {},    // "b1": "https://github.com/..."
    quizSolved: {},    // "act1": true
    streak: 0,
    lastActiveDate: null,
    studentName: ""
  };

  let S = loadState();
  function loadState() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return structuredClone(defaultState);
      return { ...structuredClone(defaultState), ...JSON.parse(raw) };
    } catch {
      return structuredClone(defaultState);
    }
  }
  function saveState() {
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {}
  }

  function touchStreak() {
    const today = new Date().toISOString().slice(0, 10);
    if (S.lastActiveDate === today) return;
    if (S.lastActiveDate) {
      const diff = (new Date(today) - new Date(S.lastActiveDate)) / 86400000;
      S.streak = diff === 1 ? S.streak + 1 : 1;
    } else {
      S.streak = 1;
    }
    S.lastActiveDate = today;
  }

  const t = (obj) => (typeof obj === "string" ? obj : (obj?.[S.lang] ?? obj?.hu ?? obj?.en ?? ""));
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));

  const UI = {
    hu: {
      brandSub: "Kezdőtől a Profiig · 11. évfolyam · HU / EN",
      navMain: "Központ",
      navActs: "6 Felvonás",
      nav_dashboard: "Küldetéstérkép",
      nav_quests: "Felvonások & Küldetések",
      nav_father: "Tóth István Útmutató (12)",
      nav_triad: "Hármas Tanács (6)",
      nav_toolkit: "$8 ChatGPT & Ingyenes Eszközök",
      nav_badges: "Jelvények & Export",
      btn_export_brief: "📄 Hármas Tanács riport (.md)",
      heroTag: "ÖNÁLLÓ ÚTVONAL · KEZDŐTŐL A PROFIIG · GAMIFIKÁLT AKADÉMIA",
      heroTitle: "Építs valódi MI-rendszereket — minden héten kézzelfogható sikerélménnyel!",
      heroSub: "24 gyakorlati küldetés, 6 főellenség-projekt, 12 kis áttörés édesapáddal (Tóth István) és 6 nagy Hármas Tanács mérföldkő (Tóth István + Nagy Gábor Dániel) — mindössze egy $8-os ChatGPT-vel és 100% ingyenes profi eszközökkel.",
      nextQuest: "Következő ajánlott küldetés",
      openAct: "Ugrás a Felvonáshoz →",
      kpiXp: "Összes XP & Szint",
      kpiQuests: "Küldetések",
      kpiFather: "Apa-Fia Áttörések",
      kpiTriad: "Hármas Tanács Kapuk",
      skillsTitle: "Készségtérkép (5 pillér)",
      ritualTitle: "A kétlépcsős mentor-ritmus",
      ritualFather: "Kis áttörések (12× · 15–20 perc) — Tóth Istvánnal: hétköznapi magyarázat (Feynman-teszt), élő demó és közös ünneplés (+150 XP).",
      ritualTriad: "Nagy áttörések (6× · 35–45 perc) — Hármasban (Diák + Tóth István + Nagy Gábor Dániel): főprojekt élő bemutatása, mély technikai stressz-teszt és szintlépés (+500 XP).",
      quickWinLbl: "⚡ Azonnali sikerélmény (Quick Win)",
      deliverableLbl: "📦 Kész eredmény (Deliverable)",
      promptLbl: "💬 $8 ChatGPT Szókratészi Prompt (1 kattintással másolható)",
      copyBtn: "Másolás",
      copied: "Vágólapra másolva!",
      markQuestDone: "✓ Küldetés teljesítve",
      questCompleted: "✔ Teljesítve",
      quizTitle: "🧪 Felvonás gyorsteszt (+100 XP)",
      quizOk: "🎉 Tökéletes! +100 XP jóváírva.",
      quizWrong: "Nem egészen — gondold át újra, és próbáld meg még egyszer!",
      fatherHeading: "Útmutató Tóth Istvánnak — 12 Kis Áttörés (Apa–Fia Beszélgetések)",
      fatherPlain: "Mit épített / értett meg a fiad most (hétköznapi nyelven):",
      fatherQs: "3 konkrét kérdés, amit bátran feltehetsz neki:",
      fatherGreen: "✅ Valódi megértés jele:",
      fatherRed: "⚠️ Mire figyelj (ChatGPT-másolás gyanúja):",
      fatherSign: "🤝 Megbeszéltük Istvánnal (+150 XP)",
      fatherSigned: "✔ Megbeszélve Istvánnal (+150 XP)",
      fatherNotePh: "Rövid közös jegyzet (pl. mi tetszett a legjobban, mi volt a legviccesebb bug)...",
      fatherExportBtn: "🖨 Nyomtatható Apa-Fia Útmutató letöltése (.md)",
      triadHeading: "Hármas Tanács — 6 Nagy Áttörés (Diák + Tóth István + Nagy Gábor Dániel)",
      triadDemo: "🎬 Diák élő demó ellenőrzőlista (0–10 perc)",
      triadIstvan: "🤝 Tóth István szempontjai (10–20 perc)",
      triadGabor: "🔬 Nagy Gábor Dániel mély technikai stressz-teszt kérdései (20–35 perc)",
      triadGate: "🏛 Szintlépési küszöb (Gate Criteria):",
      triadLinkPh: "GitHub repó / élő demó linkje ehhez a mérföldkőhöz...",
      triadNotePh: "Hármas Tanács visszajelzés, következő stretch-cél, jegyzetek...",
      triadSign: "🏛 Hármas Tanács Jóváhagyás",
      triadSigned: "✔ Hármas Kapu Teljesítve",
      toolkitHeading: "$8 ChatGPT Szókratészi Rendszer & 100% Ingyenes Profi Eszköztár",
      toolkitSub: "A cél: a havi $8-os ChatGPT-ből kihozni egy világklasszis magántanárt, minden más fejlesztői és GPU-erőforrást pedig 0 Ft-os ipari eszközökkel lefedni.",
      badgesHeading: "Jelvények, Statisztikák & Adatmentés",
      backupBtn: "💾 Haladás mentése (JSON)",
      restoreBtn: "📂 Haladás betöltése (JSON)",
      resetBtn: "♻ Haladás törlése",
      resetConfirm: "Biztosan törlöd az összes XP-t és pipát?",
      studentNameLbl: "Tanuló neve (az oklevélhez és a Hármas Tanács riporthoz):",
      studentNamePh: "pl. Tóth ... (opcionális)",
      certTitle: "👑 PROFI MI-FEJLESZTŐ OKLEVÉL FELOLDVA!",
      certBody: "Gratulálunk! Végigvitted mind a 6 Felvonást és sikeresen megvédted a zászlóshajó MI-projektedet Tóth István és Nagy Gábor Dániel előtt!",
      printBtn: "🖨 Nyomtatás / PDF"
    },
    en: {
      brandSub: "Zero to Pro · 11th Grade Track · EN / HU",
      navMain: "Command Center",
      navActs: "6 Acts",
      nav_dashboard: "Quest Map",
      nav_quests: "Acts & Quests (24)",
      nav_father: "István Tóth Guide (12)",
      nav_triad: "Triad Council (6)",
      nav_toolkit: "$8 ChatGPT & Free Stack",
      nav_badges: "Badges & Export",
      btn_export_brief: "📄 Export Triad Brief (.md)",
      heroTag: "AUTONOMOUS PATH · BEGINNER TO PRO · GAMIFIED ACADEMY",
      heroTitle: "Build Real AI Systems — With Weekly Tangible Wins!",
      heroSub: "24 hands-on quests, 6 Boss capstones, 12 minor breakthroughs with your father (István Tóth), and 6 major Triad Council reviews (István Tóth + Gábor Dániel Nagy) — powered solely by an $8 ChatGPT plan and 100% free pro tools.",
      nextQuest: "Next Recommended Quest",
      openAct: "Jump to Act →",
      kpiXp: "Total XP & Rank",
      kpiQuests: "Quests Cleared",
      kpiFather: "Father–Son Check-ins",
      kpiTriad: "Triad Council Gates",
      skillsTitle: "Skill Mastery (5 Pillars)",
      ritualTitle: "Two-Tier Mentorship Rhythm",
      ritualFather: "Minor Breakthroughs (12× · 15–20 min) — with István Tóth: plain-language Feynman test, live demo, and celebrating momentum (+150 XP).",
      ritualTriad: "Major Breakthroughs (6× · 35–45 min) — Triad Council (Student + István Tóth + Gábor Dániel Nagy): live Boss demo, deep technical stress-test, and level-up (+500 XP).",
      quickWinLbl: "⚡ Instant Momentum (Quick Win)",
      deliverableLbl: "📦 Concrete Deliverable",
      promptLbl: "💬 $8 ChatGPT Socratic Prompt (1-Click Copy)",
      copyBtn: "Copy",
      copied: "Copied to clipboard!",
      markQuestDone: "✓ Complete Quest",
      questCompleted: "✔ Completed",
      quizTitle: "🧪 Act Quick-Check (+100 XP)",
      quizOk: "🎉 Spot on! +100 XP awarded.",
      quizWrong: "Not quite — think it through and try again!",
      fatherHeading: "Guide for István Tóth — 12 Minor Breakthroughs (Father–Son Check-ins)",
      fatherPlain: "What your son just built / cracked (in plain language):",
      fatherQs: "3 exact conversation questions to ask him:",
      fatherGreen: "✅ Green flag of genuine understanding:",
      fatherRed: "⚠️ Watch out for (ChatGPT copy-paste flag):",
      fatherSign: "🤝 Discussed with István (+150 XP)",
      fatherSigned: "✔ Discussed with István (+150 XP)",
      fatherNotePh: "Brief shared note (favorite part, funniest bug, real-world idea)...",
      fatherExportBtn: "🖨 Download Printable Father's Guide (.md)",
      triadHeading: "Triad Council — 6 Major Breakthroughs (Student + István Tóth + Gábor Dániel Nagy)",
      triadDemo: "🎬 Student Live Demo Checklist (0–10 min)",
      triadIstvan: "🤝 István Tóth's Focus (10–20 min)",
      triadGabor: "🔬 Gábor Dániel Nagy's Deep Technical Stress-Test Probes (20–35 min)",
      triadGate: "🏛 Gate Pass Criteria:",
      triadLinkPh: "GitHub repo / live demo URL for this milestone...",
      triadNotePh: "Triad Council feedback, next stretch goal, reflections...",
      triadSign: "🏛 Triad Council Gate Pass",
      triadSigned: "✔ Triad Gate Cleared",
      toolkitHeading: "$8 ChatGPT Socratic System & 100% Free Pro Tech Stack",
      toolkitSub: "Turn an $8/month ChatGPT plan into a world-class private tutor while covering every IDE, GPU, hosting, and course resource at $0 cost.",
      badgesHeading: "Achievements, Stats & Progress Backup",
      backupBtn: "💾 Save Progress (JSON)",
      restoreBtn: "📂 Restore Progress (JSON)",
      resetBtn: "♻ Reset Progress",
      resetConfirm: "Reset all XP, checkmarks, and notes?",
      studentNameLbl: "Student Name (for Certificate & Triad Council Brief):",
      studentNamePh: "Optional name...",
      certTitle: "👑 AI BUILDER PRO CERTIFICATE UNLOCKED!",
      certBody: "Congratulations! You completed all 6 Acts and successfully defended your flagship AI system before István Tóth and Gábor Dániel Nagy!",
      printBtn: "🖨 Print / PDF"
    }
  };
  const u = (k) => UI[S.lang][k];

  function allQuests() { return D.acts.flatMap(a => a.quests); }
  function allMinors() { return D.acts.flatMap(a => a.minorBreakthroughs); }

  function calcXP() {
    let xp = 0;
    allQuests().forEach(q => { if (S.questsDone[q.id]) xp += q.xp; });
    allMinors().forEach(m => { if (S.fatherDone[m.id]) xp += m.xp; });
    D.acts.forEach(a => {
      if (S.triadDone[a.majorBreakthrough.id]) xp += a.majorBreakthrough.xp;
      if (S.quizSolved[a.id]) xp += 100;
    });
    return xp;
  }

  function currentRank(xp) {
    let cur = D.ranks[0], next = D.ranks[1];
    for (let i = 0; i < D.ranks.length; i++) {
      if (xp >= D.ranks[i].xp) {
        cur = D.ranks[i];
        next = D.ranks[i + 1] || null;
      }
    }
    return { cur, next };
  }

  function skillProgress(skillId) {
    const relevant = allQuests().filter(q => q.skills.includes(skillId));
    const done = relevant.filter(q => S.questsDone[q.id]).length;
    return relevant.length ? Math.round((done / relevant.length) * 100) : 0;
  }

  function actProgress(act) {
    const total = act.quests.length + act.minorBreakthroughs.length + 1;
    let done = act.quests.filter(q => S.questsDone[q.id]).length;
    done += act.minorBreakthroughs.filter(m => S.fatherDone[m.id]).length;
    if (S.triadDone[act.majorBreakthrough.id]) done += 1;
    return Math.round((done / total) * 100);
  }

  function unlockedBadges() {
    const fCount = Object.values(S.fatherDone).filter(Boolean).length;
    const quizCount = Object.values(S.quizSolved).filter(Boolean).length;
    const actDone = (id) => D.acts.find(a => a.id === id).quests.every(q => S.questsDone[q.id]);
    return {
      first_blood: !!S.questsDone.q01,
      live_shipper: !!S.questsDone.q02,
      father_bond: fCount >= 1,
      father_6: fCount >= 6,
      triad_1: !!S.triadDone.b1,
      math_wizard: actDone("act2"),
      kaggle_pro: actDone("act3"),
      micrograd: !!S.questsDone.q13,
      gpt_builder: !!S.questsDone.q16,
      eval_hawk: !!S.questsDone.q20,
      quiz_master: quizCount >= 6,
      pro_grad: !!S.triadDone.b6
    };
  }

  let toastTimer = null;
  function toast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.hidden = true; }, 2800);
  }

  function copyText(text) {
    navigator.clipboard?.writeText(text).then(() => toast(u("copied"))).catch(() => {
      const ta = document.createElement("textarea");
      ta.value = text; document.body.appendChild(ta); ta.select();
      document.execCommand("copy"); ta.remove(); toast(u("copied"));
    });
  }

  function downloadFile(filename, content, mime = "text/markdown;charset=utf-8") {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = filename;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }

  function exportTriadBrief() {
    const xp = calcXP();
    const { cur } = currentRank(xp);
    const qDone = Object.values(S.questsDone).filter(Boolean).length;
    const fDone = Object.values(S.fatherDone).filter(Boolean).length;
    const tDone = Object.values(S.triadDone).filter(Boolean).length;
    const lines = [
      `# AI Builder Pro Path — ${S.lang === "hu" ? "Hármas Tanács Előrehaladási Riport" : "Triad Council Progress Brief"}`,
      "",
      `- **${S.lang === "hu" ? "Tanuló" : "Student"}:** ${S.studentName || (S.lang === "hu" ? "(11. évfolyam)" : "(11th Grade)")}`,
      `- **${S.lang === "hu" ? "Mentorok" : "Mentors"}:** Tóth István & Nagy Gábor Dániel`,
      `- **${S.lang === "hu" ? "Dátum" : "Date"}:** ${new Date().toISOString().slice(0, 10)}`,
      `- **${S.lang === "hu" ? "Szint & XP" : "Rank & XP"}:** Lv.${cur.lv} ${t(cur)} (${xp} XP) | 🔥 Streak: ${S.streak}`,
      `- **${S.lang === "hu" ? "Haladás" : "Progress"}:** ${qDone}/24 Quests · ${fDone}/12 Father Check-ins · ${tDone}/6 Triad Gates`,
      "",
      `## ${S.lang === "hu" ? "Felvonások állapota & Demó linkek" : "Act Progress & Demo Links"}`,
      ""
    ];
    D.acts.forEach(a => {
      const b = a.majorBreakthrough;
      const pct = actProgress(a);
      lines.push(`### ${t(a.title)} (${pct}%)`);
      lines.push(`- **Boss:** ${t(b.bossTitle)} — ${S.triadDone[b.id] ? "✅ PASSED" : "⏳ In Progress"}`);
      if (S.triadLinks[b.id]) lines.push(`- **Demo / Repo:** ${S.triadLinks[b.id]}`);
      if (S.triadNotes[b.id]) lines.push(`- **Triad Notes:** ${S.triadNotes[b.id]}`);
      a.minorBreakthroughs.forEach(m => {
        lines.push(`  - ${S.fatherDone[m.id] ? "✅" : "⬜"} ${t(m.title)}${S.fatherNotes[m.id] ? ` — _${S.fatherNotes[m.id]}_` : ""}`);
      });
      lines.push("");
    });
    downloadFile(`Triad_Council_Brief_${new Date().toISOString().slice(0, 10)}.md`, lines.join("\n"));
    toast(S.lang === "hu" ? "Hármas Tanács riport letöltve (.md)!" : "Triad Council Brief exported (.md)!");
  }

  function exportFatherGuideMd() {
    const lines = [
      `# ${u("fatherHeading")}`,
      "",
      `> ${t(D.fatherPrinciples.intro)}`,
      ""
    ];
    D.fatherPrinciples.rules.forEach(r => {
      lines.push(`## ${t(r.title)}`);
      lines.push(t(r.body));
      lines.push("");
    });
    lines.push("---", "");
    D.acts.forEach(a => {
      lines.push(`## ${t(a.title)} (${t(a.weeks)})`);
      a.minorBreakthroughs.forEach(m => {
        lines.push(`### ${t(m.title)} ${S.fatherDone[m.id] ? "✅" : "⬜"}`);
        lines.push(`**${u("fatherPlain")}** ${t(m.plainBrief)}`);
        lines.push("");
        lines.push(`**${u("fatherQs")}**`);
        m.questions.forEach(q => lines.push(`- ${t(q)}`));
        lines.push("");
        lines.push(`- ${u("fatherGreen")} ${t(m.greenFlags)}`);
        lines.push(`- ${u("fatherRed")} ${t(m.redFlags)}`);
        if (S.fatherNotes[m.id]) lines.push(`- **Note:** ${S.fatherNotes[m.id]}`);
        lines.push("");
      });
    });
    downloadFile(`Utmutato_Toth_Istvannak_${S.lang.toUpperCase()}.md`, lines.join("\n"));
    toast(S.lang === "hu" ? "Apa-Fia útmutató letöltve (.md)!" : "Father's Guide downloaded (.md)!");
  }

  function updateChrome() {
    document.documentElement.lang = S.lang;
    document.documentElement.setAttribute("data-theme", S.theme);
    document.getElementById("brandSub").textContent = u("brandSub");
    document.getElementById("navHeadingMain").textContent = u("navMain");
    document.getElementById("navHeadingActs").textContent = u("navActs");
    document.querySelectorAll("[data-i18n]").forEach(el => {
      el.textContent = u(el.dataset.i18n);
    });
    document.querySelectorAll(".lang-btn").forEach(b => b.classList.toggle("active", b.dataset.lang === S.lang));
    document.querySelectorAll(".nav-item").forEach(b => b.classList.toggle("active", b.dataset.view === S.view));

    // XP HUD
    const xp = calcXP();
    const { cur, next } = currentRank(xp);
    document.getElementById("rankBadge").textContent = `Lv.${cur.lv} ${t(cur)}`;
    document.getElementById("xpNumbers").textContent = next ? `${xp} / ${next.xp} XP` : `${xp} XP · MAX`;
    const pct = next ? Math.min(100, Math.round(((xp - cur.xp) / (next.xp - cur.xp)) * 100)) : 100;
    document.getElementById("xpFill").style.width = `${pct}%`;
    document.getElementById("streakBadge").textContent = `🔥 ${S.streak}`;

    // Act sidebar links
    document.getElementById("actNav").innerHTML = D.acts.map(a => {
      const p = actProgress(a);
      const active = S.view === "quests" && S.actId === a.id;
      return `<button class="${active ? "active" : ""}" data-open-act="${a.id}"><span>${a.num}. ${esc(t(a.title).split("—")[1]?.trim() || t(a.title))}</span><span class="act-pct">${p}%</span></button>`;
    }).join("");
  }

  function renderDashboard() {
    const xp = calcXP();
    const { cur } = currentRank(xp);
    const qDone = Object.values(S.questsDone).filter(Boolean).length;
    const fDone = Object.values(S.fatherDone).filter(Boolean).length;
    const tDone = Object.values(S.triadDone).filter(Boolean).length;

    const nextAct = D.acts.find(a => a.quests.some(q => !S.questsDone[q.id])) || D.acts[D.acts.length - 1];
    const nextQ = nextAct.quests.find(q => !S.questsDone[q.id]) || nextAct.quests[nextAct.quests.length - 1];

    return `
      <section class="hero">
        <div class="eyebrow">${u("heroTag")}</div>
        <h1>${u("heroTitle")}</h1>
        <p>${u("heroSub")}</p>
        <div class="btn-row">
          <button class="btn primary" data-open-act="${nextAct.id}">⚔ ${u("nextQuest")}: ${esc(t(nextQ.title))}</button>
          <button class="btn emerald" data-goto-view="father">🤝 ${u("nav_father")}</button>
          <button class="btn violet" data-goto-view="triad">🏛 ${u("nav_triad")}</button>
        </div>
      </section>

      <div class="kpi-grid">
        <div class="kpi"><small>${u("kpiXp")}</small><strong>${xp.toLocaleString()} XP</strong><div class="sub">Lv.${cur.lv} · ${esc(t(cur))}</div></div>
        <div class="kpi"><small>${u("kpiQuests")}</small><strong>${qDone} / 24</strong><div class="sub">${Math.round((qDone / 24) * 100)}%</div></div>
        <div class="kpi"><small>${u("kpiFather")}</small><strong>${fDone} / 12</strong><div class="sub">Tóth István</div></div>
        <div class="kpi"><small>${u("kpiTriad")}</small><strong>${tDone} / 6</strong><div class="sub">István + Gábor Dániel</div></div>
      </div>

      <div class="grid-2">
        <div class="card">
          <h2>${u("skillsTitle")}</h2>
          ${D.skills.map(sk => {
            const p = skillProgress(sk.id);
            return `<div class="skill-bar"><div class="skill-head"><span>${esc(t(sk))}</span><span>${p}%</span></div><div class="skill-track"><div class="skill-fill" style="width:${p}%"></div></div></div>`;
          }).join("")}
        </div>
        <div class="card gold">
          <h2>${u("ritualTitle")}</h2>
          <div class="guide-block">${u("ritualFather")}</div>
          <div class="guide-block triad">${u("ritualTriad")}</div>
          <div class="btn-row">
            <button class="btn small" data-goto-view="toolkit">🧰 ${u("nav_toolkit")}</button>
            <button class="btn small" id="dashExportBtn">${u("btn_export_brief")}</button>
          </div>
        </div>
      </div>

      <div class="grid-2">
        ${D.acts.map(a => {
          const p = actProgress(a);
          return `
            <article class="card">
              <div class="quest-head">
                <span class="chip gold">${esc(t(a.weeks))}</span>
                <span class="chip sky">${esc(t(a.tier))}</span>
                <span class="chip emerald">${p}%</span>
              </div>
              <h3 style="margin-top:10px">${esc(t(a.title))}</h3>
              <p class="muted">${esc(t(a.subtitle))}</p>
              <div class="skill-track" style="margin:10px 0"><div class="skill-fill" style="width:${p}%"></div></div>
              <div class="btn-row"><button class="btn primary small" data-open-act="${a.id}">${u("openAct")}</button></div>
            </article>
          `;
        }).join("")}
      </div>
    `;
  }

  function renderQuests() {
    const act = D.acts.find(a => a.id === S.actId) || D.acts[0];
    const b = act.majorBreakthrough;
    const quizSolved = !!S.quizSolved[act.id];

    const actTabs = `<div class="btn-row" style="margin:0 0 18px">
      ${D.acts.map(a => `<button class="btn small ${a.id === act.id ? "primary" : ""}" data-open-act="${a.id}">Act ${a.num} (${actProgress(a)}%)</button>`).join("")}
    </div>`;

    const questsHtml = act.quests.map(q => {
      const done = !!S.questsDone[q.id];
      const minorAfter = act.minorBreakthroughs.find(m => m.afterQuest === q.id);

      const qCard = `
        <article class="quest-card ${done ? "done" : ""}">
          <div class="quest-head">
            <div>
              <span class="chip gold">+${q.xp} XP</span>
              <span class="chip sky">⏱ ${esc(q.hours)}</span>
              <h3 class="quest-title">${esc(t(q.title))}</h3>
            </div>
            <button class="btn small ${done ? "emerald" : "primary"}" data-toggle-quest="${q.id}">
              ${done ? u("questCompleted") : u("markQuestDone")}
            </button>
          </div>
          <p class="muted">${esc(t(q.summary))}</p>

          <ul class="task-list">
            ${q.tasks.map((tk, idx) => {
              const tid = `${q.id}_${idx}`;
              const chk = !!S.tasks[tid];
              return `<li class="${chk ? "checked" : ""}"><input type="checkbox" data-task="${tid}" ${chk ? "checked" : ""}/><span>${esc(t(tk))}</span></li>`;
            }).join("")}
          </ul>

          <div class="guide-block warn"><strong>${u("deliverableLbl")}:</strong> ${esc(t(q.deliverable))}</div>

          <div class="res-links">
            ${q.resources.map(r => `<a href="${esc(r.url)}" target="_blank" rel="noopener">🔗 ${esc(r.label)}</a>`).join("")}
          </div>

          <div class="prompt-box">
            <div class="prompt-head">
              <span>${u("promptLbl")}</span>
              <button class="btn small" data-copy-prompt="${q.id}">${u("copyBtn")}</button>
            </div>
            <pre>${esc(t(q.prompt))}</pre>
          </div>
        </article>
      `;

      const minorHtml = minorAfter ? `
        <article class="card emerald">
          <div class="quest-head">
            <div>
              <span class="chip emerald">🤝 APA–FIA CHECK-IN · TÓTH ISTVÁN · +${minorAfter.xp} XP</span>
              <h3 style="margin-top:6px">${esc(t(minorAfter.title))}</h3>
            </div>
            <button class="btn small ${S.fatherDone[minorAfter.id] ? "emerald" : ""}" data-toggle-father="${minorAfter.id}">
              ${S.fatherDone[minorAfter.id] ? u("fatherSigned") : u("fatherSign")}
            </button>
          </div>
          <p class="muted">${esc(t(minorAfter.plainBrief))}</p>
          <ul class="q-list">${minorAfter.questions.map(qq => `<li>${esc(t(qq))}</li>`).join("")}</ul>
        </article>
      ` : "";

      return qCard + minorHtml;
    }).join("");

    const quizHtml = `
      <div class="card">
        <h3>${u("quizTitle")} ${quizSolved ? "✅" : ""}</h3>
        <div class="quiz-box">
          <p style="margin:0 0 8px;font-weight:700">${esc(t(act.quiz.q))}</p>
          ${act.quiz.opts.map((opt, idx) => `
            <button class="quiz-opt ${quizSolved && idx === act.quiz.correct ? "correct" : ""}" data-quiz-act="${act.id}" data-quiz-idx="${idx}">
              ${String.fromCharCode(65 + idx)}. ${esc(t(opt))}
            </button>
          `).join("")}
          <div id="quizFeedback_${act.id}" style="margin-top:10px;font-size:13px">${quizSolved ? `<span style="color:var(--emerald);font-weight:700">${esc(t(act.quiz.explain))}</span>` : ""}</div>
        </div>
      </div>
    `;

    const bossHtml = `
      <article class="card violet">
        <div class="quest-head">
          <div>
            <span class="chip violet">🏛 HÁRMAS TANÁCS · ISTVÁN + GÁBOR DÁNIEL · +${b.xp} XP</span>
            <h2 style="margin-top:6px">${esc(t(b.bossTitle))}</h2>
          </div>
          <button class="btn small violet" data-goto-view="triad">${u("nav_triad")} →</button>
        </div>
        <p class="muted">${esc(t(b.spec))}</p>
        <div class="guide-block triad"><strong>${u("triadGate")}</strong> ${esc(t(b.gateCriteria))}</div>
      </article>
    `;

    return `
      ${actTabs}
      <section class="hero">
        <div class="eyebrow">${esc(t(act.weeks))} · ${esc(t(act.tier))}</div>
        <h1>${esc(t(act.title))}</h1>
        <p>${esc(t(act.subtitle))}</p>
        <div class="guide-block"><strong>${u("quickWinLbl")}:</strong> ${esc(t(act.quickWin))}</div>
      </section>
      ${questsHtml}
      ${quizHtml}
      ${bossHtml}
    `;
  }

  function renderFatherGuide() {
    return `
      <section class="hero">
        <div class="eyebrow">🤝 APA–FIA MENTOR ÚTMUTATÓ · TÓTH ISTVÁN</div>
        <h1>${u("fatherHeading")}</h1>
        <p>${esc(t(D.fatherPrinciples.intro))}</p>
        <div class="btn-row">
          <button class="btn emerald" id="exportFatherBtn">${u("fatherExportBtn")}</button>
          <button class="btn" id="printFatherBtn">${u("printBtn")}</button>
        </div>
      </section>

      <div class="grid-2">
        ${D.fatherPrinciples.rules.map(r => `
          <div class="card emerald">
            <h3>${esc(t(r.title))}</h3>
            <p class="muted" style="margin:0">${esc(t(r.body))}</p>
          </div>
        `).join("")}
      </div>

      ${D.acts.map(a => `
        <h2 style="margin:24px 0 10px">${esc(t(a.title))} <span class="chip sky">${esc(t(a.weeks))}</span></h2>
        ${a.minorBreakthroughs.map(m => {
          const done = !!S.fatherDone[m.id];
          return `
            <article class="card ${done ? "emerald" : ""}">
              <div class="quest-head">
                <div>
                  <span class="chip emerald">+${m.xp} XP</span>
                  <h3 style="margin-top:6px">${esc(t(m.title))}</h3>
                </div>
                <button class="btn small ${done ? "emerald" : "primary"}" data-toggle-father="${m.id}">
                  ${done ? u("fatherSigned") : u("fatherSign")}
                </button>
              </div>
              <p><strong>${u("fatherPlain")}</strong> ${esc(t(m.plainBrief))}</p>
              <p style="margin-bottom:4px"><strong>${u("fatherQs")}</strong></p>
              <ul class="q-list">${m.questions.map(q => `<li>${esc(t(q))}</li>`).join("")}</ul>
              <div class="guide-block"><strong>${u("fatherGreen")}</strong> ${esc(t(m.greenFlags))}</div>
              <div class="guide-block warn"><strong>${u("fatherRed")}</strong> ${esc(t(m.redFlags))}</div>
              <textarea class="note-input" data-father-note="${m.id}" placeholder="${esc(u("fatherNotePh"))}">${esc(S.fatherNotes[m.id] || "")}</textarea>
            </article>
          `;
        }).join("")}
      `).join("")}
    `;
  }

  function renderTriad() {
    return `
      <section class="hero">
        <div class="eyebrow">🏛 HÁRMAS TANÁCS · DIÁK + TÓTH ISTVÁN + NAGY GÁBOR DÁNIEL</div>
        <h1>${u("triadHeading")}</h1>
        <p>${esc(t(D.triadProtocol.intro))}</p>
        <div class="btn-row">
          <button class="btn violet" id="triadExportBtn">${u("btn_export_brief")}</button>
          <button class="btn" id="printTriadBtn">${u("printBtn")}</button>
        </div>
      </section>

      <div class="grid-2">
        ${D.triadProtocol.agenda.map(it => `
          <div class="card">
            <span class="chip violet">${esc(it.min)}</span>
            <h3 style="margin-top:8px">${esc(t(it.role))}</h3>
            <p class="muted" style="margin:0">${esc(t(it.desc))}</p>
          </div>
        `).join("")}
      </div>

      ${D.acts.map(a => {
        const b = a.majorBreakthrough;
        const done = !!S.triadDone[b.id];
        return `
          <article class="card ${done ? "emerald" : "violet"}">
            <div class="quest-head">
              <div>
                <span class="chip violet">ACT ${a.num} · +${b.xp} XP</span>
                <span class="chip sky">${esc(t(a.weeks))}</span>
                <h2 style="margin-top:6px">${esc(t(b.bossTitle))}</h2>
              </div>
              <button class="btn small ${done ? "emerald" : "violet"}" data-toggle-triad="${b.id}">
                ${done ? u("triadSigned") : `${u("triadSign")} (+${b.xp} XP)`}
              </button>
            </div>
            <p class="muted">${esc(t(b.spec))}</p>

            <div class="grid-2" style="margin-top:12px;margin-bottom:8px">
              <div>
                <h4>${u("triadDemo")}</h4>
                <ul class="q-list">${b.demoChecklist.map(x => `<li>${esc(t(x))}</li>`).join("")}</ul>
                <h4>${u("triadIstvan")}</h4>
                <ul class="q-list">${b.istvanFocus.map(x => `<li>${esc(t(x))}</li>`).join("")}</ul>
              </div>
              <div>
                <h4>${u("triadGabor")}</h4>
                <ol class="q-list">${b.gaborProbes.map(x => `<li>${esc(t(x))}</li>`).join("")}</ol>
              </div>
            </div>

            <div class="guide-block triad"><strong>${u("triadGate")}</strong> ${esc(t(b.gateCriteria))}</div>
            <input type="url" class="note-input" style="min-height:auto" data-triad-link="${b.id}" value="${esc(S.triadLinks[b.id] || "")}" placeholder="${esc(u("triadLinkPh"))}"/>
            <textarea class="note-input" data-triad-note="${b.id}" placeholder="${esc(u("triadNotePh"))}">${esc(S.triadNotes[b.id] || "")}</textarea>
          </article>
        `;
      }).join("")}
    `;
  }

  function renderToolkit() {
    return `
      <section class="hero">
        <div class="eyebrow">🧰 ZERO-WASTE PRO STACK · $8 CHATGPT + FREE TOOLS</div>
        <h1>${u("toolkitHeading")}</h1>
        <p>${u("toolkitSub")}</p>
      </section>

      <h2>💬 $8 ChatGPT Master Prompts</h2>
      ${D.chatgptPrompts.map((p, i) => `
        <article class="card">
          <h3>${esc(t(p.title))}</h3>
          <p class="muted" style="margin-bottom:8px">${esc(t(p.desc))}</p>
          <div class="prompt-box">
            <div class="prompt-head">
              <span>ChatGPT Prompt #${i + 1}</span>
              <button class="btn small" data-copy-master="${i}">${u("copyBtn")}</button>
            </div>
            <pre>${esc(t(p.text))}</pre>
          </div>
        </article>
      `).join("")}

      <h2 style="margin-top:26px">🚀 100% Free Core Tech Stack</h2>
      <div class="grid-3">
        ${D.freeStack.map(s => `
          <article class="card">
            <div class="quest-head">
              <span class="chip sky">${esc(s.cat)}</span>
              <span class="chip emerald">${esc(s.cost)}</span>
            </div>
            <h3 style="margin-top:8px">${esc(s.name)}</h3>
            <p class="muted">${esc(t(s.desc))}</p>
            <div class="btn-row"><a class="btn small primary" href="${esc(s.url)}" target="_blank" rel="noopener">Open →</a></div>
          </article>
        `).join("")}
      </div>
    `;
  }

  function renderBadges() {
    const unlocked = unlockedBadges();
    const uCount = Object.values(unlocked).filter(Boolean).length;
    const proCert = unlocked.pro_grad ? `
      <div class="card gold" style="text-align:center;padding:28px">
        <div style="font-size:46px">👑</div>
        <h2>${u("certTitle")}</h2>
        <p style="max-width:620px;margin:0 auto 14px">${u("certBody")}</p>
        <p><strong>${esc(S.studentName || "AI Builder Pro Graduate")}</strong> · ${new Date().toISOString().slice(0, 10)}</p>
        <p class="muted">Mentors: Tóth István &amp; Dr. habil. Nagy Gábor Dániel</p>
        <button class="btn primary" id="printCertBtn">${u("printBtn")}</button>
      </div>
    ` : "";

    return `
      <section class="hero">
        <div class="eyebrow">🏆 ACHIEVEMENTS (${uCount} / ${D.badges.length})</div>
        <h1>${u("badgesHeading")}</h1>
        <label style="display:block;font-size:13px;font-weight:700;margin-bottom:4px">${u("studentNameLbl")}</label>
        <input type="text" id="studentNameInput" class="note-input" style="min-height:auto;max-width:380px;margin-top:0" value="${esc(S.studentName)}" placeholder="${esc(u("studentNamePh"))}"/>
        <div class="btn-row" style="margin-top:14px">
          <button class="btn primary" id="exportJsonBtn">${u("backupBtn")}</button>
          <label class="btn" style="cursor:pointer">${u("restoreBtn")}<input type="file" id="importJsonInput" accept="application/json" hidden/></label>
          <button class="btn" id="resetBtn">${u("resetBtn")}</button>
        </div>
      </section>

      ${proCert}

      <div class="grid-3">
        ${D.badges.map(b => {
          const ok = !!unlocked[b.id];
          return `
            <div class="badge-card ${ok ? "unlocked" : ""}">
              <div class="badge-ico">${b.ico}</div>
              <div>
                <div style="font-weight:800;font-size:14.5px">${esc(t(b))} ${ok ? "✅" : "🔒"}</div>
                <div class="muted" style="font-size:12.5px">${esc(t(b.cond))}</div>
              </div>
            </div>
          `;
        }).join("")}
      </div>
    `;
  }

  function render() {
    updateChrome();
    const main = document.getElementById("main");
    if (S.view === "dashboard") main.innerHTML = renderDashboard();
    else if (S.view === "quests") main.innerHTML = renderQuests();
    else if (S.view === "father") main.innerHTML = renderFatherGuide();
    else if (S.view === "triad") main.innerHTML = renderTriad();
    else if (S.view === "toolkit") main.innerHTML = renderToolkit();
    else if (S.view === "badges") main.innerHTML = renderBadges();
    bindMainEvents();
  }

  function bindMainEvents() {
    const main = document.getElementById("main");

    main.querySelectorAll("[data-open-act]").forEach(btn => {
      btn.addEventListener("click", () => {
        S.view = "quests"; S.actId = btn.dataset.openAct;
        saveState(); render(); window.scrollTo(0, 0);
      });
    });

    main.querySelectorAll("[data-goto-view]").forEach(btn => {
      btn.addEventListener("click", () => {
        S.view = btn.dataset.gotoView;
        saveState(); render(); window.scrollTo(0, 0);
      });
    });

    main.querySelectorAll("[data-task]").forEach(cb => {
      cb.addEventListener("change", () => {
        S.tasks[cb.dataset.task] = cb.checked;
        touchStreak(); saveState();
        cb.closest("li").classList.toggle("checked", cb.checked);
        updateChrome();
      });
    });

    main.querySelectorAll("[data-toggle-quest]").forEach(btn => {
      btn.addEventListener("click", () => {
        const qid = btn.dataset.toggleQuest;
        S.questsDone[qid] = !S.questsDone[qid];
        touchStreak(); saveState();
        const q = allQuests().find(x => x.id === qid);
        if (S.questsDone[qid]) toast(`🎉 +${q.xp} XP — ${t(q.title)}`);
        render();
      });
    });

    main.querySelectorAll("[data-toggle-father]").forEach(btn => {
      btn.addEventListener("click", () => {
        const mid = btn.dataset.toggleFather;
        S.fatherDone[mid] = !S.fatherDone[mid];
        touchStreak(); saveState();
        if (S.fatherDone[mid]) toast(`🤝 +150 XP — Tóth István Check-in!`);
        render();
      });
    });

    main.querySelectorAll("[data-toggle-triad]").forEach(btn => {
      btn.addEventListener("click", () => {
        const bid = btn.dataset.toggleTriad;
        S.triadDone[bid] = !S.triadDone[bid];
        touchStreak(); saveState();
        const act = D.acts.find(a => a.majorBreakthrough.id === bid);
        if (S.triadDone[bid]) toast(`🏛 +${act.majorBreakthrough.xp} XP — Triad Council Gate Cleared!`);
        render();
      });
    });

    main.querySelectorAll("[data-copy-prompt]").forEach(btn => {
      btn.addEventListener("click", () => {
        const q = allQuests().find(x => x.id === btn.dataset.copyPrompt);
        if (q) copyText(t(q.prompt));
      });
    });

    main.querySelectorAll("[data-copy-master]").forEach(btn => {
      btn.addEventListener("click", () => {
        const p = D.chatgptPrompts[Number(btn.dataset.copyMaster)];
        if (p) copyText(t(p.text));
      });
    });

    main.querySelectorAll("[data-quiz-act]").forEach(btn => {
      btn.addEventListener("click", () => {
        const aid = btn.dataset.quizAct;
        const idx = Number(btn.dataset.quizIdx);
        const act = D.acts.find(a => a.id === aid);
        const fb = document.getElementById(`quizFeedback_${aid}`);
        if (idx === act.quiz.correct) {
          const already = !!S.quizSolved[aid];
          S.quizSolved[aid] = true;
          touchStreak(); saveState();
          btn.classList.add("correct");
          fb.innerHTML = `<span style="color:var(--emerald);font-weight:700">${u("quizOk")} ${esc(t(act.quiz.explain))}</span>`;
          if (!already) toast("🎓 +100 XP!");
          updateChrome();
        } else {
          btn.classList.add("wrong");
          fb.innerHTML = `<span style="color:var(--rose);font-weight:700">${u("quizWrong")}</span>`;
        }
      });
    });

    main.querySelectorAll("[data-father-note]").forEach(ta => {
      ta.addEventListener("input", () => { S.fatherNotes[ta.dataset.fatherNote] = ta.value; saveState(); });
    });
    main.querySelectorAll("[data-triad-note]").forEach(ta => {
      ta.addEventListener("input", () => { S.triadNotes[ta.dataset.triadNote] = ta.value; saveState(); });
    });
    main.querySelectorAll("[data-triad-link]").forEach(inp => {
      inp.addEventListener("input", () => { S.triadLinks[inp.dataset.triadLink] = inp.value; saveState(); });
    });

    document.getElementById("dashExportBtn")?.addEventListener("click", exportTriadBrief);
    document.getElementById("triadExportBtn")?.addEventListener("click", exportTriadBrief);
    document.getElementById("exportFatherBtn")?.addEventListener("click", exportFatherGuideMd);
    document.getElementById("printFatherBtn")?.addEventListener("click", () => window.print());
    document.getElementById("printTriadBtn")?.addEventListener("click", () => window.print());
    document.getElementById("printCertBtn")?.addEventListener("click", () => window.print());

    document.getElementById("studentNameInput")?.addEventListener("input", e => {
      S.studentName = e.target.value; saveState();
    });
    document.getElementById("exportJsonBtn")?.addEventListener("click", () => {
      downloadFile(`ai_builder_pro_backup_${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify(S, null, 2), "application/json");
      toast("JSON backup saved!");
    });
    document.getElementById("importJsonInput")?.addEventListener("change", e => {
      const f = e.target.files?.[0];
      if (!f) return;
      f.text().then(txt => {
        const parsed = JSON.parse(txt);
        S = { ...structuredClone(defaultState), ...parsed };
        saveState(); render(); toast("Progress restored!");
      }).catch(() => toast("Invalid JSON file."));
    });
    document.getElementById("resetBtn")?.addEventListener("click", () => {
      if (!confirm(u("resetConfirm"))) return;
      const keepLang = S.lang, keepTheme = S.theme;
      S = { ...structuredClone(defaultState), lang: keepLang, theme: keepTheme };
      saveState(); render();
    });
  }

  // Global topbar & sidebar bindings
  document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      S.lang = btn.dataset.lang; saveState(); render();
    });
  });
  document.getElementById("themeBtn").addEventListener("click", () => {
    S.theme = S.theme === "dark" ? "light" : "dark";
    saveState(); updateChrome();
  });
  document.getElementById("brandHome").addEventListener("click", () => {
    S.view = "dashboard"; saveState(); render(); window.scrollTo(0, 0);
  });
  document.getElementById("menuBtn").addEventListener("click", () => {
    document.getElementById("sidebar").classList.toggle("open");
  });
  document.getElementById("exportBriefBtn").addEventListener("click", exportTriadBrief);
  document.querySelectorAll(".nav-item").forEach(btn => {
    btn.addEventListener("click", () => {
      S.view = btn.dataset.view;
      document.getElementById("sidebar").classList.remove("open");
      saveState(); render(); window.scrollTo(0, 0);
    });
  });
  document.getElementById("actNav").addEventListener("click", e => {
    const b = e.target.closest("[data-open-act]");
    if (!b) return;
    S.view = "quests"; S.actId = b.dataset.openAct;
    document.getElementById("sidebar").classList.remove("open");
    saveState(); render(); window.scrollTo(0, 0);
  });

  // Refero + Figma UX enhancements: reading progress rail, 1-6 view shortcuts, Esc drawer close, Back-to-Top
  const progEl = document.createElement("div");
  progEl.className = "read-progress";
  document.body.prepend(progEl);

  const topBtn = document.createElement("button");
  topBtn.className = "back-top-btn";
  topBtn.type = "button";
  topBtn.setAttribute("aria-label", "Back to top");
  topBtn.textContent = "↑";
  topBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  document.body.appendChild(topBtn);

  window.addEventListener("scroll", () => {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    progEl.style.width = h > 0 ? Math.min(100, (window.scrollY / h) * 100) + "%" : "0%";
    topBtn.classList.toggle("show", window.scrollY > 360);
  }, { passive: true });

  const viewKeys = ["dashboard", "quests", "father", "triad", "toolkit", "badges"];
  document.addEventListener("keydown", (e) => {
    const tag = (document.activeElement?.tagName || "").toLowerCase();
    if (e.key === "Escape") {
      document.getElementById("sidebar")?.classList.remove("open");
    } else if (!e.metaKey && !e.ctrlKey && !e.altKey && tag !== "input" && tag !== "textarea" && tag !== "select") {
      const idx = Number(e.key) - 1;
      if (idx >= 0 && idx < viewKeys.length) {
        S.view = viewKeys[idx]; saveState(); render(); window.scrollTo(0, 0);
      }
    }
  });

  render();
})();
