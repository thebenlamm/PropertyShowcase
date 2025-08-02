import { Dumbbell, Waves, Building2, Briefcase } from "lucide-react";

const amenityImages = [
  {
    src: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    title: "Fitness Center",
    description: "State-of-the-art equipment and 24/7 access",
    icon: Dumbbell
  },
  {
    src: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    title: "Resort Pool",
    description: "Outdoor pool with cabanas and hot tub",
    icon: Waves
  },
  {
    src: "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    title: "Rooftop Terrace",
    description: "Sky lounge with panoramic city views",
    icon: Building2
  },
  {
    src: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    title: "Business Center",
    description: "Co-working spaces and meeting rooms",
    icon: Briefcase
  }
];

const amenityCategories = [
  {
    title: "Recreation",
    color: "text-blue-500",
    items: [
      { icon: "fas fa-swimming-pool", text: "Resort-style pool" },
      { icon: "fas fa-hot-tub", text: "Spa and hot tub" },
      { icon: "fas fa-dumbbell", text: "24/7 fitness center" },
      { icon: "fas fa-running", text: "Yoga studio" },
      { icon: "fas fa-gamepad", text: "Game room" },
      { icon: "fas fa-book", text: "Library lounge" }
    ]
  },
  {
    title: "Community",
    color: "text-green-500",
    items: [
      { icon: "fas fa-city", text: "Rooftop terrace" },
      { icon: "fas fa-fire", text: "Fire pit lounge" },
      { icon: "fas fa-seedling", text: "Garden terrace" },
      { icon: "fas fa-utensils", text: "BBQ grilling area" },
      { icon: "fas fa-glass-cheers", text: "Resident lounge" },
      { icon: "fas fa-calendar", text: "Event space" }
    ]
  },
  {
    title: "Convenience",
    color: "text-purple-500",
    items: [
      { icon: "fas fa-car", text: "Covered parking" },
      { icon: "fas fa-briefcase", text: "Business center" },
      { icon: "fas fa-box", text: "Package concierge" },
      { icon: "fas fa-tools", text: "On-site maintenance" },
      { icon: "fas fa-shield-alt", text: "24/7 security" },
      { icon: "fas fa-paw", text: "Pet-friendly" }
    ]
  }
];

export default function Amenities() {
  return (
    <section id="amenities" className="py-20 bg-neutral">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">Premium Amenities</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Enjoy resort-style living with our extensive collection of premium amenities designed for your comfort and convenience
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {amenityImages.map((amenity, index) => {
            const IconComponent = amenity.icon;
            return (
              <div key={index} className="bg-card rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <img 
                  src={amenity.src}
                  alt={amenity.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <div className="flex items-center mb-2">
                    <IconComponent className="h-5 w-5 text-primary mr-2" />
                    <h3 className="text-xl font-bold">{amenity.title}</h3>
                  </div>
                  <p className="text-gray-600">{amenity.description}</p>
                </div>
              </div>
            );
          })}
        </div>
        
        <div className="bg-card rounded-2xl shadow-lg p-8">
          <h3 className="text-2xl font-bold text-center mb-8">Complete Amenity List</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {amenityCategories.map((category, index) => (
              <div key={index}>
                <h4 className={`font-semibold text-lg mb-4 text-primary`}>{category.title}</h4>
                <ul className="space-y-2 text-gray-600">
                  {category.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-center">
                      <i className={`${item.icon} mr-3 ${category.color}`}></i>
                      {item.text}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
