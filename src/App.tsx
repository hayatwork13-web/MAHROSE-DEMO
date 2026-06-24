import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AboutUs from "./components/AboutUs";
import Services from "./components/Services";
import BridalExperience from "./components/BridalExperience";
import WhyChooseUs from "./components/WhyChooseUs";
import Testimonials from "./components/Testimonials";
import BookingCTA from "./components/BookingCTA";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col selection:bg-[#D96A9A] selection:text-white overflow-x-hidden bg-[#FFF7FA]" id="app-root">
      {/* Premium Navigation Header */}
      <Navbar />

      {/* Main Sections Body */}
      <main className="flex-grow">
        <Hero />
        <AboutUs />
        <Services />
        <BridalExperience />
        <WhyChooseUs />
        <Testimonials />
        <BookingCTA />
        <Contact />
      </main>

      {/* Elegant Footer */}
      <Footer />
    </div>
  );
}
