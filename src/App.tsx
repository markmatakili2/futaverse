import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Web3Provider } from './contexts/Web3Context';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Marketplace from './pages/Marketplace';
import Dashboard from './pages/Dashboard';
import Trophies from './pages/Trophies';
import Profile from './pages/Profile';
import Admin from './pages/Admin';

function App() {
  const [darkMode, setDarkMode] = useState(false);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  return (
    <Web3Provider>
      <Router>
        <div className={`min-h-screen ${darkMode ? 'dark' : ''}`}>
          <Header darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
          <main>
            <Routes>
              <Route path="/" element={<Home darkMode={darkMode} />} />
              <Route path="/marketplace" element={<Marketplace darkMode={darkMode} />} />
              <Route path="/dashboard" element={<Dashboard darkMode={darkMode} />} />
              <Route path="/trophies" element={<Trophies darkMode={darkMode} />} />
              <Route path="/profile" element={<Profile darkMode={darkMode} />} />
              <Route path="/admin" element={<Admin darkMode={darkMode} />} />
            </Routes>
          </main>
          <Footer darkMode={darkMode} />
        </div>
      </Router>
    </Web3Provider>
  );
}

export default App;