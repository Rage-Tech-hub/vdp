export const BRAND = {
  name: "Villas De Paradis",
  short: "VDP",
  tagline: "The incomparable masters of villas",
  phone: "+234 700 123 9004",
  phoneRaw: "07001239004",
  whatsapp: "2347001239004",
  email: "enquiries@vdp.ng",
  address: "Opposite Human Rights Radio Mast, Games Village, Abuja",
  social: {
    facebook: "https://facebook.com/VillasDeParadisNG/",
    instagram: "https://instagram.com/villasdeparadis",
    x: "https://twitter.com/VillasDeP",
  },
};

export type OfferImage =
  | "estate-streetscape"
  | "estate-streetscape-2"
  | "maisonette-games-village"
  | "maisonette-detail"
  | "interior-living"
  | "interior-minimal"
  | "interior-kitchen"
  | "lifestyle-family";

export type Offer = {
  id: string;
  title: string;
  district: string;
  type: "Apartment" | "Maisonette";
  beds: number;
  /** Full outright price in naira, when published */
  price: number | null;
  /** Per-unit price when buying three units, when published */
  bulkPrice?: number;
  /** Initial deposit for deposit-led plans */
  deposit?: number;
  termMonths?: number;
  perk: string;
  image: OfferImage;
};

export const OFFERS: Offer[] = [
  {
    id: "katampe-3",
    title: "3-Bed Apartment",
    district: "Katampe",
    type: "Apartment",
    beds: 3,
    price: 62_430_000,
    bulkPrice: 52_990_000,
    perk: "Opposite Maitama · ₦52.99M each when you buy 3",
    image: "estate-streetscape",
  },
  {
    id: "dakibyu-2",
    title: "2-Bed Apartment",
    district: "Dakibyu",
    type: "Apartment",
    beds: 2,
    price: 51_150_000,
    bulkPrice: 42_990_000,
    perk: "5 minutes from Jabi · from ₦42.99M when you buy 3",
    image: "interior-living",
  },
  {
    id: "durumi-4",
    title: "4-Bed Luxury Maisonette",
    district: "Durumi",
    type: "Maisonette",
    beds: 4,
    price: 90_250_000,
    perk: "Our flagship family residence",
    image: "estate-streetscape-2",
  },
  {
    id: "gudu-3m",
    title: "3-Bed Luxury Maisonette",
    district: "Gudu",
    type: "Maisonette",
    beds: 3,
    price: 82_770_000,
    perk: "Private maisonette living in Gudu",
    image: "maisonette-detail",
  },
  {
    id: "mbora-2",
    title: "2-Bed Apartment",
    district: "Mbora",
    type: "Apartment",
    beds: 2,
    price: 44_990_000,
    perk: "Opposite CITEC · our lowest outright entry",
    image: "interior-minimal",
  },
  {
    id: "gudu-3",
    title: "3-Bed Apartment",
    district: "Gudu",
    type: "Apartment",
    beds: 3,
    price: 55_800_000,
    perk: "Spacious three-bed, ready to move in",
    image: "estate-streetscape",
  },
  {
    id: "katampe-2",
    title: "2-Bed Apartment",
    district: "Katampe",
    type: "Apartment",
    beds: 2,
    price: 54_570_000,
    perk: "Outright · a smart investor entry",
    image: "interior-kitchen",
  },
  {
    id: "games-4m",
    title: "4-Bed Maisonette Duplex",
    district: "Games Village",
    type: "Maisonette",
    beds: 4,
    price: null,
    deposit: 39_990_000,
    termMonths: 12,
    perk: "Initial deposit · balance spread over 12 months",
    image: "maisonette-games-village",
  },
  {
    id: "games-3m",
    title: "3-Bed Maisonette Duplex",
    district: "Games Village",
    type: "Maisonette",
    beds: 3,
    price: null,
    deposit: 49_990_000,
    termMonths: 12,
    perk: "Initial deposit · balance spread over 12 months",
    image: "maisonette-games-village",
  },
];

export const PRICED_OFFERS = OFFERS.filter((o) => o.price !== null);

/** Real Villas De Paradis project renders & interiors (sourced from vdp.ng). */
export const OFFER_IMAGES: Record<OfferImage, string> = {
  "estate-streetscape": "/properties/estate-streetscape.jpg",
  "estate-streetscape-2": "/properties/estate-streetscape-2.jpg",
  "maisonette-games-village": "/properties/maisonette-games-village.jpg",
  "maisonette-detail": "/properties/maisonette-detail.jpg",
  "interior-living": "/properties/interior-living.jpg",
  "interior-minimal": "/properties/interior-minimal.jpg",
  "interior-kitchen": "/properties/interior-kitchen.jpg",
  "lifestyle-family": "/properties/lifestyle-family.jpg",
};

export function offerLabel(o: Offer) {
  return `${o.title} · ${o.district}`;
}

export function getOffer(id: string | null | undefined) {
  return OFFERS.find((o) => o.id === id) ?? null;
}

export const PLACES = [
  { id: "medical", label: "Medical Center", minutes: 3, angle: -38, glyph: "✚" },
  { id: "school", label: "College / School", minutes: 3, angle: 152, glyph: "✎" },
  { id: "stadium", label: "National Stadium", minutes: 5, angle: 58, glyph: "◍" },
  { id: "mall", label: "Shopping Mall", minutes: 7, angle: 208, glyph: "◆" },
  { id: "park", label: "Millennium Park", minutes: 9, angle: -102, glyph: "❋" },
];

export const AMENITIES = [
  "24/7 Stealth Security",
  "Swimming Pool",
  "Professional Gym",
  "24 Hours Power Supply",
  "Basketball Court",
  "Automated Access System",
  "Spa & Wellness",
  "Children's Play Area",
  "Laundry Facility",
];

export const REASONS = [
  {
    title: "Prime locations",
    body: "A neighbourhood with the ambience of conviviality and inclusion — in Abuja's most sought-after districts.",
    stat: "4+",
    statLabel: "prime districts",
  },
  {
    title: "Flexible payments",
    body: "A reduced initial deposit, then spread the balance comfortably over 12 to 18 months.",
    stat: "18",
    statLabel: "months to pay",
  },
  {
    title: "Honest affordability",
    body: "World-class structures at a price 30% below the prevailing rate of homes in Abuja.",
    stat: "30%",
    statLabel: "below market",
  },
  {
    title: "Quality, delivered",
    body: "Premium materials, skilled architects and builders. Your home is built to last — no renovation nightmares.",
    stat: "1,500+",
    statLabel: "homes delivered",
  },
  {
    title: "Top-notch amenities",
    body: "Unrestricted access to world-class amenities that let you live a contemporary lifestyle.",
    stat: "9",
    statLabel: "signature amenities",
  },
  {
    title: "Real ROI",
    body: "As an investor, your home can earn from rental income or resale profit. Buy early, benefit early.",
    stat: "500+",
    statLabel: "units available",
  },
];

export const TESTIMONIALS = [
  {
    name: "Dr Francis",
    role: "Investor",
    quote:
      "My investment with Villas De Paradis has put more money in my pocket than any other investment I have made.",
  },
  {
    name: "Barr. Amara",
    role: "Homeowner",
    quote:
      "The prices of your homes are too good for the quality I saw. I'm sure going to buy more.",
  },
  {
    name: "Princess Silvia",
    role: "Homeowner",
    quote:
      "You delivered the exact quality standard I expected and for me, that's all I could ask for.",
  },
  {
    name: "Alh. Ibrahim",
    role: "Homeowner",
    quote:
      "I wanted a home that would give the feeling of luxury and class, and Villas De Paradis gave it to me at a steal. I truly appreciate it.",
  },
];

export type SlotId = "09:00" | "11:30" | "14:00" | "16:30";

export const SLOTS: { id: SlotId; label: string; note: string }[] = [
  { id: "09:00", label: "9:00 AM", note: "Morning light" },
  { id: "11:30", label: "11:30 AM", note: "Late morning" },
  { id: "14:00", label: "2:00 PM", note: "Afternoon" },
  { id: "16:30", label: "4:30 PM", note: "Golden hour" },
];

export const SLOT_CAPACITY = 3;

export const MARKET_DISCOUNT = 0.3;
