import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, MapPin, Calendar, Users } from "lucide-react";
import heroImage from "@/assets/hero-travel.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img 
          src={heroImage} 
          alt="Beautiful tropical paradise destination" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-black/20 to-black/40" />
      </div>
      
      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
        <div className="animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Discover Your Next
            <span className="block text-gradient bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
              Adventure
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-2xl mx-auto">
            Explore breathtaking destinations, book unique experiences, and create memories that last a lifetime
          </p>
        </div>

        {/* Search Bar */}
        <div className="animate-slide-up glass backdrop-blur-lg bg-white/10 border border-white/20 rounded-2xl p-6 max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="flex items-center space-x-3 bg-white/20 rounded-xl p-4">
              <MapPin className="w-5 h-5 text-white/80" />
              <Input 
                placeholder="Where to?" 
                className="bg-transparent border-0 text-white placeholder:text-white/70 focus:ring-0"
              />
            </div>
            
            <div className="flex items-center space-x-3 bg-white/20 rounded-xl p-4">
              <Calendar className="w-5 h-5 text-white/80" />
              <Input 
                placeholder="Check-in" 
                type="date"
                className="bg-transparent border-0 text-white placeholder:text-white/70 focus:ring-0"
              />
            </div>
            
            <div className="flex items-center space-x-3 bg-white/20 rounded-xl p-4">
              <Calendar className="w-5 h-5 text-white/80" />
              <Input 
                placeholder="Check-out" 
                type="date"
                className="bg-transparent border-0 text-white placeholder:text-white/70 focus:ring-0"
              />
            </div>
            
            <div className="flex items-center space-x-3 bg-white/20 rounded-xl p-4">
              <Users className="w-5 h-5 text-white/80" />
              <select className="bg-transparent border-0 text-white w-full focus:ring-0 outline-none">
                <option value="">Guests</option>
                <option value="1">1 Guest</option>
                <option value="2">2 Guests</option>
                <option value="3">3+ Guests</option>
              </select>
            </div>
          </div>
          
          <Button className="btn-hero w-full md:w-auto mt-6 px-12 py-4 text-lg font-semibold rounded-xl">
            <Search className="w-5 h-5 mr-2" />
            Search Adventures
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-8 mt-12 animate-scale-in">
          <div className="text-center">
            <div className="text-3xl font-bold text-white">500+</div>
            <div className="text-white/80">Destinations</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-white">50K+</div>
            <div className="text-white/80">Happy Travelers</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-white">15K+</div>
            <div className="text-white/80">Reviews</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;