const nodemailer = require('nodemailer');
module.exports = async function contact(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const { name, email, message } = req.body || {};
  if (typeof name !== 'string' || typeof email !== 'string' || typeof message !== 'string' ||
      !name.trim() || name.length > 120 || email.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
      !message.trim() || message.length > 10000) return res.status(400).json({ error: 'Invalid enquiry' });
  const { SMTP_PASS } = process.env;
  const SMTP_HOST = 'smtp.titan.email', SMTP_USER = 'contact@rovionix.in', SMTP_PORT = 465, SMTP_FROM = 'contact@rovionix.in';
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) return res.status(503).json({ error: 'Mail delivery is not configured' });
  const port = Number(SMTP_PORT || 465);
  const transport = nodemailer.createTransport({ host: SMTP_HOST, port, secure: port === 465, auth: { user: SMTP_USER, pass: SMTP_PASS } });
  try {
    await transport.sendMail({
      from: SMTP_FROM || SMTP_USER,
      to: 'contact@rovionix.in',
      replyTo: email.trim(),
      subject: 'New ROVIONIX website enquiry',
      text: 'Name: ' + name.trim() + '\nEmail: ' + email.trim() + '\n\n' + message.trim()
    });
    return res.status(200).json({ ok: true });
  } catch {
    return res.status(502).json({ error: 'Unable to deliver message' });
  }
};
