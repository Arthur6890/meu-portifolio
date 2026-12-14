import Image from "next/image";
import { notFound } from "next/navigation";
import { Motion } from "@/components/Motion";
import { ParticlesLoader } from "@/components/particles/ParticlesLoader";
import { links, projects, stack } from "./data";
import { getDictionary, hasLocale } from "./dictionaries";
import s from "./page.module.scss";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);
  const resume = links.resume[lang];

  return (
    <>
      <Motion />
      <ParticlesLoader />
      <a className={s.skip} href="#main">
        {lang === "pt" ? "Pular para o conteúdo" : "Skip to content"}
      </a>

      <header className={s.header}>
        <a className={s.brand} href="#top">
          Arthur Ramos
        </a>
        <nav aria-label={t.nav.label} className={s.nav}>
          <a href="#about">{t.nav.about}</a>
          <a href="#experience">{t.nav.experience}</a>
          <a href="#projects">{t.nav.projects}</a>
          <a href="#contact">{t.nav.contact}</a>
        </nav>
        <div className={s.headerActions}>
          <a href={`/${t.nav.otherLang}`} hrefLang={t.nav.otherLang} aria-label={t.nav.otherLangName} className={s.lang}>
            {t.nav.otherLangShort}
          </a>
          <a href={resume} className={s.resume} target="_blank" rel="noreferrer">
            {t.nav.resume}
          </a>
        </div>
      </header>

      <main id="main" className={s.main}>
        <section id="top" className={s.hero} data-hero data-shape="sphere">
          <h1 className={s.name} data-hero-name>
            <span className={s.line}>
              <span>Arthur</span>
            </span>
            <span className={s.line}>
              <span>Ramos</span>
            </span>
          </h1>
          <div className={s.heroText}>
            <p className={s.role}>{t.hero.role}</p>
            <p className={s.intro}>{t.hero.intro}</p>
            <div className={s.actions}>
              <a className={s.primary} href="#projects">
                {t.hero.projects}
              </a>
              <a className={s.secondary} href="#contact">
                {t.hero.contact}
              </a>
            </div>
          </div>
        </section>

        <section id="about" data-shape="field" className={s.section} aria-labelledby="about-title">
          <h2 id="about-title" className={s.title}>
            {t.about.title}
          </h2>
          <div className={s.aboutBody}>
            {t.about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <dl className={s.facts}>
            {t.about.facts.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="experience" data-shape="field" className={s.section} aria-labelledby="experience-title">
          <h2 id="experience-title" className={s.title}>
            {t.experience.title}
          </h2>
          <ol className={s.timeline} data-timeline>
            <span className={s.timelineLine} data-timeline-line aria-hidden />
            {t.experience.items.map((job) => (
              <li key={job.org} className={s.job}>
                <p className={s.period}>{job.period}</p>
                <div>
                  <h3 className={s.jobTitle}>
                    {job.role}, <span>{job.org}</span>
                  </h3>
                  <p className={s.place}>{job.place}</p>
                  {job.points.length > 0 && (
                    <ul className={s.points}>
                      {job.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="projects" data-shape="wave" className={s.section} aria-labelledby="projects-title">
          <h2 id="projects-title" className={s.title}>
            {t.projects.title}
          </h2>
          <ul className={s.projects}>
            {projects.map((project, i) => {
              const text = t.projects.items[project.id];
              return (
                <li key={project.id} className={project.image ? s.project : `${s.project} ${s.projectPlain}`}>
                  {project.image && (
                    <a href={project.demo} target="_blank" rel="noreferrer" className={s.shot} tabIndex={-1} aria-hidden>
                      <span data-parallax className={s.shotInner}>
                        <Image
                          src={project.image}
                          alt=""
                          width={1440}
                          height={900}
                          sizes="(min-width: 960px) 55vw, 100vw"
                          priority={i === 0}
                        />
                      </span>
                    </a>
                  )}
                  <div className={s.projectText}>
                    {text.tag && <p className={s.tag}>{text.tag}</p>}
                    <h3 className={s.projectName}>{text.name}</h3>
                    <p>{text.description}</p>
                    <p className={s.projectStack}>{project.stack.join(", ")}</p>
                    <p className={s.projectLinks}>
                      {project.demo && (
                        <a href={project.demo} target="_blank" rel="noreferrer">
                          {t.projects.demo}
                          <span className={s.srOnly}>: {text.name}</span>
                        </a>
                      )}
                      {project.code && (
                        <a href={project.code} target="_blank" rel="noreferrer">
                          {t.projects.code}
                          <span className={s.srOnly}>: {text.name}</span>
                        </a>
                      )}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>

        <section id="stack" data-shape="field" className={s.section} aria-labelledby="stack-title">
          <h2 id="stack-title" className={s.title}>
            {t.stack.title}
          </h2>
          <div className={s.stack}>
            {stack.map((group) => (
              <div key={group.id} className={s.stackGroup}>
                <h3>{t.stack.groups[group.id]}</h3>
                <ul>
                  {group.items.map(([icon, label]) => (
                    <li key={icon}>
                      {/* eslint-disable-next-line @next/next/no-img-element -- static SVG icons, nothing to optimize */}
                      <img src={`/icons/${icon}.svg`} alt="" width={40} height={40} loading="lazy" />
                      <span>{label}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" data-shape="at" className={`${s.section} ${s.contact}`} aria-labelledby="contact-title">
          <h2 id="contact-title" className={s.contactTitle}>
            {t.contact.title}
          </h2>
          <p className={s.contactText}>{t.contact.text}</p>
          <a className={s.email} href={`mailto:${links.email}`}>
            {links.email}
          </a>
          <ul className={s.contactLinks}>
            <li>
              <a href={links.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </li>
            <li>
              <a href={links.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
            </li>
            <li>
              <a href={resume} target="_blank" rel="noreferrer">
                {t.contact.resume}
              </a>
            </li>
          </ul>
          <p className={s.freelance}>
            {t.contact.freelance}{" "}
            <a href={links.forge} target="_blank" rel="noreferrer">
              {t.contact.forge}
            </a>
          </p>
        </section>
      </main>

      <footer className={s.footer}>
        <p>{t.footer}</p>
      </footer>
    </>
  );
}
