import { ShieldCheck, Heart, Sparkles, Award, Star, ThumbsUp } from "lucide-react";

export default function WhyChooseUs() {
  const highlights = [
    {
      icon: <Award className="w-6 h-6 text-[#D96A9A]" />,
      title: "Decades of Bridal Mastery",
      description: "With years of expertise, our senior artist has crafted hundreds of timeless looks, balancing classic tradition with global modern editorial aesthetics."
    },
    {
      icon: <Heart className="w-6 h-6 text-[#D96A9A]" />,
      title: "100% Female Haven",
      description: "Enjoy complete privacy, high-end security, and absolute comfort. Designed exclusively for women to relax, untangle, and pamper themselves."
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-[#D96A9A]" />,
      title: "Elite Sanitization Standards",
      description: "Surgical-grade tool sterilisation, disposable applicators, and sanitized chairs before every single treatment. Your safety is our absolute vow."
    },
    {
      icon: <Sparkles className="w-6 h-6 text-[#D96A9A]" />,
      title: "100% Genuine Cosmetics",
      description: "We strictly use original, certified, top-tier international makeup and haircare brands like MAC, Huda Beauty, Kryolan, Olaplex, and L'Oreal."
    },
    {
      icon: <Star className="w-6 h-6 text-[#D96A9A]" />,
      title: "Trusted Google Reputation",
      description: "With a 3.5-star rating on Google and 182+ authentic local reviews, our salon stands proud as a highly recommended Hyderabad beauty brand."
    },
    {
      icon: <ThumbsUp className="w-6 h-6 text-[#D96A9A]" />,
      title: "Centrally & Safely Located",
      description: "Conveniently situated in Saddar, Cantonment, Hyderabad near the Cantonment Hospital. Easy to access with comfortable premium parking."
    }
  ];

  return (
    <section id="why-choose-us" className="py-24 bg-[#FFF7FA] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-xs uppercase tracking-[0.3em] text-[#D96A9A] font-semibold block">
            Why We Are Unrivalled
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-[#2C2C2C] tracking-tight">
            The Elite <span className="font-semibold text-[#D96A9A] italic">MahRose Standard</span>
          </h2>
          <div className="h-0.5 w-16 bg-[#D96A9A] mx-auto mt-2" />
          <p className="text-[#6F6F6F] text-sm sm:text-base font-light leading-relaxed">
            We do not compromise. We do not rush. Every touch, sweep, and styling motion is dedicated to creating a supreme feminine experience.
          </p>
        </div>

        {/* Highlight Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {highlights.map((item, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-[32px] border border-subtle card-shadow hover:border-[#D96A9A] transition-all duration-300 flex flex-col justify-between"
              id={`choose-card-${index}`}
            >
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-[#FCECF3] flex items-center justify-center text-[#D96A9A] mb-6">
                  {item.icon}
                </div>
                <h3 className="font-serif text-lg font-bold text-[#2C2C2C]">
                  {item.title}
                </h3>
                <p className="text-xs text-[#6F6F6F] leading-relaxed font-light">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
