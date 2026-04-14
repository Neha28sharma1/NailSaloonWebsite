import Header from "@/app/components/home-components/header";
import Services from "@/app/components/home-components/services";
import CardGrid from "./components/home-components/ourpackages";
import Discount from "./components/home-components/discount";
import GiftCards from "@/app/components/booking-component/giftcard";

export default function Home() {
  return (
    <div>
      <Header />
      <CardGrid />
      <Discount />
      <Services />
      <GiftCards />
    </div>
  );
}
