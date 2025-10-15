// components/AboutSection.jsx
import React from "react";
import { CheckCircle } from "lucide-react";

const About = () => {

  return (
    <section className="py-16 px-4 md:px-8 lg:px-16 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="order-2 lg:order-1">
            <div className="flex items-start gap-4 mb-8 ">
              <div className="w-0.5 bg-blue-600 h-170 lg:h-150 md:h-125 flex-shrink-0  sm:block"></div>
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                  ABOUT US
                </h2>
                <p className="text-gray-600 mb-8">
                  We’re on a mission to help individuals and businesses recover
                  stolen or lost cryptocurrency. With a team of blockchain
                  forensic experts, cybersecurity specialists, and legal
                  advisors, we’ve successfully recovered millions in crypto
                  assets for clients worldwide.
                </p>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                  HOW WE BECAME CRYPTO RECOVERY EXPERTS
                </h2>
                <p className="text-gray-600 mb-5">
                  Like many in the crypto world, we’ve seen the devastating
                  impact of scams firsthand. In 2016, our founder, fell victim
                  to a sophisticated phishing scam that resulted in the loss of
                  urge amount of Bitcoin. Frustrated by the lack of reliable
                  recovery options, he decided to take matters into their own
                  hands.
                </p>
                <p className="text-gray-600 mb-5">
                  Teaming up with blockchain developers, cybersecurity experts,
                  and legal professionals, he built a solution that not only
                  recovered their own funds but also helped others in similar
                  situations. What started as a personal mission soon grew into
                  Recotrix.
                </p>
                <p className="text-gray-600">
                  Today, we’re proud to have recovered millions of dollars in
                  stolen crypto for clients worldwide. But our story isn’t just
                  about recovery – it’s about resilience, innovation, and a
                  commitment to making the crypto world a safer place for
                  everyone.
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

export default About;
