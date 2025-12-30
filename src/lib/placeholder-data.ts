import type { Signal, User } from '@/lib/types';

const users: User[] = [
  { id: 'user-1', name: 'Carlos_S', reputation: 12 },
  { id: 'user-2', name: 'Ana_P', reputation: 5 },
  { id: 'user-3', name: 'Bia_M', reputation: -2 },
  { id: 'user-4', name: 'Leo_F', reputation: 25 },
];

export const signals: Signal[] = [
  {
    id: 'sig-1',
    author: users[0],
    type: 'negative',
    category: 'place',
    location: 'Bairro Liberdade, São Paulo',
    text: 'Esse bairro está perigoso à noite, especialmente perto da estação. Evitar andar sozinho depois das 22h.',
    relevance: 'Para qualquer pessoa que valoriza segurança, especialmente mulheres.',
    createdAt: '2024-07-28T22:10:00Z',
    confirms: 15,
    contests: 2,
  },
  {
    id: 'sig-2',
    author: users[1],
    type: 'positive',
    category: 'service',
    location: 'Dr. João (Cardiologista)',
    text: 'Esse médico é bom, mas só se você for paciente calmo. Ele explica tudo em detalhes, mas não tem pressa.',
    relevance: 'Ideal para quem gosta de consultas longas e detalhadas, não para quem busca rapidez.',
    createdAt: '2024-07-28T14:30:00Z',
    confirms: 22,
    contests: 0,
  },
  {
    id: 'sig-3',
    author: users[2],
    type: 'negative',
    category: 'course',
    location: 'Bootcamp "Dev Milionário"',
    text: 'Esse curso promete emprego mas não entrega. O conteúdo é raso e o suporte é inexistente. Cuidado.',
    relevance: 'Para quem está tentando entrar no mercado de tech e tem orçamento limitado.',
    createdAt: '2024-07-27T10:00:00Z',
    confirms: 30,
    contests: 1,
  },
  {
    id: 'sig-4',
    author: users[3],
    type: 'neutral',
    category: 'place',
    location: 'Café Grão Real, Curitiba',
    text: 'O lugar é bom para trabalhar remoto, internet estável e tomadas disponíveis. Fica bem cheio na hora do almoço.',
    relevance: 'Para nômades digitais e freelancers. Se busca silêncio, evite entre 12h e 14h.',
    createdAt: '2024-07-26T11:45:00Z',
    confirms: 8,
    contests: 1,
  },
];
