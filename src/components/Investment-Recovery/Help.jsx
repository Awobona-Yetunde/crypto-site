import React from "react";
import Card from "../Card";
import { Mail, Wallet, Container, Phone } from "lucide-react";

const Help = () => {
  const features = [
    {
      icon: Mail,
      title: "Phishing Protection",
      text: "Real-time monitoring and proactive and measures to identify and threats.",
    },
    {
      icon: Container,
      title: "NFT Scam Recovery",
      text: "Real-time monitoring and proactive and measures to identify and threats.",
    },
    {
      icon: Phone,
      title: "Scam Awareness Training",
      text: "Real-time monitoring and proactive and measures to identify and threats.",
    },
  ];

  return (
    <section className="py-16 px-4 md:px-8 lg:px-16 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12 flex items-start gap-4 md:gap-8">
          <div className="flex-1">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              How We Help Recover Funds Lost to Investment Scams
            </h2>
            <p className="text-lg max-w-2xl">
              Recovering funds lost to investment scams is a complex process,
              but our team has the expertise and tools to make it happen. Here’s
              how we can help:
            </p>
            <ul style={{ listStyleType: "disc", color: "#000000" }}>
              <li>
                We start by conducting a thorough investigation into your case.
                Our blockchain forensic experts analyze the transactions
                associated with the scam, tracing the flow of funds across the
                blockchain. This allows us to identify where your money went and
                who is behind the scam.
              </li>
              <li>
                Once we’ve gathered enough evidence, we create a customized
                recovery plan tailored to your specific situation. This may
                involve working with legal experts to take action against the
                scammers, collaborating with exchanges to freeze stolen funds,
                or using advanced techniques to trace and recover your crypto.
              </li>
              <li>
                Throughout the process, we keep you informed and involved,
                ensuring you understand each step and what to expect. Our goal
                is not only to recover your funds but also to provide you with
                peace of mind and a sense of justice.
              </li>
              <li>
                Education and Training: We offer personalized training to help
                you recognize and avoid phishing attempts.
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

export default Help;
