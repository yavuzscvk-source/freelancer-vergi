# Freelancer vergi hesaplayıcıları (freelancer-vergi)

Türkiye'deki freelancer'lar için Next.js (app router) vergi hesaplayıcı ve rehber sitesi.

## Yapı
- `app/<sayfa>/page.js` + gerekirse `Hesaplayici.js`: gelir vergisi, net gelir, serbest meslek makbuzu, genç girişimci istisnası, hizmet ihracatı indirimi, döviz fatura TL karşılığı, şahıs şirketi maliyeti, KDV rehberi, platform sayfaları (Fiverr, Upwork, YouTube, Instagram).
- `app/sitemap.js` (YOLLAR dizisi): yeni sayfa eklenince buraya da eklenmeli.
- `lib/reklam.js`: `ADSENSE_ID` (aktif), `GOOGLE_ADS_ID` (boş, kampanya kapalı), `ORTAKLAR` (affiliate, şimdilik boş). `public/ads.txt` AdSense için.

## Durum (son güncelleme: 10 Aralık 2026)
- **AdSense "düşük değerli içerik" reddi (Ekim 2026).** Plan: mevcut ince sayfaları derinleştir (sayfa başına ~800–1.200 kelime, rakamlı örnek + `SSS` bileşeni), aynı konuda yeni kısa yazı açma; haftada ~2 sayfa; 4–6 hafta sonra, Search Console'da düzenli organik trafik görülünce yeniden başvuru. Menü/yapıyı sık değiştirme.
  - 22 Ekim (1. tur): Upwork, Fiverr, YouTube, Instagram sayfaları platforma özel içerik + örnek + SSS ile ~400 → ~800–960 kelime; aralarındaki benzerlik %38/%30 → %19/%15. `app/SSS.js` eklendi. `.row` tutarları artık bölünmüyor (nowrap).
  - 22 Ekim (2. tur): yeni `rehber/yillik-beyanname-adim-adim` (~850 kelime içerik, rakamlı örnek: stopaj > vergi → iade); `freelancer-vergi-oder-mi` (3 kişi örneği, mükellefiyet açma adımları, maliyet, SSS) ve `fatura-mi-makbuz-mu` (aynı işin 3 belgeyle karşılaştırması, meslek örnekleri, SSS) derinleştirildi.
  - 10 Aralık (4. tur, `/yeni-sayfa` ile): `bag-kur-primi-2026` (~980 kelime: yıllık maliyet/gecikme tablosu, primin vergi etkisi örneği 600.000 TL kazançta, adım adım, 6 SSS) ve `yurt-disindan-gelen-para` (~960 kelime: kapsamda/kapsam dışı aynı tahsilat örneği 1,2 milyon TL, adım adım, 6 SSS) derinleştirildi; rakamlar koddan; `GUNCELLEME` 2026-12-10.
  - Sıradaki turlar: `stopaj-iadesi`, `hizmet-ihracati-kdv-istisnasi` ve Eylül'den kalan senaryo yazıları (`fiverr-2000`, `upwork-50-bin`, `youtube-1-milyon`) derinleştirilecek; ardından araç sayfalarına (gelir vergisi, net gelir, makbuz, KDV) örnek + SSS.
  - 22 Ekim (3. tur, kullanıcının düzeltme listesi): `yurt-ici-musteri` hesap hatası düzeltildi (vergi 159.092, iade 40.908; rakamlar artık koddan hesaplanıyor); "4. dönem 2022'de kaldırılmıştı" ifadeleri kaldırıldı; `Kaynaklar.js` içinde `GUNCELLEME` haritası: Ekim'de değişen rehber yazıları "Son güncelleme: Ekim 2026" ve şema `dateModified` (diğerleri `VERGI.sonGuncelleme`); `lib/reklam.js` `REKLAM_GOSTER = false` (AdSense onayına kadar reklam alanı/etiketi yok, layout'taki AdSense betiği duruyor); Kaynaklar'daki tekrar eden uyarı kaldırıldı (footer'daki kaldı). `hangi-giderler`, `gecici-vergi`, `yurt-ici-musteri`, `yazilimci-sahis-sirketi`, `e-smm` gövdesi ≥1.000 kelime, rakamlı örnek + adım adım + 5–6 SSS.
  - Kural (kullanıcı): rakam olarak sadece doğrulanmış 2026 bilgileri (tarife, %20 stopaj/KDV, KDV 28'i, geçici vergi 4 dönem/17'si, Bağ-Kur %35,75/%30,75/33.030/10.156,73/11.808,23, genç girişimci 400.000 TL 3 yıl, arızi 350.000, hizmet ihracatı %100, 11/1-a kod 302, eğitim-sağlık %10). Emin olunmayan tutar/süre yazma.
  - Yeni sayfa/değişiklikte Ekim'den sonraki tarihler için `GUNCELLEME` haritasını güncelle.
  - Not: JSX içindeki metinlerde düz çift tırnak yerine “ ” kullan (Python heredoc ile yazarken \" kaçışı kayboluyor).
- 13 Ekim: 4 yeni rehber: Bağ-Kur primi 2026, vergi takvimi 2027, stopaj iadesi, hizmet ihracatı KDV istisnası. Takvim sayfasındaki tarihler (bayram/hafta sonu kaymaları) yıl değişince elle güncellenmeli.
- 13 Ekim (2): `kira-geliri-vergisi-hesaplama` (VERGI.kira: 58.000 TL istisna, %15 götürü gider). Mali müşavir başvuru sayfası eklenip aynı gün kaldırıldı (anlaşmalı müşavir yok).
- 13 Ekim: ana sayfaya WebSite/Organization şeması ve hisse-beyan linki; sitemap tarihi `VERGI.sonGuncellemeTarihi`'ne bağlandı. Araç/rehber şemaları (WebApplication/Article + Breadcrumb) `Kaynaklar.js` içinde üretiliyor; yeni sayfa `ARACLAR`/`REHBERLER`/`KAYNAKLAR` haritalarına eklenmeli.
- 11 Ekim: AdSense eklendi.
- 3–7 Ekim: KDV rehberi eklendi, sitemap düzenlendi, `sahis-sirketi-maliyet` → `sahis-sirketi-maliyeti` olarak taşındı.
- 10 Aralık: `.claude/` eklendi (burakozerweb "5 eklenti" rehberinden uygun olanlar): `claude-code-setup` eklentisi açık ("bu proje için Claude Code otomasyonları öner"); `.claude/hooks/sayfa_kontrol.py` `app/<yol>/page.js` yazılınca sitemap `YOLLAR` ve `Kaynaklar.js` kaydı eksikse uyarır; `/yeni-sayfa` skill'i sayfa ekleme/derinleştirme kontrol listesi. OmniRoute/Headroom (üçüncü taraf proxy), Claude-Mem (bulut oturumunda hafıza kalıcı değil; bu dosya o işi görüyor) ve Task Observer (küçük kurulum için ağır) eklenmedi.
- 24 Aralık: 4 ajan becerisi eklendi (kullanıcının gönderdiği “4 yapay zeka ajanı” videosundan uyarlandı): `/icerik-ajani` (tek kaynaktan haftalık paylaşım, çıktı `icerik/`; ilk paket `stopaj-iadesi`), `/gelen-kutusu` (Gmail bağlantısı gerekir), `/musteri-bulucu` (Portfolyo demolarıyla), `/destek-ajani`. Hepsi yalnızca taslak üretir, göndermez. Depo herkese açık: mail içeriği, aday listesi ve kişisel bilgi buraya yazılmaz.

## Kullanıcı ve çalışma şekli
- Kullanıcıyla Türkçe konuş. Saat dilimi: Europe/Istanbul (UTC+3).
- Çoğunlukla telefondan (iOS) çalışıyor. Komutları kısa, tek satırlık parçalar halinde ve sırayla ver; uzun tırnaklı çok satırlı komutlar yarıda kalabiliyor.
- Değişiklikler doğrudan `main` dalına commit'leniyor.
- Kullanıcının diğer depoları: `-ibkr-trading-bot-` (katalizör/haber botu, aktif), `hisse-beyan-` (yurt dışı hisse vergisi sitesi), `freelancer-vergi` (freelancer vergi hesaplayıcıları), `Borsa` (eski bot), `Portfolyo` (demo siteler).
