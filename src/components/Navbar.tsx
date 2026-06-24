import { useState, useEffect } from "react";
import { Phone, MessageCircle, Menu, X, Sparkles, Star } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const whatsappUrl = "https://wa.me/92222720286?text=Hello%20MahRose%20Beauty%20Parlour%2C%20I%20would%20like%20to%20book%20an%20appointment.";

  return (
    <nav
      id="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#FFF7FA]/90 backdrop-blur-md shadow-md py-3 border-b border-[#F1D7E3]"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group" id="logo-link">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#D96A9A] to-[#C8899B] flex items-center justify-center text-white shadow-md relative overflow-hidden">
              <Sparkles className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
              <div className="absolute inset-0 bg-white/20 transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            </div>
            <div>
              <span className="font-serif text-xl sm:text-2xl font-semibold tracking-wider text-[#2C2C2C] block leading-none">
                Mah<span className="text-[#D96A9A]">Rose</span>
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#6F6F6F] block font-medium">
                Luxury Salon & Bridal Studio
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-8">
            <a href="#about" className="text-[#2C2C2C] hover:text-[#D96A9A] font-medium text-sm tracking-wide transition-colors">About</a>
            <a href="#services" className="text-[#2C2C2C] hover:text-[#D96A9A] font-medium text-sm tracking-wide transition-colors">Services</a>
            <a href="#bridal" className="text-[#2C2C2C] hover:text-[#D96A9A] font-medium text-sm tracking-wide transition-colors">Bridal Experience</a>
            <a href="#why-choose-us" className="text-[#2C2C2C] hover:text-[#D96A9A] font-medium text-sm tracking-wide transition-colors">Why Choose Us</a>
            <a href="#testimonials" className="text-[#2C2C2C] hover:text-[#D96A9A] font-medium text-sm tracking-wide transition-colors">Reviews</a>
            <a href="#contact" className="text-[#2C2C2C] hover:text-[#D96A9A] font-medium text-sm tracking-wide transition-colors">Contact</a>
          </div>

          {/* Desktop Call to Actions */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="tel:+92222720286"
              className="flex items-center gap-2 text-[#2C2C2C] hover:text-[#D96A9A] font-semibold text-sm transition-colors px-3 py-2 rounded-lg"
              id="phone-call-desktop"
            >
              <Phone className="w-4 h-4 text-[#C8899B]" />
              <span>+92 222 720286</span>
            </a>
            
            <a
              href={whatsappUrl}
              target="_blank"
              referrerPolicy="no-referrer"
              className="flex items-center gap-2 bg-[#D96A9A] hover:bg-[#c55d89] text-white px-5 py-2.5 rounded-full text-sm font-semibold tracking-wide shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-0.5"
              id="whatsapp-btn-desktop"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>Book Appointment</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center gap-2">
            <a
              href="tel:+92222720286"
              className="p-2 rounded-full bg-[#FCECF3] text-[#D96A9A] hover:bg-[#F1D7E3] transition-colors"
              aria-label="Call salon"
              id="phone-call-mobile-icon"
            >
              <Phone className="w-4 h-4" />
            </a>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-[#2C2C2C] hover:text-[#D96A9A] transition-colors"
              aria-label="Toggle menu"
              id="mobile-menu-toggle"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm lg:hidden" onClick={() => setIsOpen(false)} />
      )}

      {/* Mobile Drawer Menu */}
      <div
        className={`fixed top-0 right-0 bottom-0 z-50 w-3/4 max-w-sm bg-[#FFF7FA] border-l border-[#F1D7E3] p-6 shadow-2xl transition-transform duration-300 ease-in-out lg:hidden transform ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#D96A9A] to-[#C8899B] flex items-center justify-center text-white">
              <Sparkles className="w-4 h-4" />
            </div>
            <span className="font-serif text-lg font-bold text-[#2C2C2C]">MahRose</span>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="p-2 text-[#2C2C2C] hover:text-[#D96A9A] transition-colors"
            id="mobile-menu-close"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="flex flex-col gap-6 mb-8">
          <a
            href="#about"
            onClick={() => setIsOpen(false)}
            className="text-base font-semibold text-[#2C2C2C] hover:text-[#D96A9A] transition-colors"
          >
            About Us
          </a>
          <a
            href="#services"
            onClick={() => setIsOpen(false)}
            className="text-base font-semibold text-[#2C2C2C] hover:text-[#D96A9A] transition-colors"
          >
            Services & Pricing
          </a>
          <a
            href="#bridal"
            onClick={() => setIsOpen(false)}
            className="text-base font-semibold text-[#2C2C2C] hover:text-[#D96A9A] transition-colors"
          >
            Bridal Experience
          </a>
          <a
            href="#why-choose-us"
            onClick={() => setIsOpen(false)}
            className="text-base font-semibold text-[#2C2C2C] hover:text-[#D96A9A] transition-colors"
          >
            Why Choose Us
          </a>
          <a
            href="#testimonials"
            onClick={() => setIsOpen(false)}
            className="text-base font-semibold text-[#2C2C2C] hover:text-[#D96A9A] transition-colors"
          >
            Reviews
          </a>
          <a
            href="#contact"
            onClick={() => setIsOpen(false)}
            className="text-base font-semibold text-[#2C2C2C] hover:text-[#D96A9A] transition-colors"
          >
            Contact
          </a>
        </div>

        <div className="pt-6 border-t border-[#F1D7E3] flex flex-col gap-4">
          <div className="flex items-center gap-2 px-1 text-[#2C2C2C]">
            <Star className="w-4 h-4 fill-amber-400 stroke-amber-400" />
            <span className="text-sm font-semibold">3.5 Stars (182+ Reviews)</span>
          </div>
          
          <a
            href="tel:+92222720286"
            className="flex items-center justify-center gap-2 border border-[#F1D7E3] hover:border-[#D96A9A] hover:bg-[#FCECF3] py-3 rounded-xl font-semibold text-sm text-[#2C2C2C] transition-all"
            id="phone-call-mobile-drawer"
          >
            <Phone className="w-4 h-4 text-[#D96A9A]" />
            <span>Call +92 222 720286</span>
          </a>

          <a
            href={whatsappUrl}
            target="_blank"
            referrerPolicy="no-referrer"
            className="flex items-center justify-center gap-2 bg-[#D96A9A] hover:bg-[#c55d89] text-white py-3 rounded-xl font-semibold text-sm shadow-md transition-all"
            id="whatsapp-btn-mobile-drawer"
          >
            <MessageCircle className="w-4 h-4 fill-white" />
            <span>WhatsApp Appointment</span>
          </a>
        </div>
      </div>
    </nav>
  );
}
