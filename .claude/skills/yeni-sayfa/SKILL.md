---
name: yeni-sayfa
description: freelancer-vergi sitesine yeni hesaplayici/rehber sayfasi eklerken ya da mevcut bir sayfayi derinlestirirken kullan. Sitemap, Kaynaklar haritalari, GUNCELLEME tarihi, SSS ve rakam kurallarini sirayla uygular.
---

# Yeni sayfa / sayfa derinlestirme kontrol listesi

AdSense "dusuk degerli icerik" reddinden sonraki plan gecerli: once mevcut ince sayfayi derinlestir, ayni konuda yeni kisa yazi acma.

1. **Icerik**: govde ~800–1.200 kelime, en az bir rakamli ornek, adim adim bolum ve `app/SSS.js` ile 5–6 soru.
2. **Rakamlar**: sadece CLAUDE.md'deki dogrulanmis 2026 bilgileri. Hesaplanan tutarlari elle yazma, `lib/vergi.js` (`VERGI`) uzerinden koddan hesapla. Emin olunmayan tutar/sure yazma.
3. **Tirnak**: JSX metinlerinde duz cift tirnak yerine “ ” kullan.
4. **Kayitlar** (yeni sayfa):
   - `app/sitemap.js` → `YOLLAR`
   - `app/Kaynaklar.js` → `ARACLAR` (arac) ya da `REHBERLER` (rehber); gerekiyorsa `KAYNAKLAR` listesi
   - sayfada `<Kaynaklar sayfa="anahtar" />`
5. **Tarih**: Ekim 2026'dan sonra degisen sayfa icin `GUNCELLEME` haritasina `anahtar: "YYYY-MM-DD"` ekle/guncelle.
6. **Kontrol**: `npm run build` hatasiz bitmeli. `.claude/hooks/sayfa_kontrol.py` sitemap/Kaynaklar eksigini zaten uyarir.
7. **CLAUDE.md**: "Durum" bolumune tarihli kisa not ekle.
8. Menu/yapiyi sik degistirme.
