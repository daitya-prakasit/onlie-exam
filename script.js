// ✅ Apne Questions Yahan Daalein
const questions = [
  {
    q: "1. CG CTT ka full form kya hai?",
    options: ["Chhattisgarh Council of Technical Training", "Central Training Tool", "Computer Technical Test", "None"],
    answer: 0
  },
  {
    q: "2. HTML ka full form kya hai?",
    options: ["Hyper Text Markup Language", "High Text Machine Language", "Hyperlink Text Mark Language", "Home Tool Markup Language"],
    answer: 0
  },
  {
    q: "3. 5 + 3 × 2 = ?",
    options: ["16", "11", "13", "10"],
    answer: 1
  },
  {
    q: "4. India ki rajdhani kya hai?",
    options: ["Mumbai", "Kolkata", "New Delhi", "Chennai"],
    answer: 2
  },
  {
    q: "5. CSS ka use kya hai?",
    options: ["Structure banane ke liye", "Design/styling ke liye", "Database ke liye", "Server ke liye"],
    answer: 1
  }
  // Aur questions add karein isi format mein
];

let current = 0;
let answers = new Array(questions.length).fill(null);
let timeLeft = 30 * 60; // 30 minutes
let timerInterval;

function startExam() {
  const name = document.getElementById("studentName").value.trim();
  if (!name) { alert("Kripya apna naam likhein!"); return; }

  document.getElementById("studentDisplay").textContent = "👤 " + name;
  document.getElementById("loginScreen").classList.remove("active");
  document.getElementById("examScreen").classList.add("active");

  loadQuestion();
  startTimer();
}

function startTimer() {
  timerInterval = setInterval(() => {
    timeLeft--;
    const m = Math.floor(timeLeft / 60);
    const s = timeLeft % 60;
    document.getElementById("timer").textContent =
      `⏱ ${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
    if (timeLeft <= 0) { clearInterval(timerInterval); submitExam(); }
  }, 1000);
}

function loadQuestion() {
  const q = questions[current];
  const area = document.getElementById("questionArea");

  area.innerHTML = `<div class="question-text">${q.q}</div>`;
  q.options.forEach((opt, i) => {
    const div = document.createElement("label");
    div.className = "option" + (answers[current] === i ? " selected" : "");
    div.innerHTML = `<input type="radio" name="option" ${answers[current]===i?'checked':''} onchange="selectOption(${i})"> ${opt}`;
    area.appendChild(div);
  });

  document.getElementById("progress").style.width =
    ((current + 1) / questions.length * 100) + "%";

  document.getElementById("prevBtn").disabled = (current === 0);
  document.getElementById("nextBtn").disabled = (current === questions.length - 1);
}

function selectOption(i) {
  answers[current] = i;
  document.querySelectorAll(".option").forEach((el, idx) => {
    el.classList.toggle("selected", idx === i);
  });
}

function nextQuestion() { if (current < questions.length - 1) { current++; loadQuestion(); } }
function prevQuestion() { if (current > 0) { current--; loadQuestion(); } }

function submitExam() {
  clearInterval(timerInterval);
  let score = 0;
  answers.forEach((a, i) => { if (a === questions[i].answer) score++; });

  const total = questions.length;
  const percent = Math.round((score / total) * 100);

  document.getElementById("examScreen").classList.remove("active");
  document.getElementById("resultScreen").classList.add("active");

  document.getElementById("resultName").textContent =
    "👤 " + document.getElementById("studentName").value;
  document.getElementById("scoreText").textContent = `${score}/${total}`;
  document.getElementById("percentage").textContent = `Percentage: ${percent}%`;

  const msg = percent >= 60 ? "🎉 Aap Pass Ho Gaye!" : "😔 Aap Fail Ho Gaye. Dubara koshish karein!";
  document.getElementById("statusMsg").textContent = msg;
}
