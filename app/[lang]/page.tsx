import type { CSSProperties } from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Motion } from "@/components/Motion";
import { ParticlesLoader } from "@/components/particles/ParticlesLoader";
import { laneColor, laneSpans, links, projects, siteUrl, stack, timeline } from "./data";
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
        <p className={s.now}>
          <span className={s.pulse} aria-hidden />
          {t.hero.now}
        </p>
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

      <script
        type="application/ld+json"
        // Structured data so search engines know this page is about a person and what he does.
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: "Arthur Ramos",
            alternateName: "Arthur Pereira Ramos Amaral",
            url: `${siteUrl}/${lang}`,
            jobTitle: t.hero.role.replace(/\.$/, ""),
            description: t.meta.description,
            worksFor: { "@type": "Organization", name: "CIT SENAI" },
            alumniOf: { "@type": "CollegeOrUniversity", name: "Universidade Federal de Minas Gerais" },
            address: { "@type": "PostalAddress", addressLocality: "Belo Horizonte", addressRegion: "MG", addressCountry: "BR" },
            sameAs: [links.github, links.linkedin],
            knowsAbout: stack.map((tool) => tool.label),
          }),
        }}
      />
      <main id="main" className={s.main}>
        <section id="top" className={s.hero} data-shape="lanes">
          <div className={s.heroText}>
            <h1 className={s.headline}>{t.hero.title}</h1>
            <p className={s.intro}>
              <strong>{t.hero.role}</strong> {t.hero.intro}
            </p>
            {/* Narrow screens: the header has no room for the status line, so it sits with the availability. */}
            <p className={s.nowNarrow}>
              <span className={s.pulse} aria-hidden />
              {t.hero.now}
            </p>
            <p className={s.available}>{t.hero.available}</p>
            <div className={s.actions}>
              <a className={s.primary} href="#projects">
                {t.hero.projects}
              </a>
              <a className={s.secondary} href={resume} target="_blank" rel="noreferrer">
                {t.hero.resume}
              </a>
            </div>
            <ul className={s.stats}>
              {t.hero.stats.map(([value, label]) => (
                <li key={value}>
                  <strong>{value}</strong>
                  <span>{label}</span>
                </li>
              ))}
            </ul>
            <div className={s.laneKey}>
              <p>{t.hero.lanes}</p>
              <ul>
                {t.experience.items.map((job) => (
                  <li key={job.org} style={{ "--lane": laneColor(job.org) } as CSSProperties}>
                    {job.org}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Time axis for the 3D particle streams: each job's lane runs from its end date (top) to its start. */}
          <div className={s.lanes} data-lanes aria-hidden>
            <span className={s.axisNow}>{t.hero.axisNow}</span>
            {timeline.lanes.map((lane, k) => (
              <span
                key={lane.org}
                className={s.laneLabel}
                style={{ "--lane": laneColor(lane.org), "--k": k - 2, top: `${laneSpans[k][0] * 100}%` } as CSSProperties}
              >
                {lane.org}
              </span>
            ))}
            <span className={s.axisStart}>{timeline.start[0]}</span>
          </div>

          <div className={s.shipped}>
            {projects.slice(0, 3).map((project, i) => {
              const text = t.projects.items[project.id];
              return (
                <a
                  key={project.id}
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  className={i === 0 ? s.feature : s.mini}
                >
                  <Image
                    src={project.image!}
                    alt=""
                    width={1440}
                    height={900}
                    sizes={i === 0 ? "(min-width: 960px) 45vw, 100vw" : "(min-width: 960px) 22vw, 50vw"}
                    priority={i === 0}
                  />
                  <span className={s.shippedMeta}>
                    <span>
                      <strong>{text.name}</strong>
                      <span>{t.hero.taglines[project.id as keyof typeof t.hero.taglines]}</span>
                    </span>
                    {i === 0 && <span className={s.live}>{t.hero.live}</span>}
                  </span>
                </a>
              );
            })}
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
              <li key={job.org} className={s.job} style={{ "--lane": laneColor(job.org) } as CSSProperties}>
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
                    <h3 className={s.projectName}>{text.name}</h3>
                    {text.tag && <p className={s.tag}>{text.tag}</p>}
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
          <p className={s.stackLead}>{t.stack.lead}</p>
          <ul className={s.stack}>
            {stack.map((tool) => (
              <li key={tool.label}>
                {/* eslint-disable-next-line @next/next/no-img-element -- static SVG icons, nothing to optimize */}
                <img src={`/icons/${tool.icon}.svg`} alt="" width={32} height={32} loading="lazy" />
                <span className={s.stackName}>{tool.label}</span>
                <ul className={s.places}>
                  {tool.places.map((place) => (
                    <li
                      key={place}
                      style={{ "--lane": place === "projects" ? "var(--mute)" : laneColor(place) } as CSSProperties}
                    >
                      {place === "projects" ? t.stack.projects : place === "Flash Benefícios" ? "Flash" : place}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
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
