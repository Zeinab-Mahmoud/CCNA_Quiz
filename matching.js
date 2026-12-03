/* =========================================================
   CCNA Quiz - matching.js (وضع التوصيل)
   تختاري رقم سؤال، وبعدين حرف الإجابة. التصحيح فوري والاسكور بيتحسب.
   ========================================================= */
(() => {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

  const st = { ch: 1, answers: [], solved: {}, usedAns: new Set(), sel: null, correct: 0, attempts: 0, wrongPairs: new Set() };

  function shuffleNoFixed(n) {
    // ترتيب عشوائي بحيث ماتبقاش إجابة في نفس رقم سؤالها
    let p;
    do {
      p = Array.from({ length: n }, (_, i) => i);
      for (let i = n - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [p[i], p[j]] = [p[j], p[i]];
      }
    } while (p.some((v, i) => v === i));
    return p;
  }

  function start() {
    st.ch = Number(document.querySelector('input[name="m-chapter"]:checked').value);
    const items = MATCHING[st.ch].items;
    // answers[pos] = index السؤال اللي إجابته هنا
    st.answers = shuffleNoFixed(items.length);
    st.solved = {};
    st.usedAns = new Set();
    st.sel = null;
    st.correct = 0;
    st.attempts = 0;
    $("m-title").textContent = "وضع التوصيل - " + MATCHING[st.ch].title;
    $("m-done").hidden = true;
    render();
    setStatus("اختاري رقم سؤال من القايمة.", "");
    document.querySelectorAll("#screen-start,#screen-quiz,#screen-result").forEach((s) => (s.hidden = true));
    $("screen-match").hidden = false;
    window.scrollTo({ top: 0 });
  }

  function setStatus(text, kind) {
    const el = $("m-status");
    el.textContent = text;
    el.className = "m-status" + (kind ? " " + kind : "");
  }

  function render() {
    const items = MATCHING[st.ch].items;
    const qs = $("m-questions");
    const as = $("m-answers");
    qs.innerHTML = "";
    as.innerHTML = "";

    items.forEach(([q], i) => {
      const li = document.createElement("li");
      const b = document.createElement("button");
      b.type = "button";
      b.className = "m-item m-q";
      if (st.solved[i] !== undefined) b.classList.add("done");
      if (st.sel === i) b.classList.add("selected");
      b.disabled = st.solved[i] !== undefined;
      const k = document.createElement("span");
      k.className = "key";
      k.textContent = i + 1;
      const t = document.createElement("span");
      t.className = "txt";
      t.textContent = q;
      b.append(k, t);
      if (st.solved[i] !== undefined) {
        const bd = document.createElement("span");
        bd.className = "badge";
        bd.textContent = "✓ " + LETTERS[st.solved[i]];
        b.append(bd);
      }
      b.addEventListener("click", () => pickQ(i));
      li.appendChild(b);
      qs.appendChild(li);
    });

    st.answers.forEach((qIdx, pos) => {
      const li = document.createElement("li");
      const b = document.createElement("button");
      b.type = "button";
      b.className = "m-item m-a";
      const used = st.usedAns.has(pos);
      if (used) b.classList.add("done");
      b.disabled = used;
      const k = document.createElement("span");
      k.className = "key";
      k.textContent = LETTERS[pos];
      const t = document.createElement("span");
      t.className = "txt";
      t.textContent = items[qIdx][1];
      b.append(k, t);
      b.addEventListener("click", () => pickA(pos));
      li.appendChild(b);
      as.appendChild(li);
    });

    $("m-correct").textContent = st.correct;
    $("m-attempts").textContent = st.attempts;
    $("m-wrong").textContent = st.attempts - st.correct;
    $("m-progress").textContent = `${st.correct} من ${items.length} اتوصلوا`;
  }

  function pickQ(i) {
    if (st.solved[i] !== undefined) return;
    st.sel = i;
    render();
    setStatus(`السؤال ${i + 1} مختار. دلوقتي اختاري حرف الإجابة.`, "info");
  }

  function pickA(pos) {
    if (st.usedAns.has(pos)) return;
    if (st.sel === null) {
      setStatus("اختاري رقم السؤال الأول، وبعدين الحرف.", "info");
      return;
    }
    const q = st.sel;
    st.attempts++;
    if (st.answers[pos] === q) {
      st.correct++;
      st.solved[q] = pos;
      st.usedAns.add(pos);
      st.sel = null;
      render();
      setStatus(`صح ✓ السؤال ${q + 1} إجابته ${LETTERS[pos]}.`, "ok");
      finishCheck();
    } else {
      render();
      setStatus(`غلط ✗ ${LETTERS[pos]} مش إجابة السؤال ${q + 1}. جربي حرف تاني.`, "bad");
      const btn = document.querySelectorAll("#m-answers .m-a")[pos];
      if (btn) btn.classList.add("flash-bad");
    }
  }

  function finishCheck() {
    const total = MATCHING[st.ch].items.length;
    if (st.correct === total) {
      const pct = Math.round((total / st.attempts) * 100);
      const d = $("m-done");
      d.hidden = false;
      d.textContent = `خلصتي كل الأسئلة. النتيجة: ${total} صح من ${st.attempts} محاولة (دقة ${pct}%).`;
      d.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }

  $("btn-match-start").addEventListener("click", start);
  $("m-restart").addEventListener("click", start);
  $("m-home").addEventListener("click", () => {
    $("screen-match").hidden = true;
    $("screen-start").hidden = false;
    window.scrollTo({ top: 0 });
  });
})();
