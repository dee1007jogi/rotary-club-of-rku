export interface TeamMember {
  id: string;
  name: string;
  role: string;
  year: string;
  image?: string;
  email?: string;
  phone?: string;
}

export interface ClubProject {
  id: string;
  title: string;
  category: string;
  year: string;
  description: string;
  impactText: string;
  image: string;
  status: 'ongoing' | 'completed';
}

export interface AreaOfFocus {
  id: string;
  title: string;
  iconName: string;
  description: string;
  localStory?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  image: string;
  description: string;
  year: string;
}

export interface Registration {
  id: string;
  name: string;
  email: string;
  phone: string;
  profession: string;
  interest: 'membership' | 'volunteer' | 'event';
  eventName?: string;
  date: string;
}

export interface Donation {
  id: string;
  amount: number;
  donorName: string;
  email: string;
  project: string;
  paymentMethod: string;
  date: string;
}
