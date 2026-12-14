export interface SaudiDestination {
  id: string;
  name: string;
  region: string;
  summary: string;
  highlights: string[];
  bestSeason: string;
}

const saudiDestinationsData: SaudiDestination[] = [
  {
    id: 'makkah-madinah',
    name: 'مكة المكرمة والمدينة المنورة',
    region: 'المنطقة الغربية',
    summary:
      'أقدس المدن الإسلامية ووجهة ملايين الزوار لأداء العمرة والحج وزيارة المسجد النبوي الشريف والمعالم التاريخية.',
    highlights: ['المسجد الحرام', 'المسجد النبوي', 'مسجد قباء', 'جبل أحد'],
    bestSeason: 'نوفمبر – مارس',
  },
  {
    id: 'riyadh',
    name: 'الرياض',
    region: 'المنطقة الوسطى',
    summary:
      'عاصمة المملكة ومركزها الإداري والثقافي، تجمع بين المواقع التراثية العريقة والفعاليات الحديثة.',
    highlights: ['الدرعية التاريخية', 'المتحف الوطني', 'برج المملكة', 'حي السفارات'],
    bestSeason: 'أكتوبر – مارس',
  },
  {
    id: 'alula',
    name: 'العُلا',
    region: 'الشمال الغربي',
    summary:
      'وجهة طبيعية وتاريخية مميزة تشتهر بتكويناتها الصخرية الفريدة ومواقعها الأثرية القديمة.',
    highlights: ['الحِجر (مدائن صالح)', 'جبل الفيل', 'البلدة القديمة', 'مطل الحرة'],
    bestSeason: 'نوفمبر – فبراير',
  },
  {
    id: 'jeddah',
    name: 'جدة',
    region: 'ساحل البحر الأحمر',
    summary:
      'مدينة ساحلية حيوية تُعرف بعروس البحر الأحمر، وتجمع بين حارات جدة التاريخية والواجهة البحرية.',
    highlights: ['جدة التاريخية (البلد)', 'كورنيش جدة', 'الواجهة البحرية', 'الرحلات البحرية'],
    bestSeason: 'نوفمبر – أبريل',
  },
];

export function fetchSaudiData(): Promise<SaudiDestination[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(saudiDestinationsData);
    }, 300);
  });
}