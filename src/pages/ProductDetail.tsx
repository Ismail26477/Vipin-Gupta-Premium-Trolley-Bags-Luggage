import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { products } from "@/data/products";
import AnimatedSection from "@/components/AnimatedSection";
import ProductCard from "@/components/ProductCard";
import { Phone, MessageCircle, Star, Feather, Shield, RotateCcw, BadgeCheck, Layers } from "lucide-react";

const features = [
  { icon: Feather, label: "Ultra Lightweight" },
  { icon: Shield, label: "Scratch Resistant" },
  { icon: RotateCcw, label: "360° Smooth Wheels" },
  { icon: BadgeCheck, label: "5 Year Warranty" },
  { icon: Layers, label: "Smart Compartments" },
];

const reviews = [
  { name: "Priya S.", text: "Excellent quality and beautiful design!", rating: 5 },
  { name: "Rahul M.", text: "Worth every penny. Highly recommend.", rating: 5 },
  { name: "Ananya K.", text: "Gets compliments everywhere I go.", rating: 5 },
];

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const product = products.find((p) => p.id === id);
  const [selectedImage, setSelectedImage] = useState(0);

  if (!product) {
    return (
      <main className="pt-32 pb-24 text-center container mx-auto px-4">
        <h1 className="text-3xl font-display font-bold text-foreground mb-4">Product Not Found</h1>
        <Link to="/products" className="text-accent hover:underline">← Back to Collection</Link>
      </main>
    );
  }

  const images = [product.image, product.image, product.image];

  const related = products.filter((p) => p.id !== product.id && p.category === product.category).slice(0, 3);
  if (related.length < 3) {
    const extras = products.filter((p) => p.id !== product.id && !related.includes(p)).slice(0, 3 - related.length);
    related.push(...extras);
  }

  const waLink = `https://wa.me/919151749641?text=${encodeURIComponent(`Hi, I'm interested in the ${product.name} (${product.price})`)}`;

  return (
    <main>
      {/* Breadcrumb */}
      <section className="pt-28 pb-4 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link to="/" className="hover:text-accent transition-colors">Home</Link>
            <span>/</span>
            <Link to="/products" className="hover:text-accent transition-colors">Collection</Link>
            <span>/</span>
            <span className="text-foreground">{product.name}</span>
          </div>
        </div>
      </section>

      {/* Product Section */}
      <section className="py-8 bg-background">
        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 lg:gap-20">
          {/* Images */}
          <AnimatedSection>
            <div className="rounded-2xl overflow-hidden luxury-shadow bg-muted mb-4">
              <img
                src={images[selectedImage]}
                alt={product.name}
                className="w-full aspect-square object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>
            <div className="flex gap-3">
              {images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${
                    i === selectedImage ? "border-accent" : "border-border hover:border-accent/50"
                  }`}
                >
                  <img src={img} alt={`${product.name} view ${i + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </AnimatedSection>

          {/* Info */}
          <AnimatedSection delay={0.15}>
            <div className="flex gap-2 mb-3">
              <span className="text-xs bg-muted text-muted-foreground px-3 py-1 rounded-full">{product.size}</span>
              <span className="text-xs bg-muted text-muted-foreground px-3 py-1 rounded-full">{product.color}</span>
              <span className="text-xs bg-accent/10 text-accent px-3 py-1 rounded-full">{product.category}</span>
            </div>

            <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-2">{product.name}</h1>
            <p className="text-3xl font-bold text-accent mb-6">{product.price}</p>
            <p className="text-muted-foreground leading-relaxed font-light mb-8">{product.description}</p>

            {/* Features */}
            <div className="mb-8">
              <h3 className="font-semibold text-foreground mb-4 text-sm uppercase tracking-wider">Key Features</h3>
              <div className="grid grid-cols-2 gap-3">
                {features.map((f) => (
                  <div key={f.label} className="flex items-center gap-3 p-3 rounded-xl bg-muted/50 border border-border/50">
                    <f.icon className="w-5 h-5 text-accent flex-shrink-0" />
                    <span className="text-sm text-foreground">{f.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row gap-3 mb-8">
              <a
                href="tel:+919151749641"
                className="gold-gradient text-primary px-8 py-4 rounded-full font-semibold text-sm tracking-wider uppercase hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4" /> Call Now
              </a>
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-foreground/20 text-foreground px-8 py-4 rounded-full font-medium text-sm tracking-wider uppercase hover:bg-foreground hover:text-background transition-all flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" /> WhatsApp
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-12 warm-gradient">
        <div className="container mx-auto px-4">
          <AnimatedSection>
            <h2 className="text-2xl font-display font-bold text-foreground mb-8">Customer Reviews</h2>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {reviews.map((r, i) => (
              <AnimatedSection key={r.name} delay={i * 0.1}>
                <div className="glass-card rounded-2xl p-6">
                  <div className="flex gap-1 mb-3">
                    {Array.from({ length: r.rating }).map((_, j) => (
                      <Star key={j} className="w-4 h-4 fill-accent text-accent" />
                    ))}
                  </div>
                  <p className="text-muted-foreground text-sm mb-3 font-light">"{r.text}"</p>
                  <span className="font-semibold text-foreground text-sm">{r.name}</span>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="py-12 bg-background">
        <div className="container mx-auto px-4">
          <AnimatedSection>
            <h2 className="text-2xl font-display font-bold text-foreground mb-8">You May Also Like</h2>
          </AnimatedSection>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {related.map((p, i) => (
              <AnimatedSection key={p.id} delay={i * 0.1}>
                <ProductCard product={p} />
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default ProductDetail;
