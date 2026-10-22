import Link from "next/link";
import Kaynaklar from "../../Kaynaklar";
import SSS from "../../SSS";
import { sayfa } from "../../../lib/seo";
import { VERGI, gelirVergisiHesapla } from "../../../lib/vergi";
import { tl } from "../../../lib/format";

const Y = VERGI.yil;
const B = VERGI.bagkur;

// Örnek: yurt içi şirketlere makbuz kesen tasarımcı
const ORNEK = (() => {
  const hasilat = 900000;
  const gider = 150000;
  const bagkur = B.altSinir * B.indirimliOran * 12;
  const kazanc = hasilat - gider - bagkur;
  const egitimSaglik = Math.min(20000, kazanc * 0.1);
  const matrah = kazanc - egitimSaglik;
  const vergi = gelirVergisiHesapla(matrah).toplam;
  const stopaj = hasilat * VERGI.serbestMeslekStopaji;
  return { hasilat, gider, bagkur, kazanc, egitimSaglik, matrah, vergi, stopaj, fark: vergi - stopaj };
})();

export const metadata = sayfa({
  baslik: `Yıllık Gelir Vergisi Beyannamesi Adım Adım: Freelancer ve Serbest Meslek (${Y} geliri)`,
  aciklama: `${Y} kazancı için ${Y + 1} Mart'ta verilecek yıllık beyanname: kim verir, hangi belgeler gerekir, kazanç nasıl bulunur, stopaj ve geçici vergi nasıl düşülür. Rakamlı örnekle.`,
  yol: "/rehber/yillik-beyanname-adim-adim",
});

export default function Yazi() {
  return (
    <>
      <h1>Yıllık gelir vergisi beyannamesi adım adım</h1>
      <p className="lead">{Y} yılı kazancınız için beyannameyi {Y + 1} yılının mart ayında verirsiniz. Bu yazıda şahıs şirketi olan bir freelancer'ın beyannamesini baştan sona, gerçek rakamlarla anlattık.</p>

      <h2>Kim yıllık beyanname verir?</h2>
      <p>Serbest meslek kazancı için mükellefiyet açtırmış herkes, o yıl hiç kazancı olmasa bile yıllık gelir vergisi beyannamesi verir. Yazılım, tasarım, çeviri, danışmanlık gibi işleri şahıs şirketi üzerinden yapan freelancer'lar bu gruptadır. Genç girişimci istisnasından yararlanıyor ve hiç vergi çıkmayacak olsanız bile beyanname vermeniz gerekir; istisna beyanname üzerinden uygulanır.</p>
      <p>Beyanname vermeyenler de var: Mükellefiyeti olmayan ve yılda bir iki arızi iş yapanlar belirli bir tutarın altında kalıyorsa beyanname vermez. Sosyal içerik üreticiliği istisnasındakiler de beyanname vermez; onların vergisi bankanın kestiği %15'tir. Hangi gruba girdiğinizi <Link href="/rehber/freelancer-vergi-oder-mi">freelancer vergi öder mi</Link> yazısında anlattık.</p>

      <h2>Takvim</h2>
      <div className="card">
        <div className="row"><span>Beyanname verme süresi</span><span>1–31 Mart {Y + 1}</span></div>
        <div className="row"><span>1. taksit</span><span>31 Mart {Y + 1}</span></div>
        <div className="row"><span>2. taksit</span><span>Temmuz sonu {Y + 1}</span></div>
      </div>
      <p>Yıl içinde dört kez geçici vergi beyannamesi verilir; bunlar yıllık beyannamede düşülür. Bütün tarihleri <Link href="/rehber/vergi-takvimi-2027">freelancer vergi takvimi 2027</Link> yazısında topladık. Son gün hafta sonuna denk gelirse süre ilk iş gününe kayar.</p>

      <h2>Serbest meslek beyannamesi nereden verilir?</h2>
      <p>Ücret, kira veya arızi kazanç beyan edenler GİB'in Hazır Beyan Sistemi'ni kullanabilir. Serbest meslek kazancı beyannamesi ise defter kayıtlarına dayandığı için <strong>e-Beyanname</strong> sistemi üzerinden verilir. Çoğu freelancer bunu mali müşaviri aracılığıyla yapar; müşavir, yıl boyunca tuttuğu defterden beyannameyi hazırlar ve sizin onayınızla gönderir. Kendi e-Beyanname şifrenizle de verebilirsiniz ama defter kayıtlarının doğru tutulmuş olması şarttır.</p>

      <h2>1. adım: belgeleri toplayın</h2>
      <ul>
        <li><strong>Kestiğiniz bütün makbuzlar:</strong> e-SMM portalından yıl sonu dökümü alın. Toplam, defterdeki hasılatla tutmalı.</li>
        <li><strong>Gider belgeleri:</strong> bilgisayar, yazılım abonelikleri, internet, ortak çalışma alanı, muhasebe ücreti gibi işle ilgili harcamaların faturaları. Hangi giderlerin yazılabileceğini <Link href="/rehber/hangi-giderler-yazilabilir">bu yazıda</Link> anlattık.</li>
        <li><strong>Stopaj listesi:</strong> sizden stopaj kesen şirketlerin unvanı, vergi numarası ve kesilen tutarlar. Makbuzlarınızdaki stopaj satırlarından çıkar.</li>
        <li><strong>Geçici vergi tahakkukları:</strong> yıl içinde verilen geçici vergi beyannameleri ve ödeme dekontları.</li>
        <li><strong>Bağ-Kur ödeme dökümü:</strong> e-Devlet'ten alınır. Bağ-Kur primleri kazançtan düşülür.</li>
        <li><strong>Eğitim ve sağlık harcamaları:</strong> kendiniz, eşiniz ve küçük çocuklarınız için Türkiye'de yapılmış, adınıza düzenlenmiş faturalar.</li>
        <li><strong>Yurt dışı müşteriler için:</strong> sözleşmeler ve banka dekontları. Hizmet ihracatı indirimi kullanacaksanız bunlar gerekir.</li>
      </ul>

      <h2>2. adım: kazancı bulun</h2>
      <p>Serbest meslek kazancı, yıl içinde tahsil ettiğiniz brüt tutarlardan (hasılat) işle ilgili giderlerin düşülmesiyle bulunur. KDV hasılata dahil değildir; o tutarı her ay ayrıca beyan edip ödersiniz. Stopaj ise hasılattan düşülmez: makbuzdaki brüt tutar hasılattır, şirketin kestiği stopaj sizin adınıza peşin ödenmiş vergidir.</p>

      <h2>3. adım: indirim ve istisnaları uygulayın</h2>
      <ul>
        <li><strong>Genç girişimci istisnası:</strong> şartları sağlıyorsanız kazancın {VERGI.gencGirisimciIstisnasi.toLocaleString("tr-TR")} TL'lik kısmı vergiden istisnadır. <Link href="/genc-girisimci-istisnasi">Ayrıntılar</Link>.</li>
        <li><strong>Hizmet ihracatı indirimi:</strong> yurt dışındaki müşteriye verdiğiniz yazılım, tasarım gibi hizmetlerden doğan kazancın tamamı indirilebilir. <Link href="/hizmet-ihracati-vergi-indirimi">Ayrıntılar</Link>.</li>
        <li><strong>Eğitim ve sağlık harcamaları:</strong> beyan edilen gelirin %10'unu geçmemek üzere indirilir.</li>
        <li><strong>Bağış ve yardımlar:</strong> kanunda sayılan kurumlara yapılan, belgeli bağışlar belirli sınırlarla indirilir.</li>
      </ul>
      <p>Bazı indirim ve istisnalar belirli tutarları aştığında yeminli mali müşavir tasdik raporu istenebilir. Özellikle hizmet ihracatı indirimi kullanıyorsanız bu konuyu müşavirinizle önceden konuşun.</p>

      <h2>4. adım: vergiyi hesaplayın</h2>
      <p>Kalan tutar vergi matrahıdır. {Y} gelir vergisi tarifesi dilimli uygulanır: matrahın her parçası kendi diliminin oranıyla vergilendirilir. Hesabı <Link href="/gelir-vergisi-hesaplama">gelir vergisi hesaplama</Link> aracında dilim dilim görebilirsiniz.</p>

      <h2>5. adım: stopaj ve geçici vergiyi düşün</h2>
      <p>Hesaplanan vergiden, yıl içinde şirketlerin kestiği stopajlar ve ödediğiniz geçici vergiler düşülür (mahsup edilir). Sonuç pozitifse aradaki farkı iki taksitte ödersiniz. Negatifse fazla ödediğiniz vergi size iade edilir ya da başka vergi borçlarınıza mahsup edilir. Bunu <Link href="/rehber/stopaj-iadesi">stopaj iadesi</Link> yazısında ayrıntılı anlattık.</p>

      <h2>Rakamlı örnek</h2>
      <p>Yıl boyunca Türkiye'deki ajanslara makbuz kesen bir grafik tasarımcı düşünelim. Bütün müşterileri stopaj kesiyor; Bağ-Kur'u en düşük tutardan ödüyor; çocuğunun okul harcaması için 20.000 TL'lik faturası var.</p>
      <div className="card">
        <div className="row"><span>Hasılat (makbuzlardaki brüt toplam)</span><span>{tl(ORNEK.hasilat)}</span></div>
        <div className="row"><span>İşle ilgili giderler</span><span>-{tl(ORNEK.gider)}</span></div>
        <div className="row"><span>Bağ-Kur primleri ({Y}, 12 ay)</span><span>-{tl(ORNEK.bagkur)}</span></div>
        <div className="row"><span>Kazanç</span><span>{tl(ORNEK.kazanc)}</span></div>
        <div className="row"><span>Eğitim harcaması indirimi (%10 sınırı içinde)</span><span>-{tl(ORNEK.egitimSaglik)}</span></div>
        <div className="row"><span>Vergi matrahı</span><span>{tl(ORNEK.matrah)}</span></div>
        <div className="row"><span>Hesaplanan gelir vergisi ({Y} tarifesi)</span><span>{tl(ORNEK.vergi)}</span></div>
        <div className="row"><span>Yıl içinde kesilen stopaj (%20)</span><span>-{tl(ORNEK.stopaj)}</span></div>
        <div className="row total"><span>{ORNEK.fark < 0 ? "İade veya mahsup edilecek" : "Ödenecek"}</span><span>{tl(Math.abs(ORNEK.fark))}</span></div>
      </div>
      <p>Bu tasarımcı yıl içinde stopaj olarak gerçek vergisinden fazla ödemiş, yani Mart'ta para ödemek yerine iade alacak. Stopaj brüt tutardan %20 kesildiği için, gideri olan ve alt dilimlerde kalan serbest meslek erbabında bu sık görülür. Bu yüzden yıl içinde geçici vergi de genellikle çıkmaz: geçici vergide de stopajlar düşülür.</p>
      <p>Müşterileri yurt dışında olan bir freelancer'da ise stopaj hiç kesilmez. Kazanç hizmet ihracatı indirimine girmiyorsa vergi Mart'ta toplu çıkar; yıl içinde de geçici vergi ödenir. Nakit planınızı buna göre yapın.</p>

      <h2>Sık yapılan hatalar</h2>
      <ul>
        <li><strong>Stopajları beyannameye yazmamak:</strong> düşülmeyen stopaj kendiliğinden iade edilmez.</li>
        <li><strong>KDV'yi hasılata katmak:</strong> KDV sizin geliriniz değildir, kazancı şişirir.</li>
        <li><strong>Yurt dışı gelirini unutmak:</strong> Türkiye'de yerleşikseniz yurt dışındaki müşterilerden gelen para da beyana tabidir; Payoneer'de beklemesi bunu değiştirmez.</li>
        <li><strong>Eş veya çocuk adına olmayan sağlık faturası:</strong> indirim için faturanın sizin, eşinizin ya da küçük çocuğunuzun adına olması gerekir.</li>
        <li><strong>Son güne bırakmak:</strong> 31 Mart'ta sistem yavaşlar; eksik belge çıkarsa düzeltme vakti kalmaz.</li>
      </ul>

      <SSS sorular={[
        { s: "Hiç kazancım olmadı, yine de beyanname vermem gerekir mi?", c: "Mükellefiyetiniz açıksa evet. Kazanç sıfır ya da zarar olsa bile beyanname verilir. Zarar, sonraki yılların kazancından düşülebilir." },
        { s: "Hem maaşlı çalışıp hem freelance iş yapıyorum, maaşımı da yazacak mıyım?", c: "Tek işverenden alınan ve stopajla vergilendirilmiş ücret, belirli bir sınırı aşmıyorsa beyannameye eklenmez. Sınır her yıl değişir; birden fazla işverenden ücret alıyorsanız durum farklıdır. Müşavirinize ücret bordrolarınızı da gösterin." },
        { s: "Beyannameyi geç verirsem ne olur?", c: "Usulsüzlük cezası kesilir; vergi de geç ödenirse gecikme zammı işler. Vergi çıkmayacak bir beyanname bile geç verilirse ceza doğar." },
        { s: "Taksitleri bölebilir miyim?", c: "Vergi kanunen iki taksittir: Mart ve Temmuz. İlk taksidi geç öderseniz gecikme zammı işler. Daha fazla bölmek için vergi dairesinden tecil istenebilir, ama faiz uygulanır." },
      ]} />

      <Kaynaklar sayfa="rehberBeyanname" />
    </>
  );
}
