export interface PackingItem {
  id: number;
  label: string;
  category: string;
  essential: boolean;
}

const PACKING_ITEMS: readonly PackingItem[] = [
  { id: 1, label: 'جواز السفر والتذاكر والوثائق', category: 'أساسيات السفر', essential: true },
  { id: 2, label: 'شاحن الهاتف وبطارية متنقلة (Power Bank)', category: 'الإلكترونيات', essential: true },
  { id: 3, label: 'محول كهرباء عالمي (Universal Adapter)', category: 'الإلكترونيات', essential: false },
  { id: 4, label: 'ملابس مريحة ومناسبة لطقس الوجهة', category: 'الملابس', essential: true },
  { id: 5, label: 'حذاء مريح للمشي الطويل', category: 'الملابس', essential: true },
  { id: 6, label: 'حقيبة أدوية شخصية ومسكنات أساسية', category: 'الصحة والعناية', essential: true },
];

export const fetchPackingData = (): Promise<PackingItem[]> => {
  return new Promise((resolve) => {
    setTimeout(() => resolve([...PACKING_ITEMS]), 400);
  });
};