export type Language = "en" | "ar";

export interface Lodging {
  _id: string;
  name: string;
  nameAr?: string;
  description: string;
  descriptionAr?: string;
  type: "hotel" | "resort" | "apartment" | "villa" | "guesthouse" | "hostel";
  images: string[];
  location: string;
  locationAr?: string;
  priceRange: string;
  rating?: number;
  amenities?: string[];
  contactPhone?: string;
  contactEmail?: string;
  website?: string;
  status: "pending" | "approved" | "rejected";
}

export interface Food {
  _id: string;
  name: string;
  nameAr?: string;
  description: string;
  descriptionAr?: string;
  type: "restaurant" | "cafe" | "bakery" | "street_food" | "market";
  cuisine?: string;
  cuisineAr?: string;
  images: string[];
  location: string;
  locationAr?: string;
  priceRange: string;
  rating?: number;
  specialties?: string[];
  contactPhone?: string;
  hours?: string;
  status: "pending" | "approved" | "rejected";
}

export interface Event {
  _id: string;
  name: string;
  nameAr?: string;
  description: string;
  descriptionAr?: string;
  type: "festival" | "cultural" | "sports" | "conference" | "exhibition" | "concert";
  images: string[];
  location: string;
  locationAr?: string;
  startDate: string;
  endDate?: string;
  startTime?: string;
  endTime?: string;
  price?: string;
  ticketUrl?: string;
  contactPhone?: string;
  contactEmail?: string;
  status: "pending" | "approved" | "rejected";
}

export interface Destination {
  _id: string;
  name: string;
  nameAr?: string;
  description: string;
  descriptionAr?: string;
  category: "historical" | "natural" | "cultural" | "religious" | "entertainment";
  images: string[];
  location: string;
  locationAr?: string;
  openingHours?: string;
  entryFee?: string;
  bestTimeToVisit?: string;
  duration?: string;
  highlights?: string[];
  status: "pending" | "approved" | "rejected";
}

export interface Translations {
  // Navigation
  home: string;
  explore: string;
  about: string;
  contact: string;
  privacyPolicy: string;
  termsOfService: string;

  // Hero Section
  heroTitle: string;
  heroSubtitle: string;
  downloadApp: string;
  comingSoon: string;
  learnMore: string;

  // Features
  features: string;
  featuresTitle: string;
  featuresSubtitle: string;
  aiAssistant: string;
  aiAssistantDesc: string;
  localKnowledge: string;
  localKnowledgeDesc: string;
  photoGallery: string;
  photoGalleryDesc: string;
  eventCalendar: string;
  eventCalendarDesc: string;

  // About Al-Ahsa
  aboutAlahsa: string;
  aboutTitle: string;
  aboutSubtitle: string;
  unescoHeritage: string;
  unescoHeritageDesc: string;
  datePalms: string;
  datePalmsDesc: string;
  attractions: string;
  attractionsDesc: string;

  // Explore
  exploreAlahsa: string;
  lodging: string;
  food: string;
  events: string;
  destinations: string;
  viewAll: string;

  // Common
  loading: string;
  error: string;
  retry: string;
  readMore: string;
  viewDetails: string;
}
