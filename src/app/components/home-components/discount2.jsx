"use client";
import { useState } from "react";
import Image from "next/image";

export default function Discount() {
  const [email, setEmail] = useState("");
  const [success, setSuccess] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    const formData = new FormData();
    formData.append("access_key", "YOUR_ACCESS_KEY_HERE"); // Replace with your Web3Forms key
    formData.append(
      "subject",
      "Welcome to Nush - Discount Signup Confirmation"
    );
    formData.append("from_name", "Nush");
    formData.append("email", email);
    formData.append("message", `New subscriber for discount: ${email}`);

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    const result = await response.json();
    if (result.success) {
      setSuccess(true);
      setEmail("");
    } else {
      alert("Something went wrong. Please try again.");
    }
  }

  return (
    <section className="bg-[#fbf3ed] antialiased dark:bg-gray-900 p-8">
      <div className="bg-[#f6eadc] mx-auto grid max-w-screen-xl lg:grid-cols-2">
        {/* Text Content - Left Side */}
        <div className="flex flex-col justify-center p-8 md:p-12 lg:p-16">
          <h1 className="mb-4 text-4xl font-bold tracking-tight text-gray-900 dark:text-white md:text-5xl lg:text-6xl">
            15% Welcome <br /> Discount.
          </h1>
          <p className="mb-6 text-gray-500 dark:text-gray-400">
            Stay up to date with the latest trends. Sign up today for our
            newsletter and secure your discount.
          </p>

          {/* Email Form */}
          <form
            onSubmit={handleSubmit}
            className="flex max-w-md flex-col gap-4 sm:flex-row"
          >
            <div className="field relative flex-1">
              <input
                type="email"
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-300 dark:bg-gray-700 dark:text-white dark:focus:border-blue-500 dark:focus:ring-blue-500"
              />
            </div>
            <button
              type="submit"
              className="rounded-lg bg-gray-900 px-6 py-3 text-sm font-medium text-white hover:bg-gray-700 focus:outline-none focus:ring-4 focus:ring-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 dark:focus:ring-gray-800"
            >
              Get Discount
            </button>
          </form>

          {success && (
            <p className="text-[#ff9559] mt-3 text-md">
              Thank you! Your email address has been registered .
            </p>
          )}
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
