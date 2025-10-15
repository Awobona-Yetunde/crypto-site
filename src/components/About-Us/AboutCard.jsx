import React from "react";
import {
  Wallet,
  Users,
  BarChart3,
  Clock,
  Settings,
  Eye,
} from "lucide-react";
import Card from "@/components/Card";

const AboutCard = () => {
  const features = [
    {
      icon: Wallet,
      title: "Our Mission",
      text: "To empower victims of crypto fraud by providing fast, secure, and transparent recovery services. We believe that no one should lose their hard-earned assets to scammers, and we’re here to make sure they don’t.",
    },
    {
      icon: Eye,
      title: "Our Values",
      text: "We operate with honesty and transparency, always putting your interests first, Our team brings decades of combined experience in blockchain, cybersecurity, and legal recovery. We use the latest tools and techniques to stay ahead of scammers and recover your funds.",
    },
    {
      icon: Users,
      title: "Our Team",
      text: "Our team collaborates with blockchain developers, cybersecurity experts, and legal professionals, and law enforcement to track down fraudsters and recover your assets.",
    },
    {
      icon: BarChart3,
      title: "Our Approach",
      text: "We use cutting-edge tools to trace every transaction on the blockchain, uncovering the flow of stolen funds and identifying scammers.",
    },
  ];

  return (
    <section className="py-16 px-4 md:px-8 lg:px-16 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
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

export default AboutCard;
