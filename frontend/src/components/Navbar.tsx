import { Button } from "@/components/ui/button";
import { Menu, Globe, User, Heart } from "lucide-react";
import { useState } from "react";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/10 backdrop-blur-lg border-b border-white/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <h1 className="text-2xl font-bold text-white">
              Wanderlust
            </h1>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="flex items-center space-x-8">
              <a href="#" className="text-white/90 hover:text-white transition-colors">
                Destinations
              </a>
              <a href="#" className="text-white/90 hover:text-white transition-colors">
                Hotels
              </a>
              <a href="#" className="text-white/90 hover:text-white transition-colors">
                Tours
              </a>
              <a href="#" className="text-white/90 hover:text-white transition-colors">
                Experiences
              </a>
            </div>
          </div>

          {/* Right Side */}
          <div className="hidden md:flex items-center space-x-4">
            <Button variant="ghost" size="sm" className="text-white/90 hover:text-white hover:bg-white/10">
              <Globe className="w-4 h-4 mr-2" />
              EN
            </Button>
            
            <Button variant="ghost" size="sm" className="text-white/90 hover:text-white hover:bg-white/10">
              <Heart className="w-4 h-4" />
            </Button>
            
            <Button variant="outline" size="sm" className="text-white border-white/30 hover:bg-white/10">
              <User className="w-4 h-4 mr-2" />
              Sign In
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-white hover:bg-white/10"
            >
              <Menu className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white/10 backdrop-blur-lg border-t border-white/20">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <a href="#" className="block px-3 py-2 text-white/90 hover:text-white hover:bg-white/10 rounded-md">
              Destinations
            </a>
            <a href="#" className="block px-3 py-2 text-white/90 hover:text-white hover:bg-white/10 rounded-md">
              Hotels
            </a>
            <a href="#" className="block px-3 py-2 text-white/90 hover:text-white hover:bg-white/10 rounded-md">
              Tours
            </a>
            <a href="#" className="block px-3 py-2 text-white/90 hover:text-white hover:bg-white/10 rounded-md">
              Experiences
            </a>
            <div className="border-t border-white/20 pt-4 mt-4">
              <Button variant="outline" size="sm" className="w-full text-white border-white/30 hover:bg-white/10">
                <User className="w-4 h-4 mr-2" />
                Sign In
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;