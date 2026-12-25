import 'dotenv/config';
import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import jwt from 'jsonwebtoken';
import mongoose from 'mongoose';

const PORT = Number.parseInt(process.env.PORT || '5000', 10);
const MONGODB_URI = (process.env.MONGODB_URI || 'mongodb://localhost:27017/gramvia').trim();
const JWT_SECRET = (process.env.JWT_SECRET || '').trim();
const ALLOWED_ORIGINS = (process.env.CORS_ALLOWED_ORIGINS || 'http://localhost:8081')
  .split(',')
  .map((item) => item.trim())
  .filter(Boolean);

const app = express();
app.use(helmet());
app.use(
  cors({
    origin: ALLOWED_ORIGINS,
    credentials: true,
  }),
);
app.use(express.json({ limit: '1mb' }));

const ROLE_PERMISSIONS = {
  citizen: [],
  editor: [
    'guides:read',
    'guides:write',
    'schemes:read',
    'schemes:write',
    'announcements:write',
    'translations:write',
    'analytics:read',
  ],
  verifier: ['guides:read', 'schemes:read', 'verification:approve', 'analytics:read'],
  admin: [
    'guides:read',
    'guides:write',
    'schemes:read',
    'schemes:write',
    'announcements:write',
    'complaints:triage',
    'translations:write',
    'verification:approve',
    'feedback:triage',
    'analytics:read',
  ],
};

function requirePermission(permission) {
  return (req, res, next) => {
    const header = req.headers.authorization;
    if (!JWT_SECRET || JWT_SECRET === 'replace-with-strong-random-secret') {
      return res.status(503).json({ ok: false, error: 'Server JWT_SECRET is not configured.' });
    }
    if (!header || !header.startsWith('Bearer ')) {
      return res.status(401).json({ ok: false, error: 'Missing Bearer token.' });
    }
    try {
      const decoded = jwt.verify(header.slice(7), JWT_SECRET);
      const role = decoded?.role || 'citizen';
      const perms = ROLE_PERMISSIONS[role] || [];
      if (permission && !perms.includes(permission)) {
        return res.status(403).json({ ok: false, error: `Missing permission: ${permission}` });
      }
      req.user = decoded;
      return next();
    } catch {
      return res.status(401).json({ ok: false, error: 'Invalid or expired token.' });
    }
  };
}

function getIntegrationFlags() {
  return {
    ai: Boolean(process.env.AI_PROVIDER_URL && process.env.AI_API_KEY),
    maps: Boolean(process.env.MAPS_API_KEY),
    digilocker: Boolean(process.env.DIGILOCKER_CLIENT_ID && process.env.DIGILOCKER_REDIRECT_URI),
    bhashini: Boolean(process.env.BHASHINI_USER_ID && process.env.BHASHINI_API_KEY),
  };
}

app.get('/api/v1/health', (_req, res) => {
  res.json({
    ok: true,
    service: 'gramvia-api',
    databaseConnected: mongoose.connection.readyState === 1,
    integrations: getIntegrationFlags(),
  });
});

app.get('/api/v1/integrations/status', (_req, res) => {
  res.json({
    ok: true,
    integrations: getIntegrationFlags(),
    note: 'Integrations are only active when valid partner credentials are configured via server .env.',
  });
});

app.get('/api/v1/admin/analytics/summary', requirePermission('analytics:read'), (_req, res) => {
  res.json({
    ok: true,
    databaseConnected: mongoose.connection.readyState === 1,
    note: 'Connect MongoDB collections to serve live aggregate counts.',
  });
});

async function start() {
  if (/^mongodb(\+srv)?:\/\//i.test(MONGODB_URI)) {
    try {
      await mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 5000 });
      console.log('MongoDB connected.');
    } catch {
      console.warn('MongoDB unavailable at startup — running in degraded health mode.');
    }
  }
  app.listen(PORT, () => {
    console.log(`Gramvia API listening on port ${PORT}`);
  });
}

start();
