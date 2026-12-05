import Amenities from "@/components/Amenities";
import BookingForm from "@/components/BookingForm";
import Curve from "@/components/Curve";
import Footer from "@/components/Footer";
import Loader from "@/components/Loader";
import Matchmaker from "@/components/Matchmaker";
import Minutes from "@/components/Minutes";
import Offers from "@/components/Offers";
import PlanStudio from "@/components/PlanStudio";
import Stats from "@/components/Stats";
import Story from "@/components/Story";
import Testimonials from "@/components/Testimonials";
import Why from "@/components/Why";

export default function Home() {
  return (
    <>
      {/* The intro curtain is a home-page-only flourish. */}
      <Loader />
      <>
        <Story />
        <Stats />
        <Matchmaker />
        <Offers />
        <PlanStudio />
        <Minutes />
        <Amenities />
        <Why />
        <Curve />
        <Testimonials />
        <BookingForm />
      </>
      <Footer />
    </>
  );
}
