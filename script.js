// ✅ CG TET Paper 1 Practice Questions (25 sample)
const questions = [
  // ===== Child Development & Pedagogy =====
  {
    q: "1. Piaget ke anusar kaunsi avastha mein bhasha yogyaता aur sanprakshanशीलता ka sarvadhik vikas hota hai?",
    options: ["Indriyajanit gamak avastha", "Purv-sankriyatmak avastha", "Amurt sankriyatmak avastha", "Murt sankriyatmak avastha"],
    answer: 1
  },
  {
    q: "2. Kohlberg ke naitik vikas siddhant mein 'achhe ladke/achhi ladki' wali avastha kaunsi hai?",
    options: ["Pre-Conventional", "Conventional", "Post-Conventional", "None"],
    answer: 1
  },
  {
    q: "3. Samajik vikas ki kis avastha mein vyakti samuh, samaj aur rashtra ke hit mein apna hit tyag sakta hai?",
    options: ["Balyaavastha", "Kishoravastha", "Prakishoravastha", "Vayaskavastha"],
    answer: 3
  },
  {
    q: "4. Inclusive education ka mukhya uddeshya kya hai?",
    options: ["Sirf samanya bachchon ko padhana", "Vishesh zaroorat wale bachchon ko alag school mein padhana", "Sabhi bachchon ko ek hi school mein samaveshit karna", "Sirf pratibhashali bachchon ko padhana"],
    answer: 2
  },
  {
    q: "5. NCF 2005 ke anusar shikshan ka mukhya uddeshya kya hai?",
    options: ["Ratta mar ke gyan dena", "Bachchon mein swatantra chintan aur samajh vikasit karna", "Sirf exam pass karana", "Teacher ko control mein rakhna"],
    answer: 1
  },

  // ===== Hindi Language =====
  {
    q: "6. 'Pratyuttar' mein kaunsi sandhi hai?",
    options: ["Swar sandhi", "Vyanjan sandhi", "Visarg sandhi", "None"],
    answer: 1
  },
  {
    q: "7. 'Akshat' shabd ka tadbhav roop kya hoga?",
    options: ["Akshat", "Akhat", "Akshata", "Akshati"],
    answer: 1
  },
  {
    q: "8. 'Jo kabhi budha na ho' is vakyansh ke liye ek shabd kya hoga?",
    options: ["Nitya", "Amar", "Ajara", "Shashwat"],
    answer: 2
  },
  {
    q: "9. Nimn mein se kaunse shabd mein upsarg nahi hai?",
    options: ["Pratidin", "Pratikool", "Pratibha", "Pratihinsa"],
    answer: 2
  },
  {
    q: "10. Bachchon ki maukhik abhivyakti ke vikas mein sarvadhik prabhavi gatividhi kaunsi hai?",
    options: ["Chitra dikhakar kahani kahlwana", "Kahani ko shabdashah dohrana", "Ghatna ka varnan karna", "Kahani ko apni boli mein kahna"],
    answer: 3
  },

  // ===== Mathematics =====
  {
    q: "11. Ek map par 1/2 cm = 125 km. Agar do sheher vastav mein 2000 km door hain, to map par unke beech ki doori kitni hogi?",
    options: ["6 cm", "8 cm", "10 cm", "12 cm"],
    answer: 1
  },
  {
    q: "12. 5 + 3 × 2 = ?",
    options: ["16", "11", "13", "10"],
    answer: 1
  },
  {
    q: "13. HCF aur LCM ka sambandh kya hai?",
    options: ["HCF × LCM = dono sankhyaon ka yog", "HCF × LCM = dono sankhyaon ka gunanfal", "HCF + LCM = dono sankhyaon ka gunanfal", "Koi sambandh nahi"],
    answer: 1
  },
  {
    q: "14. Ek vastu 20% labh par bikti hai. Agar kray mulya 100 rupaye hai, to vikray mulya kya hoga?",
    options: ["80 rupaye", "100 rupaye", "120 rupaye", "140 rupaye"],
    answer: 2
  },
  {
    q: "15. Ek train 60 km/h ki chaal se 3 ghante mein kitni doori tay karegi?",
    options: ["120 km", "150 km", "180 km", "200 km"],
    answer: 2
  },

  // ===== Environmental Studies =====
  {
    q: "16. EVS shikshan ka mukhya uddeshya kya hai?",
    options: ["Sirf kitabon ka gyan", "Bachchon ko apne paryavaran se jodna", "Sirf exam ki taiyari", "Teacher ka bhashan sunna"],
    answer: 1
  },
  {
    q: "17. Nimn mein se kaunsa paryavaran ka hissa nahi hai?",
    options: ["Vayu", "Jal", "Mitti", "Computer"],
    answer: 3
  },
  {
    q: "18. Parivar ke baare mein nimn mein se kaunsa kathan sahi hai?",
    options: ["Parivar sirf mata-pita hota hai", "Parivar ek samajik sanstha hai", "Parivar ka shiksha se koi sambandh nahi", "Parivar sirf shahar mein hota hai"],
    answer: 1
  },
  {
    q: "19. Swasthya aur swachhta ke sandarbh mein nimn mein se kaunsi aadat sahi hai?",
    options: ["Khane se pehle hath na dhona", "Din mein do baar daant saaf karna", "Ganda pani peena", "Kuda kahin bhi phenkna"],
    answer: 1
  },
  {
    q: "20. Bachchon ko unke aas-paas ke samaj se parichit karane ke liye sarvottam gatividhi kaunsi hai?",
    options: ["Sirf kitab padhana", "Kshetra braman (field visit)", "Video dikhana", "Exam lena"],
    answer: 1
  },

  // ===== English Language =====
  {
    q: "21. Choose the correct synonym of 'Happy':",
    options: ["Sad", "Joyful", "Angry", "Tired"],
    answer: 1
  },
  {
    q: "22. Choose the correct antonym of 'Big':",
    options: ["Large", "Huge", "Small", "Giant"],
    answer: 2
  },
  {
    q: "23. Which is the correct plural form of 'Child'?",
    options: ["Childs", "Childes", "Children", "Childrens"],
    answer: 2
  },
  {
    q: "24. Fill in the blank: She ___ to school every day.",
    options: ["go", "goes", "going", "gone"],
    answer: 1
  },
  {
    q: "25. Identify the part of speech of the underlined word: He runs <u>fast</u>.",
    options: ["Noun", "Verb", "Adjective", "Adverb"],
    answer: 3
  }
];

let current = 0;
let answers = new Array(questions.length).fill(null);
let timeLeft = 150 * 60; // 150 minutes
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

// 💾 Save button: current answer ko confirm karta hai
function saveAnswer() {
  if (answers[current] === null) {
    alert("Pehle koi option select karein!");
    return;
  }
  alert("✅ Answer save ho gaya! (Question " + (current + 1) + ")");
}

// ➡ Next button
function nextQuestion() {
  if (current < questions.length - 1) {
    current++;
    loadQuestion();
  }
}

// ⬅ Previous button
function prevQuestion() {
  if (current > 0) {
    current--;
    loadQuestion();
  }
}

function submitExam() {
  if (!confirm("Kya aap exam submit karna chahte hain?")) return;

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
