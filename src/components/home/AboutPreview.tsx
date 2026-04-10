import AnimatedSection from "@/components/AnimatedSection";
import { Link } from "react-router-dom";
import productTeal from "@/assets/product-teal-set.png";

const AboutPreview = () => (
  <section className="py-16 bg-background">
    <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
      <AnimatedSection>
        <div className="rounded-2xl overflow-hidden luxury-shadow">
          <img src={productTeal} alt="Premium luggage lifestyle" loading="lazy" className="w-full aspect-[4/5] object-cover" />
        </div>
      </AnimatedSection>
      <AnimatedSection delay={0.2}>
        <span className="text-accent text-xs font-semibold tracking-[0.3em] uppercase">About Us</span>
        <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mt-3 mb-6 leading-tight">
          Crafting Premium Travel Experiences Since 2019
        </h2>
        <p className="text-muted-foreground leading-relaxed mb-4 font-light text-[15px]">
          At Vipin Gupta, we believe every journey should begin with confidence. Our team of designers and engineers work tirelessly to create trolley bags that elevate your entire travel experience.
        </p>
        <p className="text-muted-foreground leading-relaxed mb-8 font-light text-[15px]">
          Using only the finest materials — from aerospace-grade polycarbonate to premium YKK zippers — we ensure each product meets the highest standards of quality and craftsmanship.
        </p>
        <Link
          to="/about"
          className="inline-block border border-foreground/20 text-foreground px-10 py-3.5 rounded-full font-medium text-sm tracking-wider uppercase hover:bg-foreground hover:text-background transition-all duration-300"
        >
          Learn More
        </Link>
      </AnimatedSection>
    </div>
  </section>
);

export default AboutPreview;
