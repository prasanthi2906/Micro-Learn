// === Shared Data ===
const lessons = [
    { id: 1, title: "Introduction to Microlearning", description: "Understand the basics and benefits of microlearning." },
    { id: 2, title: "Effective Study Techniques", description: "Learn quick study hacks to improve retention." },
    { id: 3, title: "Time Management Tips", description: "Manage your time effectively with these micro tips." }
  ];
  
  let currentUser = JSON.parse(localStorage.getItem("currentUser")) || null;
  let completedLessons = JSON.parse(localStorage.getItem("completedLessons")) || [];
  
  // Storage helpers
  function saveUserToStorage(user) {
    localStorage.setItem("currentUser", JSON.stringify(user));
  }
  
  function clearUserFromStorage() {
    localStorage.removeItem("currentUser");
  }
  
  function saveCompletedLessons() {
    localStorage.setItem("completedLessons", JSON.stringify(completedLessons));
  }
  
  // === Home Page Functions ===
  function updateDashboard() {
    const welcomeMessage = document.getElementById("welcomeMessage");
    const totalLessonsEl = document.getElementById("totalLessons");
    const completedLessonsEl = document.getElementById("completedLessons");
    const loginBtn = document.getElementById("loginBtn");
    const logoutBtn = document.getElementById("logoutBtn");
  
    if (!welcomeMessage) return; // Not home page
  
    if (currentUser) {
      welcomeMessage.textContent = `Welcome back, ${currentUser.name || "User"}!`;
      loginBtn.style.display = "none";
      logoutBtn.style.display = "inline-block";
    } else {
      welcomeMessage.textContent = "Welcome, Guest!";
      loginBtn.style.display = "inline-block";
      logoutBtn.style.display = "none";
    }
  
    totalLessonsEl.textContent = lessons.length;
    completedLessonsEl.textContent = completedLessons.length;
  }
  
  function loadFeaturedLessons() {
    const featuredList = document.getElementById("featuredLessonsList");
    if (!featuredList) return;
  
    featuredList.innerHTML = "";
    lessons.slice(0, 2).forEach(lesson => {
      const li = document.createElement("li");
      li.textContent = lesson.title;
      li.title = lesson.description;
      li.addEventListener("click", () => {
        window.location.href = `lesson.html?id=${lesson.id}`;
      });
      featuredList.appendChild(li);
    });
  }
  
  function setupLogout() {
    const logoutBtn = document.getElementById("logoutBtn");
    if (!logoutBtn) return;
    logoutBtn.onclick = () => {
      clearUserFromStorage();
      localStorage.removeItem("completedLessons");
      currentUser = null;
      completedLessons = [];
      updateDashboard();
      window.location.href = "index.html";
    };
  }
  
  // === Lessons List Page Functions ===
  function loadLessonsList() {
    const lessonsList = document.getElementById("lessons");
    if (!lessonsList) return;
  
    lessonsList.innerHTML = "";
  
    lessons.forEach(lesson => {
      const li = document.createElement("li");
      li.innerHTML = `<h3>${lesson.title}</h3><p>${lesson.description}</p>`;
      li.style.cursor = "pointer";
      li.addEventListener("click", () => {
        window.location.href = `lesson.html?id=${lesson.id}`;
      });
      lessonsList.appendChild(li);
    });
  }
  
  // === Lesson Detail Page Functions ===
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
  
    if (!lesson) {
      if (titleEl) titleEl.textContent = "Lesson not found";
      if (descEl) descEl.textContent = "";
      return;
    }
  
    if (titleEl) titleEl.textContent = lesson.title;
    if (descEl) descEl.textContent = lesson.description;
  
    // Mark lesson as completed button (optional)
    const markCompletedBtn = document.getElementById("markCompletedBtn");
    if (markCompletedBtn) {
      markCompletedBtn.style.display = completedLessons.includes(lessonId) ? "none" : "inline-block";
      markCompletedBtn.onclick = () => {
        if (!completedLessons.includes(lessonId)) {
          completedLessons.push(lessonId);
          saveCompletedLessons();
          markCompletedBtn.style.display = "none";
          alert("Lesson marked as completed!");
        }
      };
    }
  }
  
  // === Login/Signup Page Functions ===
  function setupAuthForms() {
    const loginForm = document.getElementById("loginForm");
    const signupForm = document.getElementById("signupForm");
    const authMessage = document.getElementById("authMessage");
  
    if (loginForm && authMessage) {
      loginForm.addEventListener("submit", function (e) {
        e.preventDefault();
        authMessage.style.color = "red";
  
        const email = loginForm.loginEmail.value.trim();
        const password = loginForm.loginPassword.value.trim();
  
        if (!email || !password) {
          authMessage.textContent = "Please fill in all login fields.";
          return;
        }
  
        if (email.includes("@") && password.length >= 6) {
          currentUser = { name: "User", email: email };
          saveUserToStorage(currentUser);
          authMessage.style.color = "green";
          authMessage.textContent = "Login successful! Redirecting...";
          loginForm.reset();
          setTimeout(() => {
            window.location.href = "profile.html";
          }, 1000);
        } else {
          authMessage.textContent = "Invalid login credentials.";
        }
      });
    }
  
    if (signupForm && authMessage) {
      signupForm.addEventListener("submit", function (e) {
        e.preventDefault();
        authMessage.style.color = "red";
  
        const email = signupForm.signupEmail.value.trim();
        const password = signupForm.signupPassword.value.trim();
        const confirmPassword = signupForm.signupConfirmPassword.value.trim();
  
        if (!email || !password || !confirmPassword) {
          authMessage.textContent = "Please fill in all signup fields.";
          return;
        }
  
        if (password.length < 6) {
          authMessage.textContent = "Password must be at least 6 characters.";
          return;
        }
  
        if (password !== confirmPassword) {
          authMessage.textContent = "Passwords do not match.";
          return;
        }
  
        authMessage.style.color = "green";
        authMessage.textContent = "Signup successful! You can now login.";
        signupForm.reset();
      });
    }
  }
  
  // === Profile Page Functions ===
  function loadProfilePage() {
    const userNameSpan = document.getElementById("userName");
    const userEmailSpan = document.getElementById("userEmail");
    const logoutBtn = document.getElementById("logoutBtn");
    const profileMessage = document.getElementById("profileMessage");
    const completedList = document.getElementById("completedLessonsList");
  
    if (!userNameSpan || !userEmailSpan || !logoutBtn || !profileMessage) return;
  
    if (currentUser) {
      userNameSpan.textContent = currentUser.name || "User";
      userEmailSpan.textContent = currentUser.email;
      logoutBtn.style.display = "inline-block";
      profileMessage.textContent = "You are logged in.";
  
      if (completedList) {
        completedList.innerHTML = "";
        if (completedLessons.length === 0) {
          completedList.innerHTML = "<li>No lessons completed yet.</li>";
        } else {
          completedLessons.forEach(id => {
            const lesson = lessons.find(l => l.id === id);
            if (lesson) {
              const li = document.createElement("li");
              li.textContent = lesson.title;
              completedList.appendChild(li);
            }
          });
        }
      }
    } else {
      userNameSpan.textContent = "Guest";
      userEmailSpan.textContent = "Not logged in";
      logoutBtn.style.display = "none";
      profileMessage.textContent = "Please login to see your profile.";
    }
  
    logoutBtn.onclick = () => {
      clearUserFromStorage();
      localStorage.removeItem("completedLessons");
      currentUser = null;
      completedLessons = [];
      loadProfilePage();
      window.location.href = "index.html";
    };
  }
  
  // === Initialization based on page ===
  document.addEventListener("DOMContentLoaded", () => {
    // Home page dashboard
    if (document.getElementById("welcomeMessage")) {
      updateDashboard();
      loadFeaturedLessons();
      setupLogout();
    }
  
    // Lessons list page
    if (document.getElementById("lessons")) {
      loadLessonsList();
    }
  
    // Lesson detail page
    if (document.getElementById("lessonTitle")) {
      loadLessonDetail();
    }
  
    // Login/Signup page
    if (document.getElementById("loginForm") || document.getElementById("signupForm")) {
      setupAuthForms();
    }
  
    // Profile page
    if (document.getElementById("userName") && document.getElementById("profileMessage")) {
      loadProfilePage();
    }
  });
  