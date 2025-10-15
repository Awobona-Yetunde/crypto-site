"use client";
import React, { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);

  const handleMenuItemClick = () => {
    setIsMenuOpen(false);
    setIsServicesOpen(false);
  };

  const servicesLinks = [
    { name: "Wallet Recovery", href: "/wallet-recovery" },
    { name: "Crypto Scam Recovery", href: "/crypto-recovery" },
    { name: "Phishing Protection", href: "/pishing-protection" },
    { name: "Scam Awareness", href: "/scam-awareness" },
    { name: "Investment Scams Recovery", href: "/investment-scams-recovery" },
  ];

  return (
    <header className="sticky z-10 top-0 py-4 sm:py-5 bg-white px-4 sm:px-6 md:px-8 shadow-md">
      <div className="flex justify-between items-center">
        <div className="text-black">
          <h1 className="text-lg sm:text-xl md:text-2xl font-bold">
            CHAINSOLF
          </h1>
        </div>
        <nav className="hidden md:flex gap-6 md:gap-8 items-center text-black">
          <a
            href="#hero"
            className="hover:text-purple-600 text-sm md:text-base transition-colors duration-200"
          >
            HOME
          </a>
          <a
            href="/about-us"
            className="hover:text-purple-600 text-sm md:text-base transition-colors duration-200"
          >
            ABOUT
          </a>
          <div
            className="relative"
            onMouseEnter={() => setIsServicesOpen(true)}
            onMouseLeave={() => setIsServicesOpen(false)}
          >
            <button
              className="flex items-center gap-1 hover:text-purple-600 text-sm md:text-base transition-colors duration-200"
              aria-haspopup="true"
              aria-expanded={isServicesOpen}
            >
              OUR SERVICES
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  isServicesOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {isServicesOpen && (
              <div className="absolute top-full left-0 bg-white shadow-lg rounded-md py-2 w-48">
                {servicesLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className="block px-4 py-2 text-sm text-black hover:bg-purple-100 hover:text-purple-600"
                    onClick={handleMenuItemClick}
                  >
                    {link.name}
                  </a>
                ))}
              </div>
            )}
          </div>
          <a
            href="/testimonials"
            className="hover:text-purple-600 text-sm md:text-base transition-colors duration-200"
          >
            FEEDBACK
          </a>
          <a
            href="/contact"
            className="hover:text-purple-600 text-sm md:text-base transition-colors duration-200"
          >
            Contact
          </a>
        </nav>
        <div className="md:hidden">
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          >
            {isMenuOpen ? (
              <X className="w-6 h-6 text-black" />
            ) : (
              <Menu className="w-6 h-6 text-black" />
            )}
          </button>
          {isMenuOpen && (
            <nav className="absolute top-full left-0 right-0 bg-white w-full rounded-b-lg text-center p-4 flex flex-col gap-3 shadow-md">
              <a
                href="#hero"
                className="text-black hover:text-purple-600 text-sm"
                onClick={handleMenuItemClick}
              >
                HOME
              </a>
              <a
                href="/about-us"
                className="text-black hover:text-purple-600 text-sm"
                onClick={handleMenuItemClick}
              >
                ABOUT
              </a>
              <div className="relative">
                <button
                  className="flex items-center justify-center w-full text-black hover:text-purple-600 text-sm"
                  onClick={() => setIsServicesOpen(!isServicesOpen)}
                  aria-haspopup="true"
                  aria-expanded={isServicesOpen}
                >
                  OUR SERVICES
                  <ChevronDown
                    className={`w-4 h-4 ml-1 transition-transform ${
                      isServicesOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isServicesOpen && (
                  <div className="flex flex-col gap-2 mt-2">
                    {servicesLinks.map((link) => (
                      <a
                        key={link.name}
                        href={link.href}
                        className="text-black hover:text-purple-600 text-sm"
                        onClick={handleMenuItemClick}
                      >
                        {link.name}
                      </a>
                    ))}
                  </div>
                )}
              </div>
              <a
                href="/testimonials"
                className="text-black hover:text-purple-600 text-sm"
                onClick={handleMenuItemClick}
              >
                FEEDBACK
              </a>
              <a
                href="/contact"
                className="text-black hover:text-purple-600 text-sm"
                onClick={handleMenuItemClick}
              >
                Contact
              </a>
            </nav>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
