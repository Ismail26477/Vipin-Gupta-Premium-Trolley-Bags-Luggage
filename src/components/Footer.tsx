import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";

const Footer = () => (
  <footer className="bg-foreground text-cream/70">
    <div className="container mx-auto px-4 py-16">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
        <div>
          <h3 className="text-2xl font-display font-bold text-cream mb-4">
            Vipin<span className="text-gold-gradient"> Gupta</span>
          </h3>
          <p className="text-sm leading-relaxed">
            Premium trolley bags crafted for the modern traveler. Where style meets endurance.
          </p>
        </div>
        <div>
          <h4 className="font-semibold text-cream mb-4 uppercase text-xs tracking-[0.2em]">Quick Links</h4>
          <div className="flex flex-col gap-2.5 text-sm">
            <Link to="/" className="hover:text-gold transition-colors">Home</Link>
            <Link to="/about" className="hover:text-gold transition-colors">About Us</Link>
            <Link to="/products" className="hover:text-gold transition-colors">Collection</Link>
            <Link to="/gallery" className="hover:text-gold transition-colors">Gallery</Link>
            <Link to="/contact" className="hover:text-gold transition-colors">Contact</Link>
          </div>
        </div>
        <div>
          <h4 className="font-semibold text-cream mb-4 uppercase text-xs tracking-[0.2em]">Collections</h4>
          <div className="flex flex-col gap-2.5 text-sm">
            <span>Travel Sets</span>
            <span>Cabin Luggage</span>
            <span>Check-in Bags</span>
            <span>Business</span>
            <span>Accessories</span>
          </div>
        </div>
        <div>
          <h4 className="font-semibold text-cream mb-4 uppercase text-xs tracking-[0.2em]">Contact</h4>
          <div className="flex flex-col gap-3.5 text-sm">
            <a href="tel:+919151749641" className="flex items-center gap-2.5 hover:text-gold transition-colors">
              <Phone className="w-4 h-4 text-gold" /> +91 91517 49641
            </a>
            <a href="mailto:sastab699@gmail.com" className="flex items-center gap-2.5 hover:text-gold transition-colors">
              <Mail className="w-4 h-4 text-gold" /> sastab699@gmail.com
            </a>
            <span className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-gold mt-0.5" /> Delhi Sadar Bazar, Thana Wali Gali, Pin Code – 110006
            </span>
          </div>
        </div>
      </div>
      <div className="border-t border-cream/10 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
        <span>© {new Date().getFullYear()} Vipin Gupta. All rights reserved.</span>
        <span className="text-cream/40 text-xs">Crafted with passion for premium travel</span>
      </div>
    </div>
  </footer>
);

export default Footer;
