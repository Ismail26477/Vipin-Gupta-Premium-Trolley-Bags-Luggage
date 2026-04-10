const brands = ["Samsonite", "American Tourister", "Safari", "Skybags", "Aristocrat", "VIP", "Wildcraft", "Carlton"];

const BrandSlider = () => (
  <section className="py-8 bg-muted/50 overflow-hidden border-y border-champagne/30">
    <div className="flex animate-scroll-left">
      {[...brands, ...brands].map((brand, i) => (
        <span
          key={i}
          className="flex-shrink-0 px-10 text-muted-foreground/40 font-medium text-sm uppercase tracking-[0.2em] whitespace-nowrap transition-colors duration-300 hover:text-accent cursor-default grayscale hover:grayscale-0"
        >
          {brand}
        </span>
      ))}
    </div>
  </section>
);

export default BrandSlider;
