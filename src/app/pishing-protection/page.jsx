import Footer from '@/components/Footer';
import Header from '@/components/Header';
import PishingHero from '@/components/Pishing/PishingHero';
import PreventRisk from '@/components/Pishing/PreventRisk';
import ProtectionServices from '@/components/Pishing/ProtectionServices';
import React from 'react';

const page = () => {
  return (
    <>
      <Header/>
      <PishingHero/>
      <PreventRisk/>
      <ProtectionServices/>
      <Footer/>
    </>
  );
}

export default page;
