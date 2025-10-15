// components/AboutSection.jsx
import React from "react";
import { CheckCircle } from "lucide-react";

const Blockchain = () => {
  return (
    <section className="py-16 px-4 md:px-8 lg:px-16 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="order-2 lg:order-1">
            <div className="flex items-start gap-4 mb-8 ">
              <div className="w-0.5 bg-blue-600 h-16 md:h-18 flex-shrink-0  sm:block"></div>
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                  How Blockchain Forensics Uncovers Crypto Fraud
                </h2>
                <p className="text-gray-600 mb-8">
                  Every crypto transaction leaves a trace. Our forensic experts
                  analyze blockchain data to trace stolen funds, identify
                  culprits, and build a recovery plan tailored to your case.
                </p>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <img
              src="/images/recover.jpg"
              alt="Team collaborating on innovative project"
              className="w-full h-64 md:h-80 lg:h-96 object-cover rounded-lg shadow-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Blockchain;
