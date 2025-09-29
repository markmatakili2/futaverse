import { NFTPlayer, NFTClub, NFTTrophy, User } from '../types';

export const mockPlayers: NFTPlayer[] = [
  {
    id: 'p1',
    name: 'Lionel Messi',
    position: 'RW',
    rating: 95,
    rarity: 'Legendary',
    club: 'Paris Saint-Germain',
    price: 2.5,
    image: 'https://images.pexels.com/photos/274422/pexels-photo-274422.jpeg?auto=compress&cs=tinysrgb&w=500',
    attributes: { speed: 85, shooting: 95, passing: 98, defending: 40 },
    isListed: true,
    owner: '0x123...abc',
    history: [
      { event: 'Minted', date: '2024-01-15', to: '0x123...abc' },
      { event: 'Listed', price: 2.5, date: '2024-01-20' }
    ]
  },
  {
    id: 'p2',
    name: 'Erling Haaland',
    position: 'ST',
    rating: 92,
    rarity: 'Epic',
    club: 'Manchester City',
    price: 1.8,
    image: 'https://images.pexels.com/photos/274422/pexels-photo-274422.jpeg?auto=compress&cs=tinysrgb&w=500',
    attributes: { speed: 95, shooting: 94, passing: 75, defending: 45 },
    isListed: true,
    owner: '0x456...def',
    history: [
      { event: 'Minted', date: '2024-01-10', to: '0x456...def' }
    ]
  },
  {
    id: 'p3',
    name: 'Kylian Mbappé',
    position: 'LW',
    rating: 94,
    rarity: 'Legendary',
    club: 'Paris Saint-Germain',
    price: 2.2,
    image: 'https://images.pexels.com/photos/274422/pexels-photo-274422.jpeg?auto=compress&cs=tinysrgb&w=500',
    attributes: { speed: 98, shooting: 90, passing: 85, defending: 38 },
    isListed: true,
    owner: '0x789...ghi',
    history: []
  }
];

export const mockClubs: NFTClub[] = [
  {
    id: 'c1',
    name: 'Real Madrid',
    league: 'La Liga',
    rating: 88,
    rarity: 'Legendary',
    price: 5.0,
    image: 'https://images.pexels.com/photos/114296/pexels-photo-114296.jpeg?auto=compress&cs=tinysrgb&w=500',
    badge: '🏆',
    players: [],
    trophies: [],
    owner: '0x123...abc',
    isListed: true,
    stadium: {
      name: 'Santiago Bernabéu',
      capacity: 81044,
      image: 'https://images.pexels.com/photos/114296/pexels-photo-114296.jpeg?auto=compress&cs=tinysrgb&w=500'
    }
  }
];

export const mockTrophies: NFTTrophy[] = [
  {
    id: 't1',
    name: 'Champions League 2024',
    tournament: 'UEFA Champions League',
    year: 2024,
    rarity: 'Legendary',
    price: 3.5,
    image: 'https://images.pexels.com/photos/46798/the-ball-stadion-football-the-pitch-46798.jpeg?auto=compress&cs=tinysrgb&w=500',
    owner: '0x123...abc',
    isListed: true
  }
];

export const mockUser: User = {
  address: '0x1234567890123456789012345678901234567890',
  username: 'FootballFan2024',
  email: 'fan@futaverse.com',
  avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=200',
  joinedDate: '2024-01-01',
  ownedNFTs: {
    players: mockPlayers.slice(0, 2),
    clubs: mockClubs.slice(0, 1),
    trophies: mockTrophies.slice(0, 1)
  },
  favoriteClubs: ['Real Madrid', 'Manchester City'],
  activityHistory: [
    {
      id: '1',
      type: 'purchase',
      nftId: 'p1',
      nftType: 'player',
      price: 2.5,
      date: '2024-01-20'
    }
  ]
};