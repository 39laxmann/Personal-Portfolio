import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";
import { MarkdownContent } from "@/components/markdown-content";
import { TagList } from "@/components/cards";
import { getPublishedPost, getPublishedPosts } from "@/lib/posts";

export function generateStaticParams() { return getPublishedPosts().map((post) => ({ slug: post.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> { const { slug } = await params; const post = getPublishedPost(slug); return post ? { title: post.title, description: post.excerpt } : {}; }
export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const post = getPublishedPost(slug); if (!post) notFound();
  const related = getPublishedPosts().filter((item) => item.slug !== post.slug && item.tags.some((tag) => post.tags.includes(tag))).slice(0, 2);
  return <article className="article-shell"><Link className="back-link" href="/blog"><ArrowLeft size={15} aria-hidden="true" />Back to blog</Link><header className="article-header"><TagList tags={post.tags} /><h1>{post.title}</h1><p>{post.excerpt}</p><div className="meta-row"><time dateTime={post.publishedAt}>{post.formattedDate}</time><span>{post.readingTime} min read</span></div></header>{post.coverImage ? <img className="article-cover" src={post.coverImage} alt="" /> : null}<MarkdownContent content={post.content} />{related.length ? <aside className="related-posts"><h2>Related posts</h2>{related.map((item) => <Link key={item.slug} href={`/blog/${item.slug}`}>{item.title}</Link>)}</aside> : null}</article>;
}
