/* =============================================
   AS Computer Centre - Shared App Behaviour
   ============================================= */

(function () {
  // Mobile navigation toggle
  var toggle = document.getElementById("navToggle");
  var nav = document.getElementById("siteNav");

  if (toggle && nav) {
    toggle.addEventListener("click", function (e) {
      e.preventDefault();
      // Toggle the "open" class (which matches your CSS)
      nav.classList.toggle("open");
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
    });
  } catch (e) { /* ignore */ }

  // Load site settings for footer/contact displays (if present)
  if (window.ASData && document.getElementById("contactPhoneDisplay")) {
    window.ASData.getSettings().then(function (settings) {
      if (!settings) return;
      var phoneEl = document.getElementById("contactPhoneDisplay");
      var emailEl = document.getElementById("contactEmailDisplay");
      if (phoneEl && settings.phone) phoneEl.textContent = settings.phone;
      if (emailEl && settings.email) emailEl.textContent = settings.email;
    }).catch(function () {});
  }
})();
