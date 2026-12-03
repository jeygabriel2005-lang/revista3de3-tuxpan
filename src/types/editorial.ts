export type PageRoute = 'inicio' | 'turismo' | 'negocios' | 'bienes-raices';

export type ViewportMode = 'mobile' | 'tablet' | 'desktop';

export type TextScale = 'normal' | 'lg' | 'xl';

export interface AccessibilityState {
  highContrast: boolean;
  textScale: TextScale;
  easyReading: boolean;
}

export type TourismCategory = 'all' | 'playas' | 'ecoturismo' | 'gastronomia' | 'cultura';

export interface TourismDestination {
  id: string;
  title: string;
  category: Exclude<TourismCategory, 'all'>;
  categoryLabel: string;
  badgeText: string;
  badgeIcon: string;
  locationBadge: string;
  rating: string;
  description: string;
  costEstimate: string;
  accessibilityLabel: string;
  accessibilityIcon: string;
  imageUrl: string;
  imageAlt: string;
  guideSummary: {
    schedule: string;
    duration: string;
    highlights: string[];
    editorialTip: string;
    coordinates: string;
  };
}

export type InvestmentFilter = 'all' | 'logistico' | 'agro';

export interface InvestmentOpportunity {
  id: string;
  sectorFilter: Exclude<InvestmentFilter, 'all'>;
  badge: string;
  status: string;
  title: string;
  description: string;
  tir: string;
  incentive: string;
  capacityLabel: string;
  capacityValue: string;
  ticketLabel: string;
  ticketValue: string;
  ctaLabel: string;
  ctaHighlight?: boolean;
  contactEmail: string;
  sectorValue: string;
}

export interface RealEstateSegment {
  id: string;
  calcRate: string;
  badge: string;
  kicker: string;
  title: string;
  description: string;
  priceRange: string;
  imageUrl: string;
  imageAlt: string;
}

export interface RealEstateZone {
  id: string;
  kicker: string;
  title: string;
  annualGrowth: string;
  growthBarWidth: string;
  chartLabel: string;
  chartRate: string;
  darkBar?: boolean;
  description: string;
  metrics: Array<{
    label: string;
    value: string;
    highlight?: boolean;
  }>;
  coordinatesLabel: string;
}

export interface UserSession {
  name: string;
  email: string;
  role: 'ciudadano' | 'inversionista';
}

export type ActiveModal =
  | { type: 'none' }
  | { type: 'auth'; mode: 'login' | 'register'; preselectedRole?: 'ciudadano' | 'inversionista' }
  | { type: 'destination'; destination: TourismDestination }
  | { type: 'media-kit' }
  | { type: 'legal'; doc: 'privacidad' | 'terminos' | 'contacto' };
