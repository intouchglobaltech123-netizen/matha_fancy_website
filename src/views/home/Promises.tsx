import { formatPrice } from "@/lib/format";
import { shop } from "@/models/shop.model";
import { store } from "@/models/store.model";
import { CashIcon, ChatIcon, ShopIcon, VanIcon } from "@/views/ui/icons";

const promises = [
  { Icon: VanIcon, name: "Free delivery", line: `On orders above ${formatPrice(store.delivery.freeAbove)}` },
  { Icon: CashIcon, name: "Cash on delivery", line: "Or pay by UPI" },
  { Icon: ChatIcon, name: "Confirmed on WhatsApp", line: "We check stock before you pay" },
  { Icon: ShopIcon, name: "A real shop in Erode", line: shop.hours.days },
];

/** What a first-time buyer wants to know before ordering. */
export function Promises() {
  return (
    <section aria-label="Why order from us" className="gutter relative z-10 bg-blush py-10 text-ink lap:py-12">
      <ul className="grid grid-cols-2 gap-x-5 gap-y-8 lap:grid-cols-4 lap:gap-x-10">
        {promises.map(({ Icon, name, line }) => (
          <li key={name} className="flex flex-col gap-3 lap:flex-row lap:items-center lap:gap-5"><span className="text-kaavi"><Icon /></span><span><span className="block font-display text-xl leading-tight">{name}</span><span className="mt-1 block text-[0.9375rem] text-ink/80">{line}</span></span></li>
        ))}
      </ul>
    </section>
  );
}
