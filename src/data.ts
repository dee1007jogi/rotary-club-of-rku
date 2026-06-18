import { TeamMember, ClubProject, AreaOfFocus, GalleryItem } from './types';

export const CLUB_INFO = {
  name: "Rotary Kengeri Upanagara",
  tagline: "People of Action — Serving Bangalore & Beyond",
  district: "District No - 3091",
  charterNo: "RC-89102",
  charterDate: "October 12, 2018",
  meetingTime: "Every Saturday, 6:30 PM",
  meetingLocation: "#12, 1st Main Road, Bhageeratha Layout, Kengeri Satellite Town, Bangalore-560060",
  email: "PresidentRKU@gmail.com",
  phone: "9035577575",
  gmapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3692.6565154378175!2d70.89833777596001!3d22.253158044621946!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3959b4074bbcd621%3s0x3959b5db20993077!2sRK%20University!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
};

export const SOCIAL_LINKS = {
  facebook: "#",
  instagram: "#",
  linkedin: "#"
};

export const FOUR_WAY_TEST = {
  title: "The Four-Way Test",
  description: "Of the things we think, say or do, we ask...",
  steps: [
    { num: 1, text: "Is it the TRUTH?", color: "border-blue-600 dark:border-blue-500" },
    { num: 2, text: "Is it FAIR to all concerned?", color: "border-amber-500" },
    { num: 3, text: "Will it build GOODWILL and BETTER FRIENDSHIPS?", color: "border-emerald-500" },
    { num: 4, text: "Will it be BENEFICIAL to all concerned?", color: "border-rose-500" }
  ]
};

export const TEAM_YEARS = ["2025-26 (Current)", "2024-25", "2023-24"];

export const LEADERSHIP_TEAMS: Record<string, TeamMember[]> = {
  "2025-26 (Current)": [
    {
      id: "t1-1",
      name: "Rtn. Dr. Rajesh K. Trivedi",
      role: "Club President",
      year: "2025-26",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=256&h=256",
      email: "president@rotaryrku.in",
      phone: "+91 99099 12345"
    },
    {
      id: "t1-2",
      name: "Rtn. Sneha Shah",
      role: "Club Secretary",
      year: "2025-26",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=256&h=256",
      email: "secretary@rotaryrku.in",
      phone: "+91 99099 67890"
    },
    {
      id: "t1-3",
      name: "Rtn. Hardik Patel",
      role: "Treasurer",
      year: "2025-26",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=256&h=256"
    },
    {
      id: "t1-4",
      name: "Rtn. Mehul Dave",
      role: "Service Projects Chair",
      year: "2025-26",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=256&h=256"
    }
  ],
  "2024-25": [
    {
      id: "t2-1",
      name: "Rtn. Prof. Amrut Lal",
      role: "Club President",
      year: "2024-25",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=256&h=256",
      email: "amrut.lal@rotaryrku.in"
    },
    {
      id: "t2-2",
      name: "Rtn. Dr. Kavita Mehta",
      role: "Club Secretary",
      year: "2024-25",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=256&h=256"
    },
    {
      id: "t2-3",
      name: "Rtn. Jignesh Vyas",
      role: "Treasurer",
      year: "2024-25",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=256&h=256"
    }
  ],
  "2023-24": [
    {
      id: "t3-1",
      name: "Rtn. Nilesh Parikh",
      role: "Club President",
      year: "2023-24",
      image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=256&h=256"
    },
    {
      id: "t3-2",
      name: "Rtn. Anjali Gohil",
      role: "Club Secretary",
      year: "2023-24",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=256&h=256"
    }
  ]
};

export const ROTARY_CAUSES: AreaOfFocus[] = [
  {
    id: "cause-1",
    title: "Promoting Peace",
    iconName: "Peace",
    description: "We equip next-generation leaders to resolve conflicts, support peace fellowships, and host community dialogue seminars.",
    localStory: "RKU hosted a local Peace Dialogue with over 300 student delegates to resolve regional youth leadership disputes."
  },
  {
    id: "cause-2",
    title: "Fighting Disease",
    iconName: "Stethoscope",
    description: "Whether through Rotary's iconic End Polio Campaign or mobile clinics, we vaccinate and treat remote villages.",
    localStory: "Immunized 1,200 kids in rural Rajkot during Polio Sunday and provided three oxygen hubs to hospitals."
  },
  {
    id: "cause-3",
    title: "Water, Sanitation, and Hygiene",
    iconName: "Droplet",
    description: "Building community toilets, installing school filtration hubs, and construct check-dams to capture rainwater.",
    localStory: "Installed pure RO drinking water systems and upgraded hygiene systems in 5 government schools near Kasturba Dham."
  },
  {
    id: "cause-4",
    title: "Maternal & Child Health",
    iconName: "Heart",
    description: "Providing vital diagnostic equipments, prenatal vitamin distributions, and nursing support to underprivileged mothers.",
    localStory: "Distributed nutrition kits and baby essentials to 450 new mothers at urban primary health centers in Rajkot."
  },
  {
    id: "cause-5",
    title: "Supporting Education",
    iconName: "BookOpen",
    description: "Refurbishing state schools, donating digital smartboard kits, and mentoring college youths for a vocational leap.",
    localStory: "Launched 'Project Gyan' - distributing smart tablets, notebook sets, and school bags to 300 tribal students."
  },
  {
    id: "cause-6",
    title: "Growing Local Economies",
    iconName: "Coins",
    description: "Providing small micro-loans, tailoring workshop machines, and entrepreneurial training to empower destitute families.",
    localStory: "Gifted 35 sewing machines to marginalized women in Kasturba Dham and organized 3 certificate tailoring courses."
  },
  {
    id: "cause-7",
    title: "Protecting the Environment",
    iconName: "Trees",
    description: "Sponsoring renewable solar energy fixtures, organizing mass tree plantation drives, and cleaning up municipal water bodies.",
    localStory: "Planted 2,500 shade-giving native trees on the highway ring-road and distributed 100 compost bins."
  }
];

export const PROJECTS_DATA: ClubProject[] = [
  {
    id: "p1",
    title: "Project Gyan: Smart Classrooms Integration",
    category: "Education",
    year: "2025-26",
    description: "Upgraded elementary school learning by installing interactive projector setups, writing boards, and creating a digital learning laboratory for child literacy.",
    impactText: "300+ students gained high-tech access; teachers reported a 35% attendance burst.",
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=600&h=400",
    status: "ongoing"
  },
  {
    id: "p2",
    title: "Kasturba Dham Check-Dam and Rainwater Catchment",
    category: "Clean Water",
    year: "2024-25",
    description: "Structured an eco-friendly local gravity check-dam to redirect heavy monsoon runoff, replenishing the local water table and securing drinking water for farmers.",
    impactText: "Replenished local groundwater tables, giving 80+ agricultural families consistent farm hydration.",
    image: "https://images.unsplash.com/photo-1468476775582-6bede20f356f?auto=format&fit=crop&q=80&w=600&h=400",
    status: "completed"
  },
  {
    id: "p3",
    title: "EndPolio Rajkot Mega Immunization Sunday",
    category: "Health",
    year: "2024-25",
    description: "Partnered with city health departments to establish 12 mobile polio-booths, managing vaccinations in isolated transit areas, trains stations, and public parks.",
    impactText: "Successfully vaccinated 1,200 child travelers, eliminating missed doses in regional transport belts.",
    image: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=600&h=400",
    status: "completed"
  },
  {
    id: "p4",
    title: "Village Women Vocational Training Center",
    category: "Local Economy",
    year: "2025-26",
    description: "Erected an ongoing micro-entrepreneurship incubation program containing safety workshops, advanced sewing instruction, and business startup basic guidelines.",
    impactText: "35 women certified in handiwork, generating their first independent group revenue.",
    image: "https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&q=80&w=600&h=400",
    status: "ongoing"
  },
  {
    id: "p5",
    title: "RKU Green Canopy Highway Afforestation",
    category: "Environment",
    year: "2023-24",
    description: "A joint nature restoration venture with RKU student volunteers to plant 2,500 strong local dry-climate trees along the national highway bypass belt.",
    impactText: "2,500 mature saplings planted and protected with wire guards; 85% survival rate recorded.",
    image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=600&h=400",
    status: "completed"
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g1",
    title: "Polio Immunization Drive",
    category: "Health",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=800&h=600",
    description: "Rotary RKU members partnering with municipal workers during National Immunization Day.",
    year: "2024-25"
  },
  {
    id: "g2",
    title: "Smart Classroom handover ceremony",
    category: "Education",
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=800&h=600",
    description: "Distributing books, backpacks and smart projector kits at Anandpar School.",
    year: "2025-26"
  },
  {
    id: "g3",
    title: "Water Filtration inauguration",
    category: "Clean Water",
    image: "https://images.unsplash.com/photo-1468476775582-6bede20f356f?auto=format&fit=crop&q=80&w=800&h=600",
    description: "Handing over drinking water towers to five government schools.",
    year: "2024-25"
  },
  {
    id: "g4",
    title: "Sewing Machine Distribution",
    category: "Local Economy",
    image: "https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&q=80&w=800&h=600",
    description: "Empowering rural women with vocational kits to launch their cottage business.",
    year: "2025-26"
  },
  {
    id: "g5",
    title: "Tree Planting on RKU Campus Bypass",
    category: "Environment",
    image: "https://images.unsplash.com/photo-1530587191325-3db32d826c18?auto=format&fit=crop&q=80&w=800&h=600",
    description: "RKU student volunteers and Rotary board planting neem and banyan trees.",
    year: "2023-24"
  },
  {
    id: "g6",
    title: "District Conference Leadership Seminar",
    category: "Peace",
    image: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&q=80&w=800&h=600",
    description: "Our board discussing regional peace resolutions with leaders of District 3060.",
    year: "2024-25"
  }
];

export const UPCOMING_EVENTS = [
  {
    id: "e1",
    title: "Monsoon Tree Plantation & Conservation Drive",
    date: "June 27, 2026",
    time: "8:00 AM",
    location: "RKU Highway Bypass",
    description: "Join hands with RKU Rotaract Club to plant 500 indigenous trees."
  },
  {
    id: "e2",
    title: "Vocational Certificate Handover & Expo",
    date: "July 12, 2026",
    time: "10:30 AM",
    location: "RK University Auditorium",
    description: "Celebrating 40 rural women who have completed the vocational tailoring course."
  },
  {
    id: "e3",
    title: "Community Clean Health & Diagnostic Camp",
    date: "August 02, 2026",
    time: "9:00 AM",
    location: "Anandpar Primary Rural Center",
    description: "Free physician checkup, pediatric consultancy, and nutrient kit distribution."
  }
];
