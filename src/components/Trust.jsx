import React from 'react';
import { Wallet, Shield, Users, BarChart3, Clock, Settings } from 'lucide-react';
import Card from './Card';

const Trust = () => {
  const features = [
    {
      icon: Wallet,
      title: "Crypto Scam Recovery",
      text: "Real-time monitoring and proactive and measures to identify and threats.",
    },
    {
      icon: Shield,
      title: "Wallet Recovery",
      text: "Real-time monitoring and proactive and measures to identify and threats.",
    },
    {
      icon: Users,
      title: "Romance Scam",
      text: "Real-time monitoring and proactive and measures to identify and threats.",
    },
    {
      icon: BarChart3,
      title: "Phishing Protection",
      text: "Real-time monitoring and proactive and measures to identify and threats.",
    },
    {
      icon: Clock,
      title: "NFT Scam Recovery",
      text: "Real-time monitoring and proactive and measures to identify and threats.",
    },
    {
      icon: Settings,
      title: "Scam Awareness Training",
      text: "Real-time monitoring and proactive and measures to identify and threats.",
    },
  ];

  return (
    <section className="py-16 px-4 md:px-8 lg:px-16 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12 flex items-start gap-4 md:gap-8">
          <div className="w-0.5 bg-blue-600 h-24 md:h-12 flex-shrink-0 hidden sm:block"></div>
          <div className="flex-1">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">
              Your trusted partner in our cyber security solutions
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl">
              Chainsolf is more than just a recovery firm, we’re your advocates
              in the fight against crypto fraud. With a team of blockchain
              forensic experts, cybersecurity professionals, and legal advisors,
              we’ve helped thousands of clients recover their stolen or lost
              crypto assets.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card
              key={index}
              {...feature}
              bgColor={index === 0 ? "bg-blue-900" : "bg-white"}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Trust;
