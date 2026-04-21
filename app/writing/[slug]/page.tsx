import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import PostLanguageSwitch from "@/components/PostLanguageSwitch";
import PostHeaderSwitch from "@/components/PostHeaderSwitch";
import { getPostBySlug, getAllPosts } from "@/lib/posts";
import { MDXRemote } from "next-mdx-remote/rsc";
import AIMarketingImpact from "@/components/charts/AIMarketingImpact";
import AuthenticityImpact from "@/components/charts/AuthenticityImpact";
import B2BAdBudgetShare from "@/components/charts/B2BAdBudgetShare";
import VideoGrowthChart from "@/components/charts/VideoGrowthChart";
import TargetingROIChart from "@/components/charts/TargetingROIChart";

const mdxComponents = {
  AIMarketingImpact,
  AuthenticityImpact,
  B2BAdBudgetShare,
  VideoGrowthChart,
  TargetingROIChart,
};

const proseClass = `
  [&>p]:font-body [&>p]:text-sm [&>p]:text-ink/75 [&>p]:leading-relaxed [&>p]:mb-6
  [&>h2]:font-display [&>h2]:text-2xl [&>h2]:font-light [&>h2]:text-ink [&>h2]:mt-16 [&>h2]:mb-6
  [&>h3]:font-body [&>h3]:text-xs [&>h3]:tracking-widest [&>h3]:uppercase [&>h3]:text-ink/40 [&>h3]:mt-12 [&>h3]:mb-4
  [&>hr]:border-ink/10 [&>hr]:my-12
  [&>blockquote]:border-l-2 [&>blockquote]:border-ink/20 [&>blockquote]:pl-6 [&>blockquote]:my-8
  [&>blockquote>p]:font-display [&>blockquote>p]:italic [&>blockquote>p]:text-ink/60 [&>blockquote>p]:text-lg
  [&>ul]:list-none [&>ul]:space-y-2 [&>ul>li]:font-body [&>ul>li]:text-sm [&>ul>li]:text-ink/70
  [&_em]:italic [&_strong]:font-semibold [&_strong]:text-ink
  [&_a]:underline [&_a]:underline-offset-4 [&_a]:text-ink
`;

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const post = getPostBySlug(params.slug);
  if (!post) return {};
  return { title: post.meta.title, description: post.meta.excerpt };
}

export default function PostPage({ params }: { params: { slug: string } }) {
  const post = getPostBySlug(params.slug);
  if (!post) notFound();

  const { meta, contentEN, contentVI } = post;

  const enBody = (
    <div className={proseClass}>
      <MDXRemote source={contentEN} components={mdxComponents} />
    </div>
  );

  const viBody = contentVI ? (
    <div className={proseClass}>
      <MDXRemote source={contentVI} components={mdxComponents} />
    </div>
  ) : null;

  return (
    <div className="min-h-screen bg-paper text-ink">
      <Nav />

      {/* Header */}
      <section className="pt-40 pb-0 px-8 max-w-3xl mx-auto">
        <PostHeaderSwitch
          titleEN={meta.title}
          titleVI={meta.titleVI}
          excerptEN={meta.excerpt}
          excerptVI={meta.excerptVI}
          type={meta.type}
          date={meta.date}
        />

        {meta.image && (
          <div className="relative w-full aspect-[16/7] overflow-hidden mb-16">
            <Image src={meta.image} alt={meta.title} fill className="object-cover" priority />
          </div>
        )}

        <div className="border-t border-ink/10" />
      </section>

      {/* Body — language-switched */}
      <article className="px-8 max-w-3xl mx-auto py-16">
        <PostLanguageSwitch en={enBody} vi={viBody} />
      </article>

      {/* Back link */}
      <div className="px-8 max-w-3xl mx-auto pb-24">
        <div className="border-t border-ink/10 pt-10">
          <Link
            href="/writing"
            className="font-body text-xs tracking-widest uppercase text-ink/40 hover:text-ink transition-colors"
          >
            ← All Writing
          </Link>
        </div>
      </div>

      <Footer />
    </div>
  );
}
