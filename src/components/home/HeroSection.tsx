import { useState, useEffect, useCallback, useRef } from "react";
import { motion } from "framer-motion";
import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-luggage.jpg";
import productPink from "@/assets/product-pink-set.png";
import productBeige from "@/assets/product-beige-set.png";
import productTeal from "@/assets/product-teal-set.png";
import lifestyleImage from "@/assets/lifestyle-travel.jpg";

const slides = [
  { image: heroImage, alt: "Premium luggage collection" },
  { image: productPink, alt: "Wave Luxe Fuchsia set" },
  { image: productBeige, alt: "Wave Luxe Champagne set" },
  { image: productTeal, alt: "Chevron Elite Teal set" },
  { image: lifestyleImage, alt: "Travel lifestyle" },
];

const HeroSection = () => {
  const [current, setCurrent] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const touchStart = useRef(0);

  const goTo = useCallback(
    (index: number) => {
      if (isTransitioning) return;
      setIsTransitioning(true);
      setCurrent(index);
      setTimeout(() => setIsTransitioning(false), 800);
    },
    [isTransitioning]
  );

  const next = useCallback(() => goTo((current + 1) % slides.length), [current, goTo]);
  const prev = useCallback(() => goTo((current - 1 + slides.length) % slides.length), [current, goTo]);

  useEffect(() => {
    const timer = setInterval(next, 3000);
    return () => clearInterval(timer);
  }, [next]);

  const onTouchStart = (e: React.TouchEvent) => { touchStart.current = e.touches[0].clientX; };
  const onTouchEnd = (e: React.TouchEvent) => {
    const diff = touchStart.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) diff > 0 ? next() : prev();
  };

  return (
    <section
      className="relative h-screen flex items-center justify-center overflow-hidden"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {/* Slide-based slider */}
      <div className="absolute inset-0">
        <div
          className="flex h-full"
          style={{
            width: `${slides.length * 100}%`,
            transform: `translateX(-${(current * 100) / slides.length}%)`,
            transition: "transform 800ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          {slides.map((slide, i) => (
            <div key={i} className="relative h-full" style={{ width: `${100 / slides.length}%` }}>
              <img
                src={slide.image}
                alt={slide.alt}
                className="w-full h-full object-cover"
                loading={i === 0 ? "eager" : "lazy"}
              />
            </div>
          ))}
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-foreground/50 via-foreground/30 to-foreground/70" />
      </div>

      {/* Arrows */}
      <button
        onClick={prev}
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 w-10 h-10 md:w-12 md:h-12 rounded-full bg-cream/10 backdrop-blur-sm border border-cream/20 flex items-center justify-center text-cream/70 hover:bg-cream/20 transition-all"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={next}
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-20 w-10 h-10 md:w-12 md:h-12 rounded-full bg-cream/10 backdrop-blur-sm border border-cream/20 flex items-center justify-center text-cream/70 hover:bg-cream/20 transition-all"
        aria-label="Next slide"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-32">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl mx-auto text-center"
        >
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="inline-block text-gold-light text-xs font-semibold tracking-[0.3em] uppercase mb-6"
          >
            Premium Luggage Collection
          </motion.span>
          <h1 className="text-4xl md:text-7xl lg:text-8xl font-display font-bold text-cream leading-[1.05] mb-6">
            Crafted for<br />
            <span className="italic font-normal text-gold-light">Journeys</span> That Matter
          </h1>
          <p className="text-cream/60 text-base md:text-xl mb-10 max-w-lg mx-auto font-light leading-relaxed">
            Discover handcrafted trolley bags that blend premium durability with timeless elegance.
          </p>
          <div className="flex flex-col sm:flex-row sm:flex-wrap justify-center gap-3 sm:gap-4">
            <Link
              to="/products"
              className="gold-gradient text-primary px-10 py-4 rounded-full font-semibold text-sm tracking-wider uppercase hover:opacity-90 transition-opacity w-full sm:w-auto text-center"
            >
              Explore Collection
            </Link>
            <a
              href="https://wa.me/919151749641?text=Hi%2C%20I%27m%20interested%20in%20your%20luggage%20collection"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-cream/30 text-cream px-10 py-4 rounded-full font-medium text-sm tracking-wider uppercase hover:bg-cream/10 transition-all w-full sm:w-auto text-center"
            >
              WhatsApp Now
            </a>
          </div>
        </motion.div>
      </div>

      {/* Dots */}
      <div className="absolute bottom-20 left-1/2 -translate-x-1/2 z-10 flex gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              i === current ? "bg-gold w-6" : "bg-cream/30 hover:bg-cream/50"
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2.5, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <ChevronDown className="w-6 h-6 text-cream/40" />
      </motion.div>
    </section>
  );
};

export default HeroSection;
