export interface CountrySection {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Country {
  id: string;
  name: string;
  englishName: string;
  capital: string;
  currency: string;
  timeZone: string;
  visaType: string;
  description: string;
  sections: CountrySection[];
}