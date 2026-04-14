"use client";
import Header from "@/app/components/home-components/header";
import BookingForm from "@/app/components/booking-component/booking-form";
import GiftCards from "@/app/components/booking-component/giftcard";

export default function Booking() {
  return (
    <div className="">
      <Header />
      <BookingForm />
      <GiftCards />
    </div>
  );
}
