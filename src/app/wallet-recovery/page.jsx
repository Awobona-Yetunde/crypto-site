import Footer from '@/components/Footer';
import Header from '@/components/Header';
import Solution from '@/components/Wallet/Solution';
import WalletHero from '@/components/Wallet/WalletHero';
import WhyChooseUs from '@/components/Wallet/WhyChooseUs';
import React from 'react';

const page = () => {
  return (
    <div>
      <Header/>
      <WalletHero/>
      <Solution/>
      <WhyChooseUs/>
      <Footer/>
    </div>
  );
}

export default page;
