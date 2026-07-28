#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

const PAYLOAD_URL = process.env.PAYLOAD_CMS_URL || process.env.PAYLOAD_URL || 'http://localhost:3001';
const ADMIN_EMAIL = process.env.PAYLOAD_ADMIN_EMAIL;
const ADMIN_PASS = process.env.PAYLOAD_ADMIN_PASSWORD;
const PAYLOAD_TOKEN = process.env.PAYLOAD_TOKEN || null;
const ARGS = process.argv.slice(2);
const FORCE_UPDATE_ASSETS = ARGS.includes('--update-assets') || ARGS.includes('-u');

if (!PAYLOAD_TOKEN && (!ADMIN_EMAIL || !ADMIN_PASS)) {
  console.error('Please set PAYLOAD_ADMIN_EMAIL and PAYLOAD_ADMIN_PASSWORD, or provide PAYLOAD_TOKEN in the environment.');
  process.exit(1);
}

async function login() {
  const res = await fetch(`${PAYLOAD_URL}/api/users/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: ADMIN_EMAIL, password: ADMIN_PASS }),
  });
  if (!res.ok) {
    const body = await res.text();
    throw new Error('Login failed: ' + body);
  }
  const json = await res.json();
  // Support multiple payload response shapes
  return json?.token || json?.data?.token || json?.user?.token || json?.user?.jwt || null;
}

async function createProject(token, project) {
  // Check if project exists
  const existing = await findProjectBySlug(token, project.slug);
  if (existing) {
    console.log('Project exists, updating', project.slug);
    const res = await fetch(`${PAYLOAD_URL}/api/projects/${existing.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify(project),
    });
    if (!res.ok) {
      const body = await res.text();
      console.error('Failed to update', project.slug, body);
      return null;
    }
    return res.json();
  }

  const res = await fetch(`${PAYLOAD_URL}/api/projects`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify(project),
  });
  if (!res.ok) {
    const body = await res.text();
    console.error('Failed to create', project.slug, body);
    return null;
  }
  return res.json();
}

async function findProjectBySlug(token, slug) {
  try {
    const res = await fetch(`${PAYLOAD_URL}/api/projects?where[slug][equals]=${encodeURIComponent(slug)}&limit=1`, {
      headers: token ? { Authorization: `Bearer ${token}` } : undefined,
    });
    if (!res.ok) return null;
    const json = await res.json();
    const doc = json?.docs && json.docs.length ? json.docs[0] : null;
    if (!doc) return null;
    return { id: doc.id || doc._id || doc._doc || doc.id, doc };
  } catch (e) {
    return null;
  }
}

async function uploadMedia(token, filePath) {
  if (!fs.existsSync(filePath)) {
    console.warn('Asset not found, skipping upload:', filePath);
    return null;
  }
  // If media with same filename exists, reuse it
  const filename = path.basename(filePath);
  const existing = await findMediaByFilename(filename, token);
  if (existing && !FORCE_UPDATE_ASSETS) return existing.id;

  const form = new FormData();
  const stream = fs.createReadStream(filePath);
  form.append('file', stream, filename);
  try {
    const res = await fetch(`${PAYLOAD_URL}/api/media`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: form,
    });
    if (!res.ok) {
      const body = await res.text();
      console.error('Failed to upload media', filePath, body);
      return null;
    }
    const json = await res.json();
    return json?.id ?? json?.doc?.id ?? json;
  } catch (e) {
    console.error('Upload error', e);
    return null;
  }
}

async function findMediaByFilename(filename, token) {
  try {
    const res = await fetch(`${PAYLOAD_URL}/api/media?where[filename][equals]=${encodeURIComponent(filename)}&limit=1`, {
      headers: token ? { Authorization: `Bearer ${token}` } : undefined,
    });
    if (!res.ok) return null;
    const json = await res.json();
    const doc = json?.docs && json.docs.length ? json.docs[0] : null;
    if (!doc) return null;
    return { id: doc.id || doc._id || doc.id, doc };
  } catch (e) {
    return null;
  }
}

async function main() {
  const seedPath = path.join(__dirname, '..', 'seed', 'projects.json');
  if (!fs.existsSync(seedPath)) {
    console.error('Seed file not found:', seedPath);
    process.exit(1);
  }
  const raw = fs.readFileSync(seedPath, 'utf8');
  const projects = JSON.parse(raw);

  let token = PAYLOAD_TOKEN;
  if (token) {
    console.log('Using provided PAYLOAD_TOKEN for authentication');
  } else {
    console.log('Logging in as', ADMIN_EMAIL);
    token = await login();
    if (!token) {
      console.error('No token returned from login. Make sure credentials are correct.');
      process.exit(1);
    }
  }
  if (FORCE_UPDATE_ASSETS) console.log('Forcing asset re-uploads (--update-assets)');
  console.log('Authenticated. Seeding projects:', projects.length);

  for (const p of projects) {
    // If an imgFile is supplied, upload it first and attach the media id
    if (p.imgFile) {
      const assetPath = path.join(__dirname, '..', '..', 'src', 'assets', p.imgFile);
      const mediaId = await uploadMedia(token, assetPath);
      if (mediaId) p.img = mediaId;
      delete p.imgFile;
    }
    console.log('Creating', p.slug);
    await createProject(token, p);
  }

  console.log('Seeding complete.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
