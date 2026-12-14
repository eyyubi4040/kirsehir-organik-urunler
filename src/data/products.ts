import { ASSETS } from "./assets";

export type ProductCategory =
  | "Tümü"
  | "Baklagil & Tahıl"
  | "Zeytin & Zeytinyağı"
  | "Baharat & Kiler"
  | "Kuruyemiş & Ceviz"
  | "Bal & Pekmez"
  | "Süt & Kahvaltılık"
  | "Soğuk Sıkım Yağ";

export interface ProductVariant {
  label: string;
  price: number;
}

export interface Product {
  id: string;
  slug: string;
  code: string;
  name: string;
  subtitle: string;
  category: Exclude<ProductCategory, "Tümü">;
  origin: string;
  harvestSeason: string;
  badge?: string;
  description: string;
  tastingNotes: string[];
  certifications: string[];
  image: string;
  featured?: boolean;
  variants: ProductVariant[];
}

export const CATEGORIES: ProductCategory[] = [
  "Tümü",
  "Baklagil & Tahıl",
  "Zeytin & Zeytinyağı",
  "Baharat & Kiler",
  "Kuruyemiş & Ceviz",
  "Bal & Pekmez",
  "Süt & Kahvaltılık",
  "Soğuk Sıkım Yağ",
];

export const PRODUCTS: Product[] = [
  {
    id: "kaman-ceviz-1",
    slug: "cografi-isaretli-kaman-1-cevizi",
    code: "KRS-01",
    name: "Coğrafi İşaretli Kaman-1 Cevizi",
    subtitle: "İnce kabuklu, yüksek yağ oranlı, gölgede kurutulmuş kelebek iç",
    category: "Kuruyemiş & Ceviz",
    origin: "Kaman / Hirfanlı",
    harvestSeason: "Ekim 2026",
    badge: "Coğrafi İşaretli",
    featured: true,
    description:
      "Kırşehir'in Kaman ilçesinde kimyasal gübre kullanılmadan yetişen tescilli Kaman-1 ağaçlarından tek tek elle toplanıp gölgede kurutulur. Dolgun açık krem rengi ve yüksek Omega-3 profiliyle öne çıkar.",
    tastingNotes: ["Tereyağımsı doku", "Hafif tatlı bitiş", "Sıfır acılık"],
    certifications: ["Zirai İlaçsız", "Doğal Gölge Kurutma", "Aflatoksin Analizli"],
    image: ASSETS.products.ceviz,
    variants: [
      { label: "500 g Kelebek İç", price: 390 },
      { label: "1 kg Kelebek İç", price: 740 },
      { label: "2 kg Kabuklu Mahsul", price: 680 },
    ],
  },
  {
    id: "tas-degirmen-bulgur",
    slug: "tas-degirmen-koy-bulguru",
    code: "KRS-02",
    name: "Taş Değirmen Köy Bulguru",
    subtitle: "Kazanlarda kaynatılıp güneşte kurutulan yerli sarı buğdaydan pilavlık ve köftelik",
    category: "Baklagil & Tahıl",
    origin: "Boztepe & Merkez Köyleri",
    harvestSeason: "Ağustos 2026",
    badge: "Taş Değirmen",
    featured: true,
    description:
      "Kırşehir bozkırının susuz tarımla yetişen yüksek proteinli yerli sert buğdayı büyük kazanlarda haşlanır, temiz bezlerde güneşte kurutulur ve geleneksel taş değirmende ağır devirde kırılır. Parlatma ve kimyasal işlem görmez.",
    tastingNotes: ["Yoğun buğday aroması", "Tane tane pişim", "Yüksek lif oranı"],
    certifications: ["Ata Tohumu Buğday", "Taş Değirmen Kırımı", "Parlatmasız"],
    image: ASSETS.products.bulgur,
    variants: [
      { label: "1 kg Pilavlık Bulgur", price: 145 },
      { label: "1 kg İnce Köftelik", price: 150 },
      { label: "2 kg Aile Paketi", price: 275 },
    ],
  },
  {
    id: "tas-degirmen-dugu",
    slug: "tas-degirmen-koy-dugusu",
    code: "KRS-03",
    name: "Taş Değirmen Köy Düğüsü (Düğü)",
    subtitle: "Düğü çorbası, kısır ve köfte için taş değirmenden elenmiş en ince sarı buğday özü",
    category: "Baklagil & Tahıl",
    origin: "Kırşehir Merkez & Boztepe",
    harvestSeason: "Ağustos 2026",
    badge: "Yöresel Öz",
    featured: true,
    description:
      "Kırşehir'de odun ateşinde kazanlarda haşlanıp güneşte kurutulan yerli sarı buğdayın taş değirmende bulgur kırımı sırasında ince eleklerden ayrılan en kıymetli bölümüdür. Kırşehir düğü çorbasına, analı kızlıya ve ev köftelerine benzersiz kıvam ve mis gibi buğday kokusu verir.",
    tastingNotes: ["İncecik homojen tane", "Hızlı şişen yumuşak doku", "Yoğun kavrulmamış buğday aroması"],
    certifications: ["Odun Ateşi Haşlama", "Taş Değirmen Elemesi", "Katkısız & Parlatmasız"],
    image: ASSETS.products.dugu,
    variants: [
      { label: "1 kg İnce Köy Düğüsü", price: 150 },
      { label: "2 kg Kiler Paketi", price: 285 },
    ],
  },
  {
    id: "dovme-bugday-yarmasi",
    slug: "dovme-bugday-yarmasi",
    code: "KRS-03",
    name: "Dövme Buğday Yarması",
    subtitle: "Keşkek, aşure ve yayla çorbaları için kabuğu soyulmuş yerli buğday",
    category: "Baklagil & Tahıl",
    origin: "Mucur & Akpınar",
    harvestSeason: "Ağustos 2026",
    badge: "Yeni Mahsul",
    featured: true,
    description:
      "Kırşehir'in serin yayla tarlalarından biçilen yerli buğdayın rüşeymini kaybetmeden geleneksel yöntemle dövülüp elenmesiyle hazırlanır. Çabuk özleşen kıvamıyla keşkek, ayran aşı ve köy çorbalarına eşsiz dolgunluk katar.",
    tastingNotes: ["İpeksi nişasta özü", "Hızlı kıvam alma", "Doğal rüşeymli"],
    certifications: ["Katkısız & Ağartmasız", "Yerli Kuru Tarım", "Yeni Mahsul"],
    image: ASSETS.products.yarma,
    variants: [
      { label: "1 kg Keşkeklik Yarma", price: 140 },
      { label: "1 kg Çorbalık Kırık Yarma", price: 145 },
      { label: "2 kg Kiler Paketi", price: 265 },
    ],
  },
  {
    id: "yerli-dermason-fasulye",
    slug: "kirsehir-yerli-dermason-kuru-fasulye",
    code: "KRS-04",
    name: "Yerli Dermason Kuru Fasulye",
    subtitle: "İnce kabuklu, dağılmadan lokum gibi pişen yeni mahsul köy fasulyesi",
    category: "Baklagil & Tahıl",
    origin: "Kızılırmak & Kaman Ovası",
    harvestSeason: "Eylül 2026",
    badge: "Kolay Pişim",
    featured: true,
    description:
      "Kızılırmak havzasının mineral zengini alüvyal topraklarında ilaçsız yetişen yerli dermason fasulyesi; ince kabuğu sayesinde haşlanırken kabuk atmaz, helme bırakarak tam kıvamında pişer.",
    tastingNotes: ["Kabuk atmayan doku", "Kremamsı iç yapı", "Doğal tatlımsı tat"],
    certifications: ["İlaçsız & GDO'suz", "Elekten Elle Seçilmiş", "Yeni Mahsul"],
    image: ASSETS.products.fasulye,
    variants: [
      { label: "1 kg Yerli Dermason", price: 195 },
      { label: "2 kg Kiler Paketi", price: 370 },
    ],
  },
  {
    id: "bozkir-kocbasi-nohut",
    slug: "bozkir-kocbasi-yerli-nohut",
    code: "KRS-05",
    name: "Bozkır Koçbaşı Yerli Nohut",
    subtitle: "Kırşehir kuru tarımının iri taneli, aromatik ve çabuk pişen nohudu",
    category: "Baklagil & Tahıl",
    origin: "Çiçekdağı & Boztepe",
    harvestSeason: "Ağustos 2026",
    badge: "Kuru Tarım",
    featured: true,
    description:
      "Orta Anadolu bozkırında yalnızca yağmur suyuyla yetişen yerli koçbaşı nohut; iri taneli yapısı, fındıksı aroması ve akşamdan ıslatıldığında kolayca yumuşayan dokusuyla klasik Anadolu mutfağının baş tacıdır.",
    tastingNotes: ["Fındıksı derin aroma", "İri dolgun tane", "Yüksek bitkisel protein"],
    certifications: ["Susuz Kuru Tarım", "Zirai Kalıntısız", "2026 Hasadı"],
    image: ASSETS.products.nohut,
    variants: [
      { label: "1 kg Koçbaşı Nohut", price: 175 },
      { label: "2 kg Kiler Paketi", price: 330 },
    ],
  },
  {
    id: "koy-mercimegi",
    slug: "yerli-kirmizi-ve-yesil-koy-mercimegi",
    code: "KRS-06",
    name: "Yerli Kırmızı & Yeşil Köy Mercimeği",
    subtitle: "Yağlama ve parlatma yapılmamış, yüksek demirli Anadolu yerli mercimeği",
    category: "Baklagil & Tahıl",
    origin: "Kırşehir Bozkır Tarlaları",
    harvestSeason: "Temmuz 2026",
    badge: "Doğal Eleme",
    featured: true,
    description:
      "Endüstriyel parlatma yağlarına maruz kalmadan doğrudan harman sonrası taşından ve sapından ayrıştırılan yerli kırmızı ve yeşil mercimek. Çorbada benzersiz renk ve toprak aroması, yeşil mercimekte dağılmayan dolgun tane sunar.",
    tastingNotes: ["Topraksı zengin lezzet", "Doğal mat görünüm", "Yüksek demir & lif"],
    certifications: ["Yağsız & Parlatmasız", "Yerli Tohum", "Taze Harman"],
    image: ASSETS.products.mercimek,
    variants: [
      { label: "1 kg Kırmızı Mercimek", price: 155 },
      { label: "1 kg Yeşil Mercimek", price: 165 },
      { label: "İkili Set (1 kg Kırmızı + 1 kg Yeşil)", price: 300 },
    ],
  },
  {
    id: "bozkir-kekik-bali",
    slug: "hakiki-bozkir-cicek-ve-kekik-bali",
    code: "KRS-07",
    name: "Hakiki Bozkır Çiçek & Kekik Balı",
    subtitle: "1.350 metre rakımlı yayla florasından ham, ısıl işlemsiz petek ve süzme",
    category: "Bal & Pekmez",
    origin: "Çiçekdağı & Mucur Yaylası",
    harvestSeason: "Ağustos 2026",
    badge: "Prolin Analizli",
    featured: true,
    description:
      "Orta Anadolu'nun endemik kekik, geven ve kır çiçekleriyle bezeli yüksek yaylalarında arıların kendi mumuna ördüğü, şeker takviyesiz ve pastörize edilmemiş ham baldır. Her sağım prolin ve diastaz değerleriyle belgelenir.",
    tastingNotes: ["Yabani kekik aroması", "Kadifemsi yoğunluk", "Boğazda sıcak iz"],
    certifications: ["Prolin > 780 mg/kg", "Ham & Filtresiz", "Antibiyotik Analizli"],
    image: ASSETS.products.bal,
    variants: [
      { label: "450 g Süzme Ham Bal", price: 460 },
      { label: "850 g Süzme Ham Bal", price: 840 },
      { label: "1 kg Karakovan Petek", price: 1120 },
    ],
  },
  {
    id: "odun-atesi-pekmez",
    slug: "odun-atesinde-uzum-pekmezi-ve-koftur",
    code: "KRS-08",
    name: "Odun Ateşinde Üzüm Pekmezi & Köftür",
    subtitle: "Kırşehir bağlarının beyaz toprağıyla kestirilmiş katkısız şıra",
    category: "Bal & Pekmez",
    origin: "Kırşehir Bağbaşı",
    harvestSeason: "Eylül 2026",
    badge: "Bakır Kazan",
    featured: false,
    description:
      "Bağbaşı'nın güneşte olgunlaşan çekirdekli üzümleri şırahanelerde ezilir, doğal pekmez toprağı ile durultulup bakır kazanlarda odun ateşinde ağır ağır kıvam alır. İlave şeker ve glikoz içermez.",
    tastingNotes: ["Karamelize üzüm özü", "Dengeli doğal tatlılık", "İpeksi akışkanlık"],
    certifications: ["Şeker İlavesiz", "Odun Ateşinde Pişirim", "Katkısız"],
    image: ASSETS.products.pekmez,
    variants: [
      { label: "750 g Cam Kavanoz Pekmez", price: 320 },
      { label: "500 g Cevizli Kırşehir Köftürü", price: 360 },
      { label: "Pekmez + Köftür İkili Kutu", price: 640 },
    ],
  },
  {
    id: "yayik-tereyagi-comlek",
    slug: "yayik-koy-tereyagi-ve-comlek-peyniri",
    code: "KRS-09",
    name: "Yayık Köy Tereyağı & Çömlek Peyniri",
    subtitle: "Mera besili inek sütünden yayık yağı ve toprak küpte dinlenmiş peynir",
    category: "Süt & Kahvaltılık",
    origin: "Boztepe & Akpınar",
    harvestSeason: "Haftalık Taze",
    badge: "Soğuk Zincir",
    featured: false,
    description:
      "Kırşehir bozkırının kekikli meralarında özgürce otlayan hayvanların sabah sütünden elde edilen yoğurtların yayıkta dövülmesiyle hazırlanır. Isı yalıtımlı buz akülü kutularda soğukluğunu koruyarak kapınıza ulaşır.",
    tastingNotes: ["Zengin mera aroması", "Doğal sarı renk", "Yoğun süt kokusu"],
    certifications: ["%100 Saf Süt Yağı", "Koruyucusuz", "Buz Akülü Kargo"],
    image: ASSETS.products.tereyagi,
    variants: [
      { label: "500 g Tuzsuz Yayık Tereyağı", price: 340 },
      { label: "1 kg Tuzsuz Yayık Tereyağı", price: 650 },
      { label: "500 g Toprak Çömlek Peyniri", price: 310 },
    ],
  },
  {
    id: "koy-tarhanasi-eriste",
    slug: "guneste-kurumus-koy-tarhanasi-ve-eriste",
    code: "KRS-10",
    name: "Köy Tarhanası & Bol Yumurtalı Erişte",
    subtitle: "21 gün ekşi mayalı fermantasyon, taş değirmen unu ve gezen tavuk yumurtası",
    category: "Baharat & Kiler",
    origin: "Kırşehir Kadın Kooperatifi",
    harvestSeason: "Yaz 2026",
    badge: "Kadın Emeği",
    featured: false,
    description:
      "Kapya biber, tarla domatesi, ev yoğurdu ve nohutun 21 gün boyunca doğal fermantasyona bırakılıp bez örtülerde kurutulmasıyla hazırlanan şifalı tarhana ve bıçak kesimi el yapımı köy eriştesi.",
    tastingNotes: ["Fermente ekşi derinlik", "Olgun biber aroması", "Dolgun buğday"],
    certifications: ["Taş Değirmen Unu", "21 Gün Fermantasyon", "El Kesimi"],
    image: ASSETS.products.tarhana,
    variants: [
      { label: "500 g Tatlı Köy Tarhanası", price: 210 },
      { label: "500 g Ev Yapımı Erişte", price: 195 },
      { label: "Kiler Seti (1 kg Tarhana + 1 kg Erişte)", price: 760 },
    ],
  },
  {
    id: "soguk-sikim-yaglar",
    slug: "soguk-sikim-kaman-ceviz-ve-corek-otu-yagi",
    code: "KRS-11",
    name: "Soğuk Sıkım Ceviz & Çörek Otu Yağı",
    subtitle: "36°C altında tek sıkım, rafine edilmemiş yüksek polifenollü yağlar",
    category: "Soğuk Sıkım Yağ",
    origin: "Kaman Atölyesi",
    harvestSeason: "Siparişe Özel",
    badge: "Soğuk Pres",
    featured: false,
    description:
      "Kavrulmamış yerli Kaman ceviz içi ve Anadolu çörek otu tohumlarının 36°C'yi geçmeyen soğuk preslerde tek seferde sıkılmasıyla elde edilir. Işık korumalı koyu kehribar cam şişelerde sunulur.",
    tastingNotes: ["Taze ceviz esansı", "Saf soğuk pres berraklığı", "Yüksek E vitamini"],
    certifications: ["36°C Soğuk Pres", "Rafine Edilmemiş", "UV Cam Şişe"],
    image: ASSETS.products.yag,
    variants: [
      { label: "250 ml Ceviz Yağı", price: 420 },
      { label: "250 ml Çörek Otu Yağı", price: 380 },
      { label: "Şifa İkilisi (2 x 250 ml)", price: 750 },
    ],
  },
  {
    id: "dogal-koy-zeytini",
    slug: "dogal-salamura-yesil-ve-siyah-koy-zeytini",
    code: "KRS-12",
    name: "Doğal Yeşil Kırma & Siyah Köy Zeytini",
    subtitle: "Kostiksiz, yalnızca kaya tuzu ve limonla olgunlaşan etli doğal salamura zeytin",
    category: "Zeytin & Zeytinyağı",
    origin: "Doğal Salamura Seçkisi",
    harvestSeason: "Kasım 2026 Hasadı",
    badge: "Kostiksiz",
    featured: true,
    description:
      "Hiçbir kimyasal tatlandırıcı, kostik veya boya kullanılmadan sadece kaya tuzu ve doğal suyla sabırla olgunlaştırılan iri etli kırma yeşil ve doğal sele siyah zeytin çeşitlerimiz mağazamızda taze kavanoz ve açık tartım seçenekleriyle sunulur.",
    tastingNotes: ["Etli ve dolgun doku", "Dengeli doğal tuz", "Ferah zeytin aroması"],
    certifications: ["Kostiksiz & Boyasız", "Kaya Tuzu Salamura", "Yeni Hasat"],
    image: ASSETS.products.zeytin,
    variants: [
      { label: "1 kg Kırma Yeşil Zeytin", price: 290 },
      { label: "1 kg Doğal Sele Siyah", price: 320 },
      { label: "2 kg Aile Kavanozu", price: 560 },
    ],
  },
  {
    id: "soguk-sikim-zeytinyagi",
    slug: "soguk-sikim-naturel-sizma-zeytinyagi",
    code: "KRS-13",
    name: "Soğuk Sıkım Natürel Sızma Zeytinyağı",
    subtitle: "Erken hasat, 0.4 düşük asit oranlı, taze çimen ve meyvemsi aromalı saf yağ",
    category: "Zeytin & Zeytinyağı",
    origin: "Erken Hasat Soğuk Pres",
    harvestSeason: "Kasım 2026 Sıkımı",
    badge: "Erken Hasat",
    featured: true,
    description:
      "Dalından toplandığı gün 27°C altında soğuk sıkım yöntemiyle elde edilen, filtresiz ve yüksek polifenollü natürel sızma zeytinyağı. Kahvaltıda çiğ tüketim ve tüm sıcak yemekler için yüksek besin değerini korur.",
    tastingNotes: ["Taze zeytin yaprağı kokusu", "Boğazda hafif yakıcılık", "0.4 Düşük Asit"],
    certifications: ["27°C Soğuk Sıkım", "Katkısız Saf Sızma", "Asit Analizli"],
    image: ASSETS.products.zeytinyagi,
    variants: [
      { label: "1 Litre Cam Şişe", price: 420 },
      { label: "2 Litre Ambalaj", price: 810 },
      { label: "5 Litre Aile Bidonu", price: 1950 },
    ],
  },
  {
    id: "taze-koy-baharatlari",
    slug: "taze-cekim-koy-baharatlari-seckisi",
    code: "KRS-14",
    name: "Taze Çekim Köy Baharatları",
    subtitle: "Güneşte kurutulmuş ipek pul biber, ekşi sumak, dağ kekiği, nane ve kimyon",
    category: "Baharat & Kiler",
    origin: "Değirmenimizde Taze Çekim",
    harvestSeason: "Haftalık Taze Öğütüm",
    badge: "Taze Çekim",
    featured: true,
    description:
      "Boyasız ve katkısız doğal köy biberleri, yüksek rakımlı bozkır dağ kekiği, ekşi doğal sumak ve nane kendi değirmenimizde ısıtmadan taze çekilir. Mağazamızda kapalı hijyenik haznelerden dilediğiniz gramajda tartılarak sunulur.",
    tastingNotes: ["Yoğun doğal uçucu yağ", "Parlak gerçek renk", "Katkısız & boyasız"],
    certifications: ["Boyasız & Katkısız", "Kendi Değirmenimizde", "Taze Tartım"],
    image: ASSETS.products.baharat,
    variants: [
      { label: "250 g İpek Pul Biber", price: 135 },
      { label: "250 g Doğal Sumak", price: 120 },
      { label: "250 g Bozkır Dağ Kekiği", price: 145 },
      { label: "Dörtlü Kiler Baharat Seti", price: 460 },
    ],
  },
];

export interface HarvestSeasonInfo {
  code: string;
  season: "İlkbahar" | "Yaz" | "Sonbahar" | "Kış";
  months: string;
  headline: string;
  summary: string;
  items: { name: string; location: string; status: string }[];
}

export const HARVEST_CALENDAR: HarvestSeasonInfo[] = [
  {
    code: "01",
    season: "İlkbahar",
    months: "Nisan — Haziran",
    headline: "Yayla meralarının uyanışı ve ilk taze süt sağımı",
    summary:
      "Bozkırın yüzlerce kır çiçeği ve yabani kekiği çiçek açarken mera sütünden altın sarısı yayık tereyağı ve taze köy peyniri üretimi başlar.",
    items: [
      { name: "Taze Yayık Tereyağı", location: "Boztepe Meraları", status: "Haftalık Üretim" },
      { name: "Yabani Kekik & Kır Otları", location: "Çiçekdağı Etekleri", status: "Gölgede Kurutma" },
      { name: "Taze Mera Peyniri", location: "Akpınar Köyleri", status: "Soğuk Zincir" },
    ],
  },
  {
    code: "02",
    season: "Yaz",
    months: "Temmuz — Ağustos",
    headline: "Harman mevsimi: Bulgur, yarma, nohut, mercimek ve yayla balı",
    summary:
      "Bozkırın altın sarısı tarlalarında buğday, nohut ve mercimek harmanı kalkar; taş değirmende köy bulguru ve yarma hazırlanır, 1.350m yayladan ham bal sağılır.",
    items: [
      { name: "Taş Değirmen Bulgur & Yarma", location: "Boztepe & Mucur", status: "Taze Harman" },
      { name: "Koçbaşı Nohut & Mercimek", location: "Çiçekdağı Tarlaları", status: "Kuru Tarım" },
      { name: "Hakiki Bozkır Kekik Balı", location: "1.350m Yayla Kovanları", status: "Analizli Sağım" },
    ],
  },
  {
    code: "03",
    season: "Sonbahar",
    months: "Eylül — Kasım",
    headline: "Kaman cevizi, dermason fasulye ve odun ateşinde bağ bozumu",
    summary:
      "Coğrafi işaretli Kaman-1 cevizleri ve Kızılırmak havzasının yerli dermason kuru fasulyesi hasat edilir; Bağbaşı üzümleri bakır kazanlarda pekmeze dönüşür.",
    items: [
      { name: "Yeni Mahsul Kaman-1 Cevizi", location: "Kaman / Hirfanlı", status: "Aktif Hasat" },
      { name: "Yerli Dermason Fasulye", location: "Kızılırmak Havzası", status: "Taze Eleme" },
      { name: "Odun Ateşinde Üzüm Pekmezi", location: "Bağbaşı Şırahaneleri", status: "Bakır Kazan" },
    ],
  },
  {
    code: "04",
    season: "Kış",
    months: "Aralık — Mart",
    headline: "Toprak çömlekte olgunlaşan peynir ve soğuk sıkım şifa",
    summary:
      "Toprak küplerde 6 ay dinlenen çömlek peynirleri açılır; yeni hasat Kaman cevizleri ve çörek otu tohumları siparişe özel 36°C soğuk presle sıkılır.",
    items: [
      { name: "6 Ay Dinlenmiş Çömlek Peyniri", location: "Doğal Mahzen", status: "Sınırlı Küp" },
      { name: "Soğuk Sıkım Ceviz Yağı", location: "Kaman Pres Atölyesi", status: "Siparişe Özel" },
      { name: "Soğuk Sıkım Çörek Otu Yağı", location: "Kaman Pres Atölyesi", status: "Siparişe Özel" },
    ],
  },
];

export const TESTIMONIALS = [
  {
    name: "Dr. Selin Karahan",
    location: "Kırşehir Merkez",
    product: "Kaman-1 Cevizi & Kekik Balı",
    quote:
      "Yıllardır gerçek Kaman cevizi arıyorduk. Mağazada tadıp aldık; açık renkli dolgun içi ve taze sütlü aroması market ürünleriyle kıyaslanamaz. Balın prolin analiz raporunu görmek büyük güven veriyor.",
  },
  {
    name: "Mertcan Demirtaş",
    location: "Kırşehir, Ahi Evran",
    product: "Taş Değirmen Bulguru & Dermason Fasulye",
    quote:
      "Kuru fasulyesi kabuk atmadan lokum gibi pişti, taş değirmen bulgurunun kokusu pilav tenceresi açılınca bütün mutfağı sardı. Hijyenik cam silolardan dilediğimiz gramajda taze tarttırıp alıyoruz.",
  },
  {
    name: "Ayşe Nur Yıldırım",
    location: "Kırşehir, Yenice",
    product: "Yayık Tereyağı & Köy Tarhanası",
    quote:
      "Mağaza içi tertemiz, ürünlerin tamamı gerçekten köy emeği. Çocuklarımız için gönül rahatlığıyla alışveriş yaptığımız tek organik kiler adresi.",
  },
];

export const FAQS = [
  {
    q: "Ürünlerinizi nasıl satın alabiliriz? Şu an sadece mağazada mı satış var?",
    a: "Evet, şu an için tüm satışlarımız Kırşehir Merkez mağazamızdan yüz yüze yapılmaktadır. Mağazamıza gelerek tüm ürünleri yakından görebilir, tadabilir ve dilediğiniz gramajda taze tarttırarak satın alabilirsiniz.",
  },
  {
    q: "Baklagil ve tahıllarınız gerçekten yerli tohum ve parlatmasız mı?",
    a: "Evet. Bulgur, yarma, dermason fasulye, koçbaşı nohut ve köy mercimeğimiz Kırşehir köylerinde yerli tohumlarla yetiştirilir. Odun ateşinde kazanlarda haşlanıp bahçemizde güneşte kurutulur; parlatma ve yağlama kesinlikle uygulanmaz.",
  },
  {
    q: "Bal ve ceviz gibi ürünlerde laboratuvar analiz belgesi bulunuyor mu?",
    a: "Tüm yayla ballarımız prolin, diastaz ve kalıntı testlerinden; Kaman cevizlerimiz aflatoksin analizlerinden geçer. Mağazamızda tüm müşterilerimizle güncel hasat parti bilgilerini şeffaf biçimde paylaşıyoruz.",
  },
  {
    q: "Kendi buğdayımızı, bulgurumuzu veya tarhanamızı getirip değirmeninizde öğüttürebilir miyiz?",
    a: "Evet! Kırşehir merkez mağazamız bünyesinde taş değirmen hizmeti de veriyoruz. Kendi buğdayınızı tam buğday unu, haşlanmış buğdayınızı pilavlık/köftelik bulgur veya yarma, kurutulmuş tarhananızı ise incecik köy tarhanası olarak başka hiçbir mahsulle karıştırmadan gözünüzün önünde öğütüp teslim ediyoruz.",
  },
  {
    q: "Mağaza çalışma saatleriniz ve toplu/kurumsal alım imkanınız nedir?",
    a: "Mağazamız Pazartesi – Cumartesi günleri 08:30 – 19:00 saatleri arasında açıktır. Bayram, davet veya kurumsal hediye kutuları ve toplu alımlar için mağazamızdan veya WhatsApp hattımızdan önceden hazırlık talep edebilirsiniz.",
  },
];
