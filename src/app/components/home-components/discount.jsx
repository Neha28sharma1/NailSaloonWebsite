import Image from "next/image";
import Link from "next/link";

export default function Discount() {
  return (
    <section className="bg-[#fbf3ed] antialiased dark:bg-gray-900 p-8">
      <div className="bg-[#f6eadc] mx-auto grid max-w-screen-xl lg:grid-cols-2">
        {/* Text Content - Left Side */}
        <div className="flex flex-col justify-center p-8 md:p-12 lg:p-16">
          <h1 className="mb-4 text-4xl font-bold tracking-tight text-gray-900 dark:text-white md:text-5xl lg:text-6xl">
            15% Welcome <br />
            Discount .
          </h1>
          <p className="mb-6 text-gray-500 dark:text-gray-400">
            Stay up to date with latest trends. Sign up today for our newsletter
            and secure your discount.
          </p>

          {/* Email Form */}
          <div className="flex max-w-md flex-col gap-4 sm:flex-row">
            <div className="field relative flex-1">
              <input
                type="email"
                name="email"
                placeholder="enter your email"
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-300 dark:bg-gray-700 dark:text-white dark:focus:border-blue-500 dark:focus:ring-blue-500"
              />
            </div>
            <button
              type="submit"
              className="rounded-lg bg-gray-900 px-6 py-3 text-sm font-medium text-white hover:bg-gray-700 focus:outline-none focus:ring-4 focus:ring-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 dark:focus:ring-gray-800"
            >
              Get Discount
            </button>
          </div>
        </div>

        {/* Image - Right Side */}
        <div className="relative h-full min-h-[300px] lg:min-h-[500px]">
          <Image
            src="/promo.jpg"
            alt="promotional offer"
            fill
            className="object-cover"
            quality={100}
          />
        </div>
      </div>
    </section>
  );
}
