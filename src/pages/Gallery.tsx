import { useState } from "react";
import AnimatedSection from "@/components/AnimatedSection";
import { X } from "lucide-react";
import productPink from "@/assets/product-pink-set.png";
import productBeige from "@/assets/product-beige-set.png";
import productRose from "@/assets/product-rose-set.png";
import productWhite from "@/assets/product-white-set.png";
import productTeal from "@/assets/product-teal-set.png";
import product1 from "@/assets/product-1.jpg";
import product2 from "@/assets/product-2.jpg";
import product3 from "@/assets/product-3.jpg";
import heroImg from "@/assets/hero-luggage.jpg";
import lifestyleImg from "@/assets/lifestyle-travel.jpg";

const images = [
  { src: productPink, category: "Product" },
  { src: productBeige, category: "Product" },
  { src: productRose, category: "Product" },
  { src: productWhite, category: "Product" },
  { src: productTeal, category: "Lifestyle" },
  { src: heroImg, category: "Lifestyle" },
  { src: lifestyleImg, category: "Lifestyle" },
  { src: product1, category: "Product" },
  { src: product2, category: "Product" },
  { src: product3, category: "Product" },
];

const cats = ["All", "Product", "Lifestyle"];

const Gallery = () => {
  const [cat, setCat] = useState("All");
  const [lightbox, setLightbox] = useState<string | null>(null);

  const filtered = cat === "All" ? images : images.filter((i) => i.category === cat);

  return (
    <main>
      <section className="relative pt-36 pb-16 overflow-hidden">
        <div className="absolute inset-0 navy-gradient" />
        <div className="relative container mx-auto px-4 text-center">
          <AnimatedSection>
            <span className="text-gold-light text-xs font-semibold tracking-[0.3em] uppercase">Visual Showcase</span>
            <h1 className="text-4xl md:text-6xl font-display font-bold text-cream mt-3">Gallery</h1>
          </AnimatedSection>
        </div>
      </section>

      <section className="py-12 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex justify-center gap-3 mb-10">
            {cats.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`px-6 py-2 rounded-full text-xs font-medium tracking-wider uppercase transition-all duration-300 ${
                  cat === c ? "bg-foreground text-background" : "bg-muted text-muted-foreground hover:bg-champagne"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
            {filtered.map((img, i) => (
              <AnimatedSection key={i} delay={i * 0.04}>
                <button onClick={() => setLightbox(img.src)} className="block w-full overflow-hidden rounded-2xl group elegant-border">
                  <img
                    src={img.src}
                    alt="Gallery"
                    loading="lazy"
                    className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </button>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {lightbox && (
        <div className="fixed inset-0 z-[60] bg-foreground/95 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setLightbox(null)}>
          <button className="absolute top-6 right-6 text-cream/70 hover:text-cream transition-colors" onClick={() => setLightbox(null)} aria-label="Close">
            <X className="w-8 h-8" />
          </button>
          <img src={lightbox} alt="Preview" className="max-w-full max-h-[90vh] object-contain rounded-2xl" />
        </div>
      )}
    </main>
  );
};

export default Gallery;
