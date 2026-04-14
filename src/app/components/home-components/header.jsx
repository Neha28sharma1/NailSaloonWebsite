"use client";
import Image from "next/image";

const Header = () => {
  return (
    <header className="relative w-full h-[80vh] overflow-hidden">
      {/* Background Image */}
      <Image
        src="/header-image.jpg"
        alt="Header Image"
        fill
        className="object-cover"
        priority
      />

      {/* Overlay for better contrast */}
      <div className="absolute " />

      {/* Content on top of background */}
      <div className="relative z-10 flex h-full items-center justify-center text-white text-center px-4">
        <h1 className="text-[2.6rem] leading-[3rem] font-normal tracking-[-0.1rem] font-grouch m-0">
          Always beautiful eyebrows and nails? Oh yes please.
        </h1>
      </div>

      {/* Wave at the bottom */}
      <div className="absolute bottom-0 left-0 w-full h-[60px]">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 800 60"
          preserveAspectRatio="none"
          className="w-full h-full"
        >
          <path
            d="M 0 40 Q 200 70 400 30 Q 600 -10 800 20 L 800 60 L 0 60 L 0 40 Z"
            fill="#fbf3ed" // Change this to match your background color
            stroke="none"
          />
        </svg>
      </div>
    </header>
  );
};

export default Header;
