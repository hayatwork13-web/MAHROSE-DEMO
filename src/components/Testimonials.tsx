import { useState } from "react";
import { Star, Quote, ChevronLeft, ChevronRight, MessageCircle } from "lucide-react";
import { TestimonialItem } from "../types";

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const reviews: TestimonialItem[] = [
    {
      id: "r1",
      name: "Saba Qureshi",
      role: "Signature Barat Bride",
      rating: 5,
      date: "May 2026",
      text: "I booked MahRose for my Barat makeup, and it was the best decision! The HD makeup remained completely flawless and smudge-free even after 8 hours under heavy stage lights. Everyone kept asking where I got it done. Deeply grateful to the expert team!",
      service: "Signature HD Bridal Makeup"
    },
    {
      id: "r2",
      name: "Nida Khan",
      role: "Keratin Treatment Client",
      rating: 5,
      date: "June 2026",
      text: "I was extremely scared about getting a keratin treatment, but they explained the biology of my hair so beautifully. The result is pure silk! Absolutely no frizz, and my hair feels incredibly strong. The private, quiet environment made the 3 hours fly by.",
      service: "Signature Keratin Treatment"
    },
    {
      id: "r3",
      name: "Ayesha Memon",
      role: "Engagement / Nikkah Bride",
      rating: 4,
      date: "April 2026",
      text: "Such a peaceful, hygienic salon. I got my Nikkah look here. The makeup base was soft, super glowy, and looked totally natural in real life and in my photoshoot. Their dupatta pinning is super secure and comfortable.",
      service: "Engagement / Nikkah Makeup"
    },
    {
      id: "r4",
      name: "Fariha Shah",
      role: "Party Makeup Guest",
      rating: 5,
      date: "March 2026",
      text: "MahRose has been our family's trusted parlour for years. Whenever there is a wedding in Hyderabad, we rush here! Their party makeup is fast, elegant, and matches our dresses perfectly.",
      service: "Party Glow Express Package"
    }
  ];

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % reviews.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const currentReview = reviews[activeIndex];

  return (
    <section id="testimonials" className="py-24 bg-[#FCECF3]/40 border-y border-[#F1D7E3] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-xs uppercase tracking-[0.3em] text-[#D96A9A] font-semibold block">
            Love From Our Guests
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-[#2C2C2C] tracking-tight">
            Client <span className="font-semibold text-[#D96A9A] italic">Testimonials</span>
          </h2>
          <div className="h-0.5 w-16 bg-[#D96A9A] mx-auto mt-2" />
          <p className="text-[#6F6F6F] text-sm sm:text-base font-light leading-relaxed">
            See why local ladies trust us for their most precious milestones and routine pampering sessions.
          </p>
        </div>

        {/* Global Google Badge Showcase */}
        <div className="max-w-xl mx-auto bg-white rounded-[32px] border border-subtle p-6 card-shadow mb-12 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-center sm:text-left">
            <span className="text-xs uppercase tracking-widest text-[#C8899B] font-bold block mb-1">Google Business</span>
            <div className="flex items-center justify-center sm:justify-start gap-1 text-amber-400 mb-1">
              <Star className="w-5 h-5 fill-current" />
              <Star className="w-5 h-5 fill-current" />
              <Star className="w-5 h-5 fill-current" />
              <Star className="w-5 h-5 fill-current" />
              <Star className="w-5 h-5 fill-current opacity-40" />
              <span className="text-sm font-bold text-[#2C2C2C] ml-1">3.5</span>
            </div>
            <p className="text-xs text-[#6F6F6F]">Average Rating based on real customer feedback</p>
          </div>
          <div className="h-px w-full sm:h-12 sm:w-px bg-[#F1D7E3]" />
          <div className="text-center sm:text-right">
            <span className="text-3xl font-serif font-bold text-[#2C2C2C] block">182+</span>
            <span className="text-xs text-[#6F6F6F] block">Verified Google Reviews</span>
          </div>
        </div>

        {/* Dynamic Carousel Card */}
        <div className="max-w-4xl mx-auto relative">
          
          {/* Main Card */}
          <div className="bg-white rounded-[32px] border border-subtle p-8 sm:p-12 card-shadow relative overflow-hidden min-h-[320px] flex flex-col justify-between">
            {/* Giant soft quotation mark in the background */}
            <div className="absolute top-6 right-8 text-[#FCECF3] pointer-events-none">
              <Quote className="w-36 h-36 rotate-180 opacity-40 fill-current" />
            </div>

            <div className="relative z-10 space-y-6">
              {/* Rating stars */}
              <div className="flex items-center gap-1 text-amber-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 fill-current ${i < currentReview.rating ? 'opacity-100' : 'opacity-20'}`}
                  />
                ))}
              </div>

              {/* Review Text */}
              <blockquote className="font-serif text-lg sm:text-xl lg:text-2xl font-light text-[#2C2C2C] leading-relaxed italic">
                "{currentReview.text}"
              </blockquote>
            </div>

            {/* Client Signature and details */}
            <div className="relative z-10 pt-8 border-t border-[#F1D7E3]/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-8">
              <div>
                <div className="font-serif text-lg font-bold text-[#2C2C2C]">{currentReview.name}</div>
                <div className="text-xs uppercase tracking-wider text-[#D96A9A] font-bold mt-0.5">{currentReview.role}</div>
              </div>
              <div className="bg-[#FFF7FA] px-4 py-2 rounded-xl border border-[#F1D7E3] text-left sm:text-right">
                <span className="text-[10px] uppercase tracking-wider text-[#6F6F6F] block">Service enjoyed</span>
                <span className="text-xs font-semibold text-[#2C2C2C]">{currentReview.service}</span>
              </div>
            </div>

          </div>

          {/* Carousel Arrows */}
          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={handlePrev}
              className="w-12 h-12 rounded-full border border-[#F1D7E3] bg-white hover:bg-[#FCECF3] hover:border-[#D96A9A] flex items-center justify-center text-[#2C2C2C] hover:text-[#D96A9A] transition-all shadow-sm"
              aria-label="Previous testimonial"
              id="testimonial-prev"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={handleNext}
              className="w-12 h-12 rounded-full border border-[#F1D7E3] bg-white hover:bg-[#FCECF3] hover:border-[#D96A9A] flex items-center justify-center text-[#2C2C2C] hover:text-[#D96A9A] transition-all shadow-sm"
              aria-label="Next testimonial"
              id="testimonial-next"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
