import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Menu, X, Wallet, User, Sun, Moon } from 'lucide-react';
import { useWeb3 } from '../contexts/Web3Context';

interface HeaderProps {
  darkMode: boolean;
  toggleDarkMode: () => void;
}

const Header: React.FC<HeaderProps> = ({ darkMode, toggleDarkMode }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { account, isConnected, connectWallet, disconnectWallet, balance } = useWeb3();

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      darkMode ? 'bg-gray-900/95' : 'bg-white/95'
    } backdrop-blur-md border-b ${
      darkMode ? 'border-gray-800' : 'border-gray-200'
    }`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <motion.div
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.5 }}
              className="w-8 h-8 bg-gradient-to-r from-[#05256F] to-[#55D6BE] rounded-full flex items-center justify-center"
            >
              <span className="text-white font-bold text-sm">F</span>
            </motion.div>
            <span className={`text-xl font-bold bg-gradient-to-r from-[#05256F] to-[#55D6BE] bg-clip-text text-transparent`}>
              Futaverse
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link 
              to="/" 
              className={`hover:text-[#55D6BE] transition-colors ${
                darkMode ? 'text-gray-300' : 'text-gray-600'
              }`}
            >
              Home
            </Link>
            <Link 
              to="/marketplace" 
              className={`hover:text-[#55D6BE] transition-colors ${
                darkMode ? 'text-gray-300' : 'text-gray-600'
              }`}
            >
              Marketplace
            </Link>
            <Link 
              to="/dashboard" 
              className={`hover:text-[#55D6BE] transition-colors ${
                darkMode ? 'text-gray-300' : 'text-gray-600'
              }`}
            >
              Dashboard
            </Link>
            <Link 
              to="/trophies" 
              className={`hover:text-[#55D6BE] transition-colors ${
                darkMode ? 'text-gray-300' : 'text-gray-600'
              }`}
            >
              Trophies
            </Link>
            <Link 
              to="/profile" 
              className={`hover:text-[#55D6BE] transition-colors ${
                darkMode ? 'text-gray-300' : 'text-gray-600'
              }`}
            >
              Profile
            </Link>
          </nav>

          {/* Actions */}
          <div className="flex items-center space-x-4">
            {/* Dark Mode Toggle */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={toggleDarkMode}
              className={`p-2 rounded-full transition-colors ${
                darkMode ? 'hover:bg-gray-800' : 'hover:bg-gray-100'
              }`}
            >
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </motion.button>

            {/* Wallet Connection */}
            {!isConnected ? (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={connectWallet}
                className="flex items-center space-x-2 bg-gradient-to-r from-[#05256F] to-[#55D6BE] text-white px-4 py-2 rounded-lg hover:opacity-90 transition-opacity"
              >
                <Wallet className="w-4 h-4" />
                <span className="hidden sm:block">Connect Wallet</span>
              </motion.button>
            ) : (
              <div className="flex items-center space-x-2">
                <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  {balance.toFixed(2)} ETH
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={disconnectWallet}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${
                    darkMode ? 'bg-gray-800 hover:bg-gray-700' : 'bg-gray-100 hover:bg-gray-200'
                  }`}
                >
                  <User className="w-4 h-4" />
                  <span className="hidden sm:block text-sm">{formatAddress(account)}</span>
                </motion.button>
              </div>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden py-4 space-y-4"
          >
            <Link to="/" className="block hover:text-[#55D6BE] transition-colors">Home</Link>
            <Link to="/marketplace" className="block hover:text-[#55D6BE] transition-colors">Marketplace</Link>
            <Link to="/dashboard" className="block hover:text-[#55D6BE] transition-colors">Dashboard</Link>
            <Link to="/trophies" className="block hover:text-[#55D6BE] transition-colors">Trophies</Link>
            <Link to="/profile" className="block hover:text-[#55D6BE] transition-colors">Profile</Link>
          </motion.div>
        )}
      </div>
    </header>
  );
};

export default Header;