window.PRO_PATH_DATA = {
  ranks: [
    { lv: 1, xp: 0,     hu: "Szikra",               en: "Spark" },
    { lv: 2, xp: 500,   hu: "Kódkovács",            en: "Scriptwright" },
    { lv: 3, xp: 1400,  hu: "Adatalkimista",        en: "Data Alchemist" },
    { lv: 4, xp: 2600,  hu: "Gradienslovas",        en: "Gradient Rider" },
    { lv: 5, xp: 4200,  hu: "Neuronépítész",        en: "Neural Architect" },
    { lv: 6, xp: 6200,  hu: "Transformer-szelídítő", en: "Transformer Tamer" },
    { lv: 7, xp: 8500,  hu: "Rendszermérnök",       en: "Systems Engineer" },
    { lv: 8, xp: 10800, hu: "Profi MI-Fejlesztő",   en: "AI Builder Pro" }
  ],

  skills: [
    { id: "python", hu: "Python & Szoftvermérnökség", en: "Python & Software Engineering" },
    { id: "math",   hu: "Matematika & Algoritmusok",  en: "Math & Algorithms" },
    { id: "ml",     hu: "Gépi Tanulás (ML)",          en: "Machine Learning (ML)" },
    { id: "dl",     hu: "Mélytanulás & LLM-ek",       en: "Deep Learning & LLMs" },
    { id: "ship",   hu: "Publikálás & Kommunikáció",  en: "Shipping & Communication" }
  ],

  fatherPrinciples: {
    intro: {
      hu: "Kedves István! Ehhez az úthoz NEM kell programoznod vagy egyetemi matekot tudnod. A te szereped a legfontosabb emberi katalizátor: kíváncsi hallgatóság vagy, aki segít észrevenni a valódi megértést, megünnepli a kis áttöréseket, és biztonságos teret ad, amikor valami nem sikerül elsőre.",
      en: "Dear István! You do NOT need to write code or know university math for this journey. Your role is the single most important human catalyst: you are the curious audience who tests real understanding, celebrates small breakthroughs, and keeps momentum steady when bugs hit."
    },
    rules: [
      {
        title: { hu: "1. A Feynman-szabály (15 perc elég!)", en: "1. The Feynman Rule (15 minutes is enough!)" },
        body:  { hu: "Ha a fiad valóban megértette, amit épített, akkor hétköznapi példával, zsargon nélkül is el tudja neked magyarázni 3 percben. Ha bonyolult angol szavak mögé bújik, kérdezd meg kedvesen: „Ezt hogyan mondanád el egy 12 évesnek?”", en: "If your son truly understands what he built, he can explain it to you in 3 minutes using everyday analogies. If he hides behind jargon, gently ask: 'How would you explain this to a 12-year-old?'" }
      },
      {
        title: { hu: "2. Folyamatot dicsérj, ne csak „okosságot”", en: "2. Praise Process, Not Just 'Being Smart'" },
        body:  { hu: "A „de okos vagy” helyett kérdezd: „Mi volt a legidegesítőbb hiba, és hogyan jöttél rá a megoldásra?” Ez építi a valódi mérnöki kitartást (growth mindset).", en: "Instead of 'you're so smart', ask: 'What was the most annoying bug, and how did you crack it?' That builds genuine engineering grit and a growth mindset." }
      },
      {
        title: { hu: "3. ChatGPT-kontroll — Szókratészi mód", en: "3. ChatGPT Check — Socratic Mode" },
        body:  { hu: "A $8-os ChatGPT fantasztikus magántanár, de könnyű vele „másolgatni”. A biztos teszt: „Töröld ki ezt a 3 sort, és írd vissza ChatGPT nélkül — vagy mutasd meg, mi történik, ha megváltoztatod ezt a számot!”", en: "The $8 ChatGPT plan is an extraordinary private tutor, but copy-pasting is tempting. The golden check: 'Change this one number live and predict what will happen before running it!'" }
      },
      {
        title: { hu: "4. Kis győzelmek ünneplése", en: "4. Celebrate Small Wins" },
        body:  { hu: "Minden kis áttörés (12 db) végén nyomjátok meg együtt a „Megbeszéltük Istvánnal (+150 XP)” gombot. A rendszeres, feszültségmentes 15–20 perces beszélgetés (pl. egy tea vagy séta közben) tartja életben a lendületet a nagy hármas mérföldkövekig.", en: "At the end of every minor breakthrough (12 total), click 'Discussed with István (+150 XP)' together. A relaxed 15–20 minute chat over tea or a walk keeps momentum alive between the major 3-way reviews." }
      }
    ]
  },

  triadProtocol: {
    intro: {
      hu: "A Hármas Tanács (Diák + Tóth István + Nagy Gábor Dániel) minden Felvonás végén (összesen 6 alkalommal, 35–45 percben) tartott mérföldkő-áttekintés. Nem vizsga — valódi mérnöki demónap és iránytű a következő szintre.",
      en: "The Triad Council (Student + István Tóth + Gábor Dániel Nagy) meets at the end of each of the 6 Acts (35–45 minutes). It is not a school exam — it is a real engineering demo day and launchpad to the next tier."
    },
    agenda: [
      { min: "0–10'", role: { hu: "Diák — Élő Demó", en: "Student — Live Demo" }, desc: { hu: "Futtasd a projektet élőben! Mutass egy sikeres esetet ÉS egy hibát/korlátot, amit megtaláltál.", en: "Run the project live! Show one impressive success AND one edge case or limitation you discovered." } },
      { min: "10–20'", role: { hu: "Tóth István — Folyamat & Érthetőség", en: "István Tóth — Process & Clarity" }, desc: { hu: "Hogyan haladt a rutin? Mi okozta a legnagyobb elakadást? Érthető-e a projekt célja laikus szemmel is?", en: "How steady was the weekly rhythm? What caused the biggest frustration? Is the real-world value clear to a non-coder?" } },
      { min: "20–35'", role: { hu: "Nagy Gábor Dániel — Mély Technikai Stressz-teszt", en: "Gábor Dániel Nagy — Deep Technical Stress-Test" }, desc: { hu: "4 célzott szakmai kérdés, kód/matek mélyfúrás, architektúra-visszajelzés és következő szintű kihívás kijelölése.", en: "4 targeted technical probe questions, code/math deep dive, architecture critique, and setting the next stretch goal." } },
      { min: "35–40'", role: { hu: "Hármas Jóváhagyás & Szintlépés", en: "Triad Sign-Off & Level Up" }, desc: { hu: "Kapu átlépése (+500 XP), rövid írásos reflexió rögzítése, következő Felvonás megnyitása.", en: "Gate Pass (+500 XP), log brief takeaways, and unlock the next Act." } }
    ]
  },

  acts: [
    // =========================================================================
    // ACT 1
    // =========================================================================
    {
      id: "act1",
      num: 1,
      weeks: { hu: "1–2. hét", en: "Weeks 1–2" },
      tier: { hu: "Kezdő → Építő", en: "Beginner → Builder" },
      title: { hu: "I. Felvonás — Alapok & Fejlesztői Szupererők", en: "Act I — Foundations & Developer Superpowers" },
      subtitle: {
        hu: "Profi fejlesztői környezet, Python, Git/GitHub, algoritmikus gondolkodás és a $8-os ChatGPT Szókratészi használata — már az 1. héten élő saját weblappal és működő szoftverrel!",
        en: "Pro developer environment, Python, Git/GitHub, algorithmic thinking, and mastering the $8 ChatGPT plan as a Socratic tutor — shipping your first live web app in Week 1!"
      },
      quickWin: {
        hu: "45 perces első sikerélmény: Python telepítés + egy terminálos számkitaláló/stratégiai játék megírása ÉS feltöltése az első saját GitHub repódba.",
        en: "45-minute Quick Win: install Python + VS Code, build a playable CLI strategy game, and push your very first commit to GitHub."
      },
      quests: [
        {
          id: "q01", xp: 200, hours: "3–4 h", skills: ["python"],
          title: { hu: "1. Küldetés: Profi Műhely & Első Python Program", en: "Quest 1: Pro Workshop & First Python Program" },
          summary: {
            hu: "Állítsd be a VS Code + Python 3 + Git környezetet, és írj egy okos CLI játékot (pl. Optimális Mastermind vagy Nim AI-ellenféllel, amely statisztikát ment JSON-ba).",
            en: "Set up VS Code + Python 3 + Git, and build a clever CLI game (e.g., Optimal Mastermind or Nim with an unbeatable math-based bot that logs stats to JSON)."
          },
          tasks: [
            { hu: "Telepítsd a Python 3.12+, VS Code és Git eszközöket (mind 100% ingyenes).", en: "Install Python 3.12+, VS Code, and Git (all 100% free)." },
            { hu: "Állítsd be a ChatGPT ($8) „Custom Instructions” részét Szókratészi Tutor módba (soha ne adjon kész kódot magyarázat és kérdés nélkül!).", en: "Configure ChatGPT ($8) Custom Instructions into Socratic Tutor mode (never dump full code without asking you to reason first)." },
            { hu: "Írj meg egy futtatható Python CLI játékot (Nim vagy Mastermind) nyerő algoritmussal és JSON-statisztikával.", en: "Write a runnable Python CLI game (Nim or Mastermind) with a winning math strategy and JSON score history." },
            { hu: "Írj 3 automatikus `assert` tesztet a nyerő logikára.", en: "Write 3 automated `assert` unit tests verifying your winning logic." }
          ],
          deliverable: { hu: "Működő `game.py` + `test_game.py` tiszta kóddal és 3 átmenő teszttel.", en: "Runnable `game.py` + `test_game.py` with clean functions and 3 passing tests." },
          resources: [
            { label: "VS Code (Free)", url: "https://code.visualstudio.com/" },
            { label: "CS50P — Harvard Python (Free)", url: "https://cs50.harvard.edu/python/" },
            { label: "GitHub Student Pack (Free)", url: "https://education.github.com/pack" }
          ],
          prompt: {
            hu: "Te vagy a Szókratészi Python-mentorom. 11.-es gimnazista vagyok, szeretem a matekot. Egy Nim játékot írok Pythonban verhetetlen XOR-stratégiával. NE írd meg helyettem a teljes kódot! Először magyarázd el 5 mondatban a bináris XOR trükköt, majd kérdezz vissza, hogy jól értem-e, és csak lépésenként segíts a függvények tervezésében.",
            en: "You are my Socratic Python mentor. I am an 11th-grade student with strong math intuition. I am building a CLI Nim game with an unbeatable XOR strategy. Do NOT write the full code for me. First explain the binary XOR invariant in 5 sentences, ask me a check question, and guide me step-by-step."
          }
        },
        {
          id: "q02", xp: 250, hours: "3–4 h", skills: ["python", "ship"],
          title: { hu: "2. Küldetés: Git, GitHub & Élő Portfólió Oldal", en: "Quest 2: Git, GitHub & Your First Live Portfolio Site" },
          summary: {
            hu: "Tanuld meg a profi verziókezelést (commit, branch, PR) és publikáld az első saját, ingyenes GitHub Pages portfólió-oldaladat, ahová minden későbbi projekted felkerül.",
            en: "Master real version control (commits, branches, PRs) and publish your free GitHub Pages portfolio where every project in this course will live."
          },
          tasks: [
            { hu: "Hozz létre egy ingyenes GitHub fiókot (igényeld a GitHub Student Developer Pack-ot iskolai e-maillel vagy diákigazolvánnyal!).", en: "Create a free GitHub account (apply for the GitHub Student Developer Pack with your student ID!)." },
            { hu: "Töltsd fel az 1. Küldetés kódját egy `README.md`-vel (angolul, futtatási útmutatóval).", en: "Push Quest 1's code with a clean English `README.md` explaining how to run it." },
            { hu: "Készíts egy egyszerű, elegáns `index.html` portfólió-oldalt és kapcsold be a GitHub Pages-t (`https://<nev>.github.io`).", en: "Build a crisp `index.html` portfolio page and deploy it live via GitHub Pages (`https://<user>.github.io`)." },
            { hu: "Próbálj ki egy `git branch` -> módosítás -> `merge` munkafolyamatot.", en: "Practice a clean `git branch` -> commit -> `merge` workflow." }
          ],
          deliverable: { hu: "Élő, bárhonnan megnyitható GitHub Pages portfólió URL + az első publikus repó.", en: "Live public GitHub Pages portfolio URL + your first clean repository." },
          resources: [
            { label: "Learn Git Branching (Interactive)", url: "https://learngitbranching.js.org/" },
            { label: "GitHub Pages Quickstart", url: "https://pages.github.com/" }
          ],
          prompt: {
            hu: "Átnéznéd a mellékelt README.md szövegemet? Adj konkrét visszajelzést egy senior mérnök szemével: mi hiányzik belőle, mitől lesz profibb és tömörebb angolul? Ne írd át teljesen, hanem 5 pontos javítási listát adj!",
            en: "Review my README.md below as a senior software engineer. Give me 5 specific, actionable improvements to make it crisp and professional in English — point out flaws rather than rewriting it blindly."
          }
        },
        {
          id: "q03", xp: 300, hours: "4–5 h", skills: ["python", "math"],
          title: { hu: "3. Küldetés: Algoritmikus Gondolkodás & Project Euler", en: "Quest 3: Algorithmic Thinking & Project Euler" },
          summary: {
            hu: "Oldj meg 8 matematikai-informatikai kihívást (Project Euler 1–15 közül) úgy, hogy először brute-force megoldást írsz, majd Big-O elemzéssel 100× gyorsabbá optimalizálod!",
            en: "Solve 8 math-CS challenges from Project Euler (#1–#15) by first writing a brute-force solution and then optimizing it 100× using Big-O analysis and number theory."
          },
          tasks: [
            { hu: "Oldj meg 8 Project Euler feladatot önállóan Pythonban (pl. #1, #2, #3, #5, #7, #10, #12, #14).", en: "Solve 8 Project Euler problems in Python (e.g., #1, #2, #3, #5, #7, #10, #12, #14)." },
            { hu: "Mérd le `time.perf_counter()`-rel a lassú (O(n²)) és az optimalizált (pl. Eratoszthenész szitája, memoizálás) futásidőt!", en: "Benchmark naive vs. optimized solutions (e.g., Sieve of Eratosthenes, memoization) using `time.perf_counter()`." },
            { hu: "Írj egy 10 soros összehasonlító táblázatot a gyorsulási faktorokról.", en: "Create a concise Markdown table logging speedup factors and Big-O complexities." }
          ],
          deliverable: { hu: "`euler-lab` GitHub repó 8 megoldással + futásidő-összehasonlító benchmarkkal.", en: "`euler-lab` GitHub repo with 8 solutions + speedup benchmark table." },
          resources: [
            { label: "Project Euler (Free)", url: "https://projecteuler.net/" },
            { label: "Critical Thinking Academy (NGD)", url: "https://ngdgabi.github.io/critical-thinking-academy/" }
          ],
          prompt: {
            hu: "Megoldottam a Project Euler 10. feladatát (prímek összege 2 millió alatt), de 14 másodpercig fut. Itt a kódom: [KÓD]. Ne add meg a kész szitát — segíts kiszámolni a jelenlegi Big-O komplexitását, és adj egyetlen kulcs-utalást, hogyan gyorsíthatom 0.2 másodperc alá!",
            en: "I solved Project Euler #10 (sum of primes under 2M), but it takes 14 seconds. Here is my code: [CODE]. Don't write the sieve for me — help me derive my current Big-O complexity and give me ONE mathematical hint to drop it under 0.2s."
          }
        },
        {
          id: "q04", xp: 300, hours: "4–5 h", skills: ["python", "ship"],
          title: { hu: "4. Küldetés: Valódi Adatfeltáró Mini-App", en: "Quest 4: Real-World Data Explorer Mini-App" },
          summary: {
            hu: "Tölts le egy nyílt adathalmazt (pl. KSH, Eurostat, NASA exoplanéták vagy sportstatisztika), elemezd Pythonnal (`csv`/`pandas`/`matplotlib`), és generálj egy interaktív HTML jelentést.",
            en: "Download a real open dataset (Eurostat, NASA Exoplanets, climate, or sports stats), analyze it in Python, and generate a clean visual report you can show anyone."
          },
          tasks: [
            { hu: "Válassz egy téged valóban érdeklő ingyenes nyílt adathalmazt (Kaggle / Our World in Data / NASA).", en: "Pick an open dataset you genuinely care about (Kaggle / Our World in Data / NASA)." },
            { hu: "Fogalmazz meg 3 konkrét hipotézist, mielőtt ránézel az adatokra!", en: "Write down 3 concrete hypotheses BEFORE looking at the numbers." },
            { hu: "Írj Python szkriptet az adattisztításra, statisztikákra és 3 beszédes diagram generálására.", en: "Write a Python script to clean the data, compute summary stats, and generate 3 clear charts." },
            { hu: "Publikáld az eredményt a GitHub Pages portfóliódon!", en: "Publish the findings on your GitHub Pages portfolio!" }
          ],
          deliverable: { hu: "Reprodukálható adatfeltáró szkript + 3 grafikon + rövid angol összefoglaló a portfólión.", en: "Reproducible analysis script + 3 charts + short English write-up on your portfolio." },
          resources: [
            { label: "Our World in Data (Free CSVs)", url: "https://ourworldindata.org/" },
            { label: "NASA Exoplanet Archive", url: "https://exoplanetarchive.ipac.caltech.edu/" },
            { label: "Kaggle Datasets (Free)", url: "https://www.kaggle.com/datasets" }
          ],
          prompt: {
            hu: "Ezt a 3 hipotézist állítottam fel a [TÉMA] adathalmazra: [LISTA]. Kritizáld meg tudományos szemmel: melyik túl tág, hol lehet torzítás (selection bias) vagy hiányzó adat, és milyen 3 ábra bizonyítaná vagy cáfolná legtisztábban?",
            en: "Here are my 3 hypotheses for the [TOPIC] dataset: [LIST]. Critique them like a data scientist: which is too vague, where could selection bias or missing data mislead me, and what 3 visualizations would test them most honestly?"
          }
        }
      ],
      minorBreakthroughs: [
        {
          id: "m1_1", afterQuest: "q02", xp: 150,
          title: { hu: "Kis Áttörés 1.1: Az első élő weboldal & a ChatGPT-szabály", en: "Minor Breakthrough 1.1: First Live Website & The ChatGPT Rule" },
          plainBrief: {
            hu: "A fiad épp beüzemelt egy valódi szoftverfejlesztői műhelyt, megírta az első algoritmikus játékát, és feltette az internetre az első saját GitHub portfólió-oldalát.",
            en: "Your son just set up a real developer workflow, coded his first algorithmic game, and published his very first live GitHub Pages portfolio on the internet."
          },
          questions: [
            { hu: "„Mutasd meg a saját oldaladat a telefonon! Hogyan került fel oda a gépedről?”", en: "'Show me your live site on my phone! How did it get from your laptop onto the web?'" },
            { hu: "„Játszunk egy kört a Python játékoddal — miért nem tudlak megverni? El tudod magyarázni a trükköt 2 percben?”", en: "'Let's play one round of your Python game — why can't I beat the bot? Can you explain the trick in 2 minutes?'" },
            { hu: "„Hogyan állítottad be a ChatGPT-t, hogy tanítson, ne csak megírja helyetted a feladatot?”", en: "'How did you configure ChatGPT so it teaches you instead of doing the work for you?'" }
          ],
          greenFlags: { hu: "Büszkén mutatja meg a működő demót; érthetően elmagyarázza a Git „mentési pont” (commit) logikáját és a játék nyerő szabályát.", en: "Proudly runs the live demo; explains Git commits as 'save points' and clearly conveys the winning game trick without jargon." },
          redFlags: { hu: "Nem tudja, mit csinál egy-egy sor a saját kódjában, vagy nem hajlandó élőben átírni egy kiírt szöveget.", en: "Cannot explain what a block in his own code does, or hesitates to make a tiny live edit and re-run it." }
        },
        {
          id: "m1_2", afterQuest: "q04", xp: 150,
          title: { hu: "Kis Áttörés 1.2: 100× gyorsítás & valódi adatok", en: "Minor Breakthrough 1.2: 100× Speedup & Real-World Data" },
          plainBrief: {
            hu: "Megtapasztalta a különbséget a „valahogy működő” és a „matematikailag okos” kód között (Project Euler), majd valódi nyílt adatokból készített saját elemzést.",
            en: "He experienced the leap from 'code that works' to 'mathematically smart code' (Project Euler) and built an original analysis from real-world open data."
          },
          questions: [
            { hu: "„Melyik matek-feladatnál lepődtél meg legjobban, mennyit gyorsult a kódod? Mit csináltál másként?”", en: "'Which math problem gave you the biggest speedup surprise? What did you change?'" },
            { hu: "„A valódi adatoknál melyik hipotézised dőlt meg? Mi volt a legérdekesebb grafikonod?”", en: "'In your open dataset, which hypothesis turned out to be wrong? Show me your most surprising chart!'" },
            { hu: "„Mi volt az elmúlt két hét legfrusztrálóbb hibája, és mennyi idő után jöttél rá?”", en: "'What was the most frustrating bug of the last two weeks, and how did you finally track it down?'" }
          ],
          greenFlags: { hu: "Lelkesen mutatja a gyorsulás előtti/utáni időket; őszintén beszél arról, ha egy hipotézise megdőlt.", en: "Excitedly compares before/after runtimes; speaks honestly when real data disproved an initial guess." },
          redFlags: { hu: "Csak „mert a ChatGPT ezt írta” választ ad egy algoritmusra vagy diagramra.", en: "Answers 'because ChatGPT suggested it' without grasping why an algorithm is faster." }
        }
      ],
      majorBreakthrough: {
        id: "b1", xp: 500,
        bossTitle: { hu: "Főellenség #1: Élő Portfólió + Algoritmikus & Adat Mini-App", en: "Boss #1: Live Portfolio + Algorithmic & Data Mini-App" },
        spec: {
          hu: "Egy publikus GitHub repó + GitHub Pages oldal, amely összefogja a CLI játékot (tesztekkel), a 8 Project Euler benchmarkot és a valódi adathalmaz-elemzést tiszta angol dokumentációval.",
          en: "A clean public GitHub repo + live GitHub Pages site uniting your tested CLI game, 8 Project Euler benchmarks, and real-world data report with crisp English documentation."
        },
        demoChecklist: [
          { hu: "Élőben futtatod a `pytest` / `assert` teszteket nulla hibával", en: "Run all unit tests live with zero failures" },
          { hu: "Megnyitod az élő GitHub Pages portfóliót és bemutatod a 3 grafikont", en: "Open your live GitHub Pages portfolio and walk through all 3 charts" },
          { hu: "Bemutatsz egy valós `git log` előzményt (tiszta, apró commitok, nem egyetlen 'upload')", en: "Show a clean `git log` history (small meaningful commits, not one giant upload)" }
        ],
        istvanFocus: [
          { hu: "Mennyire vált természetes rutinná a heti 4–6 óra önálló munka az iskola mellett?", en: "How smoothly did 4–6 hours/week of independent study fit alongside 11th-grade schoolwork?" },
          { hu: "Érthető volt-e a 3 adatgrafikon tanulsága laikus szemmel is?", en: "Was the takeaway of the 3 data charts crystal clear even without a coding background?" }
        ],
        gaborProbes: [
          { hu: "Magyarázd el táblán/papíron a Big-O különbséget a két Project Euler megoldásod között — pontosan hol keletkezik a gyorsulás?", en: "Explain on paper the Big-O difference between your naive and optimized Project Euler solutions — where exactly does the speedup come from?" },
          { hu: "Ha a bemeneti CSV fájl 1000× nagyobb lenne (pl. 5 GB), hol akadna el a jelenlegi Python szkripted és hogyan írnád át streamelésre?", en: "If your input CSV were 1,000× larger (5 GB), where would your current Python script crash and how would you refactor it to stream?" },
          { hu: "Mutass egy hibát, amit a tesztjeid még NEM fognak meg — írjunk rá együtt egy új edge-case tesztet!", en: "Show one edge case your current tests do NOT catch — let's design a breaking test live." },
          { hu: "Milyen arányban használtad a ChatGPT-t gondolkodótársként vs. kódíróként? Mutass egy kedvenc beszélgetésedet!", en: "What ratio of your ChatGPT use was Socratic reasoning vs. code generation? Show one favorite dialogue." }
        ],
        gateCriteria: { hu: "Működő publikus URL + tiszta Git-történet + magabiztos magyarázat idegen segítség nélkül.", en: "Working public URL + clean Git history + confident live explanation without reading off ChatGPT." }
      },
      quiz: {
        q: { hu: "Miért veszélyes egyetlen nagy `git commit -m 'kesz'` ahelyett, hogy kis, tematikus commitokat készítenél?", en: "Why is one giant `git commit -m 'done'` bad practice compared to small, focused commits?" },
        opts: [
          { hu: "A GitHub letiltja a nagy commitokat 100 sor felett.", en: "GitHub blocks commits larger than 100 lines." },
          { hu: "Nem tudsz célzottan visszalépni, hibát izolálni (`git bisect`), és senki nem látja a gondolatmenetedet.", en: "You lose the ability to revert cleanly, isolate bugs (`git bisect`), and show your engineering thought process." },
          { hu: "A Python lassabban fut, ha kevés a commit.", en: "Python executes slower when a repo has fewer commits." }
        ],
        correct: 1,
        explain: { hu: "A tiszta, apró commitok a mérnöki naplód: bármikor visszagörgethetsz egy rossz ötletet anélkül, hogy elveszítenéd a jó részeket.", en: "Small atomic commits are your engineering lab notebook: you can undo a bad experiment without losing working progress." }
      }
    },

    // =========================================================================
    // ACT 2
    // =========================================================================
    {
      id: "act2",
      num: 2,
      weeks: { hu: "3–5. hét", en: "Weeks 3–5" },
      tier: { hu: "Építő → Matematikai Programozó", en: "Builder → Mathematical Coder" },
      title: { hu: "II. Felvonás — Kézzelfogható Matematika (Lineáris Algebra, Gradiens, Bayes)", en: "Act II — Math You Can Touch (Linear Algebra, Gradients, Bayes)" },
      subtitle: {
        hu: "Az MI lelke nem varázslat, hanem 3 matematikai ötlet: vektorok/mátrixok, deriváltak (gradiensek) és valószínűség. Mindhármat nulláról leprogramozod NumPy-ban!",
        en: "AI is not magic — it rests on 3 mathematical pillars: vectors/matrices, derivatives (gradients), and probability. You will code every single one from scratch in NumPy!"
      },
      quickWin: {
        hu: "30 perces sikerélmény: 25 sor NumPy kóddal megépítesz egy mini „szemantikus keresőt”, amely koszinusz-hasonlósággal megtalálja a leginkább rokon mondatokat!",
        en: "30-minute Quick Win: build a 25-line NumPy mini search engine that ranks related sentences by cosine similarity!"
      },
      quests: [
        {
          id: "q05", xp: 300, hours: "4–5 h", skills: ["math", "python"],
          title: { hu: "5. Küldetés: Vektorok, Skaláris Szorzat & Mini Keresőmotor", en: "Quest 5: Vectors, Dot Products & Mini Search Engine" },
          summary: {
            hu: "Nézd meg a 3Blue1Brown első 4 lineáris algebra videóját, majd építs TF-IDF + koszinusz-hasonlóság alapú keresőmotort tisztán NumPy-val (nulla külső ML könyvtár!).",
            en: "Watch 3Blue1Brown's first 4 Essence of Linear Algebra episodes, then build a TF-IDF + cosine-similarity search engine in pure NumPy (zero ML libraries!)."
          },
          tasks: [
            { hu: "Nézd meg a 3Blue1Brown: Essence of Linear Algebra (Ch. 1–4, 9 — Dot Products) videóit angolul.", en: "Watch 3Blue1Brown: Essence of Linear Algebra (Ch. 1–4 & Ch. 9 Dot Products)." },
            { hu: "Implementáld NumPy-ban a skaláris szorzatot, euklideszi normát és koszinusz-hasonlóságot egyetlen mátrixszorzással.", en: "Implement dot product, L2 norm, and batch cosine similarity using a single NumPy matrix multiplication." },
            { hu: "Indexelj 50+ rövid cikket/jegyzetet (pl. kedvenc Wikipedia szócikkek), és tesztelj 5 keresőkifejezést!", en: "Index 50+ short paragraphs (e.g., favorite Wikipedia excerpts) and test 5 queries." }
          ],
          deliverable: { hu: "Működő `mini_search.py` NumPy keresőmotor + 2D szórásdiagram a vektorokról.", en: "Working `mini_search.py` pure-NumPy search engine + 2D vector visualization." },
          resources: [
            { label: "3Blue1Brown Linear Algebra (Free)", url: "https://www.3blue1brown.com/topics/linear-algebra" },
            { label: "NumPy Quickstart (Free)", url: "https://numpy.org/doc/stable/user/quickstart.html" }
          ],
          prompt: {
            hu: "Miért használunk koszinusz-hasonlóságot euklideszi távolság helyett szövegvektoroknál? Magyarázd el egy 2D geometriai példával (hosszú vs. rövid dokumentum), majd adj egy 3 szavas mini-feladatot, amin kézzel kiszámolhatom!",
            en: "Why do search engines prefer cosine similarity over Euclidean distance for text vectors? Explain with a 2D geometric example (short vs. long document), then give me a tiny 3-word calculation to solve by hand."
          }
        },
        {
          id: "q06", xp: 300, hours: "4–5 h", skills: ["math", "python"],
          title: { hu: "6. Küldetés: Mátrixok mint Tértranszformációk & Képtömörítés (SVD)", en: "Quest 6: Matrices as Transformations & Image Compression (SVD)" },
          summary: {
            hu: "Készíts egy képmódosító és SVD (szingulárisérték-felbontás) tömörítő programot: nézd meg élőben, hogyan marad felismerhető egy fotó a mátrixadatok mindössze 5%-ával!",
            en: "Build an image transformer and SVD (Singular Value Decomposition) compressor: watch a real photograph remain recognizable using only 5% of its matrix data!"
          },
          tasks: [
            { hu: "Tölts be egy saját fotót NumPy tömbként, és írj mátrix-forgatást / nyírást (shear) kézzel.", en: "Load a photo into a NumPy array and apply 2D rotation/shear matrices." },
            { hu: "Futtass `np.linalg.svd`-t a képen, és rekonstruáld `k = 5, 20, 50, 100` szinguláris értékkel.", en: "Run `np.linalg.svd` on the image and reconstruct it with `k = 5, 20, 50, 100` singular values." },
            { hu: "Számold ki pontosan a tömörítési arányt és a négyzetes hibát (MSE) minden `k`-ra!", en: "Compute the exact compression ratio and reconstruction MSE for each `k`." }
          ],
          deliverable: { hu: "Összehasonlító képsorozat (`k=5..100`) + tömörítési görbe grafikon.", en: "Side-by-side image strip (`k=5..100`) + compression vs. error curve." },
          resources: [
            { label: "3Blue1Brown Matrices & Determinants", url: "https://www.3blue1brown.com/lessons/linear-transformations" },
            { label: "Model Workshop — LLM Math (NGD)", url: "https://ngdgabi.github.io/ngd-study-academy/model-workshop/" }
          ],
          prompt: {
            hu: "A gimiben még nem tanultuk az SVD-t (szingulárisérték-felbontást). Magyarázd el vizuálisan, mit jelent az A = U Σ Vᵀ egy képmátrixnál, és miért működik ez alapelvként a modern LoRA LLM-finomhangolásnál is!",
            en: "We haven't covered SVD in high school yet. Explain A = U Σ Vᵀ visually for an image matrix, and connect it to why low-rank matrices power modern LoRA fine-tuning of LLMs!"
          }
        },
        {
          id: "q07", xp: 350, hours: "5 h", skills: ["math", "ml"],
          title: { hu: "7. Küldetés: Gradiensereszés-Verseny (SGD vs. Momentum vs. Adam)", en: "Quest 7: Gradient Descent Race (SGD vs. Momentum vs. Adam)" },
          summary: {
            hu: "Programozz le numerikus és analitikus gradienseket, majd rendezz 2D optimalizálási versenyt a Rosenbrock-banánfüggvényen: melyik optimalizáló találja meg leghamarabb a völgy alját?",
            en: "Code numerical and analytical gradients, then stage a 2D optimization race on the infamous Rosenbrock valley: which optimizer reaches the minimum first?"
          },
          tasks: [
            { hu: "Próbáld ki a szimulátorokat az ingyenes NGD Optimization Bible Academy oldalán (1–4. fejezet)!", en: "Explore the live simulators on the free NGD Optimization Bible Academy (Chapters 1–4)!" },
            { hu: "Írd meg nulláról NumPy-ban az SGD, a Momentum és az Adam lépésszabályt.", en: "Implement SGD, Momentum, and Adam update rules from scratch in NumPy." },
            { hu: "Rajzold ki egy közös kontúrtérképre mindhárom optimalizáló útvonalát és a tanulási ráta hatását (túl kicsi vs. szétrobbanó!).", en: "Plot all three trajectories on a shared contour map and demonstrate learning-rate failure (too small vs. exploding)." }
          ],
          deliverable: { hu: "Animált vagy többpaneles kontúrtérkép + rövid elemzés, miért veri az Adam a sima SGD-t.", en: "Contour-map trajectory comparison + concise analysis of why Momentum/Adam beat plain SGD." },
          resources: [
            { label: "NGD Optimization Bible Academy (Free)", url: "https://ngdgabi.github.io/ngd-study-academy/optimization-bible/" },
            { label: "3Blue1Brown Essence of Calculus", url: "https://www.3blue1brown.com/topics/calculus" }
          ],
          prompt: {
            hu: "Kézzel szeretném levezetni a Rosenbrock-függvény f(x,y) = (1-x)² + 100(y-x²)² parciális deriváltjait, majd ellenőrizni véges differenciával ((f(x+h)-f(x-h))/2h). Ellenőrizd a levezetésemet: [SAJÁT LEVEZETÉS], és mutass rá, ha előjel- vagy láncszabály-hibát ejtettem!",
            en: "I derived the partial derivatives of the Rosenbrock function f(x,y) = (1-x)² + 100(y-x²)² by hand: [MY DERIVATION]. Check my chain rule step-by-step and tell me how to verify it numerically with central differences."
          }
        },
        {
          id: "q08", xp: 350, hours: "4–5 h", skills: ["math", "ml"],
          title: { hu: "8. Küldetés: Bayes-tétel, Monte Carlo & Saját Spamszűrő", en: "Quest 8: Bayes' Theorem, Monte Carlo & From-Scratch Spam Filter" },
          summary: {
            hu: "Szimuláld a Monty Hall problémát és a π becslést Monte Carlo-val, majd építs egy valódi Naive Bayes spamszűrőt (Laplace-simítással és log-valószínűségekkel) külső könyvtár nélkül!",
            en: "Simulate Monty Hall and π estimation with Monte Carlo, then build a genuine Naive Bayes spam classifier (with Laplace smoothing and log-probabilities) from zero!"
          },
          tasks: [
            { hu: "Írj 20 soros Monte Carlo szimulációt a Monty Hall paradoxonra (100 000 menet).", en: "Write a 20-line Monte Carlo simulation proving the Monty Hall paradox (100,000 trials)." },
            { hu: "Építs Naive Bayes szövegosztályozót a klasszikus SMS Spam Collection adathalmazon (ingyenes, 5 574 SMS).", en: "Build a pure-Python Naive Bayes classifier on the classic SMS Spam Collection (free, 5,574 messages)." },
            { hu: "Használj `math.log()` összeadást a numerikus alulcsordulás (underflow) elkerülésére, és mérd le a pontosságot (precision/recall)!", en: "Use log-probabilities (`math.log`) to avoid floating-point underflow, and measure precision & recall!" }
          ],
          deliverable: { hu: "Működő `bayes_spam.py` (>95% pontossággal!) + a 10 „leginkább spam” és 10 „leginkább normális” szó listája.", en: "Working `bayes_spam.py` (>95% accuracy!) + top 10 most-spammy and least-spammy words discovered." },
          resources: [
            { label: "3Blue1Brown Bayes' Theorem", url: "https://www.3blue1brown.com/lessons/bayes-theorem" },
            { label: "SMS Spam Dataset (UCI / Free)", url: "https://archive.ics.uci.edu/dataset/228/sms+spam+collection" },
            { label: "NGD Game Theory Bible (Free)", url: "https://ngdgabi.github.io/ngd-study-academy/game-theory-bible/" }
          ],
          prompt: {
            hu: "Miért omlik össze a sima szorzás (P(w1)*P(w2)*...*P(w50)) Python float64-ben egy hosszú e-mailnél, és miért oldja meg ezt a logaritmus + Laplace-simítás? Adj egy apró számpéldát, amit fejben is követhetek!",
            en: "Why does multiplying 50 word probabilities underflow to 0.0 in Python float64, and how do log-probabilities plus Laplace smoothing fix both underflow and unseen words? Show a tiny numerical example."
          }
        }
      ],
      minorBreakthroughs: [
        {
          id: "m2_1", afterQuest: "q06", xp: 150,
          title: { hu: "Kis Áttörés 2.1: A láthatatlan fotótömörítés és a vektor-térkép", en: "Minor Breakthrough 2.1: Magic Photo Compression & Vector Maps" },
          plainBrief: {
            hu: "A fiad megtanulta, hogyan „látják” a gépek a szavakat és a képeket számok táblázataként (vektorok és mátrixok), és megmutatta, hogyan lehet egy fotó 90%-át eldobni úgy, hogy mégis felismerhető marad.",
            en: "Your son learned how computers 'see' text and images as grids of numbers (vectors and matrices), and compressed a real photo by 90% using pure linear algebra."
          },
          questions: [
            { hu: "„Mutasd meg a saját fotód tömörített verzióit! Melyik ponton válik felismerhetővé, és miért működik ez?”", en: "'Show me the compressed versions of your photo! At what point does it become recognizable, and why?'" },
            { hu: "„Hogyan tudja a saját keresőd megmondani, hogy két mondat hasonló témáról szól, ha nem is ért magyarul vagy angolul?”", en: "'How can your mini search engine tell two sentences are related if it doesn't actually understand language?'" },
            { hu: "„Hol találkozol ezzel az iskolai matekban — mi új ahhoz képest?”", en: "'Where does this connect to 11th-grade school math, and what felt brand new?'" }
          ],
          greenFlags: { hu: "Vizuálisan megmutatja a képeket; „irányok és szögek” metaforával magyarázza el a vektorokat.", en: "Shows the images visually; explains vectors using arrows, directions, and angles rather than memorizing formulas." },
          redFlags: { hu: "Nem tudja megmondani, mi a különbség egy vektor hossza és iránya között.", en: "Cannot distinguish between a vector's length and its direction." }
        },
        {
          id: "m2_2", afterQuest: "q08", xp: 150,
          title: { hu: "Kis Áttörés 2.2: Miért veri a Bayes-matek a megérzést?", en: "Minor Breakthrough 2.2: Why Bayes Beats Gut Feeling" },
          plainBrief: {
            hu: "Megépített egy 95%+ pontosságú spamszűrőt külső MI-könyvtár nélkül, és látta, hogyan keresnek minimumot az optimalizáló algoritmusok (mint egy síelő a ködben).",
            en: "He built a 95%+ accurate spam filter with zero ML libraries and watched gradient optimizers find the bottom of a foggy mathematical valley."
          },
          questions: [
            { hu: "„Írjunk be együtt 2 kamu spamszöveget és 2 normális üzenetet a szűrődbe — eltalálja?”", en: "'Let's type 2 fake spam messages and 2 normal texts into your filter right now — does it catch them?'" },
            { hu: "„Melyik volt az a szó, ami a leginkább 'spam-gyanús' lett a gép szerint, és meglepett-e?”", en: "'Which word turned out to be the strongest spam signal, and did any word surprise you?'" },
            { hu: "„Ha egy bekötött szemű síelő akar lejutni a völgy aljára, mit csinál másként a Momentum, mint a sima lépkedés?”", en: "'If a blindfolded skier wants to reach the bottom of a valley, how does Momentum differ from plain steps?'" }
          ],
          greenFlags: { hu: "Élőben teszteli veled a spamszűrőt, és mosolyogva elmagyarázza a „síelő lendülete” (Momentum) hasonlatot.", en: "Runs live test messages with you and easily explains the 'skier with momentum' intuition." },
          redFlags: { hu: "Csak elméletben mondja, hogy 96%-os, de nem hajlandó élő saját mondattal kipróbálni.", en: "Quotes a 96% number without testing live inputs or explaining false positives." }
        }
      ],
      majorBreakthrough: {
        id: "b2", xp: 500,
        bossTitle: { hu: "Főellenség #2: „Kézzelfogható Matek” Interaktív Mini-Motor", en: "Boss #2: 'Math You Can Touch' Pure-NumPy Mini-Engine" },
        spec: {
          hu: "Egyetlen letisztult, reprodukálható Colab notebook / GitHub repó, amely egyesíti a NumPy keresőmotort, az SVD fotótömörítőt, az SGD/Momentum/Adam kontúrversenyt és a Naive Bayes spamszűrőt — 0 db scikit-learn/PyTorch importtal!",
          en: "One clean, reproducible Colab notebook + GitHub repo unifying your NumPy search engine, SVD image compressor, SGD/Momentum/Adam contour race, and Naive Bayes spam filter — with ZERO scikit-learn or PyTorch imports!"
        },
        demoChecklist: [
          { hu: "Élő SVD tömörítés egy új képen + tömörítési arány leolvasása", en: "Run live SVD compression on a fresh image and read out the compression ratio" },
          { hu: "Élő spamszűrő-teszt Gábor Dániel és István által diktált trükkös mondatokkal", en: "Live spam-filter test with tricky adversarial sentences invented by István & Gábor Dániel" },
          { hu: "Kézzel felírt gradiens + numerikus ellenőrzés bemutatása", en: "Walk through one hand-derived gradient and its numerical verification" }
        ],
        istvanFocus: [
          { hu: "Érzed-e, hogy a gimis matek most először „életre kelt” és értelmet nyert?", en: "Does school math feel noticeably more alive and purposeful now?" },
          { hu: "Melyik vizuális kísérletre vagy a legbüszkébb az eddigiek közül?", en: "Which visual experiment are you proudest to show off?" }
        ],
        gaborProbes: [
          { hu: "Mi történik a Naive Bayes spamszűrőddel, ha valaki „adversarial” támadást csinál (pl. 100 jó szót ír egy spam végére)? Miért hibázik a függetlenségi feltételezés?", en: "What happens to your Naive Bayes filter under an adversarial attack (appending 100 benign words to spam)? Where does the conditional independence assumption break?" },
          { hu: "Az SVD felbontásnál hogyan választanád meg automatikusan a `k` rangot úgy, hogy a kép „energiájának” (Frobenius-norma²) pontosan 95%-át megtartsd?", en: "In SVD, how would you automatically choose rank `k` to preserve exactly 95% of the matrix's energy (squared Frobenius norm)?" },
          { hu: "Miért leng ki (oszcillál) az SGD egy keskeny, meredek falú völgyben (rossz kondíciószám), és hogyan korrigálja ezt az Adam adaptív nevezője?", en: "Why does plain SGD oscillate across a narrow steep canyon (high condition number), and how does Adam's adaptive denominator dampen that?" },
          { hu: "Ha a keresőmotorod 100 000 dokumentumot kapna, miért lenne lassú a teljes mátrixszorzás, és mi az ANN (közelítő legközelebbi szomszéd) alapötlete?", en: "If your search engine grew to 100,000 documents, why would brute-force matrix multiplication get slow, and what is the core idea of ANN search?" }
        ],
        gateCriteria: { hu: "Mind a 4 NumPy-motor nulláról fut + magabiztos geometriai és valószínűségi intuíció.", en: "All 4 pure-NumPy engines run cleanly + solid geometric and probabilistic intuition." }
      },
      quiz: {
        q: { hu: "Miért használunk Laplace-simítást (+1 számláló) a Naive Bayes spamszűrőben?", en: "Why do we apply Laplace smoothing (+1 count) in a Naive Bayes spam classifier?" },
        opts: [
          { hu: "Hogy egyetlen, a tanítóadatban még sosem látott szó ne nullázza le (0%) a teljes üzenet valószínűségét.", en: "So a single word never seen in training does not multiply the entire message's probability to 0%." },
          { hu: "Hogy kétszer gyorsabban fusson a Python ciklus.", en: "To make Python loops run twice as fast." },
          { hu: "Hogy kiszűrje a számjegyeket az SMS-ből.", en: "To strip digits out of SMS messages." }
        ],
        correct: 0,
        explain: { hu: "Ha egy szó gyakorisága 0, a szorzat 0 (logaritmusnál `-inf`) lenne; a +1 simítás megakadályozza ezt az összeomlást.", en: "A zero frequency yields 0 probability (or `-inf` in log space); +1 smoothing guarantees every unseen word gets a tiny non-zero probability." }
      }
    },

    // =========================================================================
    // ACT 3
    // =========================================================================
    {
      id: "act3",
      num: 3,
      weeks: { hu: "6–8. hét", en: "Weeks 6–8" },
      tier: { hu: "Matematikai Programozó → ML Gyakorló", en: "Math Coder → ML Practitioner" },
      title: { hu: "III. Felvonás — Klasszikus Gépi Tanulás & Tudományos Adatfegyelem", en: "Act III — Classical Machine Learning & Scientific Rigor" },
      subtitle: {
        hu: "Mielőtt mély neurális hálókat építesz, tanuld meg a legfontosabb profi titkot: táblázatos adatokon a jó validáció, a feature engineering és a gradiens-boostolt fák (XGBoost/LightGBM) gyakran verik a mélytanulást!",
        en: "Before deep neural networks, learn the #1 pro secret: on tabular data, rock-solid validation, feature engineering, and gradient-boosted trees (XGBoost/LightGBM) regularly beat deep learning!"
      },
      quickWin: {
        hu: "45 perces sikerélmény: Az első hivatalos, validált Kaggle-beküldésed feltöltése és helyezésed megjelenése a ranglistán (100% ingyen)!",
        en: "45-minute Quick Win: submit your first validated Kaggle prediction and see your name appear on a real leaderboard (100% free)!"
      },
      quests: [
        {
          id: "q09", xp: 350, hours: "4–5 h", skills: ["ml", "math"],
          title: { hu: "9. Küldetés: Lineáris & Logisztikus Regresszió Nulláról", en: "Quest 9: Linear & Logistic Regression from Scratch" },
          summary: {
            hu: "Implementáld a lineáris regressziót (MSE loss) és a logisztikus regressziót (szigmoid + bináris keresztentrópia) NumPy-ban, majd vesd össze az eredményt a `scikit-learn` megoldásával 4 tizedesjegyig!",
            en: "Code linear regression (MSE) and logistic regression (sigmoid + binary cross-entropy) in NumPy, then verify your weights match `scikit-learn` to 4 decimal places!"
          },
          tasks: [
            { hu: "Írd meg a `fit()` és `predict_proba()` metódusokat kizárólag NumPy gradiensereszéssel.", en: "Implement `fit()` and `predict_proba()` using pure NumPy gradient descent." },
            { hu: "Vess össze minden súlyt a `sklearn.linear_model.LogisticRegression` (L2 nélkül) súlyaival — egyezzenek!", en: "Compare every learned weight against `sklearn.linear_model.LogisticRegression` (unregularized) — verify they match!" },
            { hu: "Rajzold ki a 2D döntési határt (decision boundary) egy osztályozási feladaton.", en: "Plot the 2D decision boundary on a binary classification dataset." }
          ],
          deliverable: { hu: "`scratch_logreg.py` + egyezés-igazoló teszt (`np.allclose`) a scikit-learn ellen.", en: "`scratch_logreg.py` + automated `np.allclose` parity test against scikit-learn." },
          resources: [
            { label: "NGD Neuron Workshop Mod 1–3 (Free)", url: "https://ngdgabi.github.io/ngd-study-academy/neuron-workshop/index.en.html" },
            { label: "Scikit-Learn User Guide (Free)", url: "https://scikit-learn.org/stable/user_guide.html" }
          ],
          prompt: {
            hu: "Miért használunk keresztentrópia (log-loss) hibafüggvényt logisztikus regressziónál az MSE helyett? Mutasd meg a gradiens képletén, miért lesz a log-loss konvex és miért egyszerűsödik le elegánsan `(y_hat - y) * x`-re!",
            en: "Why does logistic regression use binary cross-entropy instead of MSE? Show through the gradient why log-loss is convex and magically simplifies to `(y_hat - y) * x`!"
          }
        },
        {
          id: "q10", xp: 350, hours: "4–5 h", skills: ["ml", "math"],
          title: { hu: "10. Küldetés: A Túlillesztés (Overfitting) Csapdája & Keresztvalidáció", en: "Quest 10: The Overfitting Trap & Cross-Validation Lab" },
          summary: {
            hu: "Építs szándékosan egy „hazug” modellt (adatszivárgással — data leakage!), majd leplezd le 5-szörös keresztvalidációval, regularizációval (Ridge/Lasso) és tanulási görbékkel.",
            en: "Deliberately build a 'lying' model with data leakage, then catch it red-handed using 5-fold cross-validation, L1/L2 regularization, and learning curves."
          },
          tasks: [
            { hu: "Demonstráld a klasszikus hibát: mi történik, ha a `StandardScaler`-t a train/test szétválasztás ELŐTT futtatod (data leakage)?", en: "Demonstrate classic data leakage: scaling BEFORE splitting train/test vs. properly inside a `Pipeline`." },
            { hu: "Vess össze 1., 3. és 15. fokú polinom-regressziót zajos adatokon (Bias–Variance kompromisszum görbe).", en: "Compare degree 1, 3, and 15 polynomial fits on noisy data to visualize the Bias–Variance tradeoff." },
            { hu: "Mérd össze a L2 (Ridge) és L1 (Lasso) regularizáció hatását a súlyok nagyságára.", en: "Compare L2 (Ridge) vs. L1 (Lasso) regularization on learned weights." }
          ],
          deliverable: { hu: "Interaktív Bias–Variance & Data Leakage labor notebook (`overfitting_lab.ipynb`).", en: "Bias–Variance & Data Leakage demonstration notebook (`overfitting_lab.ipynb`)." },
          resources: [
            { label: "NGD Neuron Workshop Mod 7–9 (Free)", url: "https://ngdgabi.github.io/ngd-study-academy/neuron-workshop/index.en.html#m08" },
            { label: "Kaggle Learn: Intro to ML (Free)", url: "https://www.kaggle.com/learn/intro-to-machine-learning" }
          ],
          prompt: {
            hu: "Írj nekem 3 ravasz, valós életből vett „data leakage” (adatszivárgás) esettanulmányt (pl. kórházi diagnózis, banki csalás, tőzsdei árfolyam), és kérdezd meg tőlem, hol a csapda — csak a tippem után áruld el a megoldást!",
            en: "Give me 3 sneaky real-world data leakage scenarios (medical diagnosis, credit fraud, stock prediction) and quiz me to spot the leak — reveal the answer only after my guess!"
          }
        },
        {
          id: "q11", xp: 400, hours: "5–6 h", skills: ["ml", "python"],
          title: { hu: "11. Küldetés: Döntési Fák, Random Forest & XGBoost a Kaggle-ön", en: "Quest 11: Decision Trees, Random Forests & XGBoost on Kaggle" },
          summary: {
            hu: "Indulj egy ingyenes Kaggle versenyen (pl. Spaceship Titanic vagy House Prices): építs tiszta baseline-t, hozz létre 5 okos új jellemzőt (feature engineering), és versenyeztesd a modelleket!",
            en: "Enter a free Kaggle competition (e.g., Spaceship Titanic or House Prices): build a clean baseline, engineer 5 clever new features, and benchmark Logistic Regression vs. Random Forest vs. XGBoost/LightGBM."
          },
          tasks: [
            { hu: "Regisztrálj ingyenes Kaggle fiókot (heti 30 óra ingyen GPU jár hozzá!).", en: "Create a free Kaggle account (includes 30h/week free GPU!)." },
            { hu: "Építs kőkemény 5-fold CV baseline-t logisztikus regresszióval/Ridge-dzsel.", en: "Build a rock-solid 5-fold CV baseline with Logistic/Ridge regression." },
            { hu: "Tervezz 5 hipotézis-alapú új feature-t, és csak azokat tartsd meg, amelyek bizonyítottan javítják a CV pontszámot!", en: "Engineer 5 hypothesis-driven features and keep ONLY those that provably improve CV score." },
            { hu: "Versenyeztesd a Random Forest, LightGBM és XGBoost modelleket, és töltsd fel a beküldésedet!", en: "Benchmark Random Forest, LightGBM, and XGBoost, and submit your best entry." }
          ],
          deliverable: { hu: "Hivatalos Kaggle beküldés + kísérleti napló (táblázat: minden ötlet -> CV változás).", en: "Live Kaggle submission + experiment log table (every hypothesis -> CV delta)." },
          resources: [
            { label: "Kaggle Spaceship Titanic (Free)", url: "https://www.kaggle.com/competitions/spaceship-titanic" },
            { label: "Kaggle Intermediate ML (Free)", url: "https://www.kaggle.com/learn/intermediate-machine-learning" }
          ],
          prompt: {
            hu: "Itt a Kaggle kísérleti naplóm 4 lépése: [TÁBLÁZAT]. A 3. feature-öm javította a training score-t, de rontotta az 5-fold CV-t. Segíts diagnosztizálni, miért történt ez, és adj 3 ötletet domain-alapú feature engineeringre!",
            en: "Here is my 4-step Kaggle experiment log: [TABLE]. Feature #3 boosted training score but hurt 5-fold CV. Help me diagnose why and brainstorm 3 domain-grounded feature ideas."
          }
        },
        {
          id: "q12", xp: 350, hours: "4 h", skills: ["ml", "ship"],
          title: { hu: "12. Küldetés: Hibaelemzés & Modell-Értelmezhetőség (SHAP / ROC-AUC)", en: "Quest 12: Error Analysis & Model Interpretability (SHAP / ROC-AUC)" },
          summary: {
            hu: "A profi ML-mérnök nem a pontosságot ünnepli, hanem a 10 legrosszabb tévedést vizsgálja meg! Elemezd a konfúziós mátrixot, a ROC/PR görbét és a SHAP feature-fontosságot.",
            en: "Pro ML engineers don't stop at accuracy — they dissect the 10 worst mistakes! Master confusion matrices, ROC vs. PR curves, calibration, and SHAP feature attributions."
          },
          tasks: [
            { hu: "Készíts teljes értékelő panelt: Konfúziós mátrix, ROC-AUC, Precision-Recall görbe és küszöbérték-hangolás.", en: "Build a full evaluation dashboard: Confusion Matrix, ROC-AUC, Precision–Recall curve, and threshold tuning." },
            { hu: "Futtass SHAP elemzést (`shap.TreeExplainer`) az XGBoost/LightGBM modelledre, és értelmezz 3 egyedi előrejelzést.", en: "Run SHAP (`shap.TreeExplainer`) on your tree model and explain 3 individual predictions." },
            { hu: "Listázd a modell 10 legnagyobb magabiztossággal elkövetett hibáját, és írd le, emberként miért tévedett a gép!", en: "Inspect the 10 highest-confidence errors and write down a human diagnosis of why the model failed." }
          ],
          deliverable: { hu: "1 oldalas „Post-Mortem & Error Analysis” jelentés ábrákkal.", en: "1-page Error Analysis & SHAP Interpretability report with figures." },
          resources: [
            { label: "NGD Neuron Workshop Mod 9 & 11 (Free)", url: "https://ngdgabi.github.io/ngd-study-academy/neuron-workshop/index.en.html#m09" },
            { label: "SHAP Documentation (Free)", url: "https://shap.readthedocs.io/" }
          ],
          prompt: {
            hu: "Egy ritka betegség szűrésénél a betegek aránya 1%. A modellem 99%-os pontosságot (accuracy) ért el úgy, hogy mindenkire „egészséges”-t mond. Kérdezz ki arról, hogyan állítsam be a Precision/Recall és a PR-AUC metrikát, és milyen döntési küszöböt válasszak!",
            en: "For a rare 1% disease screening task, my model gets 99% accuracy by predicting 'healthy' for everyone. Quiz me on Precision/Recall, PR-AUC, and how to pick the operating threshold when false negatives cost 20× more than false positives."
          }
        }
      ],
      minorBreakthroughs: [
        {
          id: "m3_1", afterQuest: "q10", xp: 150,
          title: { hu: "Kis Áttörés 3.1: A magolás (Overfitting) vs. valódi megértés", en: "Minor Breakthrough 3.1: Memorizing vs. Understanding (Overfitting)" },
          plainBrief: {
            hu: "A fiad leprogramozta a két legalapvetőbb prediktív modellt nulláról, és bebizonyította kísérlettel, hogyan tud egy MI „bemagolni” egy feladatsort úgy, hogy közben az érettségin megbukna.",
            en: "Your son coded classical regression models from scratch and proved experimentally how an AI can 'memorize' practice tests while failing on unseen exams (overfitting)."
          },
          questions: [
            { hu: "„Hogyan magyaráznád el az overfittinget egy érettségire készülő diák példáján?”", en: "'How would you explain overfitting using the analogy of a student preparing for final exams?'" },
            { hu: "„Mi az az 'adatszivárgás' (data leakage), amivel szándékosan elrontottad a modelledet? Miért esnek bele még profik is?”", en: "'What was the data leakage bug you deliberately created, and why do even experienced engineers fall for it?'" },
            { hu: "„Tényleg pontosan ugyanazt a számot adta ki a saját kódod, mint a nagy ipari könyvtár?”", en: "'Did your from-scratch code really match the professional library to 4 decimal places?'" }
          ],
          greenFlags: { hu: "Kristálytiszta iskolai/hétköznapi hasonlatot mond az overfittingre és a keresztvalidációra.", en: "Gives crystal-clear real-life analogies for overfitting and cross-validation." },
          redFlags: { hu: "Összekeveri a tanító- és teszthalmaz szerepét.", en: "Confuses training error with validation/test error." }
        },
        {
          id: "m3_2", afterQuest: "q12", xp: 150,
          title: { hu: "Kis Áttörés 3.2: Első Kaggle-verseny & A gép hibáinak leleplezése", en: "Minor Breakthrough 3.2: First Kaggle Leaderboard & Catching AI Mistakes" },
          plainBrief: {
            hu: "Feltöltötte az első valódi gépi tanulási megoldását egy nemzetközi versenyre (Kaggle), majd megvizsgálta, pontosan MIÉRT tévedett a saját algoritmusa.",
            en: "He submitted his first real ML pipeline to an international Kaggle competition and ran an honest forensic audit of where his own model made mistakes."
          },
          questions: [
            { hu: "„Mutasd meg a Kaggle ranglistádat és a kísérleti naplódat — melyik saját ötleted dobta meg legjobban az eredményt?”", en: "'Show me your Kaggle submission and experiment log — which of your own feature ideas moved the needle most?'" },
            { hu: "„Mutass egy esetet, ahol a gép nagyon magabiztos volt, mégis nagyot tévedett!”", en: "'Show me one example where your model was super confident — and completely wrong!'" },
            { hu: "„Ha ez a modell egy banki hitelbírálatnál működne, miben bíznál meg benne, és miben nem?”", en: "'If this model made real-world banking or medical decisions, what would you trust and what would worry you?'" }
          ],
          greenFlags: { hu: "Kritikusan, tudományos alázattal elemzi a saját modellje gyengeségeit (nem csak a magas százalékot mutogatja).", en: "Critically analyzes his model's weaknesses with scientific humility rather than boasting about one headline score." },
          redFlags: { hu: "Csak vakon futtatott egy publikus Kaggle notebookot saját kísérleti napló nélkül.", en: "Just copied a public Kaggle notebook without an original experiment log." }
        }
      ],
      majorBreakthrough: {
        id: "b3", xp: 500,
        bossTitle: { hu: "Főellenség #3: Teljes, Reprodukálható ML Predikciós Pipeline", en: "Boss #3: End-to-End Reproducible ML Prediction Pipeline" },
        spec: {
          hu: "Komplett, szivárgásmentes `scikit-learn` + `XGBoost/LightGBM` predikciós projekt valós adaton: EDA, 5-fold CV, kísérleti napló, SHAP értelmezhetőség és őszinte hibaelemzés GitHubon.",
          en: "A leak-free, reproducible ML pipeline on a real dataset: EDA, 5-fold CV, hypothesis-driven feature engineering log, SHAP explainability, and honest failure post-mortem on GitHub."
        },
        demoChecklist: [
          { hu: "Bemutatod a kísérleti táblázatot: Baseline -> Feature Engineering -> Tuning -> Final CV", en: "Walk through your experiment table: Baseline -> Feature Engineering -> Tuning -> Final CV" },
          { hu: "Élőben lefuttatsz egy SHAP waterfall ábrát egy konkrét adatsorra", en: "Generate a live SHAP waterfall explanation for a specific test sample" },
          { hu: "Megindoklod, milyen üzleti/tudományos költség alapján választottad meg a döntési küszöböt", en: "Justify your decision threshold based on asymmetric real-world error costs" }
        ],
        istvanFocus: [
          { hu: "Mennyire érthető a 10 hibás eset elemzése — kiderült-e belőle valami emberileg is izgalmas?", en: "Was the error analysis understandable — did it reveal anything genuinely interesting about the real world?" },
          { hu: "Hogyan viselte, amikor egy jónak tűnő ötlet mégis rontotta a validációs eredményt?", en: "How did he handle it when a promising idea actually hurt validation performance?" }
        ],
        gaborProbes: [
          { hu: "Hogyan bizonyítod, hogy a Pipeline-odban ZERO adatszivárgás van (beleértve a hiányzó értékek pótlását és a target encodingot)?", en: "Prove there is ZERO data leakage anywhere in your pipeline (including imputation, scaling, and target encoding)." },
          { hu: "Miért képes a Gradient Boosted Decision Tree nemlineáris interakciókat megtanulni automatikusan, míg a logisztikus regresszió nem?", en: "Why do Gradient Boosted Trees automatically capture non-linear feature interactions while logistic regression cannot?" },
          { hu: "A SHAP értékek korreláló változóknál becsapósak lehetnek — hol látsz multikollinearitást az adataidban?", en: "SHAP values can be misleading under correlated features — where do you see multicollinearity in your dataset?" },
          { hu: "Ha a tesztadatod időbeli sorozat lenne (pl. 2025 -> 2026), miért lenne tilos a véletlenszerű 5-fold CV?", en: "If this dataset were time-ordered (2025 -> 2026), why would random 5-fold CV be invalid, and what split would you use instead?" }
        ],
        gateCriteria: { hu: "Szivárgásmentes CV + bizonyított javulás baseline felett + érett hibaelemzés.", en: "Leak-free CV + proven improvement over baseline + mature error post-mortem." }
      },
      quiz: {
        q: { hu: "Melyik a helyes sorrend egy `StandardScaler` és `train_test_split` esetén?", en: "What is the ONLY leak-free order for `StandardScaler` and `train_test_split`?" },
        opts: [
          { hu: "Előbb `fit_transform` a teljes adathalmazon, majd szétválasztás train/test-re.", en: "First `fit_transform` on the whole dataset, then split into train/test." },
          { hu: "Előbb szétválasztás, majd `fit_transform` CSAK a train halmazon, és ugyanezzel a scalerrel `transform` a test halmazon (vagy `Pipeline`).", en: "Split first, `fit_transform` ONLY on train, then `transform` on test using the train statistics (ideally inside a `Pipeline`)." },
          { hu: "Mindegy, mert a szórás úgyis hasonló.", en: "It doesn't matter because variance is similar." }
        ],
        correct: 1,
        explain: { hu: "Ha a teszthalmaz átlagát/szórását beleszámítod a skálázásba, jövőbeli információ szivárog a tanításba!", en: "Computing mean/std over the test set leaks future test distribution info into training." }
      }
    },

    // =========================================================================
    // ACT 4
    // =========================================================================
    {
      id: "act4",
      num: 4,
      weeks: { hu: "9–12. hét", en: "Weeks 9–12" },
      tier: { hu: "ML Gyakorló → Mélytanulás Építész", en: "ML Practitioner → Deep Learning Architect" },
      title: { hu: "IV. Felvonás — Mélytanulás az Első Elvektől a Saját Mini-GPT-ig", en: "Act IV — Deep Learning from First Principles to Your Own Mini-GPT" },
      subtitle: {
        hu: "A legnagyobb „aha!” pillanat az egész tanulásban: 45 sor Pythonból megépíted a saját automatikus differenciáló motorodat (MicroGrad), majd ingyenes Google Colab T4 GPU-n kiképzel egy saját Mini-GPT nyelvi modellt!",
        en: "The biggest 'aha!' moment in all of AI: build your own autograd engine in 45 lines of Python (MicroGrad), master PyTorch on free Google Colab GPUs, and train your very own Mini-GPT from scratch!"
      },
      quickWin: {
        hu: "60 perces sikerélmény: 45 sor tiszta Pythonnal megírod a saját `Value` osztályodat, amely magától visszaterjeszti a láncszabályt és megtanul egy nemlineáris függvényt!",
        en: "60-minute Quick Win: write a 45-line pure-Python `Value` class that computes backpropagation via the chain rule and trains a tiny neural net with zero frameworks!"
      },
      quests: [
        {
          id: "q13", xp: 450, hours: "5–6 h", skills: ["dl", "math", "python"],
          title: { hu: "13. Küldetés: Saját Autograd Motor (MicroGrad 45 Sorban)", en: "Quest 13: Build Your Own Autograd Engine (MicroGrad)" },
          summary: {
            hu: "Végezd el az NGD Neural Network Mastery Studio (+ MicroGrad) moduljait és Andrej Karpathy híres MicroGrad előadását, majd írd meg emlékezetből a saját visszaterjesztő motorodat!",
            en: "Complete the free NGD Neural Network Mastery Studio (+ MicroGrad) & Andrej Karpathy's MicroGrad walkthrough, then build your own backpropagation engine from scratch!"
          },
          tasks: [
            { hu: "Végezd el az NGD Neural Network Mastery Studio interaktív MicroGrad & Backprop szimulátorait!", en: "Complete the interactive MicroGrad & Backprop simulators in NGD Neural Network Mastery Studio!" },
            { hu: "Implementáld a `Value` osztályt (`+`, `*`, `**`, `tanh`/`relu`, `backward()` topológiai rendezéssel).", en: "Implement the `Value` class (`+`, `*`, `**`, `tanh`/`relu`, and topological-sort `backward()`)." },
            { hu: "Építs rá egy 2-rétegű MLP-t, és tanítsd be a klasszikus XOR vagy `make_moons` feladatra, majd ellenőrizd PyTorch ellen!", en: "Build a 2-layer MLP on top, solve XOR / `make_moons`, and verify gradients match PyTorch!" }
          ],
          deliverable: { hu: "`my_micrograd.py` + gradient parity teszt PyTorch ellen (`< 1e-6` eltérés).", en: "`my_micrograd.py` + gradient parity test against PyTorch (`< 1e-6` diff)." },
          resources: [
            { label: "NGD Neural Network Mastery (+ MicroGrad)", url: "https://ngdgabi.github.io/ngd-study-academy/nn-mastery/" },
            { label: "Karpathy: MicroGrad Video (Free)", url: "https://www.youtube.com/watch?v=VMj-3S1tku0" }
          ],
          prompt: {
            hu: "A MicroGrad `backward()` függvényem rossz gradienst ad, amikor ugyanazt a változót kétszer használom egy képletben (`a + a` vagy `a * a`). Miért kell `+=` az `=` helyett a `grad` frissítésénél? Magyarázd el a többváltozós láncszabállyal!",
            en: "My MicroGrad `backward()` gives the wrong gradient whenever a variable is used twice (`a + a` or `a * a`). Explain using the multivariable chain rule why gradients must accumulate with `+=` instead of `=`."
          }
        },
        {
          id: "q14", xp: 400, hours: "5 h", skills: ["dl", "python"],
          title: { hu: "14. Küldetés: PyTorch & Első GPU-s Képzés Ingyenes Google Colabon", en: "Quest 14: PyTorch & First GPU Training on Free Google Colab" },
          summary: {
            hu: "Lépj át a tiszta Pythonból a valódi ipari PyTorch világába! Használd az ingyenes Google Colab T4 GPU-t, tanuld meg a tenzorokat, `DataLoader`-t, BatchNorm-ot, Dropout-ot és a helyes tanítási ciklust.",
            en: "Transition from pure Python to industrial PyTorch on free Google Colab T4 GPUs: master tensors, `DataLoader`, BatchNorm, Dropout, AdamW, and clean training loops."
          },
          tasks: [
            { hu: "Végezd el az NGD Deep Learning Architectures (Course 1) animált SVG leckéit és kvízeit!", en: "Complete the animated SVG lessons & quizzes in NGD Deep Learning Architectures (Course 1)!" },
            { hu: "Futtass GPU-s tanítást Google Colabon (`torch.cuda.is_available() == True`), mérd le a CPU vs. GPU gyorsulást!", en: "Train on Google Colab T4 GPU (`torch.cuda.is_available() == True`) and benchmark CPU vs. GPU speedup." },
            { hu: "Építs tiszta PyTorch osztályozót Fashion-MNIST-re >90% tesztpontossággal + Early Stoppinggal.", en: "Train a clean PyTorch classifier on Fashion-MNIST reaching >90% test accuracy with Early Stopping." }
          ],
          deliverable: { hu: "Colab notebook (`pytorch_gpu_lab.ipynb`) + CPU vs. GPU sebesség-összehasonlítás + loss görbék.", en: "Colab notebook (`pytorch_gpu_lab.ipynb`) + CPU vs. GPU benchmark + loss curves." },
          resources: [
            { label: "NGD Deep Learning Architectures (Course 1)", url: "https://ngdgabi.github.io/deep-learning-architectures-tutor/" },
            { label: "Google Colab (Free T4 GPU)", url: "https://colab.research.google.com/" },
            { label: "PyTorch 60-Min Blitz (Free)", url: "https://pytorch.org/tutorials/beginner/deep_learning_60min_blitz.html" }
          ],
          prompt: {
            hu: "Miért kötelező `optimizer.zero_grad()`, `loss.backward()`, `optimizer.step()` sorrendet tartani PyTorchban, és mi történik, ha elfelejtem a `model.eval()` + `torch.no_grad()` hívást validációkor (BatchNorm & Dropout)?",
            en: "Why must PyTorch training loops follow `optimizer.zero_grad()`, `loss.backward()`, `optimizer.step()`, and what subtly breaks during validation if I forget `model.eval()` and `torch.no_grad()`?"
          }
        },
        {
          id: "q15", xp: 400, hours: "5 h", skills: ["dl", "ship"],
          title: { hu: "15. Küldetés: Számítógépes Látás — CNN & Transfer Learning", en: "Quest 15: Computer Vision — CNN & Transfer Learning" },
          summary: {
            hu: "Értsd meg a konvolúciót és a ResNet/ViT előtanított modelleket: taníts be egy saját képfelismerőt (pl. növények, kőzetek, kézzel írt matekjelek vagy madarak) mindössze 200 képpel Transfer Learninggel!",
            en: "Master convolutions and transfer learning: fine-tune a pretrained ResNet/ConvNeXt on a custom image problem (e.g., handwritten math symbols, plants, or architecture) using just 200 images!"
          },
          tasks: [
            { hu: "Írj egy 10 soros 2D konvolúciós éldetektort (Sobel-szűrő) NumPy-ban, hogy lásd, mit „néz” egy CNN első rétege.", en: "Code a 10-line 2D Sobel edge detector in NumPy so you see what a CNN's first layer literally sees." },
            { hu: "Finomhangolj egy előtanított `torchvision` modellt (ResNet18) adatbővítéssel (data augmentation) Colab GPU-n.", en: "Fine-tune a pretrained `torchvision` ResNet18 with data augmentation on Colab GPU." },
            { hu: "Vizualizáld a modell figyelmét (Grad-CAM vagy aktivációs térkép), hogy lásd, nem a háttér alapján dönt-e!", en: "Visualize model attention (Grad-CAM / feature maps) to verify it focuses on the object, not the background." }
          ],
          deliverable: { hu: "Saját képfelismerő modell + Grad-CAM vizualizációk + élő teszt új, telefonnal fotózott képeken!", en: "Custom image classifier + Grad-CAM heatmaps + live test on fresh smartphone photos!" },
          resources: [
            { label: "Fast.ai Practical Deep Learning (Free)", url: "https://course.fast.ai/" },
            { label: "NGD Neuron Workshop Mod 13 (CNN)", url: "https://ngdgabi.github.io/ngd-study-academy/neuron-workshop/index.en.html#m13" }
          ],
          prompt: {
            hu: "Elmagyaráznád, miért tud egy előtanított ResNet18 mindössze 200 képpel 92%-os pontosságot elérni, míg egy nulláról indított CNN csak 55%-ot? És mikor érdemes befagyasztani (freeze) vs. feloldani (unfreeze) a korai rétegeket?",
            en: "Explain why a pretrained ResNet18 hits 92% accuracy on 200 images while a from-scratch CNN stalls at 55%, and give me a clear decision rule for freezing vs. unfreezing early layers."
          }
        },
        {
          id: "q16", xp: 550, hours: "7–8 h", skills: ["dl", "math", "python"],
          title: { hu: "16. Küldetés: Attention Is All You Need — Saját Mini-GPT Nulláról!", en: "Quest 16: Attention Is All You Need — Code Your Own Mini-GPT!" },
          summary: {
            hu: "A csúcspont: leprogramozod a Causal Multi-Head Self-Attention mechanizmust (`Q, K, V`, skálázás `1/√d_k`, kauzális maszk, Residual + LayerNorm), és kiképzel egy saját Mini-GPT-t magyar verseken (pl. Petőfi/Ady) vagy Shakespeare-en/kódon!",
            en: "The crowning milestone of Act IV: code Causal Multi-Head Self-Attention (`Q, K, V`, `1/√d_k` scaling, causal mask, Residuals + LayerNorm) from scratch and train your own Mini-GPT on poetry or code!"
          },
          tasks: [
            { hu: "Nézd meg a 3Blue1Brown Attention videóját + Karpathy 'Let's build GPT from scratch' előadását.", en: "Watch 3Blue1Brown's Attention video + Karpathy's 'Let's build GPT from scratch'." },
            { hu: "Implementáld a `Head`, `MultiHeadAttention`, `FeedForward`, `Block` és `MiniGPT` osztályokat tiszta PyTorchban (~180 sor).", en: "Implement `Head`, `MultiHeadAttention`, `FeedForward`, `Block`, and `MiniGPT` in clean PyTorch (~180 lines)." },
            { hu: "Képezd ki ingyenes Colab T4 GPU-n egy választott korpuszon (pl. magyar klasszikus költészet a MEK-ről vagy Python kód), és figyeld, ahogy a zagyvaságból értelmes vers/kód születik!", en: "Train on free Colab T4 GPU on a corpus you love (classic Hungarian poetry or Python code) and watch gibberish evolve into coherent lines!" },
            { hu: "Készíts egy Attention-hőtérképet (heatmap), amely megmutatja, mely korábbi karakterekre/szavakra „figyel” a modelled!", en: "Plot an Attention heatmap showing exactly which earlier tokens your model attends to!" }
          ],
          deliverable: { hu: "`mini_gpt.py` + tanulási görbe + generált szövegminták (0., 500., 3000. lépés) + Attention-hőtérkép!", en: "`mini_gpt.py` + training curve + generated samples (step 0, 500, 3000) + Attention heatmap!" },
          resources: [
            { label: "3Blue1Brown: Transformers & Attention", url: "https://www.3blue1brown.com/lessons/gpt" },
            { label: "Karpathy: Let's Build GPT (Free)", url: "https://www.youtube.com/watch?v=kCc8FmEb1nY" },
            { label: "NGD Neuron Workshop Mod 15 (Attention)", url: "https://ngdgabi.github.io/ngd-study-academy/neuron-workshop/index.en.html#m15" }
          ],
          prompt: {
            hu: "Két kritikus kérdést szeretnék mélyen megérteni a saját Mini-GPT-m kódolása előtt: (1) Miért osztjuk el Q·Kᵀ-t √d_k-val a softmax előtt — mi romlik el, ha kihagyom? (2) Miért van szükség alsó háromszögű maszkra (-inf) a decoderben? Kérdezz vissza egy számpéldával!",
            en: "Before coding my Mini-GPT, help me deeply understand two things: (1) Why do we divide Q·Kᵀ by √d_k before softmax — what breaks if we skip it? (2) Why do we mask the upper triangle with `-inf`? Test me with a tiny numerical example!"
          }
        }
      ],
      minorBreakthroughs: [
        {
          id: "m4_1", afterQuest: "q14", xp: 150,
          title: { hu: "Kis Áttörés 4.1: Egy 45 soros program, amely megtanítja önmagát", en: "Minor Breakthrough 4.1: A 45-Line Program That Teaches Itself" },
          plainBrief: {
            hu: "A fiad megírta a modern MI motorjának (visszaterjesztés / backpropagation) saját 45 soros verzióját, majd átültette valódi grafikus kártyára (GPU) a Google felhőjében.",
            en: "Your son wrote his own 45-line version of the engine behind all modern AI (backpropagation) and ran his first real GPU-accelerated neural network in the cloud."
          },
          questions: [
            { hu: "„Hogyan tudja egy 45 soros program magától kitalálni, melyik tekerőgombot merre fordítsa, hogy kisebb legyen a hibája?”", en: "'How can a 45-line program figure out by itself which dials to turn to reduce its own mistakes?'" },
            { hu: "„Hányszor gyorsabb volt a GPU a sima processzornál — és szerinted miért jó a videójáték-kártya az MI-hez?”", en: "'How many times faster was the GPU than the CPU — and why are gaming graphics cards so good at AI?'" },
            { hu: "„Mi volt a legmenőbb pillanat, amikor először futott le hiba nélkül a saját hálód?”", en: "'What was the coolest moment when your own neural net converged for the first time?'" }
          ],
          greenFlags: { hu: "Kézzel, egyszerű „tekerőgombok / hibajavítás visszafelé” képpel magyarázza a backprop-ot; lelkes a GPU-s gyorsulástól.", en: "Uses intuitive 'blaming each dial backward from the error' imagery for backprop; genuinely excited by the GPU speedup." },
          redFlags: { hu: "Csak azt ismétli, hogy „a PyTorch kiszámolja”, anélkül, hogy emlékezne a saját 45 soros `Value` osztályára.", en: "Only says 'PyTorch handles it' without connecting back to his own 45-line autograd engine." }
        },
        {
          id: "m4_2", afterQuest: "q16", xp: 150,
          title: { hu: "Kis Áttörés 4.2: Megszólal a saját Mini-GPT!", en: "Minor Breakthrough 4.2: Hearing Your Own Mini-GPT Speak!" },
          plainBrief: {
            hu: "Saját kezűleg megépítette a ChatGPT architektúrájának kicsinyített mását (Transformer), és kiképezte úgy, hogy a véletlen betűhalmazból értelmes sorokat generál!",
            en: "He hand-built a miniature replica of the architecture inside ChatGPT (a Transformer) and trained it from pure random noise until it generated coherent lines!"
          },
          questions: [
            { hu: "„Mutasd meg, mit írt a modelled a 0. lépésben, az 500. lépésben és a végén — hihetetlen, hogy ezt te kódoltad!”", en: "'Show me what your model generated at step 0, step 500, and the end — it's wild that YOU coded that!'" },
            { hu: "„Mit jelent az 'Attention' (figyelem) ebben a modellben egy magyar vagy angol mondatnál?”", en: "'What does Attention actually mean when your model reads a sentence?'" },
            { hu: "„Miben más a te Mini-GPT-d a ChatGPT-től — az alapötlet tényleg ugyanaz?”", en: "'How does your Mini-GPT differ from full ChatGPT — is the core blueprint really the same?'" }
          ],
          greenFlags: { hu: "Ragyogó szemmel mutatja a lépésenkénti fejlődést (zagyvaság -> szavak -> ritmus/szintaxis) és tudja: a különbség főként méret, adat és utótanítás!", en: "Beaming as he shows step-by-step evolution from noise to coherent text, and knows the gap to ChatGPT is mainly scale, data, and post-training!" },
          redFlags: { hu: "Nem tudja megmondani, hány paramétere van a saját modelljének vagy miért ismétel néha szavakat.", en: "Cannot state how many parameters his model has or why temperature affects repetition." }
        }
      ],
      majorBreakthrough: {
        id: "b4", xp: 500,
        bossTitle: { hu: "Főellenség #4: Saját MicroGrad + Kiképzett Mini-GPT Élő Demó", en: "Boss #4: Scratch-Built MicroGrad + Trained Mini-GPT Live Demo" },
        spec: {
          hu: "Két zászlóshajó-repó: (1) 45 soros MicroGrad PyTorch-paritásteszttel, (2) saját ~180 soros Mini-GPT kiképezve Colab T4 GPU-n, élő generálással (állítható `temperature` / `top-k`) és Attention-hőtérképpel.",
          en: "Two flagship repos: (1) 45-line MicroGrad with PyTorch gradient parity test, (2) ~180-line Mini-GPT trained on free Colab GPU with live sampling (`temperature` / `top-k`) and Attention heatmaps."
        },
        demoChecklist: [
          { hu: "Élőben futtatod a MicroGrad vs. PyTorch gradiens-ellenőrzést", en: "Run live MicroGrad vs. PyTorch gradient parity check" },
          { hu: "Élőben generálsz a saját Mini-GPT-vel `temperature = 0.2`, `0.8` és `1.5` mellett — megmutatva a különbséget!", en: "Generate live samples from your Mini-GPT at `temperature = 0.2`, `0.8`, and `1.5`!" },
          { hu: "Megmutatod és értelmezed az egyik Transformer-fej Attention-hőtérképét", en: "Display and interpret one Transformer head's Attention heatmap" }
        ],
        istvanFocus: [
          { hu: "Emlékszel még 2 hónappal ezelőttre? Honnan indultál (első Python fájl) és hol tartasz most (saját GPT)!", en: "Look back 2 months: from your very first Python script to training your own GPT!" },
          { hu: "Melyik részhez kellett a legtöbb kitartás az elmúlt hónapban?", en: "Which part demanded the most grit over the past month?" }
        ],
        gaborProbes: [
          { hu: "Írd fel táblán a `softmax(QKᵀ / √d_k) V` mátrixméreteit `(B, H, T, C)` jelöléssel! Miért `O(T²)` a kontextusablak költsége?", en: "Write down the exact tensor shapes `(B, H, T, C)` through `softmax(QKᵀ / √d_k) V`. Why does context length scale as `O(T²)`?" },
          { hu: "Miért omlik össze egy 12-rétegű Transformer tanítása Residual Connectionök és LayerNorm nélkül (vanishing/exploding gradients)?", en: "Why does training a 12-layer Transformer collapse without Residual Connections and LayerNorm?" },
          { hu: "A `temperature` paraméter pontosan hogyan változtatja meg a logitok eloszlását a `softmax` előtt? Mi történik `T -> 0` és `T -> ∞` határesetben?", en: "How exactly does `temperature` transform logits before `softmax`? What happens as `T -> 0` and `T -> ∞`?" },
          { hu: "Miért használnak a valódi LLM-ek BPE tokenizálót karakter-szintű tokenizálás helyett?", en: "Why do production LLMs use BPE subword tokenization instead of character-level tokens?" }
        ],
        gateCriteria: { hu: "Nulláról megírt MicroGrad + valóban konvergáló Mini-GPT + pontos tenzorméret- és Attention-értés.", en: "Scratch-built MicroGrad + converging Mini-GPT + accurate tensor-shape & Attention mastery." }
      },
      quiz: {
        q: { hu: "Mi történik a Transformer `softmax(QKᵀ / √d_k)` képletében, ha elfelejtjük a `√d_k` osztást nagy dimenzió (`d_k = 128`) esetén?", en: "What happens in `softmax(QKᵀ / √d_k)` if you drop the `√d_k` scaling when `d_k = 128`?" },
        opts: [
          { hu: "A skaláris szorzatok szórása túl nagy lesz, a softmax telítődik (majdnem 0/1 egyetlen tokenre), és eltűnnek a gradiensek.", en: "Dot products grow huge in variance, pushing softmax into flat saturated tails where gradients vanish." },
          { hu: "A modell kétszer gyorsabban tanul.", en: "The model trains twice as fast." },
          { hu: "Csak a pozitív számok maradnak meg.", en: "Only positive numbers remain." }
        ],
        correct: 0,
        explain: { hu: "A `1/√d_k` skálázás 1-es szórás körül tartja a logitokat, így a softmax érzékeny, jól tanítható tartományban marad.", en: "Dividing by `√d_k` keeps logit variance near 1 so softmax stays in a healthy gradient-flowing regime." }
      }
    },

    // =========================================================================
    // ACT 5
    // =========================================================================
    {
      id: "act5",
      num: 5,
      weeks: { hu: "13–15. hét", en: "Weeks 13–15" },
      tier: { hu: "Mélytanulás Építész → MI-Rendszermérnök", en: "DL Architect → AI Systems Engineer" },
      title: { hu: "V. Felvonás — Modern LLM-ek, Inferencia, RL & Tudományos Értékelés", en: "Act V — Modern LLMs, Inference Systems, RL & Scientific Evals" },
      subtitle: {
        hu: "Hogyan szolgál ki egy GPU több száz embert? Hogyan tanulnak érvelni az RL modellek (PPO/DPO/GRPO)? És hogyan építesz nulla-keretrendszeres RAG rendszert + automatizált hallucináció-mérő tesztpadot?",
        en: "How does one GPU serve hundreds of users? How do reasoning models learn via RL (PPO/DPO/GRPO)? And how do you build a zero-framework RAG engine + scientific hallucination eval harness?"
      },
      quickWin: {
        hu: "45 perces sikerélmény: Telepíted az ingyenes Ollama-t (vagy Hugging Face modellt) és futtatsz egy 100% privát, internet nélküli LLM-et, amely a saját tankönyvedből válaszol oldalszámmal!",
        en: "45-minute Quick Win: run an open-weight model locally via free Ollama (or Colab) and query a real PDF textbook with grounded citations!"
      },
      quests: [
        {
          id: "q17", xp: 450, hours: "5 h", skills: ["dl", "python"],
          title: { hu: "17. Küldetés: Az Inferenciamotor Belseje (KV-Cache, Roofline & Kvantálás)", en: "Quest 17: Inside the LLM Inference Engine (KV-Cache & Quantization)" },
          summary: {
            hu: "Végezd el az ingyenes NGD LLM Inference Engine Workshop és LLM Training Engines kulcsmoduljait, és mérd ki Pythonban, miért memória-sávszélesség korlátos a dekódolás és mennyit spórol az INT4 kvantálás!",
            en: "Master the free NGD LLM Inference Engine Workshop & LLM Training Engines modules, and benchmark in Python why LLM decoding is memory-bandwidth bound and how INT4 quantization speeds it up!"
          },
          tasks: [
            { hu: "Végezd el az NGD LLM Inference Engine Workshop 0–6. és 11. modulját (KV-cache, Roofline, PagedAttention, Kvantálás)!", en: "Complete Modules 0–6 & 11 of the NGD LLM Inference Engine Workshop (KV-cache, Roofline, PagedAttention, Quantization)!" },
            { hu: "Írj egy Python memóriakalkulátort: mennyi VRAM kell a Llama 3 8B / 70B modellnek FP16 vs. INT4 mellett, 1 vs. 64 párhuzamos felhasználóval?", en: "Code a Python VRAM & throughput calculator comparing Llama 3 8B / 70B at FP16 vs. INT4 for 1 vs. 64 concurrent users." },
            { hu: "Próbálj ki egy ingyenes kis nyílt modellt (pl. Qwen/Llama 3B) Ollama-val vagy Colabon, és mérd le a `tokens/sec` sebességet!", en: "Run a free open-weight 3B–8B model via Ollama or Colab and measure actual `tokens/sec`." }
          ],
          deliverable: { hu: "`llm_systems_calc.py` + saját Roofline/VRAM benchmark táblázat.", en: "`llm_systems_calc.py` + custom Roofline/VRAM benchmark report." },
          resources: [
            { label: "NGD LLM Inference Engine Workshop (Free)", url: "https://ngdgabi.github.io/ngd-study-academy/llm-inference/index.en.html" },
            { label: "NGD LLM Training Engines (Course 2)", url: "https://ngdgabi.github.io/llm-training-engines-tutor/" },
            { label: "Ollama — Local Open LLMs (Free)", url: "https://ollama.com/" }
          ],
          prompt: {
            hu: "Miért a GPU memória-sávszélessége (HBM GB/s) és NEM a számítási sebessége (TFLOPS) korlátozza az egyfelhasználós LLM generálást, és hogyan változtat ezen a batching (pl. 64 kérés egyszerre)? Ellenőrizd a Roofline számításomat!",
            en: "Why does GPU memory bandwidth (HBM GB/s) rather than compute (TFLOPS) bottleneck single-user LLM decoding, and how does batching 64 users shift us onto the compute roof? Check my arithmetic intensity calculation!"
          }
        },
        {
          id: "q18", xp: 450, hours: "5 h", skills: ["dl", "math"],
          title: { hu: "18. Küldetés: Megerősítéses Tanulás & Post-Training (Bandit → DPO / GRPO)", en: "Quest 18: Reinforcement Learning & LLM Post-Training (Bandit → DPO / GRPO)" },
          summary: {
            hu: "Végezd el az NGD RL Mastery Studio interaktív szimulátorait, és kódolj le egy Q-Learning ágenst + egy mini DPO/GRPO reward kísérletet, hogy megértsd, hogyan tanulnak „gondolkodni” a modern érvelő modellek!",
            en: "Complete the live simulators in NGD RL Mastery Studio, code a Q-Learning agent, and understand how RLHF, DPO, and GRPO teach modern frontier models to reason!"
          },
          tasks: [
            { hu: "Végezd el az NGD RL Mastery Studio moduljait és futtass legalább 3 Python labort!", en: "Complete the NGD RL Mastery Studio modules and run at least 3 of its Python labs!" },
            { hu: "Kódolj le egy saját GridWorld / CartPole RL ágenst és ábrázold a jutalom-görbét (epizód vs. átlagos pontszám).", en: "Code a GridWorld or CartPole RL agent and plot its learning curve (episode vs. reward)." },
            { hu: "Írj egy 1 oldalas angol technikai magyarázatot: mi a különbség az SFT, az RLHF/PPO, a DPO és a GRPO között?", en: "Write a crisp 1-page English technical note comparing SFT, RLHF/PPO, DPO, and GRPO." }
          ],
          deliverable: { hu: "Működő RL ágens + jutalomgörbe + 1 oldalas SFT/DPO/GRPO összehasonlítás.", en: "Working RL agent + reward curve + 1-page SFT/DPO/GRPO technical brief." },
          resources: [
            { label: "NGD RL Mastery Studio (Free)", url: "https://ngdgabi.github.io/ngd-study-academy/rl-mastery/" },
            { label: "NGD Fine-Tuning LLMs Course (Free)", url: "https://ngdgabi.github.io/ngd-study-academy/fine-tuning/" }
          ],
          prompt: {
            hu: "Magas szinten már értem a PPO-t, de miért lett a GRPO (Group Relative Policy Optimization, DeepSeek-R1) sokkal memória-hatékonyabb matematikai és kódolási feladatoknál? Magyarázd el a Critic háló elhagyását egy 4-válaszos matekpéldán!",
            en: "I grasp PPO at a high level — why is GRPO (Group Relative Policy Optimization) so much more memory-efficient for math & coding tasks? Walk me through dropping the Critic network with a 4-sample math example!"
          }
        },
        {
          id: "q19", xp: 500, hours: "6 h", skills: ["dl", "python", "ship"],
          title: { hu: "19. Küldetés: Nulla-Keretrendszeres RAG Motor Saját Tankönyvekre", en: "Quest 19: Zero-Framework RAG Engine Over Real Textbooks" },
          summary: {
            hu: "Felejtsd el a fekete doboz keretrendszereket! Építs nulláról egy tiszta RAG (Retrieval-Augmented Generation) rendszert: PDF darabolás (chunking), ingyenes `sentence-transformers` beágyazás, hibrid BM25 + koszinusz keresés és pontos oldalszámos forrásmegjelölés!",
            en: "Skip bloated black-box frameworks! Build a clean RAG engine from scratch: PDF chunking with overlap, free `sentence-transformers` embeddings, hybrid BM25 + cosine retrieval, and strict page-number citations!"
          },
          tasks: [
            { hu: "Válassz egy 50–150 oldalas ingyenes PDF tananyagot (pl. fizika/történelem/informatika jegyzet vagy nyílt könyv).", en: "Pick a real 50–150 page free PDF textbook or study guide." },
            { hu: "Írj okos chunkert (átfedéssel + oldalszám-metaadatokkal), és építs hibrid keresőt (BM25 kulcsszó + vektoros koszinusz-hasonlóság).", en: "Build an overlap chunker preserving page metadata + a hybrid retriever (BM25 + dense cosine similarity)." },
            { hu: "Kösd össze egy ingyenes helyi (Ollama) vagy Colab/HuggingFace nyílt modellel úgy, hogy minden állítás mellett ott legyen az `[Oldal X]` forrás, és ha nincs az anyagban, mondja meg őszintén: „Nem szerepel a forrásban!”", en: "Connect to a free local (Ollama) or Colab/HF open model enforcing `[Page X]` citations and honest 'Not found in source' abstention!" }
          ],
          deliverable: { hu: "Működő `mini_rag.py` + ingyenes Gradio / Hugging Face Spaces vagy lokális webes felület!", en: "Working `mini_rag.py` + free Gradio / Hugging Face Spaces or local web UI!" },
          resources: [
            { label: "Sentence-Transformers (Free)", url: "https://www.sbert.net/" },
            { label: "Hugging Face Spaces (Free Hosting)", url: "https://huggingface.co/spaces" },
            { label: "NGD Frontier LLM Studio (Free)", url: "https://ngdgabi.github.io/ngd-study-academy/frontier-llm/" }
          ],
          prompt: {
            hu: "Tervezzük meg közösen a hibrid RAG keresőm Reciprocal Rank Fusion (RRF) pontozását! Elmagyaráznád 4 sorban az `1 / (k + rank)` képletet, és miért jobb a BM25 + vektor kombináció pontos évszámokra vagy képletekre, mint a puszta vektoros keresés?",
            en: "Help me design Reciprocal Rank Fusion (RRF) for my hybrid RAG engine: explain `1 / (k + rank)` and why combining BM25 + dense vectors beats pure vector search for exact dates, formulas, and acronyms."
          }
        },
        {
          id: "q20", xp: 450, hours: "5 h", skills: ["dl", "ml", "ship"],
          title: { hu: "20. Küldetés: Tudományos Értékelő Tesztpad & Hallucináció-Audit", en: "Quest 20: Scientific Eval Harness & Anti-Hallucination Lab" },
          summary: {
            hu: "Az amatőr „kipróbál 3 kérdést és jónak tűnik”; a profi mérnök **automatizált Eval Tesztpadot** épít! Hozz létre 30 arany-standard tesztkérdést (köztük 6 megválaszolhatatlan csapdát!) és mérd le objektíven a RAG-od pontosságát!",
            en: "Amateurs 'vibe-check 3 prompts'; pro engineers build **automated Eval Harnesses**! Create a 30-question golden test set (including 6 unanswerable trap questions!) and measure retrieval Recall@5 and faithfulness scientifically!"
          },
          tasks: [
            { hu: "Készíts 30 kérdéses JSON tesztcsomagot a tankönyvedhez: 24 tény/számítás kérdés (elvárt oldalszámmal) + 6 „csapda” kérdés, ami NINCS benne a könyvben!", en: "Author a 30-item JSON eval suite: 24 grounded questions (with expected page numbers) + 6 unanswerable trap questions NOT in the PDF!" },
            { hu: "Mérd le automatikusan a `Recall@5` (megtalálta-e a kereső a helyes oldalt?), a válaszpontosságot és a hallucinációs arányt (hány csapdánál hazudott?).", en: "Automatically measure `Recall@5` (did retrieval find the right page?), answer accuracy, and hallucination rate on the 6 traps." },
            { hu: "Változtass egy dolgot (pl. chunk méret vagy hibrid BM25 bekapcsolása), futtasd újra az evalt, és dokumentáld a mérhető javulást!", en: "Change one variable (chunk size or turning on hybrid BM25), re-run the eval, and log the exact measured gain!" }
          ],
          deliverable: { hu: "`eval_harness.py` + `golden_30.json` + előtte/utána A/B eval riport!", en: "`eval_harness.py` + `golden_30.json` + before/after A/B eval scorecard!" },
          resources: [
            { label: "NGD RULES Normative Course (Free)", url: "https://ngdgabi.github.io/ngd-study-academy/rules-normative/" },
            { label: "NGD NCM Next-Concept Modeling (Free)", url: "https://ngdgabi.github.io/ngd-study-academy/ncm-course/index.en.html" }
          ],
          prompt: {
            hu: "Íme a 6 „megválaszolhatatlan csapda” kérdés közül 2, ahol a RAG rendszerem mégis kitalált választ (hallucinált): [PÉLDÁK]. Elemezzük ki: a kereső (retrieval) hozott be irreleváns szöveget, vagy a system prompt volt túl engedékeny? Adj 2 tesztelhető javítást!",
            en: "Here are 2 of my 6 unanswerable trap questions where my RAG engine hallucinated anyway: [EXAMPLES]. Help me diagnose whether the failure was in retrieval threshold or system prompt strictness, and suggest 2 measurable fixes."
          }
        }
      ],
      minorBreakthroughs: [
        {
          id: "m5_1", afterQuest: "q18", xp: 150,
          title: { hu: "Kis Áttörés 5.1: Miért kerülnek milliárdokba a GPU-k, és hogyan „tanul gondolkodni” az MI?", en: "Minor Breakthrough 5.1: Why GPUs Cost Billions & How AI Learns to Reason" },
          plainBrief: {
            hu: "A fiad megértette, hogyan működnek az igazi adatközponti LLM-kiszolgálók (vLLM, KV-cache, kvantálás), és hogyan tanítják az MI-t megerősítéses tanulással (RL) nehéz matekfeladatokra.",
            en: "Your son learned how real data-center LLM engines serve millions of users (KV-cache, quantization) and how reinforcement learning teaches modern models to reason step-by-step."
          },
          questions: [
            { hu: "„Ha egy GPU kártya hihetetlenül gyorsan számol, miért lassul mégis le a szöveggenerálás? Mi az a 'memóriafal'?”", en: "'If a GPU computes unimaginably fast, what actually slows down text generation? What is the memory wall?'" },
            { hu: "„Mit csinál a kvantálás — hogyan fér el egy óriási modell egy kisebb számítógépen?”", en: "'What does quantization do — how can a giant model squeeze onto a laptop?'" },
            { hu: "„Hogyan tanul meg egy ágens kísérletezéssel (RL) olyan megoldásokat, amiket senki nem írt le neki előre?”", en: "'How does an RL agent discover winning strategies nobody explicitly programmed?'" }
          ],
          greenFlags: { hu: "Képes hétköznapi képpel (pl. „szakács aki gyorsan vág, de messziről hordja a hozzávalót a raktárból”) elmagyarázni a memóriafalat.", en: "Explains the memory wall with an everyday analogy (like a lightning-fast chef waiting for ingredients from a distant pantry)." },
          redFlags: { hu: "Csak betűszavakat (FP16, HBM, GRPO) sorol anélkül, hogy megmondaná, melyik mire való.", en: "Recites acronyms (FP16, HBM, GRPO) without translating what problem each solves." }
        },
        {
          id: "m5_2", afterQuest: "q20", xp: 150,
          title: { hu: "Kis Áttörés 5.2: Élő tankönyv-asszisztens & Hallucináció-csapda!", en: "Minor Breakthrough 5.2: Live Textbook Assistant & Catching Hallucinations!" },
          plainBrief: {
            hu: "Megépített egy saját, forrásmegjelöléses MI-asszisztenst egy valódi tankönyvre, ÉS készített hozzá egy 30 kérdéses tudományos tesztpadot, amely lebuktatja, ha az MI hazudik.",
            en: "He built a citation-backed AI assistant over a real textbook AND a 30-question scientific eval suite that catches the AI whenever it tries to bluff."
          },
          questions: [
            { hu: "„Tegyünk fel a saját rendszerednek egy nehéz kérdést a tankönyvből — és egy olyat is, ami biztosan nincs benne! Hogyan reagál?”", en: "'Let's ask your assistant one hard question from the textbook — and one trick question that isn't in there! Watch what it does.'" },
            { hu: "„Hány százalékot javult a rendszered az A/B mérés szerint, amikor finomítottad a keresőt?”", en: "'How many percentage points did your eval score improve after tuning the retriever?'" },
            { hu: "„Szerinted a suliban vagy egy cégnél mire lenne a leghasznosabb egy ilyen forrásellenőrzött asszisztens?”", en: "'Where at school or in a real company would a citation-verified assistant like this be most valuable?'" }
          ],
          greenFlags: { hu: "Élőben megmutatja a helyes oldalszámos választ ÉS a csapdakérdésre adott őszinte elutasítást!", en: "Demonstrates both a verified page-cited answer AND an honest refusal on a trap question live!" },
          redFlags: { hu: "A csapdakérdésre kitalál valamit a rendszer, és ő nem méri a hallucinációs arányt.", en: "The system bluffs on the trap question and he has no automated metric tracking it." }
        }
      ],
      majorBreakthrough: {
        id: "b5", xp: 500,
        bossTitle: { hu: "Főellenség #5: Ellenőrzött Domain RAG Eszköz + Eval Riport", en: "Boss #5: Verified Domain RAG Assistant + Automated Eval Scorecard" },
        spec: {
          hu: "Zero-framework hibrid RAG rendszer (BM25 + Dense + RRF) egy valódi szakszövegre/tankönyvre, publikus demóval (Hugging Face Spaces / lokális app) és 30 kérdéses A/B eval riporttal (Recall@5 + Faithfulness + Trap Refusal).",
          en: "A zero-framework hybrid RAG system (BM25 + Dense + RRF) over real textbooks/papers, with a working demo UI and an automated 30-question A/B eval scorecard (Recall@5 + Faithfulness + Trap Refusal)."
        },
        demoChecklist: [
          { hu: "Élőben futtatod a `python eval_harness.py` parancsot és megmutatod a 30 kérdéses mérőszámokat", en: "Run `python eval_harness.py` live and present the 30-question metrics" },
          { hu: "István és Gábor Dániel 1-1 élő kérdést tesz fel a dokumentumról (köztük egy becsapósat!)", en: "István and Gábor Dániel each ask a live question (including one out-of-scope trap!)" },
          { hu: "Bemutatod az előtte/utána A/B optimalizálás táblázatát", en: "Present your before/after A/B optimization table" }
        ],
        istvanFocus: [
          { hu: "Milyen érzés már olyan rendszert építeni, amit valódi emberek (akár osztálytársak vagy tanárok) is használhatnak?", en: "How does it feel building a real AI tool that classmates or teachers could actually use?" },
          { hu: "Mennyire bízol most jobban vagy kevésbé a nagy MI-rendszerekben azóta, hogy látod a belsejüket?", en: "Do you trust big AI systems more or less now that you understand how they work under the hood?" }
        ],
        gaborProbes: [
          { hu: "Számold ki a KV-cache méretét egy 32 rétegű, 8 KV-fejes (GQA), `d_head = 128`, FP16 modellnél `8 192` token kontextushoz!", en: "Calculate the exact KV-cache memory for a 32-layer, 8-KV-head (GQA), `d_head = 128`, FP16 model at `8,192` tokens context!" },
          { hu: "Mikor bukik meg a `chunk_size = 500` karakteres vágás (pl. táblázatok, képletek, kereszthivatkozások), és hogyan oldanád meg strukturáltan?", en: "Where does naive 500-char chunking fail (tables, equations, cross-references), and how would you redesign chunking structurally?" },
          { hu: "Ha a keresőd Recall@5 értéke 95%, de a válaszpontosság csak 72%, hol van a szűk keresztmetszet — és mit teszel?", en: "If your retriever hits 95% Recall@5 but final answer accuracy is only 72%, where is the bottleneck and how do you fix it?" },
          { hu: "Miért veszélyes „LLM-as-a-Judge”-t használni ugyanazzal a modellel, amelyik a választ generálta (self-preference bias)?", en: "Why is using the same LLM as both generator and judge dangerous (self-preference bias)?" }
        ],
        gateCriteria: { hu: "Recall@5 ≥ 85% + csapdakérdés-visszautasítás ≥ 83% (5/6) + tiszta rendszerszintű gondolkodás.", en: "Recall@5 ≥ 85% + trap refusal ≥ 83% (5/6) + crisp systems-level reasoning." }
      },
      quiz: {
        q: { hu: "Miért épít a profi MI-mérnök „megválaszolhatatlan csapda” kérdéseket az Eval tesztcsomagba?", en: "Why do pro AI engineers deliberately include 'unanswerable trap' questions in an eval suite?" },
        opts: [
          { hu: "Hogy objektíven mérje a modell hallucinációs hajlamát és a forráshoz való hűségét (faithfulness).", en: "To objectively measure hallucination rate and whether the model honestly abstains when evidence is missing." },
          { hu: "Hogy szándékosan rontsa a pontszámát.", en: "To artificially lower their own score." },
          { hu: "Mert a Python JSON parser csak 30 elem fölött működik.", en: "Because Python's JSON parser requires at least 30 items." }
        ],
        correct: 0,
        explain: { hu: "Egy olyan RAG, amely akkor is magabiztosan válaszol, ha nincs adat a forrásban, veszélyes a való életben — a csapdakérdések ezt mérik!", en: "A RAG system that invents fluent answers when the source is silent is dangerous in production — trap questions catch this immediately." }
      }
    },

    // =========================================================================
    // ACT 6
    // =========================================================================
    {
      id: "act6",
      num: 6,
      weeks: { hu: "16–18. hét", en: "Weeks 16–18" },
      tier: { hu: "MI-Rendszermérnök → Profi MI-Fejlesztő", en: "AI Systems Engineer → AI Builder Pro" },
      title: { hu: "VI. Felvonás — Zászlóshajó Capstone, Publikáció & Profi Szintlépés", en: "Act VI — Flagship Pro Capstone, Technical Paper & Launch" },
      subtitle: {
        hu: "A befejező felvonás, amely 11.-es diákként egyetemi/junior mérnöki szintre emel: megtervezel, leprogramozol, letesztelsz, dokumentálsz és élőben megvédesz egy valódi problémát megoldó MI-terméket vagy kutatási replikációt!",
        en: "The finale that puts an 11th grader at university/junior-engineer caliber: design, engineer, test, publish an English technical write-up, and defend live a real-world AI product or research reproduction!"
      },
      quickWin: {
        hu: "60 perces sikerélmény: Egyetlen egyoldalas „Architecture RFC” (probléma, felhasználó, adatok, metrika, kockázatok) megírása a zászlóshajó projektedhez — pont úgy, ahogy a Google-nél vagy az OpenAI-nál indítanak egy projektet!",
        en: "60-minute Quick Win: write a crisp 1-page Architecture RFC (problem, user, data, metric, risks) for your flagship project — exactly how teams kick off builds at top AI labs!"
      },
      quests: [
        {
          id: "q21", xp: 500, hours: "5 h", skills: ["ship", "dl", "ml"],
          title: { hu: "21. Küldetés: Zászlóshajó Terv (Architecture RFC) & Felhasználói Probléma", en: "Quest 21: Flagship Architecture RFC & Real Problem Selection" },
          summary: {
            hu: "Válassz egy valódi, téged izgalomba hozó projektet 3 irány közül: (A) Tanulási/OKTV/tudományos MI-eszköz, (B) Egy friss arXiv cikk reprodukciója kis skálán, vagy (C) Valós adatvezérelt predikciós/optimalizáló webes eszköz.",
            en: "Pick one exciting flagship track: (A) Real educational/scientific AI tool, (B) Small-scale reproduction of a recent arXiv paper, or (C) Data-driven optimization/prediction web app — and write a 1-page Architecture RFC."
          },
          tasks: [
            { hu: "Válaszd ki a projektirányt, és írd meg az 1 oldalas angol `RFC.md`-t (Cél, Nem-célok, Architektúra ábra, Siker-metrika, Kockázatok).", en: "Choose your track and write a crisp 1-page English `RFC.md` (Goals, Non-goals, Architecture diagram, Success metrics, Risks)." },
            { hu: "Készíts egy működő „acélváz” (walking skeleton) prototípust 48 órán belül, amely már végigfut bemenettől kimenetig!", en: "Build a thin 'walking skeleton' prototype within 48 hours running end-to-end from input to output!" },
            { hu: "Tervezd meg a mérési protokollt (honnan fogod biztosan tudni, hogy jó lett?).", en: "Define your quantitative evaluation protocol before polishing features." }
          ],
          deliverable: { hu: "`RFC.md` + működő end-to-end prototípus a saját zászlóshajó GitHub repódban.", en: "`RFC.md` + runnable end-to-end prototype in your flagship GitHub repo." },
          resources: [
            { label: "Papers With Code / Hugging Face Papers", url: "https://huggingface.co/papers" },
            { label: "NGD Study Academy — All 26 Courses", url: "https://ngdgabi.github.io/ngd-study-academy/" }
          ],
          prompt: {
            hu: "Itt a zászlóshajó projektem 1 oldalas RFC tervezete: [RFC]. Játssz egy szigorú, de támogató Principal Engineer szerepet! Mutass rá a 3 legnagyobb technikai kockázatra, mi az, ami felesleges túlvállalás (scope creep), és mi tenné igazán emlékezetessé a demót!",
            en: "Here is my 1-page flagship RFC: [RFC]. Review it as a tough but supportive Principal Engineer: identify the top 3 technical risks, cut scope creep, and suggest one bold detail that will make the live demo unforgettable."
          }
        },
        {
          id: "q22", xp: 600, hours: "8–10 h", skills: ["python", "dl", "ml"],
          title: { hu: "22. Küldetés: Profi Kivitelezés — Tesztek, Sebesség, CI & Hibakezelés", en: "Quest 22: Production Polish — Tests, Latency, CI & Edge Cases" },
          summary: {
            hu: "Emeld a prototípust valódi mérnöki színvonalra: tiszta moduláris kód, GitHub Actions automatikus tesztelés (ingyenes!), elegáns hibakezelés, gyors válaszidő és reprodukálható `requirements.txt`.",
            en: "Elevate your prototype to true pro quality: modular code, automated GitHub Actions CI (free!), graceful error handling, snappy latency, and 1-command reproducibility."
          },
          tasks: [
            { hu: "Írj legalább 10 automatikus tesztet (`pytest`) + állíts be egy ingyenes `.github/workflows/ci.yml` fájlt, hogy zöld pipával igazolja a GitHub minden commitodat!", en: "Write ≥10 automated `pytest` tests + add a free `.github/workflows/ci.yml` so every commit earns a green CI badge!" },
            { hu: "Tesztelj 5 gonosz edge-case-t (üres bemenet, hatalmas fájl, furcsa karakterek, rossz formátum) — a program sose omoljon össze csúnyán!", en: "Stress-test 5 nasty edge cases (empty input, huge input, Unicode, malformed data) — zero unhandled crashes!" },
            { hu: "Mérd le és írd le a pontos futásidőt / memóriahasználatot / pontosságot.", en: "Benchmark exact runtime, memory footprint, and evaluation accuracy." }
          ],
          deliverable: { hu: "Zöld GitHub Actions CI pipa + tiszta, 1 paranccsal futtatható zászlóshajó repó.", en: "Green GitHub Actions CI badge + clean 1-command reproducible flagship repo." },
          resources: [
            { label: "GitHub Actions Quickstart (Free)", url: "https://docs.github.com/en/actions/quickstart" },
            { label: "Pytest Documentation (Free)", url: "https://docs.pytest.org/" }
          ],
          prompt: {
            hu: "Át akarom nézetni a projektem mappaszerkezetét és a fő modulomat egy Code Review keretében: [STRUKTÚRA + KÓD]. Adj visszajelzést olvashatóság, hibakezelés, tesztelhetőség és tiszta interfészek szempontjából!",
            en: "Run a senior code review on my flagship project structure and core module: [STRUCTURE + CODE]. Critique readability, error handling, testability, and interface boundaries."
          }
        },
        {
          id: "q23", xp: 500, hours: "5–6 h", skills: ["ship", "math"],
          title: { hu: "23. Küldetés: Angol Technikai Cikk & Vizuális Történetmesélés", en: "Quest 23: English Technical Article & Visual Storytelling" },
          summary: {
            hu: "Írj egy lebilincselő, 1200–1800 szavas angol nyelvű technikai blogcikket / mini-tanulmányt a projektedről: motiváció, matek/architektúra, mérési eredmények, őszinte korlátok és élő link — pont úgy, mint a legjobb AI mérnöki blogokon!",
            en: "Write an engaging 1,200–1,800 word English technical blog post / mini-paper about your project: problem, math/architecture, quantitative results, honest limitations, and live demo link — just like top AI lab engineering blogs!"
          },
          tasks: [
            { hu: "Strukturáld a cikket profi módon: Abstract -> Problem -> Method/Math -> Experiments & Ablations -> Limitations -> What I Learned.", en: "Structure cleanly: Abstract -> Problem -> Method/Math -> Experiments & Ablations -> Limitations -> What I Learned." },
            { hu: "Készíts 1 saját rendszerábrát + 2 tiszta eredménygrafikont (ne legyenek olvashatatlan feliratok!).", en: "Create 1 crisp architecture diagram + 2 clean result figures." },
            { hu: "Publikáld a cikket a saját GitHub Pages portfóliódon!", en: "Publish the article live on your GitHub Pages portfolio!" }
          ],
          deliverable: { hu: "Publikált angol technikai cikk a portfóliódon, ábrákkal és futtatható kóddal összekötve.", en: "Published English technical article on your portfolio linked directly to runnable code." },
          resources: [
            { label: "Distill.pub — Great Visual Explanations", url: "https://distill.pub/" },
            { label: "NGD Social & Sustainability Research Academies", url: "https://ngdgabi.github.io/ngd-study-academy/" }
          ],
          prompt: {
            hu: "Íme az angol nyelvű technikai cikkem vázlata: [SZÖVEG]. Lektoráld úgy, mint egy nemzetközi tech blog szerkesztője: hol túl terjengős, hol hiányzik számadat a bizonyításhoz, és milyen erősebb cím + nyitó bekezdés ragadná meg azonnal az olvasót?",
            en: "Edit my English technical article draft like a top engineering blog editor: [DRAFT]. Flag fluff, missing quantitative evidence, and suggest a sharper title + opening hook."
          }
        },
        {
          id: "q24", xp: 550, hours: "4–5 h", skills: ["ship", "python", "dl"],
          title: { hu: "24. Küldetés: Nyilvános Launch, Portfólió-Koronázás & Védési Próba", en: "Quest 24: Public Launch, Portfolio Crown & Final Defense Rehearsal" },
          summary: {
            hu: "Frissítsd a teljes GitHub portfóliódat mind a 6 Felvonás legjobb munkáival, teszteld le a zászlóshajó termékedet egy valódi felhasználón (Tóth Istvánon!), és készülj fel a nagy Hármas Védésre!",
            en: "Polish your complete GitHub portfolio showcasing your best builds across all 6 Acts, run a live usability test with a real user (István Tóth!), and rehearse your Final Triad Defense!"
          },
          tasks: [
            { hu: "Végezz egy 10 perces „néma felhasználói tesztet”: add oda a zászlóshajó appodat Istvánnak, és NE segíts neki — figyeld, hol akad meg, majd javítsd ki a UX-et!", en: "Run a 10-minute 'silent usability test': hand your flagship app to István without helping — note every friction point and fix the UX!" },
            { hu: "Állítsd össze a végleges GitHub profil README-det és portfólió oldaladat mind a 6 mérföldkő projektjével.", en: "Finalize your GitHub profile README and portfolio site showcasing all 6 milestone builds." },
            { hu: "Kattints a „Hármas Tanács riport (.md)” gombra, és küldd el Istvánnak és Gábor Dánielnek a védés előtt 24 órával!", en: "Click 'Export Triad Brief (.md)' and send your final portfolio package to István & Gábor Dániel 24 hours before defense!" }
          ],
          deliverable: { hu: "Teljes Pro Portfólió (6 mérföldkő-projekt + angol technikai cikk + élő zászlóshajó demó).", en: "Complete Pro Portfolio (6 milestone builds + English technical article + live flagship demo)." },
          resources: [
            { label: "Awesome GitHub Profile READMEs", url: "https://github.com/abhisheknaiidu/awesome-github-profile-readme" }
          ],
          prompt: {
            hu: "Holnap lesz a 15 perces élő védésem a zászlóshajó projektemről két mentor előtt (édesapám + egyetemi oktató/kutató). Itt a projektem leírása: [LEÍRÁS]. Tegyél fel 5 kőkemény védési kérdést egyenként, és értékeld a válaszaimat!",
            en: "Tomorrow is my 15-minute live defense before two mentors (my father + a university professor/researcher). Here is my project summary: [SUMMARY]. Grill me with 5 tough defense questions one by one and critique each answer!"
          }
        }
      ],
      minorBreakthroughs: [
        {
          id: "m6_1", afterQuest: "q22", xp: 150,
          title: { hu: "Kis Áttörés 6.1: Az első valódi felhasználói teszt (István próbálja ki!)", en: "Minor Breakthrough 6.1: First Real User Test (István Tests the Product!)" },
          plainBrief: {
            hu: "A fiad eljutott oda, hogy valódi, tesztelt, külső ember számára is használható szoftvert épített. Most te vagy az első valódi „ügyfél”!",
            en: "Your son has reached the point of shipping real, tested software built for other people. Today, you are his very first real user!"
          },
          questions: [
            { hu: "„Add ide az egeret 5 percre, ne szólj semmit — hadd próbáljam ki magamtól! Mi tetszik, és hol bizonytalanodtam el?”", en: "'Hand me the mouse for 5 minutes and stay silent — let me try it myself! Here is what felt intuitive and where I hesitated.'" },
            { hu: "„Kinek old meg ez valódi problémát? Fizetne-e érte valaki, vagy nyílt forráskódként a legerősebb?”", en: "'Who does this solve a real problem for? Would someone pay for it, or is it strongest as open-source?'" },
            { hu: "„Milyen érzés látni a zöld automatikus tesztpipát a GitHubon?”", en: "'How does it feel seeing automated tests pass with a green badge on GitHub?'" }
          ],
          greenFlags: { hu: "Nyitottan, védekezés nélkül jegyzeteli, ha felhasználóként elakadsz valahol — ez a profi mérnök legbiztosabb jele!", en: "Takes notes openly without getting defensive when you hit friction — the #1 hallmark of a real engineer!" },
          redFlags: { hu: "„Hát ezt tudnod kellett volna, hogy ide kell kattintani!” — emlékeztesd mosolyogva: a jó szoftver magától értetődő!", en: "Says 'you should have known to click there' — remind him warmly: great software is self-explanatory!" }
        },
        {
          id: "m6_2", afterQuest: "q24", xp: 150,
          title: { hu: "Kis Áttörés 6.2: Főpróba & Jövőkép (Egyetem, Versenyek, Karrier)", en: "Minor Breakthrough 6.2: Dress Rehearsal & Future Roadmap" },
          plainBrief: {
            hu: "Készen áll a teljes portfólió és az angol technikai cikk. Tartsatok egy laza 15 perces főpróbát a végső Hármas Védés előtt, és beszélgessetek arról, merre érdemes továbbmenni!",
            en: "The complete portfolio and English technical write-up are ready. Run a relaxed 15-minute dress rehearsal before the Final Triad Defense and talk about what's next!"
          },
          questions: [
            { hu: "„Tartsd meg nekem a 10 perces bemutatódat stopperrel — megnézzük, mi a legütősebb rész!”", en: "'Give me your 10-minute demo on a timer — let's find your strongest hook!'" },
            { hu: "„A 6 Felvonás közül melyik terület vonz a legjobban: matek/kutatás, mélytanulás, rendszermérnökség vagy terméképítés?”", en: "'Across all 6 Acts, what pulled you in most: math/research, deep learning, systems engineering, or product building?'" },
            { hu: "„Mire vagy a legbüszkébb magadban az elmúlt fél évből?”", en: "'What are you proudest of in yourself from this entire journey?'" }
          ],
          greenFlags: { hu: "Magabiztos, nyugodt, világos jövőképe van (OKTV, OTDK-előszoba, külföldi/hazai csúcsegyetem, nyílt forráskód vagy saját startup-ötlet).", en: "Calm, confident, with clear direction (competitions, research, top university applications, open source, or product ideas)." },
          redFlags: { hu: "Túl sokat akar belesűríteni 10 percbe — segíts neki a 3 legütősebb pontra szűkíteni!", en: "Tries to cram everything into 10 minutes — help him trim to his 3 sharpest moments!" }
        }
      ],
      majorBreakthrough: {
        id: "b6", xp: 800,
        bossTitle: { hu: "VÉGSŐ VÉDÉS (Főellenség #6): Profi MI-Termék + Angol Cikk + Teljes Portfólió", en: "FINAL DEFENSE (Boss #6): Pro AI Product + English Paper + Full Portfolio" },
        spec: {
          hu: "Ünnepélyes Hármas Záróvédés (Diák + Tóth István + Nagy Gábor Dániel): élő zászlóshajó termékdemó, angol technikai cikk, zöld CI tesztek és teljes 6-projektből álló GitHub portfólió + következő 1 éves karrier/versenyterv!",
          en: "Celebratory Final Triad Defense (Student + István Tóth + Gábor Dániel Nagy): live flagship demo, English technical article, green CI suite, complete 6-project GitHub portfolio, and a 1-year stretch roadmap!"
        },
        demoChecklist: [
          { hu: "10 perces profi élő demó (nulla elakadás, valós adatokkal és mérési számokkal)", en: "10-minute polished live demo (real data, quantitative metrics, honest limitations)" },
          { hu: "Angol nyelvű technikai cikk + élő GitHub Pages portfólió bemutatása", en: "Walk through your published English technical article & live GitHub Pages portfolio" },
          { hu: "Következő 12 hónapos terv bemutatása (pl. OKTV / Kaggle / Open-Source PR / Kutatási cikk)", en: "Present your next 12-month horizon (OKTV / Kaggle / Open-Source PR / Research preprint)" }
        ],
        istvanFocus: [
          { hu: "Visszatekintés: miben változott a fiad gondolkodása, önállósága és önbizalma a kezdetekhez képest?", en: "Looking back: how have your son's independence, mindset, and confidence evolved since Day 1?" },
          { hu: "Ünneplés! Mit csináltok együtt a diploma / Pro fokozat megünneplésére?", en: "Celebration! How will you celebrate earning the AI Builder Pro rank?" }
        ],
        gaborProbes: [
          { hu: "Ablációs kérdés: ha a zászlóshajó rendszeredből kivennéd a legbonyolultabb komponenst, pontosan mennyit romlana a metrika? Bizonyítható, hogy megérte a komplexitás?", en: "Ablation probe: if you removed your single most complex component, how much would the metric drop? Is the complexity justified?" },
          { hu: "Skálázási kérdés: ha holnap 10 000 diák kezdené el használni a termékedet egyszerre, mi törne el elsőként és hogyan terveznéd újra?", en: "Scale probe: if 10,000 students used your product simultaneously tomorrow, what breaks first and how would you redesign it?" },
          { hu: "Tudományos őszinteség: melyik az a két korlát a projektedben, amelyet egy szigorú bíráló elsőként kiszúrna?", en: "Scientific honesty: what are the two limitations a tough peer reviewer would flag first?" },
          { hu: "Következő nagy ugrás: melyik nyílt forráskódú projektbe, nemzetközi versenybe vagy kutatási témába érdemes közösen becsatlakozni a következő évben?", en: "Next big leap: which open-source repo, competition, or research collaboration should we target over the next 12 months?" }
        ],
        gateCriteria: { hu: "Teljes Pro Portfólió + élő védés sikeresen teljesítve -> AI Builder Pro Oklevél feloldva!", en: "Complete Pro Portfolio + live defense passed -> AI Builder Pro Certificate unlocked!" }
      },
      quiz: {
        q: { hu: "Mi az „ablációs vizsgálat” (ablation study) egy profi MI-projektben vagy cikkben?", en: "What is an 'ablation study' in a professional AI project or research paper?" },
        opts: [
          { hu: "Egyesével kikapcsolunk vagy leegyszerűsítünk egy-egy komponenst, hogy pontosan lemérjük, melyik mennyivel járul hozzá a végső teljesítményhez.", en: "Systematically removing or simplifying one component at a time to measure its exact contribution to performance." },
          { hu: "Töröljük a régi Git repókat.", en: "Deleting old Git repositories." },
          { hu: "Nagyobb betűméretet használunk a prezentációban.", en: "Using a larger font size in slides." }
        ],
        correct: 0,
        explain: { hu: "Az abláció különbözteti meg a tudományos mérnökséget a találgatástól: pontosan bizonyítja, mi működik és mi felesleges.", en: "Ablations separate rigorous engineering from guesswork by proving which components actually matter." }
      }
    }
  ],

  badges: [
    { id: "first_blood",  ico: "⚡", hu: "Első Szikra",           en: "First Spark",          cond: { hu: "Teljesítsd az 1. Küldetést", en: "Complete Quest 1" } },
    { id: "live_shipper", ico: "🌐", hu: "Élőben a Weben",        en: "Live on the Web",      cond: { hu: "Publikáld a portfóliódat (2. Küldetés)", en: "Ship your live portfolio (Quest 2)" } },
    { id: "father_bond",  ico: "🤝", hu: "Apa-Fia Szövetség",     en: "Father–Son Alliance",  cond: { hu: "Első megbeszélés Tóth Istvánnal", en: "First check-in with István Tóth" } },
    { id: "father_6",     ico: "🔥", hu: "6 Közös Áttörés",       en: "6 Shared Breakthroughs", cond: { hu: "6 kis áttörés megbeszélve Istvánnal", en: "6 minor breakthroughs discussed with István" } },
    { id: "triad_1",      ico: "🏛", hu: "Tanács Beavatott",      en: "Council Initiate",     cond: { hu: "1. Hármas Tanács sikeresen lezárva", en: "Pass Triad Council #1" } },
    { id: "math_wizard",  ico: "📐", hu: "NumPy Mágus",           en: "NumPy Wizard",         cond: { hu: "Teljesítsd a II. Felvonást", en: "Complete all quests in Act II" } },
    { id: "kaggle_pro",   ico: "📊", hu: "Adatdetektív",          en: "Data Detective",       cond: { hu: "Teljesítsd a III. Felvonást", en: "Complete all quests in Act III" } },
    { id: "micrograd",    ico: "🧠", hu: "Autograd Alkotó",       en: "Autograd Creator",     cond: { hu: "Építsd meg a 45 soros MicroGradot (Q13)", en: "Build 45-line MicroGrad (Q13)" } },
    { id: "gpt_builder",  ico: "🤖", hu: "Mini-GPT Tervező",      en: "Mini-GPT Builder",     cond: { hu: "Képezd ki a saját Mini-GPT-det (Q16)", en: "Train your own Mini-GPT (Q16)" } },
    { id: "eval_hawk",    ico: "🎯", hu: "Hallucináció-Vadász",   en: "Hallucination Hunter", cond: { hu: "Építsd meg a 30 kérdéses Eval Tesztpadot (Q20)", en: "Build the 30-item Eval Harness (Q20)" } },
    { id: "quiz_master",  ico: "🎓", hu: "Hibátlan Elmélet",      en: "Theory Ace",           cond: { hu: "Mind a 6 Felvonás kvíz hibátlan", en: "Ace all 6 Act Quick-Checks" } },
    { id: "pro_grad",     ico: "👑", hu: "Profi MI-Fejlesztő",    en: "AI Builder Pro",       cond: { hu: "Végső Hármas Védés (#6) sikeresen teljesítve", en: "Pass Final Triad Defense (#6)" } }
  ],

  chatgptPrompts: [
    {
      title: { hu: "1. Alapbeállítás — Szókratészi Mentor (Custom Instructions)", en: "1. Master Setup — Socratic Tutor (Custom Instructions)" },
      desc:  { hu: "Másold be a ChatGPT ($8) Beállítások -> Személyre szabás részbe! Ez garantálja, hogy tanítson, ne csak kész kódot dobjon ki.", en: "Paste into ChatGPT ($8) Settings -> Custom Instructions so it coaches your thinking instead of handing out copy-paste answers." },
      text:  {
        hu: "11. évfolyamos gimnazista vagyok erős matematikai és informatikai érdeklődéssel, jól tudok angolul. Önállóan tanulok MI-fejlesztést kezdőtől profi szintig.\nSzabályaid:\n1. SOHA ne adj teljes kész megoldókódot elsőre! Először segíts megérteni a matematikai/algoritmikus elvet, adj egy kis vázat, és kérdezz vissza.\n2. Ha hibás kódot mutatok, ne csak javítsd ki — kérdezz rá, hol gondolom a hibát, és mutasd meg, hogyan debuggoljam.\n3. Minden fontos fogalmat magyarázz el két szinten: (a) hétköznapi intuíció (amit édesapámnak is el tudok mesélni), (b) pontos matematikai/mérnöki forma.\n4. Légy tömör, pontos és bátorító — ha valamit jól oldok meg, adj egy opcionális haladó bónuszkérdést!",
        en: "I am an 11th-grade student with strong math & CS aptitude learning AI engineering from beginner to pro.\nYour rules:\n1. NEVER dump full solution code on the first turn. Explain the core math/algorithmic intuition, give a minimal scaffold, and ask a check question.\n2. When I paste buggy code, guide me to locate the bug myself rather than silently rewriting it.\n3. Explain key concepts on two levels: (a) everyday intuition (so I can explain it to my father), (b) precise mathematical/engineering formulation.\n4. Be concise, rigorous, and encouraging — when I solve something cleanly, offer one optional stretch challenge!"
      }
    },
    {
      title: { hu: "2. Hibakereső (Rubber Duck Debugger)", en: "2. Rubber-Duck Debugger" },
      desc:  { hu: "Ha 15 perce elakadtál egy hibával, így kérj valódi segítséget!", en: "Use this whenever you've been stuck on a bug for >15 minutes." },
      text:  {
        hu: "Elakadtam ezzel a hibával: [HIBAÜZENET].\nAmit vártam: [ELVÁRT EREDMÉNY].\nAmit kaptam: [TÉNYLEGES EREDMÉNY].\nAz én tippem a hibára: [SAJÁT TIPP].\nItt a releváns 20 sor kód: [KÓD].\nNe írd át egyből — mondd meg, jó irányba gyanakszom-e, és melyik 2 változó értékét nyomtassam ki a biztos diagnózishoz!",
        en: "I'm stuck on this error: [ERROR].\nExpected: [EXPECTED].\nActual: [ACTUAL].\nMy hypothesis: [HYPOTHESIS].\nRelevant 20 lines: [CODE].\nDon't rewrite it yet — tell me if my hypothesis is on track and which 2 variables I should print/inspect to isolate the root cause."
      }
    },
    {
      title: { hu: "3. Matek-Intuíció Fordító", en: "3. Math-to-Intuition Translator" },
      desc:  { hu: "Bármilyen ijesztő egyetemi képletet 2 perc alatt kézzelfoghatóvá tesz.", en: "Turns any intimidating university formula into concrete 2D/3D intuition." },
      text:  {
        hu: "Ezt a képletet látom a tananyagban: [KÉPLET].\n1. Mondd el 3 mondatban, milyen problémát old meg hétköznapi nyelven.\n2. Adj egy apró 2×2-es vagy 3-számos példát, amin kézzel végig tudom számolni.\n3. Írj 5 sor tiszta NumPy pszeudókódot, ami ugyanezt csinálja.",
        en: "I see this formula in my reading: [FORMULA].\n1. Explain in 3 plain sentences what problem it solves.\n2. Give a tiny 2×2 or 3-number concrete example I can compute by hand.\n3. Show the 5-line NumPy equivalent."
      }
    },
    {
      title: { hu: "4. Senior Code Reviewer", en: "4. Senior Code Reviewer" },
      desc:  { hu: "Minden küldetés végén futtasd le a kész kódodon!", en: "Run this at the end of every quest before pushing your final commit!" },
      text:  {
        hu: "Kérlek, tarts szigorú, de segítőkész Code Review-t ezen a Python fájlon! Értékeld 1–10-ig: (1) olvashatóság/elnevezések, (2) hibakezelés/edge-case-ek, (3) matematikai/algoritmikus tisztaság. Adj pontosan 3 konkrét javítási javaslatot (ne írd át helyettem az egész fájlt): [KÓD]",
        en: "Please run a rigorous, constructive Code Review on this Python file. Score 1–10 on (1) clarity/naming, (2) edge cases/error handling, (3) algorithmic cleanliness. Give exactly 3 specific improvement items without rewriting the whole file: [CODE]"
      }
    },
    {
      title: { hu: "5. Apa-Fia Előkészítő (Feynman-teszt)", en: "5. Father–Son Feynman Prep" },
      desc:  { hu: "Tóth Istvánnal való megbeszélés előtt próbáld ki a magyarázatodat!", en: "Test-drive your plain-language explanation before meeting István Tóth!" },
      text:  {
        hu: "Ma este édesapámnak szeretném elmagyarázni 3 percben, mit építettem ([PROJEKT]). Nem programozó, de nagyon logikusan gondolkodik. Íme a magyarázatom: [SAJÁT SZÖVEG]. Jelezd, hol használtam felesleges zsargont, és adj 2 olyan visszakérdezést, amit egy kíváncsi laikus feltenne!",
        en: "Tonight I want to explain my project ([PROJECT]) to my father in 3 minutes. He is sharp and logical, not a coder. Here is my explanation: [MY TEXT]. Flag any unnecessary jargon and ask 2 sharp questions a curious non-coder would ask!"
      }
    },
    {
      title: { hu: "6. Hármas Tanács Védési Szimulátor", en: "6. Triad Council Defense Simulator" },
      desc:  { hu: "Nagy Gábor Dániel technikai kérdései előtti bemelegítés!", en: "Warm-up drill before Gábor Dániel Nagy's deep technical stress-test!" },
      text:  {
        hu: "A [FELVONÁS] záróprojektemet védem meg holnap egy egyetemi kutató/oktató előtt. Itt a projektem leírása és eredményei: [LEÍRÁS]. Tegyél fel 4 kemény, mélyreható technikai kérdést (matek, edge-case, skálázás, korlátok) egyesével — várd meg minden válaszomat, és értékeld szigorúan!",
        en: "Tomorrow I defend my [ACT] capstone before a university researcher/professor. Here is my project summary & metrics: [SUMMARY]. Ask me 4 tough technical probe questions (math, edge cases, scaling, limitations) ONE AT A TIME and grade each answer honestly!"
      }
    }
  ],

  freeStack: [
    { name: "ChatGPT Go ($8/mo)", cat: "AI Tutor", cost: "$8 / hó", url: "https://chatgpt.com/", desc: { hu: "Szókratészi magántanár, hibakereső, kód-reviewer és angol lektor.", en: "Socratic private tutor, debugger, code reviewer, and English writing coach." } },
    { name: "NGD Study Academy (26 Courses)", cat: "Interactive Labs", cost: "FREE", url: "https://ngdgabi.github.io/ngd-study-academy/", desc: { hu: "26 saját, ingyenes, háromnyelvű interaktív kurzus (MicroGrad, RL, LLM Inference, Optimization, Neuron Workshop…).", en: "26 free trilingual interactive courses (MicroGrad, RL, LLM Inference, Optimization, Neuron Workshop…)." } },
    { name: "Google Colab (T4 GPU)", cat: "Cloud GPU", cost: "FREE", url: "https://colab.research.google.com/", desc: { hu: "Ingyenes NVIDIA T4 GPU felhőben PyTorch és Mini-GPT tanításhoz — böngészőből fut!", en: "Free cloud NVIDIA T4 GPU for PyTorch & Mini-GPT training directly in your browser." } },
    { name: "Kaggle (30h/wk GPU + Datasets)", cat: "ML & GPU", cost: "FREE", url: "https://www.kaggle.com/", desc: { hu: "Heti 30 óra ingyenes GPU, ezernyi valódi adathalmaz és valós ML-versenyek.", en: "30h/week free GPUs, thousands of real datasets, and live ML competitions." } },
    { name: "GitHub + Student Developer Pack", cat: "Code & Hosting", cost: "FREE", url: "https://education.github.com/pack", desc: { hu: "Ingyenes portfólió-hoszting (GitHub Pages), CI/CD (Actions) és rengeteg diák-kedvezmény.", en: "Free portfolio hosting (GitHub Pages), CI/CD (Actions), and free student pro tools." } },
    { name: "Hugging Face Spaces", cat: "AI App Hosting", cost: "FREE", url: "https://huggingface.co/spaces", desc: { hu: "Ingyenes élő demó-hoszting Python/Gradio MI-alkalmazásokhoz és nyílt modellekhez.", en: "Free live web hosting for Python/Gradio AI demos plus open-weight models." } },
    { name: "Ollama (Local Open LLMs)", cat: "Local AI", cost: "FREE", url: "https://ollama.com/", desc: { hu: "Nyílt súlyú modellek (Llama, Qwen, Gemma) 100% ingyenes, lokális futtatása.", en: "Run open-weight LLMs (Llama, Qwen, Gemma) 100% free locally on your laptop." } },
    { name: "VS Code + Python 3.12", cat: "IDE", cost: "FREE", url: "https://code.visualstudio.com/", desc: { hu: "A világ legnépszerűbb profi kódszerkesztője és futtatókörnyezete.", en: "Industry-standard pro code editor and Python runtime." } },
    { name: "3Blue1Brown & Karpathy Zero to Hero", cat: "Video Gold", cost: "FREE", url: "https://www.3blue1brown.com/", desc: { hu: "A világ legjobb vizuális matek- és mélytanulás-magyarázatai angolul.", en: "The best visual math and deep learning series on the internet." } }
  ]
};
