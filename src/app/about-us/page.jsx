"use client"
import About from '@/components/About-Us/About';
import AboutCard from '@/components/About-Us/AboutCard';
import AboutHero from '@/components/About-Us/AboutHero';
import Blockchain from '@/components/About-Us/Blockchain';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import React from 'react';

const page = () => {
  return (
    <div>
      <Header/>
      <AboutHero/>
      <About/>
      <AboutCard/>
      <Blockchain/>
      <Footer/>
    </div>
  );
}

export default page;
