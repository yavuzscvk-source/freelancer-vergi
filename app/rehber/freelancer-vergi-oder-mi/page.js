import Link from "next/link";
import Kaynaklar from "../../Kaynaklar";
import SSS from "../../SSS";
import { VERGI } from "../../../lib/vergi";
import { tl } from "../../../lib/format";

const B = VERGI.bagkur;
const BAGKUR_AY = B.altSinir * B.indirimliOran;
import { sayfa } from "../../../lib/seo";

export const metadata = sayfa({
  baslik: "Freelancer Vergi Öder mi, Şirket Kurmak Zorunda mı?",
  aciklama: "Freelance çalışan vergi ödemek ve şirket kurmak zorunda mı? Arızi kazanç istisnası, süreklilik ölçütü ve mükellefiyet şartları 2026.",
  yol: "/rehber/freelancer-vergi-oder-mi",
});

export default function Yazi() {
  return (
    <>
      <h1>Freelancer vergi öder mi, şirket kurmak zorunda mı?</h1>
      <p className="lead">Kısa cevap: kazanç varsa vergi vardır, ama herkesin mükellefiyet açtırması gerekmez. Ayrım "süreklilik"te.</p>

      <h2>Süreklilik ölçütü</h2>
      <p>Vergi hukukunda belirleyici olan, faaliyetin devamlı mı yoksa arızi mi olduğudur. Yılda bir iki kez, tesadüfen yapılan bir iş arızi sayılabilir. Düzenli müşteri alıyor, iş arıyor, sürekli teslim yapıyorsanız bu devamlı bir faaliyettir ve mükellefiyet tesis ettirilmesi gerekir. Tek bir işten yüksek kazanç elde etmek de, süreklilik belirtisi varsa faaliyeti arızi olmaktan çıkarabilir.</p>

      <h2>Arızi kazançta istisna</h2>
      <p>Arızi olarak yapılan serbest meslek faaliyetlerinden doğan kazançlar için Gelir Vergisi Kanunu'nun 82. maddesinde istisna vardır. Bu tutar 2026 yılı gelirleri için 350.000 TL'dir. Arızi kazanç bu tutarı aşarsa aşan kısım beyan edilir. Ancak bu istisna, devamlı yapılan bir faaliyet için kullanılamaz.</p>

      <h2>Telif kazancı istisnası</h2>
      <p>Eser sahiplerinin, kanunda sayılan eserlerini değerlendirmek suretiyle elde ettikleri kazançlar için ayrı bir istisna vardır. Yıllık net kazanç, tarifenin dördüncü gelir dilimindeki tutarı, yani 2026 için 5.300.000 TL'yi aşmıyorsa beyanname verilmez; bu kapsamdaki ödemelerden yapılan %17 stopaj nihai vergi olur. Her yazılım veya tasarım işi bu kapsama girmez, eser niteliği ayrıca değerlendirilir.</p>

      <h2>Sosyal içerik üreticiliği</h2>
      <p>YouTube, Instagram, TikTok gibi platformlardan kazanç elde edenler için ayrı bir sistem uygulanır. Şartlar sağlanırsa mükellefiyet açmadan, banka stopajıyla vergilendirme mümkündür. Ayrıntılar <Link href="/youtube-vergi-hesaplama">YouTube gelir vergisi</Link> sayfasında.</p>

      <h2>Mükellefiyet açarsam ne olur?</h2>
      <p>Şahıs şirketi açtığınızda Bağ-Kur primi ödemeye başlar, belge düzenler, yıl içinde geçici vergi verir ve mart ayında yıllık beyanname verirsiniz. Bu düzenin aylık maliyetini <Link href="/sahis-sirketi-maliyeti">şahıs şirketi maliyeti</Link>, yıllık vergi yükünü <Link href="/gelir-vergisi-hesaplama">gelir vergisi hesaplama</Link> aracıyla görebilirsiniz. 29 yaşını doldurmamış ve ilk defa mükellef olacaksanız <Link href="/genc-girisimci-istisnasi">genç girişimci istisnası</Link> ciddi avantaj sağlar.</p>

      <h2>Üç örnek: hangisi sizsiniz?</h2>
      <p><strong>Ayşe, üniversite öğrencisi.</strong> Yılda iki kez tanıdığı bir şirkete logo tasarlıyor. İş aramıyor, portföyü yok, müşterisi kendiliğinden geliyor. Bu arızi bir faaliyettir. Mükellefiyet açması gerekmez; şirket ödeme yaparken %20 stopaj keser. Yıllık arızi kazancı istisna tutarını aşmıyorsa beyanname de vermez.</p>
      <p><strong>Mehmet, maaşlı yazılımcı.</strong> Mesai dışında her ay iki üç yurt dışı müşteriye Upwork üzerinden iş yapıyor ve platformda profili sürekli açık. Maaşlı olması bu işi arızi yapmaz; düzenli iş aldığı için mükellefiyet açması gerekir. Maaşı işyerinde SGK'lı olduğu için Bağ-Kur primi genellikle ödemez; yine de bunu SGK'dan teyit etmesi gerekir. Yurt dışı müşterilere yazılım hizmeti verdiği için <Link href="/hizmet-ihracati-vergi-indirimi">hizmet ihracatı indirimi</Link> vergisini sıfırlayabilir.</p>
      <p><strong>Zeynep, tam zamanlı çevirmen.</strong> Bütün geliri freelance işlerden geliyor, Türkiye'deki ajanslara ve yayınevlerine çalışıyor. Şahıs şirketi açması gerekir. Ajanslar her ödemede %20 stopaj keser; Zeynep yıl sonunda beyanname verir ve kesilen stopajları hesaplanan vergiden düşer. Çoğu zaman fazla ödediği vergiyi geri alır. Örnek hesap için <Link href="/rehber/yillik-beyanname-adim-adim">yıllık beyanname adım adım</Link> yazısına bakın.</p>

      <h2>Mükellefiyet nasıl açılır?</h2>
      <ol>
        <li><strong>Mali müşavir seçin.</strong> Serbest meslek erbabı defter tutmak zorundadır ve bunu çoğu kişi bir müşavirle yapar. Müşavir, işe başlama işlemlerini de sizin adınıza yürütebilir.</li>
        <li><strong>İşe başlama bildirimi.</strong> Bağlı olduğunuz vergi dairesine işe başlama bildirimi verilir; bu işlem İnternet Vergi Dairesi üzerinden de başlatılabilir. Faaliyet adresi (ev adresi olabilir) ve faaliyet türünüz bildirilir.</li>
        <li><strong>Yoklama.</strong> Vergi dairesi adresinizi kontrol eder. Ardından vergi levhanız oluşur.</li>
        <li><strong>Bağ-Kur.</strong> Vergi kaydınız açılınca Bağ-Kur (4/b) kaydınız da kendiliğinden başlar. Başka bir işyerinde SGK'lıysanız durumunuz farklıdır; <Link href="/rehber/bag-kur-primi-2026">Bağ-Kur primi</Link> yazısında anlattık.</li>
        <li><strong>e-Serbest meslek makbuzu.</strong> Belgelerinizi elektronik olarak düzenlemek için başvurursunuz. Adımlar: <Link href="/rehber/e-smm-nasil-kesilir">e-SMM nasıl kesilir</Link>.</li>
      </ol>

      <h2>Aylık maliyet ne kadar?</h2>
      <p>Mükellefiyetin sabit maliyeti kazançtan bağımsızdır. En büyük kalem Bağ-Kur primidir: {VERGI.yil} yılında en düşük prim, zamanında ödeyenler için aylık yaklaşık {tl(BAGKUR_AY)}. Buna mali müşavir ücreti ve e-belge maliyeti eklenir. Kazancınız düşükken bu sabit maliyet orantısız ağır gelebilir. Kendi rakamlarınızla görmek için <Link href="/sahis-sirketi-maliyeti">şahıs şirketi maliyeti</Link> aracını kullanın.</p>

      <h2>Kayıt dışı kalırsam?</h2>
      <p>Banka hareketleri, platform ödemeleri ve müşterilerin gider kayıtları üzerinden tespit mümkündür. Sonradan tespit edilen kazançlarda vergi aslının yanında gecikme faizi ve vergi ziyaı cezası gündeme gelir. Düzenli iş almaya başladığınızda mükellefiyeti geciktirmemek daha ucuz olur.</p>

      <SSS sorular={[
        { s: "Arızi iş için kime ne belge verilir?", c: "Mükellefiyetiniz yoksa makbuz kesemezsiniz. Ödemeyi yapan şirket, gider pusulası düzenleyip stopajı keser ve vergi dairesine öder." },
        { s: "Sadece yurt dışındaki müşterilere çalışıyorum, Türkiye'de vergi öder miyim?", c: <>Türkiye'de yerleşikseniz dünya genelindeki kazancınız Türkiye'de vergilendirilir. Ama yazılım, tasarım gibi kanunda sayılan hizmetlerde kazancın tamamı indirilebilir. Ayrıntılar: <Link href="/rehber/yurt-disindan-gelen-para">yurt dışından gelen para</Link>.</> },
        { s: "Mükellefiyeti açtıktan sonra iş gelmezse ne olur?", c: "Kazanç olmasa da Bağ-Kur primi ve beyanname yükümlülüğü devam eder. Uzun süre iş beklemiyorsanız mükellefiyeti kapatmak (işi bırakma) daha ucuz olabilir; bunu müşavirinizle değerlendirin." },
        { s: "Hangi ay açmalıyım?", c: "Düzenli iş almaya başladığınız anda. Yıl başına bekletmek, o arada yaptığınız işleri kayıt dışı bırakır. Genç girişimci istisnasının süresi işe başladığınız yıla göre hesaplandığı için, bu istisnayı kullanacaksanız müşavirinizle zamanlamayı konuşun." },
      ]} />

      <Kaynaklar sayfa="rehberTemel" />
    </>
  );
}
