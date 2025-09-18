import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star, MapPin, Heart } from "lucide-react";
import { useState } from "react";

interface DestinationCardProps {
  id: string;
  name: string;
  location: string;
  image: string;
  rating: number;
  reviews: number;
  price: number;
  originalPrice?: number;
  category: string;
  isPopular?: boolean;
}

const DestinationCard = ({ 
  name, 
  location, 
  image, 
  rating, 
  reviews, 
  price, 
  originalPrice,
  category,
  isPopular = false 
}: DestinationCardProps) => {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <div className="card-destination group relative">
      {/* Image Container */}
      <div className="relative h-64 overflow-hidden rounded-t-xl">
        <img 
          src={image} 
          alt={`${name} - ${location}`}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        
        {/* Overlay Elements */}
        <div className="absolute top-4 left-4 flex gap-2">
          {isPopular && (
            <Badge className="bg-secondary text-secondary-foreground font-semibold">
              🔥 Popular
            </Badge>
          )}
          <Badge variant="secondary" className="bg-white/90 text-gray-800">
            {category}
          </Badge>
        </div>
        
        <Button
          variant="ghost"
          size="sm"
          className={`absolute top-4 right-4 w-8 h-8 rounded-full bg-white/90 hover:bg-white ${
            isFavorite ? 'text-red-500' : 'text-gray-600'
          }`}
          onClick={(e) => {
            e.stopPropagation();
            setIsFavorite(!isFavorite);
          }}
        >
          <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
        </Button>
      </div>

      {/* Content */}
      <div className="p-6 bg-card">
        <div className="flex items-start justify-between mb-2">
          <div>
            <h3 className="font-bold text-xl text-foreground mb-1">{name}</h3>
            <div className="flex items-center text-muted-foreground">
              <MapPin className="w-4 h-4 mr-1" />
              <span className="text-sm">{location}</span>
            </div>
          </div>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-4">
          <div className="flex items-center bg-primary text-primary-foreground px-2 py-1 rounded-lg">
            <Star className="w-3 h-3 mr-1 fill-current" />
            <span className="text-sm font-semibold">{rating}</span>
          </div>
          <span className="text-sm text-muted-foreground">
            ({reviews.toLocaleString()} reviews)
          </span>
        </div>

        {/* Price */}
        <div className="flex items-end justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-primary">
              ${price}
            </span>
            {originalPrice && (
              <span className="text-sm text-muted-foreground line-through">
                ${originalPrice}
              </span>
            )}
            <span className="text-sm text-muted-foreground">/night</span>
          </div>
          
          <Button className="btn-hero text-sm px-4 py-2">
            Book Now
          </Button>
        </div>
      </div>
    </div>
  );
};

export default DestinationCard;