import AnimatedSection from "@/components/AnimatedSection";
import { Feather, Shield, Palette, BadgeCheck, RotateCcw } from "lucide-react";

const features = [
  { icon: Feather, title: "Ultra Lightweight", desc: "Effortless to carry" },
  { icon: Shield, title: "Scratch Resistant", desc: "Premium hard-shell" },
  { icon: Palette, title: "Elegant Design", desc: "Contemporary aesthetics" },
  { icon: BadgeCheck, title: "5 Year Warranty", desc: "Complete peace of mind" },
  { icon: RotateCcw, title: "360° Wheels", desc: "Silent smooth glide" },
];

const FeaturesSection = () => (
  <section className="py-16 bg-background">
    <div className="container mx-auto px-4">
      <AnimatedSection className="text-center mb-12">
        <span className="text-accent text-xs font-semibold tracking-[0.3em] uppercase">Why Choose Us</span>
        <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mt-3">Crafted for Excellence</h2>
      </AnimatedSection>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
        {features.map((f, i) => (
          <AnimatedSection key={f.title} delay={i * 0.08} className="text-center group">
            <div className="w-20 h-20 mx-auto mb-5 rounded-2xl bg-accent/8 border border-champagne flex items-center justify-center group-hover:bg-accent/15 transition-colors duration-500">
              <f.icon className="w-8 h-8 text-accent" />
            </div>
            <h3 className="font-semibold text-foreground text-sm mb-1">{f.title}</h3>
            <p className="text-muted-foreground text-xs">{f.desc}</p>
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);

export default FeaturesSection;
