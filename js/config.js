/* =============================================
   AS Computer Centre - Public Configuration
   NOTE: Only public Firebase config keys belong here.
   Never put admin passwords or private service account keys.
   ============================================= */

const APP_CONFIG = {
  siteName: "AS Computer Centre",
  address: "Daudpur, Chapra, Saran, Bihar, India",
  designer: "SUMIT CREATOR",
  currency: "\u20B9",
  contact: {
    phone: "+91 XXXXX XXXXX",
    email: "info@ascomputercentre.com"
  },
  collections: {
    students: "students",
    courses: "courses",
    messages: "messages",
    settings: "settings",
    admins: "admins"
  }
};

/*
  Firebase Web App config — replace the placeholders below
  with the values from Firebase Console → Project Settings → General.
  These are PUBLIC client identifiers (not secret). Real protection
  comes from Firestore/Storage security rules and admin role checks.
*/
const FIREBASE_CONFIG = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

/*
  The email addresses listed here are only used to decide which
  dashboard URL to redirect to after login. The REAL admin authorization
  is enforced by Firestore rules / an "admins" collection / custom claims.
*/
const ADMIN_EMAILS = [
  "admin@ascomputercentre.com"
];