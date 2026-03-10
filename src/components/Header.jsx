import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Database, Search, FileText, Users, MonitorSmartphone } from 'lucide-react';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { 
      name: 'Services', 
      path: '#',
      dropdown: true 
    },
    { name: 'Contact', path: '/contact' },
  ];

  const services = [
    { name: 'Database Solution', path: '/services/database-solution', icon: Database },
    { name: 'Research Solution', path: '/services/research-solution', icon: Search },
    { name: 'CV Formatting', path: '/services/cv-formatting', icon: FileText },
    { name: 'Recruitment', path: '/services/recruitment', icon: Users },
    { name: 'Digital Marketing', path: '/services/digital-marketing', icon: MonitorSmartphone },
  ];

  return (
    <header 
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        height: 'var(--header-height)',
        transition: 'all var(--transition-normal)',
        background: isScrolled ? 'var(--glass-bg)' : 'transparent',
        backdropFilter: isScrolled ? 'blur(12px)' : 'none',
        borderBottom: isScrolled ? '1px solid var(--glass-border)' : '1px solid transparent'
      }}
    >
      <div className="container" style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        
        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div style={{ width: '40px', height: '40px', borderRadius: '8px', background: 'var(--accent-gradient)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold', fontSize: '1.25rem' }}>
            FR
          </div>
          <span style={{ fontSize: '1.25rem', fontWeight: '700', fontFamily: 'var(--font-heading)' }}>
            Fortune <span className="text-gradient">Research</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav style={{ display: 'none' }} className="desktop-nav">
          <ul style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
            {navLinks.map((link) => (
              <li key={link.name} style={{ position: 'relative' }} 
                  onMouseEnter={() => link.dropdown && setServicesDropdownOpen(true)}
                  onMouseLeave={() => link.dropdown && setServicesDropdownOpen(false)}
              >
                {link.dropdown ? (
                  <button style={{ color: 'var(--text-primary)', fontWeight: '500', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    {link.name}
                    <motion.span animate={{ rotate: servicesDropdownOpen ? 180 : 0 }}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
                    </motion.span>
                  </button>
                ) : (
                  <Link 
                    to={link.path} 
                    style={{ 
                      color: location.pathname === link.path ? 'var(--accent-primary)' : 'var(--text-primary)',
                      fontWeight: '500',
                      position: 'relative'
                    }}
                  >
                    {link.name}
                    {location.pathname === link.path && (
                      <motion.div 
                        layoutId="nav-indicator"
                        style={{ position: 'absolute', bottom: '-4px', left: 0, right: 0, height: '2px', background: 'var(--accent-gradient)', borderRadius: '2px' }}
                      />
                    )}
                  </Link>
                )}

                {/* Dropdown Menu */}
                {link.dropdown && (
                  <AnimatePresence>
                    {servicesDropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 15, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        style={{
                          position: 'absolute',
                          top: '100%',
                          left: '50%',
                          transform: 'translateX(-50%)',
                          paddingTop: '1rem',
                          width: '240px'
                        }}
                      >
                        <div className="glass" style={{ borderRadius: '12px', overflow: 'hidden', padding: '0.5rem' }}>
                          {services.map((service) => (
                            <Link 
                              key={service.name} 
                              to={service.path}
                              style={{ 
                                display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem 1rem', 
                                borderRadius: '8px', color: 'var(--text-primary)', transition: 'background var(--transition-fast)' 
                              }}
                              onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
                              onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                            >
                              <service.icon size={16} style={{ color: 'var(--accent-primary)' }} />
                              <span style={{ fontSize: '0.9rem', fontWeight: '500' }}>{service.name}</span>
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </li>
            ))}
          </ul>
        </nav>

        {/* Desktop CTA */}
        <div style={{ display: 'none' }} className="desktop-cta">
          <Link to="/contact" className="btn btn-primary">
            Get in Touch
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          style={{ display: 'block', color: 'var(--text-primary)' }} 
          className="mobile-menu-btn"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: '100vh' }}
            exit={{ opacity: 0, height: 0 }}
            className="glass"
            style={{ position: 'absolute', top: '100%', left: 0, right: 0, background: 'var(--bg-primary)', borderTop: '1px solid var(--glass-border)', overflow: 'hidden' }}
          >
            <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {navLinks.map((link) => (
                <div key={link.name}>
                  {link.dropdown ? (
                    <div>
                      <div style={{ fontSize: '1.25rem', fontWeight: '600', color: 'var(--text-muted)', marginBottom: '1rem' }}>{link.name}</div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', paddingLeft: '1rem' }}>
                        {services.map((service) => (
                          <Link key={service.name} to={service.path} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--text-primary)' }}>
                            <service.icon size={18} style={{ color: 'var(--accent-primary)' }} />
                            <span>{service.name}</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <Link to={link.path} style={{ fontSize: '1.25rem', fontWeight: '600', color: location.pathname === link.path ? 'var(--accent-primary)' : 'var(--text-primary)' }}>
                      {link.name}
                    </Link>
                  )}
                </div>
              ))}
              <div style={{ marginTop: '2rem' }}>
                <Link to="/contact" className="btn btn-primary" style={{ width: '100%' }}>
                  Get in Touch
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style dangerouslySetInnerHTML={{__html: `
        @media (min-width: 1024px) {
          .desktop-nav, .desktop-cta { display: block !important; }
          .mobile-menu-btn { display: none !important; }
        }
      `}} />
    </header>
  );
};

export default Header;
