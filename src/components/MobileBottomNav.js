'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Home, FlaskConical, BookOpen, Code, TestTubes } from 'lucide-react';

const navItems = [
  { href: '/', icon: Home, label: 'Accueil', color: 'var(--lab)' },
  { href: '/simulations', icon: FlaskConical, label: 'Simulations', color: 'var(--pc)' },
  { href: '/courses', icon: BookOpen, label: 'Cours', color: 'var(--svt)' },
  { href: '/labo', icon: TestTubes, label: 'Labo', color: 'var(--lab)' },
  { href: '/programming', icon: Code, label: 'Code', color: 'var(--prog)' },
];

export default function MobileBottomNav() {
  const pathname = usePathname();
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  // Hide on scroll down, show on scroll up
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  // Don't show on simulation detail pages (fullscreen 3D)
  if ((pathname.includes('/simulations/') && pathname !== '/simulations') || /^\/college\/6e\/[^/]+/.test(pathname)) {
    return null;
  }

  return (
    <motion.nav
      initial={{ y: 100 }}
      animate={{ y: isVisible ? 0 : 100 }}
      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
      className="mobile-bottom-nav"
      aria-label="Navigation mobile"
    >
      {/* Background */}
      <div className="absolute inset-0 rounded-3xl" style={{
        background: 'color-mix(in srgb, var(--surface) 95%, transparent)',
        backdropFilter: 'blur(24px)',
        WebkitBackdropFilter: 'blur(24px)',
      }} />

      {/* Top border glow */}
      <div className="absolute top-0 left-4 right-4 h-px" style={{
        background: 'linear-gradient(90deg, transparent, var(--line), transparent)'
      }} />

      <div className="relative flex items-center justify-around w-full max-w-md mx-auto">
        {navItems.map((item) => {
          const isActive = pathname === item.href ||
            (item.href !== '/' && pathname.startsWith(item.href));
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className="relative flex flex-col items-center justify-center py-2 px-2 min-w-[56px] rounded-2xl transition-all duration-300 overflow-hidden"
              style={{
                background: isActive ? 'var(--lab-soft)' : 'transparent',
              }}
            >
              <motion.div
                animate={{
                  y: isActive ? -2 : 0,
                  scale: isActive ? 1.1 : 1,
                }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              >
                <Icon
                  size={22}
                  strokeWidth={isActive ? 2.5 : 1.5}
                  style={{
                    color: isActive ? item.color : 'var(--muted)',
                  }}
                />
              </motion.div>

              <motion.span
                className="text-[10px] font-bold mt-0.5"
                animate={{
                  opacity: isActive ? 1 : 0.6,
                }}
                style={{
                  color: isActive ? item.color : 'var(--muted)',
                }}
              >
                {item.label}
              </motion.span>

              {/* Active dot indicator */}
              {isActive && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute -bottom-0.5 w-5 h-1 rounded-full"
                  style={{ background: item.color }}
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
              )}
            </Link>
          );
        })}
      </div>
    </motion.nav>
  );
}
