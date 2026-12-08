# Hármas Tanács Protokoll — 6 Nagy Áttörés (HU / EN)
# Triad Council Protocol — 6 Major Breakthroughs (Student + István Tóth + Gábor Dániel Nagy)

> **HU:** A Hármas Tanács (Diák + Tóth István + Nagy Gábor Dániel) minden Felvonás végén (összesen 6 alkalommal, 35–45 percben) tartott mérföldkő-áttekintés. Nem vizsga — valódi mérnöki demónap és iránytű a következő szintre.
> **EN:** The Triad Council (Student + István Tóth + Gábor Dániel Nagy) meets at the end of each of the 6 Acts (35–45 minutes). It is not a school exam — it is a real engineering demo day and launchpad to the next tier.

## 40 Perces Menetrend / 40-Minute Meeting Agenda

- **0–10' — Diák — Élő Demó / Student — Live Demo:** Futtasd a projektet élőben! Mutass egy sikeres esetet ÉS egy hibát/korlátot, amit megtaláltál. _(Run the project live! Show one impressive success AND one edge case or limitation you discovered.)_
- **10–20' — Tóth István — Folyamat & Érthetőség / István Tóth — Process & Clarity:** Hogyan haladt a rutin? Mi okozta a legnagyobb elakadást? Érthető-e a projekt célja laikus szemmel is? _(How steady was the weekly rhythm? What caused the biggest frustration? Is the real-world value clear to a non-coder?)_
- **20–35' — Nagy Gábor Dániel — Mély Technikai Stressz-teszt / Gábor Dániel Nagy — Deep Technical Stress-Test:** 4 célzott szakmai kérdés, kód/matek mélyfúrás, architektúra-visszajelzés és következő szintű kihívás kijelölése. _(4 targeted technical probe questions, code/math deep dive, architecture critique, and setting the next stretch goal.)_
- **35–40' — Hármas Jóváhagyás & Szintlépés / Triad Sign-Off & Level Up:** Kapu átlépése (+500 XP), rövid írásos reflexió rögzítése, következő Felvonás megnyitása. _(Gate Pass (+500 XP), log brief takeaways, and unlock the next Act.)_

---

## Act 1: Főellenség #1: Élő Portfólió + Algoritmikus & Adat Mini-App
### Boss #1: Live Portfolio + Algorithmic & Data Mini-App (1–2. hét / Weeks 1–2 · +500 XP)
- **Projekt / Spec (HU):** Egy publikus GitHub repó + GitHub Pages oldal, amely összefogja a CLI játékot (tesztekkel), a 8 Project Euler benchmarkot és a valódi adathalmaz-elemzést tiszta angol dokumentációval.
- **Project Spec (EN):** A clean public GitHub repo + live GitHub Pages site uniting your tested CLI game, 8 Project Euler benchmarks, and real-world data report with crisp English documentation.
- **🎬 Élő Demó Ellenőrzőlista / Live Demo Checklist:**
  - [ ] Élőben futtatod a `pytest` / `assert` teszteket nulla hibával _(Run all unit tests live with zero failures)_
  - [ ] Megnyitod az élő GitHub Pages portfóliót és bemutatod a 3 grafikont _(Open your live GitHub Pages portfolio and walk through all 3 charts)_
  - [ ] Bemutatsz egy valós `git log` előzményt (tiszta, apró commitok, nem egyetlen 'upload') _(Show a clean `git log` history (small meaningful commits, not one giant upload))_
- **🤝 Tóth István szempontjai / István's Focus:**
  - Mennyire vált természetes rutinná a heti 4–6 óra önálló munka az iskola mellett? _(How smoothly did 4–6 hours/week of independent study fit alongside 11th-grade schoolwork?)_
  - Érthető volt-e a 3 adatgrafikon tanulsága laikus szemmel is? _(Was the takeaway of the 3 data charts crystal clear even without a coding background?)_
- **🔬 Nagy Gábor Dániel technikai kérdései / Gábor Dániel's Deep Technical Probes:**
  1. Magyarázd el táblán/papíron a Big-O különbséget a két Project Euler megoldásod között — pontosan hol keletkezik a gyorsulás?
     _Explain on paper the Big-O difference between your naive and optimized Project Euler solutions — where exactly does the speedup come from?_
  2. Ha a bemeneti CSV fájl 1000× nagyobb lenne (pl. 5 GB), hol akadna el a jelenlegi Python szkripted és hogyan írnád át streamelésre?
     _If your input CSV were 1,000× larger (5 GB), where would your current Python script crash and how would you refactor it to stream?_
  3. Mutass egy hibát, amit a tesztjeid még NEM fognak meg — írjunk rá együtt egy új edge-case tesztet!
     _Show one edge case your current tests do NOT catch — let's design a breaking test live._
  4. Milyen arányban használtad a ChatGPT-t gondolkodótársként vs. kódíróként? Mutass egy kedvenc beszélgetésedet!
     _What ratio of your ChatGPT use was Socratic reasoning vs. code generation? Show one favorite dialogue._
- **🏛 Szintlépési küszöb / Gate Criteria:** Működő publikus URL + tiszta Git-történet + magabiztos magyarázat idegen segítség nélkül. _(Working public URL + clean Git history + confident live explanation without reading off ChatGPT.)_

## Act 2: Főellenség #2: „Kézzelfogható Matek” Interaktív Mini-Motor
### Boss #2: 'Math You Can Touch' Pure-NumPy Mini-Engine (3–5. hét / Weeks 3–5 · +500 XP)
- **Projekt / Spec (HU):** Egyetlen letisztult, reprodukálható Colab notebook / GitHub repó, amely egyesíti a NumPy keresőmotort, az SVD fotótömörítőt, az SGD/Momentum/Adam kontúrversenyt és a Naive Bayes spamszűrőt — 0 db scikit-learn/PyTorch importtal!
- **Project Spec (EN):** One clean, reproducible Colab notebook + GitHub repo unifying your NumPy search engine, SVD image compressor, SGD/Momentum/Adam contour race, and Naive Bayes spam filter — with ZERO scikit-learn or PyTorch imports!
- **🎬 Élő Demó Ellenőrzőlista / Live Demo Checklist:**
  - [ ] Élő SVD tömörítés egy új képen + tömörítési arány leolvasása _(Run live SVD compression on a fresh image and read out the compression ratio)_
  - [ ] Élő spamszűrő-teszt Gábor Dániel és István által diktált trükkös mondatokkal _(Live spam-filter test with tricky adversarial sentences invented by István & Gábor Dániel)_
  - [ ] Kézzel felírt gradiens + numerikus ellenőrzés bemutatása _(Walk through one hand-derived gradient and its numerical verification)_
- **🤝 Tóth István szempontjai / István's Focus:**
  - Érzed-e, hogy a gimis matek most először „életre kelt” és értelmet nyert? _(Does school math feel noticeably more alive and purposeful now?)_
  - Melyik vizuális kísérletre vagy a legbüszkébb az eddigiek közül? _(Which visual experiment are you proudest to show off?)_
- **🔬 Nagy Gábor Dániel technikai kérdései / Gábor Dániel's Deep Technical Probes:**
  1. Mi történik a Naive Bayes spamszűrőddel, ha valaki „adversarial” támadást csinál (pl. 100 jó szót ír egy spam végére)? Miért hibázik a függetlenségi feltételezés?
     _What happens to your Naive Bayes filter under an adversarial attack (appending 100 benign words to spam)? Where does the conditional independence assumption break?_
  2. Az SVD felbontásnál hogyan választanád meg automatikusan a `k` rangot úgy, hogy a kép „energiájának” (Frobenius-norma²) pontosan 95%-át megtartsd?
     _In SVD, how would you automatically choose rank `k` to preserve exactly 95% of the matrix's energy (squared Frobenius norm)?_
  3. Miért leng ki (oszcillál) az SGD egy keskeny, meredek falú völgyben (rossz kondíciószám), és hogyan korrigálja ezt az Adam adaptív nevezője?
     _Why does plain SGD oscillate across a narrow steep canyon (high condition number), and how does Adam's adaptive denominator dampen that?_
  4. Ha a keresőmotorod 100 000 dokumentumot kapna, miért lenne lassú a teljes mátrixszorzás, és mi az ANN (közelítő legközelebbi szomszéd) alapötlete?
     _If your search engine grew to 100,000 documents, why would brute-force matrix multiplication get slow, and what is the core idea of ANN search?_
- **🏛 Szintlépési küszöb / Gate Criteria:** Mind a 4 NumPy-motor nulláról fut + magabiztos geometriai és valószínűségi intuíció. _(All 4 pure-NumPy engines run cleanly + solid geometric and probabilistic intuition.)_

## Act 3: Főellenség #3: Teljes, Reprodukálható ML Predikciós Pipeline
### Boss #3: End-to-End Reproducible ML Prediction Pipeline (6–8. hét / Weeks 6–8 · +500 XP)
- **Projekt / Spec (HU):** Komplett, szivárgásmentes `scikit-learn` + `XGBoost/LightGBM` predikciós projekt valós adaton: EDA, 5-fold CV, kísérleti napló, SHAP értelmezhetőség és őszinte hibaelemzés GitHubon.
- **Project Spec (EN):** A leak-free, reproducible ML pipeline on a real dataset: EDA, 5-fold CV, hypothesis-driven feature engineering log, SHAP explainability, and honest failure post-mortem on GitHub.
- **🎬 Élő Demó Ellenőrzőlista / Live Demo Checklist:**
  - [ ] Bemutatod a kísérleti táblázatot: Baseline -> Feature Engineering -> Tuning -> Final CV _(Walk through your experiment table: Baseline -> Feature Engineering -> Tuning -> Final CV)_
  - [ ] Élőben lefuttatsz egy SHAP waterfall ábrát egy konkrét adatsorra _(Generate a live SHAP waterfall explanation for a specific test sample)_
  - [ ] Megindoklod, milyen üzleti/tudományos költség alapján választottad meg a döntési küszöböt _(Justify your decision threshold based on asymmetric real-world error costs)_
- **🤝 Tóth István szempontjai / István's Focus:**
  - Mennyire érthető a 10 hibás eset elemzése — kiderült-e belőle valami emberileg is izgalmas? _(Was the error analysis understandable — did it reveal anything genuinely interesting about the real world?)_
  - Hogyan viselte, amikor egy jónak tűnő ötlet mégis rontotta a validációs eredményt? _(How did he handle it when a promising idea actually hurt validation performance?)_
- **🔬 Nagy Gábor Dániel technikai kérdései / Gábor Dániel's Deep Technical Probes:**
  1. Hogyan bizonyítod, hogy a Pipeline-odban ZERO adatszivárgás van (beleértve a hiányzó értékek pótlását és a target encodingot)?
     _Prove there is ZERO data leakage anywhere in your pipeline (including imputation, scaling, and target encoding)._
  2. Miért képes a Gradient Boosted Decision Tree nemlineáris interakciókat megtanulni automatikusan, míg a logisztikus regresszió nem?
     _Why do Gradient Boosted Trees automatically capture non-linear feature interactions while logistic regression cannot?_
  3. A SHAP értékek korreláló változóknál becsapósak lehetnek — hol látsz multikollinearitást az adataidban?
     _SHAP values can be misleading under correlated features — where do you see multicollinearity in your dataset?_
  4. Ha a tesztadatod időbeli sorozat lenne (pl. 2025 -> 2026), miért lenne tilos a véletlenszerű 5-fold CV?
     _If this dataset were time-ordered (2025 -> 2026), why would random 5-fold CV be invalid, and what split would you use instead?_
- **🏛 Szintlépési küszöb / Gate Criteria:** Szivárgásmentes CV + bizonyított javulás baseline felett + érett hibaelemzés. _(Leak-free CV + proven improvement over baseline + mature error post-mortem.)_

## Act 4: Főellenség #4: Saját MicroGrad + Kiképzett Mini-GPT Élő Demó
### Boss #4: Scratch-Built MicroGrad + Trained Mini-GPT Live Demo (9–12. hét / Weeks 9–12 · +500 XP)
- **Projekt / Spec (HU):** Két zászlóshajó-repó: (1) 45 soros MicroGrad PyTorch-paritásteszttel, (2) saját ~180 soros Mini-GPT kiképezve Colab T4 GPU-n, élő generálással (állítható `temperature` / `top-k`) és Attention-hőtérképpel.
- **Project Spec (EN):** Two flagship repos: (1) 45-line MicroGrad with PyTorch gradient parity test, (2) ~180-line Mini-GPT trained on free Colab GPU with live sampling (`temperature` / `top-k`) and Attention heatmaps.
- **🎬 Élő Demó Ellenőrzőlista / Live Demo Checklist:**
  - [ ] Élőben futtatod a MicroGrad vs. PyTorch gradiens-ellenőrzést _(Run live MicroGrad vs. PyTorch gradient parity check)_
  - [ ] Élőben generálsz a saját Mini-GPT-vel `temperature = 0.2`, `0.8` és `1.5` mellett — megmutatva a különbséget! _(Generate live samples from your Mini-GPT at `temperature = 0.2`, `0.8`, and `1.5`!)_
  - [ ] Megmutatod és értelmezed az egyik Transformer-fej Attention-hőtérképét _(Display and interpret one Transformer head's Attention heatmap)_
- **🤝 Tóth István szempontjai / István's Focus:**
  - Emlékszel még 2 hónappal ezelőttre? Honnan indultál (első Python fájl) és hol tartasz most (saját GPT)! _(Look back 2 months: from your very first Python script to training your own GPT!)_
  - Melyik részhez kellett a legtöbb kitartás az elmúlt hónapban? _(Which part demanded the most grit over the past month?)_
- **🔬 Nagy Gábor Dániel technikai kérdései / Gábor Dániel's Deep Technical Probes:**
  1. Írd fel táblán a `softmax(QKᵀ / √d_k) V` mátrixméreteit `(B, H, T, C)` jelöléssel! Miért `O(T²)` a kontextusablak költsége?
     _Write down the exact tensor shapes `(B, H, T, C)` through `softmax(QKᵀ / √d_k) V`. Why does context length scale as `O(T²)`?_
  2. Miért omlik össze egy 12-rétegű Transformer tanítása Residual Connectionök és LayerNorm nélkül (vanishing/exploding gradients)?
     _Why does training a 12-layer Transformer collapse without Residual Connections and LayerNorm?_
  3. A `temperature` paraméter pontosan hogyan változtatja meg a logitok eloszlását a `softmax` előtt? Mi történik `T -> 0` és `T -> ∞` határesetben?
     _How exactly does `temperature` transform logits before `softmax`? What happens as `T -> 0` and `T -> ∞`?_
  4. Miért használnak a valódi LLM-ek BPE tokenizálót karakter-szintű tokenizálás helyett?
     _Why do production LLMs use BPE subword tokenization instead of character-level tokens?_
- **🏛 Szintlépési küszöb / Gate Criteria:** Nulláról megírt MicroGrad + valóban konvergáló Mini-GPT + pontos tenzorméret- és Attention-értés. _(Scratch-built MicroGrad + converging Mini-GPT + accurate tensor-shape & Attention mastery.)_

## Act 5: Főellenség #5: Ellenőrzött Domain RAG Eszköz + Eval Riport
### Boss #5: Verified Domain RAG Assistant + Automated Eval Scorecard (13–15. hét / Weeks 13–15 · +500 XP)
- **Projekt / Spec (HU):** Zero-framework hibrid RAG rendszer (BM25 + Dense + RRF) egy valódi szakszövegre/tankönyvre, publikus demóval (Hugging Face Spaces / lokális app) és 30 kérdéses A/B eval riporttal (Recall@5 + Faithfulness + Trap Refusal).
- **Project Spec (EN):** A zero-framework hybrid RAG system (BM25 + Dense + RRF) over real textbooks/papers, with a working demo UI and an automated 30-question A/B eval scorecard (Recall@5 + Faithfulness + Trap Refusal).
- **🎬 Élő Demó Ellenőrzőlista / Live Demo Checklist:**
  - [ ] Élőben futtatod a `python eval_harness.py` parancsot és megmutatod a 30 kérdéses mérőszámokat _(Run `python eval_harness.py` live and present the 30-question metrics)_
  - [ ] István és Gábor Dániel 1-1 élő kérdést tesz fel a dokumentumról (köztük egy becsapósat!) _(István and Gábor Dániel each ask a live question (including one out-of-scope trap!))_
  - [ ] Bemutatod az előtte/utána A/B optimalizálás táblázatát _(Present your before/after A/B optimization table)_
- **🤝 Tóth István szempontjai / István's Focus:**
  - Milyen érzés már olyan rendszert építeni, amit valódi emberek (akár osztálytársak vagy tanárok) is használhatnak? _(How does it feel building a real AI tool that classmates or teachers could actually use?)_
  - Mennyire bízol most jobban vagy kevésbé a nagy MI-rendszerekben azóta, hogy látod a belsejüket? _(Do you trust big AI systems more or less now that you understand how they work under the hood?)_
- **🔬 Nagy Gábor Dániel technikai kérdései / Gábor Dániel's Deep Technical Probes:**
  1. Számold ki a KV-cache méretét egy 32 rétegű, 8 KV-fejes (GQA), `d_head = 128`, FP16 modellnél `8 192` token kontextushoz!
     _Calculate the exact KV-cache memory for a 32-layer, 8-KV-head (GQA), `d_head = 128`, FP16 model at `8,192` tokens context!_
  2. Mikor bukik meg a `chunk_size = 500` karakteres vágás (pl. táblázatok, képletek, kereszthivatkozások), és hogyan oldanád meg strukturáltan?
     _Where does naive 500-char chunking fail (tables, equations, cross-references), and how would you redesign chunking structurally?_
  3. Ha a keresőd Recall@5 értéke 95%, de a válaszpontosság csak 72%, hol van a szűk keresztmetszet — és mit teszel?
     _If your retriever hits 95% Recall@5 but final answer accuracy is only 72%, where is the bottleneck and how do you fix it?_
  4. Miért veszélyes „LLM-as-a-Judge”-t használni ugyanazzal a modellel, amelyik a választ generálta (self-preference bias)?
     _Why is using the same LLM as both generator and judge dangerous (self-preference bias)?_
- **🏛 Szintlépési küszöb / Gate Criteria:** Recall@5 ≥ 85% + csapdakérdés-visszautasítás ≥ 83% (5/6) + tiszta rendszerszintű gondolkodás. _(Recall@5 ≥ 85% + trap refusal ≥ 83% (5/6) + crisp systems-level reasoning.)_

## Act 6: VÉGSŐ VÉDÉS (Főellenség #6): Profi MI-Termék + Angol Cikk + Teljes Portfólió
### FINAL DEFENSE (Boss #6): Pro AI Product + English Paper + Full Portfolio (16–18. hét / Weeks 16–18 · +800 XP)
- **Projekt / Spec (HU):** Ünnepélyes Hármas Záróvédés (Diák + Tóth István + Nagy Gábor Dániel): élő zászlóshajó termékdemó, angol technikai cikk, zöld CI tesztek és teljes 6-projektből álló GitHub portfólió + következő 1 éves karrier/versenyterv!
- **Project Spec (EN):** Celebratory Final Triad Defense (Student + István Tóth + Gábor Dániel Nagy): live flagship demo, English technical article, green CI suite, complete 6-project GitHub portfolio, and a 1-year stretch roadmap!
- **🎬 Élő Demó Ellenőrzőlista / Live Demo Checklist:**
  - [ ] 10 perces profi élő demó (nulla elakadás, valós adatokkal és mérési számokkal) _(10-minute polished live demo (real data, quantitative metrics, honest limitations))_
  - [ ] Angol nyelvű technikai cikk + élő GitHub Pages portfólió bemutatása _(Walk through your published English technical article & live GitHub Pages portfolio)_
  - [ ] Következő 12 hónapos terv bemutatása (pl. OKTV / Kaggle / Open-Source PR / Kutatási cikk) _(Present your next 12-month horizon (OKTV / Kaggle / Open-Source PR / Research preprint))_
- **🤝 Tóth István szempontjai / István's Focus:**
  - Visszatekintés: miben változott a fiad gondolkodása, önállósága és önbizalma a kezdetekhez képest? _(Looking back: how have your son's independence, mindset, and confidence evolved since Day 1?)_
  - Ünneplés! Mit csináltok együtt a diploma / Pro fokozat megünneplésére? _(Celebration! How will you celebrate earning the AI Builder Pro rank?)_
- **🔬 Nagy Gábor Dániel technikai kérdései / Gábor Dániel's Deep Technical Probes:**
  1. Ablációs kérdés: ha a zászlóshajó rendszeredből kivennéd a legbonyolultabb komponenst, pontosan mennyit romlana a metrika? Bizonyítható, hogy megérte a komplexitás?
     _Ablation probe: if you removed your single most complex component, how much would the metric drop? Is the complexity justified?_
  2. Skálázási kérdés: ha holnap 10 000 diák kezdené el használni a termékedet egyszerre, mi törne el elsőként és hogyan terveznéd újra?
     _Scale probe: if 10,000 students used your product simultaneously tomorrow, what breaks first and how would you redesign it?_
  3. Tudományos őszinteség: melyik az a két korlát a projektedben, amelyet egy szigorú bíráló elsőként kiszúrna?
     _Scientific honesty: what are the two limitations a tough peer reviewer would flag first?_
  4. Következő nagy ugrás: melyik nyílt forráskódú projektbe, nemzetközi versenybe vagy kutatási témába érdemes közösen becsatlakozni a következő évben?
     _Next big leap: which open-source repo, competition, or research collaboration should we target over the next 12 months?_
- **🏛 Szintlépési küszöb / Gate Criteria:** Teljes Pro Portfólió + élő védés sikeresen teljesítve -> AI Builder Pro Oklevél feloldva! _(Complete Pro Portfolio + live defense passed -> AI Builder Pro Certificate unlocked!)_
