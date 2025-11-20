'use client';

import React from 'react';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { Car, Mail, Phone, MapPin, Facebook, Twitter, Instagram } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

interface FooterData {
  company: Array<{ label: string; route: string }>;
  legal: Array<{ label: string; route: string }>;
  social: Array<{ platform: string; url: string; icon: React.ComponentType<any> }>;
}

export default function Footer() {
  const navigate = useSmartNavigation();

  const footerData: FooterData = {
    company: [
      { label: 'À propos', route: '/about' },
      { label: 'Notre Flotte', route: '/fleet' },
      { label: 'Services', route: '/services' },
    ],
    legal: [
      { label: 'Conditions générales', route: '/terms' },
      { label: 'Politique de confidentialité', route: '/privacy' },
      { label: 'Mentions légales', route: '/legal' },
    ],
    social: [
      { platform: 'Facebook', url: 'https://facebook.com', icon: Facebook },
      { platform: 'Twitter', url: 'https://twitter.com', icon: Twitter },
      { platform: 'Instagram', url: 'https://instagram.com', icon: Instagram },
    ],
  };

  const currentYear = new Date().getFullYear();

  return (
    <section id="footer" className="bg-card text-card-foreground border-t border-border">
      <div className="container mx-auto px-4 py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-primary text-primary-foreground p-2 rounded-lg">
                <Car className="h-6 w-6" />
              </div>
              <span className="text-2xl font-bold text-foreground" data-editable="brandName">
                AutoLux
              </span>
            </div>
            <p
              className="text-muted-foreground mb-6 leading-relaxed"
              data-editable="brandDescription"
            >
              Votre partenaire de confiance pour la location de véhicules premium. Découvrez notre
              flotte exceptionnelle et vivez une expérience de conduite inoubliable.
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Phone className="h-4 w-4 text-primary" />
                <span data-editable="phone">+33 1 23 45 67 89</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Mail className="h-4 w-4 text-primary" />
                <span data-editable="email">contact@autolux.fr</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 text-primary" />
                <span data-editable="address">123 Avenue des Champs, Paris</span>
              </div>
            </div>
          </div>

          {/* Company Links */}
          <div className="lg:col-span-1">
            <h3 className="font-semibold text-foreground mb-6" data-editable="companyTitle">
              Entreprise
            </h3>
            <ul className="space-y-4">
              {footerData.company.map((item, index) => (
                <li key={index}>
                  <button
                    onClick={() => navigate(item.route)}
                    className="text-muted-foreground hover:text-primary transition-colors duration-200 text-sm"
                    data-editable={`companyLink${index}`}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div className="lg:col-span-1">
            <h3 className="font-semibold text-foreground mb-6" data-editable="legalTitle">
              Légal
            </h3>
            <ul className="space-y-4">
              {footerData.legal.map((item, index) => (
                <li key={index}>
                  <button
                    onClick={() => navigate(item.route)}
                    className="text-muted-foreground hover:text-primary transition-colors duration-200 text-sm"
                    data-editable={`legalLink${index}`}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter & Social */}
          <div className="lg:col-span-1">
            <h3 className="font-semibold text-foreground mb-6" data-editable="newsletterTitle">
              Restez connecté
            </h3>
            <p className="text-muted-foreground text-sm mb-4" data-editable="newsletterDescription">
              Recevez nos dernières offres et actualités directement dans votre boîte mail.
            </p>

            {/* Newsletter Signup */}
            <div className="flex gap-2 mb-6">
              <input
                type="email"
                placeholder="Votre email"
                className="flex-1 px-3 py-2 text-sm bg-background border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
              />
              <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">
                <span data-editable="subscribeButton">S'abonner</span>
              </Button>
            </div>

            {/* Social Links */}
            <div className="space-y-3">
              <h4 className="font-medium text-foreground text-sm" data-editable="socialTitle">
                Suivez-nous
              </h4>
              <div className="flex gap-3">
                {footerData.social.map((social, index) => {
                  const IconComponent = social.icon;
                  return (
                    <a
                      key={index}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-muted hover:bg-primary text-muted-foreground hover:text-primary-foreground p-2 rounded-md transition-all duration-200 hover:scale-105"
                      aria-label={`Suivez-nous sur ${social.platform}`}
                    >
                      <IconComponent className="h-4 w-4" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <Separator className="my-8" />

        {/* Bottom Section */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="text-sm text-muted-foreground">
            <span data-editable="copyright">© {currentYear} AutoLux. Tous droits réservés.</span>
          </div>

          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <button
              onClick={() => navigate('/cookies')}
              className="hover:text-primary transition-colors duration-200"
              data-editable="cookiesLink"
            >
              Gestion des cookies
            </button>
            <button
              onClick={() => navigate('/sitemap')}
              className="hover:text-primary transition-colors duration-200"
              data-editable="sitemapLink"
            >
              Plan du site
            </button>
          </div>
        </div>
      </div>

      {/* Decorative Element */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
    </section>
  );
}
