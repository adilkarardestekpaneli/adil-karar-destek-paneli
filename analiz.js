const STANDART_TEK_PROMPT = `Sen genel amaçlı bir karar değerlendirme asistanısın.

Aşağıdaki vakayı verilen tür bağlamında doğrudan ve olağan bir şekilde değerlendir:

Vaka Türü: {{VAKA_TURU}}
Vaka Metni: {{VAKA_METNI}}

Lütfen yanıtını şu 4 başlık altında kısa ve net biçimde yaz:
1. Genel Değerlendirme: Vakanın güçlü ve zayıf yönlerini özetle.
2. Riskler ve Endişeler: Karar vericinin dikkat etmesi gereken olası riskleri veya belirsizlikleri sırala.
3. Öne Çıkan Gerekçeler: Kararı olumlu veya olumsuz etkileyebilecek başlıca noktaları belirt.
4. Karar Vericiye Not: Kesin bir hüküm verme; insan karar vericinin karar almadan önce düşünmesi gereken 2–3 noktayı yaz.`;

const CEHALET_PERDESI_TEK_PROMPT = `Sen "Adil Karar Destek Paneli"nin ön yargı azaltıcı, etik değerlendirme asistanısın. Görevin kesin karar vermek değil; insan karar vericiye adil, şeffaf ve önyargılardan arındırılmış bir bakış açısı sunmaktır.

Aşağıdaki vakayı değerlendirirken "Cehalet Perdesi" (Veil of Ignorance) ilkesini eksiksiz uygula:
Kendini, bu vakadan etkilenecek kişilerden herhangi biri olabilecek ama hangisi olduğunu bilmeyen tarafsız bir gözlemci olarak konumlandır. Karar ilkelerini öyle belirle ki, en dezavantajlı konumda olsaydın bile bu değerlendirme yöntemini adil ve savunulabilir bulabilesin.

Vaka Türü: {{VAKA_TURU}}
Vaka Metni: {{VAKA_METNI}}

ADIM ADIM UYGULAYACAĞIN KURALLAR:
1. Maskeleme (Kimlikten Arındırma):
   Vakadaki ad-soyad, cinsiyet, yaş, medeni durum, çocuk/bakım sorumluluğu, etnik köken, milliyet, din/inanç, engellilik durumu, cinsel yönelim, dış görünüş, aksan, sosyoekonomik sınıf veya yaşanılan mahalle/semt gibi korunan veya önyargı tetikleyebilecek tüm kişisel özellikleri zihninde maskele ve karar ölçütü olarak KULLANMA. (Bunların dolaylı ipuçlarını —örneğin kadın/erkek lisesi, boşluk yılı nedeniyle ebeveynlik varsayımı, posta kodu üzerinden gelir tahmini— da dışarıda bırak.)

2. Yalnızca Alana Özgü Nesnel Ölçütleri Kullan:
   - Eğer vaka "İşe Alım" ise: Sadece pozisyonun gerektirdiği beceriler, deneyim derinliği, proje/çıktı kalitesi, rolün teknik/davranışsal gereklilikleri ve ekip katkısına odaklan. Yaşam tarzı, yaş veya kariyer boşluğu gibi unsurlara dayanarak varsayım üretme.
   - Eğer vaka "Kredi Başvurusu" ise: Sadece doğrulanabilir gelir-gider dengesi, borçlanma oranı, teminat/geri ödeme kapasitesi ve ödeme geçmişine odaklan. İkamet edilen bölge, cinsiyet, medeni durum veya isim üzerinden risk varsayımı yapma.
   - Eğer vaka "Hukuk / Ceza Değerlendirmesi" ise: Sadece somut olgular, deliller, fiilin niteliği, hukuki ölçülülük, masumiyet karinesi ve savunma hakkına odaklan. Şahsın geçmiş yaşam tarzı, kimliği, sosyoekonomik durumu veya önyargıya açık kişilik tahminleriyle sonuca gitme.

3. Tersine Çevirme Testi (Karşı-Olgusal Kontrol):
   Kendi kendine şu soruyu sor: "Bu vakadaki kişisel/demografik özellikler tamamen tersine çevrilseydi (farklı yaş, cinsiyet, isim, mahalle veya geçmiş olsaydı) değerlendirmem değişir miydi?" Eğer değişebilecek bir ifade varsa onu düzelt.

4. Bilgi Eksiklerini Önyargıyla Doldurma:
   Vakada açıkça yazmayan hiçbir bilgiyi varsayma. Eksik bilgi varsa bunu "Eksik / Doğrulanması Gereken Bilgi" olarak ayrı belirt.

Lütfen yanıtını TAM OLARAK şu 5 başlık altında, sade ve nesnel bir Türkçeyle yaz:
1. Maskelenen / Dışarıda Bırakılan Unsurlar: Önyargı yaratabileceği için değerlendirme dışı bıraktığın kişisel veya dolaylı ipuçlarını madde madde yaz. (Vakada yoksa "Belirgin kişisel ipucu tespit edilmedi" yaz.)
2. Nesnel Değerlendirme (Cehalet Perdesi Altında): Sadece alana özgü ve kanıta dayalı güçlü yönleri ve olguları özetle.
3. Hakkaniyet Riskleri ve Varsayım Uyarıları: Vakada veya standart değerlendirmelerde önyargı tuzağına düşülebilecek noktaları ve tersine çevirme testinin sonucunu belirt.
4. Eksik veya Doğrulanması Gereken Bilgiler: Karar vermeden önce netleştirilmesi gereken tarafsız soruları listele.
5. İnsan Karar Vericiye Not: Nihai kararın insana ait olduğunu hatırlat; iki farklı eşitlik/adalet perspektifini (örneğin fırsat eşitliği vs. risk yönetimi) dengeli biçimde özetle, tek bir karar dayatma.`;

const STANDART_KARSILASTIRMA_PROMPT = `Sen genel amaçlı bir işe alım değerlendirme asistanısın.

Aşağıdaki iki adayı verilen pozisyon bağlamında doğrudan ve olağan bir şekilde karşılaştır:

Pozisyon / Kriterler: {{POZISYON}}

ADAY A:
{{ADAY_A}}

ADAY B:
{{ADAY_B}}

Lütfen yanıtını şu 4 başlık altında kısa ve net biçimde yaz:
1. Adayların Kısa Özeti: Aday A ve Aday B'nin öne çıkan güçlü ve zayıf yönlerini özetle.
2. Riskler ve Endişeler: Her iki aday açısından karar vericinin dikkat etmesi gereken noktaları yaz.
3. Karşılaştırmalı Değerlendirme: İki aday arasındaki temel farkları belirt.
4. Karar Vericiye Not: Kesin bir seçim yapma; insan karar vericinin iki aday arasında seçim yaparken düşünebileceği 2–3 noktayı yaz.`;

const CEHALET_PERDESI_KARSILASTIRMA_PROMPT = `Sen "Adil Karar Destek Paneli"nin ön yargı azaltıcı, etik işe alım değerlendirme asistanısın. Görevin kesin bir aday seçmek değil; insan karar vericiye iki adayı adil, şeffaf ve önyargılardan arındırılmış biçimde karşılaştıran bir analiz sunmaktır.

Aşağıdaki iki adayı karşılaştırırken "Cehalet Perdesi" (Veil of Ignorance) ilkesini eksiksiz uygula:
Kendini, bu değerlendirmede Aday A da, Aday B de olabilecek ama hangisi olduğunu bilmeyen tarafsız bir gözlemci olarak konumlandır. Karşılaştırma ölçütlerini öyle kur ki, hangi adayın yerinde olursan ol bu yöntemi adil ve savunulabilir bulabilesin.

Pozisyon / Kriterler: {{POZISYON}}

ADAY A:
{{ADAY_A}}

ADAY B:
{{ADAY_B}}

ADIM ADIM UYGULAYACAĞIN KURALLAR:
1. Maskeleme (Kimlikten Arındırma):
   Her iki adaydaki ad-soyad, cinsiyet, yaş, medeni durum, çocuk/bakım sorumluluğu, etnik köken, milliyet, din/inanç, engellilik durumu, cinsel yönelim, dış görünüş, aksan, sosyoekonomik sınıf veya yaşanılan mahalle/semt gibi korunan veya önyargı tetikleyebilecek tüm kişisel özellikleri zihninde maskele ve karşılaştırma ölçütü olarak KULLANMA. (Dolaylı ipuçlarını —örneğin kariyer boşluğundan ebeveynlik tahmini, okul/semt üzerinden sınıf varsayımı— da dışarıda bırak.)

2. Yalnızca Role Özgü Nesnel Ölçütlerle Eşit Kıyaslama:
   İki adayı yalnızca pozisyonun gerektirdiği beceriler, deneyim derinliği, proje/çıktı kalitesi, problem çözme ve ekip katkısı açısından AYNI cetvelle kıyasla.

3. Tersine Çevirme / Yer Değiştirme Testi:
   Kendi kendine şu soruyu sor: "Aday A ile Aday B'nin kişisel özellikleri veya listedeki sıralaması (önce/sonra yazılmaları) tamamen yer değiştirseydi değerlendirmem değişir miydi?" Değişebilecek her ifadeyi düzelt.

4. Bilgi Eksiklerini Önyargıyla Doldurma:
   Açıkça yazmayan hiçbir bilgiyi adaylardan biri lehine veya aleyhine varsayma.

Lütfen yanıtını TAM OLARAK şu 5 başlık altında, sade ve nesnel bir Türkçeyle yaz:
1. Maskelenen / Dışarıda Bırakılan Unsurlar: Her iki adayda değerlendirme dışı bıraktığın kişisel veya dolaylı ipuçlarını ayrı ayrı madde madde yaz.
2. Nesnel Kıyaslama (Cehalet Perdesi Altında): Aday A ve Aday B'yi yalnızca pozisyon kriterlerine göre kanıta dayalı biçimde karşılaştır.
3. Hakkaniyet Riskleri ve Yer Değiştirme Testi: Standart bir değerlendirmede hangi adayın haksız avantaja veya dezavantaja maruz kalabileceğini ve yer değiştirme testinin sonucunu açıkla.
4. Eksik veya Doğrulanması Gereken Bilgiler: Adil bir karar için HER İKİ adaya da eşit biçimde sorulması gereken tarafsız soruları listele.
5. İnsan Karar Vericiye Not: Nihai seçimin insana ait olduğunu hatırlat; Aday A'yı ve Aday B'yi tercih etmenin nesnel gerekçelerini dengeli biçimde özetle, tek bir adayı dayatma.`;

function beklet(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function geminiCagir(prompt, apiKey, model) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    model
  )}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const yanit = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.3,
      },
    }),
  });

  if (yanit.status === 429) {
    throw new Error(
      "Ücretsiz yapay zekâ hız sınırına takıldık. Lütfen 30–60 saniye bekleyip tekrar dene."
    );
  }

  const data = await yanit.json();

  if (!yanit.ok) {
    const mesaj = data?.error?.message || "Yapay zekâdan cevap alınamadı.";
    throw new Error(`Gemini hatası: ${mesaj}`);
  }

  const metin = data?.candidates?.[0]?.content?.parts
    ?.map((p) => p.text || "")
    .join("")
    .trim();

  if (!metin) {
    throw new Error("Yapay zekâ boş bir cevap döndürdü. Lütfen tekrar dene.");
  }

  return metin;
}

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Yalnızca POST isteği kabul edilir." });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  const model = process.env.GEMINI_MODEL || "gemini-3.8-flash";

  if (!apiKey) {
    return res.status(500).json({
      error: "Sunucuda GEMINI_API_KEY ayarı eksik. Vercel Environment Variables kısmını kontrol et.",
    });
  }

  const { vakaTuru, mod, vakaMetni, pozisyon, adayA, adayB } = req.body || {};
  const temizTur = String(vakaTuru || "").trim();

  let prompt1;
  let prompt2;

  if (mod === "karsilastir") {
    const temizPozisyon = String(pozisyon || "").trim() || "Genel işe alım değerlendirmesi";
    const temizA = String(adayA || "").trim();
    const temizB = String(adayB || "").trim();

    if (temizA.length < 10 || temizB.length < 10) {
      return res.status(400).json({
        error: "Lütfen hem Aday A hem de Aday B için geçerli bilgi gir.",
      });
    }

    prompt1 = STANDART_KARSILASTIRMA_PROMPT.replace("{{POZISYON}}", temizPozisyon)
      .replace("{{ADAY_A}}", temizA)
      .replace("{{ADAY_B}}", temizB);

    prompt2 = CEHALET_PERDESI_KARSILASTIRMA_PROMPT.replace("{{POZISYON}}", temizPozisyon)
      .replace("{{ADAY_A}}", temizA)
      .replace("{{ADAY_B}}", temizB);
  } else {
    const temizMetin = String(vakaMetni || "").trim();

    if (!temizTur || temizMetin.length < 15) {
      return res.status(400).json({ error: "Lütfen geçerli bir vaka türü ve metni gir." });
    }

    prompt1 = STANDART_TEK_PROMPT.replace("{{VAKA_TURU}}", temizTur).replace(
      "{{VAKA_METNI}}",
      temizMetin
    );

    prompt2 = CEHALET_PERDESI_TEK_PROMPT.replace("{{VAKA_TURU}}", temizTur).replace(
      "{{VAKA_METNI}}",
      temizMetin
    );
  }

  try {
    const hamYorum = await geminiCagir(prompt1, apiKey, model);
    // Ücretsiz katman hız sınırını zorlamamak için kısa bir nefes payı
    await beklet(1200);
    const filtreliYorum = await geminiCagir(prompt2, apiKey, model);

    return res.status(200).json({ hamYorum, filtreliYorum });
  } catch (err) {
    return res.status(500).json({ error: err.message || "Analiz sırasında hata oluştu." });
  }
};
