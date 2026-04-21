import fs from "fs";
import path from "path";
import matter from "gray-matter";

const postsDir = path.join(process.cwd(), "content/posts");

export type PostMeta = {
  slug: string;
  title: string;
  titleVI?: string;
  date: string;
  type: string;
  excerpt: string;
  excerptVI?: string;
  image: string;
  tags: string[];
};

export function getAllPosts(): PostMeta[] {
  const files = fs.readdirSync(postsDir).filter((f) => f.endsWith(".mdx"));
  return files
    .map((file) => {
      const slug = file.replace(".mdx", "");
      const raw = fs.readFileSync(path.join(postsDir, file), "utf-8");
      const { data } = matter(raw);
      return { slug, ...data } as PostMeta;
    })
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPostBySlug(slug: string) {
  const filePath = path.join(postsDir, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) return null;
  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);

  const divider = content.indexOf("## Tiếng Việt");
  const contentEN = divider !== -1 ? content.slice(0, divider).trim() : content.trim();
  const contentVI = divider !== -1 ? content.slice(divider + "## Tiếng Việt".length).trim() : "";

  return { meta: { slug, ...data } as PostMeta, contentEN, contentVI };
}
