
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Search, Phone, Mail, Facebook, Instagram, Twitter, Linkedin, Youtube } from 'lucide-react';
import { NAVIGATION, ADMISSION_YEAR } from '../constants';
import { usePopup } from '../context/PopupContext';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const location = useLocation();
  const { openPopup } = usePopup();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setActiveDropdown(null);
  }, [location]);

  return (
    <>
      {/* Top Utility Bar */}
      <div className={`hidden lg:flex bg-primary h-9 w-full fixed top-0 left-0 z-[60] text-white/90 items-center justify-between px-8 text-xs font-medium tracking-wide transition-transform duration-300 ${scrolled ? '-translate-y-full' : 'translate-y-0'}`}>
        <div className="flex items-center space-x-6">
          <a href="tel:+919071887788" className="flex items-center space-x-2 hover:text-secondary transition-colors"><Phone size={12} className="text-secondary" /> <span>9071887788</span></a>
          <a href="mailto:Info@kpscbse.edu.in" className="flex items-center space-x-2 hover:text-secondary transition-colors"><Mail size={12} className="text-secondary" /> <span>Info@kpscbse.edu.in</span></a>
        </div>
        <div className="flex items-center space-x-4">
          <a href="https://www.facebook.com/share/1Hj2pKYsVa/" target="_blank" rel="noopener noreferrer" aria-label="Visit our Facebook page"><Facebook size={14} className="hover:text-secondary cursor-pointer" /></a>
          <a href="https://www.instagram.com/kpscbse?igsh=ZnB5cm4ya2p6bXBt" target="_blank" rel="noopener noreferrer" aria-label="Visit our Instagram page"><Instagram size={14} className="hover:text-secondary cursor-pointer" /></a>
          <a href="https://youtube.com/@kps_cbse?si=-KFwPAut3yTHvs1a" target="_blank" rel="noopener noreferrer" aria-label="Visit our YouTube channel"><Youtube size={14} className="hover:text-secondary cursor-pointer" /></a>
          <a href="https://www.linkedin.com/company/karnataka-public-school-kps/" target="_blank" rel="noopener noreferrer" aria-label="Visit our LinkedIn page"><Linkedin size={14} className="hover:text-secondary cursor-pointer" /></a>
        </div>
      </div>

      <header className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'glass-header py-2 shadow-md border-b border-gray-100 top-0' : 'bg-gradient-to-b from-black/50 to-transparent py-3 lg:top-9'
        }`}>
        <div className="container mx-auto px-4 flex items-center justify-between">
          <Link to="/" className="flex items-center group" aria-label="Karnataka Public School Home">
            <div className={`w-48 h-14 md:w-56 md:h-16 flex items-center justify-start transition-all duration-200 group-hover:scale-[1.02] mr-4 ${scrolled ? '' : 'bg-white/95 px-2.5 py-1 rounded-lg shadow-sm'}`}>
              <img src="/images/kps-logo.png" alt="KPS Logo" width="224" height="64" fetchPriority="high" className="w-full h-full object-contain object-left" />
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden xl:flex items-center space-x-1">
            {NAVIGATION.map((item) => (
              <div
                key={item.path}
                className="relative group px-2"
                onMouseEnter={() => setActiveDropdown(item.label)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <div className="flex items-center space-x-1">
                  <Link
                    to={item.path}
                    className={`py-2 text-xs font-semibold uppercase tracking-wider transition-colors nav-item-border ${scrolled ? 'text-gray-900 hover:text-primary' : 'text-white hover:text-secondary'
                      }`}
                  >
                    {item.label}
                  </Link>
                  {item.children && (
                    <ChevronDown size={13} className={scrolled ? 'text-gray-500' : 'text-white/70'} />
                  )}
                </div>

                {item.children && activeDropdown === item.label && (
                  <div className="absolute top-full left-0 w-56 bg-white shadow-lg rounded-lg border border-gray-100 border-t-2 border-t-secondary py-1.5 mt-0 transition-all">
                    {item.children.map((child) => (
                      <Link
                        key={child.path}
                        to={child.path}
                        aria-label={`${item.label} - ${child.label}`}
                        className="block px-5 py-2.5 text-xs font-medium text-gray-800 hover:bg-gray-50 hover:text-primary transition-colors border-b border-gray-50 last:border-0"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <a
              href="https://admissions.kcgiedu.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-4 bg-secondary text-white px-5 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider hover:bg-primary transition-colors shadow-sm inline-block text-center"
            >
              Apply Now
            </a>
          </nav>

          {/* Mobile Toggle */}
          <button type="button"
            className="xl:hidden p-2 z-[80] relative"
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? (
              <X className="text-primary" size={32} />
            ) : (
              <Menu className={scrolled ? 'text-primary' : 'text-white'} size={32} />
            )}
          </button>
        </div>

      </header>

      {/* Mobile Nav Overlay */}
      <div className={`xl:hidden fixed inset-0 bg-white z-[70] transition-transform duration-500 transform ${isOpen ? 'translate-x-0' : 'translate-x-full'} overflow-y-auto`}>
        <div className="flex flex-col min-h-screen pt-24 px-8 pb-10">
          {NAVIGATION.map((item) => (
            <div key={item.path} className="mb-6 border-b border-gray-100 pb-4 last:border-0">
              <Link
                to={item.path}
                className="font-black text-primary text-xl uppercase tracking-widest mb-2 block"
                onClick={() => !item.children && setIsOpen(false)}
              >
                {item.label}
              </Link>
              {item.children && (
                <div className="pl-4 mt-2 space-y-3 border-l-2 border-secondary/20">
                  {item.children.map((child) => (
                    <Link
                      key={child.path}
                      to={child.path}
                      className="block text-gray-600 font-bold hover:text-secondary text-xs uppercase tracking-wider"
                      onClick={() => setIsOpen(false)}
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <a
            href="https://admissions.kcgiedu.org/"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsOpen(false)}
            className="mt-6 w-full bg-secondary text-white text-center py-4 rounded-xl font-black text-sm uppercase tracking-[0.2em] shadow-xl hover:bg-primary transition-colors inline-block"
          >
            Admissions Open {ADMISSION_YEAR}
          </a>
        </div>
      </div>
    </>
  );
};

export default Header;
