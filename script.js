// ✅ सभी प्रश्न हिंदी में — उत्तर/विकल्प भी हिंदी में
const questions = [
  // ===== बाल विकास एवं शिक्षाशास्त्र =====
  { q: "1. पियाजे के अनुसार किस अवस्था में भाषा योग्यता और संप्रेषणशीलता का सर्वाधिक विकास होता है?",
    options: ["इंद्रियजनक गामक अवस्था (0-2 वर्ष)", "पूर्व-संक्रियात्मक अवस्था (2-7 वर्ष)", "मूर्त संक्रियात्मक अवस्था (7-11 वर्ष)", "अमूर्त संक्रियात्मक अवस्था (11+ वर्ष)"], answer: 1 },

  { q: "2. कोहलबर्ग के नैतिक विकास सिद्धांत में 'अच्छे लड़के/अच्छी लड़की' वाली अवस्था कौन सी है?",
    options: ["पूर्व-परंपरागत अवस्था", "परंपरागत अवस्था", "उत्तर-परंपरागत अवस्था", "इनमें से कोई नहीं"], answer: 1 },

  { q: "3. सामाजिक विकास की किस अवस्था में व्यक्ति समूह, समाज और राष्ट्र के हित में अपना हित त्याग सकता है?",
    options: ["बाल्यावस्था", "किशोरावस्था", "प्राकिशोरावस्था", "वयस्कावस्था"], answer: 3 },

  { q: "4. समावेशी शिक्षा का मुख्य उद्देश्य क्या है?",
    options: ["केवल सामान्य बच्चों को पढ़ाना", "विशेष आवश्यकता वाले बच्चों को अलग विद्यालय में पढ़ाना", "सभी बच्चों को एक ही विद्यालय में समावेशित करना", "केवल प्रतिभाशाली बच्चों को पढ़ाना"], answer: 2 },

  { q: "5. राष्ट्रीय पाठ्यचर्या की रूपरेखा (NCF) 2005 के अनुसार शिक्षण का मुख्य उद्देश्य क्या है?",
    options: ["रट्टा मारकर ज्ञान देना", "बच्चों में स्वतंत्र चिंतन और समझ विकसित करना", "केवल परीक्षा पास कराना", "शिक्षक को नियंत्रण में रखना"], answer: 1 },

  // ===== हिंदी भाषा =====
  { q: "6. 'प्रत्युत्तर' शब्द में कौन सी संधि है?",
    options: ["स्वर संधि", "व्यंजन संधि", "विसर्ग संधि", "इनमें से कोई नहीं"], answer: 1 },

  { q: "7. 'दुग्ध' शब्द का तद्भव रूप क्या है?",
    options: ["दुग्ध", "दूध", "दुग्धा", "दुग्धी"], answer: 1 },

  { q: "8. 'जो कभी बूढ़ा न हो' — इस वाक्यांश के लिए एक शब्द कौन सा है?",
    options: ["नित्य", "अमर", "अजर", "शाश्वत"], answer: 2 },

  { q: "9. निम्न में से कौन सा शब्द तद्भव है?",
    options: ["हस्त", "हाथ", "पत्र", "नेत्र"], answer: 1 },

  { q: "10. बच्चों में मौखिक अभिव्यक्ति के विकास के लिए सर्वोत्तम गतिविधि कौन सी है?",
    options: ["श्रुतलेख लिखवाना", "कहानी सुनकर अपने शब्दों में सुनाना", "केवल किताब पढ़वाना", "केवल परीक्षा लेना"], answer: 1 },

  // ===== गणित =====
  { q: "11. एक मानचित्र पर 1/2 सेमी = 125 किमी. यदि दो शहर वास्तव में 2000 किमी दूर हैं, तो मानचित्र पर उनके बीच की दूरी कितनी होगी?",
    options: ["6 सेमी", "8 सेमी", "10 सेमी", "12 सेमी"], answer: 1 },

  { q: "12. 5 + 3 × 2 = ?",
    options: ["16", "11", "13", "10"], answer: 1 },

  { q: "13. म.स.प. (HCF) और ल.स.प. (LCM) का सही संबंध क्या है?",
    options: ["म.स.प. × ल.स.प. = दोनों संख्याओं का योग", "म.स.प. × ल.स.प. = दोनों संख्याओं का गुणनफल", "म.स.प. + ल.स.प. = दोनों संख्याओं का गुणनफल", "कोई संबंध नहीं"], answer: 1 },

  { q: "14. एक वस्तु 20% लाभ पर बिकती है। यदि क्रय मूल्य 100 रुपये है, तो विक्रय मूल्य क्या होगा?",
    options: ["80 रुपये", "100 रुपये", "120 रुपये", "140 रुपये"], answer: 2 },

  { q: "15. एक ट्रेन 60 किमी/घंटा की चाल से 3 घंटे में कितनी दूरी तय करेगी?",
    options: ["120 किमी", "150 किमी", "180 किमी", "200 किमी"], answer: 2 },

  // ===== पर्यावरण अध्ययन =====
  { q: "16. पर्यावरण अध्ययन (EVS) शिक्षण का मुख्य उद्देश्य क्या है?",
    options: ["केवल किताबों का ज्ञान देना", "बच्चों को अपने पर्यावरण से जोड़ना", "केवल परीक्षा की तैयारी कराना", "शिक्षक का भाषण सुनाना"], answer: 1 },

  { q: "17. निम्न में से कौन सा पर्यावरण का हिस्सा नहीं है?",
    options: ["वायु", "जल", "मिट्टी", "कंप्यूटर"], answer: 3 },

  { q: "18. परिवार के बारे में निम्न में से कौन सा कथन सही है?",
    options: ["परिवार केवल माता-पिता होते हैं", "परिवार एक सामाजिक संस्था है", "परिवार का शिक्षा से कोई संबंध नहीं है", "परिवार केवल शहर में होता है"], answer: 1 },

  { q: "19. स्वास्थ्य और स्वच्छता के संदर्भ में निम्न में से कौन सी आदत सही है?",
    options: ["खाने से पहले हाथ न धोना", "दिन में दो बार दाँत साफ करना", "गंदा पानी पीना", "कूड़ा कहीं भी फेंकना"], answer: 1 },

  { q: "20. बच्चों को उनके आस-पास के समाज से परिचित कराने के लिए सर्वोत्तम गतिविधि कौन सी है?",
    options: ["केवल किताब पढ़ाना", "क्षेत्र भ्रमण (फील्ड विजिट) कराना", "केवल वीडियो दिखाना", "केवल परीक्षा लेना"], answer: 1 },

  // ===== अंग्रेजी भाषा (प्रश्न हिंदी में, विकल्प द्विभाषी) =====
  { q: "21. 'हैप्पी' (Happy) का सही पर्यायवाची शब्द कौन सा है?",
    options: ["दुखी (Sad)", "आनंदित (Joyful)", "क्रोधित (Angry)", "थका हुआ (Tired)"], answer: 1 },

  { q: "22. 'बिग' (Big) का सही विलोम शब्द कौन सा है?",
    options: ["विशाल (Large)", "बहुत बड़ा (Huge)", "छोटा (Small)", "दानव (Giant)"], answer: 2 },

  { q: "23. 'चाइल्ड' (Child) का सही बहुवचन रूप कौन सा है?",
    options: ["Childs", "Childes", "Children", "Childrens"], answer: 2 },

  { q: "24. रिक्त स्थान भरें: She ___ to school every day. (वह प्रतिदिन विद्यालय जाती है।)",
    options: ["go (जाना)", "goes (जाती है)", "going (जा रही)", "gone (गई)"], answer: 1 },

  { q: "25. वाक्य 'He runs fast' में 'fast' शब्द का भेद क्या है?",
    options: ["संज्ञा (Noun)", "क्रिया (Verb)", "विशेषण (Adjective)", "क्रिया-विशेषण (Adverb)"], answer: 3 }
];

// ===== State =====
let current = 0;
let answers = new Array(questions.length).fill(null);
let marked = new Array(questions.length).fill(false);
let visited = new Array(questions.length).fill(false);
let timeLeft = 150 * 60; // 150 minutes
let timerInterval = null;
let photoDataURL = "";
let examEnded = false;

// ===== Photo Upload =====
function previewPhoto(event) {
  const file = event.target.files[0];
  if (!file) return;
  if (!file.type.startsWith("image/")) {
    alert("कृपया केवल इमेज फ़ाइल चुनें!");
    event.target.value = "";
    return;
  }
  const reader = new FileReader();
  reader.onload = function(e) {
    photoDataURL = e.target.result;
    document.getElementById("photoPreview").innerHTML =
      `<img src="${photoDataURL}" alt="प्रोफ़ाइल फ़ोटो">`;
  };
  reader.readAsDataURL(file);
}

// ===== Start Exam =====
function startExam() {
  const name = document.getElementById("studentName").value.trim();
  if (!name) {
    alert("कृपया अपना नाम लिखें!");
    return;
  }

  document.getElementById("studentDisplay").textContent = "👤 " + name;

  if (photoDataURL) {
    const topPhoto = document.getElementById("topPhoto");
    topPhoto.src = photoDataURL;
    topPhoto.style.display = "block";
  }

  document.getElementById("loginScreen").classList.remove("active");
  document.getElementById("examScreen").classList.add("active");

  visited[0] = true;
  loadQuestion();
  startTimer();
  renderPalette();
}

// ===== Timer =====
function startTimer() {
  updateTimerDisplay();
  timerInterval = setInterval(() => {
    timeLeft--;
    updateTimerDisplay();
    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      submitExam(true);
    }
  }, 1000);
}

function updateTimerDisplay() {
  const m = Math.floor(timeLeft / 60);
  const s = timeLeft % 60;
  const el = document.getElementById("timer");
  el.textContent = `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
  el.classList.remove("warning", "danger");
  if (timeLeft <= 300) el.classList.add("danger");        // last 5 min
  else if (timeLeft <= 1800) el.classList.add("warning"); // last 30 min
}

// ===== Load Question =====
function loadQuestion() {
  const q = questions[current];
  const area = document.getElementById("questionArea");

  document.getElementById("questionNumber").textContent =
    `प्रश्न ${current + 1} / ${questions.length}`;

  area.innerHTML = `<div class="question-text">${q.q}</div>`;
  q.options.forEach((opt, i) => {
    const label = document.createElement("label");
    label.className = "option" + (answers[current] === i ? " selected" : "");
    label.innerHTML =
      `<input type="radio" name="option" ${answers[current]===i ? 'checked' : ''} onchange="selectOption(${i})"> <span>${opt}</span>`;
    area.appendChild(label);
  });

  // Status text
  const statusEl = document.getElementById("questionStatus");
  let parts = [];
  if (marked[current]) parts.push("🔖 समीक्षा हेतु चिह्नित");
  if (answers[current] !== null) parts.push("✅ उत्तर दिया");
  if (parts.length === 0) parts.push("⬜ उत्तर नहीं दिया");
  statusEl.textContent = parts.join(" • ");

  // Prev button disable logic
  document.querySelector(".btn-prev").disabled = (current === 0);

  updatePalette();
}

// ===== Option Select =====
function selectOption(i) {
  answers[current] = i;
  document.querySelectorAll(".option").forEach((el, idx) => {
    el.classList.toggle("selected", idx === i);
  });

  const statusEl = document.getElementById("questionStatus");
  let parts = [];
  if (marked[current]) parts.push("🔖 समीक्षा हेतु चिह्नित");
  parts.push("✅ उत्तर दिया");
  statusEl.textContent = parts.join(" • ");

  updatePalette();
}

// ===== Navigation =====
function saveAndNext() {
  if (current < questions.length - 1) {
    current++;
    visited[current] = true;
    loadQuestion();
  } else {
    if (confirm("यह अंतिम प्रश्न है। क्या आप परीक्षा समर्पित करना चाहते हैं?")) {
      submitExam(true);
    }
  }
}

function prevQuestion() {
  if (current > 0) {
    current--;
    loadQuestion();
  }
}

// ===== Clear Response =====
function clearResponse() {
  if (answers[current] === null && !marked[current]) {
    alert("इस प्रश्न का कोई उत्तर नहीं दिया गया है।");
    return;
  }
  answers[current] = null;
  document.querySelectorAll(".option").forEach(el => el.classList.remove("selected"));
  document.querySelectorAll('input[name="option"]').forEach(r => r.checked = false);

  const statusEl = document.getElementById("questionStatus");
  let parts = [];
  if (marked[current]) parts.push("🔖 समीक्षा हेतु चिह्नित");
  if (parts.length === 0) parts.push("⬜ उत्तर नहीं दिया");
  statusEl.textContent = parts.join(" • ");

  updatePalette();
}

// ===== Mark for Review =====
function markForReview() {
  marked[current] = !marked[current];
  loadQuestion();
}

// ===== Submit =====
function submitExam(autoSubmit = false) {
  if (examEnded) return;

  if (!autoSubmit) {
    const attempted = answers.filter(a => a !== null).length;
    const notAttempted = questions.length - attempted;
    const msg =
      `क्या आप परीक्षा समर्पित करना चाहते हैं?\n\n` +
      `• कुल प्रश्न: ${questions.length}\n` +
      `• उत्तर दिए: ${attempted}\n` +
      `• उत्तर नहीं दिए: ${notAttempted}\n\n` +
      `समर्पण के बाद कोई बदलाव नहीं हो सकता।`;
    if (!confirm(msg)) return;
  }

  examEnded = true;
  clearInterval(timerInterval);

  let score = 0;
  answers.forEach((a, i) => {
    if (a === questions[i].answer) score++;
  });

  const total = questions.length;
  const percent = Math.round((score / total) * 100);

  document.getElementById("examScreen").classList.remove("active");
  document.getElementById("resultScreen").classList.add("active");

  document.getElementById("resultName").textContent =
    "👤 " + document.getElementById("studentName").value;
  document.getElementById("scoreText").textContent = `${score}/${total}`;
  document.getElementById("percentage").textContent = `प्रतिशत: ${percent}%`;

  const msg = percent >= 60
    ? "🎉 उत्तीर्ण! CG TET योग्यता मानक (60%) पूरा हुआ।"
    : "😔 अनुत्तीर्ण। कृपया पुनः प्रयास करें।";
  document.getElementById("statusMsg").textContent = msg;
}

// ===== Palette =====
function renderPalette() {
  const grid = document.getElementById("palette");
  grid.innerHTML = "";
  questions.forEach((_, i) => {
    const btn = document.createElement("button");
    btn.className = "palette-btn";
    btn.type = "button";
    btn.textContent = i + 1;
    btn.onclick = () => {
      current = i;
      visited[i] = true;
      loadQuestion();
    };
    grid.appendChild(btn);
  });
  updatePalette();
}

function updatePalette() {
  const btns = document.querySelectorAll(".palette-btn");
  btns.forEach((btn, i) => {
    btn.classList.remove("answered", "not-answered", "marked", "not-visited", "current");
    if (i === current) btn.classList.add("current");
    if (marked[i]) btn.classList.add("marked");
    else if (answers[i] !== null) btn.classList.add("answered");
    else if (visited[i]) btn.classList.add("not-answered");
    else btn.classList.add("not-visited");
  });
}
