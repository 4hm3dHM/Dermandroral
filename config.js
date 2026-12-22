// ============================================================================
// ORAL EXAM TRACKER — PRODUCTION CONFIGURATION
// Edit ONLY this file before uploading to your host.
// ============================================================================
window.ORAL_EXAM_CONFIG = {
  // Optional secret URL key. If set (e.g. "kasr2026"), organizers must open:
  // https://your-site.netlify.app/?k=kasr2026
  // Leave "" to allow direct access without a URL key.
  ACCESS_TOKEN: "",

  // Fixed Admin PIN for editing both departments, uploading CSVs, and resets.
  ADMIN_PIN: "2026",

  // Default exam title shown in the top bar.
  DEFAULT_SESSION_TITLE: "Derm & Andro Oral Exam — Nov 2026",

  // Paste your 6-field Firebase Web App config from:
  // Firebase Console -> Project Settings -> Your Apps -> Web App (</>)
  FIREBASE_CONFIG: {
  apiKey: "AIzaSyDioHAqvmYkHDYLQMEt4FdqaBJlK9_qnOw",
  authDomain: "dermandro-oral.firebaseapp.com",
  projectId: "dermandro-oral",
  storageBucket: "dermandro-oral.firebasestorage.app",
  messagingSenderId: "60922180573",
  appId: "1:60922180573:web:9be5fcda97fba75d017c34"
  }
};
