export interface Exhibition {
  id: string;
  title: string;
  subtitle?: string;
  startDate: string;
  endDate: string;
  description: string;
  curatorStatement?: string;
  featuredImage: string;
  images: string[];
  artists: Artist[];
  category: 'current' | 'upcoming' | 'past' | 'virtual';
  slug: string;
}

export interface Artist {
  id: string;
  name: string;
  bio?: string;
  website?: string;
  image?: string;
  works?: Artwork[];
}

export interface Artwork {
  id: string;
  title: string;
  artist: string;
  year: number;
  medium: string;
  dimensions?: string;
  image: string;
  description?: string;
  price?: number;
  available?: boolean;
}

export interface Event {
  id: string;
  title: string;
  type: 'workshop' | 'class' | 'lecture' | 'tour' | 'family' | 'school';
  date: string;
  time: string;
  duration: string;
  instructor?: string;
  description: string;
  image?: string;
  price: {
    member: number;
    nonMember: number;
  };
  capacity: number;
  registered: number;
  location: string;
  materials?: string[];
  skillLevel?: 'beginner' | 'intermediate' | 'advanced' | 'all';
}

export interface NewsItem {
  id: string;
  title: string;
  date: string;
  excerpt: string;
  content: string;
  image?: string;
  author: string;
  category: string;
  slug: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  department: 'staff' | 'board' | 'volunteer';
  bio?: string;
  image?: string;
  email?: string;
  phone?: string;
}

export interface MembershipLevel {
  name: string;
  price: number;
  benefits: string[];
  featured?: boolean;
}

export interface Donation {
  amount: number;
  isRecurring: boolean;
  frequency?: 'monthly' | 'quarterly' | 'annual';
  inHonorOf?: string;
  inMemoryOf?: string;
  anonymous?: boolean;
}