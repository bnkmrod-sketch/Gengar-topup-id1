export default async function handler(req, res) {
  if ((req.query.pass || '') !== process.env.ADMIN_PASS) {
    return res.status(401).json({ error: 'Password salah' });
  }

  const r = await fetch(process.env.SUPABASE_URL + '/rest/v1/orders?select=*&order=created_at.desc', {
    headers: {
      apikey: process.env.SUPABASE_SERVICE_KEY,
      Authorization: 'Bearer ' + process.env.SUPABASE_SERVICE_KEY
    }
  });

  if (!r.ok) return res.status(500).json({ error: 'Gagal ambil data' });
  return res.status(200).json(await r.json());
      }
