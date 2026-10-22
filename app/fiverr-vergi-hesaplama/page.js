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

// Örnek: ayda 40 sipariş, ortalama 50 $; %20 komisyon; 40 TL kur; genç girişimci istisnalı ve istisnasız
const ORNEK = (() => {
  const brut = 40 * 50 * 12;
  const komisyon = brut * 0.2;
  const gelir = (brut - komisyon) * 40;
  const bagkur = B.altSinir * B.indirimliOran * 12;
  const kazanc = Math.max(0, gelir - bagkur);
  const vergi = gelirVergisiHesapla(kazanc).toplam;
  const gencMatrah = Math.max(0, kazanc - VERGI.gencGirisimciIstisnasi);
  const gencVergi = gelirVergisiHesapla(gencMatrah).toplam;
  return { brut, komisyon, gelir, bagkur, kazanc, vergi, gencVergi };
})();

export const metadata = sayfa({
  baslik: `Fiverr Vergi Hesaplama ${Y} (Türkiye)`,
  aciklama: "Fiverr gelirinizden %20 komisyon, Bağ-Kur ve vergi düşüldükten sonra elinize ne geçtiğini hesaplayın. Bekleme süresi, iptaller, çok sayıda küçük sipariş ve belge düzeni.",
  yol: "/fiverr-vergi-hesaplama",
});

export default function Fiverr() {
  return (
    <>
      <h1>Fiverr vergi hesaplama {Y}</h1>
      <p>Fiverr kazancınızı girin; komisyon, kur, Bağ-Kur ve gelir vergisinden sonra cebinize kalanı görün. Altta Fiverr'a özgü konuları, yani sabit komisyonu, bekleme süresini, iptalleri ve çok sayıda küçük siparişin belgelenmesini anlattık.</p>

      <PlatformHesaplayici platform="Fiverr" varsayilanKomisyon={20} />

      <h2>Fiverr ne kadar kesiyor?</h2>
      <p>Fiverr her siparişten sabit <strong>%20</strong> alır. Upwork'ün aksine oran sipariş tutarına, müşteriye ya da satıcı seviyesine göre değişmez. 100 dolarlık bir siparişten hesabınıza 80 dolar geçer. Müşterinin verdiği bahşişler de gelirinizdir ve bahşişten de komisyon kesilir.</p>
      <p>Para hemen çekilemez. Sipariş tamamlandıktan sonra kazanç genelde <strong>14 gün</strong> bekletilir; Top Rated, Fiverr Pro ve Seller Plus Premium satıcılarda bu süre 7 gündür. Çekim için Payoneer, PayPal veya banka havalesi kullanılır; çekim ücretleri yönteme göre değişir ve günlük çekim sınırı vardır. Bu masrafları hesaplayıcıdaki "aylık sabit masraf" kutusuna yazabilirsiniz.</p>

      <h2>Örnek hesap: ayda 40 sipariş</h2>
      <p>Logo tasarımı yapan, ayda ortalama 50 dolardan 40 sipariş alan bir tasarımcı düşünelim. Kur 40 TL, Bağ-Kur en düşük tutardan, başka gider yok.</p>
      <div className="card">
        <div className="row"><span>Yıllık sipariş toplamı (480 sipariş)</span><span>{usd(ORNEK.brut)}</span></div>
        <div className="row"><span>Fiverr komisyonu (%20)</span><span>-{usd(ORNEK.komisyon)}</span></div>
        <div className="row"><span>Hesaba geçen, TL (40 TL kur)</span><span>{tl(ORNEK.gelir)}</span></div>
        <div className="row"><span>Bağ-Kur ({Y}, indirimli en düşük, 12 ay)</span><span>-{tl(ORNEK.bagkur)}</span></div>
        <div className="row"><span>Kazanç</span><span>{tl(ORNEK.kazanc)}</span></div>
        <div className="row total"><span>Gelir vergisi (istisna ve indirim yoksa)</span><span>{tl(ORNEK.vergi)}</span></div>
        <div className="row total"><span>Gelir vergisi (genç girişimci istisnasıyla)</span><span>{tl(ORNEK.gencVergi)}</span></div>
      </div>
      <p>Tasarım hizmeti yurt dışındaki müşterilere veriliyorsa <Link href="/hizmet-ihracati-vergi-indirimi">hizmet ihracatı indirimi</Link> de gündeme gelir ve şartlar sağlanırsa vergi sıfırlanabilir. Aylık 2.000 dolarlık bir senaryoyu adım adım <Link href="/rehber/fiverr-2000-dolar-vergi">bu yazıda</Link> hesapladık.</p>

      <h2>Yüzlerce küçük sipariş nasıl belgelenir?</h2>
      <p>Fiverr'ın Upwork'ten en büyük pratik farkı sipariş sayısıdır: ayda onlarca küçük iş yapılır. Her tahsilatın bir belgeye dayanması gerekir, ama her 20 dolarlık sipariş için ayrı makbuz kesmek pratik değildir. Mali müşavirler bu durumda genelde dönemsel toplu belge yöntemini kullanır: belirli bir dönemde çekilen tutarlar için Fiverr'ın kazanç dökümüne dayanan tek bir makbuz düzenlenir. Hangi yöntemi kullanacağınızı müşavirinizle baştan belirleyin. Fiverr panelindeki <em>Earnings</em> sayfasından aylık dökümleri indirip saklayın.</p>

      <h2>İptal ve iade olursa ne olur?</h2>
      <p>Fiverr'da tamamlanmış bir sipariş bile anlaşmazlık sonucu iptal edilip müşteriye iade edilebilir. İade edilen tutar elinize geçmemiş sayılır. Henüz çekmediğiniz bir tutar iade edildiyse belgeye hiç girmemelidir. Çektikten sonra iade olduysa düzeltmenin nasıl yapılacağını müşavirinize sorun. Bu yüzden belgeyi siparişin tamamlandığı günü değil, paranın çekilebilir hale geldiği ya da çekildiği günü esas alarak düzenlemek daha güvenlidir.</p>

      <h2>KDV ve hizmet ihracatı</h2>
      <p>Yurt dışındaki müşteriye verilen ve yurt dışında yararlanılan hizmet, hizmet ihracı sayılır ve KDV'den istisnadır. Fiverr'da müşteri ülkesini sipariş sayfasında görebilirsiniz; Türkiye'deki bir müşteriye yaptığınız iş için ise KDV doğar. Ayrıntılar: <Link href="/rehber/hizmet-ihracati-kdv-istisnasi">yurt dışına hizmette KDV istisnası</Link>.</p>

      <SSS sorular={[
        { s: "Fiverr'ın %20 komisyonu vergiden düşülür mü?", c: "Komisyon zaten hesabınıza geçmeyen bir tutardır. Belgeyi brüt üzerinden düzenliyorsanız komisyonu gider olarak yazarsınız; net üzerinden düzenliyorsanız ayrıca gider yazılmaz. Hangisini seçeceğinizi müşavirinizle netleştirin, ama aynı tutarı iki kez düşmeyin." },
        { s: "Fiverr'dan ayda birkaç yüz dolar kazanıyorum, yine de beyan etmem gerekir mi?", c: <>Tutar küçük olsa da düzenli bir faaliyetse serbest meslek kazancıdır ve beyana tabidir. Tamamen arızi bir işse durum farklı olabilir; <Link href="/rehber/freelancer-vergi-oder-mi">freelancer vergi öder mi</Link> yazısına bakın.</> },
        { s: "Bahşişler de vergiye tabi mi?", c: "Evet. Müşterinin verdiği bahşiş, yaptığınız işe bağlı bir ödemedir ve kazancınızın parçasıdır." },
        { s: "Payoneer'den Türkiye'ye çektiğim para için ayrıca vergi var mı?", c: "Para transferi ayrı bir vergi doğurmaz; vergilendirilen şey kazancınızdır. Aynı tutarı hem Fiverr'dan çekişte hem de bankaya geçişte iki kez gelir yazmamaya dikkat edin." },
      ]} />

      <p>Upwork'te de çalışıyorsanız karşılaştırmak için: <Link href="/upwork-vergi-hesaplama">Upwork vergi hesaplama</Link>.</p>

      <Kaynaklar sayfa="fiverr" />
    </>
  );
}
