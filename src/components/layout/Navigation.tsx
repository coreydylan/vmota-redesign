'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Search, User, Heart, ChevronDown } from 'lucide-react';
import { NAVIGATION } from '@/lib/constants';
import Button from '../ui/Button';

const Navigation: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const dropdownContent = {
    Exhibitions: [
      { label: 'Current Exhibitions', href: '/exhibitions/current' },
      { label: 'Upcoming Exhibitions', href: '/exhibitions/upcoming' },
      { label: 'Past Exhibitions', href: '/exhibitions/past' },
      { label: 'Virtual Gallery', href: '/exhibitions/virtual' },
    ],
    Learn: [
      { label: 'Classes & Workshops', href: '/learn/classes' },
      { label: 'School Programs', href: '/learn/schools' },
      { label: 'Adult Programs', href: '/learn/adults' },
      { label: 'Resources', href: '/learn/resources' },
    ],
    'Get Involved': [
      { label: 'Membership', href: '/membership' },
      { label: 'Donate', href: '/donate' },
      { label: 'Volunteer', href: '/volunteer' },
      { label: 'Corporate Partners', href: '/partners' },
    ],
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md' : 'bg-white/95 backdrop-blur-sm'
      }`}
    >
      <div className="container-vmota">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/">
            <a className="flex items-center space-x-3">
              <div className="relative w-12 h-12">
                <div className="w-12 h-12 bg-vmota-blue rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-xl font-serif">V</span>
                </div>
              </div>
              <div className="hidden md:block">
                <span className="text-xl font-serif font-semibold text-vmota-gray-900">VMOTA</span>
                <span className="block text-xs text-vmota-gray-600">Visions Museum of Textile Art</span>
              </div>
            </a>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {NAVIGATION.main.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setActiveDropdown(item.label)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link href={item.href}>
                  <a className="flex items-center px-4 py-2 text-vmota-gray-700 hover:text-vmota-blue transition-colors font-medium">
                    {item.label}
                    {dropdownContent[item.label as keyof typeof dropdownContent] && (
                      <ChevronDown className="ml-1 h-4 w-4" />
                    )}
                  </a>
                </Link>

                {/* Dropdown Menu */}
                <AnimatePresence>
                  {activeDropdown === item.label && dropdownContent[item.label as keyof typeof dropdownContent] && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full left-0 mt-1 w-64 bg-white rounded-lg shadow-lg py-2"
                    >
                      {dropdownContent[item.label as keyof typeof dropdownContent].map((subItem) => (
                        <Link key={subItem.href} href={subItem.href}>
                          <a className="block px-4 py-2 text-vmota-gray-700 hover:bg-vmota-gray-50 hover:text-vmota-blue transition-colors">
                            {subItem.label}
                          </a>
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          {/* Utility Navigation */}
          <div className="hidden lg:flex items-center space-x-4">
            <button
              className="p-2 text-vmota-gray-600 hover:text-vmota-blue transition-colors"
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </button>
            <Link href="/members">
              <a className="p-2 text-vmota-gray-600 hover:text-vmota-blue transition-colors">
                <User className="w-5 h-5" />
              </a>
            </Link>
            <Button href="/donate" variant="donate" size="sm">
              <Heart className="w-4 h-4 mr-2" />
              Donate
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 text-vmota-gray-700"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-vmota-gray-200"
          >
            <div className="container-vmota py-4">
              {NAVIGATION.main.map((item) => (
                <Link key={item.label} href={item.href}>
                  <a
                    className="block py-3 text-vmota-gray-700 hover:text-vmota-blue transition-colors font-medium"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.label}
                  </a>
                </Link>
              ))}
              <div className="mt-4 pt-4 border-t border-vmota-gray-200">
                <Button href="/donate" variant="donate" fullWidth>
                  Support VMOTA
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navigation;