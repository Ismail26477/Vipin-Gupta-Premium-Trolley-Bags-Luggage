import AnimatedSection from "@/components/AnimatedSection";
import { Link } from "react-router-dom";

const CTASection = () => (
  <section className="py-24 bg-background">
    <div className="container mx-auto px-4 text-center">
      <AnimatedSection>
        <span className="text-accent text-xs font-semibold tracking-[0.3em] uppercase">Ready?</span>
        <h2 className="text-4xl md:text-6xl font-display font-bold text-foreground mt-3 mb-4">
          Start Your Journey<br />
          <span className="italic font-normal text-accent">Today</span>
        </h2>
        <p className="text-muted-foreground mb-10 max-w-lg mx-auto font-light text-lg">
          Get in touch with us and find the perfect luggage for your next adventure.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="tel:+1234567890"
            className="gold-gradient text-primary px-10 py-4 rounded-full font-semibold text-sm tracking-wider uppercase hover:opacity-90 transition-opacity"
          >
            Call Now
          </a>
          <a
            href="https://wa.me/1234567890?text=Hi%2C%20I%27m%20interested%20in%20your%20luggage%20collection"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-foreground/20 text-foreground px-10 py-4 rounded-full font-medium text-sm tracking-wider uppercase hover:bg-foreground hover:text-background transition-all duration-300"
          >
            WhatsApp Now
          </a>
          <Link
            to="/contact"
            className="border border-accent/40 text-accent px-10 py-4 rounded-full font-medium text-sm tracking-wider uppercase hover:bg-accent hover:text-primary transition-all duration-300"
          >
            Send Enquiry
          </Link>
        </div>
      </AnimatedSection>
    </div>
  </section>
);

export default CTASection;
