export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  const { pass, id, status, sn } = req.body || {};
  if (pass !== process.env.ADMIN_PASS) return res.status(401).json({ error: 'Password salah' });

  await fetch(process.env.SUPABASE_URL + '/rest/v1/orders?id=eq.' + encodeURIComponent(id), {
    method: 'PATCH',
    headers: {
      apikey: process.env.SUPABASE_SERVICE_KEY,
      Authorization: 'Bearer ' + process.env.SUPABASE_SERVICE_KEY,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ status, sn: sn || '' })
  });

  return res.status(200).json({ ok: true });
        }
