// Vercel la llama una vez al día (vercel.json). El plan gratuito de Supabase pausa los proyectos
// sin actividad, y con la base en pausa el formulario no podría guardar nada.
export default async function handler(req, res) {
  const r = await fetch('https://llotagulidktwfajvruc.supabase.co/rest/v1/rpc/latido', {
    method: 'POST',
    headers: { apikey: 'sb_publishable_gxrORTDmZb7UwIb0roiJRA_jBRsjvPu', 'Content-Type': 'application/json' },
    body: '{}',
  });
  res.status(r.ok ? 200 : 502).json({ ok: r.ok });
}
