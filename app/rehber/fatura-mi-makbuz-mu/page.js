import Link from "next/link";
import Kaynaklar from "../../Kaynaklar";
import SSS from "../../SSS";
import { VERGI } from "../../../lib/vergi";
import { tl } from "../../../lib/format";

const T = 10000;
const ST = T * VERGI.serbestMeslekStopaji;
const KDV = T * VERGI.kdvGenelOrani;
import { sayfa } from "../../../lib/seo";

export const metadata = sayfa({
  baslik: "Freelancer Fatura mı Makbuz mu Keser?",
  aciklama: "Serbest meslek makbuzu ile fatura arasındaki fark, hangisini kimin düzenlediği, stopaj ve e-belge yükümlülükleri.",
  yol: "/rehber/fatura-mi-makbuz-mu",
});

export default function Yazi() {
  return (
    <>
      <h1>Freelancer fatura mı makbuz mu keser?</h1>
      <p className="lead">Belirleyici olan kazancın türü: serbest meslek kazancı mı, ticari kazanç mı?</p>

      <h2>Serbest meslek kazancı</h2>
      <p>Sermayeden çok kişisel emeğe, bilgiye ve uzmanlığa dayanan, bir işverene bağlı olmaksızın kendi nam ve hesabına yapılan işler serbest meslek faaliyetidir. Yazılım geliştirme, tasarım, çeviri ve danışmanlık genellikle bu kapsamda değerlendirilir. Bu durumda düzenlenen belge <strong>serbest meslek makbuzudur</strong>.</p>

      <h2>Ticari kazanç</h2>
      <p>Faaliyet kişisel emekten çok organizasyona, sermayeye veya ürün satışına dayanıyorsa ticari kazanç söz konusu olur. Ekip çalıştıran ajanslar, hazır ürün veya lisans satanlar buna örnektir. Ticari kazançta düzenlenen belge <strong>faturadır</strong>.</p>
      <p>Sınır her zaman net değildir. Aynı kişi hem serbest meslek hem ticari faaliyet yürütüyor olabilir. Mükellefiyet açarken bu tespiti mali müşavirinizle yapmanız gerekir; belge türü, defter düzeni ve stopaj bu tespite bağlıdır.</p>

      <h2>En önemli fark: stopaj</h2>
      <p>Serbest meslek makbuzunda, karşı taraf vergi kesintisi yapmakla yükümlü bir şirket veya kurumsa brüt tutar üzerinden %20 stopaj keser ve sizin adınıza vergi dairesine yatırır. Faturada böyle bir kesinti yoktur. Bu yüzden aynı tutar için elinize geçen para farklı olur. Hesabı <Link href="/serbest-meslek-makbuzu">serbest meslek makbuzu hesaplama</Link> aracıyla görebilirsiniz.</p>

      <h2>Aynı iş, üç farklı belge: elinize ne geçer?</h2>
      <p>KDV hariç {tl(T)}'lik bir iş düşünelim. KDV oranı %{VERGI.kdvGenelOrani * 100}, stopaj %{VERGI.serbestMeslekStopaji * 100}.</p>
      <div className="card">
        <div className="row"><span><strong>Makbuz, müşteri bir şirket</strong></span><span></span></div>
        <div className="row"><span>Brüt ücret</span><span>{tl(T)}</span></div>
        <div className="row"><span>Stopaj (şirket keser, vergi dairesine öder)</span><span>-{tl(ST)}</span></div>
        <div className="row"><span>KDV (siz beyan edip ödersiniz)</span><span>+{tl(KDV)}</span></div>
        <div className="row total"><span>Hesabınıza geçen</span><span>{tl(T - ST + KDV)}</span></div>
      </div>
      <div className="card">
        <div className="row"><span><strong>Makbuz, müşteri bir birey</strong></span><span></span></div>
        <div className="row"><span>Brüt ücret (stopaj yok)</span><span>{tl(T)}</span></div>
        <div className="row"><span>KDV</span><span>+{tl(KDV)}</span></div>
        <div className="row total"><span>Hesabınıza geçen</span><span>{tl(T + KDV)}</span></div>
      </div>
      <div className="card">
        <div className="row"><span><strong>Fatura (ticari kazanç)</strong></span><span></span></div>
        <div className="row"><span>Hizmet bedeli (stopaj yok)</span><span>{tl(T)}</span></div>
        <div className="row"><span>KDV</span><span>+{tl(KDV)}</span></div>
        <div className="row total"><span>Hesabınıza geçen</span><span>{tl(T + KDV)}</span></div>
      </div>
      <p>Şirkete kesilen makbuzda hesabınıza {tl(ST)} daha az para geçer, ama bu para kaybolmaz: sizin adınıza peşin ödenmiş gelir vergisidir ve yıl sonunda beyannamede düşülür. Hesaplanan verginiz daha azsa fark iade edilir; bkz. <Link href="/rehber/stopaj-iadesi">stopaj iadesi</Link>. KDV her durumda sizin geliriniz değildir; ertesi ay beyan edip ödersiniz.</p>
      <p>Danışmanlık, etüt ve proje gibi bazı hizmetlerde, müşteri büyük bir şirket ya da kamu kurumuysa KDV'nin bir kısmını da müşteri keser (KDV tevkifatı). Bu durumda hesabınıza geçen tutar daha da azalır; hesap için <Link href="/kdv-tevkifati-hesaplama">KDV tevkifatı hesaplama</Link> aracına bakın.</p>

      <h2>Mesleğe göre örnekler</h2>
      <ul>
        <li><strong>Genellikle makbuz:</strong> müşteriye özel yazılım geliştiren yazılımcı, grafik tasarımcı, çevirmen, editör, danışman, eğitmen, mimar, mühendis.</li>
        <li><strong>Genellikle fatura:</strong> hazır tema, şablon veya yazılım lisansı satan, e-ticaret yapan, çalışan istihdam edip işi onlara yaptıran ajans, ürünle birlikte hizmet satan.</li>
        <li><strong>Karışık durumlar:</strong> hem müşteriye özel iş yapıp hem hazır ürün satan bir yazılımcının iki faaliyeti ayrı değerlendirilebilir. Bunu mükellefiyet açarken müşavirinizle netleştirin; sonradan değiştirmek zahmetlidir.</li>
      </ul>

      <h2>Ne zaman düzenlenir?</h2>
      <p>Serbest meslek makbuzu tahsilat anında düzenlenir; yani parayı aldığınızda. Faturada ise esas olan teslim veya hizmetin yapılmasıdır ve belge genellikle işin tamamlanmasından sonraki süre içinde düzenlenir. Bu fark, gelirin hangi yıla ait sayılacağını da etkiler.</p>

      <h2>Kağıt mı, elektronik mi?</h2>
      <p>Serbest meslek erbabı için elektronik serbest meslek makbuzu (e-SMM) uygulaması yaygınlaşmıştır ve genel olarak zorunludur. Ticari kazanç sahiplerinde ise ciro ve faaliyet türüne göre e-fatura veya e-arşiv fatura yükümlülüğü doğar. Güncel zorunluluk sınırları için mali müşavirinize danışın.</p>

      <h2>KDV her ikisinde de var</h2>
      <p>Belge türü ne olursa olsun, istisna kapsamında değilseniz KDV hesaplanır ve beyan edilir. Tutarı <Link href="/kdv-hesaplama">KDV hesaplama</Link> aracıyla kontrol edebilirsiniz.</p>

      <SSS sorular={[
        { s: "Yurt dışındaki müşteriye makbuz mu fatura mı?", c: <>Belge türü yine faaliyetinize göre belirlenir; serbest meslek erbabıysanız makbuz düzenlersiniz. Yurt dışındaki şirket stopaj kesmez. Şartlar sağlanırsa KDV de hesaplanmaz; bkz. <Link href="/rehber/hizmet-ihracati-kdv-istisnasi">yurt dışına hizmette KDV istisnası</Link>.</> },
        { s: "Müşteri benden fatura istiyor ama ben makbuz kesiyorum, sorun olur mu?", c: "Serbest meslek makbuzu da müşterinin gider yazabileceği resmi bir belgedir. Müşteriye stopaj kesmesi gerektiğini hatırlatın; bazı şirketlerin muhasebesi bunu “fatura” diye adlandırır." },
        { s: "Brüt mü net mi anlaşmalıyım?", c: <>Mutlaka konuşun. “10.000 TL” diye anlaşıp bunun brüt mü net mi olduğunu belirlememek, şirket müşterilerde elinize geçen tutarı %20 değiştirir. Netten brüte çevirmek için <Link href="/serbest-meslek-makbuzu">serbest meslek makbuzu hesaplama</Link> aracını kullanın.</> },
        { s: "Hem makbuz hem fatura kesebilir miyim?", c: "İki farklı faaliyetiniz varsa (örneğin müşteriye özel hizmet ve hazır ürün satışı) her biri kendi belge düzenine tabi olabilir. Bu, defter ve beyanname düzenini de etkiler; müşavirinizle kurgulayın." },
      ]} />

      <Kaynaklar sayfa="rehberBelge" />
    </>
  );
}
