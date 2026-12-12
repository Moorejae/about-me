const express = require('express');
const path = require('path');

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

const BLOCKED_EXACT = new Set([
  '/server.js',
  '/package.json',
  '/package-lock.json',
  '/metadata.json',
]);

app.use((req, res, next) => {
  const reqPath = req.path;
  if (
    BLOCKED_EXACT.has(reqPath) ||
    reqPath.startsWith('/node_modules') ||
    reqPath.startsWith('/sass') ||
    reqPath.split('/').some((seg) => seg.startsWith('.'))
  ) {
    return res.status(404).send('Not Found');
  }
  next();
});

app.use(express.json({ limit: '16kb' }));

app.post('/api/inquiry', (req, res) => {
  const { name, email, focus, goal } = req.body || {};
  const cleanName = typeof name === 'string' ? name.trim() : '';
  const cleanEmail = typeof email === 'string' ? email.trim() : '';
  const cleanFocus = typeof focus === 'string' ? focus.trim() : '';
  const cleanGoal = typeof goal === 'string' ? goal.trim() : '';

  if (cleanName.length < 2) {
    return res.status(400).json({ ok: false, error: 'Please enter your name.' });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    return res.status(400).json({ ok: false, error: 'Please enter a valid business email address.' });
  }
  if (cleanGoal.length < 10) {
    return res.status(400).json({ ok: false, error: 'Tell me briefly what you want to automate or build (at least 10 characters).' });
  }

  return res.status(200).json({
    ok: true,
    receivedAt: new Date().toISOString(),
    summary: { name: cleanName, email: cleanEmail, focus: cleanFocus || 'Full Growth Stack' },
  });
});

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.static(__dirname, { index: 'index.html' }));

app.listen(PORT, HOST, () => {
  console.log(`Static portfolio server running at http://${HOST}:${PORT}`);
});
