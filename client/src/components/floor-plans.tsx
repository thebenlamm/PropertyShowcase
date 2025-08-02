import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check } from "lucide-react";

const floorPlans = [
  {
    id: "studio",
    name: "Studio",
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500",
    sqft: "650 sq ft",
    rent: "$2,200/mo",
    status: "Available",
    statusColor: "bg-accent",
    features: [
      "Open-concept living",
      "Modern kitchen with island", 
      "In-unit washer/dryer",
      "Floor-to-ceiling windows"
    ]
  },
  {
    id: "1br",
    name: "1 Bedroom",
    image: "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500",
    sqft: "850 sq ft",
    rent: "$2,800/mo",
    status: "Available",
    statusColor: "bg-accent",
    features: [
      "Separate bedroom",
      "Spacious living area",
      "Full kitchen with dishwasher",
      "Walk-in closet"
    ]
  },
  {
    id: "2br",
    name: "2 Bedroom",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500",
    sqft: "1,200 sq ft",
    rent: "$3,600/mo",
    status: "Limited",
    statusColor: "bg-yellow-500",
    features: [
      "Two full bedrooms",
      "Two full bathrooms",
      "Open living/dining area",
      "Private balcony"
    ]
  },
  {
    id: "loft",
    name: "Loft",
    image: "https://images.unsplash.com/photo-1484101403633-562f891dc89a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500",
    sqft: "1,100 sq ft",
    rent: "$3,200/mo",
    status: "Available",
    statusColor: "bg-accent",
    features: [
      "High ceilings",
      "Open floor plan",
      "Exposed brick walls",
      "Mezzanine sleeping area"
    ]
  },
  {
    id: "penthouse",
    name: "Penthouse",
    image: "https://images.unsplash.com/photo-1567767292278-a4f21aa2d36e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500",
    sqft: "2,500 sq ft",
    rent: "$7,500/mo",
    status: "Waitlist",
    statusColor: "bg-red-500",
    features: [
      "3 bedrooms, 3 bathrooms",
      "Private rooftop terrace",
      "Panoramic city views",
      "Premium finishes throughout"
    ]
  }
];

const allUnitsFeatures = [
  "Central air conditioning",
  "Stainless steel appliances",
  "Hardwood flooring",
  "In-unit washer & dryer",
  "Smart home technology",
  "High-speed internet ready"
];

export default function FloorPlans() {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="units" className="py-20 bg-warm-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">Floor Plans & Pricing</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Choose from our carefully designed floor plans, each offering modern layouts and premium finishes
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {floorPlans.map((plan) => (
            <div key={plan.id} className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-shadow duration-300 aspect-square flex flex-col">
              <img 
                src={plan.image}
                alt={`${plan.name} apartment interior`}
                className="w-full flex-1 object-cover"
              />
              
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-bold text-gray-900">{plan.name}</h3>
                  <Badge className={`${plan.statusColor} text-white px-3 py-1 rounded-full text-sm font-medium`}>
                    {plan.status}
                  </Badge>
                </div>
                
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div>
                    <div className="text-gray-500 text-sm">Square Footage</div>
                    <div className="font-semibold text-lg">{plan.sqft}</div>
                  </div>
                  <div>
                    <div className="text-gray-500 text-sm">Starting Rent</div>
                    <div className="font-semibold text-lg text-primary">{plan.rent}</div>
                  </div>
                </div>
                
                <div className="mb-6">
                  <h4 className="font-semibold mb-2">Features:</h4>
                  <ul className="text-gray-600 space-y-1">
                    {plan.features.map((feature, index) => (
                      <li key={index}>• {feature}</li>
                    ))}
                  </ul>
                </div>
                
                <div className="flex gap-3">
                  <Button className="flex-1 bg-primary text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors duration-200">
                    View 3D Tour
                  </Button>
                  <Button 
                    variant="outline"
                    onClick={scrollToContact}
                    className="flex-1 border border-primary text-primary py-3 rounded-lg font-medium hover:bg-primary hover:text-white transition-all duration-200"
                  >
                    {plan.status === "Waitlist" ? "Join Waitlist" : "Schedule Tour"}
                  </Button>
                </div>
              </div>
            </div>
          ))}
          
        </div>
        
        {/* All Units Include Card */}
        <div className="mt-12 bg-gradient-to-r from-primary to-blue-600 rounded-2xl text-white p-8 max-w-2xl mx-auto">
          <h3 className="text-2xl font-bold mb-6 text-center">All Units Include</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {allUnitsFeatures.map((feature, index) => (
              <div key={index} className="flex items-center">
                <Check className="mr-3 text-blue-200 h-5 w-5 flex-shrink-0" />
                <span>{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
