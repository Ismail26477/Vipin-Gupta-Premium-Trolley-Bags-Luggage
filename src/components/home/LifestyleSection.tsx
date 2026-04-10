import AnimatedSection from "@/components/AnimatedSection";
import lifestyleImage from "@/assets/lifestyle-travel.jpg";

const LifestyleSection = () => (
  <section className="relative h-[55vh] overflow-hidden">
    <img src={lifestyleImage} alt="Travel lifestyle" loading="lazy" width={1920} height={1080} className="w-full h-full object-cover" />
    <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-foreground/30 to-transparent flex items-end justify-center pb-16">
      <AnimatedSection className="text-center max-w-xl px-4">
        <h2 className="text-4xl md:text-5xl font-display font-bold text-cream mb-3">Your Journey, Elevated</h2>
        <p className="text-cream/60 font-light text-lg">Experience the perfect blend of luxury and functionality</p>
      </AnimatedSection>
    </div>
  </section>
);

export default LifestyleSection;
