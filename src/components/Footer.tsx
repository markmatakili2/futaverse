import React from 'react';
import { Link } from 'react-router-dom';
import { Twitter, Disc as Discord, Github, Mail } from 'lucide-react';

interface FooterProps {
  darkMode: boolean;
}

const Footer: React.FC<FooterProps> = ({ darkMode }) => {
  return (
    <footer className={`${
      darkMode ? 'bg-gray-900 text-gray-300' : 'bg-gray-50 text-gray-600'
    } pt-12 pb-6`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-[#05256F] to-[#55D6BE] rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">F</span>
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-[#05256F] to-[#55D6BE] bg-clip-text text-transparent">
                Futaverse
              </span>
            </div>
            <p className="text-sm">
              Own, Play, and Trade Football in the Metaverse. The ultimate destination for NFT football collectibles.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-[#55D6BE] transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-[#55D6BE] transition-colors">
                <Discord className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-[#55D6BE] transition-colors">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-[#55D6BE] transition-colors">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Marketplace */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Marketplace</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/marketplace" className="hover:text-[#55D6BE] transition-colors">Browse NFTs</Link></li>
              <li><Link to="/marketplace" className="hover:text-[#55D6BE] transition-colors">Players</Link></li>
              <li><Link to="/marketplace" className="hover:text-[#55D6BE] transition-colors">Clubs</Link></li>
              <li><Link to="/trophies" className="hover:text-[#55D6BE] transition-colors">Trophies</Link></li>
            </ul>
          </div>

          {/* Community */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Community</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-[#55D6BE] transition-colors">Discord</a></li>
              <li><a href="#" className="hover:text-[#55D6BE] transition-colors">Twitter</a></li>
              <li><a href="#" className="hover:text-[#55D6BE] transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-[#55D6BE] transition-colors">Help Center</a></li>
            </ul>
          </div>

          {/* Resources */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Resources</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-[#55D6BE] transition-colors">Whitepaper</a></li>
              <li><a href="#" className="hover:text-[#55D6BE] transition-colors">Tokenomics</a></li>
              <li><a href="#" className="hover:text-[#55D6BE] transition-colors">API Docs</a></li>
              <li><a href="#" className="hover:text-[#55D6BE] transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>

        <div className={`mt-8 pt-8 border-t ${
          darkMode ? 'border-gray-800' : 'border-gray-200'
        } flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0`}>
          <p className="text-sm">© 2024 Futaverse. All rights reserved.</p>
          <div className="flex space-x-6 text-sm">
            <a href="#" className="hover:text-[#55D6BE] transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-[#55D6BE] transition-colors">Terms of Use</a>
            <a href="#" className="hover:text-[#55D6BE] transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;