import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

// Placeholder — will be replaced by MDX rendering once content exists
export default function PostPage({ params }: { params: { slug: string } }) {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <Nav />

      <article className="pt-40 pb-32 px-8 max-w-3xl mx-auto">
        <header className="mb-16 pb-12 border-b border-ink/10">
          <p className="font-body text-xs tracking-widest uppercase text-ink/30 mb-6">
            Case Study &nbsp;—&nbsp; March 2025
          </p>
          <h1 className="font-display text-[clamp(1.8rem,5vw,3.5rem)] font-light leading-tight">
            Post: {params.slug}
          </h1>
          <p className="font-display italic text-ink/50 text-xl mt-6 leading-relaxed max-w-2xl">
            This post is coming soon. Content will be published here once written and reviewed.
          </p>
        </header>

        <div className="prose-custom space-y-6 font-body text-sm text-ink/70 leading-relaxed">
          <p>
            Post content will appear here, rendered from MDX. Each post lives in{" "}
            <code className="font-mono text-xs bg-ink/5 px-1.5 py-0.5">content/</code> as a{" "}
            <code className="font-mono text-xs bg-ink/5 px-1.5 py-0.5">.mdx</code> file.
          </p>
        </div>

        <div className="mt-16 pt-10 border-t border-ink/10">
          <Link
            href="/writing"
            className="font-body text-xs tracking-widest uppercase text-ink/40 hover:text-ink transition-colors"
          >
            ← All Writing
          </Link>
        </div>
      </article>

      <Footer />
    </div>
  );
}
