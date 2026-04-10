import AnimatedSection from "@/components/AnimatedSection";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";
import { Link } from "react-router-dom";

const FeaturedProducts = () => (
  <section className="py-16 warm-gradient">
    <div className="container mx-auto px-4">
      <AnimatedSection className="text-center mb-12">
        <span className="text-accent text-xs font-semibold tracking-[0.3em] uppercase">Our Collection</span>
        <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mt-3">Featured Products</h2>
        <p className="text-muted-foreground mt-4 max-w-md mx-auto font-light">
          Each piece is a testament to craftsmanship, designed for travelers who appreciate the finer things.
        </p>
      </AnimatedSection>
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
        {products.slice(0, 6).map((p, i) => (
          <AnimatedSection key={p.id} delay={i * 0.08}>
            <ProductCard product={p} />
          </AnimatedSection>
        ))}
      </div>
      <AnimatedSection className="text-center mt-12">
        <Link
          to="/products"
          className="inline-block border border-foreground/20 text-foreground px-10 py-3.5 rounded-full font-medium text-sm tracking-wider uppercase hover:bg-foreground hover:text-background transition-all duration-300"
        >
          View All Products
        </Link>
      </AnimatedSection>
    </div>
  </section>
);

export default FeaturedProducts;
