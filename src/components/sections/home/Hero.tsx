'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';
import { Car, MapPin, Calendar, Users, Star, ChevronRight, Play } from 'lucide-react';

export default function Hero() {
  const navigate = useSmartNavigation();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  const heroImages = [
    'https://images.unsplash.com/photo-1549924231-f129b911e442?w=1920&h=1080&fit=crop&crop=center',
    'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=1920&h=1080&fit=crop&crop=center',
    'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=1920&h=1080&fit=crop&crop=center',
  ];

  const stats = [
    { icon: Car, value: '500+', label: 'Véhicules disponibles' },
    { icon: Users, value: '10K+', label: 'Clients satisfaits' },
    { icon: MapPin, value: '25+', label: 'Agences en France' },
    { icon: Star, value: '4.9', label: 'Note moyenne' },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex(prev => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [heroImages.length]);

  const handleReservation = () => {
    navigate('/reservation');
  };

  const handleFleetView = () => {
    navigate('/flotte');
  };

  return (
    <section id="hero" className="relative min-h-screen overflow-hidden bg-background">
      {/* Background Image Carousel */}
      <div className="absolute inset-0 z-0">
        {heroImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentImageIndex ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img
              src={image}
              alt={`Luxury car ${index + 1}`}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/50 to-background/20" />
          </div>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 flex min-h-screen items-center">
        <div className="container mx-auto px-4 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Main Content */}
            <div className="space-y-8">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary border border-primary/20">
                <Star className="h-4 w-4 fill-current" />
                <span data-editable="badge">Agence de location premium</span>
              </div>

              {/* Main Heading */}
              <div className="space-y-4">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                  <span data-editable="title-line1" className="block">
                    Louez votre
                  </span>
                  <span
                    data-editable="title-line2"
                    className="block bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"
                  >
                    voiture de rêve
                  </span>
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground max-w-lg leading-relaxed">
                  <span data-editable="subtitle">
                    Découvrez notre flotte premium de véhicules haut de gamme. Réservation simple,
                    service exceptionnel, expérience inoubliable.
                  </span>
                </p>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  onClick={handleReservation}
                  size="lg"
                  className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 group"
                >
                  <Calendar className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                  <span data-editable="cta-primary">Réserver maintenant</span>
                  <ChevronRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>

                <Button
                  onClick={handleFleetView}
                  variant="outline"
                  size="lg"
                  className="border-2 border-border hover:bg-accent hover:text-accent-foreground px-8 py-6 text-lg font-semibold rounded-xl transition-all duration-300 group"
                >
                  <Car className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                  <span data-editable="cta-secondary">Voir la flotte</span>
                </Button>
              </div>

              {/* Video Play Button */}
              <div className="pt-4">
                <button
                  onClick={() => setIsVideoPlaying(!isVideoPlaying)}
                  className="inline-flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors group"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors">
                    <Play className="h-5 w-5 text-primary ml-0.5" />
                  </div>
                  <span className="font-medium" data-editable="video-text">
                    Découvrir AutoLux en vidéo
                  </span>
                </button>
              </div>
            </div>

            {/* Right Column - Stats Cards */}
            <div className="lg:justify-self-end">
              <div className="grid grid-cols-2 gap-4 max-w-md">
                {stats.map((stat, index) => {
                  const IconComponent = stat.icon;
                  return (
                    <Card
                      key={index}
                      className="p-6 bg-card/80 backdrop-blur-sm border-border/50 hover:bg-card/90 transition-all duration-300 hover:scale-105 hover:shadow-lg"
                    >
                      <div className="space-y-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                          <IconComponent className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-foreground">
                            <span data-editable={`stat-value-${index}`}>{stat.value}</span>
                          </div>
                          <div className="text-sm text-muted-foreground">
                            <span data-editable={`stat-label-${index}`}>{stat.label}</span>
                          </div>
                        </div>
                      </div>
                    </Card>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Image Indicators */}
      <div className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 gap-2">
        {heroImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentImageIndex(index)}
            className={`h-2 w-8 rounded-full transition-all duration-300 ${
              index === currentImageIndex ? 'bg-primary' : 'bg-background/50 hover:bg-background/70'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 right-8 z-20 hidden lg:block">
        <div className="flex flex-col items-center gap-2 text-muted-foreground">
          <span className="text-sm font-medium rotate-90 origin-center whitespace-nowrap">
            Scroll
          </span>
          <div className="h-8 w-px bg-gradient-to-b from-muted-foreground to-transparent" />
        </div>
      </div>
    </section>
  );
}
