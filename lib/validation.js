export function validateEnquiry(body = {}) {
  const clean = (value, max = 2000) => String(value ?? '').trim().slice(0, max);
  const name = clean(body.name, 120);
  const email = clean(body.email, 200);
  if (!name) return { ok: false, error: 'Name is required.' };
  if (!email) return { ok: false, error: 'Email is required.' };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { ok: false, error: 'Please enter a valid email address.' };
  return { ok: true, data: { name, email, date: clean(body.date,40), event: clean(body.event,80), location: clean(body.location,160), message: clean(body.message,2000) } };
}
