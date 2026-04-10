import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Collection", path: "/products" },
  { label: "Gallery", path: "/gallery" },
  { label: "Contact", path: "/contact" },
];

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(total > 0 ? (window.scrollY / total) * 100 : 0);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <>
      <div className="scroll-progress" style={{ width: `${scrollProgress}%` }} />
      <header
        className={`fixed top-0 left-0 right-0 z-[9999] transition-all duration-500 ${
          scrolled || location.pathname.includes("product")
  ? "bg-[#0f172a] shadow-lg py-3 border-b border-gold/10"
  : "bg-transparent py-5"
        }`}
      >
        <div className="container mx-auto px-4 flex items-center justify-between">
          {/* Mobile: hamburger left */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden text-cream w-10 h-10 flex items-center justify-center"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          {/* Logo — centered on mobile */}
          <Link to="/" className="flex items-center gap-2 md:mr-auto">
            <span className="text-2xl font-display font-bold text-cream">
              Vipin<span className="text-gold-gradient"> Gupta</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-xs font-medium tracking-[0.15em] uppercase transition-colors duration-300 ${
                  location.pathname === link.path
                    ? "text-gold-light"
                    : scrolled
                    ? "text-cream/70 hover:text-gold-light"
                    : "text-cream/80 hover:text-gold-light"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop right */}
          <div className="hidden md:flex items-center gap-4 ml-8">
            <a
              href="tel:+919151749641"
              className="flex items-center gap-2 text-sm text-cream/70 hover:text-gold transition-colors duration-300"
            >
              <Phone className="w-4 h-4" />
              <span className="font-medium">+91 91517 49641</span>
            </a>
            <a
              href="https://wa.me/919151749641?text=Hi%2C%20I%27m%20interested%20in%20your%20luggage%20collection"
              target="_blank"
              rel="noopener noreferrer"
              className="gold-gradient text-primary px-5 py-2 rounded-full text-xs font-semibold tracking-wider uppercase hover:opacity-90 transition-opacity"
            >
              Enquire Now
            </a>
          </div>

          {/* Mobile: call button right */}
          <a
            href="tel:+919151749641"
            className="md:hidden w-10 h-10 rounded-full bg-gold/20 border border-gold/30 flex items-center justify-center"
            aria-label="Call us"
          >
            <Phone className="w-4 h-4 text-gold-light" />
          </a>
        </div>

        {/* Mobile menu — slide from left */}
        <AnimatePresence>
          {mobileOpen && (
            <>
              <motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  exit={{ opacity: 0 }}
  className="fixed inset-0 bg-black/40 z-[9998] md:hidden"
  onClick={() => setMobileOpen(false)}
/>
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: 0 }}
                exit={{ x: "-100%" }}
                transition={{ type: "spring", damping: 30, stiffness: 300 }}
className={`fixed top-0 left-0 bottom-0 w-72 z-[9999] md:hidden flex flex-col 
  ${scrolled ? "bg-[#0f172a]" : "bg-[#0f172a]"}`}
                >
                <div className="flex items-center justify-between p-5 border-b border-cream/10">
                  <span className="text-xl font-display font-bold text-cream">
                    Vipin<span className="text-gold-gradient"> Gupta</span>
                  </span>
                  <button onClick={() => setMobileOpen(false)} className="text-cream/70" aria-label="Close menu">
                    <X className="w-6 h-6" />
                  </button>
                </div>
                <nav className="flex-1 p-5 flex flex-col gap-2">
                  {navLinks.map((link) => (
                    <Link
                      key={link.path}
                      to={link.path}
                      className={`text-lg font-medium py-3 px-4 rounded-xl transition-all ${
                        location.pathname === link.path
                          ? "text-gold-light bg-cream/5"
                          : "text-cream/70 hover:text-cream hover:bg-cream/5"
                      }`}
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>
                <div className="p-5 border-t border-cream/10">
                  <a
                    href="https://wa.me/919151749641?text=Hi%2C%20I%27m%20interested%20in%20your%20luggage%20collection"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="gold-gradient text-primary px-5 py-3 rounded-full text-center font-semibold block text-sm"
                  >
                    WhatsApp Now
                  </a>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};

export default Header;
