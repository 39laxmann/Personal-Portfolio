import Link from "next/link";
import { ArrowRight, BookOpen, FolderGit2 } from "lucide-react";
import { FacebookIcon, GitHubIcon, InstagramIcon, LinkedInIcon } from "@/components/social-icons";
import { EmptyState, ProjectCard, SectionHeading } from "@/components/cards";
import { siteContent } from "@/content/site";
import { getPublishedPosts } from "@/lib/posts";

export default function HomePage() {
  const posts = getPublishedPosts().slice(0, 3);
  const projects = siteContent.projects.filter((project) => project.featured).slice(0, 3);

  return (
    <div className="page-stack">
      <section className="panel hero-panel" aria-labelledby="home-title">
        <span className="badge">{siteContent.home.badge}</span>
        <h1 id="home-title">{siteContent.home.heading}</h1>
        <p className="hero-copy">{siteContent.home.introduction}</p>
        <div className="button-row">
          <Link className="button button-primary" href="/about">
            More about me <ArrowRight size={15} aria-hidden="true" />
          </Link>
          {siteContent.contact.email ? (
            <a className="button button-secondary" href={`mailto:${siteContent.contact.email}`}>
              Get in touch
            </a>
          ) : null}
        </div>
        {Object.values(siteContent.socials).some(Boolean) ? (
          <div className="social-row" aria-label="Social links">
            {siteContent.socials.linkedin ? <a href={siteContent.socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn"><LinkedInIcon /></a> : null}
            {siteContent.socials.github ? <a href={siteContent.socials.github} target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub"><GitHubIcon /></a> : null}
            {siteContent.socials.facebook ? <a href={siteContent.socials.facebook} target="_blank" rel="noreferrer" aria-label="Facebook" title="Facebook"><FacebookIcon /></a> : null}
            {siteContent.socials.instagram ? <a href={siteContent.socials.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" title="Instagram"><InstagramIcon /></a> : null}
          </div>
        ) : null}
      </section>

      <section aria-labelledby="latest-title">
        <SectionHeading title="Latest from the blog" id="latest-title" href="/blog" />
        {posts.length ? (
          <div className="card-grid blog-grid">
            {posts.map((post) => (
              <article className="card post-card" key={post.slug}>
                <div><h3><Link href={`/blog/${post.slug}`}>{post.title}</Link></h3><p>{post.excerpt}</p></div>
                <div className="meta-row"><time dateTime={post.publishedAt}>{post.formattedDate}</time><span>{post.readingTime} min read</span></div>
              </article>
            ))}
          </div>
        ) : (
          <EmptyState icon={<BookOpen size={18} aria-hidden="true" />} title="The first note is in progress" text="Published articles will appear here. Drafts stay private until they’re ready." />
        )}
      </section>

      <section aria-labelledby="projects-title">
        <SectionHeading title="Selected projects" id="projects-title" href="/about#projects" />
        <div className="card-grid project-grid">
          {projects.length ? projects.map((project) => <ProjectCard project={project} key={project.title} />) : <EmptyState icon={<FolderGit2 size={18} />} title="Projects coming soon" text="Selected work will appear here." />}
        </div>
      </section>
    </div>
  );
}
