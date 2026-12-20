module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Yalnızca POST isteği kabul edilir." });
  }

  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseServiceKey = process.env.SUPABASE_SERVICE_KEY;

  if (!supabaseUrl || !supabaseServiceKey) {
    return res.status(500).json({
      error:
        "Sunucuda SUPABASE_URL veya SUPABASE_SERVICE_KEY ayarı eksik. Vercel Environment Variables kısmını kontrol et.",
    });
  }

  const {
    vaka_turu,
    vaka_metni,
    ham_yorum,
    filtreli_yorum,
    insan_karari,
    insan_notu,
  } = req.body || {};

  if (!vaka_turu || !vaka_metni || !ham_yorum || !filtreli_yorum || !insan_karari) {
    return res.status(400).json({
      error: "Kaydedilecek alanlardan bazıları eksik. Önce analiz yapıp karar seçtiğinden emin ol.",
    });
  }

  try {
    const temizUrl = supabaseUrl.replace(/\/+$/, "");
    const yanit = await fetch(`${temizUrl}/rest/v1/kararlar`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: supabaseServiceKey,
        Authorization: `Bearer ${supabaseServiceKey}`,
        Prefer: "return=minimal",
      },
      body: JSON.stringify({
        vaka_turu: String(vaka_turu),
        vaka_metni: String(vaka_metni),
        ham_yorum: String(ham_yorum),
        filtreli_yorum: String(filtreli_yorum),
        insan_karari: String(insan_karari),
        insan_notu: insan_notu ? String(insan_notu) : null,
      }),
    });

    if (!yanit.ok) {
      const hataMetni = await yanit.text();
      return res.status(500).json({
        error: `Supabase kayıt hatası (${yanit.status}): ${hataMetni}`,
      });
    }

    return res.status(200).json({ ok: true });
  } catch (err) {
    return res.status(500).json({ error: err.message || "Kayıt sırasında hata oluştu." });
  }
};
