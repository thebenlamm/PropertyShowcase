import Navigation from "@/components/navigation";
import HeroSection from "@/components/hero-section";
import PropertyGallery from "@/components/property-gallery";
import FloorPlans from "@/components/floor-plans";
import Amenities from "@/components/amenities";
import Contact from "@/components/contact";
import Footer from "@/components/footer";
import ImageLightbox from "@/components/image-lightbox";
import { useState } from "react";

export default function Home() {
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  const openLightbox = (imageSrc: string) => {
    setLightboxImage(imageSrc);
  };

  const closeLightbox = () => {
    setLightboxImage(null);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <HeroSection />
      <PropertyGallery onImageClick={openLightbox} />
      <FloorPlans />
      <Amenities />
      <Contact />
      <Footer />
      <ImageLightbox 
        imageSrc={lightboxImage} 
        onClose={closeLightbox}
        isOpen={!!lightboxImage}
      />
    </div>
  );
}
