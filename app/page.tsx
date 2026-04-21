import Link from "next/link";
import Image from "next/image";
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

      {/* Hero — full-bleed image background */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <Image
          src="/images/b8321b49da62903842534fc566e8031d.jpg"
          alt="Hero background"
          fill
          priority
          className="object-cover object-center"
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-ink/55" />
        {/* Content */}
        <div className="relative z-10 flex flex-col items-center text-center gap-6 px-8 max-w-4xl mx-auto">
          <p className="font-body text-xs tracking-widest3 uppercase text-white/50">
            Work &amp; Growth Insights — Sharing &amp; Discussing
          </p>
          <h1 className="font-display text-[clamp(4.8rem,14.4vw,10.8rem)] leading-none tracking-tight font-light text-white">
            Phuong Vu
          </h1>
          <p className="font-display italic text-[clamp(1.2rem,3vw,1.8rem)] text-white/70 max-w-lg leading-relaxed">
            &ldquo;The important thing is not to stop questioning. Curiosity has its own reason for existing.&rdquo;
            <span className="block mt-3 text-white/40 text-sm tracking-widest not-italic font-body uppercase">— Albert Einstein</span>
          </p>
        </div>
      </section>

      {/* Selected Writing */}
      <section className="px-8 max-w-4xl mx-auto py-24">
        <div className="flex flex-col items-center mb-12 gap-2">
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

      {/* About */}
      <section className="px-8 max-w-4xl mx-auto pb-32">
        <div className="border-t border-ink/10 pt-16">
          <div className="flex flex-col items-center mb-12 gap-2">
            <h2 className="font-body text-xs tracking-widest3 uppercase">About</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
            <div className="space-y-6">
              <p className="font-display text-[clamp(1.2rem,2.5vw,1.6rem)] font-light leading-relaxed">
                I&apos;ve been in marketing, communications, and PR since 2015 — working across different industries, business models, and cultures along the way.
              </p>
              <p className="font-body text-sm text-ink/60 leading-relaxed">
                Right now I&apos;m in the interior design industry in the UK. Each new context has taught me something the previous one didn&apos;t — and I&apos;ve come to enjoy that kind of change.
              </p>
              <Link
                href="/about"
                className="inline-block font-body text-xs tracking-widest uppercase border-b border-ink/30 pb-px hover:border-ink transition-colors"
              >
                Read more →
              </Link>
            </div>

            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src="/images/72dca531dd94e02b68a1989db9f7b999.png"
                alt="Perspective — a figure facing the world"
                fill
                className="object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
