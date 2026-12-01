/* =============================================
   AS Computer Centre - Student Registration
   ============================================= */

(function () {
  var form = document.getElementById("registrationForm");
  if (!form) return;

  var courseSelect = document.getElementById("course");

  // Populate course dropdown from Firestore (fallback to a default list)
  function populateCourses() {
    function fill(courses) {
      if (!courseSelect) return;
      courseSelect.innerHTML = '<option value="">-- Select a course --</option>';
      courses.forEach(function (c) {
        var opt = document.createElement("option");
        opt.value = c.title || c.name || c.id;
        opt.textContent = c.title || c.name || c.id;
        courseSelect.appendChild(opt);
      });
    }

    if (window.ASData) {
      window.ASData.getCourses().then(function (courses) {
        if (courses && courses.length) {
          fill(courses);
        } else {
          fill([
            { title: "Basic Computer Course" },
            { title: "MS Office" },
            { title: "Tally with GST" },
            { title: "Web Design" },
            { title: "Programming (C / C++ / Python)" }
          ]);
        }
      }).catch(function () {
        fill([
          { title: "Basic Computer Course" },
          { title: "MS Office" },
          { title: "Tally with GST" },
          { title: "Web Design" },
          { title: "Programming (C / C++ / Python)" }
        ]);
      });
    } else {
      fill([
        { title: "Basic Computer Course" },
        { title: "MS Office" },
        { title: "Tally with GST" },
        { title: "Web Design" },
        { title: "Programming (C / C++ / Python)" }
      ]);
    }
  }

  populateCourses();

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var statusEl = document.getElementById("formStatus");
    var btn = document.getElementById("registerBtn");

    var fullName = document.getElementById("fullName").value.trim();
    var email = document.getElementById("email").value.trim();
    var phone = document.getElementById("phone").value.trim();
    var password = document.getElementById("password").value;
    var address = document.getElementById("address").value.trim();
    var course = document.getElementById("course").value;
    var qualification = document.getElementById("qualification").value.trim();

    var valid = true;
    valid = window.ASValidate.required(fullName, "fullNameError", "Full name is required") && valid;
    valid = window.ASValidate.email(email, "emailError") && valid;
    valid = window.ASValidate.phone(phone, "phoneError") && valid;
    valid = window.ASValidate.password(password, "passwordError") && valid;
    valid = window.ASValidate.required(address, "addressError", "Address is required") && valid;
    valid = window.ASValidate.select(course, "courseError", "Please select a course") && valid;
    if (!valid) return;

    statusEl.className = "form-status";
    statusEl.textContent = "Submitting registration...";
    btn.disabled = true;

    // 1. Create Firebase Auth user (if Auth available)
    var auth = window.ASFirebase ? window.ASFirebase.auth : null;
    var db = window.ASFirebase ? window.ASFirebase.db : null;

    if (!auth || !db) {
      statusEl.className = "form-status error";
      statusEl.textContent = "Firebase not configured. Please complete js/config.js.";
      btn.disabled = false;
      return;
    }

    auth.createUserWithEmailAndPassword(email, password)
      .then(function (cred) {
        var uid = cred.user.uid;
        return db.collection(APP_CONFIG.collections.students).doc(uid).set({
          uid: uid,
          fullName: fullName,
          email: email,
          phone: phone,
          address: address,
          course: course,
          qualification: qualification,
          status: "pending",
          createdAt: firebase.firestore.FieldValue.serverTimestamp()
        });
      })
      .then(function () {
        statusEl.className = "form-status success";
        statusEl.textContent = "Registration submitted! Your admission is pending approval. You can now login.";
        form.reset();
        populateCourses();
        setTimeout(function () {
          window.location.href = "login.html";
        }, 2200);
      })
      .catch(function (err) {
        statusEl.className = "form-status error";
        if (err.code === "auth/email-already-in-use") {
          statusEl.textContent = "This email is already registered. Please login instead.";
        } else {
          statusEl.textContent = err.message || "Registration failed. Please try again.";
        }
        btn.disabled = false;
      });
  });
})();