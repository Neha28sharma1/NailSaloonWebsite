"use client";

import { useState } from "react";
import { Listbox } from "@headlessui/react";

const services = [
  { id: 1, name: "Nails" },
  { id: 2, name: "Brows" },
  { id: 3, name: "Lashes" },
];

export default function BookingForm() {
  const [selectedService, setSelectedService] = useState(services[0]);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    date: "",
    time: "",
  });
  const [status, setStatus] = useState(null);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      access_key: "YOUR_ACCESS_KEY_HERE",
      subject: "New Beauty Booking",
      from_name: formData.name,
      email: formData.email,
      message: `
        Service: ${selectedService.name}
        Name: ${formData.name}
        Email: ${formData.email}
        Date: ${formData.date}
        Time: ${formData.time}
      `,
    };

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await res.json();

      if (result.success) {
        setStatus("Booking submitted successfully!");
        setFormData({ name: "", email: "", date: "", time: "" });
      } else {
        setStatus("Something went wrong. Please try again.");
      }
    } catch (error) {
      console.error(error);
      setStatus("Network error. Please try again later.");
    }
  };

  return (
    <div className=" mx-auto grid grid-cols-1 lg:grid-cols-[1fr_2fr] md:grid-cols-2 gap-8 items-start p-6 md:p-12 bg-[#fbf3ed]">
      {/* Left side message */}
      <div className="text-gray-800 border-r md:pr-8 border-gray-300 text-center lg:pt-8 pt-0">
        <h2 className="text-2xl md:text-3xl font-semibold mb-4 text-clip">
          Book an Appointment
        </h2>
        <p className="text-lg md:text-xl leading-relaxed">
          Please fill in the form to make an appointment.
          <br />
          We will get in touch with you via phone or email.
        </p>
      </div>

      {/* Right side form */}
      <form
        onSubmit={handleSubmit}
        className="space-y-6 bg-white shadow-md rounded-lg p-6"
      >
        <h3 className="text-xl font-semibold text-center text-gray-800">
          Booking Form
        </h3>

        {/* Dropdown */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Choose Service
          </label>
          <Listbox value={selectedService} onChange={setSelectedService}>
            <div className="relative">
              <Listbox.Button className="w-full cursor-default rounded-md border border-gray-300 bg-white py-2 pl-3 pr-10 text-left shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 sm:text-sm">
                {selectedService.name}
              </Listbox.Button>
              <Listbox.Options className="absolute z-10 mt-1 w-full rounded-md bg-white shadow-lg ring-1 ring-black/5">
                {services.map((service) => (
                  <Listbox.Option
                    key={service.id}
                    value={service}
                    className={({ active }) =>
                      `cursor-pointer select-none py-2 px-4 ${
                        active ? "bg-indigo-600 text-white" : "text-gray-900"
                      }`
                    }
                  >
                    {service.name}
                  </Listbox.Option>
                ))}
              </Listbox.Options>
            </div>
          </Listbox>
        </div>

        {/* Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Name
          </label>
          <input
            type="text"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
            className="w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
          />
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Email
          </label>
          <input
            type="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
            className="w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
          />
        </div>

        {/* Date and Time */}
        <div className="flex gap-4">
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Date
            </label>
            <input
              type="date"
              name="date"
              required
              value={formData.date}
              onChange={handleChange}
              className="w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
            />
          </div>
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Time
            </label>
            <input
              type="time"
              name="time"
              required
              value={formData.time}
              onChange={handleChange}
              className="w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
            />
          </div>
        </div>

        {/* Status */}
        {status && (
          <div className="text-sm text-center text-green-600 font-medium">
            {status}
          </div>
        )}

        {/* Submit Button */}
        <div className="text-center">
          <button
            type="submit"
            className="px-6 py-2 rounded-full bg-indigo-600 text-white hover:bg-indigo-700 transition"
          >
            Book Now
          </button>
        </div>
      </form>
    </div>
  );
}
