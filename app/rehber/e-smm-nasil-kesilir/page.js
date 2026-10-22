import Link from "next/link";
import Kaynaklar from "../../Kaynaklar";
import { sayfa } from "../../../lib/seo";
import SSS from "../../SSS";
import { VERGI } from "../../../lib/vergi";
import { tl } from "../../../lib/format";

const ST = VERGI.serbestMeslekStopaji;
const KDV = VERGI.kdvGenelOrani;
const BRUT = 25000;
const NET_ANLASMA = 20000;
const NETTEN_BRUT = NET_ANLASMA / (1 - ST);

function Makbuz({ baslik, stopaj, kdv }) {
  const s = stopaj ? BRUT * ST : 0;
  const k = kdv ? BRUT * KDV : 0;
  return (
    <div className="card">
      <div className="row"><span><strong>{baslik}</strong></span><span></span></div>
      <div className="row"><span>Brüt ücret</span><span>{tl(BRUT)}</span></div>
      <div className="row"><span>Stopaj (%{ST * 100})</span><span>{stopaj ? "-" + tl(s) : "yok"}</span></div>
      <div className="row"><span>Net ücret</span><span>{tl(BRUT - s)}</span></div>
      <div className="row"><span>KDV (%{KDV * 100})</span><span>{kdv ? "+" + tl(k) : "istisna (302)"}</span></div>
      <div className="row total"><span>Tahsil edilen</span><span>{tl(BRUT - s + k)}</span></div>
    </div>
  );
}

export const metadata = sayfa({
  baslik: "e-Serbest Meslek Makbuzu (e-SMM) Nasıl Kesilir, Başvuru Nasıl Yapılır?",
  aciklama: "Elektronik serbest meslek makbuzu (e-SMM) nedir, başvurusu nasıl yapılır, nasıl kesilir? GİB portalı, özel entegratör, stopaj, KDV ve sık yapılan hatalar.",
  yol: "/rehber/e-smm-nasil-kesilir",
});

export default function Yazi() {
  return (
    <>
      <h1>e-Serbest meslek makbuzu (e-SMM) nasıl kesilir?</h1>
      <p className="lead">Elektronik serbest meslek makbuzu, kağıt makbuzun elektronik hâlidir. İçeriği ve hukuki sonucu aynıdır, sadece dijital ortamda düzenlenir. Bu yazıda başvurudan ilk makbuza kadar bütün adımları ve üç farklı müşteri için makbuzda hangi rakamların yazacağını anlattık.</p>

      <h2>e-SMM zorunlu mu?</h2>
      <p>Serbest meslek erbabı için e-SMM uygulaması zorunludur. Yeni mükellef olanların da faaliyete başladıktan sonra kanunda belirtilen süre içinde uygulamaya geçmesi gerekir. Süre ve kapsam zaman zaman değiştiği için güncel durumu GİB'den veya mali müşavirinizden teyit edin.</p>

      <h2>e-SMM başvurusu nasıl yapılır?</h2>
      <p>Önce bağlı olduğunuz vergi dairesinde serbest meslek mükellefiyetinin açılmış olması gerekir. Mükellefiyet açma adımlarını <Link href="/rehber/freelancer-vergi-oder-mi">freelancer vergi öder mi</Link> yazısında anlattık. Ardından e-SMM'yi kullanmanın üç yolu vardır:</p>
      <ul>
        <li><strong>GİB portalı:</strong> Gelir İdaresi Başkanlığı'nın ücretsiz sunduğu temel sistemdir. Ayda az sayıda makbuz kesenler için yeterlidir.</li>
        <li><strong>Özel entegratör:</strong> GİB'den izin almış yazılım firmaları üzerinden makbuz kesersiniz. Genellikle ücretlidir; tahsilat takibi, muhasebeye otomatik aktarım gibi ek özellikler sunar.</li>
        <li><strong>Doğrudan entegrasyon:</strong> Kendi yazılımınızı GİB sistemine bağlarsınız. Kendi müşteri panelini yazan yazılımcılar için anlamlı olabilir.</li>
      </ul>
      <p>Başvuru e-imza veya mali mühürle ya da İnteraktif Vergi Dairesi üzerinden yapılabilir. Başvuru onaylanıp aktivasyon tamamlandıktan sonra makbuz kesmeye başlarsınız. Ekranlar ve yöntemler zamanla değişebilir; güncel süreci GİB'den veya mali müşavirinizden teyit edin.</p>

      <h2>e-SMM ne zaman düzenlenir?</h2>
      <p>Serbest meslek makbuzunda tahsil esası geçerlidir: makbuz parayı aldığınız anda düzenlenir. İşi bitirmeniz tek başına makbuz kesmeyi gerektirmez; ödemeyi almanız gerekir. Ay sonunda tahsil edilmemiş işler o ayın kazancına girmez. Avans aldıysanız, avansı aldığınız gün o tutar için makbuz kesilir.</p>

      <h2>Makbuzda neler yer alır?</h2>
      <p>Tarih, sizin ve müşterinizin bilgileri (vergi numarası veya TC kimlik numarası), hizmetin açıklaması, brüt ücret, varsa stopaj, KDV ve tahsil edilen net tutar. Hizmet açıklamasını somut yazın: “Web sitesi geliştirme, Ekim ayı” gibi bir açıklama, “Hizmet bedeli”nden çok daha iyidir; yıllar sonra bir incelemede hangi işin karşılığı olduğu anlaşılır.</p>

      <h2>Üç müşteri, üç makbuz</h2>
      <p>Aynı {tl(BRUT)}'lik iş için müşterinin kim olduğuna göre makbuzdaki rakamlar değişir:</p>
      <Makbuz baslik="Müşteri Türkiye'deki bir şirket" stopaj kdv />
      <Makbuz baslik="Müşteri bireysel bir kişi" stopaj={false} kdv />
      <Makbuz baslik="Müşteri yurt dışında (hizmet ihracı)" stopaj={false} kdv={false} />
      <ul>
        <li><strong>Şirket müşteri:</strong> brüt ücret üzerinden %{ST * 100} stopaj keser ve sizin adınıza vergi dairesine öder. Bu, yıl sonunda vergiden düşülecek peşin vergidir.</li>
        <li><strong>Bireysel müşteri:</strong> stopaj kesmez. KDV yine eklenir.</li>
        <li><strong>Yurt dışı müşteri:</strong> stopaj kesmez. Hizmetten yurt dışında yararlanılıyorsa KDV Kanunu 11/1-a kapsamında KDV hesaplanmaz; makbuzda istisna türü olarak hizmet ihracatı seçilir, kodu 302'dir. Şartlar için <Link href="/rehber/hizmet-ihracati-kdv-istisnasi">yurt dışına hizmette KDV istisnası</Link> yazısına bakın.</li>
      </ul>

      <h2>Müşteriyle net anlaştıysanız: netten brüte</h2>
      <p>Bir şirketle “elime {tl(NET_ANLASMA)} geçsin” diye anlaştıysanız makbuza {tl(NET_ANLASMA)} yazamazsınız; şirket bunun üzerinden stopaj keser ve elinize daha az geçer. Brüt ücreti bulmak için net tutarı (1 − stopaj oranı) ile bölün:</p>
      <div className="card">
        <div className="row"><span>Anlaşılan net ücret</span><span>{tl(NET_ANLASMA)}</span></div>
        <div className="row"><span>Brüt ücret ({tl(NET_ANLASMA)} ÷ {(1 - ST).toLocaleString("tr-TR")})</span><span>{tl(NETTEN_BRUT)}</span></div>
        <div className="row"><span>Stopaj (%{ST * 100})</span><span>-{tl(NETTEN_BRUT * ST)}</span></div>
        <div className="row"><span>KDV (%{KDV * 100})</span><span>+{tl(NETTEN_BRUT * KDV)}</span></div>
        <div className="row total"><span>Şirketin ödeyeceği toplam</span><span>{tl(NETTEN_BRUT * (1 - ST + KDV))}</span></div>
      </div>
      <p>Bu hesabı her seferinde elle yapmak yerine <Link href="/serbest-meslek-makbuzu">serbest meslek makbuzu hesaplama</Link> aracındaki “Netten hesapla” seçeneğini kullanabilirsiniz.</p>

      <h2>Adım adım: e-SMM nasıl kesilir?</h2>
      <ol>
        <li><strong>Ödemenin geldiğini kontrol edin.</strong> Makbuz tahsilat anında kesilir; hesaba geçmeyen bir ödeme için makbuz kesmeyin.</li>
        <li><strong>Sisteme girin.</strong> GİB portalına veya entegratörünüzün paneline giriş yapıp yeni makbuz oluşturma bölümüne geçin.</li>
        <li><strong>Müşteri bilgilerini girin.</strong> Şirketse vergi numarası ve unvanı, bireyse TC kimlik numarası ve adı. Yurt dışındaki müşteri için ülke ve şirket bilgilerini yazın.</li>
        <li><strong>Hizmeti ve brüt ücreti yazın.</strong> Açıklamayı somut tutun; tutar her zaman brüt ücrettir.</li>
        <li><strong>Stopaj ve KDV seçeneklerini işaretleyin.</strong> Yukarıdaki üç örnekten hangisine uyduğunuza göre seçin. Yurt dışı müşteri için KDV istisnasını (302) seçin.</li>
        <li><strong>Kontrol edip onaylayın.</strong> Sistem tutarları hesaplar; tahsil edilen tutarın hesabınıza gelen tutarla tuttuğunu kontrol edin.</li>
        <li><strong>Müşteriye iletin ve kaydedin.</strong> Makbuz elektronik olarak iletilir. Stopajlı makbuzları ayrıca not edin; yıl sonunda beyannameye yazılacak stopaj listesi bunlardan oluşur.</li>
      </ol>

      <h2>Stopaj hangi durumda kesilir?</h2>
      <p>Karşı taraf vergi kesintisi yapmakla yükümlü bir şirket veya kurumsa brüt tutar üzerinden %{ST * 100} stopaj keser ve sizin adınıza vergi dairesine öder. Müşteriniz bireysel bir kişiyse stopaj kesilmez. Yurt dışındaki firmalar da Türkiye'de stopaj yapmaz. Kesilen stopajlar yıl sonunda gelir vergisinden düşülür; fazlası iade edilir. Bkz. <Link href="/rehber/stopaj-iadesi">stopaj iadesi</Link>.</p>

      <h2>Sık yapılan hatalar</h2>
      <ul>
        <li><strong>Net ve brütü karıştırmak:</strong> “10.000 TL” diye anlaşıp brüt mü net mi olduğunu konuşmamak, şirket müşterilerde elinize geçen tutarı %{ST * 100} değiştirir.</li>
        <li><strong>Tahsilattan önce makbuz kesmek:</strong> kazancı olduğundan erken beyan etmenize yol açar; ödeme hiç gelmezse düzeltme gerekir.</li>
        <li><strong>KDV'yi kendi geliriniz sanmak:</strong> o tutarı izleyen ayın 28'ine kadar beyan edip ödersiniz. Bkz. <Link href="/kdv-hesaplama">KDV hesaplama</Link>.</li>
        <li><strong>Yurt dışı müşteriye KDV'li makbuz kesmek:</strong> şartlar sağlanıyorsa istisna (302) seçilmelidir.</li>
        <li><strong>Yanlış makbuzu kendi başına iptal etmek:</strong> iptal ve düzeltme kuralları sisteme ve süreye göre değişir; hatalı bir makbuz kestiyseniz önce müşavirinize danışın.</li>
      </ul>

      <h2>Fatura mı makbuz mu?</h2>
      <p>Faaliyetiniz ticari kazanç kapsamındaysa makbuz değil fatura düzenlersiniz. Ayrımı <Link href="/rehber/fatura-mi-makbuz-mu">fatura mı makbuz mu</Link> yazısında anlattık.</p>

      <h2>Avans ve parça parça ödeme</h2>
      <p>Bir projenin bedeli birkaç parça halinde ödeniyorsa, her parça hesabınıza geçtiği gün o parça için ayrı makbuz kesilir. Örneğin bir şirketle toplam {tl(BRUT * 2)} brüt ücretle anlaştınız; yarısını işe başlarken avans olarak, yarısını teslimde alacaksınız. İlk {tl(BRUT)} geldiğinde ilk makbuzu, kalan {tl(BRUT)} geldiğinde ikinci makbuzu kesersiniz. İki makbuzda da stopaj ve KDV ayrı ayrı hesaplanır.</p>

      <SSS sorular={[
        { s: "Kağıt makbuz kesebilir miyim?", c: "Serbest meslek erbabı için e-SMM zorunludur. Kağıt makbuz ancak sistemin geçici olarak kullanılamadığı gibi istisnai durumlarda gündeme gelir; bu durumda ne yapılacağını müşavirinize sorun." },
        { s: "Aynı müşteriye ay içinde birkaç ödeme yaptıysa her biri için ayrı makbuz mu?", c: "Her tahsilat için makbuz düzenlenir. Ödemeler farklı günlerde geldiyse her biri için ayrı makbuz kesilir." },
        { s: "Platformlardan (Upwork, Fiverr) gelen ödemeler için makbuzu kime keserim?", c: <>Yurt dışındaki müşteri adına düzenlenir; stopaj olmaz. Çok sayıda küçük siparişte uygulanan yöntemleri <Link href="/fiverr-vergi-hesaplama">Fiverr</Link> ve <Link href="/upwork-vergi-hesaplama">Upwork</Link> sayfalarında anlattık.</> },
        { s: "Müşteri makbuzdaki stopajı kesmedi, ne olur?", c: "Şirket müşterinin stopajı kesip yatırması kendi sorumluluğudur. Tamamını size ödediyse durumu müşterinizle ve müşavirinizle konuşun; makbuzdaki rakamlarla yapılan ödeme uyuşmalıdır." },
        { s: "Makbuzları ne kadar süre saklamalıyım?", c: "Elektronik makbuzlar sistemde saklanır, ama kendi arşivinizde de tutmanız önerilir. Vergi incelemesinde istenebilecekleri için kanunda belirtilen süre boyunca saklayın." },
      ]} />

      <Kaynaklar sayfa="rehberEsmm" />
    </>
  );
}
