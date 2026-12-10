import Link from "next/link";
import Kaynaklar from "../../Kaynaklar";
import SSS from "../../SSS";
import { sayfa } from "../../../lib/seo";
import { VERGI, gelirVergisiHesapla } from "../../../lib/vergi";
import { tl } from "../../../lib/format";

const Y = VERGI.yil;
const B = VERGI.bagkur;
const sayi = (n) => n.toLocaleString("tr-TR");
const yuzde = (o) => "%" + (o * 100).toLocaleString("tr-TR", { maximumFractionDigits: 2 });

// Örnek: yıl içinde yurt dışı müşterilerden TL karşılığı 1.200.000 TL tahsil eden iki freelancer.
// Biri kapsamdaki bir hizmet (yazılım), diğeri kapsam dışı bir hizmet veriyor.
const ORNEK = (() => {
  const hasilat = 1200000;
  const gider = 100000; // platform komisyonu, transfer masrafı, ekipman
  const bagkur = B.altSinir * B.indirimliOran * 12;
  const kazanc = hasilat - gider - bagkur;
  const indirim = kazanc * VERGI.hizmetIhracatiIndirimi;
  const vergiKapsamda = gelirVergisiHesapla(kazanc - indirim).toplam;
  const vergiKapsamDisi = gelirVergisiHesapla(kazanc).toplam;
  return { hasilat, gider, bagkur, kazanc, indirim, vergiKapsamda, vergiKapsamDisi };
})();

export const metadata = sayfa({
  baslik: "Yurt Dışından Para Gelirse Vergi Ödenir mi?",
  aciklama: `Yurt dışı müşterilerden gelen ödemelerin vergisi, ${Y} hizmet ihracatı indirimi, KDV istisnası ve Wise, Payoneer gibi hesaplarda bekleyen paralar. Rakamlı örnek ve adım adım yapılacaklar.`,
  yol: "/rehber/yurt-disindan-gelen-para",
});

export default function Yazi() {
  return (
    <>
      <h1>Yurt dışından para gelirse vergi ödenir mi?</h1>
      <p className="lead">Evet, Türkiye'de yerleşikseniz kazancınız nerede doğarsa doğsun Türkiye'de beyana tabidir. Ama doğru işi doğru belgeyle yapıyorsanız ciddi bir avantaj var: {Y}'dan itibaren hizmet ihracatı kazancının {yuzde(VERGI.hizmetIhracatiIndirimi)}'ü vergiden indirilebiliyor.</p>

      <h2>Dünya geliri esası</h2>
      <p>Türkiye'de yerleşik gerçek kişiler tam mükelleftir ve hem yurt içinde hem yurt dışında elde ettikleri kazançların tamamı üzerinden vergilendirilir. Müşterinin yabancı olması, ödemenin dolar gelmesi veya paranın yurt dışında durması bu sonucu değiştirmez.</p>
      <p>Yurt dışındaki müşteri sizin adınıza Türkiye'de vergi kesmez. Yurt içindeki bir şirket serbest meslek ödemesinde %{VERGI.serbestMeslekStopaji * 100} stopaj keserken, yabancı müşteri tutarın tamamını size öder. Bu iyi görünür ama vergi ortadan kalkmaz; sadece ödeme zamanı geçici vergi dönemlerine ve yıllık beyannameye kayar. Elinize geçen paranın tamamını harcanabilir saymayın.</p>

      <h2>Para platformda beklerse ne olur?</h2>
      <p>Upwork, Payoneer veya benzeri bir hesapta bekleyen para “henüz kazanılmamış” sayılmaz. Serbest meslek kazancında tahsil esası geçerlidir ve tutarın tasarrufunuza geçmesi yeterlidir. Parayı Türkiye'ye hiç getirmemek de vergiyi ortadan kaldırmaz. Üstelik aşağıda anlatacağımız indirimin şartlarından biri, kazancın Türkiye'ye getirilmesidir; para dışarıda kalırsa avantajı kaybedersiniz.</p>

      <h2>Asıl avantaj: hizmet ihracatı indirimi</h2>
      <p>Yurt dışındaki müşterilere verilen yazılım, tasarım, mühendislik, mimarlık, veri işleme gibi kanunda sayılan hizmetlerden elde edilen kazançta indirim uygulanır. Bu oran 2026 yılından itibaren {yuzde(VERGI.hizmetIhracatiIndirimi)}'e çıkarılmıştır; yani şartları sağlayan kazanç için gelir vergisi doğmaz. Şartlar arasında müşterinin yurt dışında yerleşik olması, hizmetten yurt dışında yararlanılması ve kazancın beyanname tarihine kadar Türkiye'ye transfer edilmesi vardır. Hesaplama için <Link href="/hizmet-ihracati-vergi-indirimi">hizmet ihracatı indirimi</Link> sayfasına bakın.</p>

      <h2>Rakamlı örnek: aynı tahsilat, iki farklı sonuç</h2>
      <p>İki freelancer düşünelim. İkisi de {Y} içinde yurt dışındaki müşterilerden Türk lirası karşılığı {sayi(ORNEK.hasilat)} TL tahsil ediyor, {sayi(ORNEK.gider)} TL gider yazıyor ve Bağ-Kur primini alt sınırdan, zamanında ödüyor. Birincisi yazılım geliştiriyor (kapsamda), ikincisi sosyal medya ve reklam danışmanlığı yapıyor (genellikle kapsam dışı).</p>
      <div className="card">
        <div className="row"><span>Tahsilat (TL karşılığı)</span><span>{tl(ORNEK.hasilat)}</span></div>
        <div className="row"><span>Giderler</span><span>{tl(ORNEK.gider)}</span></div>
        <div className="row"><span>Bağ-Kur primi (12 ay, indirimli)</span><span>{tl(ORNEK.bagkur)}</span></div>
        <div className="row"><span>Kazanç</span><span>{tl(ORNEK.kazanc)}</span></div>
        <div className="row"><span>Yazılımcı: hizmet ihracatı indirimi</span><span>{tl(ORNEK.indirim)}</span></div>
        <div className="row total"><span>Yazılımcının gelir vergisi</span><span>{tl(ORNEK.vergiKapsamda)}</span></div>
        <div className="row total"><span>Danışmanın gelir vergisi (indirim yok)</span><span>{tl(ORNEK.vergiKapsamDisi)}</span></div>
      </div>
      <p>Aynı tahsilatta fark {tl(ORNEK.vergiKapsamDisi - ORNEK.vergiKapsamda)}. Bu yüzden ilk soru “para nereden geldi” değil, “hangi hizmeti verdim ve şartları sağlıyor muyum” olmalı. Örnekte başka indirim olmadığı ve kazancın tamamının bu işten geldiği varsayıldı; yurt içi müşterileriniz de varsa indirim sadece yurt dışı kısmına uygulanır.</p>

      <h2>Her iş kapsamda değil</h2>
      <p>Kanun hizmet türlerini tek tek sayar. Sosyal medya danışmanlığı, reklam ve pazarlama gibi hizmetler genellikle kapsam dışı değerlendirilir. Kapsam dışındaysanız kazancınız normal tarifeye göre vergilendirilir; bu durumda <Link href="/gelir-vergisi-hesaplama">gelir vergisi hesaplama</Link> aracını kullanabilirsiniz. Hem kapsamda hem kapsam dışı işler yapıyorsanız, belgelerinizi ve kayıtlarınızı iş türüne göre ayrı tutun; indirim tutarı ancak böyle doğru hesaplanır.</p>

      <h2>KDV tarafı</h2>
      <p>Yurt dışındaki müşteriye verilen ve münhasıran yurt dışında yararlanılan hizmetler, şartları sağlaması halinde hizmet ihracı kapsamında KDV'den istisnadır. Şartlar sağlanmıyorsa KDV hesaplanır. Gelir vergisi indirimi ile KDV istisnası ayrı düzenlemelerdir; biri diğerini otomatik getirmez. Ayrıntılar için <Link href="/rehber/hizmet-ihracati-kdv-istisnasi">hizmet ihracatında KDV istisnası</Link> yazısına bakın. KDV istisnası uygulasanız bile KDV beyannamesini her ay vermeye devam edersiniz.</p>

      <h2>Kur ve belge düzeni</h2>
      <p>Döviz olarak elde edilen hasılat, belgenin düzenlendiği tarihteki kur üzerinden Türk lirasına çevrilerek kayda alınır. Platform komisyonları ve transfer masrafları gider olarak dikkate alınabilir. Tutarı hızlıca çevirmek için <Link href="/doviz-fatura-tl-karsiligi">döviz fatura TL karşılığı</Link> aracını kullanabilirsiniz. Platform üzerinden çalışanlar için <Link href="/upwork-vergi-hesaplama">Upwork</Link> ve <Link href="/fiverr-vergi-hesaplama">Fiverr</Link> hesaplayıcıları bu kalemleri birlikte gösterir.</p>

      <h2>Adım adım: yurt dışından ödeme alırken yapılacaklar</h2>
      <ol>
        <li><strong>Mükellefiyetinizi açın.</strong> Düzenli iş alıyorsanız serbest meslek mükellefiyeti gerekir. Kimin şirket açması gerektiğini <Link href="/rehber/freelancer-vergi-oder-mi">freelancer vergi öder mi</Link> yazısında anlattık.</li>
        <li><strong>Hizmetinizin kapsamda olup olmadığını belirleyin.</strong> Yazılım, tasarım, mühendislik gibi sayılan işlerdeyseniz indirimden yararlanırsınız; emin değilseniz mali müşavirinize iş tanımınızı gösterin.</li>
        <li><strong>Her tahsilat için belge düzenleyin.</strong> Yabancı müşteriye de e-SMM ya da fatura kesilir. Belgede müşterinin yurt dışı adresi ve hizmetin açıklaması yer almalı. Nasıl kesileceğini <Link href="/rehber/e-smm-nasil-kesilir">e-SMM nasıl kesilir</Link> yazısında bulabilirsiniz.</li>
        <li><strong>Kuru belge tarihine göre çevirin.</strong> Belge döviz cinsinden olsa da kayıtlarınız Türk lirasıyla tutulur.</li>
        <li><strong>Parayı Türkiye'ye getirin ve dekontu saklayın.</strong> İndirim için kazancın beyanname tarihine kadar Türkiye'ye transfer edilmesi gerekir. Platformdan veya Wise, Payoneer gibi hesaplardan Türk bankasına geçişin dekontlarını dosyalayın.</li>
        <li><strong>Geçici vergiyi atlamayın.</strong> Stopaj kesilmediği için kapsam dışı kazançta vergi geçici vergi dönemlerinde ödenir. Dönemler ve tarihler için <Link href="/rehber/gecici-vergi-nedir">geçici vergi nedir</Link> yazısına bakın.</li>
        <li><strong>Yıllık beyannamede indirimi gösterin.</strong> Hizmet ihracatı indirimi beyanname üzerinden uygulanır; kendiliğinden işlemez. Süreci <Link href="/rehber/yillik-beyanname-adim-adim">yıllık beyanname adım adım</Link> yazısında anlattık.</li>
      </ol>

      <SSS sorular={[
        { s: "Wise veya Payoneer hesabındaki parayı Türkiye'ye getirmezsem ne olur?", c: "Kazanç yine vergilendirilir, çünkü tahsil ettiğiniz anda tasarrufunuza geçmiştir. Ayrıca hizmet ihracatı indiriminin şartlarından biri kazancın beyanname tarihine kadar Türkiye'ye getirilmesi olduğu için indirimi kaybedebilir ve normal tarifeden vergi ödersiniz." },
        { s: "Yabancı müşteri benden vergi keser mi?", c: "Türkiye'deki stopajı yalnızca Türkiye'deki ödeyiciler keser. Yurt dışındaki müşteri tutarın tamamını öder; vergi sizin beyanınızla ortaya çıkar. Bazı ülkeler kendi vergilerini kesebilir; bu durumda belgeleri saklayın ve mali müşavirinize gösterin." },
        { s: "Hizmet ihracatı indirimi varsa yine de beyanname verir miyim?", c: "Evet. İndirim beyanname üzerinden uygulanır. Vergi sıfır çıksa bile mükellefiyetiniz açık olduğu sürece yıllık beyanname ve geçici vergi beyannameleri verilir." },
        { s: "Hizmet ihracatında Bağ-Kur da ödenmez mi?", c: <>Ödenir. İndirim yalnızca gelir vergisini etkiler. Şahıs şirketiniz açık olduğu sürece Bağ-Kur primi ayrıca ödenir. Tutarlar için <Link href="/rehber/bag-kur-primi-2026">Bağ-Kur primi {Y}</Link> yazımıza bakın.</> },
        { s: "Aynı yıl hem yurt içi hem yurt dışı müşterim var, ne olur?", c: "İndirim sadece yurt dışındaki müşterilere verilen, kapsamdaki hizmetlerin kazancına uygulanır. Yurt içi müşterilerden elde edilen kazanç normal tarifeyle vergilendirilir ve bu ödemelerde müşteri %20 stopaj keser." },
        { s: "Ödeme dolar geldi, hangi tarihin kuru kullanılır?", c: "Kayıtlar belgenin düzenlendiği tarihteki kurla Türk lirasına çevrilir. Paranın hesabınıza geçtiği gün kur farklıysa ortaya çıkan fark ayrıca kayıtlara yansıtılır; bunu mali müşavirinizle netleştirin." },
      ]} />

      <Kaynaklar sayfa="rehberYurtdisi" />
    </>
  );
}
