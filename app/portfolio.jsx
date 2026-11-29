import Image from 'next/image';
import {
  ArrowDown, ArrowDownToLine, ArrowUp, ArrowUpRight, ChartNoAxesCombined, Factory, FlaskConical,
  GraduationCap, Mail, MapPin, ShieldCheck, Workflow,
} from 'lucide-react';
import { HeaderControls } from './controls';
import { Gallery } from './gallery';
import { certificateImage, contact, content, journal, portrait } from './content';

const icons = {
  chart: ChartNoAxesCombined, factory: Factory, flask: FlaskConical, shield: ShieldCheck, workflow: Workflow,
};

function Brand({ href = '#top' }) {
  return (
    <a className="brand" href={href}>
      <span className="brand-mark" aria-hidden="true">RS</span>
      <span>Refia Sapitri</span>
    </a>
  );
}

function MediaImage({ image, ...props }) {
  return <Image src={`/media/${image.file}`} width={image.width} height={image.height} alt={image.alt} {...props} />;
}

function SectionHeading({ label, title, description, id }) {
  return (
    <header className="section-heading">
      <p className="eyebrow">{label}</p>
      <h2 id={id}>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </header>
  );
}

function Hero({ hero, ui }) {
  return (
    <>
      <section className="shell hero" aria-labelledby="hero-title">
        <div className="hero-content">
          <p className="eyebrow hero-role"><span className="role-dot" aria-hidden="true" />{hero.role}</p>
          <h1 id="hero-title">Refia <span>Sapitri<span className="hero-period">.</span></span></h1>
          <p className="hero-pitch">{hero.pitch}</p>
          <p className="hero-intro">{hero.intro}</p>
          <div className="actions">
            <a className="button button-primary" href="#work">{ui.viewWork} <ArrowDown size={18} aria-hidden="true" /></a>
            <a className="button button-outline" href={contact.cv} download><ArrowDownToLine size={17} aria-hidden="true" /> {ui.download}</a>
          </div>
          <p className="hero-location"><MapPin size={16} aria-hidden="true" />{hero.location}</p>
        </div>
        <div className="portrait-panel">
          <div className="portrait-grid" aria-hidden="true"><span /><span /><span /><span /></div>
          <figure className="portrait-card">
            <MediaImage image={{ ...portrait, alt: hero.portrait }} preload sizes="(max-width: 620px) 85vw, 380px" />
            <figcaption>
              <span className="portrait-icon"><GraduationCap size={20} aria-hidden="true" /></span>
              <span className="portrait-label"><strong>{hero.university}</strong><span>{hero.degree}</span></span>
            </figcaption>
          </figure>
        </div>
      </section>
      <div className="focus-band">
        <ul className="shell focus-list">
          {hero.focus.map(([key, label, description]) => {
            const Icon = icons[key];
            return (
              <li key={key}>
                <span className="focus-icon"><Icon size={22} strokeWidth={1.55} aria-hidden="true" /></span>
                <span><strong>{label}</strong><span>{description}</span></span>
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}

function About({ about, hero }) {
  return (
    <section className="shell section about-layout" id="about" aria-labelledby="about-title">
      <div>
        <SectionHeading id="about-title" label={about.label} title={about.title} />
        <p className="about-lead">{about.description}</p>
        <p className="body-copy">{about.body}</p>
      </div>
      <div className="education-card">
        <div className="education-header">
          <span className="section-icon"><GraduationCap size={22} strokeWidth={1.6} aria-hidden="true" /></span>
          <span className="eyebrow">{about.education}</span>
        </div>
        <h3>{hero.university}</h3>
        <p className="education-degree">{hero.degree}</p>
        <ul className="tags education-tags"><li>{about.period}</li><li>{hero.gpa}</li></ul>
        <div className="education-details">
          <h4>{about.studentWork}</h4>
          <p>{about.campus}</p>
          <p>{about.languages}</p>
        </div>
      </div>
    </section>
  );
}

function Work({ work, ui }) {
  const publication = work.publication;
  return (
    <section className="section section-tinted" id="work" aria-labelledby="work-title">
      <div className="shell">
        <SectionHeading id="work-title" label={work.label} title={work.title} description={work.description} />
        <div className="work-grid">
          {work.items.map((item, index) => (
            <article className="work-card" key={item.title}>
              <div className={`work-image work-image-${index}`}>
                <MediaImage image={item.images[0]} sizes="(max-width: 720px) 92vw, 540px" />
                <span className="work-type">{item.type}</span>
              </div>
              <div className="work-copy">
                <p className="work-date mono">{item.date}</p>
                <h3>{item.title}</h3>
                <p className="work-organization">{item.organization}</p>
                <p className="body-copy work-summary">{item.summary}</p>
                <ul className="tags">{item.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
                <Gallery images={item.images} ui={ui} title={item.title} label={ui.viewPhotos} />
              </div>
            </article>
          ))}
        </div>
        <article className="publication-card">
          <div className="publication-image">
            <MediaImage image={publication.image} sizes="(max-width: 700px) 92vw, 380px" />
          </div>
          <div className="publication-copy">
            <p className="eyebrow">{publication.type}</p>
            <h3>{publication.title}</h3>
            <p className="body-copy">{publication.description}</p>
            <p className="publication-detail">{publication.detail}</p>
            <a className="text-link" href={journal} target="_blank" rel="noreferrer">
              {ui.readPaper} <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
        </article>
        <article className="revision">
          <p className="eyebrow">{publication.revisionLabel}</p>
          <div><h3 lang="en">{publication.revision}</h3><p>{publication.revisionDetail}</p></div>
        </article>
      </div>
    </section>
  );
}

function Skills({ skills }) {
  return (
    <section className="shell section skills-layout" id="skills" aria-labelledby="skills-title">
      <div>
        <SectionHeading id="skills-title" label={skills.label} title={skills.title} />
        <ul className="skills-list">
          {skills.items.map(([key, title, description]) => {
            const Icon = icons[key];
            return (
              <li key={key}>
                <span className="section-icon"><Icon size={22} strokeWidth={1.65} aria-hidden="true" /></span>
                <div><h3>{title}</h3><p>{description}</p></div>
              </li>
            );
          })}
        </ul>
      </div>
      <aside className="roles-card" aria-labelledby="roles-title">
        <h3 id="roles-title">{skills.teamwork}</h3>
        <ul>
          {skills.roles.map(([organization, detail]) => (
            <li key={organization}><h4>{organization}</h4><p>{detail}</p></li>
          ))}
        </ul>
      </aside>
    </section>
  );
}

function Credentials({ credentials, ui }) {
  return (
    <section className="section section-tinted" id="credentials" aria-labelledby="credentials-title">
      <div className="shell">
        <SectionHeading id="credentials-title" label={credentials.label} title={credentials.title} />
        <div className="credential-grid">
          {credentials.items.map(([title, issuer, date], index) => {
            const image = certificateImage(index, title);
            return (
              <article className="credential-card" key={title}>
                <div className="credential-image">
                  <MediaImage image={image} sizes="(max-width: 630px) 88vw, (max-width: 950px) 40vw, 265px" />
                </div>
                <div className="credential-copy">
                  <p className="credential-date mono">{date}</p>
                  <h3>{title}</h3>
                  <p className="credential-issuer">{issuer}</p>
                  <Gallery images={[image]} ui={ui} title={title} label={ui.viewCredential} />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Contact({ copy, ui }) {
  return (
    <section className="contact-section" id="contact" aria-labelledby="contact-title">
      <div className="shell contact-layout">
        <div>
          <SectionHeading id="contact-title" label={copy.label} title={copy.title} />
          <p>{copy.body}</p>
        </div>
        <div className="contact-links">
          <a href={`mailto:${contact.email}`}>
            <Mail size={20} aria-hidden="true" /><span>{contact.email}</span><ArrowUpRight size={18} aria-hidden="true" />
          </a>
          <a href={contact.linkedin} target="_blank" rel="noreferrer">
            <span className="linkedin-mark" aria-hidden="true">in</span><span>LinkedIn</span><ArrowUpRight size={18} aria-hidden="true" />
          </a>
          <a href={contact.cv} download>
            <ArrowDownToLine size={20} aria-hidden="true" /><span>{ui.download}</span><ArrowDown size={18} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

export function Portfolio({ lang }) {
  const { ui, nav, hero, about, work, skills, credentials, contact: contactCopy } = content[lang];
  return (
    <>
      <a className="skip-link" href="#main">{ui.skip}</a>
      <header className="site-header">
        <div className="shell header-inner">
          <Brand />
          <nav className="desktop-nav" aria-label={ui.nav}>
            {nav.slice(0, -1).map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
          </nav>
          <HeaderControls lang={lang} ui={ui} nav={nav} />
        </div>
      </header>
      <main id="main" tabIndex={-1}>
        <div id="top" />
        <Hero hero={hero} ui={ui} />
        <About about={about} hero={hero} />
        <Work work={work} ui={ui} />
        <Skills skills={skills} />
        <Credentials credentials={credentials} ui={ui} />
        <Contact copy={contactCopy} ui={ui} />
      </main>
      <footer className="site-footer">
        <div className="shell footer-inner">
          <Brand />
          <small>{ui.portfolio}</small>
          <a className="text-link" href="#top">{ui.back} <ArrowUp size={16} aria-hidden="true" /></a>
        </div>
      </footer>
    </>
  );
}
