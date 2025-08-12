const lessons = [
    { id: 1, title: "Introduction to Microlearning", description: "Understand the basics and benefits of microlearning." },
    { id: 2, title: "Effective Study Techniques", description: "Learn quick study hacks to improve retention." },
    { id: 3, title: "Time Management Tips", description: "Manage your time effectively with these micro tips." }
  ];
  
  let completedLessons = JSON.parse(localStorage.getItem("completedLessons")) || [];
  
  function saveCompletedLessons() {
    localStorage.setItem("completedLessons", JSON.stringify(completedLessons));
  }
  
  function getQueryParams() {
    const params = {};
    const queryString = window.location.search.substring(1);
    const pairs = queryString.split("&");
    for (const pair of pairs) {
      const [key, value] = pair.split("=");
      if (key) params[key] = decodeURIComponent(value);
    }
    return params;
  }
  
  function loadLessonDetail() {
    const params = getQueryParams();
    const lessonId = parseInt(params.id);
    const lesson = lessons.find(l => l.id === lessonId);
  
    const titleEl = document.getElementById("lessonTitle");
    const descEl = document.getElementById("lessonDescription");
    const markCompletedBtn = document.getElementById("markCompletedBtn");
    const completionMessage = document.getElementById("completionMessage");
  
    if (!lesson) {
      if (titleEl) titleEl.textContent = "Lesson not found";
      if (descEl) descEl.textContent = "";
      if (markCompletedBtn) markCompletedBtn.style.display = "none";
      if (completionMessage) completionMessage.textContent = "";
      return;
    }
  
    if (titleEl) titleEl.textContent = lesson.title;
    if (descEl) descEl.textContent = lesson.description;
  
    if (markCompletedBtn) {
      markCompletedBtn.style.display = completedLessons.includes(lessonId) ? "none" : "inline-block";
      completionMessage.textContent = "";
      markCompletedBtn.onclick = () => {
        if (!completedLessons.includes(lessonId)) {
          completedLessons.push(lessonId);
          saveCompletedLessons();
          markCompletedBtn.style.display = "none";
          completionMessage.textContent = "Lesson marked as completed! 🎉";
        }
      };
    }
  }
  
  document.addEventListener("DOMContentLoaded", () => {
    loadLessonDetail();
  
    const backBtn = document.getElementById("backBtn");
    if (backBtn) {
      backBtn.addEventListener("click", () => {
        window.location.href = "lessons.html";
      });
    }
  });
  