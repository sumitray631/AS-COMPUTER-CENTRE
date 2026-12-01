/* =============================================
   AS Computer Centre - Courses Page
   ============================================= */

(function () {
  var grid = document.getElementById("coursesGrid");
  if (!grid) return;

  var FALLBACK = [
    { title: "Basic Computer Course", duration: "3 Months", fee: "₹2,500", description: "Computer fundamentals, Windows, MS Word, Excel, PowerPoint, Internet." },
    { title: "MS Office Specialist", duration: "3 Months", fee: "₹3,000", description: "Advanced Word, Excel formulas, PowerPoint, and professional documentation." },
    { title: "Tally with GST", duration: "3 Months", fee: "₹3,500", description: "Accounting, inventory, GST, payroll, and financial reporting using Tally." },
    { title: "Web Design", duration: "4 Months", fee: "₹4,500", description: "HTML5, CSS3, JavaScript, responsive design, and basic web hosting." },
    { title: "Programming (C/C++/Python)", duration: "4 Months", fee: "₹4,500", description: "Programming logic, syntax, data structures basics, and project work." },
    { title: "DTP (Desktop Publishing)", duration: "2 Months", fee: "₹2,500", description: "PageMaker, CorelDRAW, Photoshop basics, and print media design." }
  ];

  function render(courses) {
    if (!courses || !courses.length) courses = FALLBACK;
    grid.innerHTML = "";
    courses.forEach(function (c) {
      var title = c.title || c.name || "Course";
      var duration = c.duration || "";
      var fee = c.fee || c.fees || "";
      var description = c.description || "";
      var card = document.createElement("div");
      card.className = "course-card";
      card.innerHTML =
        '<div class="course-card-body">' +
        "<h3>" + escapeHtml(title) + "</h3>" +
        '<p class="course-meta">Duration: ' + escapeHtml(duration) + "</p>" +
        '<p class="course-fee">Fee: ' + escapeHtml(fee) + "</p>" +
        "<p>" + escapeHtml(description) + "</p>" +
        "</div>" +
        '<div style="padding:0 22px 22px;">' +
        '<a class="btn btn-primary btn-sm" href="registration.html">Register</a>' +
        "</div>";
      grid.appendChild(card);
    });
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (m) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[m];
    });
  }

  if (window.ASData) {
    window.ASData.getCourses()
      .then(function (courses) { render(courses); })
      .catch(function () { render(FALLBACK); });
  } else {
    render(FALLBACK);
  }
})();