import AnimatedSection from "@/components/AnimatedSection";
import CountUp from "@/components/CountUp";

const stats = [
  { value: 10000, suffix: "+", label: "Happy Travelers" },
  { value: 500, suffix: "+", label: "Products Sold" },
  { value: 5, suffix: " Years", label: "Warranty" },
  { value: 100, suffix: "%", label: "Satisfaction" },
];

const StatsSection = () => (
  <section className="py-14 navy-gradient">
    <div className="container mx-auto px-4">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map((s, i) => (
          <AnimatedSection key={s.label} delay={i * 0.1} className="text-center">
            <div className="text-4xl md:text-5xl font-display font-bold text-gold mb-2">
              <CountUp end={s.value} suffix={s.suffix} />
            </div>
            <p className="text-cream/50 text-xs uppercase tracking-[0.2em]">{s.label}</p>
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);

export default StatsSection;
