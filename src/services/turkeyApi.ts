export interface Destination {
  id: number;
  name: string;
  subtitle: string;
  description: string;
  image: string;
  bestTime: string;
}

export interface TravelTip {
  id: number;
  title: string;
  detail: string;
}

export interface HeroSection {
  title: string;
  subtitle: string;
  image: string;
}

export interface TurkeyPageData {
  hero: HeroSection;
  destinations: Destination[];
  tips: TravelTip[];
}

const IMAGE_BASE_PATH = '/images/turkey';

const image = (fileName: string): string => `${IMAGE_BASE_PATH}/${fileName}`;

const HERO: HeroSection = {
  title: 'تركيا: حيث يلتقي سحر الشرق بأناقة الغرب',
  subtitle:
    'اكتشف مزيجاً فريداً من التاريخ العريق، الطبيعة الساحرة، والضيافة الدافئة في وجهة تلبي شغف كل مسافر.',
  image: image('hero-istanbul.jpg'),
};

const DESTINATIONS: readonly Destination[] = [
  {
    id: 1,
    name: 'إسطنبول',
    subtitle: 'قلب الثقافة والتاريخ',
    description:
      'مدينة القارتين التي تجمع بين المساجد التاريخية العريقة مثل آيا صوفيا، والأسواق الشعبية النابضة، وجولات البوسفور الساحرة.',
    image: image('istanbul.jpg'),
    bestTime: 'الربيع والخريف',
  },
  {
    id: 2,
    name: 'كابادوكيا',
    subtitle: 'أرض المناطيد والمدن الصخرية',
    description:
      'تجربة خيالية فوق الوديان البركانية والمنازل المنحوتة في الصخر مع إطلالة لا تُنسى للمناطيد الملونة عند شروق الشمس.',
    image: image('cappadocia.jpg'),
    bestTime: 'أبريل – أكتوبر',
  },
  {
    id: 3,
    name: 'طرابزون وأوزنجول',
    subtitle: 'جنة الشمال التركي الخضراء',
    description:
      'طبيعة جبلية خلابة، بحيرات تحيط بها الغابات والضباب، وأجواء هادئة مثالية لمحبي الاستجمام والهروب من صخب المدن.',
    image: image('trabzon.jpg'),
    bestTime: 'الصيف (يونيو – أغسطس)',
  },
  {
    id: 4,
    name: 'أنطاليا',
    subtitle: 'لؤلؤة البحر الأبيض المتوسط',
    description:
      'شواطئ فيروزية صافية، شلالات مذهلة، وأزقة البلدة القديمة (كاليتشي) التي تروي حكايات الحضارات المتعاقبة.',
    image: image('antalya.jpg'),
    bestTime: 'مايو – سبتمبر',
  },
];

const TIPS: readonly TravelTip[] = [
  {
    id: 1,
    title: 'العملة والدفع',
    detail:
      'العملة الرسمية هي الليرة التركية (TRY)، والبطاقات البنكية مقبولة في معظم المتاجر والمطاعم.',
  },
  {
    id: 2,
    title: 'التنقل الذكي',
    detail:
      'احصل على بطاقة "إسطنبول كارت" لاستخدام المترو والترام والعبارات البحرية بسهولة وتكلفة منخفضة.',
  },
  {
    id: 3,
    title: 'الاتصال والإنترنت',
    detail:
      'ينصح بشراء شريحة اتصال سياحية من داخل المدينة أو تفعيل شريحة إلكترونية (eSIM) قبل الوصول لتوفير التكلفة.',
  },
  {
    id: 4,
    title: 'اللغة والتواصل',
    detail:
      'اللغة التركية هي الأساسية، وتتوفر الإنجليزية في المناطق السياحية؛ تحميل تطبيق ترجمة دون إنترنت خطوة مفيدة.',
  },
];

export const TURKEY_DATA: Readonly<TurkeyPageData> = {
  hero: HERO,
  destinations: [...DESTINATIONS],
  tips: [...TIPS],
};

export const fetchTurkeyData = (): Promise<TurkeyPageData> => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(TURKEY_DATA), 400);
  });
};