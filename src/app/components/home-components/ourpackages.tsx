"use client";

import Image from "next/image";
import Link from "next/link";

const articles = [
  {
    id: 1,
    title: "Book brows & lashes",
    description: "Get the perfect brows and lashes with our new service.",
    imageSrc: "/brows_and_lashes.jpg",
    imageAlt: "Brows & Lashes",
  },
  {
    id: 2,
    title: "Nail Art",
    description: "Explore our new nail art designs for a unique look.",
    imageSrc: "/nail-art.jpeg",
    imageAlt: "Nail Art",
  },
  {
    id: 3,
    title: "OPI Gel Polish",
    description: "Experience the long-lasting shine of OPI gel polish.",
    imageSrc: "/opigel.jpeg",
    imageAlt: "OPI Gel Polish",
  },
];

export default function NewsCards() {
  return (
    <div className="bg-[#fbf3ed]">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 sm:py-24 lg:max-w-7xl lg:px-8">
        <h2 className="text-3xl text-center p-4">Our Services</h2>

        <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 xl:gap-x-8">
          {articles.map((article) => (
            <div
              key={article.id}
              className="group relative flex flex-col bg-white shadow-sm border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300"
            >
              <div className="aspect-square w-full overflow-hidden bg-gray-200">
                <Image
                  src={article.imageSrc}
                  alt={article.imageAlt}
                  width={500}
                  height={500}
                  className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-110"
                />
              </div>

              <div className="p-5 flex-1">
                <h3 className="mb-2 text-xl font-semibold text-gray-800">
                  {article.title}
                </h3>
                <p className="text-gray-600 font-light leading-relaxed">
                  {article.description}
                </p>
              </div>

              <div className="px-5 pb-5 pt-0">
                <Link
                  href="https://www.bokadirekt.se/"
                  target="_blank"
                  className="inline-block w-full rounded-md bg-gray-800 py-2 px-4 text-center text-sm text-white transition-all hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
                >
                  Book Now
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
