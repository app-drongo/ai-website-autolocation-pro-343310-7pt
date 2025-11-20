'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';
import { Menu, X, Car } from 'lucide-react';

export default function Navigation() {
  const navigate = useSmartNavigation();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    if (typeof window !== 'undefined') {
      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
    }
  }, []);

  const navigationItems = [
    { label: 'Accueil', href: '#hero' },
    { label: 'Notre Flotte', href: '#flotte' },
    { label: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (href: string) => {
    navigate(href);
    setIsOpen(false);
  };

  return (
    <section
      id="navigation"
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
    >
      <nav
        className={`
        transition-all duration-300 border-b
        ${
          isScrolled
            ? 'bg-background/95 backdrop-blur-md border-border shadow-sm'
            : 'bg-transparent border-transparent'
        }
      `}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <div className="flex items-center justify-center w-10 h-10 bg-primary rounded-lg">
                <Car className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-foreground">
                <span data-editable="brand-name">AutoLux</span>
              </span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-1">
              {navigationItems.map((item, index) => (
                <Button
                  key={index}
                  variant="ghost"
                  onClick={() => handleNavClick(item.href)}
                  className="text-foreground hover:bg-accent hover:text-accent-foreground px-4 py-2 rounded-lg transition-all duration-200 font-medium"
                >
                  <span data-editable={`nav-item-${index}`}>{item.label}</span>
                </Button>
              ))}
            </div>

            {/* CTA Button - Desktop */}
            <div className="hidden md:flex">
              <Button
                onClick={() => handleNavClick('#contact')}
                className="bg-primary text-primary-foreground hover:bg-primary/90 px-6 py-2 rounded-lg font-medium transition-all duration-200 shadow-sm"
              >
                <span data-editable="cta-button">Réserver</span>
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsOpen(!isOpen)}
                className="text-foreground hover:bg-accent hover:text-accent-foreground p-2"
                aria-label="Toggle menu"
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        <div
          className={`
          md:hidden transition-all duration-300 ease-in-out overflow-hidden
          ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}
        `}
        >
          <div className="bg-background/95 backdrop-blur-md border-t border-border">
            <div className="px-4 py-4 space-y-2">
              {navigationItems.map((item, index) => (
                <Button
                  key={index}
                  variant="ghost"
                  onClick={() => handleNavClick(item.href)}
                  className="w-full justify-start text-foreground hover:bg-accent hover:text-accent-foreground px-4 py-3 rounded-lg transition-all duration-200 font-medium"
                >
                  <span data-editable={`mobile-nav-item-${index}`}>{item.label}</span>
                </Button>
              ))}
              <div className="pt-2 border-t border-border">
                <Button
                  onClick={() => handleNavClick('#contact')}
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-3 rounded-lg font-medium transition-all duration-200"
                >
                  <span data-editable="mobile-cta-button">Réserver</span>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </section>
  );
}
