import { Leaf, Heart, Shield, Star, MessageCircle, Target, Users, MapPin, Phone, Mail, Instagram, Facebook, Send, Quote } from "lucide-react";
import { useState } from "react";
import HeroSlider from "@/components/HeroSlider";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import productYogurt from "@/assets/product-yogurt.jpg";
import productSmoothies from "@/assets/product-smoothies.jpg";
import productParfait from "@/assets/product-parfait.jpg";
import productDetox from "@/assets/product-detox.jpg";
import heroSmoothieBowl from "@/assets/hero-smoothie-bowl.jpg";
import heroParfait from "@/assets/hero-parfait.jpg";
import heroDetox from "@/assets/hero-detox.jpg";
import ourStoryImage from "@/assets/our-story.jpg";

const Home = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message Sent!",
      description: "Thank you for contacting us. We'll get back to you soon!",
    });
    setFormData({ name: "", email: "", message: "" });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const galleryImages = [
    { src: heroSmoothieBowl, alt: "Colorful smoothie bowl" },
    { src: heroParfait, alt: "Greek yogurt parfait" },
    { src: heroDetox, alt: "Green detox drinks" },
    { src: productYogurt, alt: "Fresh Greek yogurt" },
    { src: productSmoothies, alt: "Assorted smoothies" },
    { src: productParfait, alt: "Layered parfait" },
    { src: productDetox, alt: "Detox juice bottles" },
    { src: heroSmoothieBowl, alt: "Smoothie bowl close-up" },
  ];

  const products = [
    {
      image: productYogurt,
      title: "Greek Yogurt",
      description: "High-protein, creamy Greek yogurt with no preservatives. Perfect for breakfast or snack time.",
    },
    {
      image: productSmoothies,
      title: "Fresh Smoothies",
      description: "Tropical fruit blends and healthy green smoothies. Refreshing and packed with nutrients.",
    },
    {
      image: productParfait,
      title: "Yogurt Parfaits",
      description: "Beautiful layers of yogurt, granola, and fresh fruits. A delicious and healthy treat.",
    },
    {
      image: productDetox,
      title: "Detox Drinks",
      description: "Fresh-pressed juices that cleanse and rejuvenate. Feel refreshed from the inside out.",
    },
  ];

  const features = [
    {
      icon: Leaf,
      title: "100% Natural",
      description: "Fresh ingredients with no preservatives or artificial additives",
    },
    {
      icon: Shield,
      title: "Quality Assured",
      description: "Carefully crafted with premium ingredients you can trust",
    },
    {
      icon: Heart,
      title: "Made with Love",
      description: "Every blend is prepared with care and attention to detail",
    },
    {
      icon: Star,
      title: "Delicious Taste",
      description: "Healthy eating has never tasted this good",
    },
  ];

  const testimonials = [
    {
      name: "Chioma Adeyemi",
      text: "Best Greek yogurt I've ever tasted! Fresh, creamy, and absolutely delicious. I order every week and it never disappoints. The quality is consistently excellent.",
      rating: 5,
      location: "Awka, Anambra",
    },
    {
      name: "Emmanuel Okafor",
      text: "The detox drinks are amazing! I feel more energized and healthy since I started drinking them regularly. Highly recommend Nelly's Blends to anyone looking for natural, healthy options.",
      rating: 5,
      location: "Enugu",
    },
    {
      name: "Grace Nwosu",
      text: "Love the parfaits! Perfect balance of taste and health. The granola is crunchy, the yogurt is creamy, and the fruits are always fresh. Great delivery service too!",
      rating: 5,
      location: "Onitsha, Anambra",
    },
    {
      name: "David Eze",
      text: "I'm impressed with how fresh everything is. No artificial taste, just pure natural flavors. The smoothies are my go-to breakfast now. Worth every naira!",
      rating: 5,
      location: "Awka, Anambra",
    },
    {
      name: "Blessing Okoro",
      text: "As someone who's health-conscious, finding Nelly's Blends has been a blessing. The fact that they use no preservatives means everything to me. The taste is incredible too!",
      rating: 5,
      location: "Nnewi, Anambra",
    },
    {
      name: "Chukwuemeka Ani",
      text: "The customer service is excellent and the products are top-notch. My family loves the smoothies and yogurt. It's become a staple in our home!",
      rating: 5,
      location: "Awka, Anambra",
    },
  ];

  return (
    <div className="min-h-screen">
      <HeroSlider />

      {/* Our Promise Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16 animate-slide-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Our Promise to You</h2>
            <p className="text-xl text-muted-foreground">
              At Nelly's Blends, we believe in the power of nature. Every product we create uses only the freshest, 
              natural ingredients—no preservatives, no artificial additives. Just pure, wholesome goodness that your 
              body will love.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="text-center p-6 rounded-2xl hover:shadow-soft transition-all duration-300 animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Our Products</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Discover our range of healthy, delicious blends made with fresh, natural ingredients
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((product, index) => (
              <div
                key={index}
                className="animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <ProductCard {...product} />
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button size="lg" variant="outline" className="rounded-full text-lg px-8">
              View All Products
            </Button>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Our Story</h2>
            <p className="text-xl text-muted-foreground">The Nelly's Blends Journey</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto mb-16">
            <div className="order-2 lg:order-1">
              <div className="prose prose-lg max-w-none">
                <p className="text-xl text-muted-foreground leading-relaxed mb-6">
                  Nelly's Blends was born from a simple yet powerful passion: to promote healthy, natural living through 
                  delicious and wholesome food. We believe that what you put into your body matters, and that healthy 
                  eating should never mean compromising on taste.
                </p>
                <p className="text-xl text-muted-foreground leading-relaxed">
                  Our journey began with a commitment to using only the freshest, natural ingredients—no preservatives, 
                  no artificial additives, just pure goodness from nature. Every Greek yogurt, smoothie, parfait, and 
                  detox drink we create is a testament to this commitment.
                </p>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <div className="rounded-2xl overflow-hidden shadow-primary">
                <img 
                  src={ourStoryImage} 
                  alt="Nelly's Blends founder" 
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <div className="text-center p-8 bg-muted rounded-2xl shadow-soft">
              <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                <Target className="w-10 h-10 text-primary" />
              </div>
              <h3 className="text-3xl font-bold mb-4">Our Mission</h3>
              <p className="text-lg text-muted-foreground">
                To promote natural, healthy living through delicious blends that nourish the body and delight the taste buds. 
                We're committed to making wholesome nutrition accessible and enjoyable for everyone.
              </p>
            </div>

            <div className="text-center p-8 bg-muted rounded-2xl shadow-soft">
              <div className="w-20 h-20 rounded-full bg-secondary/10 flex items-center justify-center mx-auto mb-6">
                <Heart className="w-10 h-10 text-secondary" />
              </div>
              <h3 className="text-3xl font-bold mb-4">Our Vision</h3>
              <p className="text-lg text-muted-foreground">
                To become Nigeria's leading health and wellness brand, inspiring a movement towards natural, 
                preservative-free nutrition that transforms lives one blend at a time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Gallery</h2>
            <p className="text-xl text-muted-foreground">
              A visual feast of our fresh, healthy blends
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 max-w-7xl mx-auto">
            {galleryImages.map((image, index) => (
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
            <span className="text-2xl">×</span>
          </button>
          <img
            src={selectedImage}
            alt="Gallery image"
            className="max-w-full max-h-[90vh] object-contain rounded-2xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}

      {/* Testimonials Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Customer Love</h2>
            <p className="text-xl text-muted-foreground">
              See what our happy customers have to say
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-card p-8 rounded-2xl shadow-soft hover:shadow-primary transition-all duration-300 relative animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <Quote className="w-12 h-12 text-primary/20 absolute top-6 right-6" />
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-secondary text-secondary" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-6 italic leading-relaxed">
                  "{testimonial.text}"
                </p>
                <div>
                  <p className="font-bold text-primary text-lg">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto mt-16">
            <div className="text-center">
              <div className="text-5xl font-bold text-primary mb-2">500+</div>
              <p className="text-xl text-muted-foreground">Happy Customers</p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-secondary mb-2">1000+</div>
              <p className="text-xl text-muted-foreground">Orders Delivered</p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-primary mb-2">5.0</div>
              <div className="flex gap-1 justify-center mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-6 h-6 fill-secondary text-secondary" />
                ))}
              </div>
              <p className="text-xl text-muted-foreground">Average Rating</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Get In Touch</h2>
            <p className="text-xl text-muted-foreground">
              We'd love to hear from you. Reach out to us anytime!
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Form */}
            <div className="bg-card p-8 rounded-2xl shadow-soft">
              <h3 className="text-3xl font-bold mb-6">Send Us a Message</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2">
                    Your Name
                  </label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className="w-full"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2">
                    Email Address
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your.email@example.com"
                    className="w-full"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">
                    Message
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us how we can help you..."
                    rows={6}
                    className="w-full"
                  />
                </div>
                <Button type="submit" size="lg" className="w-full rounded-full">
                  <Send className="w-5 h-5 mr-2" />
                  Send Message
                </Button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h3 className="text-3xl font-bold mb-6">Contact Information</h3>
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold mb-1">Address</h4>
                      <p className="text-muted-foreground">
                        18 Annabel Resort, Fr. Arazu Street<br />
                        Okpuno, Awka, Anambra State<br />
                        Nigeria
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0">
                      <Phone className="w-6 h-6 text-secondary" />
                    </div>
                    <div>
                      <h4 className="font-bold mb-1">Phone</h4>
                      <a
                        href="tel:+2349012345678"
                        className="text-muted-foreground hover:text-primary transition-colors"
                      >
                        +234 901 234 5678
                      </a>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Mail className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold mb-1">Email</h4>
                      <a
                        href="mailto:hello@nellysblends.com"
                        className="text-muted-foreground hover:text-primary transition-colors"
                      >
                        hello@nellysblends.com
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-bold text-xl mb-4">Follow Us</h4>
                <div className="flex gap-4">
                  <a
                    href="https://instagram.com/nellysblends"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                  >
                    <Instagram className="w-6 h-6" />
                  </a>
                  <a
                    href="https://facebook.com/nellysblends"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center hover:bg-secondary hover:text-secondary-foreground transition-colors"
                  >
                    <Facebook className="w-6 h-6" />
                  </a>
                </div>
              </div>

              <div className="bg-background p-6 rounded-2xl">
                <h4 className="font-bold text-xl mb-2">Business Hours</h4>
                <div className="space-y-2 text-muted-foreground">
                  <p>Monday - Friday: 8:00 AM - 7:00 PM</p>
                  <p>Saturday: 9:00 AM - 6:00 PM</p>
                  <p>Sunday: 10:00 AM - 4:00 PM</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 gradient-nature relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-64 h-64 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-white rounded-full blur-3xl" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-3xl mx-auto text-white">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Try Nature's Best?</h2>
            <p className="text-xl mb-8 opacity-95">
              Order now and experience the delicious taste of healthy, natural blends delivered fresh to your doorstep
            </p>
            <Button size="lg" variant="secondary" className="rounded-full text-lg px-8 shadow-secondary">
              <MessageCircle className="w-5 h-5" />
              Order Now via WhatsApp
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
