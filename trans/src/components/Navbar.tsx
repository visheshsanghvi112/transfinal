import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Sun, Moon, ChevronDown, ChevronRight } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '../lib/utils';

interface NavbarProps {
  toggleTheme: () => void;
  theme: 'dark' | 'light';
}

export const Navbar = ({ toggleTheme, theme }: NavbarProps) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedSection, setExpandedSection] = useState<string | null>(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  const toggleSection = (section: string) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { 
      name: 'What We Do?', 
      path: '#',
      subItems: [
        { name: 'Merger And Acquisition', path: '/what-we-do/merger-acquisition' },
        { name: 'Growth Advisory', path: '/what-we-do/growth-advisory' },
        { name: 'Global Capability Center (GCC)', path: '/what-we-do/gcc' },
        { name: 'Fundraising & IPO Advisory', path: '/what-we-do/fundraising' },
      ]
    },
    { 
      name: 'Technology & Ecosystem', 
      path: '#',
      subItems: [
        { name: 'Technology', path: '/technology-ecosystem/technology' },
        { name: 'Ecosystem', path: '/technology-ecosystem/ecosystem' },
        { name: 'Staff Augmentation', path: '/technology-ecosystem/staff-augmentation' },
      ]
    },
    { 
      name: 'About Us', 
      path: '#',
      subItems: [
        { name: 'Who We Are', path: '/about-us' },
        { name: 'What We Do Overview', path: '/about-us/what-we-do' },
        { name: 'Our Team', path: '/about-us/team' },
      ]
    },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact Us', path: '/contact' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-700 px-4 md:px-6 py-6 md:py-8",
      isScrolled ? "py-3 md:py-4 bg-app-bg/80 backdrop-blur-xl border-b border-app-border" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center group cursor-pointer shrink-0 py-1">
          <img 
            src="/logo.png" 
            alt="Trans-Venture Logo" 
            className="h-9 md:h-11 object-contain w-auto transition-transform duration-500 group-hover:scale-[1.02]" 
          />
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <div key={link.name} className="relative group">
              {link.subItems ? (
                <div className="flex items-center gap-1 cursor-default text-[10px] font-bold uppercase tracking-[0.25em] text-app-text-secondary hover:text-app-text-primary transition-all duration-300">
                  {link.name}
                  <ChevronDown size={12} className="group-hover:rotate-180 transition-transform duration-500" />
                  
                  {/* Dropdown */}
                  <div className="absolute top-full left-0 pt-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                    <div className="bg-app-bg border border-app-border rounded-xl shadow-2xl p-4 min-w-[240px] backdrop-blur-xl">
                      {link.subItems.map((sub) => (
                        <Link
                          key={sub.name}
                          to={sub.path}
                          className="block px-4 py-3 text-[9px] font-bold uppercase tracking-[0.2em] text-app-text-secondary hover:text-app-text-primary hover:bg-app-text-primary/5 rounded-lg transition-all"
                        >
                          {sub.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <Link 
                  to={link.path} 
                  className="text-[10px] font-bold uppercase tracking-[0.25em] text-app-text-secondary hover:text-app-text-primary transition-all duration-300 relative"
                >
                  {link.name}
                  <span className={cn(
                    "absolute -bottom-1 left-0 w-0 h-px bg-app-text-primary transition-all duration-300 group-hover:w-full",
                    location.pathname === link.path && "w-full"
                  )} />
                </Link>
              )}
            </div>
          ))}
          <div className="w-px h-4 bg-app-border mx-2" />
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={toggleTheme}
            className="p-1.5 rounded-full hover:bg-app-text-primary/5 transition-colors text-app-text-secondary hover:text-app-text-primary"
          >
            {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
          </motion.button>
        </div>

        <button 
          className="md:hidden text-app-text-primary p-2 -mr-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 bg-app-bg z-50 md:hidden flex flex-col p-6 pt-24 overflow-y-auto"
          >
            <div className="flex justify-between items-center mb-12">
               <img 
                 src="/logo.png" 
                 alt="Transventure Logo" 
                 className="h-8 object-contain w-auto" 
               />
               <button 
                 className="text-app-text-primary p-2"
                 onClick={() => setMobileMenuOpen(false)}
               >
                 <X size={24} />
               </button>
            </div>
            <div className="flex flex-col gap-6">
              {navLinks.map((link) => (
                <div key={link.name}>
                  {link.subItems ? (
                    <div className="space-y-4">
                      <button 
                        onClick={() => toggleSection(link.name)}
                        className="w-full flex items-center justify-between text-2xl font-display italic text-app-text-primary border-b border-app-border pb-2"
                      >
                        {link.name}
                        {expandedSection === link.name ? <X size={20} /> : <ChevronRight size={20} />}
                      </button>
                      <AnimatePresence>
                        {expandedSection === link.name && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="flex flex-col gap-4 pl-4 overflow-hidden"
                          >
                            {link.subItems.map((sub) => (
                              <Link 
                                key={sub.name}
                                to={sub.path}
                                className="text-sm font-bold uppercase tracking-[0.2em] text-app-text-secondary py-2 flex items-center gap-2"
                              >
                                <span className="w-1.5 h-1.5 bg-app-accent rounded-full" />
                                {sub.name}
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <Link 
                      to={link.path} 
                      className="text-2xl font-display italic text-app-text-primary border-b border-app-border pb-2 block"
                    >
                      {link.name}
                    </Link>
                  )}
                </div>
              ))}
            </div>
            
            <div className="mt-auto pt-12">
              <button 
                onClick={toggleTheme}
                className="flex items-center gap-3 text-sm font-bold uppercase tracking-[0.2em] text-app-text-secondary"
              >
                {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
                {theme === 'dark' ? 'Light' : 'Dark'} Mode
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
