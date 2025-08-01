import { Building, Facebook, Instagram, Twitter, Linkedin } from "lucide-react";

export default function Footer() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-secondary text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-2 mb-6">
              <Building className="text-primary h-8 w-8" />
              <span className="text-xl font-bold">Meridian Apartments</span>
            </div>
            <p className="text-gray-300 mb-4">
              Experience luxury living in the heart of the city. Modern amenities, 
              exceptional service, and unparalleled convenience.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">
                <Facebook className="h-6 w-6" />
              </a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">
                <Instagram className="h-6 w-6" />
              </a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">
                <Twitter className="h-6 w-6" />
              </a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">
                <Linkedin className="h-6 w-6" />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <button 
                  onClick={() => scrollToSection('home')}
                  className="text-gray-300 hover:text-white transition-colors duration-200"
                >
                  Home
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('units')}
                  className="text-gray-300 hover:text-white transition-colors duration-200"
                >
                  Floor Plans
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('amenities')}
                  className="text-gray-300 hover:text-white transition-colors duration-200"
                >
                  Amenities
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('contact')}
                  className="text-gray-300 hover:text-white transition-colors duration-200"
                >
                  Contact
                </button>
              </li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">Virtual Tour</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">Resident Portal</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Lease Information</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">Lease Terms</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">Pet Policy</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">Parking Information</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">Move-in Guide</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">Maintenance</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">Amenity Reservations</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
            <div className="space-y-3 text-gray-300">
              <div className="flex items-start space-x-2">
                <i className="fas fa-map-marker-alt mt-1"></i>
                <span>1234 Meridian Boulevard<br />Downtown District, CA 90210</span>
              </div>
              <div className="flex items-center space-x-2">
                <i className="fas fa-phone"></i>
                <span>(555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-2">
                <i className="fas fa-envelope"></i>
                <span>leasing@meridianapartments.com</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-600 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-300 text-sm mb-4 md:mb-0">
              © 2024 Meridian Apartments. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">Privacy Policy</a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">Terms of Service</a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">Accessibility</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
