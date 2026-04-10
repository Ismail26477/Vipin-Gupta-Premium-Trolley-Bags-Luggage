import { useState } from "react";
import AnimatedSection from "@/components/AnimatedSection";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";

const sizes = ["All", "Small", "Medium", "Large"];
const categories = ["All", "Travel Sets", "Cabin", "Check-in", "Business"];

const Products = () => {
  const [sizeFilter, setSizeFilter] = useState("All");
  const [catFilter, setCatFilter] = useState("All");

  const filtered = products.filter((p) => {
    if (sizeFilter !== "All" && p.size !== sizeFilter) return false;
    if (catFilter !== "All" && p.category !== catFilter) return false;
    return true;
  });

  return (
    <main>
      <section className="relative pt-36 pb-16 overflow-hidden">
        <div className="absolute inset-0 navy-gradient" />
        <div className="relative container mx-auto px-4 text-center">
          <AnimatedSection>
            <span className="text-gold-light text-xs font-semibold tracking-[0.3em] uppercase">Our Collection</span>
            <h1 className="text-4xl md:text-6xl font-display font-bold text-cream mt-3 mb-4">Premium Luggage</h1>
            <p className="text-cream/50 font-light max-w-md mx-auto">
              Explore our curated collection of travel companions, each designed with intention and crafted with care.
            </p>
          </AnimatedSection>
        </div>
      </section>

      <section className="py-10 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-6 mb-8 pb-6 border-b border-border/50">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider mr-2">Size:</span>
              {sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => setSizeFilter(s)}
                  className={`px-4 py-1.5 rounded-full text-xs tracking-wide transition-all duration-300 ${
                    sizeFilter === s
                      ? "bg-foreground text-background"
                      : "bg-muted text-muted-foreground hover:bg-champagne"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider mr-2">Type:</span>
              {categories.map((c) => (
                <button
                  key={c}
                  onClick={() => setCatFilter(c)}
                  className={`px-4 py-1.5 rounded-full text-xs tracking-wide transition-all duration-300 ${
                    catFilter === c
                      ? "bg-foreground text-background"
                      : "bg-muted text-muted-foreground hover:bg-champagne"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
            {filtered.map((p, i) => (
              <AnimatedSection key={p.id} delay={i * 0.04}>
                <ProductCard product={p} />
              </AnimatedSection>
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="text-center text-muted-foreground py-20 text-lg font-light">No products match your filters.</p>
          )}
        </div>
      </section>
    </main>
  );
};

export default Products;
