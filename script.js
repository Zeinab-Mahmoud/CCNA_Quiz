/* =========================================================
   CCNA Quiz - script.js
   - تصحيح فوري أول ما تختار الإجابة
   - الأسئلة اللي فيها "Choose two/three" بتتصحح أول ما تختار العدد المطلوب
   - في الآخر: الاسكور + إعادة الكويز كله أو حل الأسئلة الغلط بس
     لحد ما تقفل كل الأسئلة صح
   ========================================================= */

(() => {
  "use strict";

  const $ = (id) => document.getElementById(id);

  const screens = {
    start: $("screen-start"),
    quiz: $("screen-quiz"),
    result: $("screen-result"),
  };

  const AR_NUM = { 2: "إجابتين", 3: "3 إجابات", 4: "4 إجابات" };

  /* ---------- الحالة ---------- */
  const state = {
    scope: [],            // الأسئلة المختارة (حسب الفصل)
    mode: "full",         // "full" = كويز كامل | "review" = مراجعة الأخطاء
    queue: [],            // أسئلة الجولة الحالية
    idx: 0,
    selected: new Set(),
    answered: false,
    roundCorrect: 0,
    roundWrong: [],       // أسئلة اتغلط فيها في الجولة دي
    remaining: new Set(), // ids الأسئلة اللي لسه ماتحلتش صح
    first: null,          // نتيجة المحاولة الأولى {correct, total}
    rounds: 0,            // عدد جولات المراجعة
    segStatus: [],        // حالة كل سؤال في الجولة (للشريط)
    history: [],          // إجابات الجولة الحالية (علشان نقدر نرجع لسؤال قبله)
  };

  /* ---------- أدوات صغيرة ---------- */
  function show(name) {
    Object.entries(screens).forEach(([key, el]) => {
      el.hidden = key !== name;
    });
    window.scrollTo({ top: 0 });
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function sameSet(set, arr) {
    return set.size === arr.length && arr.every((k) => set.has(k));
  }

  function chapterName(n) {
    return n === 1 ? "الفصل الأول: IP Routing" : "الفصل الثاني: EIGRP & OSPF";
  }

  /* ---------- شاشة البداية ---------- */
  function initStart() {
    $("count-all").textContent = `(${QUESTIONS.length})`;
    $("count-1").textContent = `(${QUESTIONS.filter((q) => q.chapter === 1).length})`;
    $("count-2").textContent = `(${QUESTIONS.filter((q) => q.chapter === 2).length})`;
  }

  function startFull() {
    state.mode = "full";
    state.remaining = new Set();
    state.first = null;
    state.rounds = 0;
    startRound(state.scope);
  }

  function startRound(list) {
    const useShuffle = $("opt-shuffle").checked;
    state.queue = useShuffle ? shuffle(list) : list.slice();
    state.idx = 0;
    state.roundCorrect = 0;
    state.roundWrong = [];
    state.segStatus = state.queue.map(() => "pending");
    state.history = [];
    show("quiz");
    renderQuestion();
  }

  /* ---------- عرض سؤال ---------- */
  function renderQuestion() {
    const q = state.queue[state.idx];
    state.selected = new Set();
    state.answered = false;

    $("mode-label").textContent =
      state.mode === "full" ? "الكويز" : `مراجعة الأخطاء - جولة ${state.rounds}`;
    $("progress-text").textContent = `سؤال ${state.idx + 1} من ${state.queue.length}`;
    $("q-chapter").textContent = `${chapterName(q.chapter)} - س${q.num}`;

    const multi = q.answer.length > 1;
    $("q-hint").textContent = multi ? `اختار ${AR_NUM[q.answer.length] || q.answer.length}` : "اختار إجابة واحدة";

    $("q-text").textContent = q.q;

    const fig = $("q-figure");
    fig.hidden = !q.figure;
    fig.textContent = q.figure || "";

    const code = $("q-code");
    code.hidden = !q.code;
    code.textContent = q.code || "";

    const list = $("options");
    list.innerHTML = "";
    q.options.forEach(([key, text]) => {
      const li = document.createElement("li");
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option";
      btn.dataset.key = key;
      btn.setAttribute("aria-pressed", "false");

      const k = document.createElement("span");
      k.className = "key";
      k.textContent = key;

      const t = document.createElement("span");
      t.className = "txt";
      t.textContent = text;

      const b = document.createElement("span");
      b.className = "badge";

      btn.append(k, t, b);
      btn.addEventListener("click", () => onPick(q, key));
      li.appendChild(btn);
      list.appendChild(li);
    });

    $("feedback").hidden = true;
    $("feedback").className = "feedback";
    $("btn-next").hidden = true;
    const prevBtn = $("btn-prev");
    if (prevBtn) prevBtn.hidden = state.idx === 0;

    // لو السؤال اتجاوب قبل كده (رجوع لسؤال سابق) نعرضه بإجابتك والشرح
    const saved = state.history[state.idx];
    if (saved) {
      state.selected = new Set(saved.selected);
      state.answered = true;
      paintGrade(q, saved.correct, false);
    }

    renderSegments();
  }

  function renderSegments() {
    const box = $("segments");
    box.innerHTML = "";
    state.segStatus.forEach((status, i) => {
      const s = document.createElement("span");
      s.className = "seg";
      if (i === state.idx && !state.answered) s.classList.add("current");
      else if (status !== "pending") s.classList.add(status);
      box.appendChild(s);
    });
  }

  /* ---------- اختيار إجابة ---------- */
  function onPick(q, key) {
    if (state.answered) return;
    const need = q.answer.length;

    if (need === 1) {
      state.selected = new Set([key]);
      paintSelection();
      grade(q);
      return;
    }

    // اختيار متعدد: كليك تاني بيلغي الاختيار
    if (state.selected.has(key)) state.selected.delete(key);
    else state.selected.add(key);
    paintSelection();

    if (state.selected.size === need) grade(q);
  }

  function paintSelection() {
    document.querySelectorAll("#options .option").forEach((btn) => {
      const on = state.selected.has(btn.dataset.key);
      btn.classList.toggle("selected", on);
      btn.setAttribute("aria-pressed", String(on));
    });
  }

  /* ---------- التصحيح ---------- */
  function grade(q) {
    state.answered = true;
    const isCorrect = sameSet(state.selected, q.answer);

    if (isCorrect) {
      state.roundCorrect++;
      state.remaining.delete(q.id);
    } else {
      state.roundWrong.push(q);
      state.remaining.add(q.id);
    }
    state.segStatus[state.idx] = isCorrect ? "correct" : "wrong";
    state.history[state.idx] = { selected: Array.from(state.selected), correct: isCorrect };

    paintGrade(q, isCorrect, true);
  }

  // بيلوّن الاختيارات ويعرض الشرح (fresh = true أول مرة تجاوبي، false وانتي راجعة)
  function paintGrade(q, isCorrect, fresh) {
    document.querySelectorAll("#options .option").forEach((btn) => {
      const key = btn.dataset.key;
      const picked = state.selected.has(key);
      const right = q.answer.includes(key);
      const badge = btn.querySelector(".badge");

      btn.disabled = true;
      btn.classList.remove("selected");

      if (picked && right) {
        btn.classList.add("correct");
        badge.textContent = "صح";
      } else if (picked && !right) {
        btn.classList.add("wrong");
        badge.textContent = "غلط";
      } else if (!picked && right) {
        btn.classList.add("missed");
        badge.textContent = "الإجابة الصح";
      } else {
        btn.classList.add("faded");
      }
    });

    const fb = $("feedback");
    fb.className = "feedback " + (isCorrect ? "is-correct" : "is-wrong");
    $("fb-verdict").textContent = isCorrect ? "إجابة صحيحة ✓" : "إجابة غلط ✗";

    const fbCorrect = $("fb-correct");
    if (isCorrect) {
      fbCorrect.hidden = true;
    } else {
      fbCorrect.hidden = false;
      fbCorrect.innerHTML = "الصح هو: <bdi dir=\"ltr\">" + q.answer.join(", ") + "</bdi>";
    }

    $("fb-question").textContent = q.qAr;
    $("fb-explain").innerHTML = q.explain; // محتوى ثابت من questions.js
    fb.hidden = false;

    const last = state.idx === state.queue.length - 1;
    const next = $("btn-next");
    next.textContent = last ? "عرض النتيجة" : "السؤال التالي";
    next.hidden = false;

    if (fresh) {
      next.focus({ preventScroll: true });
      fb.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }

    renderSegments();
  }

  function goNext() {
    if (state.idx < state.queue.length - 1) {
      state.idx++;
      renderQuestion();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      showResult();
    }
  }

  function goPrev() {
    if (state.idx === 0) return;
    state.idx--;
    renderQuestion();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* ---------- النتيجة ---------- */
  function showResult() {
    const total = state.queue.length;
    const correct = state.roundCorrect;
    const percent = Math.round((correct / total) * 100);
    const left = state.remaining.size;

    if (state.mode === "full") {
      state.first = { correct, total };
    }

    $("result-kicker").textContent =
      state.mode === "full" ? "نتيجتك" : `نتيجة جولة المراجعة ${state.rounds}`;
    $("score-num").textContent = correct;
    $("score-of").textContent = `/ ${total}`;
    $("score-percent").textContent = `${percent}%`;

    // رسالة حسب النتيجة
    let msg;
    if (state.mode === "review" && left === 0) {
      msg = "قفلت كل الأسئلة صح. الاسكور اتقفل بنجاح!";
    } else if (percent === 100) {
      msg = "ممتاز، جاوبت كل الأسئلة صح من أول مرة.";
    } else if (percent >= 80) {
      msg = "نتيجة قوية. راجعي الأسئلة الغلط وهتبقي جاهزة.";
    } else if (percent >= 60) {
      msg = "كويس، بس فيه نقاط محتاجة مراجعة. حلي الأسئلة الغلط تاني.";
    } else {
      msg = "محتاجة مراجعة أكتر. اقري الشرح بتاع كل سؤال غلط وحاولي تاني.";
    }
    $("result-msg").textContent = msg;

    // نتيجة المحاولة الأولى تفضل ظاهرة في جولات المراجعة
    const firstEl = $("result-first");
    if (state.mode === "review" && state.first) {
      firstEl.hidden = false;
      firstEl.textContent =
        `نتيجتك في المحاولة الأولى: ${state.first.correct} من ${state.first.total}. ` +
        (left === 0 ? "ودلوقتي كل الأسئلة اتحلت صح." : `باقي ${left} سؤال لسه محتاج يتحل صح.`);
    } else {
      firstEl.hidden = true;
    }

    // قايمة الأسئلة الغلط في الجولة
    const box = $("wrong-box");
    const ul = $("wrong-list");
    ul.innerHTML = "";
    if (state.roundWrong.length) {
      box.hidden = false;
      $("wrong-title").textContent = `الأسئلة اللي غلطت فيها (${state.roundWrong.length})`;
      state.roundWrong.forEach((q) => {
        const li = document.createElement("li");
        const id = document.createElement("span");
        id.className = "w-id";
        id.textContent = `ف${q.chapter} س${q.num}`;
        const t = document.createElement("span");
        t.className = "w-q";
        const firstLine = q.q.split("\n")[0];
        t.textContent = firstLine.length > 110 ? firstLine.slice(0, 110) + "..." : firstLine;
        li.append(id, t);
        ul.appendChild(li);
      });
    } else {
      box.hidden = true;
    }

    // الأزرار
    const retry = $("btn-retry-wrong");
    if (left > 0) {
      retry.hidden = false;
      retry.textContent = `حل الأسئلة الغلط بس (${left})`;
    } else {
      retry.hidden = true;
    }

    show("result");
  }

  function retryWrong() {
    const list = state.scope.filter((q) => state.remaining.has(q.id));
    if (!list.length) return;
    state.mode = "review";
    state.rounds++;
    startRound(list);
  }

  /* ---------- الأزرار ---------- */
  $("btn-start").addEventListener("click", () => {
    const chosen = document.querySelector('input[name="chapter"]:checked').value;
    state.scope =
      chosen === "all" ? QUESTIONS.slice() : QUESTIONS.filter((q) => String(q.chapter) === chosen);
    startFull();
  });

  $("btn-next").addEventListener("click", goNext);
  const prevBtnEl = $("btn-prev");
  if (prevBtnEl) prevBtnEl.addEventListener("click", goPrev);
  $("btn-retry-wrong").addEventListener("click", retryWrong);
  $("btn-restart").addEventListener("click", startFull);
  $("btn-home").addEventListener("click", () => show("start"));

  initStart();
})();
