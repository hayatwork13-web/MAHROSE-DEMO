import React, { useState } from "react";
import { MessageCircle, Calendar, Sparkles, CheckSquare, Clock } from "lucide-react";

export default function BookingCTA() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("Bridal Makeup HD");
  const [date, setDate] = useState("");
  const [timeSlot, setTimeSlot] = useState("Afternoon (1:00 PM - 5:00 PM)");

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Construct pre-filled elegant WhatsApp message
    const rawMessage = `Hello MahRose Beauty Parlour,\n\nI would like to request a beauty appointment:\n\n• Name: ${name || "Guest"}\n• Phone: ${phone || "Not specified"}\n• Desired Treatment: ${service}\n• Requested Date: ${date || "Flexible"}\n• Preferred Time: ${timeSlot}\n\nPlease confirm availability! Thank you.`;
    
    const encodedMessage = encodeURIComponent(rawMessage);
    const finalWhatsappUrl = `https://wa.me/92222720286?text=${encodedMessage}`;
    
    // Redirect
    window.location.href = finalWhatsappUrl;
  };

  const servicesOption = [
    "Bridal Makeup HD (Signature Barat)",
    "Valima Makeup (Pastel Dewy)",
    "Engagement / Nikkah Glow Makeup",
    "Signature Party Makeup Package",
    "Keratin Protein Infusion Treatment",
    "Hair Botox Repair & Restore Spa",
    "HydraGlow Diamond Facial",
    "Organic Whitening Facial",
    "Royal Rose Manicure & Pedicure",
    "Full Body Premium Waxing",
    "General Salon Inquiries"
  ];

  return (
    <section id="booking-cta" className="py-24 bg-[#FFF7FA] relative overflow-hidden">
      {/* Decorative floral elements */}
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 rounded-full bg-[#FCECF3] blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-15%] right-[-10%] w-96 h-96 rounded-full bg-[#F1D7E3]/60 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Conversational copy & details */}
          <div className="lg:col-span-6 space-y-8 text-center lg:text-left">
            <div className="space-y-3">
              <span className="text-xs uppercase tracking-[0.3em] text-[#D96A9A] font-semibold block">
                Instant Online Booking
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-[#2C2C2C] tracking-tight">
                Design Your <span className="font-semibold text-[#D96A9A] italic">Luxe Experience</span>
              </h2>
              <div className="h-0.5 w-16 bg-[#D96A9A] mx-auto lg:mx-0 mt-2" />
            </div>

            <p className="text-[#6F6F6F] text-sm sm:text-base leading-relaxed font-light">
              Ready to feel completely rejuvenated and radiant? Use our live interactive appointment planner on the right. Simply select your desired luxury treatments, schedule preferences, and instantly connect with our front desk coordinators on WhatsApp.
            </p>

            {/* Micro value statements */}
            <div className="space-y-4 pt-4">
              <div className="flex items-center justify-center lg:justify-start gap-3">
                <div className="w-5 h-5 rounded-full bg-[#FCECF3] flex items-center justify-center text-[#D96A9A]">
                  <Sparkles className="w-3.5 h-3.5" />
                </div>
                <span className="text-xs font-semibold text-[#2C2C2C]">Response within 15-30 minutes</span>
              </div>
              <div className="flex items-center justify-center lg:justify-start gap-3">
                <div className="w-5 h-5 rounded-full bg-[#FCECF3] flex items-center justify-center text-[#D96A9A]">
                  <Calendar className="w-3.5 h-3.5" />
                </div>
                <span className="text-xs font-semibold text-[#2C2C2C]">Reschedule anytime with absolute zero penalties</span>
              </div>
            </div>
          </div>

          {/* Right Column: High-conversion interactive form */}
          <div className="lg:col-span-6">
            <div className="bg-white border border-subtle rounded-[32px] p-8 card-shadow relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#D96A9A] to-[#C8899B]" />
              
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="font-serif text-xl font-bold text-[#2C2C2C]">Appointment Planner</h3>
                  <p className="text-[10px] text-[#6F6F6F] uppercase tracking-wider mt-1">Request slots in 60 seconds</p>
                </div>

                <form onSubmit={handleBookingSubmit} className="space-y-4">
                  {/* Name field */}
                  <div className="space-y-1">
                    <label htmlFor="booking-name" className="text-[10px] uppercase tracking-widest text-[#2C2C2C] font-bold">Your full name</label>
                    <input
                      type="text"
                      id="booking-name"
                      required
                      placeholder="e.g. Saba Memon"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-[#FFF7FA] border border-[#F1D7E3] focus:border-[#D96A9A] rounded-xl px-4 py-3 text-xs text-[#2C2C2C] outline-none transition-all"
                    />
                  </div>

                  {/* Phone field */}
                  <div className="space-y-1">
                    <label htmlFor="booking-phone" className="text-[10px] uppercase tracking-widest text-[#2C2C2C] font-bold">WhatsApp Phone number</label>
                    <input
                      type="tel"
                      id="booking-phone"
                      required
                      placeholder="e.g. +92 333 1234567"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-[#FFF7FA] border border-[#F1D7E3] focus:border-[#D96A9A] rounded-xl px-4 py-3 text-xs text-[#2C2C2C] outline-none transition-all"
                    />
                  </div>

                  {/* Service Selector */}
                  <div className="space-y-1">
                    <label htmlFor="booking-service" className="text-[10px] uppercase tracking-widest text-[#2C2C2C] font-bold">Select service / treatment</label>
                    <select
                      id="booking-service"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full bg-[#FFF7FA] border border-[#F1D7E3] focus:border-[#D96A9A] rounded-xl px-4 py-3 text-xs text-[#2C2C2C] outline-none transition-all"
                    >
                      {servicesOption.map((option, idx) => (
                        <option key={idx} value={option}>{option}</option>
                      ))}
                    </select>
                  </div>

                  {/* Grid for date and time */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label htmlFor="booking-date" className="text-[10px] uppercase tracking-widest text-[#2C2C2C] font-bold">Preferred date</label>
                      <input
                        type="date"
                        id="booking-date"
                        required
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full bg-[#FFF7FA] border border-[#F1D7E3] focus:border-[#D96A9A] rounded-xl px-4 py-3 text-xs text-[#2C2C2C] outline-none transition-all"
                      />
                    </div>

                    <div className="space-y-1">
                      <label htmlFor="booking-time" className="text-[10px] uppercase tracking-widest text-[#2C2C2C] font-bold">Time slot preference</label>
                      <select
                        id="booking-time"
                        value={timeSlot}
                        onChange={(e) => setTimeSlot(e.target.value)}
                        className="w-full bg-[#FFF7FA] border border-[#F1D7E3] focus:border-[#D96A9A] rounded-xl px-4 py-3 text-xs text-[#2C2C2C] outline-none transition-all"
                      >
                        <option value="Morning (9:30 AM - 1:00 PM)">Morning (9:30 AM - 1:00 PM)</option>
                        <option value="Afternoon (1:00 PM - 5:00 PM)">Afternoon (1:00 PM - 5:00 PM)</option>
                        <option value="Evening (5:00 PM - 8:30 PM)">Evening (5:00 PM - 8:30 PM)</option>
                      </select>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full bg-[#D96A9A] hover:bg-[#c55d89] text-white py-4 rounded-xl text-xs font-bold tracking-widest uppercase shadow-md hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2 mt-4"
                    id="submit-booking-planner"
                  >
                    <MessageCircle className="w-4 h-4 fill-white" />
                    <span>Send Booking Request on WhatsApp</span>
                  </button>
                </form>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
