import Footer from '@/components/Footer';
import Header from '@/components/Header';
import TestimonialHero from '@/components/Testimonials/TestimonialHero';
import TestimonialsSection from '@/components/TestimonialsSection';
import React from 'react';

const page = () => {
  return (
    <div>
      <Header/>
      <TestimonialHero/>
      <TestimonialsSection/>
      <Footer/>
    </div>
  );
}

export default page;
