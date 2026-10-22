import Link from "next/link";
import IcerikHesaplayici from "../IcerikHesaplayici";
import Kaynaklar from "../Kaynaklar";
import SSS from "../SSS";
import { sayfa } from "../../lib/seo";
import { VERGI, gelirVergisiHesapla } from "../../lib/vergi";
import { tl } from "../../lib/format";

const Y = VERGI.yil;
const I = VERGI.icerikUretici;
const sayi = (n) => n.toLocaleString("tr-TR");

// Örnek 1: sınırın altında; Örnek 2: sınırı az aşan kanal (giderler %20)
const ALT = 1200000;
const UST = I.limit + 300000;
const UST_GIDER = UST * 0.2;
const UST_VERGI = gelirVergisiHesapla(UST - UST_GIDER).toplam;

export const metadata = sayfa({
  baslik: `YouTube Gelir Vergisi Hesaplama ${Y}`,
  aciklama: `YouTube kazancınızın vergisini hesaplayın. ${Y} sosyal içerik üreticiliği istisnası, ${sayi(I.limit)} TL sınırı, %15 banka stopajı, AdSense ödemeleri ve ABD vergi kesintisi.`,
  yol: "/youtube-vergi-hesaplama",
});

export default function Youtube() {
  return (
    <>
      <h1>YouTube gelir vergisi hesaplama {Y}</h1>
      <p>Yıllık YouTube hasılatınızı girin; istisna kapsamında mısınız, ne kadar vergi ödeyeceksiniz, elinize ne kalacak görün. Altta AdSense ödemelerinin nasıl işlediğini, ABD'nin kestiği vergiyi ve sınırı aşınca ne olduğunu rakamlarla anlattık.</p>

      <IcerikHesaplayici platform="YouTube" />

      <h2>Sosyal içerik üreticiliği istisnası nasıl çalışır?</h2>
      <p>Gelir Vergisi Kanunu'nun mükerrer 20/B maddesine göre, sosyal ağlar üzerinden içerik üreterek kazanç elde eden gerçek kişiler belirli şartlarla gelir vergisinden istisnadır. Şart, faaliyete ilişkin hasılatın <strong>tamamının</strong> Türkiye'de kurulu bir bankada bu amaçla açılan özel hesaptan tahsil edilmesidir. Banka hesaba gelen her ödemeden %{I.stopaj * 100} gelir vergisi keser. Bu kesinti nihai vergidir: yıllık beyanname verilmez, şirket açılmaz, defter tutulmaz, fatura düzenlenmez. Bu kazançlar KDV Kanunu 17/4-a uyarınca KDV'den de istisnadır.</p>

      <h2>Özel hesap nasıl açılır?</h2>
      <p>Önce bağlı olduğunuz vergi dairesine başvurup istisnadan yararlanmak istediğinizi bildirirsiniz. Ardından bir bankada istisna kapsamında hesap açtırırsınız; bankaya bu hesabın 20/B istisnası için açıldığını açıkça söylemeniz gerekir. AdSense'te ödeme yöntemi olarak bu hesabı tanımlayın. YouTube ödemeleri genelde dolar olarak geldiği için hesabın döviz hesabı olması işinizi kolaylaştırır. Sponsor ödemeleri ve kanal üyelikleri dahil bütün içerik gelirleriniz bu hesaba gelmelidir. Bir kısmını başka bir hesaptan ya da elden almak istisnayı riske atar.</p>

      <h2>AdSense ödemeleri nasıl işler?</h2>
      <p>YouTube kazancı AdSense hesabında birikir. Bir ayın kazancı ertesi ayın başında kesinleşir, bakiyeniz ödeme eşiğini (genelde 100 dolar) geçtiyse ayın 21'i civarında hesabınıza gönderilir. Banka, parayı hesabınıza geçirdiği gün stopajı keser. İstisna kapsamında değilseniz bu tarih tahsil tarihidir ve dolar tutarı o günkü TCMB döviz alış kuruyla TL'ye çevrilir.</p>

      <h2>ABD'nin kestiği vergi</h2>
      <p>Google, kanalınızın ABD'deki izleyicilerden kazandığı kısım için ABD vergisi keser. Bunun için AdSense'te ABD vergi bilgilerinizi (W-8BEN formu) doldurmanız gerekir. Formu doldurmazsanız Google tüm dünya kazancınızdan yüksek oranda kesinti yapabilir. Formu doldurur ve Türkiye–ABD vergi anlaşmasından yararlanırsanız, kesinti sadece ABD izleyicilerinden gelen kısma ve daha düşük bir oranla uygulanır. Bu kesinti Türkiye'deki %{I.stopaj * 100}'ten ayrıdır. İstisna kapsamında beyanname vermediğiniz için ABD'de ödenen vergiyi Türkiye'deki vergiden düşmek genelde mümkün olmaz. Formu doldururken hangi gelir türünü seçeceğinizi AdSense'in yardım sayfasından ve mali müşavirinizden teyit edin.</p>

      <h2>Örnek hesap: sınırın iki yanı</h2>
      <div className="card">
        <div className="row"><span><strong>Kanal A:</strong> yıllık hasılat</span><span>{tl(ALT)}</span></div>
        <div className="row"><span>Banka stopajı (%{I.stopaj * 100}, nihai vergi)</span><span>-{tl(ALT * I.stopaj)}</span></div>
        <div className="row total"><span>Elde kalan (giderlerden önce)</span><span>{tl(ALT * (1 - I.stopaj))}</span></div>
      </div>
      <div className="card">
        <div className="row"><span><strong>Kanal B:</strong> yıllık hasılat (sınırı {tl(UST - I.limit)} aşıyor)</span><span>{tl(UST)}</span></div>
        <div className="row"><span>Giderler (ekipman, editör, stüdyo; hasılatın %20'si)</span><span>-{tl(UST_GIDER)}</span></div>
        <div className="row"><span>Tarifeye göre gelir vergisi</span><span>{tl(UST_VERGI)}</span></div>
        <div className="row"><span>Yıl içinde banka stopajı (mahsup edilir)</span><span>-{tl(UST * I.stopaj)}</span></div>
        <div className="row total"><span>Mart'ta ödenecek ek vergi</span><span>{tl(Math.max(0, UST_VERGI - UST * I.stopaj))}</span></div>
      </div>
      <p>Kanal B'nin sınırı az bir farkla aşması, istisnayı <strong>tamamen</strong> kaybettiriyor: kazancın hepsi gelir vergisi tarifesine giriyor, mükellefiyet açılması ve beyanname verilmesi gerekiyor. Sınıra yaklaşıyorsanız bunu önceden planlayın. Bu durumda <Link href="/genc-girisimci-istisnasi">genç girişimci istisnası</Link> ve şahıs şirketi giderleri önem kazanır; aylık maliyet için <Link href="/sahis-sirketi-maliyeti">şahıs şirketi maliyeti</Link> sayfasına bakın. Bu senaryoyu adım adım <Link href="/rehber/youtube-1-milyon-tl-vergi">YouTube'dan yılda 1,2 milyon TL kazanırsam</Link> yazısında da hesapladık.</p>

      <SSS sorular={[
        { s: "Sınıra hangi gelirler dahil?", c: <>Reklam gelirleri, kanal üyelikleri, Süper Sohbet gibi bağışlar, sponsorluk ve ürün tanıtımı gelirlerinin toplamı. Instagram, TikTok gibi diğer sosyal ağlardan gelen kazançlar da aynı sınıra eklenir; bkz. <Link href="/instagram-vergi-hesaplama">Instagram, TikTok ve Kick vergisi</Link>.</> },
        { s: "Sınır brüt hasılat mı, kazanç mı?", c: "Hasılat, yani giderler düşülmeden önce tahsil edilen toplam tutar. Giderler istisna kapsamındayken hiç dikkate alınmaz." },
        { s: "Şirket kurup YouTube gelirini şirkete alırsam istisna devam eder mi?", c: "Hayır. İstisna sadece gerçek kişilerin şahsen yürüttüğü faaliyetler için geçerli. Bir limited veya anonim şirket bünyesindeki gelir kurum kazancı sayılır ve istisnadan yararlanamaz." },
        { s: "Yıl ortasında sınırı aşarsam ne olur?", c: "Sınır yıllık hasılata uygulanır. Aştığınız yılın tamamı için istisna kaybolur; o yılın kazancını ertesi Mart'ta yıllık beyannameyle beyan edersiniz. Banka tarafından yıl içinde kesilen stopaj hesaplanan vergiden düşülür." },
      ]} />

      <Kaynaklar sayfa="youtube" />
    </>
  );
}
