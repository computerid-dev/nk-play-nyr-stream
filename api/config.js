const { withProxyGuard } = require("../proxy/proxy.js");

module.exports = withProxyGuard((req, res) => {
  const e = process.env;
  if (!e.FIREBASE_API_KEY || !e.FIREBASE_PROJECT_ID) {
    res.status(500).json({ error: "environment variable Firebase belum diisi" });
    return;
  }
  res.setHeader("Cache-Control", "no-store");
  res.status(200).json({
    apiKey: e.FIREBASE_API_KEY,
    authDomain: e.FIREBASE_AUTH_DOMAIN,
    projectId: e.FIREBASE_PROJECT_ID,
    storageBucket: e.FIREBASE_STORAGE_BUCKET,
    messagingSenderId: e.FIREBASE_MESSAGING_SENDER_ID,
    appId: e.FIREBASE_APP_ID
  });
});
