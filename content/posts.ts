import type { BlogPost } from "@/lib/posts";

// Add Markdown posts here, then set draft to false when they are ready to publish.
// Pages only read posts through lib/posts.ts, so a CMS adapter can replace this later.
export const posts: BlogPost[] = [{
  title: "My first portfolio note",
  slug: "my-first-portfolio-note",
  excerpt: "A private example showing how a Markdown post is structured.",
  content: `## Start with a useful idea

Write the article in Markdown. Headings, lists, quotes, links, images, inline code, and fenced code blocks are supported.

\`\`\`typescript
const message: string = "Hello from Laxman";
console.log(message);
\`\`\`

> Change \`draft\` to \`false\` only when the article is ready to publish.`,
  publishedAt: "2026-10-20",
  tags: ["Meta"],
  coverImage: null,
  draft: true,
  featured: false,
}];
