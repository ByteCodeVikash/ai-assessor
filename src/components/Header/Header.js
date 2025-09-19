import React, { useState, useEffect } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';

const Header = ({ currentPage, setCurrentPage }) => {
  const { isDark, toggleTheme } = useTheme();
  const { currentLanguage, toggleLanguage, t, languages } = useLanguage();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  const navItems = [
    { 
      id: 'home', 
      label: t('home'),
      icon: 'fas fa-home'
    },
    { 
      id: 'about', 
      label: t('about'),
      icon: 'fas fa-info-circle',
      dropdown: [
        { id: 'team', label: 'Our Team' },
        { id: 'mission', label: 'Mission & Vision' },
        { id: 'careers', label: 'Careers' }
      ]
    },
    { 
      id: 'services', 
      label: t('services'),
      icon: 'fas fa-cogs',
      dropdown: [
        { id: 'crop-valuation', label: 'Crop Valuation' },
        { id: 'real-estate', label: 'Real Estate' },
        { id: 'financial-tools', label: 'Financial Tools' },
        { id: 'api-access', label: 'API Access' }
      ]
    },
    { 
      id: 'pricing', 
      label: t('pricing'),
      icon: 'fas fa-dollar-sign'
    },
    { 
      id: 'community', 
      label: t('community'),
      icon: 'fas fa-users',
      badge: 'New'
    },
    { 
      id: 'contact', 
      label: t('contact'),
      icon: 'fas fa-envelope'
    }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    const handleClickOutside = (event) => {
      if (!event.target.closest('.nav-item-dropdown')) {
        setActiveDropdown(null);
      }
    };

    window.addEventListener('scroll', handleScroll);
    document.addEventListener('click', handleClickOutside);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('click', handleClickOutside);
    };
  }, []);

  const handlePageChange = (pageId) => {
    setCurrentPage(pageId);
    setIsMenuOpen(false);
    setActiveDropdown(null);
    window.scrollTo(0, 0);
  };

  const toggleDropdown = (itemId) => {
    setActiveDropdown(activeDropdown === itemId ? null : itemId);
  };

  return (
    <>
      {/* Top Info Bar */}
      <div className="top-info-bar">
        <div className="container">
          <div className="info-content">
            <div className="contact-info">
              <span><i className="fas fa-phone"></i> +1 (800) 123-4567</span>
              <span><i className="fas fa-envelope"></i> info@aiassessor.ca</span>
            </div>
            <div className="top-actions">
              <button className="btn-link">
                <i className="fas fa-user"></i> Sign In
              </button>
              <button className="btn-small">
                <i className="fas fa-rocket"></i> Get Started
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
        <div className="container">
          <div className="navbar">
            {/* Logo Section */}
            <div 
              className="logo-section" 
              onClick={() => handlePageChange('home')}
            >
              <div className="logo-icon">
                <i className="fas fa-robot"></i>
              </div>
              <div className="logo-text">
                <span className="logo-main">AI Assessor</span>
                <span className="logo-tagline">Valuation Platform</span>
              </div>
            </div>
            
            {/* Desktop Navigation */}
            <nav className="desktop-nav">
              <ul className="nav-links">
                {navItems.map((item) => (
                  <li 
                    key={item.id} 
                    className={`nav-item ${item.dropdown ? 'nav-item-dropdown' : ''}`}
                  >
                    <button
                      className={`nav-button ${currentPage === item.id ? 'active' : ''}`}
                      onClick={() => item.dropdown ? toggleDropdown(item.id) : handlePageChange(item.id)}
                    >
                      <i className={item.icon}></i>
                      <span>{item.label}</span>
                      {item.badge && <span className="nav-badge">{item.badge}</span>}
                      {item.dropdown && <i className="fas fa-chevron-down dropdown-arrow"></i>}
                    </button>
                    
                    {/* Dropdown Menu */}
                    {item.dropdown && (
                      <div className={`dropdown-menu ${activeDropdown === item.id ? 'active' : ''}`}>
                        {item.dropdown.map((dropItem) => (
                          <button
                            key={dropItem.id}
                            className="dropdown-item"
                            onClick={() => handlePageChange(dropItem.id)}
                          >
                            {dropItem.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
            
            {/* Header Actions */}
            <div className="header-actions">
              {/* Search Button */}
              <button 
                className="action-btn search-btn"
                onClick={() => setIsSearchOpen(!isSearchOpen)}
              >
                <i className="fas fa-search"></i>
              </button>

              {/* Notifications */}
              <button className="action-btn notification-btn">
                <i className="fas fa-bell"></i>
                <span className="notification-dot"></span>
              </button>

              {/* Theme Toggle */}
              <button 
                className="action-btn theme-toggle" 
                onClick={toggleTheme}
                title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
              >
                <i className={`fas ${isDark ? 'fa-sun' : 'fa-moon'}`}></i>
              </button>

              {/* Language Selector */}
              <div className="language-selector">
                <button className="language-btn" onClick={toggleLanguage}>
                  <i className="fas fa-globe"></i>
                  <span>{currentLanguage.toUpperCase()}</span>
                  <span className="language-name">{languages[currentLanguage]}</span>
                </button>
              </div>

              {/* CTA Button */}
              <button className="cta-button">
                <i className="fas fa-chart-line"></i>
                <span>{t('getValuation')}</span>
              </button>

              {/* Mobile Menu Toggle */}
              <button 
                className={`mobile-menu-toggle ${isMenuOpen ? 'active' : ''}`}
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                <span></span>
                <span></span>
                <span></span>
              </button>
            </div>
          </div>
        </div>

        {/* Search Overlay */}
        {isSearchOpen && (
          <div className="search-overlay">
            <div className="container">
              <div className="search-container">
                <input 
                  type="text" 
                  placeholder="Search properties, crops, or ask AI..." 
                  className="search-input"
                  autoFocus
                />
                <button className="search-submit">
                  <i className="fas fa-search"></i>
                </button>
                <button 
                  className="search-close"
                  onClick={() => setIsSearchOpen(false)}
                >
                  <i className="fas fa-times"></i>
                </button>
              </div>
              <div className="search-suggestions">
                <div className="suggestion-group">
                  <h4>Popular Searches</h4>
                  <button className="suggestion-item">Property valuation Calgary</button>
                  <button className="suggestion-item">Wheat prices Alberta</button>
                  <button className="suggestion-item">Commercial real estate</button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Mobile Menu */}
        <div className={`mobile-menu ${isMenuOpen ? 'active' : ''}`}>
          <div className="mobile-menu-content">
            <div className="mobile-menu-header">
              <div className="mobile-logo">
                <i className="fas fa-robot"></i>
                <span>AI Assessor</span>
              </div>
              <button 
                className="mobile-close"
                onClick={() => setIsMenuOpen(false)}
              >
                <i className="fas fa-times"></i>
              </button>
            </div>
            
            <nav className="mobile-nav">
              {navItems.map((item) => (
                <div key={item.id} className="mobile-nav-item">
                  <button
                    className={`mobile-nav-button ${currentPage === item.id ? 'active' : ''}`}
                    onClick={() => handlePageChange(item.id)}
                  >
                    <i className={item.icon}></i>
                    <span>{item.label}</span>
                    {item.badge && <span className="nav-badge">{item.badge}</span>}
                  </button>
                  
                  {item.dropdown && (
                    <div className="mobile-submenu">
                      {item.dropdown.map((dropItem) => (
                        <button
                          key={dropItem.id}
                          className="mobile-submenu-item"
                          onClick={() => handlePageChange(dropItem.id)}
                        >
                          {dropItem.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>

            <div className="mobile-menu-footer">
              <button className="mobile-cta">
                <i className="fas fa-chart-line"></i>
                {t('getValuation')}
              </button>
              <div className="mobile-contact">
                <p><i className="fas fa-phone"></i> +1 (800) 123-4567</p>
                <p><i className="fas fa-envelope"></i> info@aiassessor.ca</p>
              </div>
              <div className="mobile-language-toggle">
                <button onClick={toggleLanguage} className="mobile-lang-btn">
                  <i className="fas fa-globe"></i>
                  <span>{languages[currentLanguage]}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;