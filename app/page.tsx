import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

const writings = [
  {
    title: "Why Most B2B Marketing Fails at the Last Mile",
    slug: "b2b-marketing-last-mile",
    date: "March 2025",
    type: "Case Study",
  },
  {
    title: "The Positioning Trap — How Tech Companies Confuse Themselves",
    slug: "positioning-trap",
    date: "February 2025",
    type: "Essay",
  },
  {
    title: "Thinking, Fast and Slow — A Marketer's Reading",
    slug: "thinking-fast-slow",
    date: "January 2025",
    type: "Book Review",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <Nav />

      {/* Hero */}
      <section className="pt-40 pb-24 px-8 max-w-4xl mx-auto">
        <div className="flex flex-col items-center text-center gap-6">
          <p className="font-body text-xs tracking-widest3 uppercase text-ink/40">
            Marketing &amp; Business in Technology
          </p>
          <h1 className="font-display text-[clamp(4rem,12vw,9rem)] leading-none tracking-tight font-light">
            Phuong Vu
          </h1>
          <p className="font-display italic text-[clamp(1rem,2.5vw,1.5rem)] text-ink/60 max-w-lg leading-relaxed">
            Perspectives from inside the industry — on markets, decisions, and the humans behind them.
          </p>
        </div>
        <div className="mt-16 border-t border-ink/10" />
      </section>

      {/* Section I — Writing */}
      <section className="px-8 max-w-4xl mx-auto pb-32">
        <div className="flex flex-col items-center mb-12 gap-2">
          <span className="roman-marker">I</span>
          <h2 className="font-body text-xs tracking-widest3 uppercase">Selected Writing</h2>
        </div>

        <div>
          {writings.map((post) => (
            <Link key={post.slug} href={`/writing/${post.slug}`}>
              <div className="work-row flex items-baseline justify-between py-5 gap-4 group">
                <span className="font-display text-[clamp(1.1rem,2.5vw,1.4rem)] font-light leading-snug group-hover:text-ink/70 transition-colors max-w-xl">
                  {post.title}
                </span>
                <div className="flex items-baseline gap-6 shrink-0">
                  <span className="font-body text-xs tracking-widest uppercase text-ink/30 hidden sm:block">
                    {post.type}
                  </span>
                  <span className="font-body text-xs tracking-widest uppercase text-ink/40">
                    {post.date}
                  </span>
                  <span className="font-body text-xs text-ink/20 group-hover:text-ink/60 transition-colors">
                    →
                  </span>
                </div>
              </div>
            </Link>
          ))}
          <div className="border-t border-ink/10" />
        </div>

        <div className="flex justify-center mt-10">
          <Link
            href="/writing"
            className="font-body text-xs tracking-widest3 uppercase border border-ink/20 px-8 py-3 hover:border-ink/60 hover:bg-ink hover:text-paper transition-all"
          >
            All Writing
          </Link>
        </div>
      </section>

      {/* Section II — About */}
      <section className="px-8 max-w-4xl mx-auto pb-32">
        <div className="border-t border-ink/10 pt-16">
          <div className="flex flex-col items-center mb-12 gap-2">
            <span className="roman-marker">II</span>
            <h2 className="font-body text-xs tracking-widest3 uppercase">About</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
            <div className="space-y-6">
              <p className="font-display text-[clamp(1.2rem,2.5vw,1.6rem)] font-light leading-relaxed">
                I work at the intersection of technology and market strategy — helping companies understand who they&apos;re actually selling to, and why it matters.
              </p>
              <p className="font-body text-sm text-ink/60 leading-relaxed">
                This blog is where I think out loud: about positioning, about the gap between product and market, about what I&apos;ve read and what I&apos;ve lived. Everything here is filtered through real experience, not theory.
              </p>
              <Link
                href="/about"
                className="inline-block font-body text-xs tracking-widest uppercase border-b border-ink/30 pb-px hover:border-ink transition-colors"
              >
                Read more →
              </Link>
            </div>

            <div className="aspect-[4/5] bg-ink/5 flex items-center justify-center">
              <span className="font-display italic text-ink/20 text-sm">Photo coming soon</span>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
