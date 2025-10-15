import React from 'react';
import { CheckCircle } from 'lucide-react';

const CrytoScam = () => {
    const points = [
      {
        title: "Fake ICOs",
      },
      {
        title: "Ponzi Schemes",
      },
      {
        title: "Romance Scams",
      },
      {
        title: "Rug Pulls",
      },
      {
        title: "Pump-and-Dump Schemes",
      },
      {
        title: "Impersonation Scams",
      },
      {
        title: "Giveaway Scams",
      },
    ];
  return (
    <div className="mb-12 py-16 px-4 md:px-8 lg:px-16 items-start gap-4 md:gap-8">
      <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
        How Crypto Scams Happens
      </h2>
      <p className="text-lg text-gray-600 max-w-2xl">
        Crypto scams are becoming increasingly sophisticated, targeting both
        novice and experienced investors. Scammers exploit the decentralised and
        pseudonymous nature of cryptocurrency to steal funds, often leaving
        victims with little recourse. They use a variety of tactics to steal
        crypto, including:
      </p>
      <div className="space-y-6 py-5">
        {points.map((point, index) => (
          <div key={index} className="flex items-start gap-4">
            <CheckCircle className="w-6 h-6 text-blue-600 mt-1 flex-shrink-0" />
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {point.title}
              </h3>
              <p className="text-gray-600">{point.text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CrytoScam;
