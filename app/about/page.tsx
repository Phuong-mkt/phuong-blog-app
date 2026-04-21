import Link from "next/link";
import Image from "next/image";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { getAllPosts } from "@/lib/posts";

export default function AboutPage() {
  const latestPosts = getAllPosts().slice(0, 3);
  return (
    <div className="min-h-screen bg-paper text-ink">
      <Nav />

      {/* Page label */}
      <section className="pt-40 pb-0 px-8 max-w-4xl mx-auto">
        <div className="flex flex-col items-center text-center gap-4 mb-16">
          <h1 className="font-body text-xs tracking-widest3 uppercase">About</h1>
        </div>
        <div className="border-t border-ink/10" />
      </section>

      {/* Intro — photo + text, equal height */}
      <section className="px-8 max-w-4xl mx-auto pt-16 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-16 items-stretch">

          {/* Photo — stretches to match text column */}
          <div className="relative overflow-hidden min-h-[400px]">
            <Image
              src="/images/72dca531dd94e02b68a1989db9f7b999.png"
              alt="A figure facing the world"
              fill
              className="object-cover object-center"
            />
          </div>

          {/* Text column */}
          <div className="flex flex-col gap-8">
            <h2 className="font-display text-[clamp(2.16rem,4.8vw,3.36rem)] font-light leading-tight">
              Hello, I&apos;m Phuong Vu — a wild writer.
            </h2>

            <div className="space-y-5 font-body text-sm text-ink/70 leading-relaxed">
              <p>
                I started in marketing and PR almost ten years ago, and since then I&apos;ve had the chance to work across quite different industries, business models, and cultures. Each move came with a learning curve — and I&apos;ve come to think that&apos;s a good thing.
              </p>
              <p>
                Right now I&apos;m based in the UK, working in the interior design industry. It&apos;s a different world from where I started, and that contrast is part of what keeps things interesting — how the same marketing problem looks completely different depending on the sector, the audience, the culture behind the brand.
              </p>
              <p>
                This blog isn&apos;t a portfolio or a thought-leadership exercise. It&apos;s closer to a notebook — things I&apos;ve noticed, books I&apos;ve found useful, ideas I&apos;m still working through. If something here starts a conversation, that&apos;s more than enough.
              </p>
            </div>

            <div className="border-t border-ink/10 pt-6">
              <h3 className="font-body text-xs tracking-widest uppercase text-ink/40 mb-5">Background</h3>
              <ul className="space-y-2">
                {[
                  "BSc International Communication & Culture — Vietnam",
                  "MSc Business Analytics — University of Manchester, UK",
                  "Marketing, communications & PR — since 2015",
                  "Worked across multiple industries, business models, and cultures",
                  "Currently in marketing & social media — interior design industry, UK",
                ].map((item) => (
                  <li key={item} className="font-body text-sm text-ink/60 flex items-start gap-3">
                    <span className="text-ink/20 mt-0.5">—</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Posts */}
      <section className="px-8 max-w-4xl mx-auto pb-24">
        <div className="border-t border-ink/10 pt-16">
          <h2 className="font-body text-xs tracking-widest3 uppercase text-center mb-12">Latest Posts</h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {latestPosts.map((post) => (
              <Link key={post.slug} href={`/writing/${post.slug}`} className="group">
                <div className="flex flex-col gap-4">
                  {/* Thumbnail */}
                  <div className="aspect-[4/3] relative overflow-hidden">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  {/* Meta */}
                  <div>
                    <p className="font-body text-xs tracking-widest uppercase text-ink/30 mb-2">{post.type} — {post.date}</p>
                    <h3 className="font-display text-base font-light leading-snug group-hover:text-ink/60 transition-colors">
                      {post.title}
                    </h3>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="flex justify-center mt-10">
            <Link
              href="/writing"
              className="font-body text-xs tracking-widest3 uppercase border border-ink/20 px-8 py-3 hover:border-ink/60 hover:bg-ink hover:text-paper transition-all"
            >
              All Writing
            </Link>
          </div>
        </div>
      </section>

      {/* Get in Touch CTA */}
      <section className="px-8 max-w-4xl mx-auto pb-32">
        <div className="border-t border-ink/10 pt-16 flex flex-col items-center text-center gap-6">
          <h2 className="font-display text-[clamp(2rem,5vw,3.5rem)] font-light leading-tight max-w-xl">
            Have something to share or discuss?
          </h2>
          <p className="font-body text-sm text-ink/50 max-w-md leading-relaxed">
            I&apos;m always open to conversations about marketing, industries, ideas, or whatever you&apos;re working through. Don&apos;t be a stranger.
          </p>
          <Link
            href="/contact"
            className="mt-2 font-body text-xs tracking-widest3 uppercase bg-ink text-paper px-10 py-4 hover:bg-ink/80 transition-colors"
          >
            Engage Today →
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
