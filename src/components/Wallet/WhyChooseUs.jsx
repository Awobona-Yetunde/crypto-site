import React from 'react';
import Card from '../Card';
import { DollarSign, Box, Container } from 'lucide-react';

const WhyChooseUs = () => {
  const features = [
    {
      icon: Box,
      title: "Proven Expertise",
      text: "We’ve successfully recovered access to thousands of wallets.",
    },
    {
      icon: Container,
      title: "Advanced Tools",
      text: "We use cutting-edge technology to solve even the most complex cases.",
    },
    {
      icon: DollarSign,
      title: "No Recovery, No Fee",
      text: "You only pay if we successfully recover your wallet.",
    },
  ];

  return (
    <section className="py-16 px-4 md:px-8 lg:px-16 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12 flex items-start gap-4 md:gap-8">
          <div className="flex-1">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Us
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl">
              Provides advanced threat detection, real-time monitoring,
              proactive defense, and seamless integration for comprehensive
              protection of all connected devices, ensuring quick response to
              threats.
            </p>
          </div>
          <div className="w-0.5 bg-blue-600 h-24 md:h-32 flex-shrink-0 hidden sm:block"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card
              key={index}
              {...feature}
              bgColor={index === 0 ? "bg-blue-50" : "bg-white"}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
