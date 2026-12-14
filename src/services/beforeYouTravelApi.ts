export interface TravelChecklistItem {
  id: number;
  title: string;
  description: string;
  category: string;
}

export interface BeforeYouTravelData {
  heroTitle: string;
  heroSubtitle: string;
  items: TravelChecklistItem[];
}

const BEFORE_YOU_TRAVEL_DATA: Readonly<BeforeYouTravelData> = {
  heroTitle: 'قبل السفر: خطواتك الأساسية لرحلة منظمة',
  heroSubtitle:
    'تأكد من إتمام الأمور الجوهرية قبل موعد المغادرة لتتفادى أي مفاجآت أو تأخير.',
  items: [
    {
      id: 1,
      title: 'صلاحية جواز السفر والتأشيرات',
      description:
        'تحقق من أن جواز السفر صالح لمدة لا تقل عن 6 أشهر، واحتفظ بنسخ رقمية وورقية من الحجوزات والتأشيرة.',
      category: 'الوثائق الرسمية',
    },
    {
      id: 2,
      title: 'التأمين الصحي للسفر',
      description:
        'تأكد من تغطية التأمين الصحي للطوارئ الطبية طوال فترة الرحلة خارج البلاد.',
      category: 'السلامة والتأمين',
    },
    {
      id: 3,
      title: 'إشعار البنك وتجهيز وسائل الدفع',
      description:
        'فعّل استخدام البطاقات البنكية دولياً، واحتفظ بقليل من العملة النقدية للمصاريف الفورية.',
      category: 'الميزانية والدفع',
    },
    {
      id: 4,
      title: 'تأكيد الحجوزات والمواعيد',
      description:
        'راجع مواعيد الطيران، الإقامة، والنقل الداخلي قبل الانطلاق بـ 24 إلى 48 ساعة.',
      category: 'التنقل والحجوزات',
    },
  ],
};

export const fetchBeforeYouTravelData = (): Promise<BeforeYouTravelData> => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(BEFORE_YOU_TRAVEL_DATA), 400);
  });
};