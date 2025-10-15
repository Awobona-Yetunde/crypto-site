import React from "react";
import Card from "../Card";
import { DollarSign, Wallet, Container } from "lucide-react";

const ProtectionServices = () => {
  const features = [
    {
      icon: Wallet,
      title: "Lose Access to Your Wallet",
      text: "Scammers can drain your funds if they gain access to your private keys or recovery phrases.",
    },
    {
      icon: Container,
      title: "Compromise Your Accounts",
      text: "Phishing can lead to unauthorized access to your exchange or wallet accounts.",
    },
    {
      icon: DollarSign,
      title: "Fall Victim to Identity Theft",
      text: "Scammers can use your information for further attacks or fraud.",
    },
  ];

  return (
    <section className="py-16 px-4 md:px-8 lg:px-16 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12 flex items-start gap-4 md:gap-8">
          <div className="flex-1">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Phishing Protection Services
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl">
              We offer a comprehensive suite of services to protect you from
              phishing attacks:
            </p>
            <ul style={{ listStyleType: "disc", color: "#000000"
             }}>
              <li>
                Phishing Detection Tools: We provide advanced tools to identify
                and block phishing websites, emails, and messages in real-time.
              </li>
              <li>
                Security Audits: Our experts review your accounts and devices to
                identify vulnerabilities and recommend improvements.
              </li>
              <li>
                Two-Factor Authentication (2FA) Setup: We help you enable and
                manage 2FA for all your crypto accounts, adding an extra layer
                of security.
              </li>
              <li>
                Education and Training: We offer personalized training to help
                you recognize and avoid phishing attempts.
              </li>
              <li>
                24/7 Monitoring: Our team monitors your accounts for suspicious
                activity and alerts you immediately if a threat is detected.
              </li>
              <li>
                Incident Response: If you fall victim to a phishing attack, we
                provide immediate support to secure your accounts and recover
                your funds.
              </li>
            </ul>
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
};

export default ProtectionServices;
