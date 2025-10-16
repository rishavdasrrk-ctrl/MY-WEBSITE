window.onload = () => {
  // ===== Show Photo Button =====
  const showPhotoBtn = document.createElement('button');
  showPhotoBtn.textContent = "📸 Show School Photo";
  showPhotoBtn.id = "showPhotoBtn";
  document.body.appendChild(showPhotoBtn);

  const photoContainer = document.getElementById('photoContainer');
  let isPhotoVisible = false;

  showPhotoBtn.onclick = () => {
    isPhotoVisible = !isPhotoVisible;
    photoContainer.style.display = isPhotoVisible ? "block" : "none";
    showPhotoBtn.textContent = isPhotoVisible ? "❌ Hide School Photo" : "📸 Show School Photo";
  };

  // ===== Notes Button =====
  const notesBtn = document.createElement('button');
  notesBtn.textContent = "📔 Open Notes";
  notesBtn.id = "notesBtn";
  document.body.appendChild(notesBtn);

  const notesArea = document.createElement('textarea');
  notesArea.id = "notesArea";
  notesArea.placeholder = "✍️ Write your school notes here...";
  document.body.appendChild(notesArea);

  // ===== Feedback Button =====
  const feedbackBtn = document.createElement('button');
  feedbackBtn.textContent = "📝 Enter Your School Feedback";
  feedbackBtn.id = "feedbackBtn";
  document.body.appendChild(feedbackBtn);

  const feedbackArea = document.createElement('textarea');
  feedbackArea.id = "feedbackArea";
  feedbackArea.placeholder = "💬 Write your feedback about the school...";
  document.body.appendChild(feedbackArea);

  // ===== Styling =====
  const style = document.createElement('style');
  style.innerHTML = `
    #showPhotoBtn, #notesBtn, #feedbackBtn {
      position: fixed;
      right: 25px;
      background: #2196f3;
      color: white;
      border: none;
      padding: 12px 20px;
      border-radius: 30px;
      font-size: 1em;
      cursor: pointer;
      box-shadow: 0 4px 10px rgba(0,0,0,0.2);
      transition: 0.3s;
      z-index: 1000;
    }
    #showPhotoBtn:hover, #notesBtn:hover, #feedbackBtn:hover { background: #1565c0; }

    #showPhotoBtn { bottom: 130px; }
    #feedbackBtn { bottom: 80px; }
    #notesBtn { bottom: 25px; }

    #notesArea, #feedbackArea {
      display: none;
      position: fixed;
      right: 25px;
      width: 250px;
      height: 150px;
      padding: 10px;
      border-radius: 10px;
      border: 2px solid #2196f3;
      font-size: 1em;
      background: #fff;
      outline: none;
      z-index: 1000;
    }
    #notesArea { bottom: 80px; }
    #feedbackArea { bottom: 150px; }
  `;
  document.head.appendChild(style);

  // ===== Notes Logic =====
  const savedNote = localStorage.getItem('mySchoolNote');
  if (savedNote) notesArea.value = savedNote;
  let notesVisible = false;
  notesBtn.onclick = () => {
    notesVisible = !notesVisible;
    notesArea.style.display = notesVisible ? "block" : "none";
    notesBtn.textContent = notesVisible ? "💾 Save Notes" : "📔 Open Notes";
    if (!notesVisible) {
      localStorage.setItem('mySchoolNote', notesArea.value);
      alert("✅ Notes saved!");
    }
  };

  // ===== Feedback Logic =====
  const savedFeedback = localStorage.getItem('mySchoolFeedback');
  if (savedFeedback) feedbackArea.value = savedFeedback;
  let feedbackVisible = false;
  feedbackBtn.onclick = () => {
    feedbackVisible = !feedbackVisible;
    feedbackArea.style.display = feedbackVisible ? "block" : "none";
    feedbackBtn.textContent = feedbackVisible ? "💾 Save Feedback" : "📝 Enter Your School Feedback";
    if (!feedbackVisible) {
      localStorage.setItem('mySchoolFeedback', feedbackArea.value);
      alert("🗒️ Feedback saved!");
    }
  };
};
