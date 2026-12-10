import Link from "next/link";
import Kaynaklar from "../../Kaynaklar";
import SSS from "../../SSS";
import { sayfa } from "../../../lib/seo";
import { VERGI, gelirVergisiHesapla } from "../../../lib/vergi";
import { tl } from "../../../lib/format";

const B = VERGI.bagkur;
const Y = VERGI.yil;
const sayi = (n) => n.toLocaleString("tr-TR");
const yuzde = (o) => "%" + (o * 100).toLocaleString("tr-TR", { maximumFractionDigits: 2 });

// Alt sınırdan ödeyen bir freelancer'ın yıllık prim yükü
const AYLIK_INDIRIMLI = B.altSinir * B.indirimliOran;
const AYLIK_INDIRIMSIZ = B.altSinir * B.oran;
const AYLIK_FARK = AYLIK_INDIRIMSIZ - AYLIK_INDIRIMLI;

// Örnek: prim öncesi kazancı 600.000 TL olan freelancer, primin vergi etkisi
const ORNEK = (() => {
  const kazanc = 600000;
  const yillikPrim = AYLIK_INDIRIMLI * 12;
  const vergiPrimsiz = gelirVergisiHesapla(kazanc).toplam;
  const vergiPrimli = gelirVergisiHesapla(kazanc - yillikPrim).toplam;
  const tasarruf = vergiPrimsiz - vergiPrimli;
  return { kazanc, yillikPrim, vergiPrimsiz, vergiPrimli, tasarruf, netMaliyet: yillikPrim - tasarruf };
})();

// Örnek: 12 ayın 2'sinde geç ödeme
const GEC_AY = 2;
const GECIKMELI_YIL = AYLIK_INDIRIMLI * (12 - GEC_AY) + AYLIK_INDIRIMSIZ * GEC_AY;

export const metadata = sayfa({
  baslik: `Bağ-Kur Primi ${Y}: En Düşük ve En Yüksek Aylık Prim, 5 Puan İndirim`,
  aciklama: `${Y} Bağ-Kur (4/b) primi ne kadar? Şahıs şirketi açan freelancer için aylık ve yıllık prim, 5 puanlık indirimin şartları, primin vergiye etkisi, rakamlı örnek ve sık sorulan sorular.`,
  yol: "/rehber/bag-kur-primi-2026",
});

export default function Yazi() {
  return (
    <>
      <h1>Bağ-Kur primi {Y}: freelancer ne kadar öder?</h1>
      <p className="lead">Şahıs şirketi açtığınız gün Bağ-Kur'lu olursunuz. {Y}'da en düşük aylık prim, indirimle {tl(AYLIK_INDIRIMLI)}; yılda {tl(AYLIK_INDIRIMLI * 12)}.</p>

      <h2>{Y} aylık Bağ-Kur primi</h2>
      <p>Prim, seçtiğiniz prime esas kazancın {yuzde(B.oran)}'idir. Prime esas kazanç alt sınır ile üst sınır arasında olmak zorundadır. Primlerini zamanında ödeyen ve borcu olmayanlar için oran 5 puan düşerek {yuzde(B.indirimliOran)} olur.</p>
      <div className="card">
        <div className="row"><span>Prime esas kazanç alt sınırı</span><span>{sayi(B.altSinir)} TL</span></div>
        <div className="row"><span>En düşük prim (indirimsiz, {yuzde(B.oran)})</span><span>{tl(AYLIK_INDIRIMSIZ)}</span></div>
        <div className="row total"><span>En düşük prim (5 puan indirimli, {yuzde(B.indirimliOran)})</span><span>{tl(AYLIK_INDIRIMLI)}</span></div>
        <div className="row"><span>Prime esas kazanç üst sınırı</span><span>{sayi(B.ustSinir)} TL</span></div>
        <div className="row"><span>En yüksek prim (5 puan indirimli)</span><span>{tl(B.ustSinir * B.indirimliOran)}</span></div>
      </div>
      <p>Freelancerların büyük çoğunluğu alt sınırdan öder. Daha yüksek bir kazanç seçmek emeklilik maaşını artırır ama aylık yükü de büyütür. Oran, 7566 sayılı Kanun ile 1 Ocak 2026'dan itibaren 1 puan artırılmıştır.</p>
      <p>Prim, kazandığınız paraya göre hesaplanmaz. Ayda 20.000 TL de kazansanız 500.000 TL de kazansanız alt sınırı seçtiyseniz aynı primi ödersiniz. Bu yüzden Bağ-Kur, düşük gelirli ilk aylarda en çok hissedilen sabit giderdir. İşe başlamadan önce bütçenizi bu tutarı karşılayacak şekilde kurun.</p>

      <h2>Yıllık maliyet: indirim ne kadar fark ettiriyor?</h2>
      <p>Alt sınırdan ödeyen bir freelancer için indirimli ve indirimsiz prim arasındaki fark ayda {tl(AYLIK_FARK)}. Bu fark küçük görünür ama gecikmeler birikince büyür. Aşağıda üç durumu yan yana koyduk:</p>
      <div className="card">
        <div className="row"><span>12 ay zamanında ödeme (indirimli)</span><span>{tl(AYLIK_INDIRIMLI * 12)}</span></div>
        <div className="row"><span>{GEC_AY} ay geç, {12 - GEC_AY} ay zamanında</span><span>{tl(GECIKMELI_YIL)}</span></div>
        <div className="row"><span>12 ay indirimsiz</span><span>{tl(AYLIK_INDIRIMSIZ * 12)}</span></div>
        <div className="row total"><span>Zamanında ödemenin yıllık kazancı</span><span>{tl(AYLIK_FARK * 12)}</span></div>
      </div>
      <p>Tabloya gecikme zammı dahil değildir; geç ödenen primlere ayrıca gecikme zammı eklenir. Yani gerçek fark tablodakinden fazladır.</p>

      <h2>5 puanlık indirimin şartları</h2>
      <ul>
        <li>Kendi adınıza SGK'ya prim, gecikme zammı veya idari para cezası borcunuz olmamalı.</li>
        <li>O ayın primi, son ödeme gününe kadar ödenmeli.</li>
        <li>Borcunuzu yapılandırdıysanız taksitleri aksatmadığınız sürece indirim devam eder.</li>
      </ul>
      <p>İndirim size para olarak ödenmez; primin 5 puanlık kısmını Hazine karşılar. Bir ay gecikirseniz o ayın primi indirimsiz tahakkuk eder, yani tek bir gecikme bile maliyeti artırır. Otomatik ödeme talimatı vermek en kolay çözümdür.</p>

      <h2>Ne zaman ödenir?</h2>
      <p>Her ayın primi, o ayın son gününe kadar ödenir. Ödeme e-Devlet, banka şubesi veya internet bankacılığından yapılabilir. Son gün hafta sonuna veya resmî tatile denk gelirse süre izleyen ilk iş gününe kayar. Diğer vergi tarihleriyle birlikte görmek için <Link href="/rehber/vergi-takvimi-2027">vergi takvimine</Link> bakabilirsiniz.</p>

      <h2>Adım adım: Bağ-Kur'unuz nasıl başlar ve nasıl yönetilir?</h2>
      <ol>
        <li><strong>Mükellefiyet açılır.</strong> Vergi dairesinde serbest meslek mükellefiyetiniz başladığında bilgi SGK'ya iletilir ve 4/b sigortalılığınız aynı tarihte başlar. Ayrıca SGK'ya gitmeniz gerekmez.</li>
        <li><strong>Kaydı kontrol edin.</strong> Birkaç gün sonra e-Devlet'te SGK tescil ve hizmet dökümünüzde 4/b kaydının açıldığını görün. Kayıt yoksa vergi dairesi ve SGK il müdürlüğüyle iletişime geçin.</li>
        <li><strong>Prime esas kazancı belirleyin.</strong> Bir seçim yapmazsanız prim alt sınırdan hesaplanır. Daha yüksek bir tutardan ödemek isterseniz SGK'ya başvurursunuz.</li>
        <li><strong>Ödeme talimatı verin.</strong> Bankanıza otomatik ödeme talimatı vererek her ay son günü kaçırma riskini ortadan kaldırın; 5 puanlık indirim buna bağlı.</li>
        <li><strong>Borç durumunu ayda bir kontrol edin.</strong> e-Devlet'teki borç sorgulama ekranında küçük bir gecikme zammı bile görünüyorsa hemen kapatın; borç varken indirim uygulanmaz.</li>
        <li><strong>Beyannamede düşün.</strong> Yıl içinde ödediğiniz primlerin toplamını yıllık beyannamede kazançtan indirin. Ayrıntılar <Link href="/rehber/yillik-beyanname-adim-adim">yıllık beyanname adım adım</Link> yazısında.</li>
      </ol>

      <h2>Bağ-Kur primi vergiden düşülür mü?</h2>
      <p>Evet. Ödediğiniz Bağ-Kur primleri yıllık beyannamede kazancınızdan indirilir, yani gelir vergisi matrahını düşürür. Bu yüzden primin gerçek maliyeti, ödediğiniz tutardan biraz daha azdır. Rakamlı bir örnekle bakalım.</p>
      <p>Prim öncesi yıllık kazancı {sayi(ORNEK.kazanc)} TL olan, alt sınırdan ve zamanında prim ödeyen bir freelancer düşünelim:</p>
      <div className="card">
        <div className="row"><span>Prim öncesi kazanç</span><span>{tl(ORNEK.kazanc)}</span></div>
        <div className="row"><span>Yıllık Bağ-Kur primi (indirimli)</span><span>{tl(ORNEK.yillikPrim)}</span></div>
        <div className="row"><span>Prim düşülmeseydi gelir vergisi</span><span>{tl(ORNEK.vergiPrimsiz)}</span></div>
        <div className="row"><span>Prim düşüldükten sonra gelir vergisi</span><span>{tl(ORNEK.vergiPrimli)}</span></div>
        <div className="row"><span>Primin sağladığı vergi tasarrufu</span><span>{tl(ORNEK.tasarruf)}</span></div>
        <div className="row total"><span>Primin vergi sonrası gerçek maliyeti</span><span>{tl(ORNEK.netMaliyet)}</span></div>
      </div>
      <p>Örnekte {Y} gelir vergisi tarifesi kullanıldı; başka gider ve indirim olmadığı varsayıldı. Kazancınız yükseldikçe üst dilime girdiğiniz için primin sağladığı vergi tasarrufu da artar. Kendi rakamlarınızla görmek için <Link href="/net-gelir-hesaplama">net gelir hesaplama</Link> ve <Link href="/sahis-sirketi-maliyeti">şahıs şirketi maliyeti</Link> araçlarını kullanabilirsiniz.</p>

      <h2>Genç girişimci prim desteği bitti mi?</h2>
      <p>Evet. Genç girişimcilerin ilk 12 aylık Bağ-Kur primini Hazine'nin karşıladığı destek, 7566 sayılı Kanun ile kaldırıldı. 1 Ocak 2026 ve sonrasında ilk kez Bağ-Kur'lu olanlar bu destekten yararlanamaz. Gelir vergisi tarafındaki <Link href="/genc-girisimci-istisnasi">genç girişimci istisnası</Link> ise devam ediyor: 3 yıl boyunca yıllık {sayi(VERGI.gencGirisimciIstisnasi)} TL'ye kadar kazanç vergiden istisna. Yani vergi avantajı sürüyor ama Bağ-Kur primi ilk aydan itibaren sizin cebinizden çıkıyor.</p>

      <h2>Hem SSK'lı hem şahıs şirketi sahibiyseniz</h2>
      <p>Bir işverenin yanında tam zamanlı çalışıp sigortanız (4/a) ödeniyorsa, aynı anda şahıs şirketi açtığınızda sigortalılığınız 4/a olarak devam eder. Bu durumda kural olarak ayrıca Bağ-Kur primi ödemezsiniz. İşten ayrıldığınız gün Bağ-Kur'unuz başlar; bunu unutmak birikmiş prim borcu ve indirim kaybı demektir. Maaşlı işten ayrılmayı planlıyorsanız, ayrıldığınız ayın Bağ-Kur primini de bütçenize ekleyin.</p>

      <SSS sorular={[
        { s: "Hiç kazanç elde etmediğim ayda da prim öder miyim?", c: "Evet. Bağ-Kur primi kazanca değil mükellefiyete bağlıdır. Vergi kaydınız açık olduğu sürece, o ay hiç iş yapmasanız bile prim borcu doğar." },
        { s: "Bağ-Kur primine ek olarak genel sağlık sigortası primi öder miyim?", c: "Hayır. 4/b primi genel sağlık sigortası payını da içerir. Bağ-Kur'unuz açık ve primleriniz ödenmişse ayrıca GSS primi ödemezsiniz." },
        { s: "Şahıs şirketimi kapatırsam Bağ-Kur'um da biter mi?", c: "Evet. Vergi dairesinde mükellefiyetinizi kapattığınız tarihte 4/b sigortalılığınız da sona erer. Kapanış tarihine kadar olan primler ödenmelidir." },
        { s: "Bir ay geç ödedim, indirimi tamamen mi kaybettim?", c: "Geç ödenen ayın primi indirimsiz tahakkuk eder ve gecikme zammı eklenir. Borcu kapattıktan sonra, zamanında ödediğiniz aylar için indirim yeniden uygulanır." },
        { s: "Ödediğim primi hangi yılın beyannamesinde düşerim?", c: "Primi fiilen ödediğiniz yılın beyannamesinde. Örneğin geçen yıldan kalan bir prim borcunu bu yıl kapattıysanız, o tutar bu yılın beyannamesinde indirilir." },
        { s: "Alt sınırdan ödemek emekliliğimi etkiler mi?", c: "Emeklilik maaşı, prime esas kazançlarınızın ortalamasına göre hesaplanır. Alt sınırdan ödeyen biri, aynı süre üst sınırdan ödeyen birine göre daha düşük maaş alır. Hizmet süresi ise iki durumda da aynı işler." },
      ]} />

      <Kaynaklar sayfa="rehberBagkur" />
    </>
  );
}
