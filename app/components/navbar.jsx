import React, { useState } from "react";
import Image from "next/image";
import { assets } from "../assets/assets";

const Navbar = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    // Add your dark mode logic here
  };

  const navItems = [
    { label: "Home", href: "#top" },
    { label: "About me", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "My Work", href: "#work" },
    { label: "Contact me", href: "#contact" },
  ];

  return (
    <>
      {/* Background decoration */}
      <div className="fixed top-0 right-0 w-11/12 -z-10 translate-y-[-80%]">
        <Image
          src={assets.header_bg_color}
          alt="Header background"
          className="w-full"
          priority
        />
      </div>

      <nav className="w-full fixed px-5 lg:px-8 xl:px-[8%] py-4 flex items-center justify-between z-50 backdrop-blur-sm">
        {/* Logo */}
        <a href="#top" className="focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 rounded">
          <Image
            src={assets.logo}
            alt="Company Logo"
            className="w-28 cursor-pointer mr-14"
            width={112}
            height={40}
            priority
          />
        </a>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex items-center gap-6 lg:gap-8 rounded-full px-12 py-3 bg-white bg-opacity-50 shadow-lg">
          {navItems.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                className="text-gray-700 hover:text-blue-600 transition-colors duration-200 font-medium focus:outline-none focus:text-blue-600"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right side buttons */}
        <div className="flex items-center gap-4">
          {/* Dark Mode Toggle */}
          <button
            onClick={toggleDarkMode}
            className="p-2 rounded-full hover:bg-gray-100 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
            aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
          >
            <Image
              src={assets.moon_icon}
              alt={isDarkMode ? "Light mode icon" : "Dark mode icon"}
              className="w-6"
              width={24}
              height={24}
            />
          </button>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2 rounded-full hover:bg-gray-100 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
          >
            <div className="w-6 h-6 flex flex-col justify-center items-center">
              <span className={`block w-5 h-0.5 bg-gray-700 transition-transform duration-200 ${isMenuOpen ? 'rotate-45 translate-y-0.5' : '-translate-y-1'}`}></span>
              <span className={`block w-5 h-0.5 bg-gray-700 transition-opacity duration-200 ${isMenuOpen ? 'opacity-0' : 'opacity-100'}`}></span>
              <span className={`block w-5 h-0.5 bg-gray-700 transition-transform duration-200 ${isMenuOpen ? '-rotate-45 -translate-y-0.5' : 'translate-y-1'}`}></span>
            </div>
          </button>

          {/* Contact Button - Desktop */}
          <a
            href="#contact"
            className="hidden lg:flex items-center gap-3 px-10 py-2.5 border border-gray-500 rounded-full hover:bg-gray-50 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            Contact{" "}
            <Image
              src={assets.arrow_icon}
              alt="Arrow icon"
              className="w-3"
              width={12}
              height={12}
            />
          </a>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-white shadow-lg rounded-b-lg mx-5 mt-2 py-4 px-6 z-50">
            <ul className="flex flex-col gap-4">
              {navItems.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="block py-2 text-gray-700 hover:text-blue-600 transition-colors duration-200 font-medium focus:outline-none focus:text-blue-600"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li className="pt-4 border-t">
                <a
                  href="#contact"
                  className="flex items-center justify-center gap-3 py-2.5 border border-gray-500 rounded-full hover:bg-gray-50 transition-colors duration-200"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Contact{" "}
                  <Image
                    src={assets.arrow_icon}
                    alt="Arrow icon"
                    className="w-3"
                    width={12}
                    height={12}
                  />
                </a>
              </li>
            </ul>
          </div>
        )}
      </nav>

      {/* Mobile menu backdrop */}
      {isMenuOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={() => setIsMenuOpen(false)}
        />
      )}
    </>
  );
};

export default Navbar;