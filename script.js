// script.js
const courseData = {
  html: { title: "HTML Basics", description: "Learn to build web pages." },
  css: { title: "CSS Styling", description: "Style your website beautifully." },
  js: { title: "JavaScript Intro", description: "Add interactivity to your site." }
};

function viewCourse(id) {
  localStorage.setItem("selectedCourse", id);
  window.location.href = "course.html";
}

window.onload = () => {
  const id = localStorage.getItem("selectedCourse");
  if (id && courseData[id]) {
    document.getElementById("course-title").innerText = courseData[id].title;
    document.getElementById("course-description").innerText = courseData[id].description;
  }
};

document.getElementById("complete-btn")?.addEventListener("click", () => {
  alert("✅ Course marked as completed!");
});
let completed = JSON.parse(localStorage.getItem("completedCourses")) || [];

function markCompleted(id) {
  completed.push(id);
  localStorage.setItem("completedCourses", JSON.stringify(completed));
}
// Simple login.js
function login() {
  const username = document.getElementById("username").value;
  localStorage.setItem("user", username);
  window.location.href = "index.html";
}
