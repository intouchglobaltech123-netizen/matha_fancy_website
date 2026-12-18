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

/** What a first-time buyer wants to know, strung like beads on one gold thread. */
export function Promises() {
  return (
    <section aria-label="Why order from us" className="gutter relative z-10 bg-porcelain pb-24 text-ink lap:pb-28">
      <ul className="relative mx-auto grid max-w-[72rem] grid-cols-2 gap-x-4 gap-y-9 text-center before:absolute before:inset-x-[12.5%] before:top-10 before:hidden before:h-px before:bg-gold lap:grid-cols-4 lap:before:block">
        {promises.map(({ Icon, name, line }) => (
          <li key={name} className="relative">
            <span className="mx-auto grid size-20 place-items-center rounded-full border-2 border-gold bg-wine text-gild shadow-[0_0_0_6px_var(--color-porcelain)]"><Icon /></span>
            <span className="mt-5 block font-display text-xl leading-tight">{name}</span>
            <span className="mt-1 block text-[0.9375rem] text-ink/80">{line}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
