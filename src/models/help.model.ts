import { store } from "./store.model";

const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`;

/**
 * MODEL — the answers on the help page. CHECK BEFORE LAUNCH: the shop must read and agree to
 * "Delivery", "Returns" and "Your details" before real orders are taken.
 */
export const help = [
  { id: "order", name: "How to order", answers: [
    { ask: "How do I place an order?", say: "Put the pieces you like on your tray, check out, and send the order on WhatsApp. We check the stock and reply to confirm it." },
    { ask: "When do I pay?", say: "Only after the shop confirms your order. Pay by UPI, by cash on delivery, or at the shop when you collect it." },
    { ask: "Where is my order?", say: "Open Your orders and press “Ask where it is”. It sends us your order number on WhatsApp." },
  ] },
  { id: "delivery", name: "Delivery", answers: [
    { ask: "What does delivery cost?", say: `${rupees(store.delivery.fee)} for an order, and free above ${rupees(store.delivery.freeAbove)}.` },
    { ask: "Can I collect it myself?", say: "Yes. Choose “I will collect it” at checkout and pick it up from the shop on Brough Road, Erode." },
  ] },
  { id: "returns", name: "Returns", answers: [
    { ask: "What if a piece arrives damaged?", say: "Send us a photo on WhatsApp with your order number, and the shop will tell you what happens next." },
  ] },
  { id: "care", name: "Looking after 1 gram gold", answers: [
    { ask: "How do I keep the shine?", say: "Keep it dry. Put it on after perfume and hairspray, wipe it with a soft cloth when you take it off, and store each piece in its own pouch." },
    { ask: "Which bangle size am I?", say: "Measure across the inside of a bangle that fits you: 57 mm is 2.4, 60 mm is 2.6 and 64 mm is 2.8." },
  ] },
  { id: "privacy", name: "Your details", answers: [
    { ask: "What do you keep about me?", say: "Your tray, wishlist, orders, name and address stay in your own browser, and you can remove them on the My account page. We receive your name, number and address only when you send the order on WhatsApp." },
  ] },
] as const;
