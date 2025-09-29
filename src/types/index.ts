export interface NFTPlayer {
  id: string;
  name: string;
  position: string;
  rating: number;
  rarity: 'Common' | 'Rare' | 'Epic' | 'Legendary';
  club: string;
  price: number;
  image: string;
  attributes: {
    speed: number;
    shooting: number;
    passing: number;
    defending: number;
  };
  isListed: boolean;
  owner: string;
  history: {
    event: string;
    price?: number;
    date: string;
    from?: string;
    to?: string;
  }[];
}

export interface NFTClub {
  id: string;
  name: string;
  league: string;
  rating: number;
  rarity: 'Common' | 'Rare' | 'Epic' | 'Legendary';
  price: number;
  image: string;
  badge: string;
  players: NFTPlayer[];
  trophies: NFTTrophy[];
  owner: string;
  isListed: boolean;
  stadium: {
    name: string;
    capacity: number;
    image: string;
  };
}

export interface NFTTrophy {
  id: string;
  name: string;
  tournament: string;
  year: number;
  rarity: 'Common' | 'Rare' | 'Epic' | 'Legendary';
  price: number;
  image: string;
  owner: string;
  isListed: boolean;
}

export interface User {
  address: string;
  username: string;
  email?: string;
  avatar: string;
  joinedDate: string;
  ownedNFTs: {
    players: NFTPlayer[];
    clubs: NFTClub[];
    trophies: NFTTrophy[];
  };
  favoriteClubs: string[];
  activityHistory: {
    id: string;
    type: 'purchase' | 'sale' | 'mint' | 'training' | 'tournament';
    nftId: string;
    nftType: 'player' | 'club' | 'trophy';
    price?: number;
    date: string;
  }[];
}