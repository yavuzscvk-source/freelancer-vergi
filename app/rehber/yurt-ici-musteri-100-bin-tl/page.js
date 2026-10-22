import Link from "next/link";
import Kaynaklar from "../../Kaynaklar";
import SSS from "../../SSS";
import { sayfa } from "../../../lib/seo";
import { VERGI, gelirVergisiHesapla } from "../../../lib/vergi";
import { tl } from "../../../lib/format";

const Y = VERGI.yil;
const B = VERGI.bagkur;
const ST = VERGI.serbestMeslekStopaji;
const KDV = VERGI.kdvGenelOrani;
// Yuvarlanmış TL (kuruşsuz) gösterim
const tl0 = (n) => Math.round(n).toLocaleString("tr-TR") + " TL";

const IS = 100000;

// Yıl sonu örneği: bu büyüklükte 10 iş, 150.000 TL gider, en düşük indirimli Bağ-Kur
const YIL = (() => {
  const brut = IS * 10;
  const stopaj = brut * ST;
  const gider = 150000;
  const bagkur = B.altSinir * B.indirimliOran * 12;
  const matrah = brut - gider - bagkur;
  const vergi = gelirVergisiHesapla(matrah).toplam;
  const gencMatrah = Math.max(0, matrah - VERGI.gencGirisimciIstisnasi);
  const gencVergi = gelirVergisiHesapla(gencMatrah).toplam;
  return { brut, stopaj, gider, bagkur, matrah, vergi, gencMatrah, gencVergi };
})();

export const metadata = sayfa({
  baslik: "Türkiye'deki Müşteriye 100.000 TL'lik İş Yaptım, Elime Ne Geçer?",
  aciklama: "Yurt içi müşteriye kesilen 100.000 TL'lik serbest meslek makbuzunda stopaj, KDV ve yıl sonu vergisi nasıl işler? Adım adım örnek.",
  yol: "/rehber/yurt-ici-musteri-100-bin-tl",
});

export default function Yazi() {
  return (
    <>
      <h1>Türkiye'deki müşteriye 100.000 TL'lik iş yaptım, elime ne geçer?</h1>
      <p className="lead">Bu sorunun cevabı iki aşamada ortaya çıkıyor: makbuzu kestiğiniz an ve yıl sonunda beyanname verdiğiniz an. Arada da her ay KDV beyanı var. Üçünü de {Y} rakamlarıyla, sırayla anlattık.</p>

      <h2>Aşama 1: Makbuzu kestiğiniz an</h2>
      <p>Müşteriniz bir şirketse, makbuzdaki brüt tutar üzerinden %{ST * 100} stopaj keser ve bunu sizin adınıza vergi dairesine yatırır. KDV'yi ise size ayrıca öder. KDV sizin geliriniz değildir; ertesi ay beyan edip devlete ödersiniz.</p>
      <div className="card">
        <div className="row"><span>Brüt ücret</span><span>{tl(IS)}</span></div>
        <div className="row"><span>Stopaj (%{ST * 100}, şirket keser)</span><span>-{tl(IS * ST)}</span></div>
        <div className="row"><span>Net ücret</span><span>{tl(IS * (1 - ST))}</span></div>
        <div className="row"><span>KDV (%{KDV * 100}, şirket size öder)</span><span>+{tl(IS * KDV)}</span></div>
        <div className="row total"><span>Hesabınıza geçen</span><span>{tl(IS * (1 - ST + KDV))}</span></div>
      </div>
      <p>Hesabınıza {tl(IS * (1 - ST + KDV))} girer. Bunun {tl(IS * KDV)}'si KDV'dir ve size ait değildir. Gerçek ücretiniz {tl(IS)}; bunun {tl(IS * ST)}'sini vergi olarak peşin ödemiş durumdasınız. Stopajın oranı ile KDV'nin oranı aynı olduğu için hesaba geçen tutar ilk bakışta brüt ücretle aynı görünür; bu çok sık yapılan bir yanılgıdır. Tutarları kendi rakamlarınızla <Link href="/serbest-meslek-makbuzu">serbest meslek makbuzu hesaplama</Link> aracında görebilirsiniz.</p>

      <h2>Aşama 2: Ay sonu KDV beyanı</h2>
      <p>Makbuzu kestiğiniz ayı izleyen ayın 28'ine kadar KDV beyannamesi verirsiniz. Müşteriden tahsil ettiğiniz {tl(IS * KDV)} hesaplanan KDV olarak yazılır. Aynı ay iş için yaptığınız harcamalarda ödediğiniz KDV (örneğin bir yazılım aboneliğinin KDV'si) indirilecek KDV olarak düşülür, aradaki farkı ödersiniz. Bu yüzden KDV tutarını hesabınızda ayrı tutmak en güvenli yoldur. Mantığını <Link href="/rehber/hesaplanan-kdv-indirilecek-kdv">hesaplanan ve indirilecek KDV</Link> yazısında anlattık.</p>

      <h2>Aşama 3: Yıl sonu beyanname</h2>
      <p>Stopaj kesin vergi değildir. Yıl sonunda bütün kazancınız üzerinden gelir vergisi hesaplanır ve yıl içinde kesilen stopajlar bu vergiden düşülür. Kazancınız ve giderleriniz bu hesabı belirler; tek bir işe bakarak sonucu bilemezsiniz.</p>
      <p>Örnek: Yıl boyunca bu büyüklükte 10 iş yaptınız. Toplam brüt {tl0(YIL.brut)}, kesilen stopaj {tl0(YIL.stopaj)}. İşle ilgili giderleriniz {tl0(YIL.gider)}. Bağ-Kur'u alt sınırdan, zamanında ödeyerek indirimli ödüyorsunuz.</p>
      <div className="card">
        <div className="row"><span>Yıllık brüt hasılat</span><span>{tl0(YIL.brut)}</span></div>
        <div className="row"><span>İşle ilgili giderler</span><span>-{tl0(YIL.gider)}</span></div>
        <div className="row"><span>Bağ-Kur ({tl(B.altSinir * B.indirimliOran)} × 12)</span><span>-{tl0(YIL.bagkur)}</span></div>
        <div className="row"><span>Vergi matrahı</span><span>{tl0(YIL.matrah)}</span></div>
        <div className="row"><span>Hesaplanan gelir vergisi ({Y} tarifesi)</span><span>{tl0(YIL.vergi)}</span></div>
        <div className="row"><span>Yıl içinde kesilen stopaj</span><span>-{tl0(YIL.stopaj)}</span></div>
        <div className="row total"><span>İade veya mahsup hakkı</span><span>{tl0(YIL.stopaj - YIL.vergi)}</span></div>
      </div>
      <p>Hesaplanan vergi şöyle bulunuyor: matrahın ilk 400.000 TL'lik kısmı için kümülatif vergi 70.500 TL. Kalan {tl0(YIL.matrah - 400000)} %27'lik dilime girer ve {tl0((YIL.matrah - 400000) * 0.27)} eder. Toplam {tl0(YIL.vergi)}. Yıl içinde {tl0(YIL.stopaj)} stopaj ödendiği için {tl0(YIL.stopaj - YIL.vergi)} fazla vergi ödenmiş olur. Bu tutar başka vergi borçlarınıza mahsup edilebilir ya da iade istenebilir; nasıl yapılacağını <Link href="/rehber/stopaj-iadesi">stopaj iadesi</Link> yazısında anlattık.</p>

      <h2>Aynı yıl, farklı durumlar</h2>
      <div className="card">
        <div className="row"><span><strong>Genç girişimci istisnasıyla</strong></span><span></span></div>
        <div className="row"><span>Matrah (istisna {tl0(VERGI.gencGirisimciIstisnasi)} düşülmüş)</span><span>{tl0(YIL.gencMatrah)}</span></div>
        <div className="row"><span>Hesaplanan gelir vergisi</span><span>{tl0(YIL.gencVergi)}</span></div>
        <div className="row total"><span>İade veya mahsup hakkı</span><span>{tl0(YIL.stopaj - YIL.gencVergi)}</span></div>
      </div>
      <div className="card">
        <div className="row"><span><strong>Müşterilerin hepsi bireysel (stopaj yok)</strong></span><span></span></div>
        <div className="row"><span>Hesaplanan gelir vergisi</span><span>{tl0(YIL.vergi)}</span></div>
        <div className="row"><span>Yıl içinde kesilen stopaj</span><span>{tl0(0)}</span></div>
        <div className="row total"><span>Yıl içinde geçici vergi + Mart'ta ödenecek toplam</span><span>{tl0(YIL.vergi)}</span></div>
      </div>
      <p>Genç girişimci istisnası, şartları sağlayan ve ilk kez şahıs şirketi açan kişiler için üç yıl boyunca uygulanır; ayrıntılar <Link href="/genc-girisimci-istisnasi">genç girişimci istisnası</Link> sayfasında. Müşterileri bireysel olan bir freelancer'da ise peşin ödenmiş bir vergi olmadığından yükün tamamı yıl içindeki geçici vergilere ve Mart'a kalır. Nakit planı bu yüzden önemlidir; bkz. <Link href="/rehber/gecici-vergi-nedir">geçici vergi nedir</Link>.</p>

      <h2>Adım adım: bir iş için yapmanız gerekenler</h2>
      <ol>
        <li><strong>Brüt mü net mi anlaşın.</strong> Müşteriyle konuşurken tutarın brüt mü, net mi, KDV dahil mi olduğunu yazılı olarak netleştirin.</li>
        <li><strong>Ödemeyi alınca makbuz kesin.</strong> Serbest meslek makbuzu tahsilat anında düzenlenir; iş bitti diye değil, para geldi diye kesilir. Nasıl kesileceğini <Link href="/rehber/e-smm-nasil-kesilir">e-SMM nasıl kesilir</Link> yazısında anlattık.</li>
        <li><strong>KDV'yi ayırın.</strong> Hesaba geçen paranın KDV kısmını ayrı bir hesapta tutun; ertesi ayın 28'ine kadar beyan edip ödersiniz.</li>
        <li><strong>Stopajı kaydedin.</strong> Makbuzdaki stopaj satırını not edin. Yıl sonunda beyannameye yazılacak stopaj listesi bu kayıtlardan oluşur.</li>
        <li><strong>Gider belgelerini saklayın.</strong> Yıl sonunda matrahı düşüren her harcamanın belgesi gerekir; bkz. <Link href="/rehber/hangi-giderler-yazilabilir">hangi giderler yazılabilir</Link>.</li>
      </ol>

      <h2>Yurt dışı müşteriden farkı</h2>
      <p>Yurt dışındaki bir şirket Türkiye'de stopaj kesmez. Hizmetten yurt dışında yararlanılıyorsa KDV de hesaplanmaz. Yazılım, tasarım gibi kanunda sayılan hizmetlerde kazancın tamamı hizmet ihracatı indirimiyle vergiden düşülebilir. Aynı büyüklükteki iş için yurt dışı müşteri vergi açısından genellikle daha avantajlıdır; ayrıntı için <Link href="/rehber/yurt-disindan-gelen-para">yurt dışından gelen para</Link> yazısına bakın.</p>

      <h2>Yıl içinde nakit akışı</h2>
      <p>Örnekteki freelancer yıl boyunca her işte brüt ücretin %{ST * 100}'si kadar vergiyi peşin ödüyor, ama gerçek vergisi bundan az çıkıyor. Bu, yıl içinde elinize daha az para geçmesi, farkın ise ancak beyannameden sonra geri gelmesi demektir. İade süreci vergi dairesinin kontrollerine bağlı olduğu için birkaç hafta ile birkaç ay arasında sürebilir. Nakit planınızı yaparken bu tutarı hemen kullanılabilir para gibi saymayın; geldiğinde ek bir kazanç olarak görün.</p>

      <h2>Sık yapılan hatalar</h2>
      <ul>
        <li><strong>Hesaba geçen parayı gelir sanmak:</strong> Şirket müşteride hesaba geçen tutar, stopaj ve KDV birbirini götürdüğü için brüt ücrete eşit görünür. Oysa içinde ertesi ay ödeyeceğiniz KDV vardır.</li>
        <li><strong>Stopajları takip etmemek:</strong> Yıl boyunca on farklı müşteriden stopaj kesildiyse, beyannamede hepsinin listelenmesi gerekir. Kaydı yıl içinde tutmazsanız Mart'ta makbuzları tek tek aramak zorunda kalırsınız; eksik yazılan stopaj iade edilmez.</li>
        <li><strong>Brüt-net konuşmamak:</strong> Müşteri “100.000 TL” derken netten bahsediyor olabilir. Netten anlaşılan bir işte brüt ücret daha yüksektir ve makbuz brüt üzerinden kesilir.</li>
        <li><strong>Geçici vergiyi gözden kaçırmak:</strong> Stopajlı çalışan biri çoğu zaman geçici vergi ödemez, ama bireysel müşterileri de varsa durum değişebilir. Dönem sonlarında müşavirinizle kontrol edin.</li>
      </ul>

      <SSS sorular={[
        { s: "Hesabıma 100.000 TL geçti, hepsi benim mi?", c: <>Hayır. Bunun {tl(IS * KDV)}'si KDV'dir ve ertesi ay beyan edip ödersiniz. Sizin ücretiniz {tl(IS)}; bunun {tl(IS * ST)}'si stopaj olarak zaten vergi dairesine ödenmiştir.</> },
        { s: "Stopaj kesildiyse yıl sonunda yine vergi öder miyim?", c: "Duruma göre. Yıllık hesaplanan vergi kesilen stopajdan fazlaysa farkı ödersiniz, azsa fazlası iade veya mahsup edilir. Gideri olan ve alt dilimlerde kalan serbest meslek erbabında çoğu zaman iade çıkar." },
        { s: "Müşteri stopajı kesip vergi dairesine yatırmazsa ne olur?", c: "Stopajı beyan edip ödemek müşterinin sorumluluğudur. Yine de makbuzlarınızı ve ödeme dekontlarınızı saklayın; vergi dairesi iade sırasında stopajın gerçekten beyan edildiğini kontrol eder ve sorun varsa iade gecikebilir." },
        { s: "Bireysel müşteriye de KDV eklemem gerekir mi?", c: "Evet. KDV müşterinin şirket ya da birey olmasına bağlı değildir; istisna kapsamında değilseniz KDV hesaplanır. Bireysel müşteride sadece stopaj kesilmez." },
        { s: "İş Aralık'ta bitti ama ödeme Ocak'ta geldi, hangi yılın geliri?", c: "Serbest meslek kazancında tahsil esası geçerlidir. Ödeme Ocak'ta geldiyse makbuz Ocak'ta kesilir ve gelir ertesi yılın geliridir." },
        { s: "Müşteri ödemeyi geciktirirse makbuzu ne zaman keserim?", c: "Ödeme hesabınıza geçtiği gün. İş teslim edildi ama para gelmediyse henüz makbuz kesilmez; gelir de doğmamış sayılır. Ödeme parça parça gelirse her parça için ayrı makbuz kesilir." },
      ]} />

      <p>Yıllık tabloyu kendi rakamlarınızla görmek için <Link href="/net-gelir-hesaplama">net gelir hesaplama</Link> ve <Link href="/gelir-vergisi-hesaplama">gelir vergisi hesaplama</Link> araçlarını kullanın.</p>

      <Kaynaklar sayfa="rehberYurtIci" />
    </>
  );
}
