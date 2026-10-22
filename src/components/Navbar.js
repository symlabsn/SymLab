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

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group z-50">
            <div className="relative">
              <span className="relative text-xl sm:text-2xl font-black tracking-tight transition-transform duration-300 group-hover:scale-105" style={{ fontFamily: 'var(--display)' }}>
                <span style={{ color: 'var(--ink)' }}>SYM</span>
                <span style={{ color: 'var(--lab)' }}>LAB</span>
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
