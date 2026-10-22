import Link from "next/link";
import Kaynaklar from "../../Kaynaklar";
import { sayfa } from "../../../lib/seo";
import SSS from "../../SSS";
import { VERGI, gelirVergisiHesapla } from "../../../lib/vergi";
import { tl } from "../../../lib/format";

const Y = VERGI.yil;
const B = VERGI.bagkur;
const KDV = VERGI.kdvGenelOrani;
const tl0 = (n) => Math.round(n).toLocaleString("tr-TR") + " TL";

// Örnek: aynı freelancer, belgeli gider yok / 100.000 TL belgeli gider
const HASILAT = 800000;
const BAGKUR = B.altSinir * B.indirimliOran * 12;
const GIDER = 100000;
const VERGI_A = gelirVergisiHesapla(HASILAT - BAGKUR).toplam;
const VERGI_B = gelirVergisiHesapla(HASILAT - BAGKUR - GIDER).toplam;

// KDV dahil 12.000 TL'lik bir abonelik faturası
const FATURA = 12000;
const NET = FATURA / (1 + KDV);

const LISTE = [
  ["Mali müşavir ücreti", "Gider yazılır"],
  ["İşle ilgili yazılım ve bulut abonelikleri", "Gider yazılır"],
  ["Platform komisyonları, banka ve para çekme masrafları", "Gider yazılır"],
  ["Mesleki kitap, kurs, eğitim", "Gider yazılır (işle ilgisi kurulabiliyorsa)"],
  ["Ortak çalışma alanı veya işyeri kirası", "Gider yazılır"],
  ["İnternet ve telefon", "Kısmen (iş ve kişisel kullanım ayrımı gerekir)"],
  ["Bilgisayar, kamera, mikrofon", "Amortismanla yıllara yayılır"],
  ["Evde çalışma: kira, ısınma, elektrik", "Kısmen, şartlara bağlı"],
  ["Araç giderleri", "Kanuni sınırlar var, dikkat"],
  ["Günlük yemek, giyim, kişisel harcamalar", "Gider yazılmaz"],
  ["Vergi cezaları ve gecikme zamları", "Gider yazılmaz"],
];

export const metadata = sayfa({
  baslik: "Freelancer Hangi Harcamaları Gider Yazabilir?",
  aciklama: "Serbest meslek erbabı için gider yazma kuralları: bilgisayar, internet, yazılım, ofis, ulaşım ve belgelendirme şartları.",
  yol: "/rehber/hangi-giderler-yazilabilir",
});

export default function Yazi() {
  return (
    <>
      <h1>Freelancer hangi harcamaları gider yazabilir?</h1>
      <p className="lead">Gider yazmak vergi kaçırmak değildir; kazancı doğru hesaplamaktır. Belgeli ve işle ilgili her harcama vergi matrahınızı düşürür. Bu yazıda neyin gider yazılabileceğini, neyin yazılamayacağını ve bir giderin vergiye etkisini rakamlarla anlattık.</p>

      <h2>Temel kural: üç şart</h2>
      <p>Bir harcamanın serbest meslek kazancından düşülebilmesi için üç şartı birlikte sağlaması gerekir:</p>
      <ol>
        <li><strong>İşle ilgili olmalı.</strong> Harcama, kazancı elde etmek ve işi sürdürmek için yapılmış olmalı. Kişisel ihtiyaç için yapılan harcama, iş için de kullanılsa tartışmalı hale gelir.</li>
        <li><strong>Belgelenmeli.</strong> Adınıza düzenlenmiş fatura, makbuz veya benzeri bir belge olmalı. Belgesiz harcama, gerçekten yapılmış olsa bile gider yazılamaz.</li>
        <li><strong>Ödenmiş olmalı.</strong> Serbest meslek kazancında tahsil esası gibi gider tarafında da ödeme esası vardır: faturası alınmış ama ödenmemiş bir harcama o yılın gideri sayılmaz.</li>
      </ol>

      <h2>Hangi harcama ne kadar yazılır?</h2>
      <div className="card">
        {LISTE.map(([ad, durum]) => (
          <div className="row" key={ad}><span>{ad}</span><span style={{ whiteSpace: "normal", flexShrink: 1, maxWidth: "48%" }}>{durum}</span></div>
        ))}
      </div>
      <p>Tablo genel bir yol göstericidir. Sınırda kalan kalemlerde (internet, telefon, ev, araç) iş ve kişisel kullanımın nasıl ayrılacağını mali müşavirinizle baştan belirleyin ve her yıl aynı yöntemi uygulayın.</p>

      <h2>Bir giderin vergiye etkisi: örnek</h2>
      <p>Yıllık hasılatı {tl0(HASILAT)} olan, Bağ-Kur'u en düşük tutardan indirimli ödeyen bir freelancer düşünelim. Yıl içinde {tl0(GIDER)} tutarında işle ilgili harcama yapmış. Bu harcamaları belgeleyip gider yazdığında ve yazmadığında ödeyeceği vergi:</p>
      <div className="card">
        <div className="row"><span>Hasılat</span><span>{tl0(HASILAT)}</span></div>
        <div className="row"><span>Bağ-Kur ({Y}, 12 ay)</span><span>-{tl0(BAGKUR)}</span></div>
        <div className="row"><span>Gider yazılmazsa matrah</span><span>{tl0(HASILAT - BAGKUR)}</span></div>
        <div className="row"><span>Gider yazılmazsa gelir vergisi</span><span>{tl0(VERGI_A)}</span></div>
        <div className="row"><span>Gider yazılırsa matrah</span><span>{tl0(HASILAT - BAGKUR - GIDER)}</span></div>
        <div className="row"><span>Gider yazılırsa gelir vergisi</span><span>{tl0(VERGI_B)}</span></div>
        <div className="row total"><span>Fark</span><span>{tl0(VERGI_A - VERGI_B)}</span></div>
      </div>
      <p>Matrah her iki durumda da {Y} tarifesinin %27'lik diliminde (400.000 TL ile 1.000.000 TL arası) kalıyor. Bu yüzden belgelenen her 100 TL'lik gider, vergiyi 27 TL azaltıyor. Kazancınız hangi dilimdeyse, bir giderin size kazandırdığı vergi o dilimin oranıyla sınırlıdır. Yani gider yazmak harcamayı bedavaya getirmez; sadece vergisini düşürür. Kendi rakamlarınızla <Link href="/gelir-vergisi-hesaplama">gelir vergisi hesaplama</Link> aracında deneyebilirsiniz.</p>

      <h2>KDV'li faturada gider ne kadar?</h2>
      <p>KDV mükellefiyseniz, aldığınız faturadaki KDV gider yazılmaz; indirilecek KDV olarak aylık KDV beyannamesinde düşülür. Gider yazılan tutar KDV hariç tutardır.</p>
      <div className="card">
        <div className="row"><span>Yazılım aboneliği faturası (KDV dahil)</span><span>{tl0(FATURA)}</span></div>
        <div className="row"><span>Gider yazılan tutar (KDV hariç)</span><span>{tl0(NET)}</span></div>
        <div className="row total"><span>İndirilecek KDV (%{KDV * 100})</span><span>{tl0(FATURA - NET)}</span></div>
      </div>
      <p>Aynı tutarı hem gider hem indirilecek KDV olarak yazmak, en sık yapılan hatalardan biridir. KDV'nin mantığını <Link href="/rehber/hesaplanan-kdv-indirilecek-kdv">hesaplanan ve indirilecek KDV</Link> yazısında anlattık.</p>

      <h2>Bilgisayar ve ekipman</h2>
      <p>Bilgisayar, kamera, mikrofon gibi birkaç yıl kullanılacak ekipman, alındığı yıl tek seferde gider yazılmaz; amortisman yoluyla faydalı ömrüne yayılarak her yıl bir kısmı gider yazılır. Belirli bir tutarın altında kalan küçük demirbaşlar ise doğrudan gider yazılabilir. Bu tutar her yıl güncellenir; alım yapmadan önce mali müşavirinize danışın.</p>

      <h2>Evden çalışıyorsanız</h2>
      <p>Evinizi aynı zamanda işyeri olarak kullanıyorsanız kira, ısınma, elektrik gibi giderlerin bir kısmı dikkate alınabilir. Bunun için evin işyeri olarak bildirilmiş olması ve iş ile kişisel kullanımın makul biçimde ayrılması gerekir. Oranlar kanunda tek bir rakamla belirlenmiş değildir ve uygulama duruma göre değişir; mutlaka mali müşavirinizle konuşun.</p>

      <h2>Araç giderleri</h2>
      <p>İşletmeye kayıtlı araçlarda yakıt, bakım ve amortisman için kanunda sınırlar ve oranlar vardır, bunlar her yıl güncellenir. Kişisel aracın işle ilgili kullanımı tartışmalı bir alandır. Araç almadan ya da aracı işletmeye kaydetmeden önce sonuçlarını müşavirinizle hesaplayın.</p>

      <h2>Yurt dışından alınan hizmetler</h2>
      <p>Freelancer'ların çoğu yazılım aboneliğini ya da bulut hizmetini yurt dışındaki şirketlerden alır. Bu şirketlerin düzenlediği fatura (invoice) gider belgesi olarak kullanılabilir. Yurt dışından alınan hizmetlerde KDV'yi sizin hesaplayıp beyan etmeniz (sorumlu sıfatıyla KDV) gerekebilir; bu tutar da şartlarıyla indirilebilir. Uygulama ayrıntılı olduğu için müşavirinizle netleştirin.</p>

      <h2>Adım adım: giderleri kaybetmemek için</h2>
      <ol>
        <li><strong>Her alışverişte belgeyi adınıza aldırın.</strong> Fatura üzerinde vergi numaranızın ya da TC kimlik numaranızın olması gerekir.</li>
        <li><strong>Belgeleri her ay toplayın.</strong> e-Fatura ve e-Arşiv faturalar e-posta ile gelir; yurt dışı faturaları platformların hesap sayfasından indirin.</li>
        <li><strong>Ay sonunda müşavire gönderin.</strong> KDV beyannamesi izleyen ayın 28'ine kadar verildiği için belgeler ay başında hazır olmalı.</li>
        <li><strong>Ödeme kanıtını saklayın.</strong> Kart ekstresi veya banka dekontu, harcamanın ödendiğini gösterir.</li>
        <li><strong>Belgeleri arşivleyin.</strong> Vergi incelemesinde istenebilecekleri için kanunda belirtilen süre boyunca saklayın.</li>
      </ol>

      <h2>Bağ-Kur primleri</h2>
      <p>Ödediğiniz Bağ-Kur primleri, ödenmiş olmak şartıyla kazançtan düşülür. {Y} yılında en düşük prim, zamanında ödeyenler için aylık {tl(B.altSinir * B.indirimliOran)}'dir; ayrıntı için <Link href="/rehber/bag-kur-primi-2026">Bağ-Kur primi {Y}</Link> yazısına bakın. Şahıs şirketinin aylık toplam sabit maliyetini <Link href="/sahis-sirketi-maliyeti">şahıs şirketi maliyeti</Link> aracında görebilirsiniz.</p>

      <h2>Sık yapılan hatalar</h2>
      <ul>
        <li><strong>Faturayı şahsi adına aldırmamak:</strong> Market veya mağaza kasasında “fatura ister misiniz” sorusuna hayır demek, işle ilgili bir harcamayı belgesiz bırakır. İşle ilgili alışverişlerde her seferinde adınıza fatura isteyin.</li>
        <li><strong>Yıl sonuna yığmak:</strong> Vergiyi azaltmak için Aralık'ta gereksiz ekipman almak, sadece o dilimin oranı kadar tasarruf sağlar. 100 TL harcayıp 27 TL vergi kazanmak, 73 TL'yi yine sizin cebinizden çıkarır.</li>
        <li><strong>Aynı gideri iki kez yazmak:</strong> Platform komisyonunu hem hasılattan düşüp hem de ayrıca gider yazmak sık görülür. Hasılatı brüt mü net mi yazdığınıza göre komisyon ya gider olur ya da hiç yazılmaz.</li>
        <li><strong>Kişisel harcamaları karıştırmak:</strong> Aile tatili, günlük yemek, kişisel giyim gibi harcamalar incelemede kolayca reddedilir ve ceza riskini artırır.</li>
        <li><strong>Ödeme kanıtını saklamamak:</strong> Serbest meslek kazancında gider, ödendiği yıla aittir. Kart ekstresi veya dekont yoksa ödemenin hangi yıl yapıldığını göstermek zorlaşır.</li>
      </ul>

      <SSS sorular={[
        { s: "Faturası olmayan bir harcamayı gider yazabilir miyim?", c: "Hayır. Gider yazmak için belge şarttır. Belgesiz bir harcama, gerçekten yapılmış olsa bile kazançtan düşülmez." },
        { s: "Telefon faturamın tamamını gider yazabilir miyim?", c: "Telefonu hem işte hem özel hayatta kullanıyorsanız tamamını yazmak tartışmalı olur. Makul bir iş payı belirleyin ve bunu müşavirinizle kararlaştırın." },
        { s: "Bilgisayarı aldığım yıl tamamen gider yazamaz mıyım?", c: "Belirli bir tutarın üzerindeki ekipman amortisman yoluyla birkaç yıla yayılarak gider yazılır. Sınır her yıl güncellenir; alımdan önce müşavirinize sorun." },
        { s: "Müşteriyle yediğim yemek gider olur mu?", c: "İşle doğrudan ilgisi kurulabilen ağırlama giderleri belgelenmek şartıyla dikkate alınabilir. Günlük kendi yemeğiniz ise kişisel harcamadır ve gider yazılmaz." },
        { s: "Genç girişimci istisnasından yararlanıyorsam gider yazmanın bir anlamı var mı?", c: <>Var. İstisna kazancın belirli bir kısmına uygulanır; giderler kazancı düşürdüğü için istisna sonrası kalan vergilendirilebilir tutarı da azaltır. Hesap için <Link href="/genc-girisimci-istisnasi">genç girişimci istisnası</Link> aracına bakın.</> },
      ]} />

      <p>Giderlerin aylık net gelirinize etkisini <Link href="/net-gelir-hesaplama">net gelir hesaplama</Link> aracında görebilirsiniz.</p>

      <Kaynaklar sayfa="rehberGider" />
    </>
  );
}
