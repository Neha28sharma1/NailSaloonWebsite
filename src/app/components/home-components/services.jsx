"use client";

import Image from "next/image";
import Link from "next/link";

const products = [
  {
    id: 1,
    name: "Brows",
    imageSrc: "/brows.jpg",
    imageAlt: "Brows",
  },
  {
    id: 2,
    name: "Nails",
    imageSrc: "/nails2.jpg",
    imageAlt: "Nails",
  },
  {
    id: 3,
    name: "Lashes",
    imageSrc: "/lash.jpg",
    imageAlt: "Lashes",
  },
];

export default function Services() {
  return (
    <div className=" bg-[#fbf3ed]">
      {/* Content starts right after the curve */}
      <div className="pt-12 ">
        {" "}
        {/* Add padding to account for the curve */}
        <div className="mx-auto max-w-2xl px-4 sm:px-6 sm:py-24 lg:max-w-7xl lg:px-8">
          <h2 className="text-3xl text-center p-4">Get the looks</h2>

          <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 xl:gap-x-8">
            {products.map((product) => (
              <Link key={product.id} href="#" className="group relative">
                <div className="aspect-square w-full overflow-hidden rounded-lg bg-gray-200 xl:aspect-7/8">
                  <Image
                    src={product.imageSrc}
                    alt={product.imageAlt}
                    width={500}
                    height={500}
                    className="h-full w-full object-cover group-hover:opacity-75"
                  />
                  {/* Text overlay on image */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/70 to-transparent">
                    <h1 className="text-2xl text-white">{product.name}</h1>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
