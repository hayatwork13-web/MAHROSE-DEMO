import { useState } from "react";
import { Sparkles, Calendar, Award, ShieldAlert, CheckCircle2 } from "lucide-react";

export default function AboutUs() {
  const [activeTab, setActiveTab] = useState<'story' | 'vision' | 'standards'>('story');

  const tabContents = {
    story: {
      title: "Decades of Uncompromising Beauty Standards",
      subtitle: "Established in Saddar, Hyderabad, MahRose has become an iconic beauty destination for ladies seeking extraordinary styling, complete comfort, and unmatched bridal makeup perfection.",
      points: [
        "Specialize in both traditional South Asian bridal makeup and modern minimalist finishes.",
        "A private, fully female-only environment designed for comfort, relaxation, and serenity.",
        "Centrally located near Cantonment Hospital in Saddar, Hyderabad.",
        "Continuous staff training to ensure we bring the latest global trends to Sindh."
      ],
      quote: "We don't just apply cosmetics; we study each face as a unique canvas to discover and celebrate your signature radiance."
    },
    vision: {
      title: "Bridging Pakistani Tradition with Global Luxury",
      subtitle: "Our vision is to empower every woman in Hyderabad with high-end premium beauty services that respect traditional artistry while elevating the craft to modern global standards.",
      points: [
        "Developing tailored packages that cater perfectly to modern brides and party guests.",
        "Using only the absolute finest, certified luxury makeup and hair treatment formulas.",
        "Creating a safe, hygienic, and highly sterilised sanctuary for every treatment.",
        "Making luxury beauty experiences accessible, warm, and highly personalized."
      ],
      quote: "To remain Hyderabad's most trusted bridal studio by ensuring every single lady leaves feeling like royalty."
    },
    standards: {
      title: "The Four Golden Pillars of MahRose Studio",
      subtitle: "When you step into MahRose, you are stepping into a standard of excellence refined through years of experience and trusted by thousands of local ladies.",
      points: [
        "Premium Product Guarantee: 100% genuine products, including top-tier luxury skincare and cosmetics.",
        "Surgical-Grade Hygiene: Single-use applicators, thoroughly sanitized styling chairs, and sterilised tools.",
        "Masters of Hair & Skincare: Licensed treatments tailored perfectly to South Asian skin and hair biology.",
        "Flawless Customer Care: Attentive, detailed, and completely custom booking and consultation schedules."
      ],
      quote: "Your beauty and safety are our highest responsibilities. We never compromise on product quality."
    }
  };

  const whatsappUrl = "https://wa.me/92222720286?text=Hello%20MahRose%20Beauty%20Parlour%2C%20I%20would%20like%20to%20learn%20more%20about%20your%20services.";

  return (
    <section id="about" className="py-24 bg-[#FCECF3]/40 border-y border-[#F1D7E3] relative overflow-hidden">
      {/* Decorative Ornaments */}
      <div className="absolute top-1/2 left-[-5%] w-80 h-80 rounded-full bg-[#FFF7FA] blur-2xl pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Block: Interactive Tabs and Story */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-3">
              <span className="text-xs uppercase tracking-[0.3em] text-[#D96A9A] font-semibold block">
                Who We Are
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-[#2C2C2C] tracking-tight">
                Our Story & <span className="font-semibold text-[#D96A9A] italic">Philosophy</span>
              </h2>
              <div className="h-0.5 w-16 bg-[#D96A9A] mt-2" />
            </div>

            {/* Premium Tab Buttons */}
            <div className="flex border-b border-[#F1D7E3] overflow-x-auto pb-1 gap-2 scrollbar-none">
              <button
                onClick={() => setActiveTab('story')}
                className={`py-3 px-6 text-sm font-semibold tracking-wide border-b-2 whitespace-nowrap transition-all duration-300 ${
                  activeTab === 'story'
                    ? "border-[#D96A9A] text-[#D96A9A]"
                    : "border-transparent text-[#6F6F6F] hover:text-[#2C2C2C]"
                }`}
              >
                Our Story & Heritage
              </button>
              <button
                onClick={() => setActiveTab('vision')}
                className={`py-3 px-6 text-sm font-semibold tracking-wide border-b-2 whitespace-nowrap transition-all duration-300 ${
                  activeTab === 'vision'
                    ? "border-[#D96A9A] text-[#D96A9A]"
                    : "border-transparent text-[#6F6F6F] hover:text-[#2C2C2C]"
                }`}
              >
                Our Vision
              </button>
              <button
                onClick={() => setActiveTab('standards')}
                className={`py-3 px-6 text-sm font-semibold tracking-wide border-b-2 whitespace-nowrap transition-all duration-300 ${
                  activeTab === 'standards'
                    ? "border-[#D96A9A] text-[#D96A9A]"
                    : "border-transparent text-[#6F6F6F] hover:text-[#2C2C2C]"
                }`}
              >
                Luxury Standards
              </button>
            </div>

            {/* Tab content panel */}
            <div className="space-y-6 transition-all duration-300">
              <h3 className="font-serif text-2xl font-semibold text-[#2C2C2C]">
                {tabContents[activeTab].title}
              </h3>
              
              <p className="text-[#6F6F6F] leading-relaxed font-light">
                {tabContents[activeTab].subtitle}
              </p>

              {/* Bullet list with custom pink checkmarks */}
              <ul className="space-y-3">
                {tabContents[activeTab].points.map((point, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#D96A9A] shrink-0 mt-0.5" />
                    <span className="text-sm text-[#2C2C2C] font-medium leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>

              {/* Classy pull-quote card */}
              <div className="border-l-4 border-[#D96A9A] bg-white p-4 rounded-r-2xl italic text-[#6F6F6F] text-sm leading-relaxed shadow-sm">
                "{tabContents[activeTab].quote}"
              </div>
            </div>
          </div>

          {/* Right Block: Elegant Non-Image Visual Frame */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-sm rounded-[32px] bg-white border border-subtle p-8 card-shadow relative overflow-hidden flex flex-col justify-between aspect-[4/5] text-center">
              
              {/* Subtle background element */}
              <div className="absolute inset-0 bg-gradient-to-tr from-[#FCECF3]/20 via-[#FFF7FA]/10 to-[#FFFFFF]/90" />

              {/* Decorative top ring */}
              <div className="relative z-10 w-20 h-20 mx-auto bg-gradient-to-tr from-[#D96A9A] to-[#C8899B] rounded-full flex items-center justify-center text-white shadow-lg">
                <Sparkles className="w-8 h-8" />
              </div>

              <div className="relative z-10 space-y-4 my-auto py-4">
                <span className="text-[10px] uppercase tracking-[0.3em] text-[#C8899B] font-bold block">
                  Trusted Brand Values
                </span>
                <h4 className="font-serif text-3xl font-light text-[#2C2C2C]">
                  A Sanctuary For <span className="font-medium text-[#D96A9A]">Modern Ladies</span>
                </h4>
                <div className="w-12 h-0.5 bg-[#F1D7E3] mx-auto" />
                <p className="text-xs text-[#6F6F6F] leading-relaxed max-w-xs mx-auto">
                  Step away from everyday stress and step into a completely safe, private, and pristine female styling space. Designed to let your inner beauty bloom.
                </p>
              </div>

              {/* Elegant Badges */}
              <div className="relative z-10 grid grid-cols-2 gap-3 pt-4 border-t border-[#F1D7E3]/60">
                <div className="p-3 bg-[#FFF7FA] rounded-xl border border-[#F1D7E3]/50 text-center">
                  <div className="text-[#D96A9A] font-serif text-lg font-bold">100%</div>
                  <div className="text-[10px] uppercase tracking-wider text-[#6F6F6F] mt-1 font-medium">Genuine Brands</div>
                </div>
                <div className="p-3 bg-[#FFF7FA] rounded-xl border border-[#F1D7E3]/50 text-center">
                  <div className="text-[#C8899B] font-serif text-lg font-bold">Safe</div>
                  <div className="text-[10px] uppercase tracking-wider text-[#6F6F6F] mt-1 font-medium">Pristine Hygiene</div>
                </div>
              </div>

              {/* Corner Ornaments */}
              <div className="absolute bottom-0 right-0 w-20 h-20 text-[#F1D7E3]/25 pointer-events-none transform translate-x-1/4 translate-y-1/4">
                <svg viewBox="0 0 100 100" fill="currentColor">
                  <ellipse cx="50" cy="50" rx="50" ry="25" transform="rotate(-45 50 50)" />
                </svg>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
