/* =============================================
   AS Computer Centre - Form Validation
   ============================================= */

(function () {
  function setError(id, message) {
    var el = document.getElementById(id);
    if (el) el.textContent = message || "";
  }

  function required(value, errorId, message) {
    var ok = value && value.trim().length > 0;
    setError(errorId, ok ? "" : (message || "This field is required"));
    return ok;
  }

  function email(value, errorId) {
    var re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    var ok = re.test(value || "");
    setError(errorId, ok ? "" : "Please enter a valid email address");
    return ok;
  }

  function phone(value, errorId) {
    var re = /^[6-9]\d{9}$/;
    var ok = re.test((value || "").replace(/\D/g, ""));
    setError(errorId, ok ? "" : "Enter a valid 10-digit Indian mobile number");
    return ok;
  }

  function password(value, errorId) {
    var ok = typeof value === "string" && value.length >= 6;
    setError(errorId, ok ? "" : "Password must be at least 6 characters");
    return ok;
  }

  function select(value, errorId, message) {
    var ok = value && value.trim().length > 0;
    setError(errorId, ok ? "" : (message || "Please select an option"));
    return ok;
  }

  window.ASValidate = {
    setError: setError,
    required: required,
    email: email,
    phone: phone,
    password: password,
    select: select
  };
})();