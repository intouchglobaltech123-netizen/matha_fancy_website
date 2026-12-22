/**
 * MODEL — how the online store sells. CHECK BEFORE LAUNCH: the delivery charge, the free-delivery
 * amount and the ways to pay are placeholders until the shop confirms them.
 */
export const store = {
  delivery: { fee: 80, freeAbove: 1500 },
  maxPerPiece: 10,
  /** Discount codes a buyer can type at checkout. CHECK: the shop sets these. */
  codes: [{ code: "MATHA10", off: 10, line: "10% off your order" }],
  fulfilment: [
    { id: "delivery", name: "Send it to me", line: "By courier, to your address" },
    { id: "pickup", name: "I will collect it", line: "From the shop on Brough Road, Erode" },
  ],
  payment: {
    delivery: [
      { id: "upi", name: "UPI", line: "The shop sends a UPI request once it confirms your order" },
      { id: "cod", name: "Cash on delivery", line: "Pay when the parcel reaches you" },
    ],
    pickup: [{ id: "shop", name: "Pay at the shop", line: "When you collect it" }],
  },
} as const;

export type Fulfilment = (typeof store.fulfilment)[number]["id"];
export type Payment = "upi" | "cod" | "shop";

/** Price bands: a filter on the shop page, and links in the Shop menu (/collections#low). */
export const priceBands = [
  { id: "any", name: "Any price", from: 0, to: Infinity },
  { id: "low", name: "Under ₹500", from: 0, to: 499 },
  { id: "thousand", name: "Under ₹1,000", from: 0, to: 999 },
  { id: "mid", name: "₹1,000 to ₹2,000", from: 1000, to: 2000 },
  { id: "high", name: "Above ₹2,000", from: 2001, to: Infinity },
] as const;

/** The gold line above the name bar. A phone shows only the first. */
export const notices = [`Free delivery above ₹${store.delivery.freeAbove.toLocaleString("en-IN")}`, "Cash on delivery", "40 years at P S Park, Erode", "New arrivals every week", "Bridal sets for every budget", "Open all 7 days in Erode"];
