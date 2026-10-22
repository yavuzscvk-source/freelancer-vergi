import Link from "next/link";
import Kaynaklar from "../../Kaynaklar";
import { sayfa } from "../../../lib/seo";
import SSS from "../../SSS";
import { VERGI, gelirVergisiHesapla } from "../../../lib/vergi";
import { tl } from "../../../lib/format";

const Y = VERGI.yil;
const B = VERGI.bagkur;
const tl0 = (n) => Math.round(n).toLocaleString("tr-TR") + " TL";

// Örnek: yıllık 1.200.000 TL hasılat, 100.000 TL gider, en düşük indirimli Bağ-Kur
const HASILAT = 1200000;
const GIDER = 100000;
const BAGKUR = B.altSinir * B.indirimliOran * 12;
const KAZANC = HASILAT - GIDER - BAGKUR;
const V_YURTICI = gelirVergisiHesapla(KAZANC).toplam;
const STOPAJ = HASILAT * VERGI.serbestMeslekStopaji;
const V_GENC = gelirVergisiHesapla(Math.max(0, KAZANC - VERGI.gencGirisimciIstisnasi)).toplam;

export const metadata = sayfa({
  baslik: "Yazılımcı Şahıs Şirketi Açmalı mı? (2026)",
  aciklama: "Yazılımcılar için şahıs şirketi: ne zaman gerekir, aylık maliyeti nedir, hangi avantajlar var? Genç girişimci ve hizmet ihracatı indirimi dahil.",
  yol: "/rehber/yazilimci-sahis-sirketi",
});

export default function Yazi() {
  return (
    <>
      <h1>Yazılımcı şahıs şirketi açmalı mı?</h1>
      <p className="lead">Karar, kazancın büyüklüğünden çok işin sürekliliğine ve müşterinin kim olduğuna bağlı. Bu yazıda ne zaman şirket gerektiğini, maliyetini, yazılımcılara özel avantajları ve aynı kazancın üç farklı durumda ne kadar vergi ödettiğini rakamlarla anlattık.</p>

      <h2>Ne zaman gerekir?</h2>
      <p>Düzenli olarak proje alıyor, müşterilerinize belge düzenlemeniz gerekiyorsa mükellefiyet açtırmanız gerekir. Kurumsal müşteriler zaten fatura veya makbuz ister, çünkü ödemeyi gider yazmak zorundadırlar. Yılda bir iki arızi iş yapan biri için ise durum farklıdır: arızi serbest meslek kazançlarında 2026 için 350.000 TL'lik bir istisna vardır ve şirket gerekmez. Ayrımı <Link href="/rehber/freelancer-vergi-oder-mi">freelancer vergi öder mi</Link> yazısında anlattık.</p>
      <p>Yazılımcılar için tipik geçiş anı şudur: bir müşteriyle sürekli çalışmaya başladınız, Upwork veya benzeri bir platformda profiliniz açık ve her ay iş geliyor. Bu noktada faaliyet arızi olmaktan çıkar. Maaşlı bir işte çalışıyor olmanız da durumu değiştirmez; yan iş düzenliyse mükellefiyet gerekir.</p>

      <h2>Aylık maliyeti nedir?</h2>
      <p>Şahıs şirketinin sabit maliyeti kazançtan bağımsızdır. En büyük kalem Bağ-Kur primidir: {Y} yılında en düşük prim, zamanında ödeyenler için aylık {tl(B.altSinir * B.indirimliOran)}, indirimsiz {tl(B.altSinir * B.oran)}. Buna mali müşavir ücreti ve e-belge maliyeti eklenir. Başka bir işyerinde SGK'lıysanız Bağ-Kur genellikle ödenmez; bkz. <Link href="/rehber/bag-kur-primi-2026">Bağ-Kur primi {Y}</Link>. Toplam aylık maliyeti kendi rakamlarınızla <Link href="/sahis-sirketi-maliyeti">şahıs şirketi maliyeti</Link> aracında görebilirsiniz. Kazancınız düşükken bu sabit maliyet orantısız ağır gelir; düzenli iş akışı oluşmadan şirket açmak genelde erken bir karardır.</p>

      <h2>Yazılımcıya özel iki büyük avantaj</h2>
      <p><strong>Hizmet ihracatı indirimi.</strong> Yurt dışındaki müşterilere verilen yazılım hizmetlerinde kazanç indirimi {Y}'dan itibaren %100'dür (11257 sayılı Cumhurbaşkanı Kararı). Müşteri yurt dışındaysa, hizmetten yurt dışında yararlanılıyorsa ve diğer şartlar sağlanıyorsa bu kazanç için gelir vergisi doğmaz. Ayrıntılar: <Link href="/hizmet-ihracati-vergi-indirimi">hizmet ihracatı indirimi</Link>. Aynı hizmet KDV Kanunu 11/1-a kapsamında KDV'den de istisnadır; e-belgede istisna kodu 302 seçilir.</p>
      <p><strong>Genç girişimci istisnası.</strong> Şartları sağlayan ve ilk kez şahıs şirketi açan kişilerde kazancın yıllık {tl0(VERGI.gencGirisimciIstisnasi)}'lik kısmı üç yıl boyunca gelir vergisinden istisnadır. Bu istisna şahıs şirketine uygulanır, limited şirkete uygulanmaz. Genç girişimcilere verilen Bağ-Kur desteği ise 1 Ocak 2026'dan itibaren yeni girenler için kaldırıldı. Hesap için <Link href="/genc-girisimci-istisnasi">genç girişimci istisnası</Link> aracına bakın.</p>

      <h2>Aynı kazanç, üç farklı durum</h2>
      <p>Yıllık hasılatı {tl0(HASILAT)}, işle ilgili gideri {tl0(GIDER)} olan ve Bağ-Kur'u en düşük tutardan indirimli ödeyen bir yazılımcı düşünelim. Kazancı {tl0(KAZANC)}.</p>
      <div className="card">
        <div className="row"><span><strong>A) Müşteriler yurt dışında, indirim şartları sağlanıyor</strong></span><span></span></div>
        <div className="row"><span>Hizmet ihracatı indirimi (%100)</span><span>-{tl0(KAZANC)}</span></div>
        <div className="row total"><span>Gelir vergisi</span><span>{tl0(0)}</span></div>
      </div>
      <div className="card">
        <div className="row"><span><strong>B) Müşteriler Türkiye'deki şirketler</strong></span><span></span></div>
        <div className="row"><span>Gelir vergisi ({Y} tarifesi)</span><span>{tl0(V_YURTICI)}</span></div>
        <div className="row"><span>Yıl içinde kesilen stopaj (%{VERGI.serbestMeslekStopaji * 100})</span><span>-{tl0(STOPAJ)}</span></div>
        <div className="row total"><span>{STOPAJ > V_YURTICI ? "İade veya mahsup hakkı" : "Mart'ta ödenecek"}</span><span>{tl0(Math.abs(STOPAJ - V_YURTICI))}</span></div>
      </div>
      <div className="card">
        <div className="row"><span><strong>C) B ile aynı, genç girişimci istisnasıyla</strong></span><span></span></div>
        <div className="row"><span>İstisna</span><span>-{tl0(VERGI.gencGirisimciIstisnasi)}</span></div>
        <div className="row"><span>Gelir vergisi</span><span>{tl0(V_GENC)}</span></div>
        <div className="row"><span>Yıl içinde kesilen stopaj</span><span>-{tl0(STOPAJ)}</span></div>
        <div className="row total"><span>İade veya mahsup hakkı</span><span>{tl0(STOPAJ - V_GENC)}</span></div>
      </div>
      <p>B durumunda kazanç 400.000 TL ile 1.000.000 TL arasında kaldığı için vergi şöyle bulunur: ilk 400.000 TL için 70.500 TL, kalan {tl0(KAZANC - 400000)} için %27'den {tl0((KAZANC - 400000) * 0.27)}, toplam {tl0(V_YURTICI)}. Stopaj brüt hasılat üzerinden kesildiği için bu yazılımcı yıl içinde gerçek vergisinden fazlasını ödemiş olur ve yıl sonunda fark iade edilir; bkz. <Link href="/rehber/stopaj-iadesi">stopaj iadesi</Link>. A ile B arasındaki fark, müşterinin nerede olduğunun vergide ne kadar belirleyici olduğunu gösteriyor.</p>

      <h2>Adım adım: şirketi açmadan önce</h2>
      <ol>
        <li><strong>Müşteri yapınızı yazın.</strong> Yurt dışı mı, yurt içi şirket mi, bireysel mi? Vergi, KDV ve stopaj buna göre değişir.</li>
        <li><strong>Yaşınızı ve daha önce mükellef olup olmadığınızı kontrol edin.</strong> Genç girişimci istisnası bunlara bağlı.</li>
        <li><strong>SGK durumunuzu netleştirin.</strong> Başka bir işte SGK'lıysanız Bağ-Kur'un nasıl işleyeceğini öğrenin.</li>
        <li><strong>Mali müşavirle görüşün.</strong> Faaliyet türünü (serbest meslek mi, ticari mi) birlikte belirleyin; belge türü buna bağlı. Bkz. <Link href="/rehber/fatura-mi-makbuz-mu">fatura mı makbuz mu</Link>.</li>
        <li><strong>Açılış zamanını seçin.</strong> Genç girişimci istisnası işe başlanan yıldan itibaren sayıldığı için yıl sonuna doğru açmak bir yılı kısa kullanmak demektir; zamanlamayı müşavirinizle konuşun.</li>
      </ol>

      <h2>Şahıs mı limited mi?</h2>
      <p>Başlangıçta şahıs şirketi neredeyse her zaman daha mantıklıdır: hızlı açılır, ucuzdur, kapanması kolaydır ve genç girişimci istisnası sadece şahıs şirketinde uygulanır. Limited şirket daha yüksek muhasebe maliyeti ve uzun tasfiye süreci getirir. Kâr yükseldiğinde ve para şirkette kalacaksa tablo değişebilir; karşılaştırmayı <Link href="/sahis-mi-limited-mi">şahıs mı limited mi</Link> sayfasında yapabilirsiniz.</p>

      <h2>Şirket açtıktan sonra ne değişir?</h2>
      <ul>
        <li><strong>Her ay:</strong> Bağ-Kur primi ve izleyen ayın 28'ine kadar KDV beyannamesi (hiç işlem olmasa da).</li>
        <li><strong>Üç ayda bir:</strong> geçici vergi beyannamesi, dönemi izleyen ikinci ayın 17'sine kadar; bkz. <Link href="/rehber/gecici-vergi-nedir">geçici vergi nedir</Link>.</li>
        <li><strong>Yılda bir:</strong> Mart ayında yıllık gelir vergisi beyannamesi; bkz. <Link href="/rehber/yillik-beyanname-adim-adim">yıllık beyanname adım adım</Link>.</li>
      </ul>

      <h2>Gider yazabilecekleriniz</h2>
      <p>İşle ilgili ve belgelendirilmiş harcamalar kazançtan düşülebilir: bilgisayar ve ekipman (amortismanla), yazılım ve bulut abonelikleri, internet, mali müşavir ücreti, ortak çalışma alanı kirası gibi. Ayrıntılar ve bir giderin vergiye etkisi için <Link href="/rehber/hangi-giderler-yazilabilir">hangi giderler yazılabilir</Link> yazısına bakın.</p>

      <h2>Yurt dışından gelen ödemeleri nasıl alırsınız?</h2>
      <p>Yurt dışındaki müşteriler genelde banka havalesiyle, Payoneer veya Wise gibi ödeme hizmetleriyle ya da Upwork gibi platformlar üzerinden öder. Hangi yolu seçerseniz seçin, iki kayıt önemlidir: müşterinin yurt dışında olduğunu gösteren belge (sözleşme, fatura bilgileri) ve paranın size ulaştığını gösteren dekont. Hizmet ihracatı indirimi ve KDV istisnası incelemede bu belgelerle desteklenir. Döviz cinsinden tahsilatları TL'ye çevirmek için <Link href="/doviz-fatura-tl-karsiligi">döviz faturası TL karşılığı</Link> aracını kullanabilirsiniz.</p>

      <SSS sorular={[
        { s: "Maaşlı çalışırken şahıs şirketi açabilir miyim?", c: "Evet. İş sözleşmenizde rekabet yasağı gibi bir kısıt yoksa, maaşlı çalışırken serbest meslek faaliyeti için mükellefiyet açabilirsiniz. İşyerinde SGK'lı olduğunuz için Bağ-Kur genellikle ödenmez; bunu SGK'dan teyit edin." },
        { s: "Hem yurt dışı hem yurt içi müşterim var, ne olur?", c: "Hizmet ihracatı indirimi sadece yurt dışına verilen hizmetlerden doğan kazanca uygulanır. Yurt içi müşterilerden gelen kazanç normal tarifeyle vergilendirilir. Bu yüzden iki tür geliri kayıtlarda ayrı tutmanız gerekir." },
        { s: "Genç girişimci istisnası ile hizmet ihracatı indirimi birlikte kullanılır mı?", c: "İkisi farklı düzenlemelerdir. Yurt içi kazancınız varsa genç girişimci istisnası o kısımda işe yarar. Kazancın tamamı hizmet ihracatı indirimiyle sıfırlanıyorsa istisnanın ayrıca bir etkisi kalmaz. Birlikte nasıl uygulanacağını müşavirinizle netleştirin." },
        { s: "Upwork'te çalışıyorum, müşteri yurt dışında sayılır mı?", c: <>Genelde müşteri, Upwork üzerindeki karşı taraftır ve profilindeki ülke bilgisi önemlidir. Belge ve kanıt düzeni için <Link href="/upwork-vergi-hesaplama">Upwork vergi hesaplama</Link> sayfasına bakın.</> },
        { s: "Şirketi kapatmak zor mu?", c: "Şahıs şirketinde işi bırakma bildirimi verilir ve son dönemin beyannameleri tamamlanır. Limited şirkete göre çok daha kısa ve ucuz bir süreçtir." },
        { s: "Açık kaynak projeme gelen bağışlar da gelir mi?", c: "Proje üzerinden düzenli olarak gelen bağış ve sponsorluklar, faaliyetinizle bağlantılıysa gelir olarak değerlendirilebilir. Nasıl sınıflandırılacağı duruma göre değişir; tutar düzenli hale geldiğinde müşavirinizle konuşun." },
      ]} />

      <Kaynaklar sayfa="rehberSirket" />
    </>
  );
}
