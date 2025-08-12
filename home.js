// Sample lessons data (same as in other files)
const lessons = [
    { id: 1, title: "Introduction to Microlearning", description: "Understand the basics and benefits of microlearning." },
    { id: 2, title: "Effective Study Techniques", description: "Learn quick study hacks to improve retention." },
    { id: 3, title: "Time Management Tips", description: "Manage your time effectively with these micro tips." }
  ];
  
  // Simulated user data loaded from localStorage
  let currentUser = JSON.parse(localStorage.getItem("currentUser")) || null;
  
  // Simulated completed lessons stored in localStorage as array of lesson IDs
  let completedLessons = JSON.parse(localStorage.getItem("completedLessons")) || [];
  
  function saveCompletedLessons() {
    localStorage.setItem("completedLessons", JSON.stringify(completedLessons));
  }
  
  // Load dashboard data
  function loadDashboard() {
    const welcomeMessage = document.getElementById("welcomeMessage");
    const totalLessonsEl = document.getElementById("totalLessons");
    const completedLessonsEl = document.getElementById("completedLessons");
    const featuredLessonsList = document.getElementById("featuredLessonsList");
    const loginBtn = document.getElementById("loginBtn");
    const logoutBtn = document.getElementById("logoutBtn");
  
    // Update welcome message and buttons based on login status
    if (currentUser) {
      welcomeMessage.textContent = `Welcome, ${currentUser.name || "User"}!`;
      loginBtn.style.display = "none";
      logoutBtn.style.display = "inline-block";
    } else {
      welcomeMessage.textContent = "Welcome, Guest!";
      loginBtn.style.display = "inline-block";
      logoutBtn.style.display = "none";
    }
  
    // Update lessons stats
    totalLessonsEl.textContent = lessons.length;
    completedLessonsEl.textContent = completedLessons.length;
  
    // Load featured lessons (here, just showing first 2 lessons for example)
    featuredLessonsList.innerHTML = "";
    lessons.slice(0, 2).forEach(lesson => {
      const li = document.createElement("li");
      li.innerHTML = `
        <h4>${lesson.title}</h4>
        <p>${lesson.description}</p>
        <button data-id="${lesson.id}" class="completeBtn">Mark as Completed</button>
      `;
      featuredLessonsList.appendChild(li);
    });
  
    // Attach event listeners to "Mark as Completed" buttons
    document.querySelectorAll(".completeBtn").forEach(button => {
      button.addEventListener("click", (e) => {
        const lessonId = parseInt(e.target.getAttribute("data-id"));
        if (!completedLessons.includes(lessonId)) {
          completedLessons.push(lessonId);
          saveCompletedLessons();
          loadDashboard(); // refresh dashboard to update stats
          alert(`Marked "${lessons.find(l => l.id === lessonId).title}" as completed.`);
        } else {
          alert("You already completed this lesson.");
        }
      });
    });
  
    // Logout button click handler
    logoutBtn.onclick = () => {
      currentUser = null;
      localStorage.removeItem("currentUser");
      loadDashboard();
    };
  }
  
  document.addEventListener("DOMContentLoaded", () => {
    loadDashboard();
  });
  