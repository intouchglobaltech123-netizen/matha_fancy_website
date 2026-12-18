"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { orderLink, payName, trackLink, type Order } from "@/controllers/order.controller";
import { formatPrice } from "@/lib/format";
import { addToBag, markSent, useOrders } from "@/lib/shop-state";
import { shop } from "@/models/shop.model";
import { Totals } from "@/views/shop/Totals";

const day = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", year: "numeric" });

const Send = ({ order, className, children }: { order: Order; className: string; children: string }) => (
  <a href={orderLink(order)} target="_blank" rel="noopener noreferrer" onClick={() => markSent(order.id)} className={className}>{children}</a>
);

function Slip({ order }: { order: Order }) {
  const router = useRouter();
  const again = () => { order.lines.forEach(({ slug, size, qty }) => addToBag({ slug, size, qty })); router.push("/checkout"); };
  return (
    <article className="border-t border-ink/20 py-8">
      <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1">
        <h2 className="text-2xl tabular-nums">{order.id}</h2>
        <p className="text-ink/80">{day.format(new Date(order.placedAt))}, {order.sent ? "opened in WhatsApp" : "not sent yet"}</p>
      </div>
      <div className="mt-6 grid gap-8 lap:grid-cols-[1.3fr_1fr] lap:gap-16">
        <div>
          <ul className="space-y-2">
            {order.lines.map((line) => <li key={line.slug + line.size} className="flex justify-between gap-6"><span>{line.name}{line.size && `, size ${line.size}`} &times; {line.qty}</span><span className="tabular-nums">{formatPrice(line.total)}</span></li>)}
          </ul>
          <p className="mt-5 text-ink/80">{order.how === "delivery" ? `To ${order.details.name}, ${order.details.address}, ${order.details.town} ${order.details.pin}` : `${order.details.name} will collect it from ${shop.address.line1}, Erode`}. {payName(order)}.</p>
        </div>
        <Totals {...order} />
      </div>
      <div className="mt-6 flex flex-wrap gap-x-7 gap-y-3">
        <Send order={order} className="thread">{order.sent ? "Send again on WhatsApp" : "Send on WhatsApp"}</Send>
        {order.sent && <a href={trackLink(order)} target="_blank" rel="noopener noreferrer" className="thread">Ask where it is</a>}
        <button type="button" onClick={again} className="thread">Order the same again</button>
      </div>
    </article>
  );
}

/** Orders placed from this browser. The newest one, until it is sent, leads the page. */
export function OrdersView() {
  const orders = useOrders();
  const waiting = orders[0] && !orders[0].sent ? orders[0] : null;
  return (
    <div className="min-h-svh bg-porcelain text-ink">
      {waiting && (
        <section className="gutter bg-wine pb-16 pt-32 text-porcelain lap:pb-24 lap:pt-44">
          <h1 className="max-w-[16ch] text-title">One last step, {waiting.details.name.trim().split(/\s+/)[0]}</h1>
          <p className="mt-6 max-w-[46ch] text-lede text-mist">Your order {waiting.id} for {formatPrice(waiting.total)} is written out and ready. Send it to the shop on WhatsApp and they will reply to confirm it.</p>
          <Send order={waiting} className="btn btn-gold facet mt-9">Send order on WhatsApp</Send>
          <p className="mt-5 text-mist">WhatsApp did not open? Call {shop.phoneDisplay} and give your order number.</p>
        </section>
      )}
      <section className={`gutter pb-28 lap:pb-40 ${waiting ? "pt-16 lap:pt-24" : "pt-32 lap:pt-44"}`}>
        {waiting ? <h2 className="text-title">Your orders</h2> : <h1 className="text-title">Your orders</h1>}
        {orders.length ? <><p className="mb-10 mt-5 max-w-[50ch] text-ink/80">Kept in this browser only. An order reaches the shop when you press send in WhatsApp.</p>{orders.map((order) => <Slip key={order.id} order={order} />)}</> : (
          <>
            <p className="mt-6 max-w-[40ch] text-lede">Orders you place from this browser are listed here.</p>
            <Link href="/collections" className="btn btn-wine facet mt-8">Shop the collection</Link>
          </>
        )}
      </section>
    </div>
  );
}
