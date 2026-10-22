import Link from "next/link";
import IcerikHesaplayici from "../IcerikHesaplayici";
import Kaynaklar from "../Kaynaklar";
import SSS from "../SSS";
import { sayfa } from "../../lib/seo";
import { VERGI } from "../../lib/vergi";
import { tl } from "../../lib/format";

const Y = VERGI.yil;
const I = VERGI.icerikUretici;
const sayi = (n) => n.toLocaleString("tr-TR");

// Örnek: bir yılın gelirleri (TL)
const KALEMLER = [
  ["Marka iş birlikleri (6 kampanya)", 540000],
  ["Ajans üzerinden gelen kampanyalar", 180000],
  ["TikTok canlı yayın hediyeleri ve içerik ödülleri", 96000],
  ["Kick abonelik ve bağışları", 60000],
  ["Markanın gönderdiği ürünlerin bedeli", 24000],
];
const TOPLAM = KALEMLER.reduce((t, [, v]) => t + v, 0);

export const metadata = sayfa({
  baslik: `Instagram, TikTok ve Kick Gelir Vergisi Hesaplama ${Y}`,
  aciklama: `Instagram, TikTok ve Kick gelirlerinin vergisini hesaplayın. Marka iş birlikleri, hediye ürünler, ajans ödemeleri, ${sayi(I.limit)} TL sınırı ve %15 stopaj.`,
  yol: "/instagram-vergi-hesaplama",
});

export default function Instagram() {
  return (
    <>
      <h1>Instagram, TikTok ve Kick gelir vergisi {Y}</h1>
      <p>Sosyal medya kazancınızı girin; istisna kapsamında olup olmadığınızı ve ödeyeceğiniz vergiyi görün. YouTube'dan farklı olarak bu platformlarda gelirin çoğu markalardan geliyor. Bu yüzden altta marka iş birliklerini, hediye ürünleri ve ajans ödemelerini anlattık.</p>

      <IcerikHesaplayici platform="sosyal medya" />

      <h2>Hangi gelirler kapsamda?</h2>
      <p>Gelir Vergisi Kanunu mükerrer 20/B istisnası, sosyal ağlar üzerinden içerik üreterek kazanç elde eden gerçek kişileri kapsar. 2024'teki değişiklikle kapsam, ürün ve hizmet tanıtımını da içerecek şekilde netleşti. Instagram'da marka iş birlikleri, TikTok'ta içerik ödülleri ve canlı yayın hediyeleri, Kick'te abonelik ve bağışlar bu kapsamda değerlendirilir. Sınır her platform için ayrı değil, <strong>hepsinin toplamı</strong> için geçerlidir: {Y} için {sayi(I.limit)} TL. YouTube geliriniz varsa o da bu toplama girer.</p>

      <h2>Markadan ödeme nasıl alınır?</h2>
      <p>İstisnanın temel şartı, içerik faaliyetinden gelen bütün paranın Türkiye'deki bir bankada bu amaçla açılmış özel hesaba gelmesidir. Marka ile anlaşırken ödemenin bu hesaba yapılmasını isteyin. Fatura ya da serbest meslek makbuzu düzenlemezsiniz; markaya özel hesap bilgilerinizi verirsiniz. Banka gelen ödemeden %{I.stopaj * 100} keser ve bu nihai vergidir. Bir özelgeye göre bu durumda markanın ayrıca stopaj kesmesi gerekmez ve ödeme KDV'den de istisnadır. Markanın muhasebesi farklı bir belge isterse bu özelgeyi ve banka hesabınızın istisna kapsamında açıldığını gösteren belgeyi paylaşabilirsiniz.</p>

      <h2>Hediye gelen ürünler gelir sayılır mı?</h2>
      <p>Tanıtım karşılığında markaların gönderdiği ürünler ve mekanlarda ücretsiz alınan hizmetler, vergi açısından para yerine geçen bir ödeme (ayni menfaat) sayılabilir. Son dönemdeki uygulamada bu ürünlerin bedelinin özel hesaba yatırılması ve üzerinden %{I.stopaj * 100} kesilmesi bekleniyor. Tanıtım karşılığı olmayan, gerçekten hediye niteliğindeki gönderiler için durumu mali müşavirinize sorun. Ürünün bedelini marka yazılı olarak bildirirse kayıt tutmak kolaylaşır.</p>

      <h2>Ajans ya da menajer üzerinden çalışıyorsanız</h2>
      <p>Bir ajans markadan parayı alıp size aktarıyorsa, size gelen tutarın da özel hesaba gelmesi gerekir. Ajansın kendi payını kesmesi sizin hasılatınızı düşürür, çünkü sınıra elinize geçen tutar girer. Ajansla sözleşmenizde ödemenin hangi hesaba yapılacağını yazılı olarak belirtin.</p>

      <h2>TikTok ve Kick ödemeleri</h2>
      <p>TikTok ve Kick ödemelerini kendi ödeme yöntemleri üzerinden gönderir. Para önce PayPal gibi bir aracı hesaba geliyorsa, oradan özel banka hesabınıza aktarmanız gerekir. Aracı hesapta bekleyen ya da oradan harcanan tutarlar "tamamı özel hesaptan tahsil edilmeli" şartını riske atar. Bu konuda doğrudan bir özelge bulamadık; en güvenli yol, platformda ödeme yöntemi olarak mümkünse doğrudan özel banka hesabınızı tanımlamaktır.</p>

      <h2>Örnek: bir yılın gelirleri</h2>
      <div className="card">
        {KALEMLER.map(([ad, v]) => (
          <div className="row" key={ad}><span>{ad}</span><span>{tl(v)}</span></div>
        ))}
        <div className="row"><span><strong>Toplam hasılat</strong> (sınır {tl(I.limit)})</span><span>{tl(TOPLAM)}</span></div>
        <div className="row"><span>Banka stopajı (%{I.stopaj * 100}, nihai vergi)</span><span>-{tl(TOPLAM * I.stopaj)}</span></div>
        <div className="row total"><span>Elde kalan</span><span>{tl(TOPLAM * (1 - I.stopaj))}</span></div>
      </div>
      <p>Bu içerik üreticisi sınırın altında kaldığı için beyanname vermiyor, şirket açmıyor; vergisi bankanın kestiği tutardan ibaret. Ama hediye ürünlerin bedeli bile toplama girdiği için, sınıra yaklaşanların bütün kalemleri takip etmesi gerekiyor. Sınırı aşarsanız ne olacağını <Link href="/youtube-vergi-hesaplama">YouTube gelir vergisi</Link> sayfasında rakamlarla gösterdik.</p>

      <h2>İçerik üreticiliği dışındaki işler</h2>
      <p>Başka markaların hesaplarını yönetmek, sosyal medya danışmanlığı ya da reklam ajansı hizmeti vermek içerik üreticiliği sayılmaz. Bu işler serbest meslek veya ticari kazançtır ve genel kurallara tabidir. Yurt dışındaki müşterilere verilse bile genellikle hizmet ihracatı indiriminin kapsamına girmez; kapsam listesi için <Link href="/hizmet-ihracati-vergi-indirimi">hizmet ihracatı indirimi</Link> sayfasına bakın.</p>

      <SSS sorular={[
        { s: "Takipçi sayım az, yine de istisnaya başvurmalı mıyım?", c: "İstisna takipçi sayısına değil gelire bağlıdır. İlk marka ödemesini almadan önce özel hesabı açmanız gerekir; aksi halde o ödeme istisna dışında kalır." },
        { s: "Markaya fatura kesmem gerekir mi?", c: "İstisna kapsamındaysanız fatura ya da makbuz düzenlemezsiniz; ödeme özel banka hesabınıza yapılır ve banka vergiyi keser." },
        { s: "Şirketim var, istisnadan yararlanabilir miyim?", c: <>Sermaye şirketi bünyesindeki gelirler istisnadan yararlanamaz. Şahıs olarak mükellefiyetiniz varsa içerik gelirlerini ayrı bir özel hesaptan takip etmeniz gerekir; durumunuzu mali müşavirinizle netleştirin. Şirket türlerini <Link href="/sahis-mi-limited-mi">şahıs mı limited mi</Link> sayfasında karşılaştırdık.</> },
        { s: "Yurt dışındaki bir markadan ödeme alırsam?", c: "Yurt dışından gelen ödeme de özel hesaba gelmelidir. Döviz olarak geliyorsa hesabın döviz hesabı olması gerekir; banka stopajı TL karşılığı üzerinden keser." },
      ]} />

      <Kaynaklar sayfa="instagram" />
    </>
  );
}
