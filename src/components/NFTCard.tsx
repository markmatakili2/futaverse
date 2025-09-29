import React from 'react';
import { motion } from 'framer-motion';
import { Star, Trophy, Users } from 'lucide-react';
import { NFTPlayer, NFTClub, NFTTrophy } from '../types';

interface NFTCardProps {
  nft: NFTPlayer | NFTClub | NFTTrophy;
  type: 'player' | 'club' | 'trophy';
  darkMode: boolean;
  onClick?: () => void;
}

const NFTCard: React.FC<NFTCardProps> = ({ nft, type, darkMode, onClick }) => {
  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'Common': return 'text-gray-500';
      case 'Rare': return 'text-blue-500';
      case 'Epic': return 'text-purple-500';
      case 'Legendary': return 'text-yellow-500';
      default: return 'text-gray-500';
    }
  };

  const getRarityBg = (rarity: string) => {
    switch (rarity) {
      case 'Common': return 'bg-gray-500';
      case 'Rare': return 'bg-blue-500';
      case 'Epic': return 'bg-purple-500';
      case 'Legendary': return 'bg-yellow-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <motion.div
      whileHover={{ y: -8, rotateX: 5 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`relative overflow-hidden rounded-xl cursor-pointer transition-all duration-300 ${
        darkMode 
          ? 'bg-gray-800 hover:bg-gray-750 shadow-xl hover:shadow-2xl' 
          : 'bg-white hover:bg-gray-50 shadow-lg hover:shadow-xl'
      } border ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}
    >
      {/* Rarity Indicator */}
      <div className={`absolute top-3 right-3 px-2 py-1 rounded-full text-xs font-medium z-10 ${getRarityBg(nft.rarity)} text-white`}>
        {nft.rarity}
      </div>

      {/* Main Image */}
      <div className="relative overflow-hidden">
        <motion.img
          whileHover={{ scale: 1.1 }}
          src={nft.image}
          alt={nft.name}
          className="w-full h-48 object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
        
        {/* Glow Effect on Hover */}
        <motion.div
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          className={`absolute inset-0 ${getRarityBg(nft.rarity)} opacity-20`}
        />
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        {/* Title and Type Icon */}
        <div className="flex items-start justify-between">
          <h3 className={`font-bold text-lg ${darkMode ? 'text-white' : 'text-gray-900'} line-clamp-2`}>
            {nft.name}
          </h3>
          <div className="ml-2 flex-shrink-0">
            {type === 'player' && <Users className="w-5 h-5 text-[#55D6BE]" />}
            {type === 'club' && <Star className="w-5 h-5 text-[#55D6BE]" />}
            {type === 'trophy' && <Trophy className="w-5 h-5 text-[#55D6BE]" />}
          </div>
        </div>

        {/* Type-specific Info */}
        {type === 'player' && (
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
                {(nft as NFTPlayer).position} • {(nft as NFTPlayer).club}
              </span>
              <span className={`font-semibold ${getRarityColor(nft.rarity)}`}>
                {(nft as NFTPlayer).rating}
              </span>
            </div>
          </div>
        )}

        {type === 'club' && (
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
                {(nft as NFTClub).league}
              </span>
              <span className={`font-semibold ${getRarityColor(nft.rarity)}`}>
                {(nft as NFTClub).rating}
              </span>
            </div>
          </div>
        )}

        {type === 'trophy' && (
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
                {(nft as NFTTrophy).tournament}
              </span>
              <span className={`font-semibold ${getRarityColor(nft.rarity)}`}>
                {(nft as NFTTrophy).year}
              </span>
            </div>
          </div>
        )}

        {/* Price and Action */}
        <div className="flex items-center justify-between pt-2 border-t border-gray-200 dark:border-gray-700">
          <div>
            <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Price</p>
            <p className={`font-bold text-lg ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              {nft.price} ETH
            </p>
          </div>
          
          {nft.isListed && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-[#05256F] to-[#55D6BE] text-white px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity"
            >
              Buy Now
            </motion.button>
          )}
        </div>
      </div>

      {/* Hover Glow Effect */}
      <motion.div
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        className="absolute inset-0 bg-gradient-to-r from-[#05256F]/10 to-[#55D6BE]/10 pointer-events-none"
      />
    </motion.div>
  );
};

export default NFTCard;