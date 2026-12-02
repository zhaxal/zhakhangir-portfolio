import { NextPage } from "next";
import { ReactNode } from "react";

import ContactForm from "@/components/ContactForm";
import EntryMedia from "@/components/EntryMedia";
import {
  LANGS,
  LANG_LABELS,
  Lang,
  useLanguage,
} from "@/contexts/language-context";
import {
  InlineLink,
  contact,
  education,
  experience,
  links,
  papers,
  profile,
  projects,
  sections,
  site,
  skills,
  ui,
} from "@/data/content";

/** Wraps each phrase from `inlineLinks` that appears in `text` in a link. */
function withLinks(
  text: string,
  inlineLinks: InlineLink[] | undefined,
  lang: Lang
): ReactNode {
  if (!inlineLinks?.length) return text;
  const escaped = inlineLinks.map((link) =>
    link.text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
  );
  // A capturing group keeps the matched phrases in the split result.
  return text.split(new RegExp(`(${escaped.join("|")})`)).map((part, i) => {
    const link = inlineLinks.find((l) => l.text === part);
    return link ? (
      <a key={i} href={link.href[lang]}>
        {part}
      </a>
    ) : (
      part
    );
  });
}

const Home: NextPage = () => {
  const { lang, setLang } = useLanguage();

  return (
    <div className="page">
      <header className="intro">
        <div className="intro-top">
          <h1>{site.name[lang]}</h1>
          <div className="lang" role="group" aria-label={ui.language[lang]}>
            {LANGS.map((code) => (
              <button
                key={code}
                type="button"
                lang={code}
                aria-pressed={lang === code}
                onClick={() => setLang(code)}
              >
                {LANG_LABELS[code]}
              </button>
            ))}
          </div>
        </div>
        {lang !== "en" && (
          <p className="muted" lang="en">
            {site.name.en}
          </p>
        )}
        <p>
          {site.role[lang]} · {site.location[lang]}
        </p>
        <p className="contact-links">
          <a href={`mailto:${site.email}`}>{site.email}</a>
          {links.map((link) => (
            <span key={link.href}>
              {" · "}
              <a href={link.href}>{link.label}</a>
            </span>
          ))}
        </p>
      </header>

      <main>
        <p>{profile[lang]}</p>

        <section id="experience">
          <h2>{sections.experience[lang]}</h2>
          {experience.map((job) => (
            <article
              key={job.id}
              id={job.id}
              className={job.media ? "entry has-media" : "entry"}
            >
              <div>
                <div className="entry-head">
                  <h3>
                    {job.href ? (
                      <a href={job.href}>{job.company}</a>
                    ) : (
                      job.company
                    )}
                  </h3>
                  <span className="muted">{job.dates[lang]}</span>
                </div>
                <p className="muted">
                  {job.role[lang]} · {job.location[lang]}
                </p>
                <ul>
                  {job.points.map((point) => (
                    <li key={point.en}>
                      {withLinks(point[lang], job.inlineLinks, lang)}
                    </li>
                  ))}
                </ul>
              </div>
              {job.media && <EntryMedia media={job.media} />}
            </article>
          ))}
        </section>

        <section id="projects">
          <h2>{sections.projects[lang]}</h2>
          {projects.map((project) => (
            <article
              key={project.id}
              id={project.id}
              className={project.media ? "entry has-media" : "entry"}
            >
              <div>
                <div className="entry-head">
                  <h3>{project.title[lang]}</h3>
                  <span className="muted">{project.dates[lang]}</span>
                </div>
                <p className="muted">
                  {project.contextHref ? (
                    <a href={project.contextHref}>{project.context[lang]}</a>
                  ) : (
                    project.context[lang]
                  )}
                </p>
                <ul>
                  {project.points.map((point) => (
                    <li key={point.en}>{point[lang]}</li>
                  ))}
                </ul>
                {project.link && (
                  <p className="entry-link">
                    <a href={project.link.href}>{project.link.label[lang]}</a>
                  </p>
                )}
                {project.sites && (
                  <>
                    <p className="entry-link">{project.sites.note[lang]}</p>
                    <ul id={project.sites.id} className="sites">
                      {project.sites.items.map((item) => (
                        <li key={item.href}>
                          <a href={item.href}>
                            <img
                              src={item.image}
                              alt=""
                              width={160}
                              height={100}
                              loading="lazy"
                              decoding="async"
                            />
                            <span>
                              <span className="site-name">
                                {item.name[lang]}
                              </span>{" "}
                              <span className="muted">({item.years})</span>
                            </span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </div>
              {project.media && <EntryMedia media={project.media} />}
            </article>
          ))}
        </section>

        <section id="papers">
          <h2>{sections.papers[lang]}</h2>
          <ul className="plain">
            {papers.map((paper) => (
              <li key={paper.title}>
                <a href={paper.href[lang]}>{paper.title}</a>
                <br />
                <span className="muted">
                  {paper.venue[lang]} · {paper.year}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section id="skills">
          <h2>{sections.skills[lang]}</h2>
          <dl className="skills">
            {skills.map((group) => (
              <div key={group.label.en}>
                <dt>{group.label[lang]}</dt>
                <dd>{group.items[lang]}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="education">
          <h2>{sections.education[lang]}</h2>
          {education.map((school) => (
            <article key={school.name.en} className="entry">
              <div className="entry-head">
                <h3>
                  {school.href ? (
                    <a href={school.href[lang]}>{school.name[lang]}</a>
                  ) : (
                    school.name[lang]
                  )}
                </h3>
                <span className="muted">{school.dates[lang]}</span>
              </div>
              <p className="muted">
                {school.degree[lang]} · {school.location[lang]}
              </p>
              {school.note && <p className="muted">{school.note[lang]}</p>}
            </article>
          ))}
        </section>

        <section id="contact">
          <h2>{sections.contact[lang]}</h2>
          <p>{contact.availability[lang]}</p>
          <p>
            {contact.emailLead[lang]}{" "}
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>
          <ContactForm />
        </section>
      </main>

      <footer className="footer muted">{site.copyright}</footer>
    </div>
  );
};

export default Home;
