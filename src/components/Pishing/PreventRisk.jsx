import { Wallet } from "lucide-react";
import React from "react";
import Card from "../Card";

const PreventRisk = () => {
  return (
    <section className="py-16 px-4 md:px-8 lg:px-16 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12 flex items-start gap-4 md:gap-8">
          <div className="flex-1">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Designed to prevent risk
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl">
              Phishing attacks are one of the most common and dangerous threats
              in the crypto world, costing victims millions every year. Scammers
              are getting smarter, but so are we. Our Phishing Protection
              services are designed to safeguard your assets, secure your
              accounts, and give you peace of mind. With cutting-edge tools,
              expert training, and 24/7 monitoring, we help you stay one step
              ahead of scammers. Don’t let your hard-earned crypto fall into the
              wrong hands – let us help you stay safe.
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
            title="What Is Phishing?"
            text="Phishing is a type of cyberattack where scammers trick victims into revealing sensitive information, such as private keys, passwords, or recovery phrases. These attacks often involve:
            
            Fake Websites
            Spoofed Emails
            Social Media Messages

            Phishing attacks are highly effective because they exploit human psychology, using urgency, fear, or excitement to manipulate victims into taking action.
            "

            // bgColor={index === 0 ? "bg-blue-50" : "bg-white"}
          />
        </div>
      </div>
    </section>
  );
};

export default PreventRisk;
