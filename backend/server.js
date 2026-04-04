const express = require('express');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');
const fs = require('fs');
const path = require('path');
const nodemailer = require('nodemailer');

const app = express();
const PORT = process.env.PORT || 5000;

// ─── Email Config ─────────────────────────────────────────────
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

transporter.verify(function (error) {
  if (error) {
    console.log('❌ Email config error:', error);
  } else {
    console.log('✅ Email server ready');
  }
});

// ─── CORS (Production Ready 🔥) ───────────────────────────────
const allowedOrigins = [
  'http://localhost:3000',
  process.env.FRONTEND_URL,
  'https://smart-cv-builder-1.onrender.com'
].filter(Boolean);

app.use(cors({
  origin: function (origin, callback) {
    if (!origin) return callback(null, true);

    if (allowedOrigins.includes(origin)) {
      return callback(null, true);
    }

    console.log('❌ Blocked by CORS:', origin);
    return callback(null, false);
  },
  credentials: true
}));

app.options('*', cors());

app.use(express.json({ limit: '10mb' }));

// ─── DB ───────────────────────────────────────────────────────
const DB_PATH = path.join(__dirname, 'data', 'db.json');

function readDB() {
  try {
    if (!fs.existsSync(DB_PATH)) {
      fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
      fs.writeFileSync(DB_PATH, JSON.stringify({ requests: [] }, null, 2));
    }
    return JSON.parse(fs.readFileSync(DB_PATH, 'utf-8'));
  } catch (err) {
    console.error('❌ DB read error:', err);
    return { requests: [] };
  }
}

function writeDB(data) {
  try {
    fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
  } catch (err) {
    console.error('❌ DB write error:', err);
  }
}

// ─── Admin (ENV ONLY 🔐) ──────────────────────────────────────
if (!process.env.ADMIN_USER || !process.env.ADMIN_PASS) {
  console.error('❌ ADMIN ENV VARIABLES NOT SET!');
}

const ADMIN_CREDENTIALS = {
  username: process.env.ADMIN_USER,
  password: process.env.ADMIN_PASS
};

let adminSessions = new Set();

function requireAdmin(req, res, next) {
  const token = req.headers['x-admin-token'];

  if (!token || !adminSessions.has(token)) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  next();
}

// ─── Auth ─────────────────────────────────────────────────────
app.post('/api/admin/login', (req, res) => {
  const { username, password } = req.body;

  if (!ADMIN_CREDENTIALS.username || !ADMIN_CREDENTIALS.password) {
    return res.status(500).json({ error: 'Admin not configured' });
  }

  if (
    username === ADMIN_CREDENTIALS.username &&
    password === ADMIN_CREDENTIALS.password
  ) {
    const token = uuidv4();
    adminSessions.add(token);
    return res.json({ success: true, token });
  }

  res.status(401).json({ error: 'Invalid credentials' });
});

app.post('/api/admin/logout', requireAdmin, (req, res) => {
  const token = req.headers['x-admin-token'];
  adminSessions.delete(token);
  res.json({ success: true });
});

// ─── Requests ─────────────────────────────────────────────────
app.post('/api/requests', (req, res) => {
  try {
    console.log('📩 Incoming request:', req.body);

    const { formData, lang } = req.body;

    if (!formData || !formData.name) {
      return res.status(400).json({ error: 'Name is required' });
    }

    const db = readDB();

    const newRequest = {
      id: uuidv4(),
      lang: lang || 'en',
      status: 'pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      formData,
      cvResult: null,
      adminNotes: ''
    };

    db.requests.push(newRequest);
    writeDB(db);

    console.log('✅ Request saved:', newRequest.id);

    res.status(201).json({ success: true, request: newRequest });

  } catch (err) {
    console.error('❌ Request error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

app.get('/api/requests/:id', (req, res) => {
  try {
    const db = readDB();
    const request = db.requests.find(r => r.id === req.params.id);

    if (!request) return res.status(404).json({ error: 'Not found' });

    res.json(request);
  } catch (err) {
    console.error('❌ Get request error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// ─── Admin Routes ─────────────────────────────────────────────
app.get('/api/admin/requests', requireAdmin, (req, res) => {
  const db = readDB();
  res.json(db.requests);
});

app.patch('/api/admin/requests/:id/status', requireAdmin, (req, res) => {
  const { status } = req.body;

  const db = readDB();
  const reqItem = db.requests.find(r => r.id === req.params.id);

  if (!reqItem) return res.status(404).json({ error: 'Not found' });

  reqItem.status = status;
  reqItem.updatedAt = new Date().toISOString();

  writeDB(db);
  res.json({ success: true });
});

app.patch('/api/admin/requests/:id/cv', requireAdmin, (req, res) => {
  const { cvResult, adminNotes } = req.body;

  const db = readDB();
  const reqItem = db.requests.find(r => r.id === req.params.id);

  if (!reqItem) return res.status(404).json({ error: 'Not found' });

  reqItem.cvResult = cvResult;
  reqItem.adminNotes = adminNotes || '';
  reqItem.status = 'generated';
  reqItem.updatedAt = new Date().toISOString();

  writeDB(db);
  res.json({ success: true });
});

// ─── Email ────────────────────────────────────────────────────
app.post('/api/admin/requests/:id/send-email', requireAdmin, async (req, res) => {
  const db = readDB();
  const request = db.requests.find(r => r.id === req.params.id);

  if (!request) {
    return res.status(404).json({ error: 'Not found' });
  }

  if (!request.formData?.email || !request.cvResult) {
    return res.status(400).json({ error: 'Missing email or CV' });
  }

  try {
    await transporter.sendMail({
      from: `"Smart CV Builder" <${process.env.EMAIL_USER}>`,
      to: request.formData.email,
      subject: 'Your CV is Ready 🚀',
      text: request.cvResult
    });

    request.status = 'delivered';
    request.updatedAt = new Date().toISOString();

    writeDB(db);

    console.log('✅ Email sent to:', request.formData.email);

    res.json({ success: true });

  } catch (err) {
    console.error('❌ Email error:', err);
    res.status(500).json({ error: 'Email failed' });
  }
});

// ─── Delete ───────────────────────────────────────────────────
app.delete('/api/admin/requests/:id', requireAdmin, (req, res) => {
  const db = readDB();
  db.requests = db.requests.filter(r => r.id !== req.params.id);
  writeDB(db);
  res.json({ success: true });
});

// ─── Stats ────────────────────────────────────────────────────
app.get('/api/admin/stats', requireAdmin, (req, res) => {
  const db = readDB();

  res.json({
    total: db.requests.length,
    pending: db.requests.filter(r => r.status === 'pending').length,
    in_review: db.requests.filter(r => r.status === 'in_review').length,
    generated: db.requests.filter(r => r.status === 'generated').length,
    delivered: db.requests.filter(r => r.status === 'delivered').length,
  });
});

// ─── Health ───────────────────────────────────────────────────
app.get('/api/health', (_, res) => res.json({ status: 'ok' }));

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});