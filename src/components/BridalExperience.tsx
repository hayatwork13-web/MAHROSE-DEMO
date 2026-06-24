import { useState } from "react";
import { Sparkles, MessageCircle, Heart, CheckCircle2, Award, CalendarDays, HelpCircle } from "lucide-react";

export default function BridalExperience() {
  const [eventStyle, setEventStyle] = useState<'traditional' | 'modern' | 'soft'>('traditional');
  const [skinType, setSkinType] = useState<'dry' | 'oily' | 'combination'>('dry');
  const [showRecommendation, setShowRecommendation] = useState(false);

  // Recommendations logic
  const getRecommendation = () => {
    if (eventStyle === 'traditional' && skinType === 'oily') {
      return {
        packageName: "Signature Royal Rose Bride (Matte Finish)",
        price: "PKR 45,000",
        why: "Perfect for traditional heavy jewellery and embroidery under intensive photography lights. A special oil-controlling matte primer ensures your glow is pristine all evening.",
        includes: ["Oil-lock HD Airbrush Finish", "Traditional Red/Gold Blended Eyes", "Dupatta & Heavy Jewellery Setting", "Rosewater face mist lock"]
      };
    } else if (eventStyle === 'modern' || skinType === 'dry') {
      return {
        packageName: "The Elite Diamond Dewy Bride",
        price: "PKR 55,000",
        why: "Tailored for the ultimate soft luminous, glass-skin look. We focus on intense moisture prep, soft pastel shades, and modern hair styling (like Hollywood waves).",
        includes: ["Premium Dewy Glass Base", "Soft Pastel Shimmer Eye Artistry", "Intense Hyaluronic Hydration", "Modern Hollywood Waves Styling"]
      };
    } else {
      return {
        packageName: "Express Nikkah Glamour",
        price: "PKR 25,000",
        why: "A beautifully elegant, lightweight makeup style perfect for morning Nikkah or intimate family gatherings.",
        includes: ["Luminous Soft Focus Base", "Classic Thin Liner & Eyelashes", "Dupatta Setting & Hair Braid", "Fresh floral accessories alignment"]
      };
    }
  };

  const rec = getRecommendation();
  const waMessage = encodeURIComponent(`Hello MahRose Beauty Parlour, I completed your Bridal Planner! Style: ${eventStyle}, Skin: ${skinType}. You recommended: ${rec.packageName}. I'd like to book a bridal consultation.`);
  const whatsappUrl = `https://wa.me/92222720286?text=${waMessage}`;

  return (
    <section id="bridal" className="py-24 bg-[#FCECF3] relative overflow-hidden">
      {/* Golden/rose floral SVG decorative backgrounds */}
      <div className="absolute top-0 left-0 w-48 h-48 text-[#FFF7FA]/50 pointer-events-none transform -translate-x-12 -translate-y-12">
        <svg viewBox="0 0 100 100" fill="currentColor">
          <circle cx="50" cy="50" r="50" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-xs uppercase tracking-[0.3em] text-[#D96A9A] font-semibold block">
            Your Big Day, Our Artistry
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-[#2C2C2C] tracking-tight">
            The Ultimate <span className="font-semibold text-[#D96A9A] italic">Bridal Experience</span>
          </h2>
          <div className="h-0.5 w-16 bg-[#D96A9A] mx-auto mt-2" />
          <p className="text-[#6F6F6F] text-sm sm:text-base font-light leading-relaxed">
            Over the past decades, MahRose Beauty Parlour has built an undisputed reputation as Hyderabad’s go-to sanctuary for gorgeous Pakistani brides. We craft memories, not just makeup.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Block: The Bridal Packages Catalog */}
          <div className="lg:col-span-6 space-y-8 flex flex-col justify-between">
            
            <div className="space-y-6">
              <h3 className="font-serif text-2xl lg:text-3xl font-light text-[#2C2C2C]">
                Exquisite <span className="text-[#D96A9A] font-medium">Bridal Packages</span>
              </h3>
              <p className="text-[#6F6F6F] text-sm leading-relaxed font-light">
                Every bridal appointment at MahRose includes a private preparation lounge, detailed pre-event skin consultation, and complete dupatta and jewellery pinning.
              </p>
            </div>

            {/* Package 1 */}
            <div className="bg-white border border-subtle rounded-[32px] p-6 card-shadow hover:border-[#D96A9A]/60 hover:shadow-lg transition-all relative overflow-hidden group">
              <div className="absolute top-0 right-0 bg-[#D96A9A] text-white text-[10px] uppercase font-bold tracking-widest px-4 py-1 rounded-bl-2xl">
                Most Celebrated
              </div>
              <div className="space-y-4">
                <div className="flex justify-between items-baseline">
                  <h4 className="font-serif text-lg font-bold text-[#2C2C2C]">Barat / Shendi Signature HD</h4>
                  <span className="text-[#D96A9A] font-bold">PKR 45,000</span>
                </div>
                <p className="text-xs text-[#6F6F6F] leading-relaxed font-light">
                  A high-definition, transfer-proof traditional layout crafted for heavy Pakistani wedding apparel, cameras, and studio flashes.
                </p>
                <div className="grid grid-cols-2 gap-2 text-xs pt-2">
                  <div className="flex items-center gap-1 text-[#2C2C2C] font-light">
                    <CheckCircle2 className="w-4 h-4 text-[#D96A9A] shrink-0" />
                    <span>Lashes & Glow Prep</span>
                  </div>
                  <div className="flex items-center gap-1 text-[#2C2C2C] font-light">
                    <CheckCircle2 className="w-4 h-4 text-[#D96A9A] shrink-0" />
                    <span>Dupatta Setting</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Package 2 */}
            <div className="bg-white border border-subtle rounded-[32px] p-6 card-shadow hover:border-[#D96A9A]/60 hover:shadow-lg transition-all relative overflow-hidden group">
              <div className="space-y-4">
                <div className="flex justify-between items-baseline">
                  <h4 className="font-serif text-lg font-bold text-[#2C2C2C]">Valima Elegant Pastel Dew</h4>
                  <span className="text-[#D96A9A] font-bold">PKR 35,000</span>
                </div>
                <p className="text-xs text-[#6F6F6F] leading-relaxed font-light">
                  Focuses on luxurious dewy skin, romantic pastel shimmers, and soft elegant waves or a luxury textured high-bun.
                </p>
                <div className="grid grid-cols-2 gap-2 text-xs pt-2">
                  <div className="flex items-center gap-1 text-[#2C2C2C] font-light">
                    <CheckCircle2 className="w-4 h-4 text-[#D96A9A] shrink-0" />
                    <span>Dewy Glass Finish</span>
                  </div>
                  <div className="flex items-center gap-1 text-[#2C2C2C] font-light">
                    <CheckCircle2 className="w-4 h-4 text-[#D96A9A] shrink-0" />
                    <span>Textured Updo styling</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Elite Package 3 */}
            <div className="bg-gradient-to-tr from-[#FFF7FA] to-[#FCECF3] border-2 border-[#D96A9A] rounded-3xl p-6 shadow-md relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-[#C8899B] text-white text-[10px] uppercase font-bold tracking-widest px-4 py-1 rounded-bl-2xl">
                Royal Standard
              </div>
              <div className="space-y-4">
                <div className="flex justify-between items-baseline">
                  <h4 className="font-serif text-xl font-bold text-[#2C2C2C]">Royal Rose Multi-Event Package</h4>
                  <span className="text-[#D96A9A] font-extrabold text-lg">PKR 90,000</span>
                </div>
                <p className="text-xs text-[#6F6F6F] leading-relaxed font-light">
                  A premium 3-day full package covering Barat Makeup, Valima Makeup, and full Pre-Bridal Skin, Face Wax, and Mani-Pedi services.
                </p>
                <div className="grid grid-cols-2 gap-2 text-xs pt-2 font-semibold text-[#2C2C2C]">
                  <div className="flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4 text-[#D96A9A]" />
                    <span>Both Bridal Looks</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4 text-[#D96A9A]" />
                    <span>Full Pre-Bridal Spa</span>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Right Block: Interactive "Bridal Style Planner" */}
          <div className="lg:col-span-6 bg-white border border-subtle rounded-[32px] p-8 card-shadow flex flex-col justify-between">
            
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <Award className="w-6 h-6 text-[#D96A9A]" />
                <h3 className="font-serif text-2xl font-semibold text-[#2C2C2C]">
                  Interactive Bridal <span className="text-[#D96A9A]">Planner</span>
                </h3>
              </div>
              
              <p className="text-[#6F6F6F] text-xs leading-relaxed font-light">
                Tell us your style preferences and skin biology to instantly find the absolute ideal bridal artistry strategy and pricing structure for your big day.
              </p>

              {/* Step 1: Event Style */}
              <div className="space-y-3 pt-4 border-t border-[#F1D7E3]/60">
                <label className="text-xs font-bold uppercase tracking-wider text-[#2C2C2C] flex items-center gap-1.5">
                  <HelpCircle className="w-3.5 h-3.5 text-[#C8899B]" />
                  <span>1. Choose Your Preferred Eye & Skin Theme</span>
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={() => { setEventStyle('traditional'); setShowRecommendation(true); }}
                    className={`p-3 rounded-xl text-xs font-semibold border transition-all ${
                      eventStyle === 'traditional'
                        ? "bg-[#FCECF3] border-[#D96A9A] text-[#D96A9A]"
                        : "bg-white border-[#F1D7E3] text-[#6F6F6F] hover:bg-[#FFF7FA]"
                    }`}
                  >
                    Traditional Red/Gold
                  </button>
                  <button
                    onClick={() => { setEventStyle('modern'); setShowRecommendation(true); }}
                    className={`p-3 rounded-xl text-xs font-semibold border transition-all ${
                      eventStyle === 'modern'
                        ? "bg-[#FCECF3] border-[#D96A9A] text-[#D96A9A]"
                        : "bg-white border-[#F1D7E3] text-[#6F6F6F] hover:bg-[#FFF7FA]"
                    }`}
                  >
                    Modern Editorial
                  </button>
                  <button
                    onClick={() => { setEventStyle('soft'); setShowRecommendation(true); }}
                    className={`p-3 rounded-xl text-xs font-semibold border transition-all ${
                      eventStyle === 'soft'
                        ? "bg-[#FCECF3] border-[#D96A9A] text-[#D96A9A]"
                        : "bg-white border-[#F1D7E3] text-[#6F6F6F] hover:bg-[#FFF7FA]"
                    }`}
                  >
                    Soft Minimalist
                  </button>
                </div>
              </div>

              {/* Step 2: Skin Type */}
              <div className="space-y-3 pt-2">
                <label className="text-xs font-bold uppercase tracking-wider text-[#2C2C2C] flex items-center gap-1.5">
                  <HelpCircle className="w-3.5 h-3.5 text-[#C8899B]" />
                  <span>2. What is your skin biology?</span>
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={() => { setSkinType('dry'); setShowRecommendation(true); }}
                    className={`p-3 rounded-xl text-xs font-semibold border transition-all ${
                      skinType === 'dry'
                        ? "bg-[#FCECF3] border-[#D96A9A] text-[#D96A9A]"
                        : "bg-white border-[#F1D7E3] text-[#6F6F6F] hover:bg-[#FFF7FA]"
                    }`}
                  >
                    Dry / Normal
                  </button>
                  <button
                    onClick={() => { setSkinType('oily'); setShowRecommendation(true); }}
                    className={`p-3 rounded-xl text-xs font-semibold border transition-all ${
                      skinType === 'oily'
                        ? "bg-[#FCECF3] border-[#D96A9A] text-[#D96A9A]"
                        : "bg-white border-[#F1D7E3] text-[#6F6F6F] hover:bg-[#FFF7FA]"
                    }`}
                  >
                    Oily / Shiny
                  </button>
                  <button
                    onClick={() => { setSkinType('combination'); setShowRecommendation(true); }}
                    className={`p-3 rounded-xl text-xs font-semibold border transition-all ${
                      skinType === 'combination'
                        ? "bg-[#FCECF3] border-[#D96A9A] text-[#D96A9A]"
                        : "bg-white border-[#F1D7E3] text-[#6F6F6F] hover:bg-[#FFF7FA]"
                    }`}
                  >
                    Combination
                  </button>
                </div>
              </div>

            </div>

            {/* Dynamic Result Panel */}
            <div className="mt-8 p-6 bg-[#FFF7FA] border border-[#F1D7E3] rounded-2xl space-y-4">
              <div className="flex justify-between items-baseline">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#C8899B] font-bold">Recommended Solution</span>
                <span className="text-xs text-[#6F6F6F] font-semibold">{rec.price}</span>
              </div>
              <h4 className="font-serif text-lg font-bold text-[#D96A9A]">
                {rec.packageName}
              </h4>
              <p className="text-xs text-[#6F6F6F] leading-relaxed font-light">
                {rec.why}
              </p>
              
              <div className="space-y-1 pt-2">
                {rec.includes.map((inc, index) => (
                  <div key={index} className="flex items-center gap-2 text-xs text-[#2C2C2C] font-light">
                    <Sparkles className="w-3.5 h-3.5 text-[#C8899B]" />
                    <span>{inc}</span>
                  </div>
                ))}
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                referrerPolicy="no-referrer"
                className="flex items-center justify-center gap-2 w-full bg-[#D96A9A] hover:bg-[#c55d89] text-white py-3 rounded-xl text-xs font-bold tracking-wider uppercase shadow-md transition-all duration-300"
                id="bridal-planner-whatsapp-book"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>Book This Custom Look</span>
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
