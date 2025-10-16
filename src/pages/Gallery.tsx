import { useState } from "react";
import { X, MessageCircle } from "lucide-react";
import heroSmoothieBowl from "@/assets/hero-smoothie-bowl.jpg";
import heroParfait from "@/assets/hero-parfait.jpg";
import heroDetox from "@/assets/hero-detox.jpg";
import productYogurt from "@/assets/product-yogurt.jpg";
import productSmoothies from "@/assets/product-smoothies.jpg";
import productParfait from "@/assets/product-parfait.jpg";
import productDetox from "@/assets/product-detox.jpg";

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const images = [
    { src: heroSmoothieBowl, alt: "Colorful smoothie bowl" },
    { src: heroParfait, alt: "Greek yogurt parfait" },
    { src: heroDetox, alt: "Green detox drinks" },
    { src: productYogurt, alt: "Fresh Greek yogurt" },
    { src: productSmoothies, alt: "Assorted smoothies" },
    { src: productParfait, alt: "Layered parfait" },
    { src: productDetox, alt: "Detox juice bottles" },
    { src: heroSmoothieBowl, alt: "Smoothie bowl close-up" },
  ];

  return (
    <div className="min-h-screen pt-24">
      {/* Hero Section */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center animate-slide-up">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Gallery</h1>
            <p className="text-2xl text-muted-foreground">
              A visual feast of our fresh, healthy blends
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {images.map((image, index) => (
              <div
                key={index}
                className="aspect-square overflow-hidden rounded-2xl cursor-pointer group animate-fade-in"
                style={{ animationDelay: `${index * 50}ms` }}
                onClick={() => setSelectedImage(image.src)}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-background/95 z-50 flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-4 right-4 w-12 h-12 rounded-full bg-muted flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
            onClick={() => setSelectedImage(null)}
          >
            <X className="w-6 h-6" />
          </button>
          <img
            src={selectedImage}
            alt="Gallery image"
            className="max-w-full max-h-[90vh] object-contain rounded-2xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}

      {/* CTA Section */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold mb-6">Want to Try These Delicious Blends?</h2>
            <p className="text-xl text-muted-foreground mb-8">
              Order now and experience the fresh, natural taste of Nelly's Blends
            </p>
            <button className="px-8 py-4 bg-primary text-primary-foreground rounded-full text-lg font-medium hover:bg-primary-dark transition-colors shadow-primary flex items-center gap-2 mx-auto">
              <MessageCircle className="w-5 h-5" />
              Order Now
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Gallery;
