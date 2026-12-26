const nodemailer = require('nodemailer');

const getMailConfig = () => {
  const host = (process.env.SMTP_HOST || 'smtp.gmail.com').trim();
  const port = Number(process.env.SMTP_PORT || 587);
  const user = (process.env.SMTP_USER || '').trim();
  const pass = (process.env.SMTP_PASS || '').replace(/\s+/g, '');
  const secure = process.env.SMTP_SECURE === 'true' || port === 465;
  const from = (process.env.SMTP_FROM || (user ? `AutoRent <${user}>` : '')).trim();
  return { host, port, secure, user, pass, from };
};

const isMailConfigured = () => {
  const cfg = getMailConfig();
  return Boolean(cfg.user && cfg.pass && cfg.from);
};

const sendOtpEmail = async ({ to, name, otp, purpose }) => {
  const cfg = getMailConfig();
  const label = purpose || 'Email Verification';

  if (!isMailConfigured()) {
    console.log(`[AutoRent OTP - Local Mode] ${label} code for ${to}: ${otp}`);
    return { sent: false, fallback: true };
  }

  const transporter = nodemailer.createTransport({
    host: cfg.host,
    port: cfg.port,
    secure: cfg.secure,
    auth: {
      user: cfg.user,
      pass: cfg.pass,
    },
  });

  const safeName = name ? String(name).trim() : 'there';
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 520px; margin: 0 auto; padding: 24px; border: 1px solid #e4e7ef; border-radius: 12px;">
      <h2 style="color: #1b1f2a; margin-top: 0;">Auto<span style="color: #f5b316;">Rent</span> — ${label}</h2>
      <p style="color: #4b5563; font-size: 14px;">Hi ${safeName},</p>
      <p style="color: #4b5563; font-size: 14px;">Use the 6-digit verification code below to complete your ${label.toLowerCase()}. This code expires in <strong>15 minutes</strong>.</p>
      <div style="margin: 24px 0; padding: 16px; background: #f4f7ff; border-radius: 10px; text-align: center;">
        <span style="font-size: 32px; font-weight: 800; letter-spacing: 6px; color: #1d4ed8;">${otp}</span>
      </div>
      <p style="color: #6b7280; font-size: 12px; margin-bottom: 0;">If you did not request this code, you can safely ignore this email.</p>
    </div>
  `;

  await transporter.sendMail({
    from: cfg.from,
    to,
    subject: `AutoRent ${label} Code: ${otp}`,
    text: `Hi ${safeName},\n\nYour AutoRent ${label.toLowerCase()} code is: ${otp}\nThis code expires in 15 minutes.`,
    html,
  });

  return { sent: true, fallback: false };
};

module.exports = {
  isMailConfigured,
  sendOtpEmail,
};
