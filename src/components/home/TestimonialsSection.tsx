import { useState, useEffect, useCallback, useRef } from "react";
import AnimatedSection from "@/components/AnimatedSection";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  { name: "Priya S.", text: "Absolutely love my Wave Luxe set! The rose-gold hardware is stunning and the build quality is exceptional.", rating: 5 },
  { name: "Rahul M.", text: "Best investment for frequent travel. The Chevron Elite has survived dozens of flights flawlessly.", rating: 5 },
  { name: "Ananya K.", text: "The design is stunning — I get compliments at every airport. My go-to brand now.", rating: 5 },
  { name: "Vikram P.", text: "Switched from Samsonite and I'm impressed. The quality-to-price ratio is unbeatable.", rating: 5 },
  { name: "Meera J.", text: "The 360° wheels are incredibly smooth. Best luggage I've ever owned for international travel.", rating: 5 },
  { name: "Arjun D.", text: "Bought the Arctic White set for my honeymoon. Looked brand new even after 3 weeks of travel!", rating: 5 },
  { name: "Sneha R.", text: "Customer service is top-notch. They replaced a damaged wheel within 24 hours. Amazing warranty support!", rating: 5 },
  { name: "Karthik N.", text: "The TSA lock system and smart compartments make packing so much easier. Thoughtful design.", rating: 4 },
  { name: "Divya L.", text: "Gifted the Blush set to my mom — she absolutely loves it. Premium feel without the premium price tag.", rating: 5 },
  { name: "Amit S.", text: "I travel 200+ days a year and this has been my most reliable companion. Highly recommend!", rating: 5 },
  { name: "Pooja T.", text: "The scratch-resistant finish is real — my bag still looks new after a year of heavy use.", rating: 5 },
  { name: "Rohan G.", text: "Elegant design and incredibly lightweight. Perfect for both business and leisure travel.", rating: 5 },
];

const TestimonialsSection = () => {
  const [page, setPage] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const touchStart = useRef(0);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const perPage = isMobile ? 1 : 3;
  const totalPages = Math.ceil(testimonials.length / perPage);

  const next = useCallback(() => setPage((p) => (p + 1) % totalPages), [totalPages]);
  const prev = useCallback(() => setPage((p) => (p - 1 + totalPages) % totalPages), [totalPages]);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  // Reset page if totalPages changes
  useEffect(() => {
    setPage(0);
  }, [totalPages]);

  const onTouchStart = (e: React.TouchEvent) => { touchStart.current = e.touches[0].clientX; };
  const onTouchEnd = (e: React.TouchEvent) => {
    const diff = touchStart.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) diff > 0 ? next() : prev();
  };

  return (
    <section className="py-16 warm-gradient">
      <div className="container mx-auto px-4">
        <AnimatedSection className="text-center mb-12">
          <span className="text-accent text-xs font-semibold tracking-[0.3em] uppercase">Testimonials</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mt-3">What Our Travelers Say</h2>
        </AnimatedSection>

        <div
          className="relative overflow-hidden"
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <div
            className="flex"
            style={{
              width: `${totalPages * 100}%`,
              transform: `translateX(-${(page * 100) / totalPages}%)`,
              transition: "transform 600ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            {Array.from({ length: totalPages }).map((_, pageIdx) => (
              <div
                key={pageIdx}
                className={`grid gap-8 ${isMobile ? "grid-cols-1" : "grid-cols-3"}`}
                style={{ width: `${100 / totalPages}%`, flexShrink: 0, padding: "0 4px" }}
              >
                {testimonials.slice(pageIdx * perPage, pageIdx * perPage + perPage).map((t) => (
                  <div key={t.name} className="glass-card rounded-2xl p-8 h-full">
                    <div className="flex gap-1 mb-5">
                      {Array.from({ length: t.rating }).map((_, j) => (
                        <Star key={j} className="w-4 h-4 fill-accent text-accent" />
                      ))}
                    </div>
                    <p className="text-muted-foreground mb-6 leading-relaxed font-light text-[15px]">"{t.text}"</p>
                    <div className="border-t border-border/50 pt-4">
                      <span className="font-semibold text-foreground text-sm">{t.name}</span>
                      <p className="text-muted-foreground text-xs mt-0.5">Verified Buyer</p>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-10">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:bg-foreground hover:text-background transition-all"
              aria-label="Previous reviews"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <div className="flex gap-2">
              {Array.from({ length: totalPages }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setPage(i)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    i === page ? "bg-accent w-6" : "bg-border hover:bg-muted-foreground"
                  }`}
                  aria-label={`Page ${i + 1}`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:bg-foreground hover:text-background transition-all"
              aria-label="Next reviews"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
