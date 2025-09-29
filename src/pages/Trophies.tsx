import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Calendar, Users, DollarSign, Play } from 'lucide-react';
import NFTCard from '../components/NFTCard';
import { mockTrophies } from '../data/mockData';

interface TrophiesProps {
  darkMode: boolean;
}

const Trophies: React.FC<TrophiesProps> = ({ darkMode }) => {
  const [activeTab, setActiveTab] = useState('trophies');

  const tournaments = [
    {
      id: '1',
      name: 'Champions Cup 2024',
      description: 'Elite tournament for legendary players',
      entryFee: '0.1 ETH',
      prizePool: '10 ETH',
      participants: 128,
      maxParticipants: 256,
      startDate: '2024-02-15',
      endDate: '2024-02-28',
      status: 'upcoming',
      image: 'https://images.pexels.com/photos/46798/the-ball-stadion-football-the-pitch-46798.jpeg?auto=compress&cs=tinysrgb&w=500'
    },
    {
      id: '2',
      name: 'Rising Stars League',
      description: 'Tournament for developing talent',
      entryFee: '0.05 ETH',
      prizePool: '3 ETH',
      participants: 64,
      maxParticipants: 128,
      startDate: '2024-02-01',
      endDate: '2024-02-14',
      status: 'active',
      image: 'https://images.pexels.com/photos/46798/the-ball-stadion-football-the-pitch-46798.jpeg?auto=compress&cs=tinysrgb&w=500'
    }
  ];

  const tabs = [
    { id: 'trophies', label: 'Trophy Collection' },
    { id: 'tournaments', label: 'Tournaments' },
    { id: 'leaderboard', label: 'Leaderboard' }
  ];

  const leaderboard = [
    { rank: 1, player: 'CryptoKicker', trophies: 15, winRate: '85%' },
    { rank: 2, player: 'MetaGoalkeeper', trophies: 12, winRate: '78%' },
    { rank: 3, player: 'BlockchainStriker', trophies: 10, winRate: '72%' },
    { rank: 4, player: 'NFTDefender', trophies: 8, winRate: '69%' },
    { rank: 5, player: 'TokenMidfield', trophies: 7, winRate: '65%' }
  ];

  return (
    <div className={`pt-16 min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      {/* Header */}
      <section className={`py-12 ${darkMode ? 'bg-gray-800' : 'bg-white'} border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center space-y-4"
          >
            <div className="flex items-center justify-center space-x-2 mb-4">
              <Trophy className="w-12 h-12 text-yellow-500" />
              <h1 className={`text-4xl md:text-5xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Trophies & Competitions
              </h1>
            </div>
            <p className={`text-xl max-w-3xl mx-auto ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              Compete in tournaments, collect rare trophies, and climb the leaderboards
            </p>
          </motion.div>
        </div>
      </section>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'} mb-8`}
        >
          <div className="flex space-x-8 overflow-x-auto">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-3 px-1 font-medium text-sm whitespace-nowrap border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? 'border-[#55D6BE] text-[#55D6BE]'
                    : darkMode
                      ? 'border-transparent text-gray-400 hover:text-gray-300'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Tab Content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          {activeTab === 'trophies' && (
            <div className="space-y-8">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {mockTrophies.map((trophy, index) => (
                  <motion.div
                    key={trophy.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <NFTCard
                      nft={trophy}
                      type="trophy"
                      darkMode={darkMode}
                    />
                  </motion.div>
                ))}
              </div>
              
              {/* Empty State */}
              {mockTrophies.length === 0 && (
                <div className="text-center py-12">
                  <Trophy className={`w-24 h-24 mx-auto mb-4 ${darkMode ? 'text-gray-600' : 'text-gray-400'}`} />
                  <h3 className={`text-2xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    No Trophies Yet
                  </h3>
                  <p className={`mb-6 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Participate in tournaments to earn exclusive trophy NFTs
                  </p>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setActiveTab('tournaments')}
                    className="bg-gradient-to-r from-[#05256F] to-[#55D6BE] text-white px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
                  >
                    Browse Tournaments
                  </motion.button>
                </div>
              )}
            </div>
          )}

          {activeTab === 'tournaments' && (
            <div className="space-y-6">
              {tournaments.map((tournament, index) => (
                <motion.div
                  key={tournament.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`p-6 rounded-xl ${
                    darkMode ? 'bg-gray-800' : 'bg-white'
                  } border ${darkMode ? 'border-gray-700' : 'border-gray-200'} shadow-lg hover:shadow-xl transition-shadow`}
                >
                  <div className="grid md:grid-cols-3 gap-6">
                    <div className="md:col-span-2 space-y-4">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className={`text-2xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                            {tournament.name}
                          </h3>
                          <p className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                            {tournament.description}
                          </p>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                          tournament.status === 'active'
                            ? 'bg-green-100 text-green-800'
                            : tournament.status === 'upcoming'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-gray-100 text-gray-800'
                        }`}>
                          {tournament.status.charAt(0).toUpperCase() + tournament.status.slice(1)}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="flex items-center space-x-2">
                          <DollarSign className="w-5 h-5 text-[#55D6BE]" />
                          <div>
                            <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Entry Fee</p>
                            <p className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                              {tournament.entryFee}
                            </p>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          <Trophy className="w-5 h-5 text-[#55D6BE]" />
                          <div>
                            <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Prize Pool</p>
                            <p className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                              {tournament.prizePool}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center space-x-2">
                          <Users className="w-5 h-5 text-[#55D6BE]" />
                          <div>
                            <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Participants</p>
                            <p className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                              {tournament.participants}/{tournament.maxParticipants}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center space-x-2">
                          <Calendar className="w-5 h-5 text-[#55D6BE]" />
                          <div>
                            <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Duration</p>
                            <p className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                              14 days
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="flex space-x-3">
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="bg-gradient-to-r from-[#05256F] to-[#55D6BE] text-white px-6 py-2 rounded-lg font-semibold hover:opacity-90 transition-opacity"
                        >
                          <span className="flex items-center space-x-2">
                            <Play className="w-4 h-4" />
                            <span>Join Tournament</span>
                          </span>
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className={`px-6 py-2 rounded-lg border ${
                            darkMode 
                              ? 'border-gray-600 text-gray-300 hover:bg-gray-700' 
                              : 'border-gray-300 text-gray-600 hover:bg-gray-50'
                          } font-semibold transition-colors`}
                        >
                          View Details
                        </motion.button>
                      </div>
                    </div>

                    <div className="relative overflow-hidden rounded-lg">
                      <img
                        src={tournament.image}
                        alt={tournament.name}
                        className="w-full h-48 md:h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {activeTab === 'leaderboard' && (
            <div className={`p-6 rounded-xl ${
              darkMode ? 'bg-gray-800' : 'bg-white'
            } border ${darkMode ? 'border-gray-700' : 'border-gray-200'} shadow-lg`}>
              <h2 className={`text-2xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Top Players
              </h2>
              <div className="space-y-4">
                {leaderboard.map((player, index) => (
                  <motion.div
                    key={player.rank}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`flex items-center justify-between p-4 rounded-lg ${
                      darkMode ? 'bg-gray-700' : 'bg-gray-50'
                    } hover:scale-102 transition-transform`}
                  >
                    <div className="flex items-center space-x-4">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                        player.rank <= 3
                          ? player.rank === 1
                            ? 'bg-yellow-500 text-white'
                            : player.rank === 2
                            ? 'bg-gray-400 text-white'
                            : 'bg-orange-500 text-white'
                          : darkMode
                          ? 'bg-gray-600 text-gray-300'
                          : 'bg-gray-200 text-gray-700'
                      }`}>
                        {player.rank}
                      </div>
                      <div>
                        <h3 className={`font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                          {player.player}
                        </h3>
                        <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                          Win Rate: {player.winRate}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Trophy className="w-5 h-5 text-yellow-500" />
                      <span className={`font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                        {player.trophies}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default Trophies;