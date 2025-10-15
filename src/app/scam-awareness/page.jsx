import Footer from '@/components/Footer';
import Header from '@/components/Header';
import Awareness from '@/components/Scam-Recovery/Awareness';
import AwarenessHero from '@/components/Scam-Recovery/AwarenessHero';
import React from 'react';

const page = () => {
  return (
    <div>
      <Header/>
      <AwarenessHero/>
      <Awareness/>
      <Footer/>
    </div>
  );
}

export default page;
