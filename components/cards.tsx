import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/content/site";

export function SectionHeading({ title, id, href }: { title: string; id: string; href?: string }) { return <div className="section-heading"><h2 id={id}>{title}</h2>{href ? <Link href={href}>View all <ArrowUpRight size={14} aria-hidden="true" /></Link> : null}</div>; }
export function TagList({ tags }: { tags: readonly string[] }) { return <div className="tag-list">{tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>; }
export function ProjectCard({ project, detailed = false }: { project: Project; detailed?: boolean }) { const body = <><div className="project-type">{project.type}</div><h3>{project.title}{project.href ? <ArrowUpRight size={15} aria-hidden="true" /> : null}</h3><p>{project.description}</p>{detailed && project.details ? <ul className="compact-list">{project.details.map((detail) => <li key={detail}>{detail}</li>)}</ul> : null}<TagList tags={project.tags} /></>; return project.href ? <a className="card project-card linked-card" href={project.href} target="_blank" rel="noreferrer">{body}</a> : <article className="card project-card">{body}</article>; }
export function EmptyState({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) { return <div className="empty-state"><span className="empty-icon">{icon}</span><div><h3>{title}</h3><p>{text}</p></div></div>; }
