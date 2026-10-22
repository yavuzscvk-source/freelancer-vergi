import Link from "next/link";
import PlatformHesaplayici from "../PlatformHesaplayici";
import Kaynaklar from "../Kaynaklar";
import SSS from "../SSS";
import { sayfa } from "../../lib/seo";
import { VERGI, gelirVergisiHesapla } from "../../lib/vergi";
import { tl } from "../../lib/format";

const Y = VERGI.yil;
const B = VERGI.bagkur;
const usd = (n) => "$" + n.toLocaleString("tr-TR");

// Örnek: ayda 3.000 $ brüt, %10 hizmet ücreti, 40 TL kur, yılda 60.000 TL diğer gider
const ORNEK = (() => {
  const brut = 3000 * 12;
  const ucret = brut * 0.1;
  const netUsd = brut - ucret;
  const gelir = netUsd * 40;
  const bagkur = B.altSinir * B.indirimliOran * 12;
  const gider = 60000;
  const matrah = Math.max(0, gelir - bagkur - gider);
  const vergi = gelirVergisiHesapla(matrah).toplam;
  return { brut, ucret, netUsd, gelir, bagkur, gider, matrah, vergi };
})();

export const metadata = sayfa({
  baslik: `Upwork Vergi Hesaplama ${Y} (Türkiye)`,
  aciklama: "Upwork gelirinizden komisyon, Bağ-Kur ve vergi düşüldükten sonra elinize ne geçtiğini hesaplayın. Hizmet ücreti, Connects, belge düzeni ve hizmet ihracatı indirimi.",
  yol: "/upwork-vergi-hesaplama",
});

export default function Upwork() {
  return (
    <>
      <h1>Upwork vergi hesaplama {Y}</h1>
      <p>Upwork kazancınızı girin; komisyon, kur, Bağ-Kur ve gelir vergisinden sonra cebinize kalanı görün. Hesaplayıcının altında Upwork'e özgü vergi ve belge konularını, rakamlı bir örnekle anlattık.</p>

      <PlatformHesaplayici platform="Upwork" varsayilanKomisyon={10} />

      <h2>Upwork hizmet ücreti nasıl belirleniyor?</h2>
      <p>Upwork, 1 Mayıs 2025'te eski kademeli komisyonu (%20, %10, %5) kaldırdı. Artık her sözleşme için %0 ile %15 arasında değişen bir hizmet ücreti uygulanıyor. Oran, teklif gönderdiğiniz anda gösteriliyor ve o sözleşme boyunca değişmiyor. Çoğu freelancer için oran %10 civarında. Hesaplayıcıdaki komisyon kutusuna kendi sözleşmenizdeki oranı yazarsanız sonuç daha doğru olur.</p>
      <p>Hizmet ücretinin dışında iki maliyet daha var. Birincisi teklif göndermek için harcanan <strong>Connects</strong>; tanesi yaklaşık 0,15 dolar ve temel hesapta her ay sınırlı sayıda ücretsiz veriliyor. İkincisi para çekme masrafı; Payoneer, banka havalesi veya PayPal seçeneğine ve ülkeye göre değişiyor. Bunları hesaplayıcıdaki "aylık sabit masraf" kutusuna ekleyebilirsiniz.</p>

      <h2>Örnek hesap: ayda 3.000 dolar</h2>
      <p>Ayda 3.000 dolar brüt kazanan, %10 hizmet ücreti ödeyen, Bağ-Kur'u en düşük tutardan ödeyen ve yılda 60.000 TL başka gideri olan bir yazılımcıyı düşünelim. Kur 40 TL olsun.</p>
      <div className="card">
        <div className="row"><span>Yıllık brüt kazanç</span><span>{usd(ORNEK.brut)}</span></div>
        <div className="row"><span>Upwork hizmet ücreti (%10)</span><span>-{usd(ORNEK.ucret)}</span></div>
        <div className="row"><span>Hesaba geçen ({usd(ORNEK.netUsd)} × 40 TL)</span><span>{tl(ORNEK.gelir)}</span></div>
        <div className="row"><span>Bağ-Kur ({Y}, indirimli en düşük, 12 ay)</span><span>-{tl(ORNEK.bagkur)}</span></div>
        <div className="row"><span>Diğer giderler</span><span>-{tl(ORNEK.gider)}</span></div>
        <div className="row"><span>Vergi matrahı (indirim yoksa)</span><span>{tl(ORNEK.matrah)}</span></div>
        <div className="row total"><span>Gelir vergisi (indirim yoksa)</span><span>{tl(ORNEK.vergi)}</span></div>
        <div className="row total"><span>Gelir vergisi (hizmet ihracatı indirimiyle)</span><span>{tl(0)}</span></div>
      </div>
      <p>Aradaki fark, yazılım gibi kanunda sayılan bir hizmeti yurt dışındaki müşteriye verip verdiğinize bağlı. Şartlar sağlanırsa kazancın tamamı indirilebiliyor ve gelir vergisi çıkmıyor. Bağ-Kur primi ise her iki durumda da ödenir. Daha ayrıntılı bir senaryo için <Link href="/rehber/upwork-50-bin-dolar-vergi">Upwork'ten 50.000 dolar kazanırsam ne kadar vergi öderim?</Link> yazısına bakın.</p>

      <h2>Upwork geliri hangi tarihte ve hangi kurla yazılır?</h2>
      <p>Serbest meslek kazancı tahsil esasına göre vergilendirilir: gelir, para elinize geçtiğinde doğar. Upwork'te ödeme önce bakiyenize düşer, güvenlik süresinden sonra çekilebilir hale gelir, siz çektiğinizde de banka hesabınıza ya da Payoneer'e geçer. Hangi tarihi tahsil tarihi kabul edeceğinizi mali müşavirinizle bir kez belirleyin ve her ödemede aynı yöntemi uygulayın. Dolar tutarı, o günkü TCMB döviz alış kuruyla TL'ye çevrilir. Faturadaki tutarı çevirmek için <Link href="/doviz-fatura-tl-karsiligi">döviz faturası TL karşılığı</Link> aracını kullanabilirsiniz.</p>

      <h2>Upwork için hangi belge düzenlenir?</h2>
      <p>Şahıs şirketi açmış bir serbest meslek erbabıysanız, tahsilat için (e-)serbest meslek makbuzu düzenlersiniz. Müşteri yurt dışında olduğu için makbuzda stopaj olmaz; stopajı yalnızca Türkiye'deki şirketler keser. Upwork'ün kestiği hizmet ücreti ve Connects harcamaları için Upwork panelindeki <em>Reports → Transaction history</em> bölümünden dökümleri indirip saklayın; gider yazarken bu kayıtlar işinize yarar. Makbuzun nasıl kesildiğini <Link href="/rehber/e-smm-nasil-kesilir">e-serbest meslek makbuzu nasıl kesilir</Link> yazısında anlattık.</p>

      <h2>Hizmet ihracatı indirimi Upwork'te geçerli mi?</h2>
      <p>Yazılım, tasarım, mühendislik gibi kanunda sayılan hizmetleri yurt dışındaki müşterilere veriyorsanız, {Y}'dan itibaren kazancın tamamı vergiden indirilebiliyor. Platform üzerinden çalışırken iki konuya dikkat edin: müşterinin gerçekten yurt dışında olması ve hizmetten yurt dışında yararlanılması. Upwork'teki müşterinin profilindeki ülke bilgisini ve sözleşmeleri saklayın. Ayrıntılar için <Link href="/hizmet-ihracati-vergi-indirimi">hizmet ihracatı indirimi</Link> sayfasına bakın.</p>

      <h2>KDV ödenir mi?</h2>
      <p>Yurt dışındaki müşteriye verilen ve yurt dışında yararlanılan hizmet, KDV Kanunu 11/1-a kapsamında hizmet ihracı sayılır ve KDV'den istisnadır. Makbuz KDV'siz düzenlenir; ama bilgisayar ya da yazılım lisansı gibi giderlerde ödediğiniz KDV'yi indirebilirsiniz. Şartlar ve faturaya yazılacak ifade için <Link href="/rehber/hizmet-ihracati-kdv-istisnasi">yurt dışına hizmette KDV istisnası</Link> yazısına bakın.</p>

      <SSS sorular={[
        { s: "Para Upwork bakiyesinde ya da Payoneer'de dururken de vergi doğar mı?", c: "Paranın Türkiye'deki banka hesabınıza gelmemiş olması, kazancın vergilendirilmeyeceği anlamına gelmez. Türkiye'de yerleşikseniz dünyanın her yerindeki kazancınız beyana tabidir. Önemli olan, tahsil tarihini tutarlı bir yöntemle belirlemektir." },
        { s: "Arada bir Upwork'ten iş alıyorum, şirket açmam gerekir mi?", c: <>Süreklilik yoksa, yani yılda bir iki arızi iş yapıyorsanız mükellefiyet gerekmeyebilir. Düzenli iş alıyorsanız gerekir. Ayrımı <Link href="/rehber/freelancer-vergi-oder-mi">freelancer vergi öder mi</Link> yazısında anlattık.</> },
        { s: "Upwork'ün kestiği hizmet ücretini gider yazabilir miyim?", c: "Hizmet ücreti, Connects ve para çekme masrafları işle ilgili giderlerdir ve genellikle dikkate alınır. Upwork'ün işlem dökümlerini belge olarak saklayın; nasıl kayda alınacağını mali müşavirinizle netleştirin." },
        { s: "29 yaşından küçüğüm, genç girişimci istisnası da kullanabilir miyim?", c: <>Evet, şartları sağlıyorsanız ilk kez mükellef olduğunuz yıldan itibaren üç yıl boyunca yıllık {VERGI.gencGirisimciIstisnasi.toLocaleString("tr-TR")} TL'ye kadar kazanç vergiden istisnadır. Hesaplayıcıdaki ilgili kutuyu işaretleyin veya <Link href="/genc-girisimci-istisnasi">genç girişimci istisnası</Link> sayfasına bakın.</> },
      ]} />

      <p>Fiverr'da çalışıyorsanız fark temelde komisyon oranında: <Link href="/fiverr-vergi-hesaplama">Fiverr vergi hesaplama</Link>.</p>

      <Kaynaklar sayfa="upwork" />
    </>
  );
}
