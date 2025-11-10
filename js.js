// js.js
document.addEventListener("DOMContentLoaded", function() {
  const hamburger = document.getElementById("hamburger");
  const navMenu = document.getElementById("mainNav");

  hamburger.addEventListener("click", function() {
    navMenu.classList.toggle("show"); // يفتح أو يغلق القائمة
  });
});
