/* =============================================
   AS Computer Centre - Shared App Behaviour
   ============================================= */

(function () {
  // Mobile navigation toggle
  var toggle = document.getElementById("navToggle");
  var nav = document.getElementById("siteNav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      nav.classList.toggle("active");
    });
  }

  // Highlight active nav item based on current file
  try {
    var path = window.location.pathname.split("/").pop() || "index.html";
    var links = document.querySelectorAll(".site-nav a");
    links.forEach(function (a) {
      var href = a.getAttribute("href");
      if (href === path) {
        a.classList.add("active");
      }
