export interface VisaType {
  id: string;
  title: string;
  description: string;
  countries: string[];
  processingTime: string;
  successRate: string;
  startingPrice: string;
  icon: string;
}

export interface CountryInfo {
  id: string;
  name: string;
  englishName: string;
  flag: string;
  description: string;
  visaTypes: string[];
  requirements: string[];
  timeline: string;
  cost: string;
  rating: string;
}

export interface TimelineStep {
  step: number;
  title: string;
  description: string;
  timeframe: string;
  icon: string;
}

export interface SuccessStory {
  id: string;
  name: string;
  photoUrl: string;
  country: string;
  countryFlag: string;
  visaType: string;
  quote: string;
  date: string;
  verified: boolean;
}

export interface ChatMessage {
  id: string;
  role: "user" | "model" | "system";
  text: string;
  timestamp: Date;
}
