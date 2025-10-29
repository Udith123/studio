
import type { User, Battle, Submission, Category, Transaction } from './types';
import { PlaceHolderImages } from './placeholder-images';

const users: User[] = [
  {
    id: 'user-1',
    name: 'Aarav Sharma',
    email: 'aarav.sharma@example.com',
    avatarUrl: PlaceHolderImages.find(p => p.id === 'user-1')?.imageUrl || '',
    coverBannerUrl: PlaceHolderImages.find(p => p.id === 'profile-cover-1')?.imageUrl || '',
    xp: 2800,
    wins: 15,
    level: 'Gold',
    badges: ['Top Designer', 'Creative Mind'],
    joinedDate: '2024-01-10',
    cashEarned: 15000,
  },
  {
    id: 'user-2',
    name: 'Priya Patel',
    email: 'priya.patel@example.com',
    avatarUrl: PlaceHolderImages.find(p => p.id === 'user-2')?.imageUrl || '',
    coverBannerUrl: PlaceHolderImages.find(p => p.id === 'profile-cover-1')?.imageUrl || '',
    xp: 2550,
    wins: 12,
    level: 'Gold',
    badges: ['Pixel Perfect', 'Prolific Coder'],
    joinedDate: '2024-02-20',
    cashEarned: 12500,
  },
  {
    id: 'user-3',
    name: 'Rohan Gupta',
    email: 'rohan.gupta@example.com',
    avatarUrl: PlaceHolderImages.find(p => p.id === 'user-3')?.imageUrl || '',
    coverBannerUrl: PlaceHolderImages.find(p => p.id === 'profile-cover-1')?.imageUrl || '',
    xp: 2100,
    wins: 8,
    level: 'Silver',
    badges: ['Rhythm King'],
    joinedDate: '2024-03-05',
    cashEarned: 7800,
  },
  {
    id: 'user-4',
    name: 'Sneha Reddy',
    email: 'sneha.reddy@example.com',
    avatarUrl: PlaceHolderImages.find(p => p.id === 'user-4')?.imageUrl || '',
    coverBannerUrl: PlaceHolderImages.find(p => p.id === 'profile-cover-1')?.imageUrl || '',
    xp: 1800,
    wins: 5,
    level: 'Silver',
    badges: ['Video Virtuoso'],
    joinedDate: '2024-04-15',
    cashEarned: 5200,
  },
   {
    id: 'user-5',
    name: 'Vikram Singh',
    email: 'vikram.singh@example.com',
    avatarUrl: PlaceHolderImages.find(p => p.id === 'user-5')?.imageUrl || '',
    coverBannerUrl: PlaceHolderImages.find(p => p.id === 'profile-cover-1')?.imageUrl || '',
    xp: 1500,
    wins: 3,
    level: 'Bronze',
    badges: ['Wordsworth'],
    joinedDate: '2024-05-01',
    cashEarned: 2300,
  },
];

// MOCK WALLET DATA - IN A REAL APP THIS COMES FROM FIRESTORE
const wallets = [
    { userId: 'user-1', balance: 480 },
    { userId: 'user-2', balance: 1250 },
    { userId: 'user-3', balance: 300 },
    { userId: 'user-4', balance: 750 },
    { userId: 'user-5', balance: 150 },
]

const categories: Category[] = [
    { id: 'cat-1', name: '🎨 Creative Arts' },
    { id: 'cat-2', name: '🎧 Music & Audio' },
    { id: 'cat-3', name: '🎥 Video & Content Creation' },
    { id: 'cat-4', name: '💻 Tech & Coding' },
    { id: 'cat-5', name: '🧠 Knowledge & Logic' },
    { id: 'cat-6', name: '💪 Fitness & Lifestyle' },
    { id: 'cat-7', name: '🎭 Entertainment & Talent' },
    { id: 'cat-8', name: '💬 Social & Communication' },
    { id: 'cat-9', name: '💼 Professional Skills' },
];

const battles: Battle[] = [
  {
    id: 'battle-1',
    title: 'Logo Design Showdown',
    category: '🎨 Creative Arts',
    entryFee: 20,
    prizePool: 2000,
    maxParticipants: 100,
    participants: 48,
    startDate: '2024-07-01',
    endDate: '2024-07-15',
    status: 'Open for Entries',
    thumbnailUrl: PlaceHolderImages.find(p => p.id === 'battle-design-1')?.imageUrl || '',
    description: 'Create a modern and minimalist logo for a fictional tech startup named "InnovateX". The logo should be versatile and work well across different media.',
    deliverableType: 'JPEG/PNG',
    judgingCriteria: ['Creativity', 'Originality', 'Presentation'],
    prizeSplit: { winner: 60, second: 25, third: 15 },
  },
  {
    id: 'battle-2',
    title: 'Summer Anthem Challenge',
    category: '🎧 Music & Audio',
    entryFee: 50,
    prizePool: 5000,
    maxParticipants: 50,
    participants: 25,
    startDate: '2024-07-05',
    endDate: '2024-07-20',
    status: 'Open for Entries',
    thumbnailUrl: PlaceHolderImages.find(p => p.id === 'battle-music-1')?.imageUrl || '',
    description: 'Produce a high-energy electronic music track that captures the feeling of summer. The track should be between 2-3 minutes long.',
    deliverableType: 'MP3/WAV',
    judgingCriteria: ['Composition', 'Sound Design', 'Mix Quality'],
    prizeSplit: { winner: 60, second: 25, third: 15 },
  },
  {
    id: 'battle-3',
    title: 'React Component Contest',
    category: '💻 Tech & Coding',
    entryFee: 10,
    prizePool: 1000,
    maxParticipants: 200,
    participants: 150,
    startDate: '2024-06-20',
    endDate: '2024-07-10',
    status: 'Voting in Progress',
    thumbnailUrl: PlaceHolderImages.find(p => p.id === 'battle-coding-1')?.imageUrl || '',
    description: 'Build a reusable and accessible "Card" component in React with customizable slots and variants. The component should be well-documented.',
    deliverableType: 'GitHub Repo',
    judgingCriteria: ['Code Quality', 'Reusability', 'Documentation'],
    prizeSplit: { winner: 60, second: 25, third: 15 },
  },
  {
    id: 'battle-4',
    title: 'Short Film Festival',
    category: '🎥 Video & Content Creation',
    entryFee: 100,
    prizePool: 10000,
    maxParticipants: 30,
    participants: 29,
    startDate: '2024-06-15',
    endDate: '2024-07-30',
    status: 'Open for Entries',
    thumbnailUrl: PlaceHolderImages.find(p => p.id === 'battle-video-1')?.imageUrl || '',
    description: 'Create a 5-minute short film on the theme "Connection". The film can be of any genre.',
    deliverableType: 'MP4',
    judgingCriteria: ['Storytelling', 'Cinematography', 'Editing'],
    prizeSplit: { winner: 60, second: 25, third: 15 },
  },
   {
    id: 'battle-5',
    title: 'Sci-Fi Flash Fiction',
    category: '🧠 Knowledge & Logic',
    entryFee: 0,
    prizePool: 500,
    maxParticipants: 500,
    participants: 345,
    startDate: '2024-06-01',
    endDate: '2024-06-30',
    status: 'Completed',
    thumbnailUrl: PlaceHolderImages.find(p => p.id === 'battle-writing-1')?.imageUrl || '',
    description: 'Write a compelling science fiction story of exactly 500 words. The story must include the line "The stars were not what they seemed."',
    deliverableType: 'PDF/DOCX',
    judgingCriteria: ['Plot', 'Character', 'Prose'],
    prizeSplit: { winner: 60, second: 25, third: 15 },
  },
];

const submissions: Submission[] = [
  {
    id: 'sub-1',
    userId: 'user-1',
    battleId: 'battle-1',
    fileUrl: PlaceHolderImages.find(p => p.id === 'submission-1')?.imageUrl || '',
    projectTitle: 'InnovateX Modern Logo',
    description: 'A sleek, geometric logo representing forward motion and connectivity.',
    votes: 128,
    timestamp: '2024-07-05T10:00:00Z',
    isPublic: true,
  },
   {
    id: 'sub-2',
    userId: 'user-2',
    battleId: 'battle-1',
    fileUrl: PlaceHolderImages.find(p => p.id === 'submission-2')?.imageUrl || '',
    projectTitle: 'InnovateX Organic Concept',
    description: 'An organic, flowing design symbolizing growth and adaptability.',
    votes: 95,
    timestamp: '2024-07-06T14:30:00Z',
    isPublic: true,
  },
   {
    id: 'sub-3',
    userId: 'user-4',
    battleId: 'battle-1',
    fileUrl: PlaceHolderImages.find(p => p.id === 'submission-3')?.imageUrl || '',
    projectTitle: 'Bold Typography Logo',
    description: 'A strong, typographic logo that is memorable and impactful.',
    votes: 72,
    timestamp: '2024-07-07T11:20:00Z',
    isPublic: false,
  },
];

const transactions: Transaction[] = [
    { id: 'txn-1', userId: 'user-1', type: 'Deposit', amount: 500, date: '2024-06-28', status: 'Completed' },
    { id: 'txn-2', userId: 'user-1', type: 'Entry Fee', amount: -20, date: '2024-07-01', status: 'Completed' },
    { id: 'txn-3', userId: 'user-1', type: 'Prize', amount: 300, date: '2024-06-25', status: 'Completed' },
    { id: 'txn-4', userId: 'user-1', type: 'Withdrawal', amount: -300, date: '2024-06-26', status: 'Pending' },
];

// Getter functions
export const getUsers = (): User[] => users;
export const getUserById = (id: string): User | undefined => users.find(u => u.id === id);
export const getTopUsers = (count: number): User[] => [...users].sort((a, b) => b.xp - a.xp).slice(0, count);

export const getCategories = (): Category[] => categories;

export const getBattles = (filters?: { category?: string; sortBy?: string; query?: string }): Battle[] => {
    let filteredBattles = [...battles];

    if (filters?.query) {
        const lowerCaseQuery = filters.query.toLowerCase();
        filteredBattles = filteredBattles.filter(b => b.title.toLowerCase().includes(lowerCaseQuery));
    }

    if (filters?.category && filters.category !== 'All') {
        filteredBattles = filteredBattles.filter(b => b.category === filters.category);
    }

    if (filters?.sortBy) {
        switch (filters.sortBy) {
            case 'Newest':
                filteredBattles.sort((a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime());
                break;
            case 'Ending Soon':
                filteredBattles.sort((a, b) => new Date(a.endDate).getTime() - new Date(b.endDate).getTime());
                break;
            case 'Prize Pool':
                filteredBattles.sort((a, b) => b.prizePool - a.prizePool);
                break;
        }
    }
    return filteredBattles;
};
export const getBattleById = (id: string): Battle | undefined => battles.find(b => b.id === id);

export const getSubmissionsForBattle = (battleId: string): Submission[] => submissions.filter(s => s.battleId === battleId);
export const getSubmissionsForUser = (userId: string): Submission[] => submissions.filter(s => s.userId === userId);

export const getTransactionsForUser = (userId: string): Transaction[] => transactions.filter(t => t.userId === userId);

export const getWalletByUserId = (userId: string) => wallets.find(w => w.userId === userId);

    