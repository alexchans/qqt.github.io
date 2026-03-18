import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';
import logoImg from '../assets/images/logo.jpg';

const NavBar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setMobileMenuOpen(false);
    setDropdownOpen(false);
  }, [location.pathname]);

  const navClass = `fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
    isScrolled ? 'glass-nav shadow-md py-3' : 'bg-transparent py-5'
  }`;

  return (
    <nav className="nav-container">
      <div className={navClass}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          
          {/* Logo */}
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div className="logo-icon" style={{
              background: 'linear-gradient(135deg, var(--color-accent-primary), var(--color-accent-secondary))',
              padding: '2px', // Thin glowing border effect
              borderRadius: '12px',
              boxShadow: '0 0 15px rgba(0,123,255,0.4)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '40px',
              height: '40px',
              overflow: 'hidden'
            }}>
              <img src={logoImg} alt="祈青棠" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '10px' }} />
            </div>
            <span style={{ fontSize: '1.5rem', fontWeight: '800', letterSpacing: '2px' }} className="gradient-text">
              祈青棠
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="desktop-menu" style={{ display: 'flex', gap: '30px', alignItems: 'center' }}>
            <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>主页</Link>
            <Link to="/about" className={`nav-link ${location.pathname === '/about' ? 'active' : ''}`}>关于我们</Link>
            <Link to="/pricing" className={`nav-link ${location.pathname === '/pricing' ? 'active' : ''}`}>价格表</Link>
            
            {/* Dropdown for Companions */}
            <div 
              className="dropdown-container" 
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
              style={{ position: 'relative' }}
            >
              <div className={`nav-link flex-center ${location.pathname.startsWith('/companions') ? 'active' : ''}`} style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}>
                陪陪 <ChevronDown size={16} style={{ transform: dropdownOpen ? 'rotate(180deg)' : 'rotate(0)', transition: 'transform 0.3s ease' }}/>
              </div>
              
              {/* Dropdown wrapper using padding as an invisible, wider bridge */}
              <div style={{
                position: 'absolute',
                top: '100%',
                left: '50%',
                transform: 'translateX(-50%)',
                paddingTop: '20px', /* This 20px padding creates a seamless wide invisible hover bridge */
                opacity: dropdownOpen ? 1 : 0,
                visibility: dropdownOpen ? 'visible' : 'hidden',
                transition: 'all 0.3s ease',
                pointerEvents: dropdownOpen ? 'auto' : 'none',
                zIndex: 100
              }}>
                <div className={`dropdown-menu glass-panel ${dropdownOpen ? 'show' : ''}`} style={{
                  minWidth: '160px',
                  padding: '8px 0',
                  display: 'flex',
                  flexDirection: 'column',
                  transformOrigin: 'top center'
                }}>
                  <Link to="/companions/top" className={`dropdown-item ${location.pathname === '/companions/top' ? 'active' : ''}`}>顶尖陪</Link>
                  <Link to="/companions/technical" className={`dropdown-item ${location.pathname === '/companions/technical' ? 'active' : ''}`}>技术陪</Link>
                  <Link to="/companions/entertainment" className={`dropdown-item ${location.pathname === '/companions/entertainment' ? 'active' : ''}`}>娱乐陪</Link>
                </div>
              </div>
            </div>
            
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="mobile-toggle" 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{ display: 'none', background: 'transparent', border: 'none', color: '#fff', cursor: 'pointer' }}
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>
      
      {/* Spacer for fixed nav */}
      <div style={{ height: 'var(--nav-height)' }}></div>
    </nav>
  );
};

export default NavBar;
