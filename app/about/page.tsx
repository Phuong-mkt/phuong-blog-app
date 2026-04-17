import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <Nav />

      <section className="pt-40 pb-16 px-8 max-w-4xl mx-auto">
        <div className="flex flex-col items-center text-center gap-4 mb-16">
          <span className="roman-marker">II</span>
          <h1 className="font-body text-xs tracking-widest3 uppercase">About</h1>
        </div>
        <div className="border-t border-ink/10" />
      </section>

      <section className="px-8 max-w-4xl mx-auto pb-32">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-16 pt-16">
          {/* Photo column */}
          <div className="aspect-[3/4] bg-ink/5 flex items-center justify-center sticky top-24 self-start">
            <span className="font-display italic text-ink/20 text-sm">Photo coming soon</span>
          </div>

          {/* Text column */}
          <div className="space-y-8">
            <h2 className="font-display text-[clamp(1.8rem,4vw,2.8rem)] font-light leading-tight">
              I&apos;m Phuong Vu — a marketer who has spent years inside the technology industry.
            </h2>

            <div className="space-y-5 font-body text-sm text-ink/70 leading-relaxed">
              <p>
                I&apos;ve worked on go-to-market strategy, brand positioning, and growth for technology companies — from early-stage startups trying to find their first customers, to established players trying to hold their position as markets shift.
              </p>
              <p>
                This blog exists because I kept finding myself in the same conversations: about why smart companies still can&apos;t explain what they do, about the gap between what a product is and what a market believes it to be, about the decisions that look obvious in retrospect and impossible in the moment.
              </p>
              <p>
                I write about what I&apos;ve seen, what I&apos;ve read, and what I keep thinking about. The goal isn&apos;t to summarise the news or aggregate frameworks — it&apos;s to offer a specific lens, grounded in real experience.
              </p>
            </div>

            <div className="border-t border-ink/10 pt-8">
              <h3 className="font-body text-xs tracking-widest uppercase text-ink/40 mb-6">Focus areas</h3>
              <ul className="space-y-2">
                {[
                  "B2B marketing strategy",
                  "Product positioning & messaging",
                  "Go-to-market in emerging technology markets",
                  "Brand building for technical products",
                ].map((item) => (
                  <li key={item} className="font-body text-sm text-ink/60 flex items-start gap-3">
                    <span className="text-ink/20 mt-0.5">—</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-ink/10 pt-8">
              <Link
                href="/contact"
                className="inline-block font-body text-xs tracking-widest uppercase border border-ink/20 px-8 py-3 hover:border-ink/60 hover:bg-ink hover:text-paper transition-all"
              >
                Get in touch →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
