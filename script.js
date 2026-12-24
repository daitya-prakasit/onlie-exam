// ✅ सभी प्रश्न हिंदी में — CG TET पेपर 1 अभ्यास
const questions = [
  // ===== बाल विकास एवं शिक्षाशास्त्र =====
  { q: "1. पियाजे के अनुसार किस अवस्था में भाषा योग्यता और संप्रेषणशीलता का सर्वाधिक विकास होता है?",
    options: ["इंद्रियजनित गामक अवस्था", "पूर्व-संक्रियात्मक अवस्था", "अमूर्त संक्रियात्मक अवस्था", "मूर्त संक्रियात्मक अवस्था"], answer: 1 },
  { q: "2. कोहलबर्ग के नैतिक विकास सिद्धांत में 'अच्छे लड़के/अच्छी लड़की' वाली अवस्था कौन सी है?",
    options: ["पूर्व-परंपरागत", "परंपरागत", "उत्तर-परंपरागत", "कोई नहीं"], answer: 1 },
  { q: "3. सामाजिक विकास की किस अवस्था में व्यक्ति समूह, समाज और राष्ट्र के हित में अपना हित त्याग सकता है?",
    options: ["बाल्यावस्था", "किशोरावस्था", "प्राकिशोरावस्था", "वयस्कावस्था"], answer: 3 },
  { q: "4. समावेशी शिक्षा का मुख्य उद्देश्य क्या है?",
    options: ["केवल सामान्य बच्चों को पढ़ाना", "विशेष आवश्यकता वाले बच्चों को अलग विद्यालय में पढ़ाना", "सभी बच्चों को एक ही विद्यालय में समावेशित करना", "केवल प्रतिभाशाली बच्चों को पढ़ाना"], answer: 2 },
  { q: "5. एनसीएफ 2005 के अनुसार शिक्षण का मुख्य उद्देश्य क्या है?",
    options: ["रट्टा मारकर ज्ञान देना", "बच्चों में स्वतंत्र चिंतन और समझ विकसित करना", "केवल परीक्षा पास कराना", "शिक्षक को नियंत्रण में रखना"], answer: 1 },

  // ===== हिंदी भाषा =====
  { q: "6. 'प्रत्युत्तर' में कौन सी संधि है?",
    options: ["स्वर संधि", "व्यंजन संधि", "विसर्ग संधि", "कोई नहीं"], answer: 1 },
  { q: "7. 'अक्षत' शब्द का तद्भव रूप क्या होगा?",
    options: ["अक्षत", "अखत", "अक्षता", "अक्षति"], answer: 1 },
  { q: "8. 'जो कभी बूढ़ा न हो' इस वाक्यांश के लिए एक शब्द क्या होगा?",
    options: ["नित्य", "अमर", "अजर", "शाश्वत"], answer: 2 },
  { q: "9. निम्न में से किस शब्द में उपसर्ग नहीं है?",
    options: ["प्रतिदिन", "प्रतिकूल", "प्रतिभा", "प्रतिहिंसा"], answer: 2 },
  { q: "10. बच्चों की मौखिक अभिव्यक्ति के विकास में सर्वाधिक प्रभावी गतिविधि कौन सी है?",
    options: ["चित्र दिखाकर कहानी कहलवाना", "कहानी को शब्दशः दोहराना", "घटना का वर्णन करना", "कहानी को अपनी बोली में कहना"], answer: 3 },

  // ===== गणित =====
  { q: "11. एक मानचित्र पर 1/2 सेमी = 125 किमी. यदि दो शहर वास्तव में 2000 किमी दूर हैं, तो मानचित्र पर उनके बीच की दूरी कितनी होगी?",
    options: ["6 सेमी", "8 सेमी", "10 सेमी", "12 सेमी"], answer: 1 },
  { q: "12. 5 + 3 × 2 = ?",
    options: ["16", "11", "13", "10"], answer: 1 },
  { q: "13. म.स.प. और ल.स.प. का संबंध क्या है?",
    options: ["म.स.प. × ल.स.प. = दोनों संख्याओं का योग", "म.स.प. × ल.स.प. = दोनों संख्याओं का गुणनफल", "म.स.प. + ल.स.प. = दोनों संख्याओं का गुणनफल", "कोई संबंध नहीं"], answer: 1 },
  { q: "14. एक वस्तु 20% लाभ पर बिकती है। यदि क्रय मूल्य 100 रुपये है, तो विक्रय मूल्य क्या होगा?",
    options: ["80 रुपये", "100 रुपये", "120 रुपये", "140 रुपये"], answer: 2 },
  { q: "15. एक ट्रेन 60 किमी/घंटा की चाल से 3 घंटे में कितनी दूरी तय करेगी?",
    options: ["120 किमी", "150 किमी", "180 किमी", "200 किमी"], answer: 2 },

  // ===== पर्यावरण अध्ययन =====
  { q: "16. पर्यावरण अध्ययन (EVS) शिक्षण का मुख्य उद्देश्य क्या है?",
    options: ["केवल किताबों का ज्ञान", "बच्चों को अपने पर्यावरण से जोड़ना", "केवल परीक्षा की तैयारी", "शिक्षक का भाषण सुनना"], answer: 1 },
  { q: "17. निम्न में से कौन सा पर्यावरण का हिस्सा नहीं है?",
    options: ["वायु", "जल", "मिट्टी", "कंप्यूटर"], answer: 3 },
  { q: "18. परिवार के बारे में निम्न में से कौन सा कथन सही है?",
    options: ["परिवार केवल माता-पिता होता है", "परिवार एक सामाजिक संस्था है", "परिवार का शिक्षा से कोई संबंध नहीं", "परिवार केवल शहर में होता है"], answer: 1 },
  { q: "19. स्वास्थ्य और स्वच्छता के संदर्भ में निम्न में से कौन सी आदत सही है?",
    options: ["खाने से पहले हाथ न धोना", "दिन में दो बार दाँत साफ करना", "गंदा पानी पीना", "कूड़ा कहीं भी फेंकना"], answer: 1 },
  { q: "20. बच्चों को उनके आस-पास के समाज से परिचित कराने के लिए सर्वोत्तम गतिविधि कौन सी है?",
    options: ["केवल किताब पढ़ाना", "क्षेत्र भ्रमण (फील्ड विजिट)", "वीडियो दिखाना", "परीक्षा लेना"], answer: 1 },

  // ===== अंग्रेजी भाषा =====
  { q: "21. 'Happy' का सही पर्यायवाची शब्द चुनें:",
    options: ["Sad", "Joyful", "Angry", "Tired"], answer: 1 },
  { q: "22. 'Big' का सही विलोम शब्द चुनें:",
    options: ["Large", "Huge", "Small", "Giant"], answer: 2 },
  { q: "23. 'Child' का सही बहुवचन रूप कौन सा है?",
    options: ["Childs", "Childes", "Children", "Childrens"], answer: 2 },
  { q: "24. रिक्त स्थान भरें: She ___ to school every day.",
    options: ["go", "goes", "going", "gone"], answer: 1 },
  { q: "25. शब्द का भेद पहचानें: He runs fast.",
    options: ["संज्ञा", "क्रिया", "विशेषण", "क्रिया-विशेषण"], answer: 3 }
];

let current = 0;
let answers = new Array(questions.length).fill(null);
let marked = new Array(questions.length).fill(false);
let visited = new Array(questions.length).fill(false);
let timeLeft = 150 * 60;
let timerInterval;
let photoDataURL = "";

// 📷 प्रोफ़ाइल फ़ोटो प्रीव्यू
function previewPhoto(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(e) {
    photoDataURL = e.target.result;
    document.getElementById("photoPreview").innerHTML =
      `<img src="${photoDataURL}" alt="profile">`;
  };
  reader.readAsDataURL(file);
}

function startExam() {
  const name = document.getElementById("studentName").value.trim();
  if (!name) { alert("कृपया अपना नाम लिखें!"); return; }

  document.getElementById("studentDisplay").textContent = "👤 " + name;

  // टॉप बार में फ़ोटो दिखाएँ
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

function startTimer() {
  timerInterval = setInterval(() => {
    timeLeft--;
    const m = Math.floor(timeLeft / 60);
    const s = timeLeft % 60;
    document.getElementById("timer").textContent =
      `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
    if (timeLeft <= 0) { clearInterval(timerInterval); submitExam(); }
  }, 1000);
}

function loadQuestion() {
  const q = questions[current];
  const area = document.getElementById("questionArea");
  document.getElementById("questionNumber").textContent =
    `प्रश्न ${current + 1} / ${questions.length}`;

  area.innerHTML = `<div class="question-text">${q.q}</div>`;
  q.options.forEach((opt, i) => {
    const div = document.createElement("label");
    div.className = "option" + (answers[current] === i ? " selected" : "");
    div.innerHTML = `<input type="radio" name="option" ${answers[current]===i?'checked':''} onchange="selectOption(${i})"> ${opt}`;
    area.appendChild(div);
  });

  const statusEl = document.getElementById("questionStatus");
  if (marked[current]) statusEl.textContent = "🔖 समीक्षा हेतु चिह्नित";
  else if (answers[current] !== null) statusEl.textContent = "✅ उत्तर दिया";
  else statusEl.textContent = "⬜ उत्तर नहीं दिया";

  updatePalette();
}

function selectOption(i) {
  answers[current] = i;
  document.querySelectorAll(".option").forEach((el, idx) => {
    el.classList.toggle("selected", idx === i);
  });
  updatePalette();
}

function saveAndNext() {
  if (current < questions.length - 1) {
    current++;
    visited[current] = true;
    loadQuestion();
  } else {
    alert("यह अंतिम प्रश्न है। कृपया समर्पित करें।");
  }
}

function prevQuestion() {
  if (current > 0) { current--; loadQuestion(); }
}

function clearResponse() {
  answers[current] = null;
  document.querySelectorAll(".option").forEach(el => el.classList.remove("selected"));
  document.querySelectorAll('input[name="option"]').forEach(r => r.checked = false);
  document.getElementById("questionStatus").textContent = "⬜ उत्तर नहीं दिया";
  updatePalette();
}

function markForReview() {
  marked[current] = !marked[current];
  loadQuestion();
}

function submitExam() {
  if (!confirm("क्या आप परीक्षा समर्पित करना चाहते हैं? समर्पण के बाद कोई बदलाव नहीं हो सकता।")) return;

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
  document.getElementById("percentage").textContent = `प्रतिशत: ${percent}%`;

  const msg = percent >= 60
    ? "🎉 उत्तीर्ण! CG TET योग्यता मानक (60%) पूरा हुआ।"
    : "😔 अनुत्तीर्ण। कृपया पुनः प्रयास करें।";
  document.getElementById("statusMsg").textContent = msg;
}

// ===== पैलेट =====
function renderPalette() {
  const grid = document.getElementById("palette");
  grid.innerHTML = "";
  questions.forEach((_, i) => {
    const btn = document.createElement("button");
    btn.className = "palette-btn";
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
