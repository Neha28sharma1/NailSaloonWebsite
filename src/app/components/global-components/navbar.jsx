"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const closeMenu = () => setIsMenuOpen(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? "lg:bg-gray-900 lg:shadow-lg" : "lg:bg-transparent"
      }`}
      aria-label="Global"
    >
      {/* Navbar container - height changes on scroll */}
      <div
        className={`flex w-full items-center justify-between transition-all duration-300 ${
          isScrolled ? "lg:p-5 p-4 px-8" : "lg:p-4 p-4 px-8"
        } bg-gray-900 lg:bg-transparent`}
      >
        <div className="relative h-24 w-24">
          <Link href="/" className="relative width-full h-full">
            <Image
              src="/logo2_nush.png"
              alt="Logo"
              width={96}
              height={96}
              className="w-full h-auto"
            />
          </Link>
        </div>

        {/* Desktop navigation */}
        <div className="hidden lg:flex gap-x-16">
          <Link
            href="/booking"
            className="text-lg font-semibold text-[#ff9559]"
          >
            Book An Appointment
          </Link>
          <Link
            href="/gallery"
            className="text-lg font-semibold text-[#ff9559]"
          >
            Gallery
          </Link>
          <Link
            href="/monthly-packages"
            className="text-lg font-semibold text-[#ff9559]"
          >
            Our Packages
          </Link>
          <Link
            href="/contact"
            className="text-lg font-semibold text-[#ff9559]"
          >
            Contact
          </Link>
        </div>

        {/* Mobile menu button - unchanged */}
        <button
          type="button"
          className="lg:hidden text-white"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <svg
            className="w-8 h-8"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16m-16 6h16"
              fill="#ff9559"
              stroke="#ff9559"
            />
          </svg>
        </button>
      </div>

      {/* Mobile menu overlay and content - completely unchanged */}
      {isMenuOpen && (
        <div className="fixed inset-0 bg-grey-900 z-40" onClick={closeMenu} />
      )}

      <div
        className={`fixed top-0 left-0 h-full w-2/3 max-w-sm bg-gray-900 shadow-lg z-50 transform ${
          isMenuOpen ? "translate-x-0" : "-translate-x-full"
        } transition-transform duration-300 ease-in-out lg:hidden`}
      >
        <div className="flex flex-col h-full p-6">
          <button className="self-end text-gray-900" onClick={closeMenu}>
            <svg
              className="w-8 h-8"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>

          <div className="relative h-24 w-24 mx-auto mt-4">
            <Link href="/" onClick={closeMenu} className="relative h-24 w-24">
              <Image
                src="/logo2_nush.png"
                alt="Logo"
                width={96}
                height={96}
                className="object-contain"
              />
            </Link>
          </div>

          <nav className="mt-8 flex flex-col space-y-6 text-center">
            <Link
              href="/booking"
              className="text-lg font-semibold text-[#ff9559]"
              onClick={closeMenu}
            >
              Book An Appointment
            </Link>
            <Link
              href="/gallery"
              className="text-lg font-semibold text-[#ff9559]"
              onClick={closeMenu}
            >
              Nails Gallery
            </Link>
            <Link
              href="/contact"
              className="text-lg font-semibold text-[#ff9559]"
              onClick={closeMenu}
            >
              Contact
            </Link>
          </nav>

          <div className="mt-auto flex flex-col space-y-4">
            <Link
              href="/booking"
              className="border-2 border-white text-[#ff9559] px-6 py-2 text-center hover:bg-white transition"
              onClick={closeMenu}
            >
              Book Appointment
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
