import AnimatedSection from "@/components/AnimatedSection";
import productTeal from "@/assets/product-teal-set.png";
import { Award, Globe, Heart, Users } from "lucide-react";

const values = [
  { icon: Award, title: "Quality First", desc: "Every bag undergoes rigorous quality testing to ensure it meets our premium standards." },
  { icon: Globe, title: "Global Standards", desc: "We follow international manufacturing standards for materials and craftsmanship." },
  { icon: Heart, title: "Customer Care", desc: "Our dedicated support team ensures your complete satisfaction at every step." },
  { icon: Users, title: "Community", desc: "Join thousands of travelers who trust Vipin Gupta for their journeys worldwide." },
];

const About = () => (
  <main>
    <section className="relative pt-36 pb-20 overflow-hidden">
      <div className="absolute inset-0 navy-gradient" />
      <div className="relative container mx-auto px-4">
        <AnimatedSection className="text-center max-w-3xl mx-auto">
          <span className="text-gold-light text-xs font-semibold tracking-[0.3em] uppercase">Our Story</span>
          <h1 className="text-4xl md:text-6xl font-display font-bold text-cream mt-3 mb-6">About Vipin Gupta</h1>
          <p className="text-cream/60 text-lg leading-relaxed font-light">
            Founded with a passion for premium travel accessories, Vipin Gupta has been crafting exceptional trolley bags that combine luxury, durability, and modern design since 2019.
          </p>
        </AnimatedSection>
      </div>
    </section>

    <section className="py-16 bg-background">
      <div className="container mx-auto px-4 grid md:grid-cols-2 gap-16 items-center">
        <AnimatedSection>
          <div className="rounded-2xl overflow-hidden luxury-shadow">
            <img src={productTeal} alt="Our collection" loading="lazy" className="w-full aspect-[4/5] object-cover" />
          </div>
        </AnimatedSection>
        <AnimatedSection delay={0.2}>
          <span className="text-accent text-xs font-semibold tracking-[0.3em] uppercase">Our Mission</span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mt-3 mb-6 leading-tight">Crafting the Future of Travel</h2>
          <p className="text-muted-foreground leading-relaxed mb-4 font-light text-[15px]">
            At Vipin Gupta, we believe every journey should begin with confidence. Our team of designers and engineers work tirelessly to create trolley bags that don't just carry your belongings — they elevate your entire travel experience.
          </p>
          <p className="text-muted-foreground leading-relaxed font-light text-[15px]">
            Using only the finest materials — from aerospace-grade polycarbonate to premium YKK zippers — we ensure each product meets the highest standards of quality and craftsmanship.
          </p>
        </AnimatedSection>
      </div>
    </section>

    <section className="py-16 warm-gradient">
      <div className="container mx-auto px-4">
        <AnimatedSection className="text-center mb-14">
          <span className="text-accent text-xs font-semibold tracking-[0.3em] uppercase">Our Values</span>
          <h2 className="text-4xl font-display font-bold text-foreground mt-3">What Drives Us</h2>
        </AnimatedSection>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((v, i) => (
            <AnimatedSection key={v.title} delay={i * 0.1}>
              <div className="bg-card rounded-2xl p-8 text-center soft-shadow elegant-border hover:shadow-lg transition-all duration-500">
                <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-accent/8 border border-champagne flex items-center justify-center">
                  <v.icon className="w-7 h-7 text-accent" />
                </div>
                <h3 className="font-display text-lg font-semibold text-foreground mb-2">{v.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed font-light">{v.desc}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  </main>
);

export default About;
