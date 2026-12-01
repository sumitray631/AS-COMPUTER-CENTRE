/* =============================================
   AS Computer Centre - Admin Dashboard Logic
   ============================================= */

(function () {
  var isDashboard = !!document.getElementById("adminContent");

  /* ---------- Dashboard page ---------- */
  if (isDashboard) {
    var guard = document.getElementById("adminGuardMessage");
    var content = document.getElementById("adminContent");

    window.ASAuth.onAuthChange(function (user) {
      if (!user || !window.ASAuth.isAdminEmail(user.email)) {
        guard.classList.remove("hidden");
        content.classList.add("hidden");
        return;
      }
      guard.classList.add("hidden");
      content.classList.remove("hidden");
      document.getElementById("adminName").textContent = user.email;
      loadDashboard();
    });

    // Tabs
    document.querySelectorAll(".tab-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        document.querySelectorAll(".tab-btn").forEach(function (b) { b.classList.remove("active"); });
        document.querySelectorAll(".tab-panel").forEach(function (p) { p.classList.remove("active"); });
        btn.classList.add("active");
        var panel = document.getElementById("tab-" + btn.dataset.tab);
        if (panel) panel.classList.add("active");
      });
    });

    function loadDashboard() {
      loadStudents();
      loadCourses();
      loadMessages();
      loadSettings();
    }

    function loadStudents() {
      var tbody = document.getElementById("studentsTableBody");
      window.ASData.getStudents().then(function (students) {
        document.getElementById("totalStudents").textContent = students.length;
        var pending = students.filter(function (s) { return (s.status || "pending") === "pending"; }).length;
        document.getElementById("pendingApprovals").textContent = pending;

        if (!students.length) {
          tbody.innerHTML = '<tr><td colspan="6">No students registered yet.</td></tr>';
          return;
        }
        tbody.innerHTML = "";
        students.forEach(function (s) {
          var tr = document.createElement("tr");
          var status = (s.status || "pending").toLowerCase();
          tr.innerHTML =
            "<td>" + esc(s.fullName || "-") + "</td>" +
            "<td>" + esc(s.email || "-") + "</td>" +
            "<td>" + esc(s.phone || "-") + "</td>" +
            "<td>" + esc(s.course || "-") + "</td>" +
            '<td><span class="badge badge-' + status + '">' + esc(status) + "</span></td>" +
            '<td data-id="' + s.id + '"></td>';
          var actions = tr.querySelector("td:last-child");
          if (status !== "approved") {
            var approve = document.createElement("button");
            approve.className = "btn btn-primary";
            approve.textContent = "Approve";
            approve.addEventListener("click", function () { updateStatus(s.id, "approved"); });
            actions.appendChild(approve);
          }
          if (status !== "rejected") {
            var reject = document.createElement("button");
            reject.className = "btn btn-outline";
            reject.style.marginLeft = "6px";
            reject.textContent = "Reject";
            reject.addEventListener("click", function () { updateStatus(s.id, "rejected"); });
            actions.appendChild(reject);
          }
          tbody.appendChild(tr);
        });
      }).catch(function (err) {
        tbody.innerHTML = '<tr><td colspan="6">Error: ' + esc(err.message) + "</td></tr>";
      });
    }

    function updateStatus(id, status) {
      window.ASData.updateStudentStatus(id, status)
        .then(function () { loadStudents(); })
        .catch(function (err) { alert("Failed to update status: " + err.message); });
    }

    function loadCourses() {
      var tbody = document.getElementById("coursesTableBody");
      window.ASData.getCourses().then(function (courses) {
        document.getElementById("totalCourses").textContent = courses.length;
        if (!courses.length) {
          tbody.innerHTML = '<tr><td colspan="4">No courses yet. Add one above.</td></tr>';
          return;
        }
        tbody.innerHTML = "";
        courses.forEach(function (c) {
          var tr = document.createElement("tr");
          tr.innerHTML =
            "<td>" + esc(c.title || "-") + "</td>" +
            "<td>" + esc(c.duration || "-") + "</td>" +
            "<td>" + esc(c.fee || "-") + "</td>" +
            "<td></td>";
          var del = document.createElement("button");
          del.className = "btn btn-outline";
          del.textContent = "Delete";
          del.addEventListener("click", function () {
            if (confirm("Delete this course?")) {
              window.ASData.deleteCourse(c.id).then(loadCourses);
            }
          });
          tr.querySelector("td:last-child").appendChild(del);
          tbody.appendChild(tr);
        });
      }).catch(function (err) {
        tbody.innerHTML = '<tr><td colspan="4">Error: ' + esc(err.message) + "</td></tr>";
      });
    }

    var courseForm = document.getElementById("courseForm");
    if (courseForm) {
      courseForm.addEventListener("submit", function (e) {
        e.preventDefault();
        var title = document.getElementById("courseTitle").value.trim();
        var duration = document.getElementById("courseDuration").value.trim();
        var fee = document.getElementById("courseFee").value.trim();
        var description = document.getElementById("courseDescription").value.trim();
        if (!title || !duration || !fee) return;
        window.ASData.addCourse({ title: title, duration: duration, fee: fee, description: description })
          .then(function () {
            courseForm.reset();
            loadCourses();
          })
          .catch(function (err) { alert("Failed to add course: " + err.message); });
      });
    }

    function loadMessages() {
      var tbody = document.getElementById("messagesTableBody");
      window.ASData.getMessages().then(function (messages) {
        document.getElementById("totalMessages").textContent = messages.length;
        if (!messages.length) {
          tbody.innerHTML = '<tr><td colspan="4">No messages yet.</td></tr>';
          return;
        }
        tbody.innerHTML = "";
        messages.forEach(function (m) {
          var tr = document.createElement("tr");
          var dateText = m.createdAt && m.createdAt.toDate
            ? m.createdAt.toDate().toLocaleString()
            : "-";
          tr.innerHTML =
            "<td>" + esc(m.name || "-") + "</td>" +
            "<td>" + esc(m.email || "-") + "</td>" +
            "<td>" + esc(m.message || "-") + "</td>" +
            "<td>" + esc(dateText) + "</td>";
          tbody.appendChild(tr);
        });
      }).catch(function (err) {
        tbody.innerHTML = '<tr><td colspan="4">Error: ' + esc(err.message) + "</td></tr>";
      });
    }

    function loadSettings() {
      window.ASData.getSettings().then(function (s) {
        if (!s) return;
        if (s.phone) document.getElementById("settingPhone").value = s.phone;
        if (s.email) document.getElementById("settingEmail").value = s.email;
        if (s.address) document.getElementById("settingAddress").value = s.address;
      }).catch(function () {});
    }

    var settingsForm = document.getElementById("settingsForm");
    if (settingsForm) {
      settingsForm.addEventListener("submit", function (e) {
        e.preventDefault();
        var statusEl = document.getElementById("settingsStatus");
        window.ASData.saveSettings({
          phone: document.getElementById("settingPhone").value.trim(),
          email: document.getElementById("settingEmail").value.trim(),
          address: document.getElementById("settingAddress").value.trim()
        }).then(function () {
          statusEl.className = "form-status success";
          statusEl.textContent = "Settings saved.";
        }).catch(function (err) {
          statusEl.className = "form-status error";
          statusEl.textContent = err.message;
        });
      });
    }

    function esc(s) {
      return String(s == null ? "" : s).replace(/[&<>"']/g, function (m) {
        return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[m];
      });
    }
  }
})();