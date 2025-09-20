import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Leaf, Home, Plus, Search, Database, BarChart3 } from 'lucide-react';

const Navbar = () => {
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Home', icon: Home },
    { path: '/dashboard', label: 'Dashboard', icon: BarChart3 },
    { path: '/register', label: 'Register', icon: Plus },
    { path: '/track', label: 'Track', icon: Search },
    { path: '/blockchain', label: 'Blockchain', icon: Database },
  ];

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          <Leaf size={28} />
          AgriChain
        </Link>
        
        <div className="navbar-nav">
          {navItems.map(({ path, label, icon: Icon }) => (
            <Link
              key={path}
              to={path}
              className={`nav-link ${location.pathname === path ? 'active' : ''}`}
            >
              <Icon size={18} />
              {label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;