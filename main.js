/* =============================================
   DIGITAL CONNECTIONS — MAIN JAVASCRIPT
   All interactivity lives here
   ============================================= */

/* ─────────────────────────────────────────────
   1. BOOT SCREEN
   ───────────────────────────────────────────── */
const bootMessages = [
  "Initializing hypertext modules...",
  "Loading intertext database...",
  "Connecting to Digital Paradise...",
  "Decoding cultural references...",
  "Mapping hyperlink pathways...",
  "Booting meaning-making engine...",
  "SYSTEM READY."
];

let bootProgress  = 0;
let bootDone      = false;
let bootInterval  = null;

function getEl(id) { return document.getElementById(id); }

function runBoot() {
  const bootBar    = getEl("boot-bar");
  const bootStatus = getEl("boot-status");
  let i = 0;

  bootInterval = setInterval(() => {
    bootProgress = Math.min(bootProgress + 14, 100);
    bootBar.style.width = bootProgress + "%";
    if (i < bootMessages.length) {
      bootStatus.textContent = bootMessages[i];
      i++;
    }
    if (bootProgress >= 100) {
      clearInterval(bootInterval);
      bootInterval = null;
      setTimeout(showDialog, 500);
    }
  }, 280);
}

function skipBoot(e) {
  if (bootDone) return;
  bootDone = true;
  if (bootInterval) { clearInterval(bootInterval); bootInterval = null; }
  const bootBar    = getEl("boot-bar");
  const bootStatus = getEl("boot-status");
  bootBar.style.width   = "100%";
  bootStatus.textContent = "SYSTEM READY.";
  setTimeout(showDialog, 200);
}

function showDialog() {
  getEl("boot-screen").style.display = "none";
  getEl("dialog-overlay").style.display = "flex";
}

function closeDialog() {
  getEl("dialog-overlay").style.display = "none";
  enterSite();
}

function enterSite() {
  getEl("dialog-overlay").style.display = "none";
  const site = getEl("main-site");
  site.style.display    = "block";
  site.style.opacity    = "0";
  site.style.transition = "opacity 0.6s ease";
  requestAnimationFrame(() => {
    requestAnimationFrame(() => { site.style.opacity = "1"; });
  });
  startCursorTrail();
  initScrollReveal();
  setTimeout(initQuiz, 400);
}

window.addEventListener("DOMContentLoaded", () => {
  runBoot();
  // Skip on keypress
  document.addEventListener("keydown", skipBoot, { once: true });
  // Skip on click — but only on the boot screen itself
  getEl("boot-screen").addEventListener("click", skipBoot, { once: true });
});


/* ─────────────────────────────────────────────
   2. MOBILE NAV
   ───────────────────────────────────────────── */
function toggleMenu() {
  const menu = document.getElementById("mobile-menu");
  menu.classList.toggle("open");
}


/* ─────────────────────────────────────────────
   3. DEFINITION CARD TOGGLE (click to expand)
   ───────────────────────────────────────────── */
function toggleDef(id) {
  const expanded = document.getElementById("exp-" + id);
  const arrow    = document.getElementById("arrow-" + id);
  const isOpen   = expanded.classList.contains("open");

  // Close all first
  document.querySelectorAll(".def-expanded").forEach(el => el.classList.remove("open"));
  document.querySelectorAll(".expand-arrow").forEach(el => el.classList.remove("open"));

  if (!isOpen) {
    expanded.classList.add("open");
    arrow.classList.add("open");
  }
}


/* ─────────────────────────────────────────────
   4. DISTINCTION TABLE ROW HIGHLIGHT
   ───────────────────────────────────────────── */
function highlightRow(row) {
  const table = document.getElementById("distinction-table");
  const rows  = table.querySelectorAll("tbody tr");
  const isAlreadyHighlighted = row.classList.contains("highlighted");

  rows.forEach(r => r.classList.remove("highlighted"));

  if (!isAlreadyHighlighted) {
    row.classList.add("highlighted");
  }
}


/* ─────────────────────────────────────────────
   5. SCROLL REVEAL
   Adds .visible to cards as they enter viewport
   ───────────────────────────────────────────── */
function initScrollReveal() {
  const targets = document.querySelectorAll(".reveal-card, .quiz-question");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add("visible");
        }, i * 120);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  targets.forEach(t => observer.observe(t));
}


/* ─────────────────────────────────────────────
   6. CURSOR TRAIL EFFECT
   Pixel arrow cursors follow the mouse
   ───────────────────────────────────────────── */
function startCursorTrail() {
  const canvas = document.getElementById("cursor-canvas");
  const ctx    = canvas.getContext("2d");
  let particles = [];
  let mouse     = { x: -200, y: -200 };

  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener("resize", resize);

  document.addEventListener("mousemove", (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    if (Math.random() > 0.5) {
      particles.push({
        x:    e.clientX,
        y:    e.clientY,
        size: Math.random() * 5 + 3,
        life: 1,
        vx:   (Math.random() - 0.5) * 1.5,
        vy:   (Math.random() - 0.5) * 1.5,
      });
    }
  });

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles = particles.filter(p => p.life > 0);
    particles.forEach(p => {
      ctx.globalAlpha = p.life;
      ctx.fillStyle   = "#1A4FBE";
      ctx.fillRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);
      p.x    += p.vx;
      p.y    += p.vy;
      p.life -= 0.05;
      p.size *= 0.95;
    });
    ctx.globalAlpha = 1;
    requestAnimationFrame(animate);
  }
  animate();
}



/* ─────────────────────────────────────────────
   7. AUDIO PLAYER
   ─────────────────────────────────────────────
   HOW TO USE YOUR OWN AUDIO FILES:
   1. Convert your MP4 videos to MP3 using a free tool like
      https://cloudconvert.com/mp4-to-mp3
   2. Place the MP3 files in the /assets/ folder
   3. In index.html, update the <source src="..."> inside
      each <audio> tag:
        - audio id="audio1" → 67-brazilian-dance.mp3
        - audio id="audio2" → spongebob-big-guy.mp3
   ───────────────────────────────────────────── */

const audioPlayers = {};

function toggleAudio(audioId, btnId) {
  const audio = document.getElementById(audioId);
  const btn   = document.getElementById(btnId);
  const bar   = document.getElementById(audioId.replace("audio", "bar"));
  const time  = document.getElementById(audioId.replace("audio", "time"));

  // Pause all other players first
  Object.keys(audioPlayers).forEach(id => {
    if (id !== audioId) {
      const otherAudio = document.getElementById(id);
      const otherBtn   = document.getElementById(audioPlayers[id]);
      if (otherAudio && !otherAudio.paused) {
        otherAudio.pause();
        otherBtn.textContent = "▶ PLAY";
        otherBtn.classList.remove("playing");
      }
    }
  });

  audioPlayers[audioId] = btnId;

  if (audio.paused) {
    audio.play().catch(() => {
      btn.textContent = "⚠ NO AUDIO FILE";
    });
    btn.textContent = "⏸ PAUSE";
    btn.classList.add("playing");

    audio.ontimeupdate = () => {
      const pct = (audio.currentTime / audio.duration) * 100 || 0;
      bar.style.width = pct + "%";
      const m = Math.floor(audio.currentTime / 60);
      const s = Math.floor(audio.currentTime % 60).toString().padStart(2, "0");
      time.textContent = `${m}:${s}`;
    };

    audio.onended = () => {
      btn.textContent = "▶ PLAY";
      btn.classList.remove("playing");
      bar.style.width = "0%";
      time.textContent = "0:00";
    };
  } else {
    audio.pause();
    btn.textContent = "▶ PLAY";
    btn.classList.remove("playing");
  }
}

/* ─────────────────────────────────────────────
   8. QUIZ ENGINE
   ─────────────────────────────────────────────
   EDIT: Add your own quiz questions below!
   Each question object:
   {
     q:        "Question text",
     options:  ["Option A", "Option B"],
     answer:   0,          // index of correct option
     feedback: "Explanation text shown after answering"
   }
   ───────────────────────────────────────────── */
const quizData = [
  {
    q:        "You are scrolling Facebook and see a news article with a 'READ MORE' button that takes you to the full article on a news website. This is an example of…",
    options:  ["Hypertext", "Intertext"],
    answer:   0,
    feedback: "✓ CORRECT! The 'Read More' button is a hyperlink — a clickable element that navigates the user from one text (the Facebook post) to another (the full article). This is the core of hypertext: non-linear, clickable navigation."
  },
  {
    q:        "A TikTok trend where users recreate a famous movie scene using the same audio clip and gestures. This is an example of…",
    options:  ["Hypertext", "Intertext"],
    answer:   1,
    feedback: "✓ CORRECT! This is intertext — users reference and imitate another text (the movie scene). Meaning is created by recognizing the original source. You don't need to click anything; the reference itself carries the message."
  },
  {
    q:        "A Wikipedia article about climate change contains blue underlined words that link to related articles on 'greenhouse gases' and 'carbon emissions.' This is…",
    options:  ["Hypertext", "Intertext"],
    answer:   0,
    feedback: "✓ CORRECT! Hyperlinks embedded in a webpage that connect to other web pages are the classic definition of hypertext. The user navigates through information by clicking these links."
  },
  {
    q:        "A meme that uses the famous 'Distracted Boyfriend' stock photo to comment on students choosing Netflix over studying. This is…",
    options:  ["Hypertext", "Intertext"],
    answer:   1,
    feedback: "✓ CORRECT! Memes are a perfect example of intertext. The meaning of the 'Distracted Boyfriend' meme is built on the shared cultural knowledge of the original image. Without knowing the template, the joke is lost."
  },
  {
    q:        "A digital newspaper website has a sidebar with links to 'RELATED STORIES' that redirect you to other articles. This is…",
    options:  ["Hypertext", "Intertext"],
    answer:   0,
    feedback: "✓ CORRECT! 'Related Stories' links are hypertext — they are clickable navigation elements that connect the current text to other digital texts, allowing non-linear reading."
  }
];

let score        = 0;
let answered     = 0;
let totalQ       = quizData.length;

function initQuiz() {
  score    = 0;
  answered = 0;
  document.getElementById("quiz-score").textContent  = `0 / ${totalQ}`;
  document.getElementById("quiz-result").style.display = "none";

  const container = document.getElementById("quiz-container");
  container.innerHTML = "";

  quizData.forEach((item, qi) => {
    const div = document.createElement("div");
    div.className = "quiz-question";
    div.id        = `q-${qi}`;

    const optHTML = item.options
      .map((opt, oi) =>
        `<button class="q-btn" onclick="answerQ(${qi}, ${oi})" id="qbtn-${qi}-${oi}">${opt}</button>`
      )
      .join("");

    div.innerHTML = `
      <div class="q-header">QUESTION ${qi + 1} OF ${totalQ}</div>
      <div class="q-body">
        <p class="q-text">${item.q}</p>
        <div class="q-options">${optHTML}</div>
        <div class="q-feedback" id="qfb-${qi}"></div>
      </div>
    `;
    container.appendChild(div);
  });

  // Re-run scroll reveal for new quiz elements
  initScrollReveal();
}

function answerQ(qi, chosen) {
  const item      = quizData[qi];
  const isCorrect = chosen === item.answer;
  const feedback  = document.getElementById(`qfb-${qi}`);

  // Disable all buttons for this question
  item.options.forEach((_, oi) => {
    const btn = document.getElementById(`qbtn-${qi}-${oi}`);
    btn.disabled = true;
    if (oi === item.answer) btn.classList.add("correct");
    if (oi === chosen && !isCorrect) btn.classList.add("wrong");
  });

  // Show feedback
  feedback.textContent = isCorrect
    ? item.feedback
    : `✗ INCORRECT. The correct answer is: ${item.options[item.answer]}. ${item.feedback}`;
  feedback.className   = `q-feedback show ${isCorrect ? "ok" : "wrong"}`;

  if (isCorrect) score++;
  answered++;

  document.getElementById("quiz-score").textContent = `${score} / ${totalQ}`;

  if (answered === totalQ) {
    setTimeout(showResult, 800);
  }
}

function showResult() {
  const msgs = [
    { min: 5, msg: "PERFECT SCORE! You are a true Digital Media Analyst. 🏆" },
    { min: 4, msg: "EXCELLENT! Great understanding of hypertext & intertext." },
    { min: 3, msg: "GOOD WORK! Review the examples to strengthen your knowledge." },
    { min: 2, msg: "KEEP GOING! Re-read the definitions and try again." },
    { min: 0, msg: "NEEDS IMPROVEMENT. Study the material and retry." },
  ];
  const msg = msgs.find(m => score >= m.min);

  document.getElementById("final-score").textContent = `${score} / ${totalQ}`;
  document.getElementById("final-msg").textContent   = msg.msg;
  document.getElementById("quiz-result").style.display = "block";
  document.getElementById("quiz-result").scrollIntoView({ behavior: "smooth", block: "center" });
}

function resetQuiz() {
  initQuiz();
  document.getElementById("quiz-container").scrollIntoView({ behavior: "smooth" });
}
