import { Building, Menu, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useState } from "react";

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const scheduleTour = () => {
    scrollToSection('contact');
  };

  return (
    <nav className="fixed top-0 left-0 right-0 bg-background/95 backdrop-blur-sm shadow-sm z-50 border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center space-x-2">
            <Building className="text-primary text-2xl h-8 w-8" />
            <span className="text-xl font-bold text-foreground">Meridian Apartments</span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => scrollToSection('home')}
              className="text-gray-700 hover:text-primary transition-colors duration-200"
            >
              Home
            </button>
            <button 
              onClick={() => scrollToSection('units')}
              className="text-gray-700 hover:text-primary transition-colors duration-200"
            >
              Floor Plans
            </button>
            <button 
              onClick={() => scrollToSection('amenities')}
              className="text-gray-700 hover:text-primary transition-colors duration-200"
            >
              Amenities
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="text-gray-700 hover:text-primary transition-colors duration-200"
            >
              Contact
            </button>
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center text-gray-700 hover:text-primary transition-colors duration-200">
                Resident Portal
                <ChevronDown className="ml-1 h-4 w-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="bg-background border border-border">
                <DropdownMenuItem className="hover:bg-muted cursor-pointer">
                  <a href="#" className="w-full">Pay Rent</a>
                </DropdownMenuItem>
                <DropdownMenuItem className="hover:bg-muted cursor-pointer">
                  <a href="#" className="w-full">Work Request</a>
                </DropdownMenuItem>
                <DropdownMenuItem className="hover:bg-muted cursor-pointer">
                  <a href="#" className="w-full">Feedback and Support</a>
                </DropdownMenuItem>
                <DropdownMenuItem className="hover:bg-muted cursor-pointer">
                  <a href="#" className="w-full">Notice to Vacate</a>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <Button 
              onClick={scheduleTour}
              className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium"
            >Schedule Tour</Button>
          </div>
          
          <button 
            className="md:hidden text-gray-700 hover:text-primary"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
        
        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden pb-4">
            <div className="flex flex-col space-y-2">
              <button 
                onClick={() => scrollToSection('home')}
                className="text-gray-700 hover:text-primary transition-colors duration-200 text-left"
              >
                Home
              </button>
              <button 
                onClick={() => scrollToSection('units')}
                className="text-gray-700 hover:text-primary transition-colors duration-200 text-left"
              >
                Floor Plans
              </button>
              <button 
                onClick={() => scrollToSection('amenities')}
                className="text-gray-700 hover:text-primary transition-colors duration-200 text-left"
              >
                Amenities
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="text-gray-700 hover:text-primary transition-colors duration-200 text-left"
              >
                Contact
              </button>
              <div className="text-left">
                <div className="text-gray-700 font-medium mb-1">Resident Portal</div>
                <div className="flex flex-col space-y-1 pl-2">
                  <a href="#" className="text-gray-600 hover:text-primary transition-colors duration-200 text-sm">
                    Pay Rent
                  </a>
                  <a href="#" className="text-gray-600 hover:text-primary transition-colors duration-200 text-sm">
                    Work Request
                  </a>
                  <a href="#" className="text-gray-600 hover:text-primary transition-colors duration-200 text-sm">
                    Feedback and Support
                  </a>
                  <a href="#" className="text-gray-600 hover:text-primary transition-colors duration-200 text-sm">
                    Notice to Vacate
                  </a>
                </div>
              </div>
              <Button 
                onClick={scheduleTour}
                className="bg-primary text-white w-full mt-2"
              >
                Schedule Tour
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
