"use client";
import Link from "next/link";
import { BookOpen, Search } from "lucide-react";
import { useMemo, useState } from "react";
import type { PublishedPost } from "@/lib/posts";
import { EmptyState, TagList } from "./cards";

export function BlogExplorer({ posts }: { posts: PublishedPost[] }) {
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState("All");
  const topics = useMemo(() => ["All", ...Array.from(new Set(posts.flatMap((post) => post.tags))).sort()], [posts]);
  const filtered = posts.filter((post) => { const matchesQuery = `${post.title} ${post.excerpt}`.toLowerCase().includes(query.toLowerCase()); return matchesQuery && (topic === "All" || post.tags.includes(topic)); });

  if (!posts.length) return <EmptyState icon={<BookOpen size={18} aria-hidden="true" />} title="No published posts yet" text="I’m preparing notes from things I’m learning and building. Check back soon." />;
  return <div className="blog-explorer"><label className="search-box"><Search size={16} aria-hidden="true" /><span className="sr-only">Search posts by title or excerpt</span><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by title or excerpt…" /></label><div className="filter-row" aria-label="Filter by topic">{topics.map((item) => <button type="button" key={item} onClick={() => setTopic(item)} aria-pressed={topic === item}>{item}</button>)}</div>{filtered.length ? <div className="blog-list">{filtered.map((post) => <article className="card post-card" key={post.slug}><div><TagList tags={post.tags} /><h2><Link href={`/blog/${post.slug}`}>{post.title}</Link></h2><p>{post.excerpt}</p></div><div className="meta-row"><time dateTime={post.publishedAt}>{post.formattedDate}</time><span>{post.readingTime} min read</span></div></article>)}</div> : <EmptyState icon={<Search size={18} />} title="No matching posts" text="Try another search term or topic." />}</div>;
}
