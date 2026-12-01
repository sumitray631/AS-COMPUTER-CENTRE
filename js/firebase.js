/* =============================================
   AS Computer Centre - Firebase Initialization
   Uses Firebase v9+ compat SDK loaded via CDN in each page
   OR loaded dynamically here if not present.
   ============================================= */

(function () {
  if (typeof firebase === "undefined") {
    console.warn("Firebase SDK not loaded. Add Firebase CDN scripts before js/firebase.js or let this file load them.");
    loadFirebaseSDKs().then(initFirebase).catch(function (e) {
      console.error("Failed to load Firebase SDKs:", e);
    });
  } else {
    initFirebase();
  }

  function loadFirebaseSDKs() {
    return new Promise(function (resolve, reject) {
      var scripts = [
        "https://www.gstatic.com/firebasejs/9.23.0/firebase-app-compat.js",
        "https://www.gstatic.com/firebasejs/9.23.0/firebase-auth-compat.js",
        "https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore-compat.js",
        "https://www.gstatic.com/firebasejs/9.23.0/firebase-storage-compat.js"
      ];
      var loaded = 0;
      scripts.forEach(function (src) {
        var s = document.createElement("script");
        s.src = src;
        s.onload = function () {
          loaded++;
          if (loaded === scripts.length) resolve();
        };
        s.onerror = function () { reject(new Error("Failed to load " + src)); };
        document.head.appendChild(s);
      });
    });
  }

  function initFirebase() {
    if (firebase.apps && firebase.apps.length) return;
    if (
      !FIREBASE_CONFIG.apiKey ||
      FIREBASE_CONFIG.apiKey === "YOUR_API_KEY"
    ) {
      console.warn("Firebase is not configured yet. Fill FIREBASE_CONFIG in js/config.js with real project keys.");
    }
    try {
      firebase.initializeApp(FIREBASE_CONFIG);
    } catch (e) {
      console.error("Firebase init error:", e);
    }
  }

  // Expose helpers globally
  window.ASFirebase = {
    get auth() {
      try { return firebase.auth(); } catch (e) { return null; }
    },
    get db() {
      try { return firebase.firestore(); } catch (e) { return null; }
    },
    get storage() {
      try { return firebase.storage(); } catch (e) { return null; }
    }
  };
})();