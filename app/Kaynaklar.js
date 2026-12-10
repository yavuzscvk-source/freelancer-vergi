import Link from "next/link";
import { VERGI } from "../lib/vergi";
import { SITE_URL } from "../lib/site";
import { ReklamAlani, Ortaklar } from "./Reklam";

const ARACLAR = {
  makbuz: { href: "/serbest-meslek-makbuzu", ad: "Serbest meslek makbuzu hesaplama" },
  gelir: { href: "/gelir-vergisi-hesaplama", ad: "Gelir vergisi hesaplama 2026" },
  genc: { href: "/genc-girisimci-istisnasi", ad: "Genç girişimci istisnası 2026" },
  sirket: { href: "/sahis-mi-limited-mi", ad: "Şahıs şirketi mi limited mi?" },
  kdv: { href: "/kdv-hesaplama", ad: "KDV hesaplama" },
  ihracat: { href: "/hizmet-ihracati-vergi-indirimi", ad: "Yurt dışına hizmet: %100 vergi indirimi" },
  maliyet: { href: "/sahis-sirketi-maliyeti", ad: "Şahıs şirketi aylık maliyeti" },
  net: { href: "/net-gelir-hesaplama", ad: "Freelancer net gelir hesaplama" },
  saatlik: { href: "/saatlik-ucret-hesaplama", ad: "Freelancer saatlik ücret hesaplama" },
  upwork: { href: "/upwork-vergi-hesaplama", ad: "Upwork vergi hesaplama" },
  fiverr: { href: "/fiverr-vergi-hesaplama", ad: "Fiverr vergi hesaplama" },
  youtube: { href: "/youtube-vergi-hesaplama", ad: "YouTube gelir vergisi hesaplama" },
  instagram: { href: "/instagram-vergi-hesaplama", ad: "Instagram, TikTok ve Kick vergisi" },
  tevkifat: { href: "/kdv-tevkifati-hesaplama", ad: "KDV tevkifatı hesaplama" },
  doviz: { href: "/doviz-fatura-tl-karsiligi", ad: "Döviz faturası TL karşılığı" },
  kira: { href: "/kira-geliri-vergisi-hesaplama", ad: "Kira geliri vergisi hesaplama 2026" },

};

const REHBERLER = {
  rehberTemel: { href: "/rehber/freelancer-vergi-oder-mi", ad: "Freelancer vergi öder mi, şirket kurmak zorunda mı?" },
  rehberBelge: { href: "/rehber/fatura-mi-makbuz-mu", ad: "Freelancer fatura mı makbuz mu keser?" },
  rehberYurtdisi: { href: "/rehber/yurt-disindan-gelen-para", ad: "Yurt dışından para gelirse vergi ödenir mi?" },
  rehberGecici: { href: "/rehber/gecici-vergi-nedir", ad: "Geçici vergi nedir, ne zaman ödenir?" },
  rehberSirket: { href: "/rehber/yazilimci-sahis-sirketi", ad: "Yazılımcı şahıs şirketi açmalı mı?" },
  rehberSenaryo: { href: "/rehber/upwork-50-bin-dolar-vergi", ad: "Upwork'ten 50.000 dolar kazanırsam ne kadar vergi öderim?" },
  rehberFiverr: { href: "/rehber/fiverr-2000-dolar-vergi", ad: "Fiverr'dan ayda 2.000 dolar kazanırsam ne kadar vergi öderim?" },
  rehberYoutube: { href: "/rehber/youtube-1-milyon-tl-vergi", ad: "YouTube'dan yılda 1,2 milyon TL kazanırsam?" },
  rehberYurtIci: { href: "/rehber/yurt-ici-musteri-100-bin-tl", ad: "Yurt içi müşteriye 100.000 TL'lik iş yaptım, elime ne geçer?" },
  rehberGider: { href: "/rehber/hangi-giderler-yazilabilir", ad: "Freelancer hangi harcamaları gider yazabilir?" },
  rehberKdv: { href: "/rehber/hesaplanan-kdv-indirilecek-kdv", ad: "Hesaplanan KDV, indirilecek KDV ve ödenecek KDV nedir?" },
  rehberEsmm: { href: "/rehber/e-smm-nasil-kesilir", ad: "e-Serbest meslek makbuzu nasıl kesilir?" },
  rehberBagkur: { href: "/rehber/bag-kur-primi-2026", ad: "Bağ-Kur primi 2026: freelancer ne kadar öder?" },
  rehberTakvim: { href: "/rehber/vergi-takvimi-2027", ad: "Freelancer vergi takvimi 2027" },
  rehberStopaj: { href: "/rehber/stopaj-iadesi", ad: "Stopaj iadesi nasıl alınır?" },
  rehberKdvIstisna: { href: "/rehber/hizmet-ihracati-kdv-istisnasi", ad: "Yurt dışına hizmette KDV istisnası" },
  rehberBeyanname: { href: "/rehber/yillik-beyanname-adim-adim", ad: "Yıllık gelir vergisi beyannamesi adım adım" },

};

const GVK = { ad: "193 sayılı Gelir Vergisi Kanunu (GİB)", url: "https://www.gib.gov.tr/mevzuat/kanun/433" };
const TARIFE = { ad: "2026 gelir vergisi tarifesi (GİB)", url: "https://cdn.gib.gov.tr/api/gibportal-file/file/getFileResources?objectKey=arsiv%2Fyardim-kaynaklar%2Fyararli-bilgiler%2Fgelir-vergisi-tarifeleri%2Fgelir-vergisi-tarifesi-2026.pdf" };
const GIB = { ad: "Gelir İdaresi Başkanlığı", url: "https://www.gib.gov.tr" };
const KARAR = { ad: "11257 sayılı Cumhurbaşkanı Kararı (30/4/2026 tarihli Resmî Gazete)", url: "https://www.resmigazete.gov.tr/eskiler/2026/04/20260430-1.pdf" };
const MEVZUAT = { ad: "Gelir Vergisi Kanunu güncel metni (mevzuat.gov.tr)", url: "https://www.mevzuat.gov.tr/mevzuat?MevzuatNo=193&MevzuatTur=1&MevzuatTertip=4" };
const SGK = { ad: "Sosyal Güvenlik Kurumu", url: "https://www.sgk.gov.tr" };
const KDVTEB = { ad: "KDV Genel Uygulama Tebliğleri (GİB)", url: "https://gib.gov.tr/katma-deger-vergisi-genel-uygulama-tebligleri" };


const KAYNAKLAR = {
  makbuz: [GVK, GIB],
  gelir: [GVK, TARIFE],
  genc: [GVK, MEVZUAT],
  sirket: [GVK, TARIFE],
  kdv: [GIB],
  ihracat: [KARAR, GVK, MEVZUAT],
  maliyet: [SGK, GVK],
  net: [GVK, SGK, TARIFE],
  saatlik: [GVK, SGK],
  upwork: [KARAR, GVK, SGK],
  fiverr: [KARAR, GVK, SGK],
  youtube: [GVK, MEVZUAT, TARIFE],
  instagram: [GVK, MEVZUAT],
  tevkifat: [KDVTEB, GIB],
  rehberTemel: [GVK, MEVZUAT, TARIFE],
  rehberBelge: [GVK, GIB],
  rehberYurtdisi: [KARAR, GVK, MEVZUAT],
  rehberGecici: [GVK, MEVZUAT, GIB],
  rehberSirket: [GVK, SGK, KARAR],
  rehberSenaryo: [KARAR, GVK, SGK],
  rehberFiverr: [KARAR, GVK, SGK],
  rehberYoutube: [GVK, MEVZUAT, TARIFE],
  rehberYurtIci: [GVK, TARIFE, SGK],
  rehberGider: [GVK, MEVZUAT, GIB],
  rehberKdv: [KDVTEB, GIB],
  rehberEsmm: [GVK, GIB],
  rehberBagkur: [SGK, MEVZUAT],
  rehberTakvim: [GIB, GVK],
  rehberStopaj: [GVK, GIB],
  rehberKdvIstisna: [KDVTEB, GIB],
  rehberBeyanname: [GVK, TARIFE, GIB],
  doviz: [KDVTEB, GIB],
  kira: [GVK, MEVZUAT, TARIFE],

};

// Eylül'den sonra eklenen veya değiştirilen rehber yazılarının güncelleme tarihi.
// Listede olmayan sayfalar VERGI.sonGuncelleme tarihini gösterir.
const GUNCELLEME = {
  rehberEsmm: "2026-10-22",
  rehberKdv: "2026-10-03",
  rehberBagkur: "2026-12-10",
  rehberYurtdisi: "2026-12-10",
  rehberKdvIstisna: "2026-10-13",
  rehberStopaj: "2026-10-13",
  rehberBelge: "2026-10-22",
  rehberTemel: "2026-10-22",
  rehberTakvim: "2026-10-22",
  rehberBeyanname: "2026-10-22",
  rehberGecici: "2026-10-22",
  rehberGider: "2026-10-22",
  rehberYurtIci: "2026-10-22",
  rehberSirket: "2026-10-22",
};
const AYLAR = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];

function guncelleme(sayfa) {
  const tarih = GUNCELLEME[sayfa];
  if (!tarih) return { tarih: VERGI.sonGuncellemeTarihi, yazi: VERGI.sonGuncelleme };
  const [yil, ay] = tarih.split("-");
  return { tarih, yazi: `${AYLAR[Number(ay) - 1]} ${yil}` };
}

function schema(sayfa) {
  const rehberMi = Boolean(REHBERLER[sayfa]);
  const bilgi = REHBERLER[sayfa] || ARACLAR[sayfa];
  if (!bilgi) return null;

  const url = SITE_URL + bilgi.href;
  const ana = rehberMi
    ? {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: bilgi.ad,
        url,
        inLanguage: "tr-TR",
        dateModified: guncelleme(sayfa).tarih,
        publisher: { "@type": "Organization", name: "Freelancer Vergi", url: SITE_URL },
      }
    : {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: bilgi.ad,
        url,
        inLanguage: "tr-TR",
        applicationCategory: "FinanceApplication",
        operatingSystem: "Web",
        offers: { "@type": "Offer", price: "0", priceCurrency: "TRY" },
      };

  const yol = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Ana sayfa", item: SITE_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: rehberMi ? "Vergi rehberi" : "Hesaplayıcılar",
        item: SITE_URL + (rehberMi ? "/rehber" : "/hesaplayicilar"),
      },
      { "@type": "ListItem", position: 3, name: bilgi.ad, item: url },
    ],
  };

  return [ana, yol];
}

export default function Kaynaklar({ sayfa }) {
  const liste = KAYNAKLAR[sayfa] || [];
  const veri = schema(sayfa);
  const digerleri = Object.keys(ARACLAR)
    .filter((k) => k !== sayfa)
    .map((k) => ARACLAR[k])
    .slice(0, 6);

  return (
    <>
      {veri && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(veri) }}
        />
      )}
      <ReklamAlani />
      <h2>Bunlar da işinize yarayabilir</h2>
      <ul className="tools">
        {digerleri.map((a) => (
          <li key={a.href}>
            <Link href={a.href}><strong>{a.ad}</strong></Link>
          </li>
        ))}
      </ul>
      <p className="muted"><Link href="/hesaplayicilar">Tüm araçlar</Link> · <Link href="/rehber">Vergi rehberi</Link></p>

      <div className="card">
        <strong>Kaynaklar</strong>
        <ul style={{ margin: "8px 0 0", paddingLeft: 18 }}>
          {liste.map((k) => (
            <li key={k.url}>
              <a href={k.url} target="_blank" rel="noopener noreferrer">{k.ad}</a>
            </li>
          ))}
        </ul>
        <p className="muted" style={{ marginTop: 14, marginBottom: 0 }}>
          {VERGI.yil} yılı mevzuatına göre hazırlanmıştır. Son güncelleme: {guncelleme(sayfa).yazi}.
        </p>
      </div>
         <Ortaklar />

    </>
  );
}
