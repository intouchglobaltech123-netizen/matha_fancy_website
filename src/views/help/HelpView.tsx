import Link from "next/link";
import { generalEnquiry } from "@/controllers/enquiry.controller";
import { help } from "@/models/help.model";

export function HelpView() {
  return (
    <div className="gutter min-h-svh bg-porcelain pb-24 pt-32 text-ink lap:pb-32 lap:pt-44">
      <h1 className="text-title">Help</h1>
      <p className="mt-5 max-w-[46ch] text-lede">The questions we hear most. Anything else, <a href={generalEnquiry()} target="_blank" rel="noopener noreferrer" className="thread">ask us on WhatsApp</a>.</p>
      <div className="mt-12 lap:mt-16">
        {help.map((topic) => (
          <section key={topic.id} id={topic.id} className="grid gap-x-12 gap-y-3 border-t border-ink/20 py-8 lap:grid-cols-[1fr_2fr] lap:py-10">
            <h2 className="text-2xl lap:text-3xl">{topic.name}</h2>
            <div>
              {topic.answers.map(({ ask, say }) => (
                <details key={ask} className="group border-b border-ink/12 last:border-0">
                  <summary className="flex min-h-13 cursor-pointer list-none items-center justify-between gap-6 py-3 font-semibold [&::-webkit-details-marker]:hidden">{ask}<svg viewBox="0 0 16 16" aria-hidden className="size-4 shrink-0 text-kaavi transition-transform duration-300 group-open:rotate-45"><path d="M8 2v12M2 8h12" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg></summary>
                  <p className="max-w-[60ch] pb-5">{say}</p>
                </details>
              ))}
            </div>
          </section>
        ))}
      </div>
      <p className="border-t border-ink/20 pt-8"><Link href="/orders" className="btn btn-wine facet">Your orders</Link></p>
    </div>
  );
}
