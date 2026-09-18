import React from "react";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import CategoryBar from "@/components/CategoryBar";
import PromoBanners from "@/components/PromoBanners";
import DealsSection from "@/components/DealsSection";
import TrustFeatures from "@/components/TrustFeatures";
import NewArrivals from "@/components/NewArrivals";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col justify-between">
      <div>
        <Header />
        <Navbar />
        <HeroSection />
        <CategoryBar />
        <PromoBanners />
        <DealsSection />
        <TrustFeatures />
        <NewArrivals />
        <Newsletter />
      </div>
      <Footer />
    </main>
  );
}
