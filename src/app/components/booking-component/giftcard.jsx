"use client";
import { useRef } from "react";
import Image from "next/image";

const cards = [
  {
    src: "/lashg8.jpg",
    alt: "Bright Eyes Package",
    title: "Bright Eyes",
    price: "500 kr",
    description:
      "Lift and tint your lashes for a wide-awake look—no mascara needed! Includes a nourishing keratin treatment that keeps lashes curled for up to 5 weeks.",
    buttonText: "Buy Gift Card",
  },
  {
    src: "/gift-2.jpg",
    alt: "Refresh Your Eyes",
    title: "Refresh Your Eyes",
    price: "500 kr",
    description:
      "Say goodbye to tired eyes! This treatment lifts and tints lashes while enhancing strength and shine with keratin-infused care.",
    buttonText: "Buy Gift Card",
  },
  {
    src: "/gift-1.jpg",
    alt: "Classic Gel Nails",
    title: "Classic Gel Nails",
    price: "500 kr",
    description:
      "Perfectly polished gel nails that last. Choose from our trending colors or go classic—durability and shine guaranteed.",
    buttonText: "Buy Gift Card",
  },
  {
    src: "/ng6.jpg",
    alt: "Luxury Nail Experience",
    title: "Luxury Nail Experience",
    price: "500 kr",
    description:
      "Treat your hands to a premium manicure with shaping, cuticle care, and long-lasting gel polish. Feel fabulous with every gesture.",
    buttonText: "Buy Gift Card",
  },
];

export default function GiftCards() {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo =
        direction === "left"
          ? scrollLeft - clientWidth
          : scrollLeft + clientWidth;
      scrollRef.current.scrollTo({
        left: scrollTo,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="relative px-4 md:px-8 lg:px-16 bg-[#fbf3ed] p-8">
      <h1 className="text-center font-extrabold text-4xl p-8">
        Buy a digital gift card{" "}
      </h1>
      {/* Scrollable card container */}
      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto snap-x snap-mandatory md:overflow-hidden md:grid md:grid-cols-2 md:gap-8 scroll-smooth no-scrollbar"
      >
        {cards.map((card, index) => (
          <div
            key={index}
            className="relative min-w-[85%] md:min-w-0 flex flex-col snap-center"
          >
            {/* Image with reduced size and overlap effect */}
            <div className="relative h-48 md:h-56 lg:h-64 mx-4 -mb-8 md:-mb-12 z-10 rounded-lg overflow-hidden shadow-md">
              <Image
                src={card.src}
                alt={card.alt}
                fill
                className="object-cover"
              />
            </div>

            {/* Content card */}
            <div className="flex-1 pt-16 md:pt-20 pb-6 px-6 border border-gray-200 rounded-lg shadow-sm bg-white">
              <h4 className="text-2xl md:text-[1.8rem] leading-8 font-normal mb-1">
                {card.title}
              </h4>
              <p className="text-[#ff9559] text-2xl font-bold mb-4">
                {card.price}
              </p>
              <p className="text-left text-sm mb-6 text-gray-600">
                {card.description}
              </p>
              <button
                type="button"
                className="w-full md:w-auto bg-gray-900 hover:bg-gray-700 text-white text-sm font-medium py-3 px-6 rounded transition-colors"
              >
                {card.buttonText}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Carousel buttons (only mobile) */}
      <button
        onClick={() => scroll("left")}
        type="button"
        className="absolute top-1/2 left-2 -translate-y-1/2 z-30 flex items-center justify-center w-10 h-10 rounded-full bg-white/80 shadow-md cursor-pointer group focus:outline-none md:hidden"
      >
        <svg
          className="w-6 h-6 text-gray-800"
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 6 10"
        >
          <path
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M5 1 1 5l4 4"
          />
        </svg>
        <span className="sr-only">Previous</span>
      </button>

      <button
        onClick={() => scroll("right")}
        type="button"
        className="absolute top-1/2 right-2 -translate-y-1/2 z-30 flex items-center justify-center w-10 h-10 rounded-full bg-white/80 shadow-md cursor-pointer group focus:outline-none md:hidden"
      >
        <svg
          className="w-6 h-6 text-gray-800"
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 6 10"
        >
          <path
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="m1 9 4-4-4-4"
          />
        </svg>
        <span className="sr-only">Next</span>
      </button>
    </div>
  );
}
