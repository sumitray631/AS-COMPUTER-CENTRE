/* =============================================
   AS Computer Centre - Contact Form
   ============================================= */

(function () {
  var form = document.getElementById("contactForm");
  if (!form) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var statusEl = document.getElementById("contactStatus");
    var btn = document.getElementById("contactBtn");

    var name = document.getElementById("contactName").value.trim();
    var email = document.getElementById("contactEmail").value.trim();
    var message = document.getElementById("contactMessage").value.trim();

    var valid = true;
    valid = window.ASValidate.required(name, "contactNameError", "Name is required") && valid;
    valid = window.ASValidate.email(email, "contactEmailError") && valid;
    valid = window.ASValidate.required(message, "contactMessageError", "Message is required") && valid;
    if (!valid) return;

    if (!window.ASData) {
      statusEl.className = "form-status error";
      statusEl.textContent = "Firebase not ready.";
      return;
    }

    statusEl.className = "form-status";
    statusEl.textContent = "Sending...";
    btn.disabled = true;

    window.ASData.addMessage({ name: name, email: email, message: message })
      .then(function () {
        statusEl.className = "form-status success";
        statusEl.textContent = "Message sent! We will get back to you soon.";
        form.reset();
        btn.disabled = false;
      })
      .catch(function (err) {
        statusEl.className = "form-status error";
        statusEl.textContent = err.message || "Failed to send message.";
        btn.disabled = false;
      });
  });
})();