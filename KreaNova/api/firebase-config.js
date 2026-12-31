/**
 * Vercel Serverless Function: /api/firebase-config
 * Menyajikan konfigurasi Firebase dari Environment Variables Vercel
 * sehingga API key tidak perlu ditulis langsung di dalam file HTML GitHub.
 */
module.exports = function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const config = {
    apiKey: process.env.FIREBASE_API_KEY || '',
    authDomain: process.env.FIREBASE_AUTH_DOMAIN || '',
    projectId: process.env.FIREBASE_PROJECT_ID || '',
    storageBucket: process.env.FIREBASE_STORAGE_BUCKET || '',
    messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID || '',
    appId: process.env.FIREBASE_APP_ID || '',
    measurementId: process.env.FIREBASE_MEASUREMENT_ID || ''
  };

  const requiredKeys = ['apiKey', 'authDomain', 'projectId', 'appId'];
  const missing = requiredKeys.filter((key) => !config[key]);

  res.setHeader('Cache-Control', 'no-store, max-age=0');

  if (missing.length > 0) {
    return res.status(500).json({
      error: `Environment Variables Firebase belum lengkap di Vercel: ${missing.join(', ')}`
    });
  }

  return res.status(200).json(config);
};
