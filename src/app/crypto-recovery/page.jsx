import Footer from '@/components/Footer';
import Header from '@/components/Header';
import CrytoScam from '@/components/Scam-Recovery/CrytoScam';
import ScamHero from '@/components/Scam-Recovery/ScamHero';
import Understanding from '@/components/Scam-Recovery/Understanding';
import React from 'react';

const page = () => {
  return (
    <div>
      <Header/>
      <ScamHero/>
      <Understanding/>
      <CrytoScam/>
      <Footer/>
    </div>
  );
}

export default page;
