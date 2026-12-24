---
name: icerik-ajani
description: Tek bir kaynaktan (site rehberi, video baglantisi ya da dokum) bir haftalik paylasim paketi cikarir - TikTok/Reels senaryosu, karusel, X dizisi, LinkedIn, kisa bulten. "Icerik cikar", "TikTok icin ne paylasayim", "bu yazidan paylasim yap", "haftalik icerik" denince kullan.
---

# Icerik ajani: bir kaynak -> bir haftalik paylasim

1. **Kaynak**: verilen sayfa/video/dokum. Verilmediyse `app/rehber/` icinden, `icerik/` klasorunde henuz islenmemis bir rehber sec ve hangisini sectigini soyle. Kaynagi bastan sona oku; videoda konusma dokumunu cikar.
2. **Cekirdek**: 3-5 ana fikir, en carpici rakamli ornek, izleyicinin sordugu soru.
3. **Paket** (`icerik/YYYY-AA-GG-<konu>.md`):
   - 3 kisa video senaryosu (20-35 sn): ilk cumle kanca, ekrandaki yazi, konusma metni
   - 1 karusel (6-8 kare, kare basina en cok 20 kelime)
   - 1 X dizisi (4-6 gonderi, her biri en cok 280 karakter), 1 LinkedIn gonderisi, 1 kisa bulten bolumu
   - 7 gunluk paylasim sirasi
4. **Rakam kurali**: yalnizca CLAUDE.md'deki dogrulanmis bilgiler ve `lib/vergi.js`; tutari elle uydurma, koddan hesapla. "Kesin iade alirsin" gibi vaat yok. Ornegin varsayimini ayni gonderide yaz.
5. **Baglanti**: her parca sitedeki ilgili sayfaya ya da araca yonlendirir.
6. Hicbir yerde kendin yayinlama; paylasimi kullanici yapar.

## Ogrenilenler
Kullanici paket hakkinda geri bildirim verince kalici olanlari buraya tarihli tek satir ekle; sonraki calismada once burayi oku.
