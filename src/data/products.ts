import productPink from "@/assets/product-pink-set.png";
import productBeige from "@/assets/product-beige-set.png";
import productRose from "@/assets/product-rose-set.png";
import productWhite from "@/assets/product-white-set.png";
import productTeal from "@/assets/product-teal-set.png";
import product1 from "@/assets/product-1.jpg";
import product2 from "@/assets/product-2.jpg";
import product3 from "@/assets/product-3.jpg";
import product4 from "@/assets/product-4.jpg";
import product5 from "@/assets/product-5.jpg";
import product6 from "@/assets/product-6.jpg";

export interface Product {
  id: string;
  name: string;
  description: string;
  price: string;
  image: string;
  size: "Small" | "Medium" | "Large";
  color: string;
  category: string;
}

export const products: Product[] = [
  {
    id: "1",
    name: "Wave Luxe Set — Fuchsia",
    description: "Elegant wave-textured hard-shell set with rose-gold hardware. Includes cabin bag, medium & large trolley, plus vanity case.",
    price: "₹12,999",
    image: productPink,
    size: "Large",
    color: "Pink",
    category: "Travel Sets",
  },
  {
    id: "2",
    name: "Wave Luxe Set — Champagne",
    description: "Sophisticated champagne-toned hard-shell set with wave pattern and rose-gold accents. Complete 4-piece travel collection.",
    price: "₹12,999",
    image: productBeige,
    size: "Large",
    color: "Beige",
    category: "Travel Sets",
  },
  {
    id: "3",
    name: "Armour X Set — Blush",
    description: "Geometric X-pattern reinforced polycarbonate set in soft blush pink. Built for durability with sleek modern design.",
    price: "₹11,499",
    image: productRose,
    size: "Large",
    color: "Pink",
    category: "Travel Sets",
  },
  {
    id: "4",
    name: "Fashion Pro Set — Arctic White",
    description: "Clean, glossy white hard-shell set with smooth glider wheels and 2-year warranty. Ultra-strong PP material.",
    price: "₹10,999",
    image: productWhite,
    size: "Large",
    color: "White",
    category: "Travel Sets",
  },
  {
    id: "5",
    name: "Chevron Elite Set — Teal",
    description: "Vibrant teal chevron-patterned set in 100% polypropylene. Includes all sizes plus travel pouch. Premium spinner wheels.",
    price: "₹13,499",
    image: productTeal,
    size: "Large",
    color: "Teal",
    category: "Travel Sets",
  },
  {
    id: "6",
    name: "Navigator Pro",
    description: "Hard-shell polycarbonate cabin bag with TSA lock and 360° spinner wheels. Perfect for short business trips.",
    price: "₹4,999",
    image: product1,
    size: "Small",
    color: "Navy",
    category: "Cabin",
  },
  {
    id: "7",
    name: "Titan Shield",
    description: "Ultra-lightweight expandable check-in trolley with anti-scratch finish. Ideal for family holidays.",
    price: "₹7,499",
    image: product2,
    size: "Medium",
    color: "Grey",
    category: "Check-in",
  },
  {
    id: "8",
    name: "Stealth Elite",
    description: "Premium soft-shell bag with multiple compartments and gold-accent zippers. Sleek and functional.",
    price: "₹5,999",
    image: product3,
    size: "Small",
    color: "Black",
    category: "Cabin",
  },
  {
    id: "9",
    name: "Ruby Voyager",
    description: "Stylish hard-shell trolley with ergonomic handle and corner guards. A bold travel companion.",
    price: "₹6,499",
    image: product4,
    size: "Medium",
    color: "Red",
    category: "Check-in",
  },
  {
    id: "10",
    name: "Executive Roller",
    description: "Business-class compact trolley with laptop compartment and smooth wheels. Built for the modern professional.",
    price: "₹8,999",
    image: product5,
    size: "Small",
    color: "Navy",
    category: "Business",
  },
  {
    id: "11",
    name: "Grand Explorer",
    description: "Extra-large family trolley with reinforced corners and premium handles. For those who pack big.",
    price: "₹9,999",
    image: product6,
    size: "Large",
    color: "Gold",
    category: "Check-in",
  },
  {
    id: "12",
    name: "Metro Glide — Silver",
    description: "Sleek silver cabin trolley with silent spinner wheels and scratch-proof shell. Urban travel essential.",
    price: "₹5,499",
    image: product2,
    size: "Small",
    color: "Silver",
    category: "Cabin",
  },
  {
    id: "13",
    name: "Royal Classic — Burgundy",
    description: "Rich burgundy hard-shell with vintage-inspired accents. Spacious interior with smart organizers.",
    price: "₹8,499",
    image: product4,
    size: "Large",
    color: "Red",
    category: "Check-in",
  },
  {
    id: "14",
    name: "Nomad Pro — Olive",
    description: "Rugged soft-shell trolley with water-resistant coating. Built for adventure travelers.",
    price: "₹6,999",
    image: product3,
    size: "Medium",
    color: "Green",
    category: "Check-in",
  },
  {
    id: "15",
    name: "Luxe Carry-On — Rose Gold",
    description: "Compact rose-gold cabin bag with premium TSA lock and telescopic handle. Elegant travel companion.",
    price: "₹5,299",
    image: productRose,
    size: "Small",
    color: "Pink",
    category: "Cabin",
  },
];
