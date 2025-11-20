'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';
import { Car, Users, Fuel, Settings, Star, ArrowRight, Filter } from 'lucide-react';

interface Vehicle {
  id: string;
  name: string;
  category: string;
  image: string;
  price: number;
  features: {
    passengers: number;
    transmission: 'Automatique' | 'Manuelle';
    fuel: 'Essence' | 'Diesel' | 'Électrique' | 'Hybride';
    rating: number;
  };
  popular?: boolean;
}

const vehicles: Vehicle[] = [
  {
    id: '1',
    name: 'Peugeot 208',
    category: 'Économique',
    image: 'https://images.unsplash.com/photo-1549399736-8e4d1b1b8d6e?w=600&h=400&fit=crop',
    price: 35,
    features: {
      passengers: 5,
      transmission: 'Manuelle',
      fuel: 'Essence',
      rating: 4.5,
    },
  },
  {
    id: '2',
    name: 'Volkswagen Golf',
    category: 'Compacte',
    image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=600&h=400&fit=crop',
    price: 45,
    features: {
      passengers: 5,
      transmission: 'Automatique',
      fuel: 'Essence',
      rating: 4.7,
    },
    popular: true,
  },
  {
    id: '3',
    name: 'BMW Série 3',
    category: 'Premium',
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=600&h=400&fit=crop',
    price: 85,
    features: {
      passengers: 5,
      transmission: 'Automatique',
      fuel: 'Diesel',
      rating: 4.8,
    },
  },
  {
    id: '4',
    name: 'Tesla Model 3',
    category: 'Électrique',
    image: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=600&h=400&fit=crop',
    price: 95,
    features: {
      passengers: 5,
      transmission: 'Automatique',
      fuel: 'Électrique',
      rating: 4.9,
    },
    popular: true,
  },
  {
    id: '5',
    name: 'Mercedes Classe E',
    category: 'Luxe',
    image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=600&h=400&fit=crop',
    price: 120,
    features: {
      passengers: 5,
      transmission: 'Automatique',
      fuel: 'Hybride',
      rating: 4.9,
    },
  },
  {
    id: '6',
    name: 'Ford Transit',
    category: 'Utilitaire',
    image: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=600&h=400&fit=crop',
    price: 65,
    features: {
      passengers: 9,
      transmission: 'Manuelle',
      fuel: 'Diesel',
      rating: 4.3,
    },
  },
];

const categories = [
  'Tous',
  'Économique',
  'Compacte',
  'Premium',
  'Électrique',
  'Luxe',
  'Utilitaire',
];

export default function Flotte() {
  const navigate = useSmartNavigation();
  const [selectedCategory, setSelectedCategory] = useState('Tous');
  const [filteredVehicles, setFilteredVehicles] = useState(vehicles);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const section = document.getElementById('flotte');
    if (section) {
      observer.observe(section);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (selectedCategory === 'Tous') {
      setFilteredVehicles(vehicles);
    } else {
      setFilteredVehicles(vehicles.filter(vehicle => vehicle.category === selectedCategory));
    }
  }, [selectedCategory]);

  const getFuelIcon = (fuel: string) => {
    switch (fuel) {
      case 'Électrique':
        return '⚡';
      case 'Hybride':
        return '🔋';
      default:
        return '⛽';
    }
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < Math.floor(rating)
            ? 'text-yellow-400 fill-yellow-400'
            : i < rating
              ? 'text-yellow-400 fill-yellow-400/50'
              : 'text-muted-foreground'
        }`}
      />
    ));
  };

  return (
    <section id="flotte" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Car className="w-4 h-4" />
            <span data-editable="badge">Notre Flotte</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            <span data-editable="title">Découvrez nos véhicules</span>
          </h2>

          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            <span data-editable="subtitle">
              Une sélection premium de véhicules pour tous vos besoins. De l'économique au luxe,
              trouvez la voiture parfaite pour votre voyage.
            </span>
          </p>
        </div>

        {/* Category Filter */}
        <div
          className={`flex flex-wrap justify-center gap-3 mb-12 transition-all duration-1000 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="flex items-center gap-2 text-muted-foreground mb-2 w-full justify-center">
            <Filter className="w-4 h-4" />
            <span className="text-sm font-medium">Filtrer par catégorie</span>
          </div>

          {categories.map(category => (
            <Button
              key={category}
              variant={selectedCategory === category ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedCategory(category)}
              className={`transition-all duration-300 ${
                selectedCategory === category
                  ? 'bg-primary text-primary-foreground shadow-lg scale-105'
                  : 'bg-card text-card-foreground hover:bg-accent hover:text-accent-foreground border-border'
              }`}
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Vehicle Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredVehicles.map((vehicle, index) => (
            <Card
              key={vehicle.id}
              className={`group overflow-hidden border-border bg-card hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${300 + index * 100}ms` }}
            >
              <div className="relative overflow-hidden">
                <img
                  src={vehicle.image}
                  alt={vehicle.name}
                  className="w-full h-48 object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {vehicle.popular && (
                  <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground">
                    <Star className="w-3 h-3 mr-1 fill-current" />
                    Populaire
                  </Badge>
                )}

                <div className="absolute top-4 right-4 bg-background/90 backdrop-blur-sm text-foreground px-3 py-1 rounded-full text-sm font-semibold">
                  {vehicle.category}
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-card-foreground mb-2">
                      <span data-editable={`vehicle-${vehicle.id}-name`}>{vehicle.name}</span>
                    </h3>

                    <div className="flex items-center gap-1 mb-3">
                      {renderStars(vehicle.features.rating)}
                      <span className="text-sm text-muted-foreground ml-2">
                        {vehicle.features.rating}
                      </span>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="text-2xl font-bold text-primary">{vehicle.price}€</div>
                    <div className="text-sm text-muted-foreground">par jour</div>
                  </div>
                </div>

                {/* Features */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Users className="w-4 h-4" />
                    <span className="text-sm">{vehicle.features.passengers} places</span>
                  </div>

                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Settings className="w-4 h-4" />
                    <span className="text-sm">{vehicle.features.transmission}</span>
                  </div>

                  <div className="flex items-center gap-2 text-muted-foreground col-span-2">
                    <span className="text-base">{getFuelIcon(vehicle.features.fuel)}</span>
                    <span className="text-sm">{vehicle.features.fuel}</span>
                  </div>
                </div>

                {/* CTA Button */}
                <Button
                  onClick={() => navigate('/contact')}
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90 group/btn transition-all duration-300"
                  size="lg"
                >
                  <span>Réserver maintenant</span>
                  <ArrowRight className="w-4 h-4 ml-2 transition-transform duration-300 group-hover/btn:translate-x-1" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div
          className={`text-center mt-16 transition-all duration-1000 delay-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="bg-card border border-border rounded-2xl p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-card-foreground mb-4">
              <span data-editable="cta-title">Besoin d'aide pour choisir ?</span>
            </h3>

            <p className="text-muted-foreground mb-6">
              <span data-editable="cta-description">
                Notre équipe d'experts est là pour vous conseiller et vous aider à trouver le
                véhicule parfait selon vos besoins et votre budget.
              </span>
            </p>

            <Button
              onClick={() => navigate('/contact')}
              size="lg"
              className="bg-accent text-accent-foreground hover:bg-accent/90"
            >
              Contactez nos experts
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
