// components/Footer.jsx
import React from "react";

const Footer = () => {
  return (
    <footer className="bg-[url('/images/hero.jpg')] bg-cover bg-center bg-fixed  ">
      <div className="bg-blue-900/70 text-white px-4 py-8 md:py-12 md:px-4">
        <div className="mx-auto max-w-6xl grid grid-cols-1 gap-6 md:grid-cols-4 md:gap-12">
          {/* Company Column */}
          <div className="flex flex-col">
            <h3 className="mb-4 text-2xl font-bold text-white">CHAINSOLF</h3>
            <p className="text-sm text-gray-200">
              We operate with honesty and transparency, always putting your
              interests first, Our team brings decades of combined experience in
              blockchain, cybersecurity, and legal recovery. We use the latest
              tools and techniques to stay ahead of scammers and recover your
              funds.
            </p>
          </div>

          {/* Products Column */}
          <div className="flex flex-col">
            <h4 className="mb-3 text-lg font-semibold text-white">About</h4>
            <ul className="list-none space-y-2">
              <li>
                <a
                  href="#"
                  className="block text-sm text-gray-200 no-underline transition-colors hover:text-white"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/about-us"
                  className="block text-sm text-gray-200 no-underline transition-colors hover:text-white"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="/testimonials"
                  className="block text-sm text-gray-200 no-underline transition-colors hover:text-white"
                >
                  Testimonials
                </a>
              </li>
            </ul>
          </div>

          <div className="flex flex-col">
            <h4 className="mb-3 text-lg font-semibold text-white">Services</h4>
            <ul className="list-none space-y-2">
              <li>
                <a
                  href="/wallet-recovery"
                  className="block text-sm text-gray-200 no-underline transition-colors hover:text-white"
                >
                  Wallet Recovery
                </a>
              </li>
              <li>
                <a
                  href="crypto-recovery"
                  className="block text-sm text-gray-200 no-underline transition-colors hover:text-white"
                >
                  Crypto Scam Recovery
                </a>
              </li>
              <li>
                <a
                  href="/pishing-protection"
                  className="block text-sm text-gray-200 no-underline transition-colors hover:text-white"
                >
                  Phishing Protection
                </a>
              </li>
              <li>
                <a
                  href="/scam-awareness"
                  className="block text-sm text-gray-200 no-underline transition-colors hover:text-white"
                >
                  Scam Awareness
                </a>
              </li>
              <li>
                <a
                  href="/investment-scams-recovery"
                  className="block text-sm text-gray-200 no-underline transition-colors hover:text-white"
                >
                  Investment Scams Recovery
                </a>
              </li>
            </ul>
          </div>

          <div className="flex flex-col">
            <h4 className="mb-3 text-lg font-semibold text-white">
              Need Help?
            </h4>
            <ul className="list-none space-y-2">
              <li>
                <a
                  href="/contact"
                  className="block text-sm text-gray-200 no-underline transition-colors hover:text-white"
                >
                  Contact Us
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="text-center mt-4 md:hidden">
          <p className="text-gray-200 text-sm">
            Copyright © 2025 Chainsolf, All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
