export type User = {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  coverBannerUrl: string;
  xp: number;
  wins: number;
  level: string;
  badges: string[];
  joinedDate: string;
  cashEarned: number;
  onboardingCompleted?: boolean;
  location?: string;
  country?: string;
  panCard?: string;
  age?: number;
  gender?: string;
  pincode?: string;
};

export type Wallet = {
  userId: string;
  balance: number;
  updatedAt: string;
}

export type Battle = {
  id: string;
  title: string;
  category: string;
  entryFee: number;
  prizePool: number;
  maxParticipants: number;
  participants: number;
  startDate: string;
  endDate: string;
  status: 'Open for Entries' | 'Voting in Progress' | 'Completed';
  thumbnailUrl: string;
  description: string;
  deliverableType: string;
  judgingCriteria: string[];
  prizeSplit: {
    winner: number;
    second: number;
    third: number;
  };
};

export type Submission = {
  id: string;
  userId: string;
  battleId: string;
  fileUrl: string;
  projectTitle: string;
  description: string;
  votes: number;
  aiScore?: number;
  rank?: number;
  timestamp: string;
  isPublic: boolean;
  aiTags?: string[];
};

export type Category = {
    id: string;
    name: "Design" | "Music" | "Coding" | "Video" | "Writing";
};

export type Transaction = {
    id: string;
    userId: string;
    type: 'Deposit' | 'Entry Fee' | 'Prize' | 'Withdrawal';
    amount: number;
    date: string;
    status: 'Completed' | 'Pending' | 'Failed';
};
