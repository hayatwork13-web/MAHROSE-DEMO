import { useState } from "react";
import { Sparkles, MessageCircle, Clock, CheckCircle, Flame, Heart, HeartHandshake } from "lucide-react";
import { ServiceItem } from "../types";

export default function Services() {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'bridal' | 'hair' | 'skin' | 'nails' | 'packages'>('all');

  const servicesData: ServiceItem[] = [
    // Bridal Category
    {
      id: "b1",
      name: "Signature HD Bridal Makeup",
      category: "bridal",
      price: "PKR 45,000",
      duration: "180 min",
      description: "Our signature luxury bridal masterpiece. A complete high-definition, air-brushed, sweat-proof, and long-lasting customized makeup layout designed specifically for photography and video lighting.",
      features: ["Premium international makeup brands", "Detailed prep & facial prime", "HD photography finish look", "Setting spray lock & custom lashes"]
    },
    {
      id: "b2",
      name: "Luxury Barat / Valima Makeup",
      category: "bridal",
      price: "PKR 35,000",
      duration: "150 min",
      description: "Exquisite traditional or modern editorial wedding event makeup. Individually curated to complement your bridal dress color theme and jewellery styling.",
      features: ["Premium luxury lash set", "Contouring & highlighting artistry", "Hair extensions placement", "Dupatta & jewellery setting"]
    },
    {
      id: "b3",
      name: "High-End Engagement / Nikkah Makeup",
      category: "bridal",
      price: "PKR 25,000",
      duration: "120 min",
      description: "Soft, glowy, highly sophisticated look focusing on a dewy skin base, elegant eyes, and a timeless feminine color palette perfect for close-up Nikkah portraits.",
      features: ["Luminous dewy skin base", "Elegantly blended eye art", "Soft lash application", "Hair styling & setting included"]
    },
    // Hair Category
    {
      id: "h1",
      name: "Signature Keratin Infusion Treatment",
      category: "hair",
      price: "PKR 15,000+",
      duration: "180 min",
      description: "Eliminate frizz, lock in moisture, and restore deep shine with our elite keratin protein smoothing treatment. Specially formulated for thick or coarse South Asian hair.",
      features: ["Deep protein rich infusion", "Up to 12 weeks of frizz-free shine", "Soft, ultra-manageable texture", "Premium clarifying wash & blow-dry"]
    },
    {
      id: "h2",
      name: "Advanced Hair Botox & Repair Spa",
      category: "hair",
      price: "PKR 12,500",
      duration: "120 min",
      description: "An intensive moisturizing and anti-aging treatment that rebuilds broken hair fibers, adds massive volume, and coats hair strands with rich essential nutrients.",
      features: ["Fiber repairing formulas", "Deep botanical moisture lock", "Ideal for colored or damaged hair", "Includes luxury head massage"]
    },
    {
      id: "h3",
      name: "Elite Bridal Updo & Creative Styling",
      category: "hair",
      price: "PKR 6,500",
      duration: "60 min",
      description: "Bespoke formal hair styling. From intricate braided crown updos and royal buns to premium Hollywood waves and voluminous soft curls tailored to your facial structure.",
      features: ["Strong hold with soft touch finish", "Volume enhancing padding", "Hair accessory positioning", "Heat protection spray cover"]
    },
    // Skin Category
    {
      id: "s1",
      name: "HydraGlow Diamond Facial",
      category: "skin",
      price: "PKR 8,500",
      duration: "75 min",
      description: "Premium multi-step medical-grade skin rejuvenation. Combines gentle exfoliation, pore extraction, deep vitamin infusion, and cold therapy to deliver an instant radiant glow.",
      features: ["Deep suction pore cleaning", "Vitamin C & hyaluronic push", "Diamond microdermabrasion", "Soothes fine lines and discoloration"]
    },
    {
      id: "s2",
      name: "Luxury Whitening & Brightening Facial",
      category: "skin",
      price: "PKR 6,500",
      duration: "60 min",
      description: "Reverses sun damage, reduces pigmentation, and deeply hydrates dull skin using natural botanical brightening complexes and antioxidant masks.",
      features: ["Gentle fruit acid exfoliation", "Skin tone balancing massage", "Highly concentrated brightener mask", "Moisture locking sun barrier cream"]
    },
    {
      id: "s3",
      name: "Classic Deep Cleansing & Herbal Spa",
      category: "skin",
      price: "PKR 4,000",
      duration: "45 min",
      description: "A purifying, highly relaxing herbal experience that balances skin oils, removes blackheads, and cleanses deep impurities from the skin layers.",
      features: ["Herbal steam & warm extraction", "Oil balancing pore mask", "Gentle relaxing face massage", "Rosewater toner mist splash"]
    },
    // Nails Category
    {
      id: "n1",
      name: "Royal Rose Manicure & Pedicure",
      category: "nails",
      price: "PKR 4,500",
      duration: "60 min",
      description: "Treat your hands and feet to the ultimate royal experience. Involves a soothing warm rose-petal soak, milk scrub exfoliation, nail shaping, cuticle therapy, and relaxing hot-stone massage.",
      features: ["Warm organic milk & rose bath", "Deep sugar scrub massage", "Nail shaping & buffing polish", "Hydrating clay mask cover"]
    },
    {
      id: "n2",
      name: "Gel Nail Extensions & Artistry",
      category: "nails",
      price: "PKR 6,000",
      duration: "90 min",
      description: "Add flawless length and premium luxury shapes to your nails with our professional light-cured gel extensions, followed by bespoke color and custom crystal art.",
      features: ["Strong long-lasting gel tip", "Perfect structural nail alignment", "Includes basic custom nail art", "UV protectant shine finish"]
    },
    // Packages Category
    {
      id: "p1",
      name: "Signature Pre-Bridal Glow Package",
      category: "packages",
      price: "PKR 22,000",
      duration: "1 Day Session",
      description: "The ultimate pre-wedding package for every bride. Refines and revitalises your body, skin, and hair so you are perfectly prepped for your big wedding celebrations.",
      features: ["HydraGlow Diamond Facial", "Full body herbal wax & bleach", "Royal Rose Mani-Pedi combo", "Luxury hair protein hair mask"]
    },
    {
      id: "p2",
      name: "Party Glow Express Package",
      category: "packages",
      price: "PKR 12,000",
      duration: "120 min",
      description: "Perfect for bridesmaids, wedding guests, or formal evening occasions. Includes flawless HD party makeup, beautiful custom hair styling, and dupatta pinning.",
      features: ["Flawless party makeup with lashes", "Bespoke hair styling (curls/updo)", "Dupatta & jewellery placement", "Nail paint application"]
    }
  ];

  const filteredServices = selectedCategory === 'all'
    ? servicesData
    : servicesData.filter(s => s.category === selectedCategory);

  const getCategoryIcon = (cat: string) => {
    switch(cat) {
      case 'bridal': return <Sparkles className="w-5 h-5" />;
      case 'hair': return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="inline"><path d="M4 12c0-4.4 3.6-8 8-8s8 3.6 8 8M12 2v2M5.2 5.2l1.4 1.4M18.8 5.2l-1.4 1.4" /></svg>;
      case 'skin': return <Heart className="w-5 h-5" />;
      case 'nails': return <HeartHandshake className="w-5 h-5" />;
      default: return <Sparkles className="w-5 h-5" />;
    }
  };

  const categories: { id: typeof selectedCategory; label: string }[] = [
    { id: 'all', label: 'All Treatments' },
    { id: 'bridal', label: 'Bridal Artistry' },
    { id: 'hair', label: 'Hair Excellence' },
    { id: 'skin', label: 'Skincare Therapy' },
    { id: 'nails', label: 'Nails & Spa' },
    { id: 'packages', label: 'Luxury Packages' }
  ];

  return (
    <section id="services" className="py-24 bg-[#FFF7FA] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-xs uppercase tracking-[0.3em] text-[#D96A9A] font-semibold block">
            Our Exquisite Menu
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-[#2C2C2C] tracking-tight">
            Premium Beauty <span className="font-semibold text-[#D96A9A] italic">Treatments</span>
          </h2>
          <div className="h-0.5 w-16 bg-[#D96A9A] mx-auto mt-2" />
          <p className="text-[#6F6F6F] text-sm sm:text-base font-light leading-relaxed">
            Every treatment at MahRose Beauty Parlour is executed with meticulous care, using only premium international products and professional sterilized tools in a private, elegant atmosphere.
          </p>
        </div>

        {/* Categories Tabs Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-6 py-2.5 rounded-full text-xs sm:text-sm font-semibold tracking-wide transition-all duration-300 ${
                selectedCategory === cat.id
                  ? "bg-[#D96A9A] text-white shadow-md transform hover:-translate-y-0.5"
                  : "bg-white border border-[#F1D7E3] text-[#2C2C2C] hover:bg-[#FCECF3] hover:border-[#D96A9A]"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service) => {
            const encodedMsg = encodeURIComponent(`Hello MahRose Beauty Parlour, I would like to book the treatment: ${service.name} (${service.price}).`);
            const bookingUrl = `https://wa.me/92222720286?text=${encodedMsg}`;

            return (
              <div
                key={service.id}
                className="bg-white rounded-[32px] border border-subtle card-shadow hover:border-[#D96A9A]/60 hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden relative group"
                id={`service-card-${service.id}`}
              >
                {/* Visual Category Border Highlight */}
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#D96A9A] to-[#C8899B]" />

                <div className="p-8 space-y-6">
                  {/* Category + Name */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-xs uppercase tracking-widest text-[#C8899B] font-bold">
                      <span>{service.category}</span>
                      <div className="flex items-center gap-1 text-[#6F6F6F]">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{service.duration}</span>
                      </div>
                    </div>
                    <h3 className="font-serif text-xl font-semibold text-[#2C2C2C] group-hover:text-[#D96A9A] transition-colors line-clamp-2">
                      {service.name}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="text-[#6F6F6F] text-xs leading-relaxed font-light line-clamp-3">
                    {service.description}
                  </p>

                  {/* Pricing block */}
                  <div className="flex items-baseline gap-2">
                    <span className="text-xl font-bold text-[#D96A9A]">{service.price}</span>
                    <span className="text-[10px] uppercase tracking-wider text-[#6F6F6F] font-medium">starting price</span>
                  </div>

                  {/* Features list */}
                  <div className="space-y-2 pt-4 border-t border-[#F1D7E3]/60">
                    {service.features.map((feature, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-[#D96A9A] shrink-0 mt-0.5" />
                        <span className="text-xs text-[#2C2C2C] font-light leading-snug">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer book CTA */}
                <div className="p-6 bg-[#FFF7FA] border-t border-[#F1D7E3] mt-auto">
                  <a
                    href={bookingUrl}
                    target="_blank"
                    referrerPolicy="no-referrer"
                    className="flex items-center justify-center gap-2 w-full bg-white hover:bg-[#D96A9A] border border-[#D96A9A] text-[#D96A9A] hover:text-white py-3 rounded-2xl text-xs font-semibold tracking-wider uppercase transition-all duration-300"
                    id={`book-service-${service.id}`}
                  >
                    <MessageCircle className="w-4 h-4 fill-current" />
                    <span>Inquire via WhatsApp</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
