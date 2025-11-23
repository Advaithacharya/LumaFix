let client = null;

function getClient() {
  if (process.env.ENABLE_TWILIO === 'true' && !client) {
    const twilio = require('twilio');
    client = twilio(process.env.TWILIO_SID, process.env.TWILIO_AUTH);
  }
  return client;
}

async function sendSms(to, body) {
  if (process.env.ENABLE_TWILIO !== 'true') return { skipped: true };
  const c = getClient();
  return c.messages.create({ to, from: process.env.TWILIO_FROM, body });
}

async function makeCall(to, url) {
  if (process.env.ENABLE_TWILIO !== 'true') return { skipped: true };
  const c = getClient();
  return c.calls.create({
    to,
    from: process.env.TWILIO_FROM,
    url
  });
}

module.exports = { sendSms, makeCall };
