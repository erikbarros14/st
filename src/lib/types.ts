export type User = {
  id: string;
  name: string;
  avatarUrl?: string;
  reputation: number;
};

export type Signal = {
  id:string;
  author: User;
  type: 'positive' | 'negative' | 'neutral';
  category: 'place' | 'service' | 'course';
  location: string;
  text: string;
  relevance: string;
  createdAt: string;
  confirms: number;
  contests: number;
};
