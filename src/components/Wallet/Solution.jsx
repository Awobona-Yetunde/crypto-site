import { Wallet } from 'lucide-react';
import React from 'react';
import Card from '../Card';

const Solution = () => {
  return (
    <section className="py-16 px-4 md:px-8 lg:px-16 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12 flex items-start gap-4 md:gap-8">
          <div className="flex-1">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              our solutions provide seamless protection
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl">
              Lost your wallet password, private key, or recovery phrase? Don’t
              panic. Our expert team specializes in recovering access to crypto
              wallets, ensuring you don’t lose your hard-earned assets. With a
              proven track record and cutting-edge tools, we’re here to help you
              reclaim what’s yours.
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card
            Icon="Wallet"
            title="What Is Wallet Recovery?"
            text="Crypto wallets are secure by design, but losing access to them can happen to anyone. Whether you’ve forgotten your password, lost your private key, or experienced a hardware failure, wallet recovery is the process of regaining access to your funds. Our team uses advanced techniques to help you recover your wallet and secure your assets. Common Wallet Recovery Scenarios We Handle"

            // bgColor={index === 0 ? "bg-blue-50" : "bg-white"}
          />
        </div>
      </div>
    </section>
  );
}

export default Solution;
