import type { Locale } from "@/i18n/routing";

export type GalleryCategory = "main-dishes" | "desserts" | "breakfast" | "drinks";

export const galleryCategories: GalleryCategory[] = ["main-dishes", "desserts", "breakfast", "drinks"];

type Localized = Record<Locale, string>;

export interface GalleryImage {
  src: string;
  category: GalleryCategory;
  /** Caption shown under the photo. */
  title: Localized;
  alt: Localized;
  /** Frame proportions in the carousel. */
  shape: "wide" | "tall" | "small";
  /** CSS object-position, when the subject is off-centre. */
  focus?: string;
  /** Shown in the opening selection. */
  featured?: boolean;
}

const web = (name: string) => `/images/gallery/web/${name}.webp`;

/**
 * Array order is display order. To add a photo: put the original in
 * public/images/gallery/food, add its crop to scripts/prepare-images.mjs,
 * run `npm run images`, then add an entry here.
 */
export const gallery: GalleryImage[] = [
  {
    src: web("farfalle_saumon_crevettes"),
    category: "main-dishes",
    title: {
      fr: "Farfalles saumon et crevettes",
      en: "Salmon and prawn farfalle",
      ar: "فارفالي بالسلمون والجمبري",
    },
    alt: {
      fr: "Farfalles au saumon et aux crevettes avec copeaux de fromage, dans une assiette bleu nuit",
      en: "Farfalle with salmon, prawns and shaved cheese on a deep blue plate",
      ar: "معكرونة فارفالي بالسلمون والجمبري ورقائق الجبن في طبق أزرق داكن",
    },
    shape: "wide",
    focus: "50% 35%",
    featured: true,
  },
  {
    src: web("mojito_blue"),
    category: "drinks",
    title: { fr: "Mojito Blue", en: "Mojito Blue", ar: "موهيتو بلو" },
    alt: {
      fr: "Boisson bleue glacée avec menthe et citron dans une chope en verre",
      en: "Iced blue drink with mint and lemon in a glass mug",
      ar: "مشروب أزرق مثلّج بالنعناع والليمون في كوب زجاجي",
    },
    shape: "small",
  },
  {
    src: web("beouf_wellington"),
    category: "main-dishes",
    title: { fr: "Bœuf Wellington", en: "Beef Wellington", ar: "لحم بقري ويلينغتون" },
    alt: {
      fr: "Bœuf Wellington en croûte dorée, pommes duchesse, carottes et sauce",
      en: "Beef Wellington in golden pastry with duchess potatoes, carrots and sauce",
      ar: "لحم بقري ويلينغتون بعجينة ذهبية مع بطاطا دوقة وجزر وصلصة",
    },
    shape: "tall",
    featured: true,
  },
  {
    src: web("pain_perdu"),
    category: "breakfast",
    title: { fr: "Pain perdu", en: "French toast", ar: "خبز محمّص بالبيض" },
    alt: {
      fr: "Deux tranches épaisses de pain perdu avec crème et éclats de pistache",
      en: "Two thick slices of French toast with cream and crushed pistachios",
      ar: "شريحتان سميكتان من الخبز المحمّص بالبيض مع الكريمة والفستق المجروش",
    },
    shape: "wide",
    focus: "50% 45%",
    featured: true,
  },
  {
    src: web("the"),
    category: "drinks",
    title: { fr: "Thé Azzura", en: "Azzura tea", ar: "شاي أزورا" },
    alt: {
      fr: "Thé glacé ambré, mousse légère et menthe fraîche, dans un verre à anse",
      en: "Amber iced tea with a light foam and fresh mint in a handled glass",
      ar: "شاي مثلّج بلون العنبر مع رغوة خفيفة ونعناع طازج في كأس بمقبض",
    },
    shape: "tall",
    focus: "52% 50%",
    featured: true,
  },
  {
    src: web("sushi"),
    category: "main-dishes",
    title: { fr: "Sushi", en: "Sushi", ar: "سوشي" },
    alt: {
      fr: "Assortiment de makis sur une assiette noire avec un bol de sauce",
      en: "Assorted sushi rolls on a black plate with a bowl of sauce",
      ar: "تشكيلة من لفائف السوشي على طبق أسود مع وعاء من الصلصة",
    },
    shape: "wide",
    focus: "60% 60%",
    featured: true,
  },
  {
    src: web("tiramisu"),
    category: "desserts",
    title: { fr: "Tiramisu", en: "Tiramisu", ar: "تيراميسو" },
    alt: {
      fr: "Part de tiramisu poudrée de cacao, entourée de pointes de crème",
      en: "Slice of tiramisu dusted with cocoa and surrounded by piped cream",
      ar: "قطعة تيراميسو مرشوشة بالكاكاو ومحاطة بالكريمة",
    },
    shape: "small",
    focus: "45% 70%",
    featured: true,
  },
  {
    src: web("burger"),
    category: "main-dishes",
    title: { fr: "Burger", en: "Burger", ar: "برغر" },
    alt: {
      fr: "Double burger au fromage fondu avec un panier de frites, sur une assiette bleue",
      en: "Double burger with melted cheese and a basket of fries on a blue plate",
      ar: "برغر مزدوج بالجبن الذائب مع سلة بطاطا مقلية على طبق أزرق",
    },
    shape: "wide",
    focus: "60% 50%",
    featured: true,
  },
  {
    src: web("crevettes_pannes"),
    category: "main-dishes",
    title: { fr: "Crevettes panées", en: "Breaded prawns", ar: "جمبري مقرمش" },
    alt: {
      fr: "Crevettes panées dorées avec aneth et filets de sauce, sur une assiette bleu nuit",
      en: "Golden breaded prawns with dill and drizzled sauce on a deep blue plate",
      ar: "جمبري مقرمش ذهبي مع الشبت وخيوط الصلصة على طبق أزرق داكن",
    },
    shape: "tall",
    featured: true,
  },
  {
    src: web("creme_brulee"),
    category: "desserts",
    title: { fr: "Crème brûlée", en: "Crème brûlée", ar: "كريم بروليه" },
    alt: {
      fr: "Crème brûlée au sucre caramélisé dans un ramequin en verre",
      en: "Crème brûlée with a caramelised top in a glass ramekin",
      ar: "كريم بروليه بسطح مكرمل في وعاء زجاجي صغير",
    },
    shape: "wide",
    focus: "50% 40%",
    featured: true,
  },
  {
    src: web("breakfast"),
    category: "breakfast",
    title: { fr: "Petit-déjeuner", en: "Breakfast", ar: "فطور الصباح" },
    alt: {
      fr: "Omelette, sandwich, beurre et confiture servis avec un cappuccino",
      en: "Omelette, sandwich, butter and jam served with a cappuccino",
      ar: "عجّة وشطيرة وزبدة ومربّى مع كابتشينو",
    },
    shape: "wide",
  },
  {
    src: web("spaghetti_fruits_mer"),
    category: "main-dishes",
    title: { fr: "Spaghettis aux fruits de mer", en: "Seafood spaghetti", ar: "سباغيتي بثمار البحر" },
    alt: {
      fr: "Spaghettis aux crevettes, moules et calamars en sauce rouge",
      en: "Spaghetti with prawns, mussels and squid in a red sauce",
      ar: "سباغيتي بالجمبري وبلح البحر والكالماري في صلصة حمراء",
    },
    shape: "wide",
    focus: "50% 45%",
  },
  {
    src: web("cordon_bleu"),
    category: "main-dishes",
    title: { fr: "Cordon bleu", en: "Cordon bleu", ar: "كوردون بلو" },
    alt: {
      fr: "Cordon bleu tranché avec frites, riz et légumes, sur un plat ovale",
      en: "Sliced cordon bleu with fries, rice and vegetables on an oval platter",
      ar: "شرائح كوردون بلو مع بطاطا مقلية وأرز وخضار على طبق بيضوي",
    },
    shape: "wide",
  },
  {
    src: web("gnochi"),
    category: "main-dishes",
    title: { fr: "Gnocchis", en: "Gnocchi", ar: "نيوكي" },
    alt: {
      fr: "Gnocchis en sauce blanche avec feuilles de basilic, dans une assiette creuse sombre",
      en: "Gnocchi in a white sauce with basil leaves in a dark bowl",
      ar: "نيوكي بصلصة بيضاء وأوراق الريحان في طبق عميق داكن",
    },
    shape: "tall",
  },
  {
    src: web("emince_de_boeuf"),
    category: "main-dishes",
    title: { fr: "Émincé de bœuf", en: "Sliced beef", ar: "شرائح لحم البقر" },
    alt: {
      fr: "Émincé de bœuf avec riz aux pistaches, brocolis et champignons",
      en: "Sliced beef with pistachio-topped rice, broccoli and mushrooms",
      ar: "شرائح لحم البقر مع أرز بالفستق وبروكلي وفطر",
    },
    shape: "wide",
    focus: "50% 70%",
  },
  {
    src: web("emince_de_pouletwebp"),
    category: "main-dishes",
    title: { fr: "Émincé de poulet", en: "Sliced chicken", ar: "شرائح الدجاج" },
    alt: {
      fr: "Table dressée avec émincé de poulet à la crème, riz, légumes, soupe et petites entrées",
      en: "Table set with creamy sliced chicken, rice, vegetables, soup and small starters",
      ar: "طاولة عليها شرائح دجاج بالكريمة وأرز وخضار وحساء ومقبلات صغيرة",
    },
    shape: "tall",
    focus: "60% 50%",
  },
  {
    src: web("lasagna"),
    category: "main-dishes",
    title: { fr: "Lasagnes", en: "Lasagne", ar: "لازانيا" },
    alt: {
      fr: "Lasagnes gratinées dans un plat ovale posé sur une planche en bois",
      en: "Baked lasagne in an oval dish on a wooden board",
      ar: "لازانيا مخبوزة في طبق بيضوي على لوح خشبي",
    },
    shape: "small",
  },
  {
    src: web("gratin_poulet_creme"),
    category: "main-dishes",
    title: { fr: "Gratin de poulet à la crème", en: "Creamy chicken gratin", ar: "غراتان الدجاج بالكريمة" },
    alt: {
      fr: "Gratin de poulet doré parsemé de persil, dans un plat en céramique",
      en: "Golden chicken gratin scattered with parsley in a ceramic dish",
      ar: "غراتان دجاج ذهبي بالبقدونس في طبق خزفي",
    },
    shape: "wide",
  },
  {
    src: web("ceaser_salad"),
    category: "main-dishes",
    title: { fr: "Salade César", en: "Caesar salad", ar: "سلطة سيزر" },
    alt: {
      fr: "Salade César au poulet pané, croûtons, tomates et copeaux de fromage",
      en: "Caesar salad with breaded chicken, croutons, tomatoes and shaved cheese",
      ar: "سلطة سيزر بالدجاج المقرمش والخبز المحمّص والطماطم ورقائق الجبن",
    },
    shape: "wide",
  },
  {
    src: web("sandwich"),
    category: "main-dishes",
    title: { fr: "Sandwich", en: "Sandwich", ar: "ساندويتش" },
    alt: {
      fr: "Grand sandwich toasté au fromage fondu, servi avec des frites",
      en: "Tall toasted sandwich topped with melted cheese, served with fries",
      ar: "ساندويتش كبير محمّص بالجبن الذائب مع بطاطا مقلية",
    },
    shape: "tall",
    focus: "65% 50%",
  },
  {
    src: web("cheescake"),
    category: "desserts",
    title: { fr: "Cheesecake", en: "Cheesecake", ar: "تشيز كيك" },
    alt: {
      fr: "Part de cheesecake marbré de rouge sur une assiette mouchetée",
      en: "Slice of red-marbled cheesecake on a speckled plate",
      ar: "قطعة تشيز كيك مموّجة بالأحمر على طبق منقّط",
    },
    shape: "tall",
  },
  {
    src: web("saint_sebastian"),
    category: "desserts",
    title: { fr: "San Sebastián", en: "San Sebastián cheesecake", ar: "تشيز كيك سان سيباستيان" },
    alt: {
      fr: "Part de cheesecake San Sebastián nappée de chocolat fondu",
      en: "Slice of San Sebastián cheesecake covered in melted chocolate",
      ar: "قطعة تشيز كيك سان سيباستيان مغطاة بالشوكولاتة الذائبة",
    },
    shape: "small",
    focus: "65% 50%",
  },
  {
    src: web("crepe"),
    category: "desserts",
    title: { fr: "Crêpe au chocolat", en: "Chocolate crêpe", ar: "كريب بالشوكولاتة" },
    alt: {
      fr: "Crêpe nappée de chocolat avec gaufrettes, fraise et éclats de pistache",
      en: "Crêpe covered in chocolate with wafers, a strawberry and crushed pistachios",
      ar: "كريب مغطى بالشوكولاتة مع رقائق الويفر والفراولة والفستق المجروش",
    },
    shape: "wide",
    focus: "50% 35%",
  },
  {
    src: web("tarte_amandes"),
    category: "desserts",
    title: { fr: "Tarte aux amandes", en: "Almond tart", ar: "تارت اللوز" },
    alt: {
      fr: "Part de tarte couverte d’amandes effilées grillées",
      en: "Slice of tart covered in toasted flaked almonds",
      ar: "قطعة تارت مغطاة بشرائح اللوز المحمّص",
    },
    shape: "wide",
  },
  {
    src: web("pancake"),
    category: "breakfast",
    title: { fr: "Pancakes", en: "Pancakes", ar: "بان كيك" },
    alt: {
      fr: "Pancakes nappés de chocolat, noix et éclats de pistache, sur une assiette bleue",
      en: "Pancakes with chocolate, walnuts and crushed pistachios on a blue plate",
      ar: "بان كيك بالشوكولاتة والجوز والفستق المجروش على طبق أزرق",
    },
    shape: "tall",
  },
  {
    src: web("crepe_sale"),
    category: "breakfast",
    title: { fr: "Crêpe salée", en: "Savoury crêpe", ar: "كريب مالح" },
    alt: {
      fr: "Crêpe salée pliée avec tomates cerises, crème et salade",
      en: "Folded savoury crêpe with cherry tomatoes, cream and salad",
      ar: "كريب مالح مطوي مع طماطم كرزية وكريمة وسلطة",
    },
    shape: "wide",
  },
  {
    src: web("chocolat_chaud"),
    category: "drinks",
    title: { fr: "Chocolat chaud", en: "Hot chocolate", ar: "شوكولاتة ساخنة" },
    alt: {
      fr: "Chocolat chaud garni de crème et de pépites de chocolat",
      en: "Hot chocolate topped with cream and chocolate chips",
      ar: "شوكولاتة ساخنة مغطاة بالكريمة وحبيبات الشوكولاتة",
    },
    shape: "tall",
  },
  {
    src: web("milkshake_fraise"),
    category: "drinks",
    title: { fr: "Milkshake fraise", en: "Strawberry milkshake", ar: "ميلك شيك الفراولة" },
    alt: {
      fr: "Milkshake à la fraise dans un grand verre à pied",
      en: "Strawberry milkshake in a tall footed glass",
      ar: "ميلك شيك بالفراولة في كأس طويلة",
    },
    shape: "small",
  },
  {
    src: web("milkshake_pistache"),
    category: "drinks",
    title: { fr: "Milkshake pistache", en: "Pistachio milkshake", ar: "ميلك شيك الفستق" },
    alt: {
      fr: "Milkshake à la pistache dans un grand verre à pied",
      en: "Pistachio milkshake in a tall footed glass",
      ar: "ميلك شيك بالفستق في كأس طويلة",
    },
    shape: "tall",
  },
];
