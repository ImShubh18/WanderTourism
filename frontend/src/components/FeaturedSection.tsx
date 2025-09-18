import DestinationCard from "./DestinationCard";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const FeaturedSection = () => {
  // Mock data for featured destinations
  const featuredDestinations = [
    {
      id: "1",
      name: "Luxury Beach Resort",
      location: "Maldives, Indian Ocean",
      image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400&h=300&fit=crop",
      rating: 4.9,
      reviews: 2847,
      price: 450,
      originalPrice: 600,
      category: "Resort",
      isPopular: true,
    },
    {
      id: "2", 
      name: "Mountain Hiking Adventure",
      location: "Swiss Alps, Switzerland",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop",
      rating: 4.8,
      reviews: 1923,
      price: 180,
      category: "Adventure",
      isPopular: false,
    },
    {
      id: "3",
      name: "Historic City Tour",
      location: "Rome, Italy", 
      image: "https://images.unsplash.com/photo-1552832230-c0197040cd73?w=400&h=300&fit=crop",
      rating: 4.7,
      reviews: 3456,
      price: 120,
      originalPrice: 150,
      category: "Cultural",
      isPopular: true,
    },
    {
      id: "4",
      name: "Safari Experience",
      location: "Serengeti, Tanzania",
      image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=400&h=300&fit=crop",
      rating: 4.9,
      reviews: 1247,
      price: 320,
      category: "Wildlife",
      isPopular: false,
    },
    {
      id: "5",
      name: "Northern Lights Cabin",
      location: "Lapland, Finland",
      image: "https://images.unsplash.com/photo-1544550285-f813152fb2fd?w=400&h=300&fit=crop",
      rating: 4.8,
      reviews: 892,
      price: 275,
      category: "Unique Stay",
      isPopular: true,
    },
    {
      id: "6",
      name: "Island Hopping Tour", 
      location: "Santorini, Greece",
      image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=400&h=300&fit=crop",
      rating: 4.6,
      reviews: 2134,
      price: 95,
      category: "Tour",
      isPopular: false,
    },
  ];

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Featured 
            <span className="text-gradient"> Destinations</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover our handpicked selection of breathtaking destinations and unforgettable experiences
          </p>
        </div>

        {/* Destinations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {featuredDestinations.map((destination, index) => (
            <div 
              key={destination.id}
              className="animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <DestinationCard {...destination} />
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center animate-scale-in">
          <Button className="btn-hero px-8 py-4 text-lg font-semibold rounded-xl">
            Explore All Destinations
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedSection;