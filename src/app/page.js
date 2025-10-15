import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import RecoverSteps from "@/components/RecoverSteps";
import TestimonialsSection from "@/components/TestimonialsSection";
import Time from "@/components/Time";
import Trust from "@/components/Trust";
import Image from "next/image";

export default function Home() {
  return (
    <>
    <Header/>
    <Hero/>
    <Trust/>
    <RecoverSteps/>
    <Time/>
    <TestimonialsSection/>
    <Footer/>
    </>
  );
}
