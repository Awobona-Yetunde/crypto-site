import Header from '@/components/Header';
import Help from '@/components/Investment-Recovery/Help';
import RecoverFunds from '@/components/Investment-Recovery/RecoverFunds';
import RecoveryHero from '@/components/Investment-Recovery/RecoveryHero';
import React from 'react';
import Footer from '@/components/Footer';

const page = () => {
  return (
    <>
      <Header/>
      <RecoveryHero/>
      <RecoverFunds/>
      <Help/>
      <Footer/>
    </>
  );
}

export default page;
