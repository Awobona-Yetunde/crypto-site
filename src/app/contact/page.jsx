"use client"
import ContactAddress from '@/components/Contact/ContactAddress';
import ContactForm from '@/components/Contact/ContactForm';
import ContactHero from '@/components/Contact/ContactHero';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import React from 'react';

const page = () => {
  return (
    <div>
      <Header />
      <ContactHero />
      <ContactAddress />
      <ContactForm />
      <Footer />
    </div>
  );
}

export default page;
