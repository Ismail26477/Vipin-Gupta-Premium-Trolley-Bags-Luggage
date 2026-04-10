import { useState } from "react";
import AnimatedSection from "@/components/AnimatedSection";
import { Phone, MessageCircle, Mail } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const ContactSection = () => {
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { name, phone, message } = form;
    if (!name.trim() || !phone.trim() || !message.trim()) {
      toast({ title: "Please fill all required fields", variant: "destructive" });
      return;
    }
    const waMsg = encodeURIComponent(`Hi, I'm ${name.trim()}. ${message.trim()} (Phone: ${phone.trim()})`);
    window.open(`https://wa.me/919151749641?text=${waMsg}`, "_blank");
    toast({ title: "Redirecting to WhatsApp..." });
    setForm({ name: "", phone: "", email: "", message: "" });
  };

  return (
    <section className="py-16 bg-background" id="contact">
      <div className="container mx-auto px-4 grid md:grid-cols-2 gap-16">
        <AnimatedSection>
          <span className="text-accent text-xs font-semibold tracking-[0.3em] uppercase">Get In Touch</span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mt-3 mb-8">Contact Us</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input type="text" placeholder="Your Name *" maxLength={100} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-5 py-4 rounded-xl border border-border bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-accent/30 transition-shadow font-light" />
            <input type="tel" placeholder="Phone Number *" maxLength={20} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full px-5 py-4 rounded-xl border border-border bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-accent/30 transition-shadow font-light" />
            <input type="email" placeholder="Email (optional)" maxLength={100} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full px-5 py-4 rounded-xl border border-border bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-accent/30 transition-shadow font-light" />
            <textarea placeholder="Your Message *" maxLength={1000} rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="w-full px-5 py-4 rounded-xl border border-border bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-accent/30 resize-none transition-shadow font-light" />
            <button type="submit" className="gold-gradient text-primary px-10 py-4 rounded-full font-semibold text-sm tracking-wider uppercase hover:opacity-90 transition-opacity w-full md:w-auto">
              Send via WhatsApp
            </button>
          </form>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <div className="space-y-6 mb-10 md:mt-16">
            <a href="tel:+919151749641" className="flex items-center gap-4 group">
              <div className="w-14 h-14 rounded-2xl bg-accent/8 border border-champagne flex items-center justify-center">
                <Phone className="w-5 h-5 text-accent" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider">Call Us</p>
                <p className="font-semibold text-foreground group-hover:text-accent transition-colors">+91 91517 49641</p>
              </div>
            </a>
            <a href="https://wa.me/919151749641?text=Hi%2C%20I%27m%20interested%20in%20your%20luggage%20collection" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group">
              <div className="w-14 h-14 rounded-2xl bg-accent/8 border border-champagne flex items-center justify-center">
                <MessageCircle className="w-5 h-5 text-accent" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider">WhatsApp</p>
                <p className="font-semibold text-foreground group-hover:text-accent transition-colors">Chat with us</p>
              </div>
            </a>
            <a href="mailto:sastab699@gmail.com" className="flex items-center gap-4 group">
              <div className="w-14 h-14 rounded-2xl bg-accent/8 border border-champagne flex items-center justify-center">
                <Mail className="w-5 h-5 text-accent" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider">Email</p>
                <p className="font-semibold text-foreground group-hover:text-accent transition-colors">sastab699@gmail.com</p>
              </div>
            </a>
          </div>
          <div className="rounded-2xl overflow-hidden elegant-border soft-shadow">
            <iframe
              title="Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3501.5!2d77.2273!3d28.6563!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd00b0e23b0d%3A0x5e3b1e0e0e0e0e0e!2sSadar%20Bazaar%2C%20Delhi!5e0!3m2!1sen!2sin!4v1690000000000!5m2!1sen!2sin"
              width="100%"
              height="260"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default ContactSection;
