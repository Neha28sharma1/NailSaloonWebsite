import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="bg-[#fbf3ed] text-black">
      {/* Custom Curvy Shape with SVG path - now properly positioned at top */}
      <div className="w-full h-12">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 60"
          preserveAspectRatio="none"
          className="w-full h-full"
        >
          <path
            d="M0,40 Q360,70 720,30 Q1080,-10 1440,20 L1440,60 L0,60 Z"
            fill="#f6eadc"
            stroke="#f6eadc"
          />
        </svg>
      </div>

      {/* Footer content */}
      <div className="bg-[#f6eadc] w-full max-w-screen-xl mx-auto p-2 md:py-8">
        <div className="sm:flex sm:items-center sm:justify-between">
          <a
            href="#"
            className="flex items-center mb-4 sm:mb-0 space-x-3 rtl:space-x-reverse"
          >
            <span className="self-center text-4xl font-semibold whitespace-nowrap text-[#ff9559] p-6">
              Nush
            </span>
          </a>
          <div className="flex flex-wrap items-center mb-6 text-sm font-medium text-gray-500 sm:mb-0 dark:text-gray-400">
            <Link href="#" className="hover:underline me-4 md:me-6">
              About
            </Link>
            <Link href="#" className="hover:underline me-4 md:me-6">
              Privacy Policy
            </Link>
            <Link href="#" className="hover:underline me-4 md:me-6">
              Licensing
            </Link>
            <Link href="#" className="hover:underline">
              Contact
            </Link>
          </div>
        </div>

        <span className="block text-sm text-gray-500 sm:text-center dark:text-gray-400">
          © 2023{" "}
          <Link href="#" className="hover:underline">
            Nush™
          </Link>
          . All Rights Reserved.
        </span>
        <div className="flex gap-4 text-2xl justify-center pt-2">
          <Link
            href="https://facebook.com"
            target="_blank"
            className="hover:text-gray-400"
          >
            <FaFacebook />
          </Link>
          <Link
            href="https://instagram.com"
            target="_blank"
            className="hover:text-gray-400"
          >
            <FaInstagram />
          </Link>
          <Link
            href="https://twitter.com"
            target="_blank"
            className="hover:text-gray-400"
          >
            <FaTwitter />
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
