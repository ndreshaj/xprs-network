// Sends an enquiry to the XPRS Network inbox through Resend.
// Needs two settings in Vercel: RESEND_API_KEY and ENQUIRY_FROM (an address on a domain verified in Resend).
const TO = 'xprsnetwork@gmail.com';
const JOBS = ['Website Design', 'App Development', 'Internal and Customer Facing Tools', 'Not Sure Yet'];
const line = (v, max) => String(v || '').replace(/[\r\n\t]+/g, ' ').trim().slice(0, max);

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });
  const b = req.body && typeof req.body === 'object' ? req.body : {};
  if (b.website) return res.status(200).json({ ok: true }); // hidden box, only filled by bots
  const job = JOBS.includes(b.job) ? b.job : '';
  const name = line(b.name, 100);
  const phone = line(b.phone, 40);
  const email = /^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(line(b.email, 200)) ? line(b.email, 200) : ''; // optional
  const message = String(b.message || '').trim().slice(0, 3000);
  if (!job || !name || phone.replace(/\D/g, '').length < 7) return res.status(400).json({ error: 'Missing details' });
  const { RESEND_API_KEY, ENQUIRY_FROM } = process.env;
  if (!RESEND_API_KEY || !ENQUIRY_FROM) return res.status(500).json({ error: 'Email is not set up' });
  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: ENQUIRY_FROM,
        to: [TO],
        ...(email && { reply_to: email }),
        subject: `New Request: ${job}, ${name}`,
        text: `Service: ${job}\nName: ${name}\nPhone: ${phone}\n${email ? `Email: ${email}\n` : ''}\nProject Details:\n${message || '(none)'}`,
      }),
    });
    if (!r.ok) { console.error('Resend refused the email', r.status); return res.status(502).json({ error: 'Not sent' }); }
    return res.status(200).json({ ok: true });
  } catch (e) { console.error('Could not reach Resend'); return res.status(502).json({ error: 'Not sent' }); }
};
