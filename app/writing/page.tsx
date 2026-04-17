import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

const posts = [
  {
    title: "Why Most B2B Marketing Fails at the Last Mile",
    slug: "b2b-marketing-last-mile",
    date: "March 2025",
    type: "Case Study",
    excerpt: "The product is ready. The funnel is built. But somewhere between the demo and the contract, the deal falls apart.",
  },
  {
    title: "The Positioning Trap — How Tech Companies Confuse Themselves",
    slug: "positioning-trap",
    date: "February 2025",
    type: "Essay",
    excerpt: "Most positioning problems aren't messaging problems. They're clarity problems that no amount of copywriting can fix.",
  },
  {
    title: "Thinking, Fast and Slow — A Marketer's Reading",
    slug: "thinking-fast-slow",
    date: "January 2025",
    type: "Book Review",
    excerpt: "Kahneman's framework for System 1 and System 2 thinking has more to say about buyer behaviour than most marketing books.",
  },
];

export default function WritingPage() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <Nav />

      <section className="pt-40 pb-16 px-8 max-w-4xl mx-auto">
        <div className="flex flex-col items-center text-center gap-4 mb-16">
          <span className="roman-marker">III</span>
          <h1 className="font-body text-xs tracking-widest3 uppercase">Writing</h1>
          <p className="font-display italic text-ink/50 text-lg mt-2">
            Essays, case studies, and book reviews.
          </p>
        </div>
        <div className="border-t border-ink/10" />
      </section>

      <section className="px-8 max-w-4xl mx-auto pb-32">
        {posts.map((post) => (
          <Link key={post.slug} href={`/writing/${post.slug}`}>
            <div className="work-row py-8 group">
              <div className="flex items-baseline justify-between gap-4 mb-3">
                <h2 className="font-display text-[clamp(1.1rem,2.5vw,1.5rem)] font-light leading-snug group-hover:text-ink/70 transition-colors">
                  {post.title}
                </h2>
                <div className="flex items-baseline gap-4 shrink-0">
                  <span className="font-body text-xs tracking-widest uppercase text-ink/30 hidden sm:block">
                    {post.type}
                  </span>
                  <span className="font-body text-xs tracking-widest uppercase text-ink/40">
                    {post.date}
                  </span>
                </div>
              </div>
              <p className="font-body text-sm text-ink/50 leading-relaxed max-w-2xl">
                {post.excerpt}
              </p>
            </div>
          </Link>
        ))}
        <div className="border-t border-ink/10" />
      </section>

      <Footer />
    </div>
  );
}
