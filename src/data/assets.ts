export const GCS_BASE =
  "https://storage.googleapis.com/eycodex/kirsehir-organik-urunler";

const VER = "?v=4";

export type GalleryCategory =
  | "Tümü"
  | "Üretim & Güneşte Kurutma"
  | "Mağaza & Showroom"
  | "Raflar, Zeytin & Baharat";

export interface RealGalleryPhoto {
  id: string;
  src: string;
  title: string;
  caption: string;
  category: Exclude<GalleryCategory, "Tümü">;
  featured?: boolean;
}

export const REAL_GALLERY: RealGalleryPhoto[] = [
  {
    id: "gercek-01",
    src: `${GCS_BASE}/images/galeri/gercek-01.webp`,
    title: "Odun Ateşinde Dev Kazanlarda Bulgur Haşlama",
    caption: "Yerli Kırşehir buğdayı geleneksel kara kazanlarda odun ateşinde ağır ağır kaynatılıyor.",
    category: "Üretim & Güneşte Kurutma",
    featured: true,
  },
  {
    id: "gercek-03",
    src: `${GCS_BASE}/images/galeri/gercek-03.webp`,
    title: "Geleneksel Odun Ocağı & Buharı Tüten Buğday",
    caption: "Hiçbir endüstriyel kazan kullanmadan tamamen doğal meşe odunu ateşiyle haşlama.",
    category: "Üretim & Güneşte Kurutma",
    featured: true,
  },
  {
    id: "gercek-12",
    src: `${GCS_BASE}/images/galeri/gercek-12.webp`,
    title: "Bahçede Doğal Güneşte Bulgur Kurutma",
    caption: "Haşlanan yerli buğdaylar tertemiz beyaz örtülerde Kırşehir güneşinde elle çevrilerek kurutuluyor.",
    category: "Üretim & Güneşte Kurutma",
    featured: true,
  },
  {
    id: "gercek-14",
    src: `${GCS_BASE}/images/galeri/gercek-14.webp`,
    title: "Açık Hava Bozkır Güneşi Altında Harman",
    caption: "Meyve ağaçlarıyla çevrili temiz bahçemizde doğal hava akımıyla kurutma aşaması.",
    category: "Üretim & Güneşte Kurutma",
    featured: true,
  },
  {
    id: "gercek-02",
    src: `${GCS_BASE}/images/galeri/gercek-02.webp`,
    title: "Kazandan Kurutma Alanına Doğal Akış",
    caption: "Odun ateşinden yeni inen buğdaylar bekletilmeden güneşli serim alanına taşınıyor.",
    category: "Üretim & Güneşte Kurutma",
  },
  {
    id: "gercek-13",
    src: `${GCS_BASE}/images/galeri/gercek-13.webp`,
    title: "Altın Sarısı Yerli Buğday Taneleri",
    caption: "Katkısız, parlatmasız ve rüşeymli yerli Kırşehir buğdayının doğal altın rengi.",
    category: "Üretim & Güneşte Kurutma",
  },
  {
    id: "gercek-16",
    src: `${GCS_BASE}/images/galeri/gercek-16.webp`,
    title: "Kırşehir Organik Ürünler Merkez Mağazamız",
    caption: "Ferah, hijyenik ve modern tasarımlı Kırşehir merkez satış mağazamız.",
    category: "Mağaza & Showroom",
    featured: true,
  },
  {
    id: "gercek-18",
    src: `${GCS_BASE}/images/galeri/gercek-18.webp`,
    title: "Güneşte Kurumuş Dolmalık Patlıcan, Biber & Kiler",
    caption: "İpe dizili doğal Anadolu kurutmalıkları ve ahşap kiler fıçıları.",
    category: "Mağaza & Showroom",
    featured: true,
  },
  {
    id: "gercek-04",
    src: `${GCS_BASE}/images/galeri/gercek-04.webp`,
    title: "Hijyenik Camlı Bulgur & Tahıl Siloları",
    caption: "Yeni mahsul bulgur, yarma ve baklagillerin tazeliğini koruyan kapalı cam silolar.",
    category: "Mağaza & Showroom",
    featured: true,
  },
  {
    id: "gercek-17",
    src: `${GCS_BASE}/images/galeri/gercek-17.webp`,
    title: "Ahşap Hasat Arabası & Showroom Görünümü",
    caption: "Geleneksel Anadolu dokusunu modern hijyenle buluşturan mağaza içi düzenimiz.",
    category: "Mağaza & Showroom",
  },
  {
    id: "gercek-19",
    src: `${GCS_BASE}/images/galeri/gercek-19.webp`,
    title: "Kurutmalıklar & Doğal Kiler Reyonları",
    caption: "Mevsiminde toplanıp kurutulmuş tüm yöresel ürünler bir arada.",
    category: "Mağaza & Showroom",
  },
  {
    id: "gercek-09",
    src: `${GCS_BASE}/images/galeri/gercek-09.webp`,
    title: "Baharat, Bitki Çayı & Tartı Tezgahı",
    caption: "İstediğiniz gramajda taze tartılan baharat, kuruyemiş ve kiler ünitemiz.",
    category: "Mağaza & Showroom",
  },
  {
    id: "gercek-07",
    src: `${GCS_BASE}/images/galeri/gercek-07.webp`,
    title: "Doğal Zeytin, Salça, Pekmez & Yağ Rafları",
    caption: "Ev yapımı salçalar, doğal kırma zeytinler, şıra pekmezleri ve soğuk sıkım yağlar.",
    category: "Raflar, Zeytin & Baharat",
    featured: true,
  },
  {
    id: "gercek-15",
    src: `${GCS_BASE}/images/galeri/gercek-15.webp`,
    title: "Doğal Yeşil & Siyah Köy Zeytinleri ve Zeytinyağı",
    caption: "Katkısız salamura köy zeytinleri ve soğuk sıkım sızma zeytinyağı seçkimiz.",
    category: "Raflar, Zeytin & Baharat",
    featured: true,
  },
  {
    id: "gercek-20",
    src: `${GCS_BASE}/images/galeri/gercek-20.webp`,
    title: "Taze Öğütülmüş Köy Baharatları Reyonu",
    caption: "Kapaklı hijyenik haznelerde kırmızı pul biber, sumak, kekik, kimyon ve nane.",
    category: "Raflar, Zeytin & Baharat",
    featured: true,
  },
  {
    id: "gercek-05",
    src: `${GCS_BASE}/images/galeri/gercek-05.webp`,
    title: "Kavanoz Turşular, Reçeller & Nar Ekşisi",
    caption: "Mevsim meyve ve sebzelerinden hazırlanan katkısız cam kavanoz kiler ürünleri.",
    category: "Raflar, Zeytin & Baharat",
  },
  {
    id: "gercek-06",
    src: `${GCS_BASE}/images/galeri/gercek-06.webp`,
    title: "Soğuk Sıkım Yağlar & Köy Unu / Tuz Paketleri",
    caption: "Taş değirmen unları, doğal kaya tuzu ve bidon zeytinyağı raflarımız.",
    category: "Raflar, Zeytin & Baharat",
  },
  {
    id: "gercek-08",
    src: `${GCS_BASE}/images/galeri/gercek-08.webp`,
    title: "Pekmez, Sirke & Yöresel Paketli Ürünler",
    caption: "Doğal elma-üzüm sirkeleri, bağ pekmezleri ve taze paketli bakliyat çeşitleri.",
    category: "Raflar, Zeytin & Baharat",
  },
  {
    id: "gercek-10",
    src: `${GCS_BASE}/images/galeri/gercek-10.webp`,
    title: "Zeytinyağı & Doğal Salamura Teşhir Alanı",
    caption: "Taze dolum soğuk sıkım yağlar ve seçme zeytin çeşitleri.",
    category: "Raflar, Zeytin & Baharat",
  },
  {
    id: "gercek-11",
    src: `${GCS_BASE}/images/galeri/gercek-11.webp`,
    title: "Kırşehir Mağaza İçi Seçkin Kiler Köşesi",
    caption: "Hem perakende hem toptan alımlara hazır taze stoklarımız.",
    category: "Raflar, Zeytin & Baharat",
  },
];

export const ASSETS = {
  logo: `${GCS_BASE}/images/logo.png${VER}`,
  logoLight: `${GCS_BASE}/images/logo-light.png${VER}`,
  favicon: `${GCS_BASE}/favicon.png${VER}`,
  heroHarvest: `${GCS_BASE}/images/hero-vibrant.webp?v=3`,
  kirsehirTerroir: `${GCS_BASE}/images/kirsehir-terroir.webp`,
  realStorefront: `${GCS_BASE}/images/galeri/gercek-16.webp`,
  realBoiling: `${GCS_BASE}/images/galeri/gercek-01.webp`,
  realSunDrying: `${GCS_BASE}/images/galeri/gercek-12.webp`,
  millService: `${GCS_BASE}/images/degirmen-hizmeti.webp`,
  agencyLogo: `${GCS_BASE}/images/kirsehirwebdesign-logo-trans.png`,
  products: {
    ceviz: `${GCS_BASE}/images/prod-ceviz.webp`,
    bal: `${GCS_BASE}/images/prod-bal.webp`,
    pekmez: `${GCS_BASE}/images/prod-pekmez.webp`,
    tereyagi: `${GCS_BASE}/images/prod-tereyagi.webp`,
    tarhana: `${GCS_BASE}/images/prod-tarhana.webp`,
    yag: `${GCS_BASE}/images/prod-yag.webp`,
    bulgur: `${GCS_BASE}/images/prod-bulgur.webp`,
    dugu: `${GCS_BASE}/images/prod-dugu.webp`,
    yarma: `${GCS_BASE}/images/prod-yarma.webp`,
    fasulye: `${GCS_BASE}/images/prod-fasulye.webp`,
    nohut: `${GCS_BASE}/images/prod-nohut.webp`,
    mercimek: `${GCS_BASE}/images/prod-mercimek.webp`,
    zeytin: `${GCS_BASE}/images/prod-zeytin.webp`,
    zeytinyagi: `${GCS_BASE}/images/prod-zeytinyagi.webp`,
    baharat: `${GCS_BASE}/images/prod-baharat.webp`,
  },
} as const;
