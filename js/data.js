/* =============================================
   AS Computer Centre - Shared Data Helpers
   ============================================= */

(function () {
  function db() {
    return window.ASFirebase ? window.ASFirebase.db : null;
  }

  function col(name) {
    var d = db();
    return d ? d.collection(name) : null;
  }

  window.ASData = {
    getCourses: function () {
      var c = col(APP_CONFIG.collections.courses);
      if (!c) return Promise.resolve([]);
      return c.get().then(function (snap) {
        return snap.docs.map(function (d) {
          return Object.assign({ id: d.id }, d.data());
        });
      });
    },

    getStudents: function () {
      var c = col(APP_CONFIG.collections.students);
      if (!c) return Promise.resolve([]);
      return c.get().then(function (snap) {
        return snap.docs.map(function (d) {
          return Object.assign({ id: d.id }, d.data());
        });
      });
    },

    getMessages: function () {
      var c = col(APP_CONFIG.collections.messages);
      if (!c) return Promise.resolve([]);
      return c.orderBy ? c.orderBy("createdAt", "desc").get().then(function (snap) {
        return snap.docs.map(function (d) {
          return Object.assign({ id: d.id }, d.data());
        });
      }) : c.get().then(function (snap) {
        return snap.docs.map(function (d) {
          return Object.assign({ id: d.id }, d.data());
        });
      });
    },

    addCourse: function (course) {
      var c = col(APP_CONFIG.collections.courses);
      if (!c) return Promise.reject(new Error("Firestore not ready"));
      return c.add(Object.assign({ createdAt: firebase.firestore.FieldValue.serverTimestamp() }, course));
    },

    deleteCourse: function (id) {
      var c = col(APP_CONFIG.collections.courses);
      if (!c) return Promise.reject(new Error("Firestore not ready"));
      return c.doc(id).delete();
    },

    updateStudentStatus: function (id, status) {
      var c = col(APP_CONFIG.collections.students);
      if (!c) return Promise.reject(new Error("Firestore not ready"));
      return c.doc(id).update({ status: status, updatedAt: firebase.firestore.FieldValue.serverTimestamp() });
    },

    addMessage: function (message) {
      var c = col(APP_CONFIG.collections.messages);
      if (!c) return Promise.reject(new Error("Firestore not ready"));
      return c.add(Object.assign({ createdAt: firebase.firestore.FieldValue.serverTimestamp() }, message));
    },

    getSettings: function () {
      var d = db();
      if (!d) return Promise.resolve(null);
      return d.collection(APP_CONFIG.collections.settings).doc("site").get().then(function (doc) {
        return doc.exists ? doc.data() : null;
      });
    },

    saveSettings: function (data) {
      var d = db();
      if (!d) return Promise.reject(new Error("Firestore not ready"));
      return d.collection(APP_CONFIG.collections.settings).doc("site").set(data, { merge: true });
    }
  };
})();