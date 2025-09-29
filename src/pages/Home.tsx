import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Play, Wallet, Trophy, Users, TrendingUp, Shield } from 'lucide-react';
import NFTCard from '../components/NFTCard';
import { mockPlayers, mockClubs, mockTrophies } from '../data/mockData';

interface HomeProps {
  darkMode: boolean;
}

const Home: React.FC<HomeProps> = ({ darkMode }) => {
  const featuredNFTs = [
    ...mockPlayers.slice(0, 2),
    ...mockClubs.slice(0, 1),
    ...mockTrophies.slice(0, 1)
  ];

  const steps = [
    {
      icon: <Wallet className="w-8 h-8" />,
      title: "Connect Wallet",
      description: "Link your MetaMask or WalletConnect to start trading"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Collect Players",
      description: "Browse and purchase unique NFT football players"
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Train & Develop",
      description: "Improve your players' skills and increase their value"
    },
    {
      icon: <Trophy className="w-8 h-8" />,
      title: "Compete & Win",
      description: "Enter tournaments and earn exclusive trophy NFTs"
    }
  ];

  const features = [
    {
      icon: <Shield className="w-12 h-12" />,
      title: "Secure Ownership",
      description: "True ownership of digital assets on the blockchain with full provenance tracking"
    },
    {
      icon: <TrendingUp className="w-12 h-12" />,
      title: "Dynamic Stats",
      description: "Player attributes change based on real-world performance and training activities"
    },
    {
      icon: <Trophy className="w-12 h-12" />,
      title: "Exclusive Tournaments",
      description: "Compete in special events to win rare trophies and climb the leaderboards"
    }
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className={`relative min-h-screen flex items-center ${
        darkMode 
          ? 'bg-gradient-to-br from-gray-900 via-[#05256F] to-gray-900' 
          : 'bg-gradient-to-br from-[#05256F] via-blue-600 to-[#55D6BE]'
      }`}>
        <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/114296/pexels-photo-114296.jpeg?auto=compress&cs=tinysrgb&w=1200')] bg-cover bg-center opacity-10" />
        
        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="text-white space-y-6"
            >
              <h1 className="text-5xl md:text-7xl font-bold leading-tight">
                Own, Play, and Trade
                <span className="bg-gradient-to-r from-[#55D6BE] to-yellow-400 bg-clip-text text-transparent block">
                  Football in the Metaverse
                </span>
              </h1>
              
              <p className="text-xl md:text-2xl text-blue-100 max-w-2xl">
                The ultimate destination for NFT football collectibles. Build your dream team, compete in tournaments, and own a piece of football history.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/marketplace">
                  <motion.button
                    whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(85, 214, 190, 0.4)" }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full sm:w-auto bg-gradient-to-r from-[#55D6BE] to-green-400 text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-xl hover:shadow-2xl transition-all duration-300"
                  >
                    <span className="flex items-center justify-center space-x-2">
                      <span>Explore Marketplace</span>
                      <Play className="w-5 h-5" />
                    </span>
                  </motion.button>
                </Link>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full sm:w-auto border-2 border-white text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white hover:text-[#05256F] transition-all duration-300"
                >
                  <span className="flex items-center justify-center space-x-2">
                    <Wallet className="w-5 h-5" />
                    <span>Connect Wallet</span>
                  </span>
                </motion.button>
              </div>

              <div className="flex items-center space-x-8 pt-4">
                <div>
                  <div className="text-3xl font-bold">50K+</div>
                  <div className="text-blue-200">NFTs Traded</div>
                </div>
                <div>
                  <div className="text-3xl font-bold">15K+</div>
                  <div className="text-blue-200">Active Users</div>
                </div>
                <div>
                  <div className="text-3xl font-bold">2.5M+</div>
                  <div className="text-blue-200">Volume (ETH)</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="grid grid-cols-2 gap-4">
                {featuredNFTs.map((nft, index) => (
                  <motion.div
                    key={nft.id}
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className={`${index === 1 ? 'transform translate-y-8' : ''}`}
                  >
                    <NFTCard
                      nft={nft}
                      type={
                        'position' in nft ? 'player' :
                        'league' in nft ? 'club' : 'trophy'
                      }
                      darkMode={darkMode}
                    />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white rounded-full mt-2"></div>
          </div>
        </motion.div>
      </section>

      {/* Coming Soon Banner */}
      <section className="bg-gradient-to-r from-yellow-400 to-orange-500 py-4">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <p className="text-white font-semibold text-lg">
              🎮 Game Client Coming Soon! Full metaverse experience launching Q2 2024
            </p>
          </motion.div>
        </div>
      </section>

      {/* How It Works */}
      <section className={`py-20 ${darkMode ? 'bg-gray-900' : 'bg-white'}`}>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className={`text-4xl md:text-5xl font-bold mb-6 ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}>
              How It Works
            </h2>
            <p className={`text-xl max-w-3xl mx-auto ${
              darkMode ? 'text-gray-300' : 'text-gray-600'
            }`}>
              Start your journey in the Futaverse with these simple steps
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className={`text-center space-y-4 p-6 rounded-xl transition-all duration-300 ${
                  darkMode 
                    ? 'bg-gray-800 hover:bg-gray-750' 
                    : 'bg-gray-50 hover:bg-white hover:shadow-lg'
                }`}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-[#05256F] to-[#55D6BE] rounded-full text-white">
                  {step.icon}
                </div>
                <h3 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {step.title}
                </h3>
                <p className={darkMode ? 'text-gray-300' : 'text-gray-600'}>
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Collections */}
      <section className={`py-20 ${darkMode ? 'bg-gray-800' : 'bg-gray-50'}`}>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className={`text-4xl md:text-5xl font-bold mb-6 ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}>
              Featured Collections
            </h2>
            <p className={`text-xl max-w-3xl mx-auto ${
              darkMode ? 'text-gray-300' : 'text-gray-600'
            }`}>
              Discover the most sought-after NFTs in the Futaverse
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredNFTs.map((nft, index) => (
              <motion.div
                key={nft.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <NFTCard
                  nft={nft}
                  type={
                    'position' in nft ? 'player' :
                    'league' in nft ? 'club' : 'trophy'
                  }
                  darkMode={darkMode}
                />
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/marketplace">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-[#05256F] to-[#55D6BE] text-white px-8 py-4 rounded-xl font-semibold text-lg hover:opacity-90 transition-opacity"
              >
                View All Collections
              </motion.button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className={`py-20 ${darkMode ? 'bg-gray-900' : 'bg-white'}`}>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className={`text-4xl md:text-5xl font-bold mb-6 ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}>
              Why Choose Futaverse?
            </h2>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className={`text-center space-y-4 p-8 rounded-xl transition-all duration-300 ${
                  darkMode 
                    ? 'bg-gray-800 hover:bg-gray-750' 
                    : 'bg-gray-50 hover:bg-white hover:shadow-lg'
                }`}
              >
                <div className="inline-flex items-center justify-center text-[#55D6BE]">
                  {feature.icon}
                </div>
                <h3 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {feature.title}
                </h3>
                <p className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-[#05256F] to-[#55D6BE] py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center text-white space-y-8"
          >
            <h2 className="text-4xl md:text-5xl font-bold">
              Ready to Enter the Futaverse?
            </h2>
            <p className="text-xl max-w-3xl mx-auto">
              Join thousands of players building their ultimate football teams in the metaverse
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/marketplace">
                <motion.button
                  whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(255,255,255,0.2)" }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full sm:w-auto bg-white text-[#05256F] px-8 py-4 rounded-xl font-semibold text-lg shadow-xl hover:shadow-2xl transition-all duration-300"
                >
                  Start Trading Now
                </motion.button>
              </Link>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full sm:w-auto border-2 border-white text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white hover:text-[#05256F] transition-all duration-300"
              >
                Learn More
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;