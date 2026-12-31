export type Language = 'en' | 'si' | 'ta';

export type CategoryId =
  | 'Beaches'
  | 'Mountains'
  | 'Waterfalls'
  | 'Wildlife'
  | 'Heritage'
  | 'Hiking'
  | 'Religious Places'
  | 'Camping'
  | 'Viewpoints'
  | 'Hidden Gems';

export interface CategoryItem {
  id: CategoryId;
  label: string;
  mobileVisible?: boolean;
}

export interface Destination {
  id: string;
  name: string;
  shortName: string;
  district: string;
  province: string;
  category: CategoryId;
  secondaryCategories: CategoryId[];
  collections: string[];
  rating: number;
  reviewCount: number;
  duration: string;
  image: string;
  imageAlt: string;
  description: string;
  bestTime: string;
  highlights: string[];
  coordinates: string;
  isTrending?: boolean;
  isHiddenGem?: boolean;
  gemLabel?: string;
}

export interface DistrictPath {
  id: string;
  name: string;
  province: string;
  path: string;
  fill: string;
  placesCount: number;
  featuredPlaceId: string;
  categoryGroup: 'Heritage & Culture' | 'Beaches & Coast' | 'Misty Highlands' | 'Wildlife & Safaris';
  tagline: string;
}

export interface MapPin {
  id: string;
  place: string;
  district: string;
  cx: number;
  cy: number;
  tag: string;
  image: string;
  destinationId: string;
}

export interface ProvinceItem {
  id: string;
  name: string;
  shortName: string;
  destinationsCount: number;
  image: string;
  alt: string;
  highlight: string;
}

export interface CollectionItem {
  id: string;
  title: string;
  image: string;
  alt: string;
  filterCategory?: CategoryId;
  description: string;
}

export interface TravelStory {
  id: string;
  category: string;
  readTime: string;
  title: string;
  excerpt: string;
  image: string;
  alt: string;
  author: string;
  publishedDate: string;
  paragraphs: string[];
  tips: string[];
  relatedDestinationIds: string[];
}

export interface CommunityPhoto {
  id: string;
  image: string;
  alt: string;
  location: string;
  author: string;
  caption: string;
}

export interface RouteStop {
  name: string;
  highlight?: boolean;
}

export interface RouteLeg {
  dayLabel: string;
  title: string;
  nights: string;
  note: string;
}

export interface SavedTrip {
  id: string;
  title: string;
  startLocation: string;
  days: number;
  interest: string;
  stops: string[];
  createdAt: string;
}

export interface HeroSlide {
  id: string;
  image: string;
  alt: string;
  locationLabel: string;
  counter: string;
  destinationId: string;
}
