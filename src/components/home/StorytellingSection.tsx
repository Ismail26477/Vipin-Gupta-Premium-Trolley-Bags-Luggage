import AnimatedSection from "@/components/AnimatedSection";
import productPink from "@/assets/product-pink-set.png";
import productBeige from "@/assets/product-beige-set.png";

const stories = [
  {
    tag: "Durability",
    title: "Engineered to Endure",
    desc: "Every VoyageLuxe bag undergoes rigorous impact testing, ensuring it withstands the demands of modern travel. Premium polycarbonate shells, reinforced corners, and scratch-resistant finishes mean your luggage arrives looking as good as the day you bought it.",
    image: productPink,
    reverse: false,
  },
  {
    tag: "Design",
    title: "Designed for Elegance",
    desc: "Our design philosophy blends contemporary aesthetics with functional luxury. From wave-textured shells to rose-gold hardware, every detail is meticulously crafted to make a statement at any airport or hotel lobby.",
    image: productBeige,
    reverse: true,
  },
];

const StorytellingSection = () => (
  <section className="py-24 bg-background">
    <div className="container mx-auto px-4">
      {stories.map((story, i) => (
        <div
          key={story.title}
          className={`grid md:grid-cols-2 gap-12 lg:gap-20 items-center ${i > 0 ? "mt-24" : ""} ${
            story.reverse ? "md:direction-rtl" : ""
          }`}
        >
          <AnimatedSection className={story.reverse ? "md:order-2" : ""}>
            <div className="rounded-2xl overflow-hidden luxury-shadow">
              <img
                src={story.image}
                alt={story.title}
                loading="lazy"
                className="w-full aspect-[4/5] object-cover"
              />
            </div>
          </AnimatedSection>
          <AnimatedSection delay={0.2} className={story.reverse ? "md:order-1" : ""}>
            <span className="text-accent text-xs font-semibold tracking-[0.3em] uppercase">{story.tag}</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mt-3 mb-6 leading-tight">
              {story.title}
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed font-light">{story.desc}</p>
          </AnimatedSection>
        </div>
      ))}
    </div>
  </section>
);

export default StorytellingSection;
