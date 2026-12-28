const nodemailer = require('nodemailer');

const MAX_BODY_BYTES = 32 * 1024;

function sendJson(res, statusCode, payload) {
  if (typeof res.status === 'function' && typeof res.json === 'function') {
    res.status(statusCode).json(payload);
    return;
  }
  res.writeHead(statusCode, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(payload));
}

function readJsonBody(req) {
  if (req.body && typeof req.body === 'object') {
    return Promise.resolve(req.body);
  }
  if (typeof req.body === 'string') {
    return Promise.resolve(JSON.parse(req.body));
  }

  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > MAX_BODY_BYTES) {
        reject(new Error('Request body too large'));
        req.destroy();
      }
    });
    req.on('end', () => {
      if (!raw) {
        resolve({});
        return;
      }
      try {
        resolve(JSON.parse(raw));
      } catch (error) {
        reject(new Error('Invalid JSON payload'));
      }
    });
    req.on('error', reject);
  });
}

function stripHeaderBreaks(value) {
  return String(value || '').replace(/[\r\n]+/g, ' ').trim();
}

function escapeHtml(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function cleanEnv(value) {
  const trimmed = String(value || '').trim();
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1).trim();
  }
  return trimmed;
}

function createMailConfig() {
  const user = cleanEnv(process.env.SMTP_USER);
  const pass = cleanEnv(process.env.SMTP_PASS).replace(/\s+/g, '');
  if (!user || !pass) return null;

  const host = cleanEnv(process.env.SMTP_HOST) || 'smtp.gmail.com';
  const port = Number(cleanEnv(process.env.SMTP_PORT) || 465);
  const secureEnv = cleanEnv(process.env.SMTP_SECURE);
  const secure = secureEnv ? secureEnv.toLowerCase() === 'true' : port === 465;
  const recipient = cleanEnv(process.env.CONTACT_TO) || user;

  return {
    smtpUser: user,
    recipient,
    transporter: nodemailer.createTransport({
      host,
      port,
      secure,
      auth: { user, pass }
    })
  };
}

module.exports = async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  if (req.method !== 'POST') {
    sendJson(res, 405, { error: 'Method not allowed.' });
    return;
  }

  let body;
  try {
    body = await readJsonBody(req);
  } catch (error) {
    sendJson(res, 400, { error: error.message || 'Invalid request body.' });
    return;
  }

  const name = stripHeaderBreaks(body.name).slice(0, 200);
  const email = stripHeaderBreaks(body.email).slice(0, 320);
  const message = String(body.message || '').trim().slice(0, 10000);
  const projectTypes = Array.isArray(body.projectTypes)
    ? body.projectTypes.map((item) => stripHeaderBreaks(item)).filter(Boolean).slice(0, 10)
    : [];

  if (!name || !/^\S+@\S+\.\S+$/.test(email) || !message) {
    sendJson(res, 400, { error: 'Please provide a valid name, email address, and message.' });
    return;
  }

  const mailConfig = createMailConfig();
  if (!mailConfig) {
    sendJson(res, 503, { error: 'SMTP is not configured on this server.' });
    return;
  }

  const { transporter, smtpUser, recipient } = mailConfig;
  const topicText = projectTypes.length > 0 ? projectTypes.join(', ') : 'Not specified';

  try {
    await transporter.sendMail({
      from: `"Portfolio Contact" <${smtpUser}>`,
      to: recipient,
      replyTo: `${name} <${email}>`,
      subject: `Portfolio message from ${name}`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        `Project type: ${topicText}`,
        '',
        message
      ].join('\n'),
      html: [
        `<p><strong>Name:</strong> ${escapeHtml(name)}</p>`,
        `<p><strong>Email:</strong> <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></p>`,
        `<p><strong>Project type:</strong> ${escapeHtml(topicText)}</p>`,
        '<hr>',
        `<p style="white-space:pre-wrap">${escapeHtml(message)}</p>`
      ].join('\n')
    });

    sendJson(res, 200, { ok: true });
  } catch (error) {
    console.error('SMTP delivery error:', error);
    sendJson(res, 500, { error: 'Failed to send message via SMTP.' });
  }
};
