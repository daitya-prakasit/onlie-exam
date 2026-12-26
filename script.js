* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family: 'Segoe UI', 'Noto Sans Devanagari', Arial, sans-serif;
}
body {
  background: #e8ecf1;
  min-height: 100vh;
}
.screen { display: none; width: 100%; min-height: 100vh; }
.screen.active { display: flex; flex-direction: column; }

/* ===== Login ===== */
#loginScreen {
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg, #0f2b46, #1e5a8a);
}
.login-box {
  background: #fff;
  padding: 35px;
  border-radius: 14px;
  width: 400px;
  max-width: 92%;
  text-align: center;
  box-shadow: 0 20px 50px rgba(0,0,0,0.35);
}
.logo-circle {
  width: 70px; height: 70px;
  border-radius: 50%;
  background: linear-gradient(135deg, #1e5a8a, #0f2b46);
  color: #fff;
  font-size: 26px;
  font-weight: 800;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 12px;
  box-shadow: 0 6px 18px rgba(30,90,138,0.4);
}
.login-box h1 { color: #0f2b46; font-size: 30px; letter-spacing: 1px; }
.login-sub { color: #666; margin-bottom: 20px; font-size: 14px; }
.photo-upload {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 18px;
}
.photo-preview {
  width: 90px; height: 90px;
  border-radius: 50%;
  background: #f0f2f5;
  border: 2px dashed #1e5a8a;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 30px;
  color: #1e5a8a;
  overflow: hidden;
  margin-bottom: 8px;
}
.photo-preview img { width: 100%; height: 100%; object-fit: cover; }
.photo-label {
  font-size: 13px;
  color: #1e5a8a;
  font-weight: 600;
  cursor: pointer;
  text-decoration: underline;
}
#photoInput { display: none; }
.login-box input[type="text"] {
  width: 100%;
  padding: 12px 15px;
  border: 2px solid #d0d7de;
  border-radius: 8px;
  font-size: 15px;
  margin-bottom: 16px;
  outline: none;
}
.login-box input[type="text"]:focus { border-color: #1e5a8a; }
.login-box button {
  width: 100%;
  padding: 13px;
  background: linear-gradient(135deg, #1e5a8a, #0f2b46);
  color: #fff;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.2s;
}
.login-box button:hover { transform: translateY(-2px); box-shadow: 0 8px 20px rgba(30,90,138,0.4); }

/* ===== Exam Layout ===== */
#examScreen { background: #f0f2f5; }
.top-bar {
  background: linear-gradient(90deg, #0f2b46, #1e5a8a);
  color: #fff;
  padding: 10px 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 14px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.15);
}
.top-left { display: flex; gap: 14px; align-items: center; }
.top-photo {
  width: 42px; height: 42px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid #fff;
  display: none;
}
.top-info { display: flex; flex-direction: column; line-height: 1.3; }
.exam-title { font-weight: 700; font-size: 16px; }
#studentDisplay { font-size: 12px; opacity: 0.9; }
.top-right { display: flex; align-items: center; gap: 8px; }
.timer-label { font-size: 12px; opacity: 0.85; }
#timer {
  background: #c0392b;
  padding: 6px 14px;
  border-radius: 6px;
  font-weight: 700;
  font-size: 16px;
  font-family: monospace;
  letter-spacing: 1px;
}
#timer.warning { background: #e67e22; }
#timer.danger { background: #c0392b; animation: blink 1s infinite; }
@keyframes blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}
.main-content {
  flex: 1;
  display: flex;
  overflow: hidden;
}
.question-panel {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 20px;
  overflow-y: auto;
}
.question-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 14px;
  font-weight: 700;
  color: #0f2b46;
  font-size: 15px;
  flex-wrap: wrap;
  gap: 8px;
}
.question-area {
  background: #fff;
  padding: 26px;
  border-radius: 12px;
  border: 1px solid #d0d7de;
  flex: 1;
  box-shadow: 0 4px 14px rgba(0,0,0,0.05);
}
.question-text {
  font-size: 18px;
  font-weight: 600;
  color: #222;
  margin-bottom: 22px;
  line-height: 1.7;
}
.option {
  display: flex;
  align-items: center;
  background: #f7f9fb;
  padding: 14px 16px;
  border-radius: 8px;
  margin-bottom: 10px;
  cursor: pointer;
  border: 2px solid #e0e5ea;
  transition: 0.15s;
  font-size: 15px;
}
.option:hover { background: #e8f0fe; border-color: #1e5a8a; }
.option.selected { background: #dbeafe; border-color: #1e5a8a; }
.option input { margin-right: 12px; accent-color: #1e5a8a; transform: scale(1.15); cursor: pointer; }

/* ===== REVIEW MODE - CORRECT/WRONG STYLES ===== */
.option.correct-answer {
  background: #d4edda !important;
  border-color: #28a745 !important;
  color: #155724;
  font-weight: 600;
}
.option.correct-answer::after {
  content: ' ✅ सही उत्तर';
  margin-left: auto;
  color: #28a745;
  font-weight: 700;
  font-size: 13px;
}
.option.wrong-answer {
  background: #f8d7da !important;
  border-color: #dc3545 !important;
  color: #721c24;
  text-decoration: line-through;
}
.option.wrong-answer::after {
  content: ' ❌ आपका उत्तर';
  margin-left: auto;
  color: #dc3545;
  font-weight: 700;
  font-size: 13px;
}
.option input { pointer-events: none; }

/* ===== Palette ===== */
.palette-panel {
  width: 290px;
  background: #fff;
  border-left: 1px solid #d0d7de;
  padding: 15px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
}
.palette-title {
  font-weight: 700;
  color: #0f2b46;
  margin-bottom: 12px;
  font-size: 15px;
  text-align: center;
}
.palette-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 8px;
  margin-bottom: 20px;
}
.palette-btn {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  border: 2px solid #bbb;
  background: #fff;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: 0.15s;
}
.palette-btn.answered { background: #27ae60; color: #fff; border-color: #27ae60; }
.palette-btn.not-answered { background: #e74c3c; color: #fff; border-color: #e74c3c; }
.palette-btn.marked { background: #f39c12; color: #fff; border-color: #f39c12; }
.palette-btn.not-visited { background: #ecf0f1; color: #666; }
.palette-btn.current { box-shadow: 0 0 0 3px #1e5a8a; }

/* Review Mode Palette Colors */
.palette-btn.review-correct { 
  background: #28a745; 
  color: #fff; 
  border-color: #28a745; 
}
.palette-btn.review-wrong { 
  background: #dc3545; 
  color: #fff; 
  border-color: #dc3545; 
}
.palette-btn.review-skipped { 
  background: #6c757d; 
  color: #fff; 
  border-color: #6c757d; 
}

.legend { font-size: 13px; color: #555; }
.legend div { display: flex; align-items: center; margin-bottom: 7px; }
.dot {
  width: 14px; height: 14px; border-radius: 50%;
  display: inline-block; margin-right: 8px;
}
.dot.answered { background: #27ae60; }
.dot.not-answered { background: #e74c3c; }
.dot.marked { background: #f39c12; }
.dot.not-visited { background: #ecf0f1; border: 1px solid #bbb; }
.dot.correct-dot { background: #28a745; }
.dot.wrong-dot { background: #dc3545; }

/* ===== Bottom Bar ===== */
.bottom-bar {
  background: #fff;
  border-top: 1px solid #d0d7de;
  padding: 12px 20px;
  display: flex;
  gap: 10px;
  justify-content: flex-end;
  flex-wrap: wrap;
}
.bottom-bar button {
  padding: 10px 20px;
  border-radius: 7px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  border: none;
  transition: 0.15s;
}
.bottom-bar button:disabled { opacity: 0.4; cursor: not-allowed; }
.btn-prev { background: #95a5a6; color: #fff; }
.btn-prev:hover:not(:disabled) { background: #7f8c8d; }
.btn-clear { background: #e67e22; color: #fff; }
.btn-clear:hover { background: #d35400; }
.btn-mark { background: #f39c12; color: #fff; }
.btn-mark:hover { background: #e67e22; }
.btn-save { background: #27ae60; color: #fff; }
.btn-save:hover { background: #1e8449; }
.btn-submit { background: #c0392b; color: #fff; }
.btn-submit:hover { background: #a93226; }

/* ===== Result Screen ===== */
#resultScreen {
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg, #0f2b46, #1e5a8a);
  padding: 20px;
}
.result-box {
  background: #fff;
  padding: 35px;
  border-radius: 14px;
  text-align: center;
  width: 500px;
  max-width: 95%;
  box-shadow: 0 20px 50px rgba(0,0,0,0.35);
  max-height: 90vh;
  overflow-y: auto;
}
.result-box h1 { color: #0f2b46; margin-bottom: 10px; font-size: 26px; }

/* Score Circle */
.score-circle {
  width: 160px; height: 160px;
  border-radius: 50%;
  margin: 20px auto;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  background: conic-gradient(#27ae60 var(--percent, 0%), #ecf0f1 var(--percent, 0%) 100%);
  transition: background 1s ease;
}
.score-circle::before {
  content: '';
  position: absolute;
  width: 130px; height: 130px;
  border-radius: 50%;
  background: #fff;
}
.score-inner {
  position: relative;
  z-index: 1;
  text-align: center;
}
.score-text {
  font-size: 28px;
  font-weight: 800;
  color: #0f2b46;
}
.score-label {
  font-size: 11px;
  color: #666;
  margin-top: 4px;
}

#percentage { 
  font-size: 22px; 
  font-weight: 700; 
  margin: 10px 0; 
  color: #0f2b46; 
}
#statusMsg { 
  margin-bottom: 20px; 
  font-size: 15px;
  padding: 10px;
  border-radius: 8px;
}
#statusMsg.pass { background: #d4edda; color: #155724; }
#statusMsg.fail { background: #f8d7da; color: #721c24; }

/* Subject Stats */
.subject-stats {
  text-align: left;
  margin: 20px 0;
  padding: 15px;
  background: #f7f9fb;
  border-radius: 10px;
  border: 1px solid #d0d7de;
}
.subject-stats h3 {
  font-size: 15px;
  color: #0f2b46;
  margin-bottom: 12px;
}
.stat-item {
  margin-bottom: 12px;
}
.stat-item:last-child { margin-bottom: 0; }
.stat-header {
  display: flex;
  justify-content: space-between;
  font-size: 13px;
  font-weight: 600;
  margin-bottom: 5px;
  color: #333;
}
.stat-bar {
  height: 10px;
  background: #ecf0f1;
  border-radius: 5px;
  overflow: hidden;
}
.stat-fill {
  height: 100%;
  background: linear-gradient(90deg, #1e5a8a, #27ae60);
  border-radius: 5px;
  transition: width 1.5s ease;
}

/* Result Buttons */
.result-buttons {
  display: flex;
  gap: 10px;
  margin-top: 15px;
  flex-wrap: wrap;
  justify-content: center;
}
.btn-review {
  padding: 12px 24px;
  background: linear-gradient(135deg, #27ae60, #1e8449);
  color: #fff;
  border: none;
  border-radius: 8px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  flex: 1;
  min-width: 140px;
  transition: 0.2s;
}
.btn-review:hover { transform: translateY(-2px); box-shadow: 0 8px 20px rgba(39,174,96,0.4); }
.btn-restart {
  padding: 12px 24px;
  background: linear-gradient(135deg, #95a5a6, #7f8c8d);
  color: #fff;
  border: none;
  border-radius: 8px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  flex: 1;
  min-width: 140px;
  transition: 0.2s;
}
.btn-restart:hover { transform: translateY(-2px); }

/* Review Mode Banner */
.review-banner {
  background: linear-gradient(90deg, #f39c12, #e67e22);
  color: #fff;
  padding: 10px 20px;
  text-align: center;
  font-weight: 700;
  font-size: 14px;
  display: none;
}
.review-banner.active { display: block; }

/* ===== Responsive ===== */
@media (max-width: 768px) {
  .main-content { flex-direction: column; }
  .palette-panel { width: 100%; border-left: none; border-top: 1px solid #d0d7de; max-height: 180px; }
  .palette-grid { grid-template-columns: repeat(10, 1fr); }
  .bottom-bar { justify-content: center; }
  .result-buttons { flex-direction: column; }
  .btn-review, .btn-restart { width: 100%; }
}
