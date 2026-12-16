export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { game, nom, price, uid, zid, pay } = req.body || {};
  if (!uid || !/^\d{5,12}$/.test(uid)) {
    return res.status(400).json({ error: 'User ID harus angka 5-12 digit' });
  }

  const order = {
    id: 'INV-' + Date.now(),
    game,
    nom,
    price: Number(price),
    uid,
    zid: zid || '',
    pay: pay || 'QRIS',
    status: 'MENUNGGU PEMBAYARAN',
    sn: ''
  };

  const r = await fetch(process.env.SUPABASE_URL + '/rest/v1/orders', {
    method: 'POST',
    headers: {
      apikey: process.env.SUPABASE_SERVICE_KEY,
      Authorization: 'Bearer ' + process.env.SUPABASE_SERVICE_KEY,
      'Content-Type': 'application/json',
      Prefer: 'return=representation'
    },
    body: JSON.stringify(order)
  });

  if (!r.ok) return res.status(500).json({ error: 'Gagal simpan order' });
  return res.status(200).json({ order });
      }
