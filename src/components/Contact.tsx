import React, { useState } from "react";
import { Phone, MapPin, Clock, MessageSquare, Sparkles, Navigation } from "lucide-react";

export default function Contact() {
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const handleMessageSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const rawMsg = `Hello MahRose Beauty Parlour,\n\nI have a general inquiry:\n\n• Subject: ${subject || "General Inquire"}\n• Message: ${message}`;
    const encoded = encodeURIComponent(rawMsg);
    window.location.href = `https://wa.me/92222720286?text=${encoded}`;
  };

  return (
    <section id="contact" className="py-24 bg-[#FCECF3]/40 border-t border-[#F1D7E3] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-xs uppercase tracking-[0.3em] text-[#D96A9A] font-semibold block">
            We'd Love To Hear From You
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-[#2C2C2C] tracking-tight">
            Contact & <span className="font-semibold text-[#D96A9A] italic">Location Details</span>
          </h2>
          <div className="h-0.5 w-16 bg-[#D96A9A] mx-auto mt-2" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Block: Contact coordinates */}
          <div className="lg:col-span-4 space-y-8 flex flex-col justify-between">
            
            {/* Quick Contact Info */}
            <div className="bg-white border border-subtle rounded-[32px] p-8 card-shadow space-y-6">
              <h3 className="font-serif text-xl font-bold text-[#2C2C2C]">Get In Touch</h3>
              
              <div className="space-y-4">
                {/* Phone */}
                <a href="tel:+92222720286" className="flex items-start gap-4 group">
                  <div className="w-10 h-10 rounded-xl bg-[#FCECF3] text-[#D96A9A] group-hover:bg-[#D96A9A] group-hover:text-white flex items-center justify-center shrink-0 transition-all duration-300">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-[#6F6F6F] block">Phone Contact</span>
                    <span className="text-sm font-bold text-[#2C2C2C] group-hover:text-[#D96A9A] transition-colors">+92 222 720286</span>
                  </div>
                </a>

                {/* Address */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#FCECF3] text-[#D96A9A] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-[#6F6F6F] block">Studio Address</span>
                    <span className="text-xs font-semibold text-[#2C2C2C] leading-relaxed block">
                      House 519/7 Saddar Near Cantonment Hospital, Cantonment, Hyderabad, Sindh, Pakistan
                    </span>
                  </div>
                </div>

                {/* Working hours */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#FCECF3] text-[#D96A9A] flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-[#6F6F6F] block">Salon timings</span>
                    <span className="text-xs font-bold text-[#2C2C2C] block">Open Daily: 9:30 AM - 8:30 PM</span>
                    <span className="text-[10px] text-[#6F6F6F] mt-0.5 block">Friday closed during prayer hours (12:30 PM - 2:30 PM)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Question Form */}
            <div className="bg-white border border-subtle rounded-[32px] p-8 card-shadow">
              <h3 className="font-serif text-lg font-bold text-[#2C2C2C] mb-4">Send a Quick Note</h3>
              <form onSubmit={handleMessageSubmit} className="space-y-3">
                <input
                  type="text"
                  required
                  placeholder="Subject (e.g. Bridal consultation)"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full bg-[#FFF7FA] border border-[#F1D7E3] focus:border-[#D96A9A] rounded-xl px-4 py-3 text-xs text-[#2C2C2C] outline-none transition-all"
                />
                <textarea
                  required
                  rows={3}
                  placeholder="Your message details here..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-[#FFF7FA] border border-[#F1D7E3] focus:border-[#D96A9A] rounded-xl px-4 py-3 text-xs text-[#2C2C2C] outline-none transition-all resize-none"
                />
                <button
                  type="submit"
                  className="w-full bg-[#D96A9A] hover:bg-[#c55d89] text-white py-2.5 rounded-xl text-xs font-bold tracking-wider uppercase transition-all"
                  id="contact-form-submit"
                >
                  Inquire Now
                </button>
              </form>
            </div>

          </div>

          {/* Right Block: Pure High-End Vector Map placeholder */}
          <div className="lg:col-span-8 bg-white border border-subtle rounded-[32px] p-8 card-shadow flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#C8899B] font-bold block mb-1">
                    Visual Location Guide
                  </span>
                  <h3 className="font-serif text-2xl font-semibold text-[#2C2C2C]">
                    Saddar Cantonment Map
                  </h3>
                </div>
                <div className="flex items-center gap-1 bg-[#FCECF3] text-[#D96A9A] border border-[#F1D7E3] px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
                  <Navigation className="w-3 h-3 fill-current" />
                  <span>Saddar, Hyderabad</span>
                </div>
              </div>
              <p className="text-xs text-[#6F6F6F] leading-relaxed font-light">
                Our luxury studio is situated in the prime, secure, and easily accessible central area of Saddar Cantonment, right near the Cantonment Hospital. Below is an aesthetic layout diagram of our vicinity.
              </p>
            </div>

            {/* High-End Vector Art Layout of the Map */}
            <div className="my-8 aspect-[2/1] border border-[#F1D7E3] rounded-2xl bg-[#FFF7FA] relative overflow-hidden p-6 flex flex-col justify-between">
              
              {/* Subtle map lines in the background */}
              <div className="absolute top-1/3 left-0 right-0 h-4 bg-[#FCECF3] border-y border-[#F1D7E3] transform -rotate-12" />
              <div className="absolute top-0 bottom-0 left-1/4 w-4 bg-[#FCECF3] border-x border-[#F1D7E3] transform rotate-12" />
              <div className="absolute top-0 bottom-0 right-1/3 w-6 bg-[#FCECF3] border-x border-[#F1D7E3] transform -rotate-45" />

              {/* Central Circle Highlight for Cantonment Hospital */}
              <div className="absolute top-1/4 left-1/3 bg-white border border-[#F1D7E3] rounded-2xl p-3 shadow-md text-center max-w-[120px] transform -translate-x-1/2">
                <span className="text-[9px] uppercase tracking-wider text-[#6F6F6F] block">Hospital</span>
                <span className="text-[10px] font-bold text-[#2C2C2C] leading-none block mt-1">Cantonment Hospital</span>
              </div>

              {/* Central Highlight for MahRose Beauty Parlour */}
              <div className="absolute top-1/2 left-2/3 bg-white border-2 border-[#D96A9A] rounded-2xl p-4 shadow-xl text-center max-w-[180px] transform -translate-x-1/2 -translate-y-1/2 z-10 animate-float">
                <div className="w-6 h-6 bg-[#D96A9A] text-white rounded-full flex items-center justify-center mx-auto mb-1 shadow-sm">
                  <Sparkles className="w-3.5 h-3.5 fill-current" />
                </div>
                <span className="text-[11px] font-serif font-bold text-[#2C2C2C] block">MahRose Salon</span>
                <span className="text-[8px] uppercase tracking-wider text-[#D96A9A] font-bold block mt-0.5">Saddar, Cantonment</span>
                <span className="text-[8px] text-[#6F6F6F] block mt-1">House 519/7</span>
              </div>

              {/* Saddar Road sign */}
              <div className="absolute bottom-6 left-12 bg-white/80 border border-[#F1D7E3] px-3 py-1 rounded-full text-[8px] uppercase tracking-widest text-[#6F6F6F]">
                Saddar Main Road
              </div>

              {/* Cantonment sign */}
              <div className="absolute top-6 right-12 bg-white/80 border border-[#F1D7E3] px-3 py-1 rounded-full text-[8px] uppercase tracking-widest text-[#6F6F6F]">
                Cantonment Area
              </div>

            </div>

            {/* Direct Google Maps Direction Link */}
            <div className="pt-4 border-t border-[#F1D7E3]/60 flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="text-xs text-[#6F6F6F] font-light">Looking for GPS coordinates? Reach us directly on WhatsApp.</span>
              <a
                href="https://wa.me/92222720286?text=Hello%20MahRose%20Beauty%20Parlour%2C%20could%20you%20please%20send%20me%20your%20exact%20Google%20Maps%20location%20pin%3F"
                target="_blank"
                referrerPolicy="no-referrer"
                className="flex items-center gap-2 bg-[#D96A9A] hover:bg-[#c55d89] text-white px-6 py-3 rounded-xl text-xs font-bold tracking-wider uppercase shadow-md transition-all duration-300"
                id="maps-direction-whatsapp"
              >
                <Navigation className="w-4 h-4 fill-white" />
                <span>Get Location Pin</span>
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
