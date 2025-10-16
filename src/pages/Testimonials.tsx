import { Star, Quote, MessageCircle } from "lucide-react";

const Testimonials = () => {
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
    <div className="min-h-screen pt-24">
      {/* Hero Section */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center animate-slide-up">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Customer Love</h1>
            <p className="text-2xl text-muted-foreground">
              See what our happy customers have to say about Nelly's Blends
            </p>
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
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
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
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

      {/* CTA Section */}
      <section className="py-20 gradient-nature relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-64 h-64 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-white rounded-full blur-3xl" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-3xl mx-auto text-white">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Join Our Happy Customers</h2>
            <p className="text-xl mb-8 opacity-95">
              Experience the delicious taste of natural, healthy blends for yourself
            </p>
            <button className="px-8 py-4 bg-white text-primary rounded-full text-lg font-medium hover:bg-white/90 transition-colors shadow-lg flex items-center gap-2 mx-auto">
              <MessageCircle className="w-5 h-5" />
              Order Now
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Testimonials;
