// components/AboutSection.jsx
import React from "react";
import { CheckCircle } from "lucide-react";

const RecoverSteps = () => {
  const points = [
    {
      title: "Free Consultation",
      text: "hare your case details with us in a free, no-obligation consultation.",
    },
    {
      title: "Recovery Plan",
      text: "Our experts analyze your case and create a customized recovery strategy.",
    },
    {
      title: "Funds Recovered",
      text: "We work tirelessly to trace and recover your crypto, then return it to you securely.",
    },
  ];

  return (
    <section className="py-16 px-4 md:px-8 lg:px-16 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Content */}
          <div className="order-2 lg:order-1">
            {/* Heading with vertical line on the left */}
            <div className="flex items-start gap-4 mb-8 ">
              <div className="w-0.5 bg-blue-600 h-18 md:h-10 flex-shrink-0  sm:block"></div>
              <h2 className="text-3xl md:text-4xl font-bold text-blue-900">
                Recover Your Crypto in 3 Simple Steps
              </h2>
            </div>

            {/* List of points with check icons */}
            <div className="space-y-6">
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

          {/* Right: Image */}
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

export default RecoverSteps;
