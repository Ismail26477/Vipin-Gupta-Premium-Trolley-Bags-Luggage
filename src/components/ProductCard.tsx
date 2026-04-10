import { Product } from "@/data/products";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

interface Props {
  product: Product;
}

const ProductCard = ({ product }: Props) => (
  <Link to={`/products/${product.id}`}>
    <motion.div
      whileHover={{ y: -6 }}
      className="group bg-card rounded-2xl overflow-hidden soft-shadow elegant-border hover:shadow-xl transition-all duration-500"
    >
      <div className="relative overflow-hidden aspect-[4/5] bg-muted">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          width={800}
          height={1000}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-end justify-center pb-8">
          <span className="gold-gradient text-primary px-8 py-3 rounded-full font-semibold text-sm tracking-wide opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
            View Details
          </span>
        </div>
      </div>
      <div className="p-6">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-display text-lg font-semibold text-foreground leading-tight">{product.name}</h3>
          <span className="text-accent font-bold text-lg ml-3 whitespace-nowrap">{product.price}</span>
        </div>
        <p className="text-muted-foreground text-sm leading-relaxed mb-3">{product.description}</p>
        <div className="flex gap-2">
          <span className="text-xs bg-muted text-muted-foreground px-3 py-1 rounded-full">{product.size}</span>
          <span className="text-xs bg-muted text-muted-foreground px-3 py-1 rounded-full">{product.color}</span>
          <span className="text-xs bg-accent/10 text-accent px-3 py-1 rounded-full">{product.category}</span>
        </div>
      </div>
    </motion.div>
  </Link>
);

export default ProductCard;
