/* =============================================
   AS Computer Centre - Firebase Cloud Functions
   Optional server-side helpers (admin role assignment).
   Deploy with: firebase deploy --only functions
   ============================================= */

const functions = require("firebase-functions");
const admin = require("firebase-admin");

admin.initializeApp();

/**
 * Set an admin custom claim on a user by email.
 * Call this from a trusted environment or via authenticated admin.
 * Example payload: { email: "admin@ascomputercentre.com" }
 */
exports.setAdminClaim = functions.https.onCall(async (data, context) => {
  if (!context.auth || context.auth.token.admin !== true) {
    // Bootstrap: allow only when no admins exist yet.
    const existing = await admin.firestore().collection("admins").limit(1).get();
    if (!existing.empty) {
      throw new functions.https.HttpsError("permission-denied", "Only admins can set admin claims.");
    }
  }
  const email = data && data.email;
  if (!email) {
    throw new functions.https.HttpsError("invalid-argument", "Email is required.");
  }
  const user = await admin.auth().getUserByEmail(email);
  await admin.auth().setCustomUserClaims(user.uid, { admin: true });
  await admin.firestore().collection("admins").doc(user.uid).set({
    email: email,
    createdAt: admin.firestore.FieldValue.serverTimestamp()
  });
  return { message: "Admin claim set for " + email };
});

/**
 * Trigger: when a student document is created, optionally store a
 * normalized copy or notify admins. Kept simple for this project.
 */
exports.onStudentCreated = functions.firestore
  .document("students/{studentId}")
  .onCreate(async (snap, context) => {
    const data = snap.data();
    functions.logger.log("New student registration:", context.params.studentId, data.email);
    return null;
  });