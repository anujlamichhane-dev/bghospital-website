/**
 * Standalone Local SQLite REST Server for BG Hospital
 * Uses Node.js 22+ built-in `node:sqlite` and `node:http` — zero external npm packages required.
 * Run locally with: node local-server.mjs
 */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.LOCAL_SQL_PORT) || 3001;
const DB_PATH = path.resolve(__dirname, 'bghospital.db');
const SCHEMA_PATH = path.resolve(__dirname, 'database', 'schema.sql');

const db = new DatabaseSync(DB_PATH);

function initDb() {
  const tableCheck = db
    .prepare("SELECT name FROM sqlite_master WHERE type='table' AND name='hospital_info'")
    .get();
  if (!tableCheck && fs.existsSync(SCHEMA_PATH)) {
    const sql = fs.readFileSync(SCHEMA_PATH, 'utf8');
    db.exec(sql);
  }
}

initDb();

function getBundle() {
  const hospitalInfo = db.prepare('SELECT * FROM hospital_info WHERE id = 1').get();
  const sliderImages = db
    .prepare('SELECT * FROM slider_images ORDER BY display_order ASC, id ASC')
    .all();
  const services = db
    .prepare('SELECT * FROM services ORDER BY display_order ASC, id ASC')
    .all();
  const doctors = db
    .prepare('SELECT * FROM doctors ORDER BY display_order ASC, id ASC')
    .all();
  const mediaFiles = db.prepare('SELECT * FROM media_files ORDER BY id ASC').all();
  const inquiries = db
    .prepare('SELECT * FROM inquiries ORDER BY id DESC LIMIT 50')
    .all();
  return {
    hospitalInfo,
    sliderImages,
    services,
    doctors,
    mediaFiles,
    inquiries,
  };
}

function sendJson(res, status, payload) {
  res.writeHead(status, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  });
  res.end(JSON.stringify(payload));
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
    });
    req.on('end', () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch (e) {
        reject(e);
      }
    });
    req.on('error', reject);
  });
}

const server = http.createServer(async (req, res) => {
  if (req.method === 'OPTIONS') {
    sendJson(res, 204, {});
    return;
  }

  const url = new URL(req.url || '/', `http://localhost:${PORT}`);
  const pathname = url.pathname;

  try {
    if (req.method === 'GET' && pathname === '/api/data') {
      sendJson(res, 200, getBundle());
      return;
    }

    if (req.method === 'POST' && pathname === '/api/slider') {
      const body = await readJsonBody(req);
      const maxRow = db
        .prepare('SELECT COALESCE(MAX(display_order), 0) AS m FROM slider_images')
        .get();
      const stmt = db.prepare(
        'INSERT INTO slider_images (image_url, title, caption, cta_label, display_order, is_active) VALUES (?, ?, ?, ?, ?, 1)'
      );
      const result = stmt.run(
        String(body.image_url || '').trim(),
        String(body.title || '').trim(),
        String(body.caption || '').trim(),
        String(body.cta_label || 'Learn More').trim(),
        Number(maxRow?.m || 0) + 1
      );
      const created = db
        .prepare('SELECT * FROM slider_images WHERE id = ?')
        .get(result.lastInsertRowid);
      sendJson(res, 201, created);
      return;
    }

    if (req.method === 'DELETE' && pathname.startsWith('/api/slider/')) {
      const id = Number(pathname.split('/').pop());
      db.prepare('DELETE FROM slider_images WHERE id = ?').run(id);
      sendJson(res, 200, { deleted: true, id });
      return;
    }

    if (req.method === 'POST' && pathname === '/api/doctors') {
      const body = await readJsonBody(req);
      const maxRow = db
        .prepare('SELECT COALESCE(MAX(display_order), 0) AS m FROM doctors')
        .get();
      const stmt = db.prepare(
        'INSERT INTO doctors (name, specialty, department, qualification, opd_timings, display_order) VALUES (?, ?, ?, ?, ?, ?)'
      );
      const result = stmt.run(
        String(body.name || '').trim(),
        String(body.specialty || '').trim(),
        String(body.department || '').trim(),
        String(body.qualification || '').trim(),
        String(body.opd_timings || 'OPD / On-Call Consultation').trim(),
        Number(maxRow?.m || 0) + 1
      );
      const created = db
        .prepare('SELECT * FROM doctors WHERE id = ?')
        .get(result.lastInsertRowid);
      sendJson(res, 201, created);
      return;
    }

    if (req.method === 'DELETE' && pathname.startsWith('/api/doctors/')) {
      const id = Number(pathname.split('/').pop());
      db.prepare('DELETE FROM doctors WHERE id = ?').run(id);
      sendJson(res, 200, { deleted: true, id });
      return;
    }

    if (req.method === 'POST' && pathname === '/api/services') {
      const body = await readJsonBody(req);
      const maxRow = db
        .prepare('SELECT COALESCE(MAX(display_order), 0) AS m FROM services')
        .get();
      const stmt = db.prepare(
        'INSERT INTO services (title, category, short_description, icon_name, is_featured, display_order) VALUES (?, ?, ?, ?, ?, ?)'
      );
      const result = stmt.run(
        String(body.title || '').trim(),
        String(body.category || '').trim(),
        String(body.short_description || '').trim(),
        String(body.icon_name || 'Stethoscope').trim(),
        body.is_featured ? 1 : 0,
        Number(maxRow?.m || 0) + 1
      );
      const created = db
        .prepare('SELECT * FROM services WHERE id = ?')
        .get(result.lastInsertRowid);
      sendJson(res, 201, created);
      return;
    }

    if (req.method === 'DELETE' && pathname.startsWith('/api/services/')) {
      const id = Number(pathname.split('/').pop());
      db.prepare('DELETE FROM services WHERE id = ?').run(id);
      sendJson(res, 200, { deleted: true, id });
      return;
    }

    if (req.method === 'PUT' && pathname === '/api/hospital_info') {
      const body = await readJsonBody(req);
      const current = db.prepare('SELECT * FROM hospital_info WHERE id = 1').get();
      db.prepare(
        `UPDATE hospital_info SET
          name = ?, nepali_name = ?, tagline = ?, motto = ?, about_text = ?,
          mission_text = ?, vision_text = ?, emergency_phone = ?, reception_phone = ?,
          ambulance_phone = ?, toll_free_phone = ?, fax = ?, email = ?, website = ?,
          address = ?, estd_year = ?, beds_count = ?, visiting_hours = ?,
          consultant_rounds = ?, charity_note = ?, reg_info = ?
         WHERE id = 1`
      ).run(
        body.name ?? current.name,
        body.nepali_name ?? current.nepali_name,
        body.tagline ?? current.tagline,
        body.motto ?? current.motto,
        body.about_text ?? current.about_text,
        body.mission_text ?? current.mission_text,
        body.vision_text ?? current.vision_text,
        body.emergency_phone ?? current.emergency_phone,
        body.reception_phone ?? current.reception_phone,
        body.ambulance_phone ?? current.ambulance_phone,
        body.toll_free_phone ?? current.toll_free_phone,
        body.fax ?? current.fax,
        body.email ?? current.email,
        body.website ?? current.website,
        body.address ?? current.address,
        body.estd_year ?? current.estd_year,
        body.beds_count ?? current.beds_count,
        body.visiting_hours ?? current.visiting_hours,
        body.consultant_rounds ?? current.consultant_rounds,
        body.charity_note ?? current.charity_note,
        body.reg_info ?? current.reg_info
      );
      const updated = db.prepare('SELECT * FROM hospital_info WHERE id = 1').get();
      sendJson(res, 200, updated);
      return;
    }

    if (req.method === 'POST' && pathname === '/api/media_files') {
      const body = await readJsonBody(req);
      const result = db
        .prepare(
          'INSERT INTO media_files (title, file_type, file_path, description, category) VALUES (?, ?, ?, ?, ?)'
        )
        .run(
          String(body.title || '').trim(),
          String(body.file_type || 'application/pdf').trim(),
          String(body.file_path || '').trim(),
          String(body.description || '').trim(),
          String(body.category || 'Hospital Document').trim()
        );
      const created = db
        .prepare('SELECT * FROM media_files WHERE id = ?')
        .get(result.lastInsertRowid);
      sendJson(res, 201, created);
      return;
    }

    if (req.method === 'POST' && pathname === '/api/inquiries') {
      const body = await readJsonBody(req);
      const result = db
        .prepare(
          'INSERT INTO inquiries (name, phone, email, subject, message) VALUES (?, ?, ?, ?, ?)'
        )
        .run(
          String(body.name || '').trim(),
          String(body.phone || '').trim(),
          String(body.email || '').trim(),
          String(body.subject || 'General Inquiry').trim(),
          String(body.message || '').trim()
        );
      const created = db
        .prepare('SELECT * FROM inquiries WHERE id = ?')
        .get(result.lastInsertRowid);
      sendJson(res, 201, created);
      return;
    }

    sendJson(res, 404, { error: 'Endpoint not found' });
  } catch (err) {
    sendJson(res, 400, { error: err instanceof Error ? err.message : 'Server error' });
  }
});

server.listen(PORT, () => {
  console.log(`BG Hospital local SQLite server running on http://localhost:${PORT}`);
});
