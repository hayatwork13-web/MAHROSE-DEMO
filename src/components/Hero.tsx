import { Sparkles, MessageCircle, Star, ShieldCheck, Heart, Award } from "lucide-react";

export default function Hero() {
  const whatsappUrl = "https://wa.me/92222720286?text=Hello%20MahRose%20Beauty%20Parlour%2C%20I%20would%20like%20to%20book%20an%20appointment.";

  return (
    <section
      id="hero"
      className="relative min-h-screen pt-28 pb-16 px-4 sm:px-6 lg:px-8 flex flex-col justify-center overflow-hidden luxury-gradient"
    >
      {/* Decorative background shapes mimicking luxury petals */}
      <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-[#FCECF3]/60 blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-[#F1D7E3]/40 blur-3xl pointer-events-none" />
      
      {/* Delicate floating SVG ornaments for upscale feel */}
      <div className="absolute top-1/4 left-10 text-[#C8899B]/30 animate-float pointer-events-none hidden md:block">
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
          <path d="M12 2L15 9L22 12L15 15L12 22L9 15L2 12L9 9L12 2Z" fill="currentColor" />
        </svg>
      </div>
      <div className="absolute bottom-1/4 right-12 text-[#D96A9A]/25 animate-float pointer-events-none hidden md:block" style={{ animationDelay: '2s' }}>
        <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.75">
          <path d="M12 2 C10 6, 6 10, 2 12 C6 14, 10 18, 12 22 C14 18, 18 14, 22 12 C18 10, 14 6, 12 2" fill="currentColor" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Content Column */}
        <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
          
          {/* Top Elegant Subheader */}
          <div className="inline-flex items-center gap-2 bg-[#FCECF3] border border-[#F1D7E3] px-4 py-1.5 rounded-full text-[#D96A9A] text-xs font-semibold tracking-widest uppercase">
            <Sparkles className="w-3 h-3 fill-current" />
            <span>Hyderabad's Premier Luxury Sanctuary</span>
          </div>

          {/* Main Title */}
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light tracking-tight text-[#2C2C2C] leading-[1.1]">
            Where Your <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-[#D96A9A] to-[#C8899B] italic">Luxe Bridal Dreams</span> Blossom Into Perfection
          </h1>

          {/* Business Description */}
          <p className="text-[#6F6F6F] text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed font-light">
            Indulge in an exquisite, high-end bridal and beauty experience at <strong className="font-medium text-[#2C2C2C]">MahRose Beauty Parlour</strong>. Hyderabad's highly-rated studio specializing in flawless signature makeup artistry, premium hair transformations, and rejuvenating luxury skincare treatments.
          </p>

          {/* Main CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <a
              href={whatsappUrl}
              target="_blank"
              referrerPolicy="no-referrer"
              className="flex items-center justify-center gap-2 bg-gradient-to-r from-[#D96A9A] to-[#C8899B] hover:from-[#c55d89] hover:to-[#b37586] text-white px-8 py-4 rounded-full text-base font-semibold tracking-wide shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5"
              id="hero-book-whatsapp"
            >
              <MessageCircle className="w-5 h-5 fill-white" />
              <span>Book Appointment via WhatsApp</span>
            </a>
            
            <a
              href="#services"
              className="flex items-center justify-center gap-2 border border-[#F1D7E3] bg-white/55 hover:bg-white text-[#2C2C2C] hover:text-[#D96A9A] px-8 py-4 rounded-full text-base font-semibold tracking-wide shadow-sm hover:shadow-md transition-all duration-300"
              id="hero-explore-services"
            >
              <span>Explore Menu & Pricing</span>
            </a>
          </div>

          {/* Google Ratings and Statistics Badges */}
          <div className="pt-6 border-t border-[#F1D7E3]/60 flex flex-wrap justify-center lg:justify-start gap-8">
            <div className="flex items-center gap-3">
              <div className="bg-[#FFFFFF] p-2 rounded-xl shadow-sm border border-[#F1D7E3]/80 flex items-center justify-center">
                <div className="flex items-center text-amber-400">
                  <Star className="w-5 h-5 fill-current" />
                  <span className="text-sm font-bold text-[#2C2C2C] ml-1">3.5</span>
                </div>
              </div>
              <div className="text-left">
                <div className="text-sm font-bold text-[#2C2C2C]">182+ Client Reviews</div>
                <div className="text-xs text-[#6F6F6F]">Trusted Google Business Profile</div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="bg-[#FFFFFF] p-2 rounded-xl shadow-sm border border-[#F1D7E3]/80 flex items-center justify-center text-[#D96A9A]">
                <Heart className="w-5 h-5 fill-current" />
              </div>
              <div className="text-left">
                <div className="text-sm font-bold text-[#2C2C2C]">100% Female Atmosphere</div>
                <div className="text-xs text-[#6F6F6F]">Ultimate Comfort & Privacy</div>
              </div>
            </div>
          </div>

        </div>

        {/* Right Graphical Column (Typography & Ornament Based Visual Art) */}
        <div className="lg:col-span-5 relative mt-8 lg:mt-0 flex justify-center">
          
          {/* Core frame with borders and soft styling */}
          <div className="w-full max-w-md bg-white rounded-[32px] p-8 border border-subtle card-shadow relative overflow-hidden flex flex-col justify-between aspect-[4/5]">
            
            {/* Soft gradient underlying elements */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#FFF7FA]/30 to-[#FCECF3]/50 pointer-events-none" />
            
            {/* Top Ornamental Frame */}
            <div className="relative z-10 flex justify-between items-start">
              <div>
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#C8899B] font-semibold block mb-1">
                  Established Excellence
                </span>
                <span className="font-serif text-3xl font-light text-[#2C2C2C]">MahRose</span>
              </div>
              <div className="w-12 h-12 rounded-full border border-[#F1D7E3] flex items-center justify-center text-[#D96A9A] bg-[#FFF7FA]">
                <Award className="w-5 h-5" />
              </div>
            </div>

            {/* Middle Typography Sculpture */}
            <div className="relative z-10 my-auto py-6 text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#FCECF3] flex items-center justify-center text-[#D96A9A] animate-pulse">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M12 21a9 9 0 0 0 9-9c0-1.66-1.34-3-3-3s-3 1.34-3 3-1.34 3-3 3-3-1.34-3-3 1.34-3-3-3-3 1.34-3 3a9 9 0 0 0 9 9z" />
                </svg>
              </div>
              <span className="font-serif text-4xl font-extralight text-[#2C2C2C] italic block">
                The Bridal
              </span>
              <span className="font-serif text-5xl font-semibold text-[#D96A9A] tracking-wider block mt-1">
                STUDIO
              </span>
              <span className="text-xs uppercase tracking-[0.3em] text-[#6F6F6F] block mt-3 font-medium">
                Premium Pakistani Bridal Artistry
              </span>
            </div>

            {/* Bottom mini showcase widgets replacing standard photos */}
            <div className="relative z-10 space-y-3">
              <div className="bg-[#FFF7FA] border border-[#F1D7E3] rounded-2xl p-3 flex items-center gap-3 transform hover:scale-[1.02] transition-transform duration-300">
                <div className="w-2.5 h-2.5 rounded-full bg-[#D96A9A]" />
                <div className="flex-1 text-left">
                  <div className="text-xs font-bold text-[#2C2C2C]">Signature Bridal HD Glow</div>
                  <div className="text-[10px] text-[#6F6F6F]">Airbrush & traditional high-definition finish</div>
                </div>
                <div className="text-xs font-serif font-semibold text-[#C8899B]">Best Seller</div>
              </div>

              <div className="bg-[#FFF7FA] border border-[#F1D7E3] rounded-2xl p-3 flex items-center gap-3 transform hover:scale-[1.02] transition-transform duration-300">
                <div className="w-2.5 h-2.5 rounded-full bg-[#C8899B]" />
                <div className="flex-1 text-left">
                  <div className="text-xs font-bold text-[#2C2C2C]">Luxe Hair Therapy & Spa</div>
                  <div className="text-[10px] text-[#6F6F6F]">Keratin treatments and bridal updos</div>
                </div>
                <div className="text-xs font-serif font-semibold text-[#C8899B]">Luxe</div>
              </div>
            </div>

            {/* Top right decorative leaf SVG design */}
            <div className="absolute top-0 right-0 transform translate-x-1/4 -translate-y-1/4 w-32 h-32 text-[#F1D7E3]/30 pointer-events-none">
              <svg viewBox="0 0 100 100" fill="currentColor">
                <path d="M50,0 C65,25 75,35 100,50 C75,65 65,75 50,100 C35,75 25,65 0,50 C25,35 35,25 50,0 Z" />
              </svg>
            </div>
            
          </div>
          
        </div>
      </div>
    </section>
  );
}
