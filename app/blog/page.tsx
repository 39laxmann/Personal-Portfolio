import type { Metadata } from "next";
import { BlogExplorer } from "@/components/blog-explorer";
import { getPublishedPosts } from "@/lib/posts";

export const metadata: Metadata = { title: "Blog", description: "Notes on software development, AI, cloud computing, and things I learn while building." };

export default function BlogPage() {
  return <div className="page-stack blog-page"><header className="page-intro"><span className="badge">Writing</span><h1>Blog</h1><p>Notes on software development, AI, cloud computing, and things I learn while building.</p></header><BlogExplorer posts={getPublishedPosts()} /></div>;
}
