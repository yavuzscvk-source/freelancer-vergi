import Link from "next/link";
import Kaynaklar from "../../Kaynaklar";
import { sayfa } from "../../../lib/seo";
import SSS from "../../SSS";
import { VERGI, gelirVergisiHesapla } from "../../../lib/vergi";
import { tl } from "../../../lib/format";

const Y = VERGI.yil;
const ORAN = VERGI.gelirVergisiDilimleri[0].oran;
const tl0 = (n) => Math.round(n).toLocaleString("tr-TR") + " TL";

// Örnek 1: stopaj kesilmeyen freelancer, yılbaşından itibaren kümülatif kazanç
const DONEMLER = [
  ["1. dönem (Ocak–Mart)", 150000, "17 Mayıs"],
  ["2. dönem (Nisan–Haziran)", 330000, "17 Ağustos"],
  ["3. dönem (Temmuz–Eylül)", 520000, "17 Kasım"],
  ["4. dönem (Ekim–Aralık)", 700000, "ertesi yıl 17 Şubat"],
];
const SATIRLAR = DONEMLER.reduce((acc, [ad, kum, tarih]) => {
  const onceki = acc.length ? acc[acc.length - 1].hesaplanan : 0;
  const hesaplanan = kum * ORAN;
  return [...acc, { ad, kum, tarih, hesaplanan, odenecek: hesaplanan - onceki }];
}, []);
const TOPLAM_GECICI = SATIRLAR[SATIRLAR.length - 1].hesaplanan;
const YILLIK = gelirVergisiHesapla(700000).toplam;

// Örnek 2: şirketlere makbuz kesen, ilk çeyrek
const H2 = 150000;
const K2 = 100000;
const ST2 = H2 * VERGI.serbestMeslekStopaji;

export const metadata = sayfa({
  baslik: "Geçici Vergi Nedir, Ne Zaman Ödenir? (2026)",
  aciklama: "Serbest meslek erbabı ve şahıs şirketleri için geçici vergi: dönemler, beyan tarihleri, oran ve yıllık beyannamede mahsup.",
  yol: "/rehber/gecici-vergi-nedir",
});

export default function Yazi() {
  return (
    <>
      <h1>Geçici vergi nedir, ne zaman ödenir?</h1>
      <p className="lead">Geçici vergi ayrı bir vergi değil, yıllık gelir vergisinin peşin ödenen kısmıdır. Yıl içinde üç ayda bir ödenir, yıl sonunda hesaplanan vergiden düşülür. Bu yazıda kimlerin ödediğini, nasıl hesaplandığını ve stopaj kesilen freelancer'ların neden çoğu zaman hiç geçici vergi ödemediğini rakamlarla anlattık.</p>

      <h2>Kimler öder?</h2>
      <p>Gerçek usulde vergilendirilen ticari kazanç sahipleri, serbest meslek erbabı ve kurumlar vergisi mükellefleri geçici vergi beyannamesi verir. Yani şahıs şirketi açmış bir freelancer bu kapsamdadır. Sosyal içerik üreticiliği istisnası gibi beyanname gerektirmeyen durumlarda geçici vergi söz konusu olmaz; o kişilerin vergisi bankanın kestiği tutardır.</p>

      <h2>Dönemler ve tarihler</h2>
      <p>Geçici vergi üçer aylık dönemler halinde beyan edilir. Beyanname, dönemi izleyen ikinci ayın 17'sine kadar verilir; ödeme de aynı gün sonuna kadar yapılır. Dördüncü dönem geçici vergi bir süre uygulanmıyordu; 7566 sayılı Kanun ile yeniden getirildi. Böylece yılda dört geçici vergi beyannamesi verilir:</p>
      <div className="card">
        {SATIRLAR.map((r) => (
          <div className="row" key={r.ad}><span>{r.ad}</span><span>{r.tarih}</span></div>
        ))}
      </div>
      <p>Son gün resmî tatile veya hafta sonuna denk gelirse süre izleyen ilk iş gününe kayar. Bütün yılın takvimi için <Link href="/rehber/vergi-takvimi-2027">freelancer vergi takvimi 2027</Link> yazısına bakın.</p>

      <h2>Nasıl hesaplanır?</h2>
      <p>Geçici vergi her dönem yılbaşından o dönemin sonuna kadarki toplam (kümülatif) kazanç üzerinden hesaplanır. Gelir vergisi mükelleflerinde oran, gelir vergisi tarifesinin ilk dilimindeki orandır: %{ORAN * 100}. Hesaplanan tutardan önceki dönemlerde hesaplanan geçici vergiler ve o dönem kesilmiş stopajlar düşülür, yalnızca fark ödenir. Adım adım:</p>
      <ol>
        <li>Yılbaşından dönem sonuna kadar tahsil ettiğiniz brüt tutarları toplayın (KDV hariç).</li>
        <li>Aynı süredeki işle ilgili giderleri ve ödediğiniz Bağ-Kur primlerini düşün. Kalan, kümülatif kazançtır.</li>
        <li>Kümülatif kazancı %{ORAN * 100} ile çarpın.</li>
        <li>Bulduğunuz tutardan önceki dönemlerin geçici vergilerini ve yıl içinde kesilen stopajları düşün.</li>
        <li>Sonuç pozitifse o dönem ödeyeceğiniz geçici vergidir. Sıfır veya negatifse ödeme yoktur, ama beyanname yine verilir.</li>
      </ol>

      <h2>Örnek 1: stopaj kesilmeyen bir freelancer</h2>
      <p>Bireysel müşterilere çalışan, hizmet ihracatı indiriminden yararlanmayan bir freelancer düşünelim. Yıl içindeki kümülatif kazancı (giderler ve Bağ-Kur düşülmüş) aşağıdaki gibi olsun:</p>
      <div className="card">
        {SATIRLAR.map((r) => (
          <div className="row" key={r.ad}><span>{r.ad}: kümülatif kazanç {tl0(r.kum)}</span><span>{tl0(r.odenecek)}</span></div>
        ))}
        <div className="row total"><span>Yıl içinde ödenen geçici vergi toplamı</span><span>{tl0(TOPLAM_GECICI)}</span></div>
      </div>
      <p>Her dönemde önce kümülatif kazancın %{ORAN * 100}'i bulunur, sonra önceki dönemlerde hesaplanan tutar düşülür. Örneğin 2. dönemde {tl0(330000)} × %{ORAN * 100} = {tl0(330000 * ORAN)} hesaplanır; 1. dönemde {tl0(150000 * ORAN)} hesaplandığı için {tl0(330000 * ORAN - 150000 * ORAN)} ödenir.</p>
      <div className="card">
        <div className="row"><span>Yıllık kazanç</span><span>{tl0(700000)}</span></div>
        <div className="row"><span>Yıllık gelir vergisi ({Y} tarifesi)</span><span>{tl0(YILLIK)}</span></div>
        <div className="row"><span>Yıl içinde ödenen geçici vergiler</span><span>-{tl0(TOPLAM_GECICI)}</span></div>
        <div className="row total"><span>Mart'ta ödenecek fark</span><span>{tl0(YILLIK - TOPLAM_GECICI)}</span></div>
      </div>
      <p>Yıllık vergi tarifeye göre hesaplanır: ilk 400.000 TL için kümülatif vergi 70.500 TL, kalan 300.000 TL %27'den 81.000 TL; toplam {tl0(YILLIK)}. Geçici vergi hep %{ORAN * 100}'ten hesaplandığı için kazancı üst dilimlere çıkan freelancer'da yıl sonunda bir fark kalır. Bu farkı Mart'ta (ilk taksit) ve Temmuz'da (ikinci taksit) ödersiniz.</p>

      <h2>Örnek 2: stopaj kesilen bir freelancer</h2>
      <p>Bütün müşterileri Türkiye'deki şirketler olan bir freelancer'ın ilk çeyreği:</p>
      <div className="card">
        <div className="row"><span>1. dönem brüt hasılat</span><span>{tl0(H2)}</span></div>
        <div className="row"><span>Kümülatif kazanç (giderler düşülmüş)</span><span>{tl0(K2)}</span></div>
        <div className="row"><span>Hesaplanan geçici vergi (%{ORAN * 100})</span><span>{tl0(K2 * ORAN)}</span></div>
        <div className="row"><span>Şirketlerin kestiği stopaj (%{VERGI.serbestMeslekStopaji * 100})</span><span>-{tl0(ST2)}</span></div>
        <div className="row total"><span>Ödenecek geçici vergi</span><span>{tl0(Math.max(0, K2 * ORAN - ST2))}</span></div>
      </div>
      <p>Stopaj brüt hasılatın %{VERGI.serbestMeslekStopaji * 100}'si üzerinden, geçici vergi ise kazancın %{ORAN * 100}'i üzerinden hesaplandığı için stopaj çoğu zaman geçici vergiyi karşılar. Bu freelancer geçici vergi beyannamesini verir ama ödeme yapmaz. Yıl sonunda stopajın fazlası iade konusu olabilir; bkz. <Link href="/rehber/stopaj-iadesi">stopaj iadesi</Link>.</p>

      <h2>Yıl sonunda ne oluyor?</h2>
      <p>Yıl içinde ödenen geçici vergiler, Mart ayında verilen yıllık beyannamede hesaplanan vergiden mahsup edilir. Fazla ödeme yaptıysanız kalan tutar diğer vergi borçlarınıza mahsup edilebilir veya iade talep edilebilir. Yani geçici vergi ek bir yük değil, ödemenin öne alınmasıdır. Beyannamenin tamamını <Link href="/rehber/yillik-beyanname-adim-adim">yıllık beyanname adım adım</Link> yazısında anlattık.</p>

      <h2>Beyan edilip ödenmezse?</h2>
      <p>Tahakkuk ettirilip ödenmeyen geçici vergi yıllık beyannamede mahsup edilemez, terkin edilir; ancak gecikme zammı tahsil edilir. Yani beyan edip ödememek en kötü senaryodur: hem yıl sonunda o vergiyi tekrar ödersiniz hem de gecikme zammı çıkar. Nakit planınızı buna göre yapmak önemlidir.</p>

      <h2>Nakit planı için pratik öneri</h2>
      <p>Stopaj kesilmeyen bir freelancer'sanız her tahsilatın bir kısmını ayrı bir hesapta tutun. Ayıracağınız oran, kazancınızın hangi dilime girdiğine bağlı. Kendi rakamlarınızla görmek için <Link href="/gelir-vergisi-hesaplama">gelir vergisi hesaplama</Link> aracına yıllık tahmini kazancınızı yazın; çıkan vergiyi 12'ye bölmek aylık ayırmanız gereken tutar için iyi bir başlangıçtır. Aylık tabloyu <Link href="/net-gelir-hesaplama">net gelir hesaplama</Link> aracında da görebilirsiniz.</p>

      <h2>Geçici vergi beyannamesinde neler yazılır?</h2>
      <p>Beyanname, dönem sonuna kadarki kümülatif rakamlarla doldurulur. Serbest meslek erbabının beyannamesinde temel olarak şunlar yer alır: dönem içinde tahsil edilen hasılat, dönem içinde ödenen giderler ve Bağ-Kur primleri, varsa uygulanan istisna ve indirimler (genç girişimci istisnası, hizmet ihracatı indirimi gibi), önceki dönemlerde hesaplanan geçici vergiler ve dönem içinde kesilen stopajlar. Bu rakamların hepsi defterden gelir; bu yüzden geçici vergi beyannameleri de genelde mali müşavir tarafından hazırlanır.</p>
      <p>Sizin yapmanız gereken, dönem bitmeden önce o döneme ait bütün makbuzların kesilmiş, gider belgelerinin müşavire ulaşmış olmasıdır. Eksik bir gider belgesi o dönem fazla geçici vergi ödemenize yol açar; yıl sonunda düzelir ama bu arada para gereksiz yere elinizden çıkmış olur. Ayrıntı için <Link href="/rehber/hangi-giderler-yazilabilir">hangi giderler yazılabilir</Link> yazısına bakın.</p>

      <SSS sorular={[
        { s: "Hiç kazancım olmayan dönemde de geçici vergi beyannamesi verir miyim?", c: "Evet. Mükellefiyetiniz açıksa dönem zararla ya da sıfır kazançla kapansa bile beyanname verilir; sadece ödeme çıkmaz." },
        { s: "Geçici vergi oranı neden %15?", c: `Gelir vergisi mükelleflerinde geçici vergi, tarifenin ilk dilimindeki oranla hesaplanır. ${Y} tarifesinde bu oran %${ORAN * 100}'tir. Yıl sonunda ise kazancınız tarifenin bütün dilimlerine göre vergilendirilir.` },
        { s: "Genç girişimci istisnası geçici vergide de uygulanır mı?", c: <>İstisna yıllık kazanca uygulanır ve geçici vergi dönemlerinde de dikkate alınabilir. Uygulamayı müşavirinizle netleştirin; tutarı ve şartları <Link href="/genc-girisimci-istisnasi">genç girişimci istisnası</Link> sayfasında anlattık.</> },
        { s: "Hizmet ihracatı indirimi kullanıyorum, geçici vergi öder miyim?", c: <>Kazancınızın tamamı indirim kapsamındaysa geçici vergi de çıkmaz, ama beyanname verilir. Kapsam dışında kalan kazancınız varsa o kısım için hesaplanır. Ayrıntılar: <Link href="/hizmet-ihracati-vergi-indirimi">hizmet ihracatı indirimi</Link>.</> },
        { s: "Geçici vergiyi taksitle ödeyebilir miyim?", c: "Geçici vergi beyanname süresi içinde ödenir. Ödeyemiyorsanız gecikme zammı işler. Vergi dairesinden tecil istenebilir, ama bu da faizlidir ve şartları her durumda aynı değildir; müşavirinize danışın." },
        { s: "Geçici vergiyi fazla ödersem ne olur?", c: <>Yıl içinde ödediğiniz geçici vergiler yıllık vergiden fazla çıkarsa fark, başka vergi borçlarınıza mahsup edilir veya talep ederseniz iade edilir. Süreci <Link href="/rehber/stopaj-iadesi">stopaj iadesi</Link> yazısında anlattık; geçici vergide de mantık aynıdır.</> },
      ]} />

      <Kaynaklar sayfa="rehberGecici" />
    </>
  );
}
