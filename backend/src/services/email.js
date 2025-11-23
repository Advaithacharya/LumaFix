const nodemailer = require('nodemailer');

function getTransport() {
  if (process.env.EMAIL_DRIVER === 'smtp') {
    return nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: false,
      auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined,
    });
  }
  // default: log to console
  return {
    sendMail: async (opts) => {
      console.log('EMAIL (dev):', opts);
      return { messageId: 'dev' };
    },
  };
}

async function sendCredentialEmail(email, password) {
  const transport = getTransport();
  await transport.sendMail({
    to: email,
    from: process.env.FROM_EMAIL || 'no-reply@lumafix.local',
    subject: 'Your LumaFix account credentials',
    text: `Welcome to LumaFix. Your temporary password is: ${password}`,
    html: `<p>Welcome to LumaFix.</p><p>Your temporary password is: <b>${password}</b></p>`
  });
}

async function sendPasswordResetEmail(email, resetLink) {
  const transport = getTransport();
  await transport.sendMail({
    to: email,
    from: process.env.FROM_EMAIL || 'no-reply@lumafix.local',
    subject: 'LumaFix Password Reset',
    text: `You requested a password reset. Click the link to reset your password: ${resetLink}`,
    html: `<p>You requested a password reset.</p><p><a href="${resetLink}">Reset your password</a></p>`
  });
}

module.exports = { sendCredentialEmail, sendPasswordResetEmail };