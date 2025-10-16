import { Leaf, Heart, Users, Target } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen pt-24">
      {/* Hero Section */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center animate-slide-up">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Our Story</h1>
            <p className="text-2xl text-muted-foreground">
              The Nelly's Blends Journey
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="prose prose-lg max-w-none">
              <p className="text-xl text-muted-foreground leading-relaxed mb-6">
                Nelly's Blends was born from a simple yet powerful passion: to promote healthy, natural living through 
                delicious and wholesome food. We believe that what you put into your body matters, and that healthy 
                eating should never mean compromising on taste.
              </p>
              <p className="text-xl text-muted-foreground leading-relaxed mb-6">
                Our journey began with a commitment to using only the freshest, natural ingredients—no preservatives, 
                no artificial additives, just pure goodness from nature. Every Greek yogurt, smoothie, parfait, and 
                detox drink we create is a testament to this commitment.
              </p>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Today, Nelly's Blends is proud to serve the Awka community and beyond, bringing nature's best blends 
                to health-conscious individuals who refuse to settle for anything less than the best.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <div className="text-center p-8 bg-background rounded-2xl shadow-soft">
              <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                <Target className="w-10 h-10 text-primary" />
              </div>
              <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
              <p className="text-lg text-muted-foreground">
                To promote natural, healthy living through delicious blends that nourish the body and delight the taste buds. 
                We're committed to making wholesome nutrition accessible and enjoyable for everyone.
              </p>
            </div>

            <div className="text-center p-8 bg-background rounded-2xl shadow-soft">
              <div className="w-20 h-20 rounded-full bg-secondary/10 flex items-center justify-center mx-auto mb-6">
                <Heart className="w-10 h-10 text-secondary" />
              </div>
              <h2 className="text-3xl font-bold mb-4">Our Vision</h2>
              <p className="text-lg text-muted-foreground">
                To become Nigeria's leading health and wellness brand, inspiring a movement towards natural, 
                preservative-free nutrition that transforms lives one blend at a time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Our Values</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center p-8">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Leaf className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Nature First 🌱</h3>
              <p className="text-muted-foreground">
                We source only the freshest natural ingredients, free from preservatives and artificial additives
              </p>
            </div>

            <div className="text-center p-8">
              <div className="w-16 h-16 rounded-full bg-secondary/10 flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Quality You Can Trust 🧡</h3>
              <p className="text-muted-foreground">
                Every product is carefully crafted with attention to detail and the highest quality standards
              </p>
            </div>

            <div className="text-center p-8">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Community & Wellness 💪</h3>
              <p className="text-muted-foreground">
                We're building a community of health-conscious individuals who choose nature over processed foods
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Tagline Section */}
      <section className="py-20 gradient-nature relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-64 h-64 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-white rounded-full blur-3xl" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-3xl mx-auto text-white">
            <h2 className="text-5xl md:text-6xl font-bold mb-6">
              Yes to Nature,<br />Yes to Life
            </h2>
            <p className="text-xl opacity-95">
              This is more than a tagline—it's our commitment to you
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
