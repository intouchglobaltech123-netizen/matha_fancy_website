import { totalsOf } from "@/controllers/bag.controller";
import { formatPrice } from "@/lib/format";
import type { Fulfilment } from "@/models/store.model";

export function Totals({ subtotal, delivery, total, how = "delivery" }: Pick<ReturnType<typeof totalsOf>, "subtotal" | "delivery" | "total"> & { how?: Fulfilment }) {
  return (
    <dl className="space-y-2 tabular-nums">
      <div className="flex justify-between gap-6"><dt>Subtotal</dt><dd>{formatPrice(subtotal)}</dd></div>
      {how === "delivery" && <div className="flex justify-between gap-6"><dt>Delivery</dt><dd>{delivery ? formatPrice(delivery) : "Free"}</dd></div>}
      <div className="flex items-baseline justify-between gap-6 border-t border-current/20 pt-3 text-2xl"><dt>Total</dt><dd>{formatPrice(total)}</dd></div>
    </dl>
  );
}
