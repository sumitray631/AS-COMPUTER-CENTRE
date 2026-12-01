/* =============================================
   AS Computer Centre - Student Dashboard
   ============================================= */

(function () {
  if (!document.getElementById("dashboardContent")) return;

  var guard = document.getElementById("authGuardMessage");
  var content = document.getElementById("dashboardContent");

  if (!window.ASAuth) {
    guard.classList.remove("hidden");
    return;
  }

  window.ASAuth.onAuthChange(function (user) {
    if (!user) {
      guard.classList.remove("hidden");
      content.classList.add("hidden");
      return;
    }
    guard.classList.add("hidden");
    content.classList.remove("hidden");

    document.getElementById("studentName").textContent = user.email;
    document.getElementById("welcomeName").textContent = user.displayName || user.email;
    document.getElementById("profileEmail").textContent = user.email;

    var db = window.ASFirebase ? window.ASFirebase.db : null;
    if (!db) return;

    db.collection(APP_CONFIG.collections.students).doc(user.uid).get()
      .then(function (doc) {
        if (!doc.exists) {
          document.getElementById("registrationStatusText").textContent =
            "No registration record found. Please register or contact the centre.";
          return;
        }
        var data = doc.data();
        document.getElementById("profileName").textContent = data.fullName || "-";
        document.getElementById("profilePhone").textContent = data.phone || "-";
        document.getElementById("profileCourse").textContent = data.course || "-";
        document.getElementById("profileStatus").textContent = data.status || "pending";
        document.getElementById("welcomeName").textContent = data.fullName || user.email;

        var badge = document.getElementById("statusBadge");
        var status = (data.status || "pending").toLowerCase();
        badge.textContent = status.charAt(0).toUpperCase() + status.slice(1);
        badge.className = "status-badge " + status;

        document.getElementById("registrationStatusText").textContent =
          status === "approved"
            ? "Your admission has been approved. Welcome aboard!"
            : status === "rejected"
            ? "Your application was not approved. Please contact the centre."
            : "Your registration is pending approval. Please wait for confirmation.";
      })
      .catch(function (err) {
        document.getElementById("registrationStatusText").textContent =
          "Could not load registration details: " + err.message;
      });
  });
})();