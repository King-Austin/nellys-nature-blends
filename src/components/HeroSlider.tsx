import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroGreenJuice from "@/assets/hero-green-juice.jpg";
import heroBananaSmoothie from "@/assets/hero-banana-smoothie.jpg";
import heroYogurtParfait from "@/assets/hero-yogurt-parfait.jpg";

const slides = [
  {
    image: heroGreenJuice,
    title: "Pure Goodness in Every Sip",
    subtitle: "Fresh, natural ingredients blended to perfection",
  },
  {
    image: heroBananaSmoothie,
    title: "Nature's Best, Blended for You",
    subtitle: "Greek yogurt, smoothies, and parfaits made with love",
  },
  {
    image: heroYogurtParfait,
    title: "Yes to Nature. Yes to Life.",
    subtitle: "Detox drinks that refresh and rejuvenate your body",
  },
];

const HeroSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? "opacity-100" : "opacity-0"
          }`}
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${slide.image})` }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/80 via-primary-dark/60 to-primary-light/40" />
          </div>
          
          <div className="relative h-full container mx-auto px-4 flex items-center">
            <div className="max-w-2xl animate-slide-up">
              <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
                {slide.title}
              </h1>
              <p className="text-xl md:text-2xl text-white/90 mb-8">
                {slide.subtitle}
              </p>
              <div className="flex flex-wrap gap-4">
                <Button size="lg" className="rounded-full text-lg px-8 shadow-primary">
                  <MessageCircle className="w-5 h-5" />
                  Order Now
                </Button>
                <Button variant="outline" size="lg" className="rounded-full text-lg px-8">
                  Explore Menu
                </Button>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center hover:bg-background transition-colors shadow-soft"
      >
        <ChevronLeft className="w-6 h-6 text-foreground" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center hover:bg-background transition-colors shadow-soft"
      >
        <ChevronRight className="w-6 h-6 text-foreground" />
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all ${
              index === currentSlide ? "bg-primary w-8" : "bg-background/60"
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroSlider;
