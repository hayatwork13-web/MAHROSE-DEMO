import { Sparkles, MessageCircle, Phone, MapPin, Heart, Mail, ExternalLink } from "lucide-react";

export default function Footer() {
  const whatsappUrl = "https://wa.me/92222720286?text=Hello%20MahRose%20Beauty%20Parlour%2C%20I%20would%20like%20to%20book%20an%20appointment.";
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#2C2C2C] text-[#FFF7FA] pt-16 pb-8 border-t-2 border-[#D96A9A] relative overflow-hidden">
      {/* Subtle decorative backing */}
      <div className="absolute top-0 left-0 w-96 h-96 rounded-full bg-[#D96A9A]/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-12 border-b border-white/10">
        
        {/* Column 1: Brand & Intro */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#D96A9A] to-[#C8899B] flex items-center justify-center text-white">
              <Sparkles className="w-4 h-4" />
            </div>
            <span className="font-serif text-xl font-bold tracking-wider text-white">MahRose</span>
          </div>
          <p className="text-[#6F6F6F] text-xs leading-relaxed font-light">
            Providing premium luxury ladies beauty therapy and unmatched bridal styling inside Saddar, Hyderabad, Pakistan. Decades of artistry refined to absolute perfection.
          </p>
          <div className="pt-2 flex gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              referrerPolicy="no-referrer"
              className="w-8 h-8 rounded-full bg-white/5 hover:bg-[#D96A9A] text-white flex items-center justify-center transition-all"
              aria-label="WhatsApp Link"
              id="footer-social-whatsapp"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
            </a>
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div className="space-y-4">
          <h4 className="text-xs uppercase tracking-[0.2em] text-[#C8899B] font-bold">Quick Navigation</h4>
          <ul className="space-y-2.5 text-xs text-[#6F6F6F]">
            <li><a href="#about" className="hover:text-[#D96A9A] transition-colors font-light">About Our Heritage</a></li>
            <li><a href="#services" className="hover:text-[#D96A9A] transition-colors font-light">Luxury Services & Pricing</a></li>
            <li><a href="#bridal" className="hover:text-[#D96A9A] transition-colors font-light">Bridal Experience & Planner</a></li>
            <li><a href="#why-choose-us" className="hover:text-[#D96A9A] transition-colors font-light">The MahRose Standards</a></li>
            <li><a href="#testimonials" className="hover:text-[#D96A9A] transition-colors font-light">Verified Guest Reviews</a></li>
          </ul>
        </div>

        {/* Column 3: Contact Summary */}
        <div className="space-y-4">
          <h4 className="text-xs uppercase tracking-[0.2em] text-[#C8899B] font-bold">Luxe Studio Coordinates</h4>
          <ul className="space-y-3 text-xs text-[#6F6F6F]">
            <li className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#D96A9A] shrink-0 mt-0.5" />
              <span className="font-light leading-relaxed text-slate-300">
                House 519/7 Saddar Near Cantonment Hospital, Cantonment, Hyderabad, Sindh, Pakistan
              </span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#D96A9A]" />
              <a href="tel:+92222720286" className="font-bold text-slate-300 hover:text-[#D96A9A] transition-colors">+92 222 720286</a>
            </li>
          </ul>
        </div>

        {/* Column 4: Timing Highlights */}
        <div className="space-y-4">
          <h4 className="text-xs uppercase tracking-[0.2em] text-[#C8899B] font-bold">Studio Working Hours</h4>
          <ul className="space-y-2.5 text-xs text-[#6F6F6F]">
            <li className="flex justify-between border-b border-white/5 pb-1">
              <span className="font-light">Saturday - Thursday</span>
              <span className="font-semibold text-slate-300">9:30 AM - 8:30 PM</span>
            </li>
            <li className="flex justify-between border-b border-white/5 pb-1">
              <span className="font-light">Friday timings</span>
              <span className="font-semibold text-slate-300">9:30 AM - 8:30 PM</span>
            </li>
            <li className="text-[10px] text-[#C8899B] italic">
              *Closed on Fridays from 12:30 PM to 2:30 PM for prayers.
            </li>
          </ul>
        </div>

      </div>

      {/* Under footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-[#6F6F6F]">
        <p className="text-center sm:text-left font-light">
          © {currentYear} MahRose Beauty Parlour. All rights reserved. Made for women with absolute privacy.
        </p>
        <p className="flex items-center gap-1 font-light">
          <span>Crafted in Pakistan</span>
          <Heart className="w-3.5 h-3.5 text-[#D96A9A] fill-current" />
          <span>with Luxury Care</span>
        </p>
      </div>
    </footer>
  );
}
