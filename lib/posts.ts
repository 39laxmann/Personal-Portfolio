import { posts } from "@/content/posts";

export type BlogPost = { title: string; slug: string; excerpt: string; content: string; publishedAt: string; tags: string[]; coverImage?: string | null; draft: boolean; featured: boolean };
export type PublishedPost = BlogPost & { readingTime: number; formattedDate: string };
const enrich = (post: BlogPost): PublishedPost => ({ ...post, readingTime: Math.max(1, Math.ceil(post.content.trim().split(/\s+/).length / 220)), formattedDate: new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" }).format(new Date(`${post.publishedAt}T00:00:00Z`)) });
export function getPublishedPosts(): PublishedPost[] { return posts.filter((post) => !post.draft).map(enrich).sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt)); }
export function getPublishedPost(slug: string) { return getPublishedPosts().find((post) => post.slug === slug); }
