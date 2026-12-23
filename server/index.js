import express from 'express';
import cors from 'cors';
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const DATA_DIR = path.join(__dirname, 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');
const DIST_DIR = path.join(ROOT, 'dist');

fs.mkdirSync(DATA_DIR, { recursive: true });

const DEFAULT_PACKAGES = [
  {
    id: 'basic',
    tier: 'Basic',
    badge: 'One-time fee',
    name: 'Market Entry Scan',
    accent: '#43c0dc',
    featured: false,
    idealFor: 'Teams validating Vietnam demand before investing in local outreach.',
    features: [
      'Legal & business environment scan',
      'Industry overview',
      'Competitor mapping (top players)',
      'Persona identification',
      'Entry barriers analysis',
      'Suggested entry model and strategy',
      '1–3 strategic intro suggestions',
    ],
    footnote: 'Fast diagnostic clarity with actionable go-to-market direction.',
  },
  {
    id: 'standard',
    tier: 'Standard',
    badge: 'One-time fee · Most Popular',
    name: 'Market Entry + Partner Sourcing',
    accent: '#ffd93b',
    featured: true,
    idealFor: 'Companies ready to test commercial fit with real buyer conversations.',
    features: [
      'Everything in Basic Market Entry Scan',
      '1–3 qualified introductions',
      'Meeting set-up & coordination',
      'Market feedback loop',
      'Basic commercial advisory',
    ],
    addOn: {
      title: 'Custom 5-Target Executive Meeting Package',
      detail: 'Pre-qualification, outreach, scheduling, briefing and follow-up for your 5 key target accounts. Tailored pricing.',
    },
    footnote: 'Built to convert market research into live decision-maker meetings.',
  },
  {
    id: 'premium',
    tier: 'Premium',
    badge: 'Monthly + success fee',
    name: 'Vietnam Commercial Representative',
    accent: '#e4193b',
    featured: false,
    idealFor: 'FDI firms seeking active on-ground execution without opening an entity yet.',
    features: [
      'Your local commercial representative',
      'Active business development',
      'Pipeline building & client management',
      'Negotiation and meeting support',
      'Monthly report to Headquarters',
      'On-ground execution across HCMC & Hanoi',
      '5–10 targeted introductions',
    ],
    footnote: 'Success fee: % of deal value or fixed amount per closed deal.',
  },
];

const SEED_DB = {
  enquiries: [
    {
      id: 'ENQ-SEED-1',
      name: 'Arjun Mehta',
      company: 'NovaCPaaS India',
      email: 'arjun@novacpaas.example',
      phone: '+91 98200 11223',
      interest: 'Standard · Market Entry + Partner Sourcing',
      message: 'Looking for 3 enterprise telecom and BFSI introductions in HCMC for Q1.',
      source: 'deck-request',
      status: 'Qualified',
      priority: 'High',
      notes: 'Scheduled discovery call with Lucy Vo.',
      createdAt: new Date(Date.now() - 86400000 * 3).toISOString(),
      updatedAt: new Date(Date.now() - 86400000 * 1).toISOString(),
    },
    {
      id: 'ENQ-SEED-2',
      name: 'Mei-Ling Wu',
      company: 'TaiCloud Systems',
      email: 'ml.wu@taicloud.example',
      phone: '+886 912 345 678',
      interest: 'Basic · Market Entry Scan',
      message: 'Need legal and competitor mapping for our cybersecurity SaaS entering Vietnam.',
      source: 'readiness-quiz',
      status: 'New',
      priority: 'Medium',
      notes: '',
      createdAt: new Date(Date.now() - 86400000 * 1).toISOString(),
      updatedAt: new Date(Date.now() - 86400000 * 1).toISOString(),
    },
  ],
  subscribers: [
    { id: 'SUB-1', email: 'partners@apac-ventures.example', name: 'APAC Ventures', source: 'footer', createdAt: new Date().toISOString() },
    { id: 'SUB-2', email: 'expansion@singatech.example', name: 'SingaTech HQ', source: 'deck-request', createdAt: new Date().toISOString() },
  ],
  newsletters: [
    {
      id: 'NL-1',
      subject: 'Vietnam Tech & FDI Market Pulse — Q1 Briefing',
      body: 'Highlights from the World Mobile Broadband, Cloud & AI Summit in Hanoi and upcoming partner matching rounds.',
      audience: 'All Subscribers',
      recipientCount: 2,
      sentAt: new Date(Date.now() - 86400000 * 5).toISOString(),
    },
  ],
  planner: [
    {
      id: 'PLN-1',
      month: '2026-12',
      title: 'Follow up with MobiFone & PSD stakeholders',
      owner: 'Lucy Vo',
      category: 'Enterprise BD',
      date: '2026-12-26',
      priority: 'High',
      status: 'In Progress',
    },
    {
      id: 'PLN-2',
      month: '2027-01',
      title: 'India ↔ Vietnam Cybersecurity Roundtable Prep',
      owner: 'B3matching Team',
      category: 'Cross-Border Event',
      date: '2027-01-14',
      priority: 'High',
      status: 'Planned',
    },
    {
      id: 'PLN-3',
      month: '2027-01',
      title: 'B-English Corporate Workshop Pitch Deck',
      owner: 'B-English Lead',
      category: 'B-English',
      date: '2027-01-22',
      priority: 'Medium',
      status: 'Planned',
    },
  ],
  packages: DEFAULT_PACKAGES,
};

function readDB() {
  try {
    if (!fs.existsSync(DB_FILE)) {
      fs.writeFileSync(DB_FILE, JSON.stringify(SEED_DB, null, 2), 'utf8');
      return JSON.parse(JSON.stringify(SEED_DB));
    }
    const parsed = JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
    return {
      enquiries: Array.isArray(parsed.enquiries) ? parsed.enquiries : SEED_DB.enquiries,
      subscribers: Array.isArray(parsed.subscribers) ? parsed.subscribers : SEED_DB.subscribers,
      newsletters: Array.isArray(parsed.newsletters) ? parsed.newsletters : SEED_DB.newsletters,
      planner: Array.isArray(parsed.planner) ? parsed.planner : SEED_DB.planner,
      packages: Array.isArray(parsed.packages) && parsed.packages.length ? parsed.packages : DEFAULT_PACKAGES,
    };
  } catch {
    return JSON.parse(JSON.stringify(SEED_DB));
  }
}

function writeDB(db) {
  fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2), 'utf8');
}

// Initialize DB file on boot
readDB();

// Local Admin Auth (username: johndoe / password: johndoe123)
const ADMIN_USER = process.env.ADMIN_USER || 'johndoe';
const ADMIN_PASS = process.env.ADMIN_PASS || 'johndoe123';
const sessions = new Map();

function extractToken(req) {
  const auth = req.headers.authorization || '';
  if (auth.startsWith('Bearer ')) return auth.slice(7).trim();
  return '';
}

function requireAdmin(req, res, next) {
  const token = extractToken(req);
  if (!token || !sessions.has(token)) {
    return res.status(401).json({ ok: false, error: 'Admin authentication required.' });
  }
  req.adminUser = sessions.get(token);
  next();
}

const app = express();
app.use(cors());
app.use(express.json({ limit: '1mb' }));

// Admin Login / Logout / Session check
app.post('/api/admin/login', (req, res) => {
  const { username = '', password = '' } = req.body || {};
  if (String(username).trim() === ADMIN_USER && String(password) === ADMIN_PASS) {
    const token = crypto.randomBytes(24).toString('hex');
    sessions.set(token, { username: ADMIN_USER, loginAt: new Date().toISOString() });
    return res.json({ ok: true, token, user: { username: ADMIN_USER, role: 'Local Administrator' } });
  }
  return res.status(401).json({ ok: false, error: 'Invalid username or password.' });
});

app.get('/api/admin/me', requireAdmin, (req, res) => {
  res.json({ ok: true, user: req.adminUser });
});

app.post('/api/admin/logout', (req, res) => {
  const token = extractToken(req);
  if (token) sessions.delete(token);
  res.json({ ok: true });
});

// Health check
app.get('/api/health', (_req, res) => {
  const db = readDB();
  res.json({
    ok: true,
    service: 'B3matching Asia API + Mini-CRM DB',
    timestamp: new Date().toISOString(),
    stats: {
      enquiries: db.enquiries.length,
      subscribers: db.subscribers.length,
      planner: db.planner.length,
      packages: db.packages.length,
    },
  });
});

// Public live packages (editable from Admin Plan Modifier!)
app.get('/api/packages', (_req, res) => {
  const db = readDB();
  res.json({ ok: true, packages: db.packages });
});

app.put('/api/packages/:id', requireAdmin, (req, res) => {
  const db = readDB();
  const idx = db.packages.findIndex((p) => p.id === req.params.id);
  if (idx === -1) return res.status(404).json({ ok: false, error: 'Package not found' });

  const current = db.packages[idx];
  const { name, badge, idealFor, features, footnote, featured, addOn } = req.body || {};
  db.packages[idx] = {
    ...current,
    ...(name !== undefined ? { name: String(name).trim().slice(0, 120) } : {}),
    ...(badge !== undefined ? { badge: String(badge).trim().slice(0, 80) } : {}),
    ...(idealFor !== undefined ? { idealFor: String(idealFor).trim().slice(0, 240) } : {}),
    ...(Array.isArray(features) ? { features: features.map((f) => String(f).trim()).filter(Boolean).slice(0, 14) } : {}),
    ...(footnote !== undefined ? { footnote: String(footnote).trim().slice(0, 240) } : {}),
    ...(typeof featured === 'boolean' ? { featured } : {}),
    ...(addOn !== undefined ? { addOn } : {}),
  };
  writeDB(db);
  res.json({ ok: true, package: db.packages[idx] });
});

// Public deck request -> adds to enquiry queue
app.post('/api/deck-request', (req, res) => {
  const { name = '', company = '', email = '', phone = '', interest = 'Market Entry Deck', message = '' } = req.body || {};
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).trim())) {
    return res.status(400).json({ ok: false, error: 'Please provide a valid work email address.' });
  }

  const db = readDB();
  const now = new Date().toISOString();
  const record = {
    id: `B3M-${Date.now().toString(36).toUpperCase()}`,
    name: String(name).trim().slice(0, 120),
    company: String(company).trim().slice(0, 120),
    email: String(email).trim().slice(0, 160),
    phone: String(phone).trim().slice(0, 60),
    interest: String(interest).trim().slice(0, 100),
    message: String(message).trim().slice(0, 1200),
    source: 'deck-request',
    status: 'New',
    priority: 'High',
    notes: '',
    createdAt: now,
    updatedAt: now,
  };
  db.enquiries.unshift(record);
  if (!db.subscribers.some((s) => s.email.toLowerCase() === record.email.toLowerCase())) {
    db.subscribers.unshift({
      id: `SUB-${Date.now().toString(36).toUpperCase()}`,
      email: record.email,
      name: record.name || record.company || 'Lead',
      source: 'deck-request',
      createdAt: now,
    });
  }
  writeDB(db);

  res.status(201).json({
    ok: true,
    referenceId: record.id,
    recipient: 'partnerships@b3matching.asia',
    message: 'Your request has been logged in our queue. Lucy Vo and the team will reply with the deck and next steps.',
  });
});

// Public newsletter signup
app.post('/api/newsletter/subscribe', (req, res) => {
  const { email = '', name = '' } = req.body || {};
  const cleanEmail = String(email).trim().toLowerCase();
  if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    return res.status(400).json({ ok: false, error: 'Please enter a valid email address.' });
  }
  const db = readDB();
  if (db.subscribers.some((s) => s.email.toLowerCase() === cleanEmail)) {
    return res.json({ ok: true, message: 'You are already subscribed to B3matching Asia updates!' });
  }
  const sub = {
    id: `SUB-${Date.now().toString(36).toUpperCase()}`,
    email: cleanEmail,
    name: String(name).trim().slice(0, 80) || 'Subscriber',
    source: 'website',
    createdAt: new Date().toISOString(),
  };
  db.subscribers.unshift(sub);
  writeDB(db);
  res.status(201).json({ ok: true, subscriber: sub, message: 'Subscribed! Welcome to B3matching Asia insights.' });
});

// Public interactive readiness assessment -> also logged into enquiry queue
app.post('/api/readiness-assessment', (req, res) => {
  const { stage = 'exploring', companyType = 'saas', goal = 'research', timeline = '6m' } = req.body || {};

  let score = 40;
  if (stage === 'validated') score += 20;
  if (stage === 'active') score += 35;
  if (companyType === 'saas' || companyType === 'tech') score += 10;
  if (goal === 'intros') score += 10;
  if (goal === 'representation') score += 20;
  if (timeline === '3m') score += 10;
  score = Math.min(98, score);

  let tier = 'Basic';
  let packageTitle = 'Market Entry Scan';
  let summary =
    'Start with a focused one-time scan covering legal context, competitor mapping, target personas, and 1–3 strategic introduction suggestions.';
  let addOnRecommended = false;

  if (goal === 'representation' || (stage === 'active' && timeline === '3m')) {
    tier = 'Premium';
    packageTitle = 'Vietnam Commercial Representative';
    summary =
      'You are ready for a dedicated local commercial partner handling active BD, pipeline building, negotiation support, monthly HQ reporting, and 5–10 targeted introductions.';
  } else if (goal === 'intros' || stage === 'validated' || score >= 62) {
    tier = 'Standard';
    packageTitle = 'Market Entry + Partner Sourcing';
    summary =
      'Combine market intelligence with 1–3 qualified local introductions, meeting setup, feedback loops, and commercial advisory.';
    addOnRecommended = true;
  }

  const db = readDB();
  const now = new Date().toISOString();
  db.enquiries.unshift({
    id: `QUIZ-${Date.now().toString(36).toUpperCase()}`,
    name: `${companyType.toUpperCase()} Prospect`,
    company: `Stage: ${stage}`,
    email: 'quiz@anonymous-lead',
    phone: '',
    interest: `${tier} · ${packageTitle}`,
    message: `Readiness Quiz Score: ${score}% | Goal: ${goal} | Timeline: ${timeline}`,
    source: 'readiness-quiz',
    status: 'New',
    priority: score >= 75 ? 'High' : 'Medium',
    notes: '',
    createdAt: now,
    updatedAt: now,
  });
  writeDB(db);

  res.json({ ok: true, score, tier, packageTitle, summary, addOnRecommended });
});

// ======================== ADMIN MINI-CRM API ========================

// Protect all remaining /api/admin/* endpoints with requireAdmin
app.use('/api/admin', requireAdmin);

app.get('/api/admin/overview', (_req, res) => {
  const db = readDB();
  const openQueue = db.enquiries.filter((e) => !['Won', 'Archived'].includes(e.status)).length;
  const newCount = db.enquiries.filter((e) => e.status === 'New').length;
  const wonCount = db.enquiries.filter((e) => e.status === 'Won').length;
  const plannerOpen = db.planner.filter((p) => p.status !== 'Done').length;
  res.json({
    ok: true,
    kpis: {
      totalEnquiries: db.enquiries.length,
      openQueue,
      newCount,
      wonCount,
      subscribers: db.subscribers.length,
      newslettersSent: db.newsletters.length,
      plannerOpen,
    },
  });
});

app.get('/api/admin/enquiries', (_req, res) => {
  const db = readDB();
  res.json({ ok: true, enquiries: db.enquiries });
});

app.patch('/api/admin/enquiries/:id', (req, res) => {
  const db = readDB();
  const item = db.enquiries.find((e) => e.id === req.params.id);
  if (!item) return res.status(404).json({ ok: false, error: 'Enquiry not found' });

  const { status, priority, notes } = req.body || {};
  if (status !== undefined) item.status = String(status).slice(0, 30);
  if (priority !== undefined) item.priority = String(priority).slice(0, 20);
  if (notes !== undefined) item.notes = String(notes).slice(0, 1000);
  item.updatedAt = new Date().toISOString();
  writeDB(db);
  res.json({ ok: true, enquiry: item });
});

app.delete('/api/admin/enquiries/:id', (req, res) => {
  const db = readDB();
  db.enquiries = db.enquiries.filter((e) => e.id !== req.params.id);
  writeDB(db);
  res.json({ ok: true });
});

app.get('/api/admin/subscribers', (_req, res) => {
  res.json({ ok: true, subscribers: readDB().subscribers });
});

app.delete('/api/admin/subscribers/:id', (req, res) => {
  const db = readDB();
  db.subscribers = db.subscribers.filter((s) => s.id !== req.params.id);
  writeDB(db);
  res.json({ ok: true });
});

app.get('/api/admin/newsletters', (_req, res) => {
  res.json({ ok: true, newsletters: readDB().newsletters });
});

app.post('/api/admin/newsletters/send', (req, res) => {
  const { subject = '', body = '', audience = 'All Subscribers' } = req.body || {};
  if (!subject.trim() || !body.trim()) {
    return res.status(400).json({ ok: false, error: 'Subject and message body are required.' });
  }
  const db = readDB();
  const campaign = {
    id: `NL-${Date.now().toString(36).toUpperCase()}`,
    subject: String(subject).trim().slice(0, 160),
    body: String(body).trim().slice(0, 4000),
    audience: String(audience).slice(0, 80),
    recipientCount: db.subscribers.length,
    sentAt: new Date().toISOString(),
  };
  db.newsletters.unshift(campaign);
  writeDB(db);
  res.status(201).json({ ok: true, newsletter: campaign });
});

app.get('/api/admin/planner', (_req, res) => {
  res.json({ ok: true, planner: readDB().planner });
});

app.post('/api/admin/planner', (req, res) => {
  const { month = '2027-01', title = '', owner = 'Lucy Vo', category = 'General', date = '', priority = 'Medium' } = req.body || {};
  if (!title.trim()) return res.status(400).json({ ok: false, error: 'Title is required.' });
  const db = readDB();
  const item = {
    id: `PLN-${Date.now().toString(36).toUpperCase()}`,
    month: String(month).slice(0, 10),
    title: String(title).trim().slice(0, 160),
    owner: String(owner).trim().slice(0, 80),
    category: String(category).trim().slice(0, 60),
    date: String(date).slice(0, 20),
    priority: String(priority).slice(0, 20),
    status: 'Planned',
  };
  db.planner.unshift(item);
  writeDB(db);
  res.status(201).json({ ok: true, item });
});

app.patch('/api/admin/planner/:id', (req, res) => {
  const db = readDB();
  const item = db.planner.find((p) => p.id === req.params.id);
  if (!item) return res.status(404).json({ ok: false, error: 'Planner item not found' });
  const { status, priority, title } = req.body || {};
  if (status !== undefined) item.status = String(status).slice(0, 30);
  if (priority !== undefined) item.priority = String(priority).slice(0, 20);
  if (title !== undefined) item.title = String(title).trim().slice(0, 160);
  writeDB(db);
  res.json({ ok: true, item });
});

app.delete('/api/admin/planner/:id', (req, res) => {
  const db = readDB();
  db.planner = db.planner.filter((p) => p.id !== req.params.id);
  writeDB(db);
  res.json({ ok: true });
});

// Serve built React app in production
if (fs.existsSync(DIST_DIR)) {
  app.use(express.static(DIST_DIR));
  app.use((req, res, next) => {
    if (req.path.startsWith('/api/')) return next();
    res.sendFile(path.join(DIST_DIR, 'index.html'));
  });
}

const PORT = Number(process.env.PORT) || 4000;
app.listen(PORT, () => {
  console.log(`B3matching Asia server + Mini-CRM running on http://localhost:${PORT}`);
});
