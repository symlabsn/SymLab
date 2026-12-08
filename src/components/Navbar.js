'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { Menu, X, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const navLinks = [
    { name: 'Accueil', href: '/', icon: '🏠' },
    { name: 'Cours', href: '/courses', icon: '📚' },
    { name: 'Labo', href: '/labo', icon: '🧪' },
    { name: 'Simulations', href: '/simulations', icon: '🔬' },
    { name: 'Programmation', href: '/programming', icon: '💻' },
  ];

  const menuVariants = {
    closed: {
      opacity: 0,
      height: 0,
      transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] }
    },
    open: {
      opacity: 1,
      height: 'auto',
      transition: { duration: 0.4, ease: [0.4, 0, 0.2, 1] }
    }
  };

  const linkVariants = {
    closed: { opacity: 0, x: -10 },
    open: (i) => ({
      opacity: 1,
      x: 0,
      transition: { delay: i * 0.05 + 0.1 }
    })
  };

  // Labos 3D en plein écran : ils ont leur propre en-tête avec retour.
  if (/^\/college\/6e\/[^/]+/.test(pathname || '')) return null;

  return (
    <nav className={`
            fixed top-0 left-0 right-0 z-50 
            transition-all duration-500
            ${scrolled
        ? 'shadow-sm'
        : ''
      }
        `}
      style={{
        background: scrolled ? 'color-mix(in srgb, var(--surface) 92%, transparent)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid var(--line)' : '1px solid transparent',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-18">

          {/* Logo Responsive avec icône de paillasse */}
          <Link
            href="/"
            onClick={() => {
              if (typeof window !== 'undefined') {
                window.dispatchEvent(new CustomEvent('symlab-go-home'));
              }
            }}
            className="flex items-center gap-2.5 group z-50 select-none py-1 transition-transform duration-200 active:scale-95"
            aria-label="SymLab Accueil"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[var(--lab)] flex items-center justify-center shrink-0 shadow-sm transition-transform duration-300 group-hover:scale-105">
              <svg viewBox="0 0 32 32" className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true">
                <path d="M9.7 21.4h12.6l2.1 3.2a2.2 2.2 0 0 1-1.8 3.4H9.4a2.2 2.2 0 0 1-1.8-3.4z" fill="var(--sun)" />
                <path d="M12.6 5h6.8M13.6 5v8.2L7.5 24.3a2.2 2.2 0 0 0 1.9 3.7h13.2a2.2 2.2 0 0 0 1.9-3.7L18.4 13.2V5" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="14.2" cy="17.6" r="1.3" fill="#FFFFFF" />
                <circle cx="17.7" cy="15.2" r="0.9" fill="#FFFFFF" />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="text-xl sm:text-2xl font-black tracking-tight leading-none" style={{ fontFamily: 'var(--display)' }}>
                <span style={{ color: 'var(--ink)' }}>SYM</span>
                <span style={{ color: 'var(--lab)' }}>LAB</span>
              </span>
              <span className="text-[10px] font-bold uppercase tracking-wider leading-none mt-0.5" style={{ color: 'var(--muted)' }}>
                Sénégal
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href ||
                (link.href !== '/' && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className="relative px-4 py-2.5 text-sm font-bold rounded-xl transition-all duration-300 group"
                  style={{
                    color: isActive ? 'var(--lab)' : 'var(--muted)',
                    background: isActive ? 'var(--lab-soft)' : 'transparent',
                  }}
                >
                  <span className="flex items-center gap-2">
                    <span className="text-base">{link.icon}</span>
                    {link.name}
                  </span>
                </Link>
              );
            })}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden z-50 p-2 rounded-xl transition-colors"
            style={{
              color: 'var(--ink)',
              background: mobileMenuOpen ? 'var(--surface-2)' : 'transparent'
            }}
            aria-label="Menu"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            variants={menuVariants}
            initial="closed"
            animate="open"
            exit="closed"
            className="lg:hidden overflow-hidden border-t"
            style={{ background: 'var(--surface)', borderColor: 'var(--line)' }}
          >
            <div className="px-4 py-4 space-y-1">
              {navLinks.map((link, i) => {
                const isActive = pathname === link.href ||
                  (link.href !== '/' && pathname.startsWith(link.href));
                return (
                  <motion.div
                    key={link.name}
                    custom={i}
                    variants={linkVariants}
                  >
                    <Link
                      href={link.href}
                      className="flex items-center justify-between py-3 px-4 rounded-xl transition-all font-bold text-sm"
                      style={{
                        color: isActive ? 'var(--lab)' : 'var(--ink)',
                        background: isActive ? 'var(--lab-soft)' : 'transparent',
                      }}
                    >
                      <span className="flex items-center gap-3">
                        <span className="text-lg">{link.icon}</span>
                        {link.name}
                      </span>
                      <ChevronRight size={16} style={{ color: 'var(--muted)' }} />
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
