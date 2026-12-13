// Dipanggil Vercel Cron tiap hari agar project Supabase tidak di-pause.
module.exports = async (req, res) => {
  const { SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY: KEY } = process.env;
  try {
    const r = await fetch(`${SUPABASE_URL}/rest/v1/visits?select=id&limit=1`, {
      headers: { apikey: KEY, Authorization: `Bearer ${KEY}` }
    });
    return res.status(r.ok ? 200 : 502).json({ ok: r.ok });
  } catch {
    return res.status(502).json({ ok: false });
  }
};