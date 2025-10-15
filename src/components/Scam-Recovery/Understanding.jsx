import { Wallet } from "lucide-react";
import React from "react";
import Card from "../Card";
import { Key, UserRoundX, DollarSign, Box } from "lucide-react";

const Understanding = () => {
  const features = [
    {
      icon: Key,
      title: "Trace Stolen Funds",
    },
    {
      icon: UserRoundX,
      title: "Identify Scammers",
    },
    {
      icon: Box,
      title: "Recover Assets",
    },
    {
      icon: DollarSign,
      title: "Prevent Future Scams",
    },
  ];
  return (
    <section className="py-16 px-4 md:px-8 lg:px-16 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12 flex items-start gap-4 md:gap-8">
          <div className="flex-1">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Deep understanding of blockchain technology
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl">
              Fallen victim to a crypto scam? You’re not alone, and you’re not
              without hope. Our expert team has helped thousands of clients
              recover millions in stolen crypto. From phishing scams to fake
              ICOs, we’ve seen it all – and we know how to get your funds back.
            </p>
            <p className="text-lg text-gray-600 max-w-2xl">
              We secure laptops, smartphones, servers, and IoT devices from
              malware, ransomware, and unauthorized access. Designed for
              scalability and ease of integration, our solutions provide
              seamless protection, enabling your business to operate safely in
              today’s digital landscape.
            </p>
          </div>
          <div className="w-0.5 bg-blue-600 h-24 md:h-32 flex-shrink-0 hidden sm:block"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 py-5">
          <Card
            Icon="Wallet"
            title="What Is Crypto Scam Recovery?"
            text="Crypto scam recovery is the process of tracing, identifying, and reclaiming funds lost to fraudulent schemes in the cryptocurrency space. Scammers use a variety of tactics to steal crypto, but every transaction leaves a trace on the blockchain. Our team of blockchain forensic experts, cybersecurity specialists, and legal advisors uses advanced tools and techniques to:"

            
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card
              key={index}
              {...feature}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Understanding;
