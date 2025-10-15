// components/AboutSection.jsx
import React from "react";
import { CheckCircle } from "lucide-react";

const ContactAddress = () => {
  const points = [
    {
      title: "Our Office",
      text: "hare your case details with us in a free, no-obligation consultation.",
    },
    {
      title: "Email",
      text: "Our experts analyze your case and create a customized recovery strategy.",
    },
  ];

  return (
    <section className="py-16 px-4 md:px-8 lg:px-16 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="order-2 lg:order-1">
            <div className="flex items-start gap-4 mb-8 ">
              <div className="w-0.5 bg-blue-600 h-10 md:h-12 flex-shrink-0  sm:block"></div>
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                  Get in Touch
                </h2>
                <p className="text-gray-600">
                  We are committed to providing top-tier support and clear
                  communication to all our users. Whether you have a question,
                  need assistance, or simply want to learn more about our
                  services, we’re here to help.
                </p>
              </div>
            </div>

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

export default ContactAddress;
