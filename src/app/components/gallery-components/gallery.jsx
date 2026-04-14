"use client";

import { useState } from "react";
import Image from "next/image";
import NailsSection from "@/app/components/our-packages-components/nails-packages";
import BrowsSection from "@/app/components/our-packages-components/brows-packages";

const categories = ["Nails", "Lashes"];

const imageData = {
  Nails: [
    "/ng1.jpg",
    "/ng2.jpg",
    "/ng3.jpg",
    "/ng4.jpg",
    "/ng5.jpg",
    "/ng6.jpg",
    "/ng7.jpg",
    "/ng8.jpg",
    "/ng9.jpg",
  ],
  Lashes: [
    "/lashg1.jpg",
    "/lashg2.jpg",
    "/lashg3.jpg",
    "/lashg4.jpg",
    "/lashg5.jpg",
    "/lashg6.jpg",
    "/lashg7.jpg",
    "/lashg8.jpg",
    "/lashg9.jpg",
  ],
};

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState("Nails");

  return (
    <div className="p-4 md:p-8 bg-[#fbf3ed]">
      {/* Category buttons */}
      <div className="flex items-center justify-center flex-wrap gap-3 mb-6">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            type="button"
            className={`text-base font-medium px-5 py-2.5 rounded-full text-center border focus:outline-none focus:ring-4 transition
              ${
                selectedCategory === category
                  ? "text-white bg-gray-800 border-gray-600 hover:bg-gray-800 focus:ring-black dark:bg-blue-500 dark:border-blue-500 dark:hover:bg-blue-600 dark:focus:ring-blue-800"
                  : "text-gray-900 bg-white border-white hover:border-gray-200 focus:ring-gray-300 dark:text-white dark:bg-gray-900 dark:border-gray-800 dark:hover:border-gray-700 dark:focus:ring-gray-800"
              }
            `}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Image grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {imageData[selectedCategory].map((src, i) => (
          <div key={i} className="relative w-full h-64">
            <Image
              src={src}
              alt={`${selectedCategory} image ${i + 1}`}
              fill
              className="object-cover rounded-lg"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
          </div>
        ))}
      </div>
      {/* Section component */}
      <div className="mb-10">
        {selectedCategory === "Nails" && <NailsSection />}
        {selectedCategory === "Lashes" && <BrowsSection />}
      </div>
    </div>
  );
}
