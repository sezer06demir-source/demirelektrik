/**
 * Ankara hizmet bölgeleri.
 *
 * - `content` alanı dolu olan bölgeler için /hizmet-bolgeleri/<slug> altında özgün
 *   bir SEO landing page üretilir.
 * - `content` alanı boş olan ilçeler yalnızca etiket olarak listelenir; böylece
 *   aynı metnin kopyalanmasıyla oluşacak duplicate content önlenmiş olur.
 * - Yeni bir landing page açmak için ilgili kayda `content` eklemen yeterlidir.
 */

export type DistrictType = 'ilce' | 'semt';

export interface DistrictContent {
  /** H1 — örn. "Sincan Elektrikçi" */
  h1: string;
  /** Hero alt başlığı */
  subtitle: string;
  /** Özgün giriş paragrafları */
  intro: string[];
  /** Bu bölgede öne çıkan hizmetler (service slug'ları) */
  highlightedServices: string[];
  /** Bölgeye özgü durumlar / sık gelen talepler */
  localNotes: { title: string; text: string }[];
  /** Bölgedeki mahalle / semt isimleri (yerel SEO) */
  neighborhoods: string[];
  faq: { q: string; a: string }[];
  seoTitle: string;
  /** Sayfa altındaki arama ifadeleri bloğuna eklenecek bölgeye özgü ifadeler */
  seoTags?: string[];
  seoDescription: string;
}

export interface District {
  name: string;
  slug: string;
  type: DistrictType;
  /** Bağlı olduğu ilçe (semtler için) */
  parent?: string;
  featured: boolean;
  /** Bulunma hâli özel biçimi (örn. "Gölbaşı'nda"). Boşsa kural ile üretilir. */
  locative?: string;
  content?: DistrictContent;
}

export const districts: District[] = [
  // ---------------------------------------------------------------- Öne çıkan bölgeler (özgün içerikli)
  {
    name: 'Sincan',
    slug: 'sincan-elektrikci',
    type: 'ilce',
    featured: true,
    content: {
      h1: 'Sincan Elektrikçi ve Elektrik Ustası',
      subtitle: 'Dükkanımız Sincan\'ın içinde, Yenikent Menderes\'te. Arızaya da tesisata da çırağı değil, ustanın kendisini gönderiyoruz.',
      intro: [
        'Sincan\'da elektrikçi arıyorsanız uzağa bakmayın: dükkanımız Yenikent Menderes Mahallesi\'nde, Alparslan Caddesi No:24\'te. Otuz yılı aşkın süredir Sincan\'da elektrik işi yapıyoruz. Törekent\'in yüksek bloklarını, Fatih\'in cadde üstü dükkanlarını, Pınarbaşı\'nın eski evlerini, Plevne\'nin yeni sitelerini, OSB\'nin fabrikalarını içeriden biliyoruz. Çoğu zaman siz telefonda anlatırken arızanın nerede olduğunu tahmin ediyoruz.',
        'Bizde telefonu açan da kapınıza gelen de usta: Recep Usta ya da Sezer Usta. İkimizin de Ustalık ve Usta Öğreticilik belgesi var; Sincan\'da da Ankara\'nın her yerinde yetkili elektrikçi olarak çalışıyoruz. Gelen usta arızayı ölçü aletiyle bulur, ne yapılacağını ve fiyatı işe başlamadan söyler; siz onay vermeden kabloya el sürmeyiz. İş bitince fiyat değişmez.',
        'Sincan elektrik ustası olarak bir günümüz şöyle geçer: sabah bir dairede atan sigorta, öğlen Fatih\'te bir dükkanın panosu, öğleden sonra OSB\'de bir makinenin enerji bağlantısı, akşam Törekent\'te bir site yönetiminin merdiven otomatiği. Hepsinin malzemesi araçta hazır durur; parça için ikinci kez gelmeyiz. Her gün 08:00–23:00 arası telefonumuz açık.',
      ],
      highlightedServices: ['elektrik-ariza', 'ev-elektrik-tesisati', 'fabrika-elektrik', 'elektrik-pano-montaji'],
      localNotes: [
        {
          title: 'Sincan merkezin eski apartmanları',
          text: 'Sincan merkezdeki 80\'li ve 90\'lı yıl apartmanlarında kolon hattı bugünkü yükü taşımıyor: kombi, klima, bulaşık makinesi eklendikçe sayaç panosu ısınıyor. Sayaç panosunu, kolon hattını ve daire içi tesisatı bina sakinlerini en az etkileyecek şekilde, gerekirse blok blok yeniliyoruz.',
        },
        {
          title: 'Törekent, Plevne ve Yenikent\'in yeni siteleri',
          text: 'Yeni teslim dairelerde en çok gelen iş: ankastreye ayrı hat, salona klima hattı, tavandaki kablo uçlarına avize ve spot. Hepsini tek ziyarette toplarız ki ev iki kere toza bulanmasın. Site yönetimleriyle de ortak alan, asansör beslemesi ve otopark aydınlatmasında çalışıyoruz.',
        },
        {
          title: 'Sincan OSB ve sanayi',
          text: 'Sincan Organize Sanayi Bölgesi ve 1. OSB\'deki fabrika ve atölyelere pano montajı, makine enerji bağlantısı, faz ve kompanzasyon arızası için yakınlık avantajıyla hızlı ulaşıyoruz. Üretim durmasın diye gerekirse mesai dışında çalışıyoruz.',
        },
        {
          title: 'Esnaf ve dükkanlar',
          text: 'Fatih, 29 Ekim ve Menderes\'teki dükkanlarda tabela, vitrin aydınlatması, soğutucu hattı ve üç faz besleme işlerini kapanıştan sonra ya da sabah erkenden yapıyoruz; siz kepenk açıkken müşteriniz elektriksiz kalmasın.',
        },
      ],
      neighborhoods: ['Menderes', 'Törekent', 'Fatih', 'Yenikent', 'Temelli', 'Pınarbaşı', 'Osmanlı', 'Plevne', 'Akşemsettin', 'Ahievran', 'Sincan OSB'],
      faq: [
        {
          q: 'Sincan içinde arızaya ne kadar sürede geliyorsunuz?',
          a: 'Dükkanımız Sincan\'ın içinde, Yenikent Menderes\'te. Sincan içindeki arızalara Ankara\'nın diğer ilçelerine göre çok daha kısa sürede ulaşıyoruz; aradığınızda o anki işe göre net bir saat söylüyoruz.',
        },
        {
          q: 'Eve kim geliyor, işi usta mı yapıyor?',
          a: 'Evet, işi usta yapar. Çağrılara Recep Usta ya da Sezer Usta bizzat çıkar; ikisinin de Ustalık ve Usta Öğreticilik belgesi var. Gelen ustaya belgesini sormaktan çekinmeyin.',
        },
        {
          q: 'Sigorta atıyor, kaldırınca yine atıyor. Ne yapayım?',
          a: 'Üst üste kaldırmayın, her seferinde o hat biraz daha zorlanır. Çamaşır makinesi, fırın, şofben gibi büyük cihazları fişten çekip sigortayı bir kez kaldırın. Tutuyorsa cihazları tek tek takın; hangisinde atıyorsa sorun o cihazdadır. Yine atıyorsa sorun tesisattadır, bizi arayın.',
        },
        {
          q: 'Sokakta herkesin elektriği yok, sizi mi aramalıyım?',
          a: 'Komşularda da elektrik yoksa bu şebeke kesintisidir, 186 elektrik arıza hattını arayın. Komşularda var, sadece sizde yoksa sorun binanızda ya da dairenizdedir; o zaman bizi arayın.',
        },
        {
          q: 'Sincan OSB\'deki fabrikamıza pano montajı için gelir misiniz?',
          a: 'Evet. Sincan OSB ve 1. OSB\'deki tesislere pano montajı, revizyon, makine bağlantısı ve arıza tespiti için düzenli olarak gidiyoruz.',
        },
        {
          q: 'Fiyatı gelmeden söyleyebilir misiniz?',
          a: 'Avize takma, priz ekleme gibi belli işlerde fotoğrafa bakıp aşağı yukarı fiyat söylüyoruz. Arızada ise sebebi görmeden fiyat vermek doğru olmaz: gelir, buluruz, fiyatı söyleriz; siz onaylarsanız başlarız.',
        },
      ],
      seoTitle: 'Sincan Elektrikçi ve Elektrik Ustası – Aynı Gün | Demir Elektrik',
      seoTags: [
        'Sincan Elektrik Ustası',
        'Sincan Yetkili Elektrikçi',
        'Sincan Belgeli Elektrikçi',
        'Sincan Yakınımdaki Elektrikçi',
        'Sincan Elektrik Arızası',
        'Sincan Sigorta Atıyor',
        'Sincan Elektrikçi Fiyatları',
        'Sincan Ev Elektrikçisi',
        'Sincan Dükkan Elektrikçisi',
        'Sincan OSB Elektrikçi',
        'Sincan Pano Montajı',
        'Sincan Avize Takma',
        'Sincan Klima Hattı Çekimi',
        'Sincan Tesisat Yenileme',
        'Törekent Elektrik Ustası',
        'Sincan Merkez Elektrikçi',
      ],
      seoDescription:
        'Sincan elektrikçi: dükkanımız Yenikent Menderes\'te. Recep Usta ve Sezer Usta, belgeli yetkili elektrikçi. Arıza, sigorta, pano, tesisat, avize; aynı gün. 08:00–23:00 ☎ 0506 254 76 78',
    },
  },
  {
    name: 'Yenikent',
    slug: 'yenikent-elektrikci',
    type: 'semt',
    parent: 'Sincan',
    featured: true,
    content: {
      h1: 'Yenikent Elektrikçi ve Elektrik Ustası',
      subtitle: 'Dükkanımız Yenikent\'te, Menderes Mahallesi Alparslan Caddesi No:24\'te. Arızaya da tesisata da başka birini değil, ustanın kendisini gönderiyoruz.',
      intro: [
        'Yenikent\'te elektrikçi arıyorsanız uzağa bakmanıza gerek yok: dükkanımız Menderes Mahallesi\'nde, Alparslan Caddesi No:24\'te. Otuz yılı aşkın süredir bu işi yapıyoruz; Yenikent\'in TOKİ dairelerini de, yeni sitelerini de, bahçeli müstakil evlerini de içeriden biliyoruz. Hangi blokta kolon hattının zayıf olduğunu, hangi evde bahçe hattının yağmurda sorun çıkardığını çoğu zaman siz telefonda anlatırken tahmin ediyoruz.',
        'Sigorta attı, kaldırıyorsunuz tutmuyor mu? Evin yarısında elektrik yok mu? Önce telefonda birkaç soru soruyoruz; bazen sorun tek bir cihazdan çıkıyor, fişten çektirip orada çözüyoruz, boşuna usta çağırmış olmuyorsunuz. Gelmek gerekiyorsa aynı gün kalkıp geliyoruz; mahalle içi olduğu için çoğu zaman uzun beklemiyorsunuz.',
        'Yenikent elektrik ustası arayanın ne istediğini biliyoruz: telefonu açan işi bilsin, gelen usta arızayı ilk seferde bulsun, iş bitince fiyat değişmesin. Bizde telefonu açan da kapınıza gelen de usta: Recep Usta ya da Sezer Usta. İkimizin de Ustalık ve Usta Öğreticilik belgesi var; Yenikent\'te de Ankara\'nın her yerinde yetkili elektrikçi olarak çalışıyoruz. Ölçü aletiyle arızayı buluyor, ne yapacağımızı ve fiyatı işe başlamadan söylüyoruz; siz "tamam" demeden kabloya el sürmüyoruz.',
      ],
      highlightedServices: ['elektrik-ariza', 'ev-elektrik-tesisati', 'villa-elektrik-tesisati', 'spot-montaji'],
      localNotes: [
        {
          title: 'Yeni site ve TOKİ daireleri',
          text: 'Yeni teslim dairede en çok şunlar geliyor: mutfağa ankastre için ayrı hat, salona klima hattı, tavanda bekleyen kablo uçlarına avize ve spot. Hepsini tek ziyarette topluyoruz ki evinizi iki kere toza boğmayalım.',
        },
        {
          title: 'Müstakil ve bahçeli evler',
          text: 'Bahçeli evde sorun çoğu zaman dışarıda başlar: su almış bahçe lambası, kapağı kırık dış priz, toprağın altından geçen eski kablo. Bahçe aydınlatmasını da dış prizleri de dış mekana uygun malzemeyle ve kaçak akım rölesinin arkasına alarak yapıyoruz.',
        },
        {
          title: 'Dükkan, depo ve atölyeler',
          text: 'Yenikent\'teki dükkan, depo, oto servis ve küçük atölyelerde üç faz hat, pano kurulumu, tabela ve vitrin aydınlatması yapıyoruz. İşinizi durdurmamak için gerekirse kapanıştan sonra ya da sabah erkenden geliyoruz.',
        },
      ],
      neighborhoods: ['Menderes', 'Yenikent Merkez', 'Yenikent TOKİ', 'Alcı', 'Yenipeçenek', 'Mülk', 'Ücret', 'Osmaniye'],
      faq: [
        {
          q: 'Yenikent\'te acil arızaya ne kadar sürede geliyorsunuz?',
          a: 'Dükkanımız Yenikent\'in içinde, Menderes\'te. Acil arızada çoğu zaman aynı gün, genelde kısa sürede kapınızdayız. Yakınsanız Alparslan Caddesi No:24\'e uğrayın, derdinizi yüz yüze konuşalım.',
        },
        {
          q: 'Yeni taşındığımız dairede priz ve aydınlatma düzenlemesi yapıyor musunuz?',
          a: 'Yaparız. Ek priz, anahtar değişimi, klima ve ankastre hattı, avize ve spot; ne varsa önce listeyi çıkarıyor, hepsini tek seferde bitiriyoruz.',
        },
        {
          q: 'Müstakil evimizin bahçe aydınlatmasını yapabilir misiniz?',
          a: 'Yaparız. Bahçe lambası, sensörlü armatür, dış priz, su motoru hattı; hepsini dış mekana uygun malzemeyle ve kaçak akım korumalı çekiyoruz.',
        },
        {
          q: 'Yenikent\'te elektrik ustası hangi saatlerde çağrılabilir?',
          a: 'Her gün sabah 08:00\'den gece 23:00\'e kadar telefonumuz açık: 0506 254 76 78. WhatsApp\'tan arızanın fotoğrafını da atabilirsiniz. Akşam eve geldiniz, elektrik yok; sabahı beklemeyin, arayın.',
        },
        {
          q: 'Yetkili ve belgeli elektrikçi misiniz?',
          a: 'Evet. Ankara genelinde yetkili elektrikçiyiz. İşlere Recep Usta ve Sezer Usta bizzat çıkıyor; ikimizin de Ustalık ve Usta Öğreticilik belgesi var. Gelen ustaya belgesini sormaktan çekinmeyin.',
        },
        {
          q: 'Fiyatı gelmeden söyleyebilir misiniz?',
          a: 'Avize takma, priz ekleme gibi belli işlerde fotoğrafa bakıp aşağı yukarı fiyat söylüyoruz. Arızada ise sebebi görmeden fiyat vermek doğru olmaz; gelip buluyoruz, fiyatı söylüyoruz, siz onaylarsanız başlıyoruz.',
        },
      ],
      seoTitle: 'Yenikent Elektrikçi ve Elektrik Ustası – Dükkanımız Menderes\'te',
      seoDescription:
        'Yenikent\'te elektrik mi gitti? Dükkanımız Menderes Alparslan Cd. No:24\'te, mahallenin içinde. Belgeli usta aynı gün kapınızda: sigorta, kaçak akım, tesisat, avize. ☎ 0506 254 76 78',
      seoTags: [
        'Sincan Yenikent Elektrikçi',
        'Yenikent Sincan Elektrikçi',
        'Yenikent Elektrikçi Usta',
        'Sincan Yenikent Elektrik Ustası',
        'Yenikent Menderes Elektrikçi',
        'Yenikent Alparslan Caddesi Elektrikçi',
        'Yenikent Yakınımdaki Elektrikçi',
        'Yenikent Elektrik Tamiri',
        'Yenikent Elektrik Arızası',
        'Yenikent Sigorta Atıyor',
        'Yenikent Elektrikçi Fiyatları',
        'Yenikent Ev Elektrikçisi',
        'Yenikent TOKİ Elektrikçi',
        'Yenikent Site Elektrikçisi',
        'Yenikent Avize Takma',
        'Yenikent Klima Hattı Çekimi',
        'Yenikent Bahçe Aydınlatması',
        'Yenikent Dükkan Elektrikçisi',
      ],
    },
  },
  {
    name: 'Etimesgut',
    slug: 'etimesgut-elektrikci',
    type: 'ilce',
    featured: true,
    content: {
      h1: 'Etimesgut Elektrikçi ve Elektrik Ustası',
      subtitle: 'Etimesgut komşumuz: Yenikent\'teki dükkandan çıkan usta Elvankent\'e, Eryaman\'a, Bağlıca\'ya, Etimesgut merkeze aynı gün geliyor.',
      intro: [
        'Etimesgut\'ta elektrikçi arayanlar bizi çoğu zaman bir komşunun tavsiyesiyle buluyor. Dükkanımız Sincan Yenikent\'te, Menderes Mahallesi Alparslan Caddesi No:24\'te; Etimesgut ile aramızda yalnızca ilçe sınırı var. Otuz yılı aşkın süredir Elvankent\'in sitelerinde, Eryaman\'ın etaplarında, Bağlıca\'nın müstakil evlerinde, Ahimesut ve Şeyh Şamil\'in eski apartmanlarında çalışıyoruz.',
        'Etimesgut\'a giden de bizzat usta: Recep Usta ya da Sezer Usta. İkimiz de Ustalık ve Usta Öğreticilik belgeli, Ankara genelinde yetkili elektrikçiyiz. Kapıdan girince önce ölçüyoruz; arızanın sebebini size gösteriyor, yapılacak işi ve ücretini söylüyoruz. Siz kabul etmeden işe başlamıyoruz, kabul ettiğiniz ücret de iş sonunda aynı kalıyor.',
        'Etimesgut\'tan en çok gelen telefonlar şunlar: yeni sitede atan kaçak akım rölesi, eski dairede ısınan sigorta kutusu, taşınma sonrası avize ve spot, müstakil evde bahçe hattı, dükkanda üç faz besleme. Araçta sigorta, röle, kablo ve armatür hep yanımızda; Etimesgut\'a gelip "parça alıp geleyim" diye geri dönmüyoruz. Her gün 08:00–23:00 arası arayabilirsiniz.',
      ],
      highlightedServices: ['elektrik-ariza', 'ev-elektrik-tesisati', 'elektrik-pano-montaji', 'avize-montaji'],
      localNotes: [
        {
          title: 'Elvankent ve Eryaman siteleri',
          text: 'Büyük sitelerde en sık sorun, kaçak akım rölesinin sebepsiz gibi görünen atmasıdır; çoğu zaman nemli bir banyo armatürü ya da balkondaki prizden çıkar. Hattı tek tek ayırıp suçluyu buluyoruz, röleyi iptal etmeden çözüyoruz. Site yönetimlerinin merdiven otomatı, otopark ve hidrofor işlerine de bakıyoruz.',
        },
        {
          title: 'Ahimesut, Şeyh Şamil ve Etimesgut merkezin eski binaları',
          text: 'Eski binalarda daire panosu hâlâ porselen sigortalı olabiliyor, prizlerde topraklama hattı bulunmayabiliyor. Panoyu otomat sigortalı ve kaçak akım röleli olarak yeniliyor, topraklamayı ölçüp eksikse tamamlıyoruz. Duvar kırmadan yapılabilecek kısmı önce söylüyoruz.',
        },
        {
          title: 'Bağlıca, Göksu ve Yapracık\'ın müstakil evleri',
          text: 'Müstakil evde ev içi tesisatın yanında bahçe kapısı otomatiği, su motoru, sulama ve bahçe aydınlatması da işin içine giriyor. Dış mekana çıkan her hattı ayrı sigortaya ve kaçak akım korumasına bağlıyor, toprağa gömülen kabloyu uygun boruyla döşüyoruz.',
        },
        {
          title: 'Etimesgut\'taki dükkan ve atölyeler',
          text: 'Cadde üstü dükkan, kafe, oto yıkama ve küçük imalathanelerde üç faz hat, pano kurulumu, kompresör ve makine bağlantısı yapıyoruz. Müşteriniz varken elektriği kesmemek için işi açılıştan önce ya da kapanıştan sonra planlıyoruz.',
        },
      ],
      neighborhoods: ['Elvankent', 'Eryaman', 'Bağlıca', 'Göksu', 'Alsancak', 'Şeyh Şamil', 'Ahimesut', 'Piyade', 'Atakent', 'Şeker', 'Devlet', 'Yapracık', 'Süvari', 'Topçu'],
      faq: [
        {
          q: 'Etimesgut\'a aynı gün geliyor musunuz?',
          a: 'Evet. Yenikent\'teki dükkanımız Etimesgut\'a komşu; Elvankent ve Eryaman tarafına ayrıca yakınız. Aradığınızda elimizdeki işe bakıp kaçta orada olacağımızı açıkça söylüyoruz.',
        },
        {
          q: 'Kaçak akım rölesi sürekli atıyor, rölede mi sorun var?',
          a: 'Genelde röle değil, röle görevini yapıyor: bir yerde kaçak var demektir. Sık sebepler nemli banyo armatürü, balkon ya da bahçe prizi, su ısıtıcısı ve çamaşır makinesidir. Röleyi köprüleyip iptal etmeyin; gelip kaçağı ölçerek buluyoruz.',
        },
        {
          q: 'Etimesgut\'ta eski sigorta kutusunu yeniliyor musunuz?',
          a: 'Yeniliyoruz. Porselen sigortalı eski kutuyu otomat sigortalı, kaçak akım röleli panoya çeviriyor, hatları mutfak, banyo, klima gibi ayrı sigortalara bölüyoruz. Böylece bir cihaz arıza yapınca bütün ev karanlıkta kalmıyor.',
        },
        {
          q: 'Gelen kişi usta mı, belgeniz var mı?',
          a: 'İşe Recep Usta ya da Sezer Usta gelir. İkimizin de Ustalık ve Usta Öğreticilik belgesi var; Etimesgut dahil Ankara genelinde yetkili elektrikçi olarak çalışıyoruz. Kapıda belge sormanız bizi memnun eder.',
        },
        {
          q: 'Mahallenin tamamında elektrik yok, sizi mi aramalıyım?',
          a: 'Hayır, o durumda önce 186 elektrik arıza hattını arayın; şebeke kesintisini dağıtım şirketi giderir. Komşularınızda elektrik var, yalnızca sizde yoksa sorun bina ya da daire içindedir, o zaman bize ulaşın.',
        },
        {
          q: 'Ücreti nasıl belirliyorsunuz?',
          a: 'Priz ekleme, avize ve spot takma gibi işlerde WhatsApp\'a atacağınız fotoğrafa bakıp yaklaşık ücreti baştan söylüyoruz. Arızada önce sebebi buluyor, sonra ücreti söylüyoruz; onayınızla başlıyoruz, sonradan ek ücret çıkarmıyoruz.',
        },
      ],
      seoTitle: 'Etimesgut Elektrikçi ve Elektrik Ustası – Aynı Gün | Demir Elektrik',
      seoTags: [
        'Etimesgut Elektrik Ustası',
        'Etimesgut Yetkili Elektrikçi',
        'Etimesgut Belgeli Elektrikçi',
        'Etimesgut Yakınımdaki Elektrikçi',
        'Etimesgut Elektrik Arızası',
        'Etimesgut Kaçak Akım Rölesi Atıyor',
        'Etimesgut Sigorta Atıyor',
        'Etimesgut Elektrikçi Fiyatları',
        'Etimesgut Ev Elektrikçisi',
        'Etimesgut Sigorta Kutusu Değişimi',
        'Etimesgut Avize Takma',
        'Etimesgut Dükkan Elektrikçisi',
        'Elvankent Elektrik Ustası',
        'Bağlıca Elektrikçi',
        'Ahimesut Elektrikçi',
        'Etimesgut Merkez Elektrikçi',
      ],
      seoDescription:
        'Etimesgut elektrikçi: Elvankent, Eryaman, Bağlıca ve merkeze aynı gün belgeli usta. Kaçak akım, sigorta kutusu, tesisat, avize. Fiyat işe başlamadan. 08:00–23:00 ☎ 0506 254 76 78',
    },
  },
  {
    name: 'Eryaman',
    slug: 'eryaman-elektrikci',
    type: 'semt',
    parent: 'Etimesgut',
    featured: true,
    content: {
      h1: 'Eryaman Elektrikçi ve Elektrik Ustası',
      subtitle: 'Eryaman\'ın etaplarına ve sitelerine Yenikent\'teki dükkandan belgeli usta geliyor: arıza, sigorta kutusu, kaçak akım rölesi, avize ve Led.',
      intro: [
        'Eryaman\'da elektrikçi arıyorsanız bizi çağırdığınızda kapıya gelen kişi bizzat usta olur: Recep Usta ya da Sezer Usta. Dükkanımız Sincan Yenikent\'te, Menderes Mahallesi Alparslan Caddesi No:24\'te; Eryaman\'ın etaplarına, Güzelkent\'e ve Tunahan tarafına her gün gidip geliyoruz. İkimiz de ustalık ve usta öğreticilik belgeli, yetkili elektrikçiyiz; bu işi otuz yılı aşkın süredir yapıyoruz.',
        'Eryaman\'daki blokların çoğu 1990\'lar ile 2000\'lerde teslim edildi. O yıllarda çekilen tesisat, bugünün ankastre fırınını, klimasını, kurutma makinesini aynı anda kaldırmak için yapılmadı. Bu yüzden Eryaman\'dan en sık aldığımız telefonlar şunlar: akşam yemeği saatinde atan sigorta, sebebi bulunamayan kaçak akım rölesi, ısınıp kararan prizler ve hâlâ porselen sigortalı eski daire panoları.',
        'Kapıdan girince önce ölçüyoruz. Arızanın nereden çıktığını size gösteriyor, ne yapılacağını ve ücretini işe başlamadan söylüyoruz; siz onaylamadan başlamıyoruz, iş sonunda ücret değişmiyor. Araçta sigorta, röle, kablo, priz ve armatür hep yanımızda; Eryaman\'a gelip parça almaya geri dönmüyoruz. Her gün 08:00 ile 23:00 arası arayabilirsiniz.',
      ],
      highlightedServices: ['elektrik-ariza', 'elektrik-pano-montaji', 'ev-elektrik-tesisati', 'avize-montaji'],
      localNotes: [
        {
          title: 'Eski etaplarda sigorta kutusu ve kaçak akım rölesi',
          text: 'Eryaman\'ın eski etaplarında daire panosunda kaçak akım rölesi olmayabiliyor ya da tek röle bütün evi koruyor. Panoyu otomat sigortalı, kaçak akım röleli yeni kutuya çeviriyor; mutfak, banyo, klima ve çamaşır makinesini ayrı sigortalara bölüyoruz. Bir cihaz arıza yapınca bütün ev karanlıkta kalmıyor.',
        },
        {
          title: 'Sürekli atan kaçak akım rölesi',
          text: 'Rölenin attığı her seferde sebep bir yerdeki kaçaktır; çoğu zaman nem almış banyo armatürü, balkon prizi, su ısıtıcısı ya da çamaşır makinesidir. Hattı tek tek ayırıp kaçağı ölçerek buluyoruz. Röleyi iptal etmeyi ya da köprülemeyi önermeyiz; röle can güvenliği içindir.',
        },
        {
          title: 'Site ortak alanları ve yönetimler',
          text: 'Eryaman\'daki site yönetimleriyle merdiven otomatiği, sensörlü koridor armatürü, otopark aydınlatması, hidrofor ve bina ana panosu işlerinde çalışıyoruz. İşi sakinleri en az rahatsız edecek saatte planlıyor, bitince yöneticiye yapılanı tek tek gösteriyoruz.',
        },
        {
          title: 'Taşınma ve tadilat sonrası aydınlatma',
          text: 'Eryaman\'a yeni taşınanlardan en çok avize takma, asma tavan spot, şerit Led ve gizli ışık işi geliyor. Ağır avizede tavan dübelini ayrıca kontrol ediyor, Led sürücüsünü doğru seçiyoruz ki ışıklar titremesin ve erken bozulmasın.',
        },
      ],
      neighborhoods: [
        'Eryaman 1. Etap',
        'Eryaman 2. Etap',
        'Eryaman 3. Etap',
        'Eryaman 4. Etap',
        'Eryaman 5. Etap',
        'Eryaman 6. Etap',
        'Güzelkent',
        'Tunahan',
        'Yeşilova',
        'Elvankent',
        'Göksu',
      ],
      faq: [
        {
          q: 'Eryaman\'a aynı gün geliyor musunuz?',
          a: 'Evet. Yenikent\'teki dükkanımızdan Eryaman\'a her gün gidip geliyoruz. Aradığınızda elimizdeki işe bakıp kaçta orada olacağımızı açıkça söylüyoruz; söylediğimiz saatte geliyoruz.',
        },
        {
          q: 'Eryaman\'daki eski sigorta kutusunu değiştiriyor musunuz?',
          a: 'Değiştiriyoruz. Porselen sigortalı ya da rölesiz eski kutuyu otomat sigortalı, kaçak akım röleli yeni panoya çeviriyor, hatları ayrı sigortalara bölüp etiketliyoruz. Çoğu dairede iş aynı gün biter.',
        },
        {
          q: 'Kaçak akım rölesi durmadan atıyor, ne yapmalıyım?',
          a: 'Röleyi iptal etmeyin; görevini yapıyor, bir yerde kaçak var demektir. Bizi arayın, hattı ayırarak kaçağın hangi cihazda ya da hangi prizde olduğunu ölçüp buluyor, onu tamir ediyoruz.',
        },
        {
          q: 'Gelen kişi usta mı, belgeniz var mı?',
          a: 'İşe Recep Usta ya da Sezer Usta gelir; çırak göndermiyoruz. İkimizin de ustalık ve usta öğreticilik belgesi var, Ankara genelinde yetkili elektrikçi olarak çalışıyoruz.',
        },
        {
          q: 'Bütün mahallede elektrik yok, sizi mi aramalıyım?',
          a: 'Hayır, önce 186 elektrik arıza hattını arayın; şebeke kesintisini dağıtım şirketi giderir. Komşularınızda elektrik varsa ve yalnızca sizde yoksa sorun daire ya da bina içindedir, o zaman bize ulaşın.',
        },
        {
          q: 'Ücreti nasıl belirliyorsunuz?',
          a: 'Avize, spot, priz ekleme gibi işlerde WhatsApp\'a atacağınız fotoğrafa bakıp yaklaşık ücreti baştan söylüyoruz. Arızada önce sebebi bulup sonra ücreti söylüyoruz; onayınızla başlıyoruz, sonradan ek ücret çıkarmıyoruz.',
        },
      ],
      seoTitle: 'Eryaman Elektrikçi ve Elektrik Ustası – Aynı Gün | Demir Elektrik',
      seoTags: [
        'Eryaman Elektrik Ustası',
        'Eryaman Yetkili Elektrikçi',
        'Eryaman Belgeli Elektrikçi',
        'Eryaman Yakınımdaki Elektrikçi',
        'Eryaman Elektrik Arızası',
        'Eryaman Kaçak Akım Rölesi Atıyor',
        'Eryaman Sigorta Atıyor',
        'Eryaman Sigorta Kutusu Değişimi',
        'Eryaman Ana Şalter Değişimi',
        'Eryaman Avize Montajı',
        'Eryaman Spot ve Led Montajı',
        'Eryaman Elektrikçi Fiyatları',
        'Eryaman Site Elektrikçisi',
        'Güzelkent Elektrikçi',
        'Tunahan Elektrikçi',
        'Eryaman Etap Elektrikçi',
      ],
      seoDescription:
        'Eryaman elektrikçi: etaplara ve sitelere aynı gün belgeli usta. Sigorta kutusu, kaçak akım rölesi, arıza, avize ve Led. Fiyat işe başlamadan. ☎ 0506 092 58 16',
    },
  },
  {
    name: 'Yenimahalle',
    slug: 'yenimahalle-elektrikci',
    type: 'ilce',
    featured: true,
    content: {
      h1: 'Yenimahalle Elektrikçi',
      subtitle: 'Demetevler\'den Batıkent\'e, İvedik OSB\'den Çayyolu\'na Yenimahalle\'nin tamamına elektrik hizmeti.',
      intro: [
        'Yenimahalle, Ankara\'nın en kalabalık ve en çeşitli ilçelerinden biri: Demetevler ve Yenimahalle merkezdeki eski apartmanlar, Batıkent ve Çayyolu\'ndaki siteler, İvedik Organize Sanayi ve Ostim\'deki üretim tesisleri aynı ilçede yer alıyor. Demir Elektrik olarak Yenimahalle\'nin bu farklı ihtiyaçlarının tamamına hizmet veriyoruz.',
        'Sincan\'dan Yenimahalle\'ye ana arterler üzerinden hızlı ulaşım sağlıyoruz. Konut arızaları ve tesisat işlerinin yanı sıra İvedik ve Ostim\'deki atölyelerin pano, makine bağlantısı ve arıza işlerinde de deneyimliyiz.',
      ],
      highlightedServices: ['elektrik-ariza', 'elektrik-tesisati', 'elektrik-pano-montaji', 'magaza-elektrik-tesisati'],
      localNotes: [
        {
          title: 'İvedik OSB ve Ostim',
          text: 'İvedik Organize Sanayi ve Ostim\'deki küçük ve orta ölçekli atölyelerde üç faz hat çekimi, kumanda panosu, kompanzasyon ve makine elektrik bağlantısı yapıyoruz.',
        },
        {
          title: 'Demetevler ve eski apartmanlar',
          text: 'Demetevler, Yenimahalle merkez ve Karşıyaka\'daki eski binalarda kolon hattı ve sayaç panosu yenileme, daire tesisatı ve kaçak akım koruması ekleme işlerinde çalışıyoruz.',
        },
        {
          title: 'Çayyolu ve Ümitköy siteleri',
          text: 'Çayyolu, Ümitköy ve Alacaatlı bölgesindeki site ve villalarda aydınlatma tasarımı, spot, LED şerit ve avize montajı yapıyoruz.',
        },
      ],
      neighborhoods: ['Demetevler', 'Batıkent', 'Çayyolu', 'Ümitköy', 'Karşıyaka', 'İvedik', 'Ostim', 'Yeşilevler', 'Ragıp Tüzün', 'Alacaatlı', 'Kentkoop', 'Turgut Özal'],
      faq: [
        {
          q: 'İvedik OSB\'deki atölyemize üç faz hat çekebilir misiniz?',
          a: 'Evet. İvedik ve Ostim\'deki atölyelerde pano kurulumu, üç faz hat çekimi ve makine enerji bağlantılarını yapıyoruz.',
        },
        {
          q: 'Çayyolu\'na spot ve avize montajı için geliyor musunuz?',
          a: 'Evet. Çayyolu, Ümitköy ve Alacaatlı bölgesine aydınlatma montajı ve elektrik tesisatı işleri için hizmet veriyoruz.',
        },
      ],
      seoTitle: 'Yenimahalle Elektrikçi | Arıza, Tesisat, İvedik OSB Pano | Demir Elektrik',
      seoDescription:
        'Yenimahalle elektrikçi: Demetevler, Batıkent, Çayyolu, İvedik ve Ostim\'de elektrik arıza, tesisat, pano montajı ve aydınlatma hizmeti. Demir Elektrik: 0506 254 76 78.',
    },
  },
  {
    name: 'Batıkent',
    slug: 'batikent-elektrikci',
    type: 'semt',
    parent: 'Yenimahalle',
    featured: true,
    content: {
      h1: 'Batıkent Elektrikçi',
      subtitle: 'Batıkent kooperatif sitelerinde tesisat yenileme, arıza ve aydınlatma hizmeti.',
      intro: [
        'Batıkent, Türkiye\'nin en büyük kooperatif konut projelerinden biri olarak kuruldu ve bugün yüz binlerce kişinin yaşadığı, büyük bölümü site düzeninde bir yerleşim. Kentkoop, Batı Sitesi, Yuva ve Mesa gibi bölgelerdeki blokların önemli bir kısmı 1980\'ler ve 90\'larda yapıldığı için elektrik tesisatı yenileme talepleri Batıkent\'te oldukça yaygın.',
        'Sincan ve Batıkent arasındaki mesafe kısa olduğu için arızalara hızlı ulaşıyoruz. Batıkent metro hattı çevresindeki iş yerleri ve AVM\'lerdeki mağazalara da aydınlatma ve tadilat elektrik hizmeti veriyoruz.',
      ],
      highlightedServices: ['elektrik-ariza', 'ev-elektrik-tesisati', 'bina-elektrik-tesisati', 'spot-montaji'],
      localNotes: [
        {
          title: 'Kooperatif blokları ve tesisat yenileme',
          text: 'Batıkent\'in eski kooperatif bloklarında daire içi tesisat yenileme, sigorta kutusu değişimi ve topraklama düzenlemeleri en sık yaptığımız işler.',
        },
        {
          title: 'Site yönetimleri',
          text: 'Blok merdiven otomatları, bahçe aydınlatması, hidrofor ve asansör besleme hatları konusunda Batıkent site yönetimleriyle çalışıyoruz.',
        },
        {
          title: 'Batıkent ticari alanları',
          text: 'Batıkent merkez ve AVM\'lerdeki mağaza, kafe ve ofislerde vitrin aydınlatması, ray spot ve tadilat elektrik işleri yapıyoruz.',
        },
      ],
      neighborhoods: ['Kentkoop', 'Batı Sitesi', 'Yuva', 'Mesa Koru', 'Kardelen', 'Çiğdemtepe', 'Güzelyaka', 'Burç', 'Ergazi'],
      faq: [
        {
          q: 'Batıkent\'teki eski dairemizin tesisatı yenilenmeli mi?',
          a: '30 yaşını geçmiş, topraklaması olmayan veya sık sigorta atan tesisatlarda yenileme öneriyoruz. Yerinde kontrol ile dairenizin durumunu net olarak paylaşıyoruz.',
        },
        {
          q: 'Batıkent\'e hafta sonu geliyor musunuz?',
          a: 'Evet. Haftanın her günü 08:00 – 23:00 arasında Batıkent\'e hizmet veriyoruz.',
        },
      ],
      seoTitle: 'Batıkent Elektrikçi | Tesisat Yenileme ve Elektrik Arıza | Demir Elektrik',
      seoDescription:
        'Batıkent elektrikçi: kooperatif sitelerinde tesisat yenileme, sigorta kutusu değişimi, elektrik arıza, site ortak alan elektriği ve spot montajı. Demir Elektrik: 0506 254 76 78.',
    },
  },
  {
    name: 'Çankaya',
    slug: 'cankaya-elektrikci',
    type: 'ilce',
    featured: true,
    content: {
      h1: 'Çankaya Elektrikçi',
      subtitle: 'Kızılay\'dan Oran\'a, ofis ve plazalardan konutlara Çankaya geneli elektrik hizmeti.',
      intro: [
        'Çankaya, Ankara\'nın ticari ve idari merkezi. Kızılay, Kavaklıdere ve Çukurambar\'daki ofisler, plazalar ve mağazalar; Oran, Çayyolu ve Bahçelievler\'deki konutlar Çankaya\'nın elektrik ihtiyacını hem çeşitli hem de yoğun kılıyor. Demir Elektrik olarak Çankaya\'daki konut ve ticari müşterilerimize arıza, tesisat, aydınlatma ve pano hizmeti sunuyoruz.',
        'Çankaya\'daki ofis ve mağaza işlerinde mesai saatleri dışında çalışma talebiyle sık karşılaşıyoruz. 08:00 – 23:00 çalışma saatlerimiz sayesinde tadilat ve aydınlatma işlerini iş yerinizin kapalı olduğu saatlere planlayabiliyoruz.',
      ],
      highlightedServices: ['magaza-elektrik-tesisati', 'elektrik-ariza', 'spot-montaji', 'led-aydinlatma'],
      localNotes: [
        {
          title: 'Ofis ve plaza elektriği',
          text: 'Kızılay, Kavaklıdere, Çukurambar ve Balgat\'taki ofislerde priz ve data hatları, LED panel aydınlatma, pano düzenleme ve tadilat elektrik işleri yapıyoruz.',
        },
        {
          title: 'Mağaza ve kafe aydınlatması',
          text: 'Tunalı Hilmi, Kızılay ve AVM\'lerdeki mağaza ve kafelerde ray spot, dekoratif aydınlatma ve vitrin elektrik uygulamaları yapıyoruz.',
        },
        {
          title: 'Eski Çankaya apartmanları',
          text: 'Bahçelievler, Emek, Maltepe ve Cebeci\'deki eski binalarda tesisat yenileme, kolon hattı ve sayaç panosu düzenlemelerinde deneyimliyiz.',
        },
      ],
      neighborhoods: ['Kızılay', 'Kavaklıdere', 'Çukurambar', 'Balgat', 'Bahçelievler', 'Emek', 'Oran', 'Çayyolu', 'Ayrancı', 'Dikmen', 'Cebeci', 'Maltepe', 'Yıldız', 'Birlik'],
      faq: [
        {
          q: 'Çankaya\'daki ofisimizde mesai dışı çalışabilir misiniz?',
          a: 'Evet. Ofis ve mağaza işlerini 08:00 – 23:00 saatleri içinde, iş yerinizin kapalı olduğu saatlere göre planlayabiliyoruz.',
        },
        {
          q: 'Sincan\'dan Çankaya\'ya arıza için gelir misiniz?',
          a: 'Evet. Ankara\'nın tüm ilçelerine olduğu gibi Çankaya\'ya da arıza ve tesisat işleri için gidiyoruz. Aradığınızda tahmini varış süresini paylaşıyoruz.',
        },
      ],
      seoTitle: 'Çankaya Elektrikçi | Ofis, Mağaza ve Konut Elektrik | Demir Elektrik',
      seoDescription:
        'Çankaya elektrikçi: Kızılay, Çukurambar, Balgat, Bahçelievler ve Oran\'da elektrik arıza, ofis ve mağaza elektriği, spot, LED ve tesisat hizmeti. Demir Elektrik: 0506 254 76 78.',
    },
  },
  {
    name: 'Keçiören',
    slug: 'kecioren-elektrikci',
    type: 'ilce',
    featured: true,
    content: {
      h1: 'Keçiören Elektrikçi',
      subtitle: 'Ankara\'nın en kalabalık ilçesinde apartman, daire ve iş yeri elektrik hizmeti.',
      intro: [
        'Keçiören, nüfusuyla Ankara\'nın en kalabalık ilçelerinden biri ve büyük bölümü çok katlı apartmanlardan oluşuyor. Etlik, Ovacık, Kalaba, Ayvalı, Bağlum ve Keçiören merkezdeki apartman ve dairelerde elektrik arızası, tesisat yenileme ve aydınlatma montajı en sık aldığımız talepler.',
        'Keçiören\'de yoğun apartmanlaşma nedeniyle bina yönetimleriyle ortak alan elektriği, sayaç panosu ve merdiven aydınlatması konularında sık çalışıyoruz. Kentsel dönüşümle yenilenen binalarda ise sıfırdan daire tesisatı ve pano kurulumu yapıyoruz.',
      ],
      highlightedServices: ['elektrik-ariza', 'bina-elektrik-tesisati', 'ev-elektrik-tesisati', 'avize-montaji'],
      localNotes: [
        {
          title: 'Apartman ortak alanları',
          text: 'Keçiören\'deki apartmanlarda merdiven otomatı, sayaç panosu, kolon hattı ve asansör besleme hattı işlerinde bina yönetimleriyle çalışıyoruz.',
        },
        {
          title: 'Kentsel dönüşüm binaları',
          text: 'Yenilenen binalarda projeye uygun daire tesisatı, pano kurulumu ve ortak alan aydınlatması yapıyoruz.',
        },
        {
          title: 'Keçiören iş yerleri',
          text: 'Etlik ve Keçiören merkezdeki mağaza, market ve kafelerde aydınlatma, priz sistemleri ve pano işleri yapıyoruz.',
        },
      ],
      neighborhoods: ['Etlik', 'Ovacık', 'Kalaba', 'Ayvalı', 'Bağlum', 'Subayevleri', 'Aktepe', 'Kuşcağız', 'Yükseltepe', 'Şenlik', 'Güçlükaya', 'Basınevleri'],
      faq: [
        {
          q: 'Keçiören\'de apartmanımızın sayaç panosunu yenileyebilir misiniz?',
          a: 'Evet. Sayaç panosu ve kolon hattı yenileme işlerini bina yönetimiyle planlayıp bina sakinlerini en az etkileyecek şekilde yapıyoruz.',
        },
        {
          q: 'Keçiören\'e Sincan\'dan ulaşmanız ne kadar sürüyor?',
          a: 'Trafiğe göre değişmekle birlikte Keçiören\'e ana arterler üzerinden makul sürede ulaşıyoruz. Aradığınızda net bir süre veriyoruz.',
        },
      ],
      seoTitle: 'Keçiören Elektrikçi | Apartman ve Daire Elektrik Arıza | Demir Elektrik',
      seoDescription:
        'Keçiören elektrikçi: Etlik, Ovacık, Kalaba, Ayvalı ve Bağlum\'da elektrik arıza, apartman elektriği, daire tesisatı, sayaç panosu ve avize montajı. Demir Elektrik: 0506 254 76 78.',
    },
  },
  {
    name: 'Mamak',
    slug: 'mamak-elektrikci',
    type: 'ilce',
    featured: true,
    content: {
      h1: 'Mamak Elektrikçi',
      subtitle: 'Mamak\'ın dönüşen mahallelerinde arıza, tesisat ve aydınlatma hizmeti.',
      intro: [
        'Mamak, kentsel dönüşümün en yoğun yaşandığı Ankara ilçelerinden biri. Bir yanda Abidinpaşa, Tuzluçayır, Kutludüğün ve Akdere gibi eski yerleşimler, diğer yanda Natoyolu ve Kusunlar çevresinde yükselen yeni siteler var. Demir Elektrik olarak Mamak\'ın hem eski hem yeni konutlarında elektrik arızası, tesisat ve aydınlatma hizmeti veriyoruz.',
        'Eski Mamak konutlarında topraklamasız ve düşük kapasiteli tesisatlarla sık karşılaşıyoruz. Bu tesisatları güvenli hale getirmek, sigorta kutularını yenilemek ve prizleri güçlendirmek Mamak\'taki işlerimizin önemli bir kısmını oluşturuyor.',
      ],
      highlightedServices: ['elektrik-ariza', 'elektrik-tesisati', 'ev-elektrik-tesisati', 'led-aydinlatma'],
      localNotes: [
        {
          title: 'Eski konutlarda güvenlik odaklı yenileme',
          text: 'Tuzluçayır, Akdere ve Abidinpaşa\'daki eski evlerde topraklama, kaçak akım rölesi ve sigorta kutusu yenileme işlerini önceliklendiriyoruz.',
        },
        {
          title: 'Yeni siteler ve TOKİ konutları',
          text: 'Natoyolu, Kusunlar ve Gökçeyurt çevresindeki yeni sitelerde spot, LED şerit ve avize montajı ile priz ekleme işleri yapıyoruz.',
        },
        {
          title: 'Mamak sanayi ve iş yerleri',
          text: 'Mamak\'taki atölye, depo ve iş yerlerinde pano, üç faz hat ve makine bağlantısı hizmeti veriyoruz.',
        },
      ],
      neighborhoods: ['Abidinpaşa', 'Tuzluçayır', 'Kutludüğün', 'Akdere', 'Natoyolu', 'Kusunlar', 'Gökçeyurt', 'Demirlibahçe', 'Ege', 'Şahintepe', 'Fahri Korutürk'],
      faq: [
        {
          q: 'Mamak\'taki eski evimizde elektrik çarpıyor, ne yapmalıyız?',
          a: 'Çarpılma hissi genellikle topraklama eksikliğinden kaynaklanır ve ciddi bir güvenlik riskidir. Yerinde kontrol ederek topraklama ve kaçak akım koruması ekliyoruz.',
        },
        {
          q: 'Mamak\'a arıza için ne zaman gelebilirsiniz?',
          a: 'Her gün 08:00 – 23:00 arasında Mamak\'a hizmet veriyoruz. Aradığınızda o günkü yoğunluğa göre net saat bilgisi paylaşıyoruz.',
        },
      ],
      seoTitle: 'Mamak Elektrikçi | Elektrik Arıza ve Tesisat Yenileme | Demir Elektrik',
      seoDescription:
        'Mamak elektrikçi: Abidinpaşa, Tuzluçayır, Natoyolu ve Akdere\'de elektrik arıza, tesisat yenileme, topraklama, sigorta kutusu ve aydınlatma montajı. Demir Elektrik: 0506 254 76 78.',
    },
  },
  {
    name: 'Gölbaşı',
    locative: "Gölbaşı'nda",
    slug: 'golbasi-elektrikci',
    type: 'ilce',
    featured: true,
    content: {
      h1: 'Gölbaşı Elektrikçi',
      subtitle: 'Gölbaşı villaları, siteleri ve iş yerleri için elektrik tesisatı, aydınlatma ve arıza hizmeti.',
      intro: [
        'Gölbaşı, Mogan Gölü çevresi ve İncek ile Ankara\'nın en yoğun villa ve müstakil konut bölgesi. Bu yapılar; bahçe aydınlatması, dış mekan hatları, havuz ve sulama elektriği, geniş pano sistemleri ve akıllı ev altyapısı gibi standart bir daireden çok daha kapsamlı elektrik ihtiyaçları taşır. Demir Elektrik olarak Gölbaşı\'nda villa elektrik tesisatı konusunda uzmanlaşmış hizmet sunuyoruz.',
        'Gölbaşı merkez ve Bahçelievler, Karşıyaka gibi mahallelerdeki apartman ve iş yerlerinde ise arıza, tesisat ve aydınlatma işlerini yapıyoruz. Gölbaşı Küçük Sanayi Sitesi ve çevredeki atölyelere pano ve makine bağlantısı hizmeti veriyoruz.',
      ],
      highlightedServices: ['villa-elektrik-tesisati', 'led-aydinlatma', 'elektrik-ariza', 'elektrik-pano-montaji'],
      localNotes: [
        {
          title: 'İncek ve Mogan çevresi villaları',
          text: 'İncek, Taşpınar ve Mogan çevresindeki villalarda komple elektrik tesisatı, bahçe ve peyzaj aydınlatması, havuz elektriği ve otomasyon altyapısı yapıyoruz.',
        },
        {
          title: 'Site ve müstakil evler',
          text: 'Gölbaşı\'ndaki müstakil evlerde dış cephe LED uygulamaları, garaj ve bahçe hatları ile pano düzenlemeleri yapıyoruz.',
        },
        {
          title: 'Gölbaşı iş yerleri ve sanayi',
          text: 'Gölbaşı merkez ve sanayi sitesindeki iş yerlerinde üç faz hat, pano ve aydınlatma işleri yapıyoruz.',
        },
      ],
      neighborhoods: ['İncek', 'Taşpınar', 'Bahçelievler', 'Karşıyaka', 'Eymir', 'Hacılar', 'Gaziosmanpaşa', 'Örencik', 'Kızılcaşar', 'Tulumtaş'],
      faq: [
        {
          q: 'İncek\'teki villamızın komple elektrik tesisatını yapabilir misiniz?',
          a: 'Evet. İncek ve Gölbaşı genelinde villa projelerinde tesisat, pano, aydınlatma ve otomasyon altyapısını başından sonuna kadar üstleniyoruz.',
        },
        {
          q: 'Havuz ve bahçe sulama sistemi için elektrik bağlantısı yapıyor musunuz?',
          a: 'Evet. Havuz pompası, sulama otomatiği ve dış mekan ekipmanları için neme dayanıklı, kaçak akım korumalı hatlar çekiyoruz.',
        },
      ],
      seoTitle: 'Gölbaşı Elektrikçi | Villa Elektrik Tesisatı ve Aydınlatma | Demir Elektrik',
      seoDescription:
        'Gölbaşı elektrikçi: İncek ve Mogan çevresinde villa elektrik tesisatı, bahçe aydınlatması, havuz elektriği, pano ve arıza hizmeti. Demir Elektrik: 0506 254 76 78.',
    },
  },
  {
    name: 'Pursaklar',
    slug: 'pursaklar-elektrikci',
    type: 'ilce',
    featured: true,
    content: {
      h1: 'Pursaklar Elektrikçi',
      subtitle: 'Pursaklar\'ın yeni konut bölgelerinde ve Saray sanayi alanında elektrik hizmeti.',
      intro: [
        'Pursaklar, Ankara\'nın kuzeyinde hızla gelişen ve büyük bölümü yeni sitelerden oluşan bir ilçe. Merkez, Saray, Altınova ve Yunus Emre mahallelerindeki yeni dairelerde spot, LED şerit ve avize montajı ile priz ekleme talepleri en sık aldığımız işler arasında.',
        'Saray bölgesindeki sanayi ve depo alanlarında ise pano montajı, üç faz hat çekimi ve makine elektrik bağlantısı yapıyoruz. Pursaklar\'daki ilkokul, yurt ve ticari işletmelere de aydınlatma ve tesisat hizmeti veriyoruz.',
      ],
      highlightedServices: ['spot-montaji', 'ev-elektrik-tesisati', 'elektrik-ariza', 'elektrik-pano-montaji'],
      localNotes: [
        {
          title: 'Yeni siteler ve teslim sonrası işler',
          text: 'Pursaklar\'daki yeni sitelerde daire teslim sonrası spot, avize, LED şerit, priz ekleme ve ankastre hattı işlerini yapıyoruz.',
        },
        {
          title: 'Saray sanayi ve depolar',
          text: 'Saray bölgesindeki atölye ve depolarda pano kurulumu, üç faz hat ve endüstriyel aydınlatma uygulamaları yapıyoruz.',
        },
        {
          title: 'Pursaklar iş yerleri',
          text: 'Pursaklar merkezdeki mağaza, market ve kafelerde vitrin aydınlatması, ray spot ve tadilat elektrik işleri yapıyoruz.',
        },
      ],
      neighborhoods: ['Merkez', 'Saray', 'Altınova', 'Yunus Emre', 'Fatih', 'Mimar Sinan', 'Ayyıldız', 'Tevfik İleri', 'Karacaören', 'Sirkeli'],
      faq: [
        {
          q: 'Pursaklar\'da yeni aldığımız dairenin spot ve avizelerini takar mısınız?',
          a: 'Evet. Pursaklar\'daki yeni sitelerde daire teslim sonrası spot, avize ve LED montajı için düzenli olarak hizmet veriyoruz.',
        },
        {
          q: 'Saray\'daki depomuza pano kurulumu için gelir misiniz?',
          a: 'Evet. Saray bölgesindeki depo ve atölyelere pano montajı, üç faz hat ve aydınlatma işleri için gidiyoruz.',
        },
      ],
      seoTitle: 'Pursaklar Elektrikçi | Spot, Tesisat ve Elektrik Arıza | Demir Elektrik',
      seoDescription:
        'Pursaklar elektrikçi: yeni sitelerde spot, avize ve LED montajı, daire tesisatı, elektrik arıza ve Saray sanayi bölgesinde pano hizmeti. Demir Elektrik: 0506 254 76 78.',
    },
  },
  {
    name: 'Kahramankazan',
    slug: 'kahramankazan-elektrikci',
    type: 'ilce',
    featured: true,
    content: {
      h1: 'Kahramankazan Elektrikçi',
      subtitle: 'Kahramankazan\'ın fabrika ve sanayi tesislerinde endüstriyel elektrik, pano ve otomasyon hizmeti.',
      intro: [
        'Kahramankazan, Ankara\'nın en önemli sanayi ilçelerinden biri. Anadolu OSB, Kazan Orta Ölçekli Sanayi ve çevredeki çok sayıda üretim tesisi, ilçeyi endüstriyel elektrik hizmeti için en yoğun çalıştığımız bölgelerden biri haline getiriyor. Sincan\'daki merkezimize yakınlığı sayesinde Kahramankazan\'daki tesislere hızlı ulaşıyoruz.',
        'Fabrika pano montajı, makine enerji bağlantıları, kompanzasyon, kablo tavası uygulamaları ve iş makinesi elektrik arızaları Kahramankazan\'da en sık yaptığımız işler. İlçe merkezindeki konut ve iş yerlerine de arıza, tesisat ve aydınlatma hizmeti veriyoruz.',
      ],
      highlightedServices: ['fabrika-elektrik', 'elektrik-pano-montaji', 'is-makinesi-elektrik-otomasyonu', 'elektrik-ariza'],
      localNotes: [
        {
          title: 'Anadolu OSB ve üretim tesisleri',
          text: 'Anadolu OSB ve Kazan sanayi bölgelerindeki fabrikalarda pano montajı, güç dağıtımı, makine enerji bağlantısı ve arıza tespiti yapıyoruz.',
        },
        {
          title: 'İş makineleri ve şantiyeler',
          text: 'Kahramankazan\'daki şantiye, taş ocağı ve lojistik tesislerinde iş makinesi elektrik arızaları ve kontrol sistemleri konusunda yerinde hizmet veriyoruz.',
        },
        {
          title: 'Kahramankazan merkez',
          text: 'İlçe merkezindeki konut ve iş yerlerinde elektrik arızası, tesisat ve aydınlatma montajı yapıyoruz.',
        },
      ],
      neighborhoods: ['Anadolu OSB', 'Fatih', 'Atatürk', 'Satıkadın', 'Saray', 'Kayı', 'Orhaniye', 'Güvenç', 'Ciğir'],
      faq: [
        {
          q: 'Kahramankazan\'daki fabrikamıza üretimi durdurmadan pano montajı yapabilir misiniz?',
          a: 'Çalışmayı vardiya dışı saatlere ya da hafta sonuna planlayarak üretim kaybını en aza indiriyoruz. Zorunlu kesintileri önceden bildiriyoruz.',
        },
        {
          q: 'Şantiyedeki iş makinemiz için Kahramankazan\'a gelir misiniz?',
          a: 'Evet. Kahramankazan ve çevresindeki şantiyelerde iş makinesi elektrik arızalarına yerinde müdahale ediyoruz.',
        },
      ],
      seoTitle: 'Kahramankazan Elektrikçi | Fabrika Elektrik ve Pano Montajı | Demir Elektrik',
      seoDescription:
        'Kahramankazan elektrikçi: Anadolu OSB ve sanayi tesislerinde fabrika elektrik, pano montajı, makine bağlantısı, iş makinesi elektrik ve arıza hizmeti. Demir Elektrik: 0506 254 76 78.',
    },
  },

  // ---------------------------------------------------------------- Diğer ilçeler (etiket olarak listelenir)
  { name: 'Altındağ', slug: 'altindag-elektrikci', type: 'ilce', featured: false },
  { name: 'Ayaş', slug: 'ayas-elektrikci', type: 'ilce', featured: false },
  { name: 'Bala', slug: 'bala-elektrikci', type: 'ilce', featured: false },
  { name: 'Beypazarı', slug: 'beypazari-elektrikci', type: 'ilce', featured: false },
  { name: 'Çamlıdere', slug: 'camlidere-elektrikci', type: 'ilce', featured: false },
  { name: 'Çubuk', slug: 'cubuk-elektrikci', type: 'ilce', featured: false },
  { name: 'Elmadağ', slug: 'elmadag-elektrikci', type: 'ilce', featured: false },
  { name: 'Evren', slug: 'evren-elektrikci', type: 'ilce', featured: false },
  { name: 'Güdül', slug: 'gudul-elektrikci', type: 'ilce', featured: false },
  { name: 'Haymana', slug: 'haymana-elektrikci', type: 'ilce', featured: false },
  { name: 'Kalecik', slug: 'kalecik-elektrikci', type: 'ilce', featured: false },
  { name: 'Kızılcahamam', slug: 'kizilcahamam-elektrikci', type: 'ilce', featured: false },
  { name: 'Nallıhan', slug: 'nallihan-elektrikci', type: 'ilce', featured: false },
  { name: 'Polatlı', slug: 'polatli-elektrikci', type: 'ilce', featured: false },
  { name: 'Şereflikoçhisar', slug: 'sereflikochisar-elektrikci', type: 'ilce', featured: false },
  { name: 'Akyurt', slug: 'akyurt-elektrikci', type: 'ilce', featured: false },
];

/** Ankara'nın 25 ilçesi (semtler hariç), alfabetik */
export const allDistricts = districts
  .filter((d) => d.type === 'ilce')
  .sort((a, b) => a.name.localeCompare(b.name, 'tr'));

/** Özgün içeriği olan, sayfası üretilecek bölgeler */
export const landingDistricts = districts.filter((d): d is District & { content: DistrictContent } => Boolean(d.content));

/** Ana sayfa / footer'da öne çıkarılan bölgeler */
export const featuredDistricts = districts.filter((d) => d.featured);

export function getDistrict(slug: string) {
  return landingDistricts.find((d) => d.slug === slug);
}

export function hasLanding(d: District): boolean {
  return Boolean(d.content);
}
