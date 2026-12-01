/* =============================================
   AS Computer Centre - Authentication
   Handles student login, admin login, logout,
   and auth state helpers.
   ============================================= */

(function () {
  var auth = null;

  function getAuth() {
    if (!auth && window.ASFirebase) auth = window.ASFirebase.auth;
    return auth;
  }

  function isAdminEmail(email) {
    if (!email) return false;
    return ADMIN_EMAILS.map(function (e) { return e.toLowerCase(); })
      .indexOf(email.toLowerCase()) !== -1;
  }

  window.ASAuth = {
    isAdminEmail: isAdminEmail,

    signInStudent: function (email, password) {
      var a = getAuth();
      if (!a) return Promise.reject(new Error("Firebase Auth not available"));
      return a.signInWithEmailAndPassword(email, password);
    },

    signInAdmin: function (email, password) {
      var a = getAuth();
      if (!a) return Promise.reject(new Error("Firebase Auth not available"));
      return a.signInWithEmailAndPassword(email, password).then(function (cred) {
        if (!isAdminEmail(cred.user.email)) {
          return cred.user.getIdTokenResult().then(function (token) {
            var claimAdmin = token.claims && (token.claims.admin === true);
            if (!claimAdmin) {
              return a.signOut().then(function () {
                throw new Error("This account does not have admin access.");
              });
            }
            return cred;
          }).catch(function () {
            return a.signOut().then(function () {
              throw new Error("This account does not have admin access.");
            });
          });
        }
        return cred;
      });
    },

    signOut: function () {
      var a = getAuth();
      if (!a) return Promise.resolve();
      return a.signOut();
    },

    onAuthChange: function (callback) {
      var a = getAuth();
      if (!a) { callback(null); return function () {}; }
      return a.onAuthStateChanged(callback);
    },

    currentUser: function () {
      var a = getAuth();
      return a ? a.currentUser : null;
    }
  };

  /* -------- Student login page -------- */
  var loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var email = document.getElementById("loginEmail").value.trim();
      var password = document.getElementById("loginPassword").value;
      var statusEl = document.getElementById("loginStatus");
      var valid = true;

      valid = window.ASValidate.email(email, "loginEmailError") && valid;
      valid = window.ASValidate.required(password, "loginPasswordError", "Password is required") && valid;
      if (!valid) return;

      statusEl.className = "form-status";
      statusEl.textContent = "Logging in...";

      window.ASAuth.signInStudent(email, password)
        .then(function () {
          statusEl.className = "form-status success";
          statusEl.textContent = "Login successful! Redirecting...";
          window.location.href = "student-dashboard.html";
        })
        .catch(function (err) {
          statusEl.className = "form-status error";
          statusEl.textContent = err.message || "Login failed. Please check your credentials.";
        });
    });
  }

  /* -------- Admin login page -------- */
  var adminForm = document.getElementById("adminLoginForm");
  if (adminForm) {
    adminForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var email = document.getElementById("adminEmail").value.trim();
      var password = document.getElementById("adminPassword").value;
      var statusEl = document.getElementById("adminLoginStatus");
      var valid = true;

      valid = window.ASValidate.email(email, "adminEmailError") && valid;
      valid = window.ASValidate.required(password, "adminPasswordError", "Password is required") && valid;
      if (!valid) return;

      statusEl.className = "form-status";
      statusEl.textContent = "Authenticating...";

      window.ASAuth.signInAdmin(email, password)
        .then(function () {
          statusEl.className = "form-status success";
          statusEl.textContent = "Admin login successful! Redirecting...";
          window.location.href = "admin-dashboard.html";
        })
        .catch(function (err) {
          statusEl.className = "form-status error";
          statusEl.textContent = err.message || "Access denied.";
        });
    });
  }

  /* -------- Logout buttons -------- */
  var logoutBtn = document.getElementById("logoutBtn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", function () {
      window.ASAuth.signOut().then(function () {
        window.location.href = "login.html";
      });
    });
  }

  var adminLogoutBtn = document.getElementById("adminLogoutBtn");
  if (adminLogoutBtn) {
    adminLogoutBtn.addEventListener("click", function () {
      window.ASAuth.signOut().then(function () {
        window.location.href = "admin-login.html";
      });
    });
  }
})();