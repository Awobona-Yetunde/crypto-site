import React from "react";

const Hero = () => {
  return (
    <section className="relative min-h-[calc(70vh-4rem)] md:min-h-[calc(90vh-6rem)] bg-[url('/images/hero.jpg')] bg-cover bg-center bg-no-repeat flex items-center px-5 text-white overflow-hidden">
      {/* Overlay for better text readability */}
      <div className="absolute inset-0 bg-black/50 z-0"></div>

      {/* Hero content */}
      <div className="relative max-w-full lg:max-w-1/2 px-10  lg:text-left">
        <h1 className="text-2xl md:text-4xl sm:text-3xl font-bold mb-5 tracking-tight leading-tight">
          YOUR CRYPTO IS NOT LOST FOREVER
        </h1>
        <p className="text-xl sm:text-base md:text-lg  mb-8 tracking-tight">
          Scammed? Hacked? Lost access to your wallet? Our expert team has
          recovered millions in stolen cryptocurrency. Don’t let fraudsters win,
          let us help you reclaim what’s yours.
        </p>
        <div className="flex gap-3 flex-row ">
          <button className="hover:text-blue-700 text-white px-6 py-3 rounded-md font-medium transition-colors duration-300 w-full lg:w-auto">
            CONTACT US
          </button>
          <button className="bg-blue-800 hover:border-blue-800 text-white px-6 py-3 rounded-md font-medium transition-colors duration-300 w-full lg:w-auto">
            LEARN MORE
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
