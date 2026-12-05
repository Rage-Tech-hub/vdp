import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import OffersIndex from "@/components/OffersIndex";

export const metadata: Metadata = {
  title: "Our offers — Villas De Paradis",
  description:
    "Apartments and maisonette duplexes in Katampe, Dakibyu, Durumi, Gudu, Mbora and Games Village — 30% below the prevailing Abuja market rate.",
};

export default function OffersPage() {
  return (
    <>
      <PageHero
        eyebrow="Luxury haven"
        title="Exclusive *offers.*"
        lead="Nine residences across Abuja's prime districts — each priced 30% under the prevailing market rate, with a balance you can spread over 12 to 18 months."
        meta="Apartments & maisonettes | 2–5 bedrooms | 12–18 month plans"
      />
      <OffersIndex />
    </>
  );
}
