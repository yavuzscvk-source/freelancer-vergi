// AdSense onay verene kadar sayfalarda reklam alanı (ve "Reklam" etiketi) gösterilmez.
// layout.js'teki AdSense betiği bundan bağımsız olarak yüklenmeye devam eder.
export const REKLAM_GOSTER = false;

// AdSense yayıncı kimliği. Boş olursa sitede reklam kodu çalışmaz.
export const ADSENSE_ID = "ca-pub-8113772955322268";

// Google Ads etiketi. Kampanya kapatıldı, boş kaldığı sürece bu kod çalışmaz.
export const GOOGLE_ADS_ID = "";

// Affiliate ortaklıkları onaylandıkça buraya eklenir.
// Örnek: { ad: "Firma", url: "https://...", not: "Ön muhasebe ve e-belge" }
export const ORTAKLAR = [];
