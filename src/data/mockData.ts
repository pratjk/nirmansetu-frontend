export type ProjectType = 'Plot Construction' | 'Renovation';
export type ProjectStatus = 'Open' | 'Bidding Closed' | 'In Progress' | 'Completed';

export interface Professional {
  id: string;
  name: string;
  company: string;
  type: 'Builder' | 'Architect';
  rating: number;
  reviews: number;
  isVerified: boolean;
  avatarUrl: string;
  completedProjects: number;
}

export interface Bid {
  id: string;
  projectId: string;
  professionalId: string;
  amount: number;
  message: string;
  videoQuotationUrl?: string; // Mock URL for video
  submittedAt: string;
  status: 'Pending' | 'Accepted' | 'Rejected';
  professional?: Professional;
}

export interface Project {
  id: string;
  clientId: string;
  title: string;
  type: ProjectType;
  budgetRange: string;
  location: string;
  description: string;
  status: ProjectStatus;
  postedAt: string;
  bids: Bid[];
}

export const MOCK_PROFESSIONALS: Professional[] = [
  {
    id: 'p1',
    name: 'Rajesh Kumar',
    company: 'BuildRight Constructions',
    type: 'Builder',
    rating: 4.8,
    reviews: 124,
    isVerified: true,
    avatarUrl: 'https://i.pravatar.cc/150?u=p1',
    completedProjects: 45,
  },
  {
    id: 'p2',
    name: 'Anita Desai',
    company: 'Desai & Associates',
    type: 'Architect',
    rating: 4.9,
    reviews: 89,
    isVerified: true,
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200&auto=format&fit=crop',
    completedProjects: 32,
  },
  {
    id: 'p3',
    name: 'Vikram Singh',
    company: 'Singh Builders',
    type: 'Builder',
    rating: 4.5,
    reviews: 56,
    isVerified: false,
    avatarUrl: 'https://i.pravatar.cc/150?u=p3',
    completedProjects: 18,
  }
];

export const MOCK_PROJECTS: Project[] = [
  {
    id: 'proj1',
    clientId: 'c1',
    title: 'Modern Villa Construction in Whitefield',
    type: 'Plot Construction',
    budgetRange: '₹1.5 Cr - ₹2.0 Cr',
    location: 'Whitefield, Bangalore',
    description: 'Looking for a reliable builder to construct a 4BHK modern villa on a 2400 sqft plot. Need end-to-end execution including structural and finishing work.',
    status: 'Open',
    postedAt: '2023-10-25T10:00:00Z',
    bids: [
      {
        id: 'b1',
        projectId: 'proj1',
        professionalId: 'p1',
        amount: 18500000,
        message: 'We specialize in modern villas. Please review our video quotation for a detailed breakdown of materials and timeline.',
        videoQuotationUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
        submittedAt: '2023-10-26T14:30:00Z',
        status: 'Pending',
        professional: MOCK_PROFESSIONALS[0]
      },
      {
        id: 'b2',
        projectId: 'proj1',
        professionalId: 'p3',
        amount: 17000000,
        message: 'Competitive pricing with standard materials. Ready to start next month.',
        submittedAt: '2023-10-27T09:15:00Z',
        status: 'Pending',
        professional: MOCK_PROFESSIONALS[2]
      }
    ]
  },
  {
    id: 'proj2',
    clientId: 'c1',
    title: 'Kitchen & Living Room Renovation',
    type: 'Renovation',
    budgetRange: '₹15 L - ₹25 L',
    location: 'Andheri West, Mumbai',
    description: 'Complete overhaul of a 15-year-old apartment kitchen and living area. Need modular kitchen setup and new flooring.',
    status: 'Open',
    postedAt: '2023-10-28T11:20:00Z',
    bids: []
  }
];

export const MOCK_LEADS: Project[] = [
  ...MOCK_PROJECTS,
  {
    id: 'proj3',
    clientId: 'c2',
    title: 'Commercial Office Interior Setup',
    type: 'Renovation',
    budgetRange: '₹50 L - ₹75 L',
    location: 'Cyber City, Gurgaon',
    description: 'Interior fit-out for a 3000 sqft bare-shell office space. Need workstations, meeting rooms, and pantry.',
    status: 'Open',
    postedAt: '2023-10-29T08:45:00Z',
    bids: []
  }
];

export const MOCK_WALLET = {
  balance: 1500,
  credits: 15,
  isVerified: false,
};
