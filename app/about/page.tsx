import type { Metadata } from "next";
import { Award, BriefcaseBusiness, GraduationCap, Users } from "lucide-react";
import { ProjectCard, TagList } from "@/components/cards";
import { siteContent } from "@/content/site";

export const metadata: Metadata = { title: "About", description: "About Laxman Thapa Magar—experience, education, projects, and technical interests." };

export default function AboutPage() {
  return (
    <div className="page-stack about-page">
      <section className="panel intro-panel">
        <span className="badge">About me</span>
        <h1>Who am I?</h1>
        <p>{siteContent.about.introduction}</p>
        {siteContent.resumeUrl ? <a className="button button-primary small-button" href={siteContent.resumeUrl} download>Download résumé</a> : null}
      </section>

      <div className="about-grid">
        <section className="panel" aria-labelledby="skills-title">
          <h2 id="skills-title">Skills &amp; tech stack</h2>
          <p className="section-note">Technologies I work with or actively explore.</p>
          <div className="skill-groups">{siteContent.skills.map((skill) => <div className="skill-group" key={skill.group}><h3>{skill.group}</h3><TagList tags={skill.items} /></div>)}</div>
        </section>
        <section className="panel" aria-labelledby="interests-title">
          <h2 id="interests-title">Current interests</h2>
          <ul className="interest-list">{siteContent.interests.map((interest) => <li key={interest}>{interest}</li>)}</ul>
        </section>
      </div>

      <section className="panel" aria-labelledby="experience-title">
        <div className="title-with-icon"><BriefcaseBusiness size={18} aria-hidden="true" /><h2 id="experience-title">Experience</h2></div>
        <div className="timeline-card">
          <div className="timeline-top"><div><h3>{siteContent.experience.company}</h3><p>{siteContent.experience.role}</p></div><span className="tag">{siteContent.experience.period}</span></div>
          <p className="meta-label">{siteContent.experience.location}</p>
          <p>{siteContent.experience.description}</p>
          <ul className="compact-list">{siteContent.experience.points.map((point) => <li key={point}>{point}</li>)}</ul>
        </div>
      </section>

      <div className="about-grid">
        <section className="panel" aria-labelledby="education-title">
          <div className="title-with-icon"><GraduationCap size={18} aria-hidden="true" /><h2 id="education-title">Education</h2></div>
          <div className="stacked-copy"><h3>{siteContent.education.institution}</h3><p>{siteContent.education.university}</p><p>{siteContent.education.level}</p><p>{siteContent.education.department}</p></div>
        </section>
        <section className="panel" aria-labelledby="certification-title">
          <div className="title-with-icon"><Award size={18} aria-hidden="true" /><h2 id="certification-title">Certification</h2></div>
          <div className="stacked-copy"><h3>{siteContent.certification.name}</h3><p>{siteContent.certification.earned}</p>{siteContent.certificationCredentialUrl ? <a className="inline-link" href={siteContent.certificationCredentialUrl} target="_blank" rel="noreferrer">View credential</a> : null}</div>
        </section>
      </div>

      <section className="panel" aria-labelledby="leadership-title">
        <div className="title-with-icon"><Users size={18} aria-hidden="true" /><h2 id="leadership-title">Leadership &amp; activities</h2></div>
        <div className="activity-grid"><div><h3>{siteContent.leadership.role}</h3><ul className="compact-list">{siteContent.leadership.points.map((point) => <li key={point}>{point}</li>)}</ul></div><div><h3>Additional activities</h3><ul className="compact-list">{siteContent.leadership.activities.map((activity) => <li key={activity}>{activity}</li>)}</ul></div></div>
      </section>

      <section id="projects" aria-labelledby="all-projects-title">
        <div className="section-heading"><h2 id="all-projects-title">Projects</h2></div>
        <div className="project-list">{siteContent.projects.map((project) => <ProjectCard project={project} detailed key={project.title} />)}</div>
      </section>
    </div>
  );
}
