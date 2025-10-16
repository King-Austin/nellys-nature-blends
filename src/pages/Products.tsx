import ProductCard from "@/components/ProductCard";
import productYogurt from "@/assets/product-yogurt.jpg";
import productSmoothies from "@/assets/product-smoothies.jpg";
import productParfait from "@/assets/product-parfait.jpg";
import productDetox from "@/assets/product-detox.jpg";

const Products = () => {
  const products = {
    yogurt: [
      {
        image: productYogurt,
        title: "Classic Greek Yogurt",
        description: "Creamy, high-protein Greek yogurt. Plain or with fresh berries. No preservatives, just pure goodness.",
      },
      {
        image: productYogurt,
        title: "Berry Greek Yogurt",
        description: "Greek yogurt topped with fresh strawberries, blueberries, and raspberries. A delicious protein-packed treat.",
      },
    ],
    smoothies: [
      {
        image: productSmoothies,
        title: "Tropical Mango Blast",
        description: "Fresh mango, pineapple, and passion fruit blended to perfection. A taste of the tropics in every sip.",
      },
      {
        image: productSmoothies,
        title: "Berry Explosion",
        description: "Mixed berries, banana, and yogurt. Packed with antioxidants and naturally sweet.",
      },
      {
        image: productSmoothies,
        title: "Green Energy Smoothie",
        description: "Spinach, kale, green apple, and banana. The perfect healthy energy boost.",
      },
    ],
    parfaits: [
      {
        image: productParfait,
        title: "Classic Parfait",
        description: "Layers of Greek yogurt, granola, fresh berries, and honey. Beautiful and delicious.",
      },
      {
        image: productParfait,
        title: "Tropical Parfait",
        description: "Yogurt layered with mango, pineapple, coconut flakes, and crunchy granola.",
      },
    ],
    detox: [
      {
        image: productDetox,
        title: "Green Detox Juice",
        description: "Cucumber, celery, green apple, lemon, and ginger. Refreshing and cleansing.",
      },
      {
        image: productDetox,
        title: "Citrus Cleanse",
        description: "Orange, grapefruit, lemon, and mint. Vitamin C boost to energize your day.",
      },
      {
        image: productDetox,
        title: "Beet & Carrot Blend",
        description: "Fresh beets, carrots, apple, and ginger. Naturally sweet and packed with nutrients.",
      },
    ],
  };

  return (
    <div className="min-h-screen pt-24">
      {/* Hero Section */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center animate-slide-up">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Our Products</h1>
            <p className="text-2xl text-muted-foreground">
              Fresh, natural, and delicious blends made just for you
            </p>
          </div>
        </div>
      </section>

      {/* Greek Yogurt */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="mb-12">
            <h2 className="text-4xl font-bold mb-4">Greek Yogurt</h2>
            <p className="text-xl text-muted-foreground">
              High-protein, creamy Greek yogurt with no preservatives. Perfect for any time of day.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.yogurt.map((product, index) => (
              <ProductCard key={index} {...product} />
            ))}
          </div>
        </div>
      </section>

      {/* Smoothies */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="mb-12">
            <h2 className="text-4xl font-bold mb-4">Smoothies</h2>
            <p className="text-xl text-muted-foreground">
              Tropical fruits and healthy greens blended fresh. Refreshing and nutritious.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.smoothies.map((product, index) => (
              <ProductCard key={index} {...product} />
            ))}
          </div>
        </div>
      </section>

      {/* Parfaits */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="mb-12">
            <h2 className="text-4xl font-bold mb-4">Yogurt Parfaits</h2>
            <p className="text-xl text-muted-foreground">
              Beautiful layers of yogurt, granola, and fresh fruit. A feast for the eyes and taste buds.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.parfaits.map((product, index) => (
              <ProductCard key={index} {...product} />
            ))}
          </div>
        </div>
      </section>

      {/* Detox Drinks */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="mb-12">
            <h2 className="text-4xl font-bold mb-4">Detox Drinks</h2>
            <p className="text-xl text-muted-foreground">
              Fresh-pressed juices that cleanse and rejuvenate. Feel refreshed from the inside out.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.detox.map((product, index) => (
              <ProductCard key={index} {...product} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Products;
