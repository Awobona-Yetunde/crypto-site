import React from 'react';
import Card from './Card';
import { Shield } from 'lucide-react';

const Time = () => {
  const features = [
    {
      imageSrc: "/images/time1.jpg",
      title: "Scam Evaluation",
      text: "We thoroughly analyze your case to determine the type and scale of the fraud, helping us craft the most effective recovery strategy.",
    },
    {
      imageSrc: "/images/time2.jpg",
      title: "Transaction & Blockchain Analysis",
      text: "Our recovery team tracks stolen funds across digital ledgers, bank accounts, and payment networks to uncover exactly where your money went.",
    },
    {
      imageSrc: "/images/time2.jpg",
      title: "Risk & Recovery Assessment",
      text: "We assess the likelihood of recovery and advise you on the most viable paths—be it chargebacks, legal enforcement, or crypto tracing.",
    },
  ];

  return (
    <section className="py-16 px-4 md:px-8 lg:px-16 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12 flex items-start gap-4 md:gap-8">
          <div className="w-0.5 bg-blue-600 h-9 md:h-11 flex-shrink-0  sm:block"></div>
          <div className="flex-1">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">
              Time is Critical
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl">
              The sooner you act, the higher the chances of recovery. Delays can
              result in permanent loss. Our team is ready to assess your case
              and initiate the recovery process immediately.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card
              key={index}
              {...feature}
              // bgColor={index === 0 ? "bg-blue-50" : "bg-white"}
            />
          ))}
        </div>
      </div>
    </section>
  );
    

}

export default Time;
