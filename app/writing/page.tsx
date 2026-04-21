import Link from "next/link";
import Image from "next/image";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { getAllPosts } from "@/lib/posts";

export default function WritingPage() {
  const posts = getAllPosts();

  return (
    <div className="min-h-screen bg-paper text-ink">
      <Nav />

      <section className="pt-40 pb-16 px-8 max-w-4xl mx-auto">
        <div className="flex flex-col items-center text-center gap-4 mb-16">
          <h1 className="font-body text-xs tracking-widest3 uppercase">Writing</h1>
          <p className="font-display italic text-ink/50 text-[clamp(1.2rem,3vw,1.8rem)] mt-2">
            Essays, case studies, and book reviews.
          </p>
          <p className="font-body text-ink/60 text-base max-w-xl leading-relaxed mt-1">
            Anything I know — from knowledge I&apos;ve gained, to things I&apos;m still learning, to good books worth talking about.
          </p>
        </div>

        <div className="border-t border-ink/10" />
      </section>

      {/* Post list */}
      <section className="px-8 max-w-4xl mx-auto pb-32">
        <ul className="divide-y divide-ink/8">
          {posts.map((post) => (
            <li key={post.slug}>
              <Link href={`/writing/${post.slug}`} className="group work-row flex gap-6 py-8 items-start hover:bg-ink/[0.02] transition-colors -mx-4 px-4">
                {/* Thumbnail */}
                <div className="relative w-28 h-20 flex-shrink-0 overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Meta */}
                <div className="flex flex-col gap-1.5 flex-1 min-w-0">
                  <p className="font-body text-xs tracking-widest uppercase text-ink/30">
                    {post.type} — {post.date}
                  </p>
                  <h2 className="font-display text-[clamp(1rem,2.5vw,1.4rem)] font-light leading-snug group-hover:text-ink/60 transition-colors">
                    {post.title}
                  </h2>
                  <p className="font-body text-xs text-ink/40 leading-relaxed line-clamp-2 mt-1">
                    {post.excerpt}
                  </p>
                </div>

                <span className="font-body text-xs text-ink/20 group-hover:text-ink/50 transition-colors self-center flex-shrink-0 hidden sm:block">
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <Footer />
    </div>
  );
}
