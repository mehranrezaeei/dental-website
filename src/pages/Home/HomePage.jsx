import React from "react";
import Navbar from "src/components/Navbar";
import HeroSection from "./Sections/HeroSection";
import IntroCards from "./Sections/IntroCards";
import ContactSection from "./Sections/ContactSection";
import BookingSection from "./Sections/BookingSection";
import SpecialistsSection from "./Sections/SpecialistsSection";
import ClientsSection from "./Sections/ClientsSection";
import ArticlesSection from "./Sections/ArticlesSection";
import Footer from "src/components/Footer";
import FaqSection from "./Sections/FaqSection";

const HomePage = () => {
  return (
    <div className="w-full flex flex-col overflow-hidden">
      <HeroSection />

      {/* Cards */}
      <IntroCards />

      {/* Contact Form  */}
      <ContactSection />

      {/* Booking */}
      <BookingSection />

      {/* Meet Specialists Section */}
      <SpecialistsSection />

      {/* Clients Comments */}
      <ClientsSection />

      {/* Articles and News */}
      <ArticlesSection />

      {/* Faq */}
      <FaqSection />
    </div>
  );
};

export default HomePage;
