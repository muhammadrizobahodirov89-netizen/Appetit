export type DishCategory = 'asosiy' | 'salat' | 'shirinlik' | 'ichimlik';

export interface Dish {
  id: string;
  name: string;
  category: DishCategory;
  categoryLabel: string;
  price: number;
  weight: string;
  prepTime: string;
  dietaryNote: string;
  description: string;
  ingredients: string[];
  chefNote: string;
  image?: string;
  featured: boolean;
}

export interface Review {
  id: string;
  author: string;
  role: string;
  quote: string;
}

export const HERO_IMAGE = '/src/assets/images/hero_appetit_feast_1796272643797.jpg';
export const CHEF_IMAGE = '/src/assets/images/story_chef_hearth_1796272645417.jpg';

export const CATEGORY_LABELS: { id: 'barchasi' | DishCategory; label: string }[] = [
  { id: 'barchasi', label: 'Barchasi' },
  { id: 'asosiy', label: 'Asosiy taomlar' },
  { id: 'salat', label: 'Salatlar' },
  { id: 'shirinlik', label: 'Shirinliklar' },
  { id: 'ichimlik', label: 'Ichimliklar' },
];

export const HIGHLIGHTS = [
  {
    title: 'Ochiq olovda pishirilgan',
    detail: 'O‘rik va eman o‘tinida 380°C haroratda tayyorlanadi',
  },
  {
    title: 'Mavsumiy fermer mahsulotlari',
    detail: 'Har tong Parkent va Chorsu xo‘jaliklaridan yangi keltiriladi',
  },
  {
    title: '35 daqiqada issiq yetkazish',
    detail: 'Toshkent bo‘ylab termo-qadoqda tezkor kuryer xizmati',
  },
  {
    title: 'Har kuni 09:00 – 23:30',
    detail: 'Tarasa Shevchenko ko‘chasi, 24 · Halol standart asosida',
  },
];

export const DISHES: Dish[] = [
  {
    id: 'ribeye-steak',
    name: 'Ribay Steyk Ochiq Olovda',
    category: 'asosiy',
    categoryLabel: 'Asosiy taomlar',
    price: 245000,
    weight: '340 g',
    prepTime: '22 daq',
    dietaryNote: 'Halol · Glutensiz',
    description:
      '28 kun quruq yetiltirilgan marmar mol go‘shti, rozmarinli sariyog‘, pishirilgan sarimsoq va dengiz tuzi bilan.',
    ingredients: [
      'Quruq yetiltirilgan marmar ribay (300 g)',
      'Yangi rozmarin va timyanli sariyog‘',
      'Karamelizatsiya qilingan sarimsoq',
      'Maldon dengiz tuzi va qora murch',
    ],
    chefNote: 'O‘rtacha qizarish (Medium) darajasida tortiladi, anor sousi bilan uyg‘unlashadi.',
    image: '/src/assets/images/dish_ribeye_steak_1796272643594.jpg',
    featured: true,
  },
  {
    id: 'burrata-salad',
    name: 'Qaymoqli Burrata va Pomidor Salati',
    category: 'salat',
    categoryLabel: 'Salatlar',
    price: 115000,
    weight: '260 g',
    prepTime: '10 daq',
    dietaryNote: 'Vegetarian · Yangi',
    description:
      'Qo‘lda tayyorlangan mayin burrata pishlog‘i, shirin navli rang-barang pomidorlar, rukola va qovurilgan kedr yong‘og‘i.',
    ingredients: [
      'Yangi italyan uslubidagi burrata pishlog‘i',
      'Sariq va yoqut rangli bog‘ pomidorlari',
      'Yovvoyi rukola va rayhon moyi',
      'Kedr yong‘og‘i va 12 yillik balzamik sous',
    ],
    chefNote: 'Qarsildoq xamirturushli non bilan birga iste’mol qilish tavsiya etiladi.',
    image: '/src/assets/images/dish_burrata_salad_1796272644633.jpg',
    featured: true,
  },
  {
    id: 'truffle-pasta',
    name: 'Qora Tryufel Qo‘shilgan Talyatelle',
    category: 'asosiy',
    categoryLabel: 'Asosiy taomlar',
    price: 155000,
    weight: '290 g',
    prepTime: '16 daq',
    dietaryNote: 'Vegetarian · Qo‘l mehnati',
    description:
      'Har kuni yangi yoyilgan tuxumli talyatelle, ipakdek tryufel sariyog‘i, 24 oylik Parmezan va yangi qora tryufel bo‘laklari.',
    ingredients: [
      'Uy sharoitida tayyorlangan talyatelle',
      'Qora qishki tryufel pastasi va yaproqlari',
      '24 oylik Parmigiano Reggiano',
      'Fermer sariyog‘i va maydalangan murch',
    ],
    chefNote: 'Issiq tosh kosada, qo‘shimcha qirilgan Parmezan bilan tortiladi.',
    image: '/src/assets/images/dish_truffle_pasta_1796272645555.jpg',
    featured: true,
  },
  {
    id: 'pomegranate-tart',
    name: 'Anorli Qora Shokolad Tarti',
    category: 'shirinlik',
    categoryLabel: 'Shirinliklar',
    price: 78000,
    weight: '165 g',
    prepTime: '12 daq',
    dietaryNote: 'Mualliflik deserti',
    description:
      '70% Belgiya qora shokoladli ganash, qarsildoq kakao xamiri, yangi anor donalari va Madagaskar vanilli krem.',
    ingredients: [
      '70% qora shokolad ganashi',
      'Qarsildoq kakao qumli asosi',
      'Quva shirador anor donalari',
      'Tabiiy vanil urug‘li qaymoqli krem',
    ],
    chefNote: 'Achchiq qora kofe yoki kardamonli raf bilan mukammal muvozanat beradi.',
    image: '/src/assets/images/dish_pomegranate_tart_1796272644651.jpg',
    featured: true,
  },
  {
    id: 'beef-medallion',
    name: 'Marmar Mol Go‘shtidan Medalyon',
    category: 'asosiy',
    categoryLabel: 'Asosiy taomlar',
    price: 215000,
    weight: '310 g',
    prepTime: '20 daq',
    dietaryNote: 'Halol',
    description:
      'Olovda pishirilgan yumshoq tenderloin bo‘lagi, selderey pyuresi, qovurilgan qo‘ziqorin va quyuq qora murch sousi.',
    ingredients: [
      'Mol go‘shti file-minyoni (220 g)',
      'Qaymoqli selderey ildizi pyuresi',
      'O‘rmon qo‘ziqorinlari va timyan',
      'Demiglas qora murch sousi',
    ],
    chefNote: 'Go‘shtning eng mayin qismidan tayyorlanadi.',
    featured: false,
  },
  {
    id: 'wild-mushroom-risotto',
    name: 'Qo‘ziqorinli Risotto va Parmezan',
    category: 'asosiy',
    categoryLabel: 'Asosiy taomlar',
    price: 132000,
    weight: '320 g',
    prepTime: '18 daq',
    dietaryNote: 'Vegetarian · Glutensiz',
    description:
      'Arborio guruchi sabzavotli quyuq bulyonda sekin pishirilgan, qovurilgan oq qo‘ziqorin va yashil petrushka moyi bilan.',
    ingredients: [
      'Italiya Arborio guruchi',
      'Oq va shampinyon qo‘ziqorinlari',
      'Pishgan Parmezan va sariyog‘',
      'Limon po‘sti va petrushka moyi',
    ],
    chefNote: 'Qaymoqli va donador tekstura muvozanatida tortiladi.',
    featured: false,
  },
  {
    id: 'crispy-artichoke-salad',
    name: 'Kapers va Qarsildoq Rukola Salati',
    category: 'salat',
    categoryLabel: 'Salatlar',
    price: 88000,
    weight: '220 g',
    prepTime: '10 daq',
    dietaryNote: 'Vegan · Yengil',
    description:
      'Yangi yovvoyi rukola, qovurilgan artishok, kapers, avokado bo‘laklari va sitrusli zaytun moyi bilan.',
    ingredients: [
      'Yangi rukola va ismaloq barglari',
      'Grilda pishirilgan artishok yurakchalari',
      'Avokado va sho‘r kapers',
      'Apelsin-zaytun moyi emulsiyasi',
    ],
    chefNote: 'Asosiy taomdan oldin ishtahani ochuvchi yengil boshlanish.',
    featured: false,
  },
  {
    id: 'fig-goat-cheese-salad',
    name: 'Karamelizatsiya Qilingan Anjir Salati',
    category: 'salat',
    categoryLabel: 'Salatlar',
    price: 96000,
    weight: '240 g',
    prepTime: '12 daq',
    dietaryNote: 'Vegetarian',
    description:
      'Asalda yengil qovurilgan anjir, yumshoq echki pishlog‘i, pekan yong‘og‘i va xushbo‘y anor sirkasi.',
    ingredients: [
      'Pishgan mavsumiy anjir',
      'Yumshoq fermer echki pishlog‘i',
      'Qovurilgan pekan yong‘og‘i',
      'Asalli anor dressingi',
    ],
    chefNote: 'Shirin va nordon ta’mlarning nozik uyg‘unligi.',
    featured: false,
  },
  {
    id: 'warm-apple-tart',
    name: 'Issiq Olma Tarti va Vanil Muzqaymoq',
    category: 'shirinlik',
    categoryLabel: 'Shirinliklar',
    price: 68000,
    weight: '190 g',
    prepTime: '14 daq',
    dietaryNote: 'Issiq tortiladi',
    description:
      'Yupqa qatlamli xamirda dolchin va sariyog‘ bilan pishirilgan olma, ustida uy vanil muzqaymog‘i.',
    ingredients: [
      'Qarsildoq qatlamli xamir',
      'Semerenko olmasi va Seylon dolchini',
      'Tuzli karamel sousi',
      'Uy usulidagi vanil muzqaymoq',
    ],
    chefNote: 'Pechdan chiqqan zahoti issiq holda taqdim etiladi.',
    featured: false,
  },
  {
    id: 'classic-tiramisu',
    name: 'Klassik Mascarpone Tiramisu',
    category: 'shirinlik',
    categoryLabel: 'Shirinliklar',
    price: 72000,
    weight: '175 g',
    prepTime: '8 daq',
    dietaryNote: 'Alkogolsiz · Halol',
    description:
      'Yangi damlangan espresso shimdirilgan savoyardi pechenyesi, havo kabi yengil mascarpone kremi va achchiq kakao.',
    ingredients: [
      'Italiya mascarpone pishlog‘i',
      '100% Arabica espresso',
      'Qo‘lda pishirilgan savoyardi',
      'Niderlandiya qora kakaosi',
    ],
    chefNote: 'Klassik retsept asosida spirtsiz tayyorlanadi.',
    featured: false,
  },
  {
    id: 'pomegranate-basil-lemonade',
    name: 'Anor va Rayhonli Uy Limonadi',
    category: 'ichimlik',
    categoryLabel: 'Ichimliklar',
    price: 42000,
    weight: '400 ml',
    prepTime: '5 daq',
    dietaryNote: 'Shakar qo‘shilmagan',
    description:
      'Yangi siqilgan anor va limon sharbati, ezilgan qora rayhon barglari va mineral gazli suv.',
    ingredients: [
      'Yangi siqilgan Quva anori sharbati',
      'Bog‘ qora rayhoni',
      'Sariq limon sharbati',
      'Muz va gazlangan mineral suv',
    ],
    chefNote: 'Yog‘li va olovda pishgan taomlar bilan tetiklantiruvchi juftlik.',
    featured: false,
  },
  {
    id: 'cardamom-raf',
    name: 'Kardamonli Issiq Raf Kofesi',
    category: 'ichimlik',
    categoryLabel: 'Ichimliklar',
    price: 46000,
    weight: '300 ml',
    prepTime: '6 daq',
    dietaryNote: 'Maxsus qovurma',
    description:
      'Ikki hissa espresso, maydalangan yashil kardamon, tabiiy vanil shakari va bug‘da ko‘pirtirilgan qaymoq.',
    ingredients: [
      'Efiopiya Yirgacheffe espressosi',
      'Yangi tuyilgan yashil kardamon',
      '10% tabiiy qaymoq',
      'Madagaskar vanil shakari',
    ],
    chefNote: 'Shirinliklar bilan birga kechki suhbatlar uchun ideal.',
    featured: false,
  },
];

export const REVIEWS: Review[] = [
  {
    id: 'rev-1',
    author: 'Aziza Karimova',
    role: 'Arxitektor · Tashkent Design Studio',
    quote:
      'Avvalgi ko‘plab joylardan farqli o‘laroq, Appetit’da go‘shtning ta’mi sous ostida yo‘qolib ketmaydi. Ochiq olov hidi va burrata salati kechamizni unutilmas qildi.',
  },
  {
    id: 'rev-2',
    author: 'Sardorbek Tursunov',
    role: 'Hamkor · Silk Road Ventures',
    quote:
      'Ish uchrashuvlari uchun doim shu yerni tanlayman: sokin muhit, aniq xizmat va 20 daqiqada ideal pishirilgan steyk. Tryufelli talyatelle esa shahardagi eng yaxshisi.',
  },
];

export function formatUZS(amount: number): string {
  return `${amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} so‘m`;
}
