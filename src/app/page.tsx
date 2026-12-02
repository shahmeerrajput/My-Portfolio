import Image from "next/image";
import Nav from "@/components/Nav";
import { ArrowIcon, DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon, PinIcon } from "@/components/Icons";
import { certifications, education, experience, profile, projects, skills } from "@/data/profile";

function Section({
  id,
  index,
  title,
  children,
}: {
  id: string;
  index: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="mx-auto max-w-5xl px-4 py-20 sm:px-6 sm:py-24">
      <div className="mb-10 flex items-baseline gap-3">
        <span className="font-mono text-sm text-accent">{index}</span>
        <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
        <span className="ml-2 hidden h-px flex-1 bg-line sm:block" />
      </div>
      {children}
    </section>
  );
}

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full border border-line bg-surface px-3 py-1 text-xs font-medium text-muted">
      {children}
    </span>
  );
}

export default function Home() {
  const socials = [
    { href: profile.github, label: "GitHub", Icon: GitHubIcon },
    { href: profile.linkedin, label: "LinkedIn", Icon: LinkedInIcon },
    { href: `mailto:${profile.email}`, label: "Email", Icon: MailIcon },
  ];

  return (
    <>
      <Nav name={profile.name} cv={profile.cv} />

      <main id="top">
        {/* Hero */}
        <div className="relative overflow-hidden">
          <div className="grid-bg pointer-events-none absolute inset-0 opacity-60" />
          <div className="relative mx-auto grid max-w-5xl items-center gap-12 px-4 pb-20 pt-32 sm:px-6 sm:pt-40 md:grid-cols-[1.4fr_1fr]">
            <div className="rise">
              <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-xs font-medium text-muted">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
                Open to new opportunities
              </p>
              <h1 className="font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl">
                Hi, I&apos;m {profile.name}.
                <span className="mt-2 block text-muted">{profile.role}.</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{profile.tagline}</p>
              <p className="mt-4 inline-flex items-center gap-1.5 text-sm text-muted">
                <PinIcon className="h-4 w-4" /> {profile.location}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-lg bg-fg px-5 py-3 text-sm font-semibold text-bg transition-transform hover:-translate-y-0.5"
                >
                  Get in touch <ArrowIcon className="h-4 w-4" />
                </a>
                <a
                  href={profile.cv}
                  download
                  className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-5 py-3 text-sm font-semibold transition-colors hover:border-accent hover:text-accent"
                >
                  <DownloadIcon className="h-4 w-4" /> Download CV
                </a>
                <div className="ml-1 flex items-center gap-1">
                  {socials.slice(0, 2).map(({ href, label, Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="grid h-11 w-11 place-items-center rounded-lg text-muted transition-colors hover:text-accent"
                    >
                      <Icon className="h-5 w-5" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="rise relative mx-auto aspect-square w-full max-w-[280px] [animation-delay:120ms] md:max-w-[340px]">
              <div className="absolute -inset-3 rounded-full border border-dashed border-accent/60" />
              <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-full bg-accent-soft" />
              <div className="relative h-full w-full overflow-hidden rounded-full border-4 border-surface shadow-xl">
                <Image
                  src={profile.photo}
                  alt={`Portrait of ${profile.name}`}
                  fill
                  sizes="(min-width: 768px) 340px, 280px"
                  priority
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* About */}
        <Section id="about" index="01" title="About">
          <div className="grid gap-10 md:grid-cols-[1.5fr_1fr]">
            <p className="text-lg leading-relaxed text-muted">{profile.summary}</p>
            <dl className="grid grid-cols-3 gap-3 md:grid-cols-1">
              {profile.stats.map((s) => (
                <div key={s.label} className="rounded-xl border border-line bg-surface p-4">
                  <dt className="text-xs text-muted sm:text-sm">{s.label}</dt>
                  <dd className="font-display text-2xl font-bold text-accent sm:text-3xl">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Section>

        {/* Experience */}
        <Section id="experience" index="02" title="Experience">
          <ol className="relative space-y-10 border-l border-line pl-6 sm:pl-8">
            {experience.map((job) => (
              <li key={job.company} className="relative">
                <span className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-accent bg-bg sm:-left-[39px]" />
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <h3 className="font-display text-xl font-semibold">
                    {job.title} <span className="text-accent">@ {job.company}</span>
                  </h3>
                  <span className="shrink-0 font-mono text-sm text-muted">{job.period}</span>
                </div>
                <p className="mt-1 text-sm text-muted">
                  {job.location}
                  {"note" in job && job.note ? ` · ${job.note}` : ""}
                </p>
                <ul className="mt-4 space-y-2">
                  {job.points.map((p) => (
                    <li key={p} className="flex gap-3 leading-relaxed text-muted">
                      <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                      {p}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </Section>

        {/* Projects */}
        <Section id="projects" index="03" title="Projects">
          <div className="grid gap-5 md:grid-cols-2">
            {projects.map((p) => (
              <article
                key={p.name}
                className="group flex flex-col rounded-2xl border border-line bg-surface p-6 transition-all hover:-translate-y-1 hover:border-accent"
              >
                <p className="font-mono text-xs text-accent">{p.context}</p>
                <h3 className="mt-2 font-display text-xl font-semibold">{p.name}</h3>
                <p className="mt-3 flex-1 leading-relaxed text-muted">{p.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <Tag key={t}>{t}</Tag>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline"
          >
            More on GitHub <ArrowIcon className="h-4 w-4" />
          </a>
        </Section>

        {/* Skills */}
        <Section id="skills" index="04" title="Skills">
          <div className="grid gap-5 md:grid-cols-3">
            {skills.map((g) => (
              <div key={g.group} className="rounded-2xl border border-line bg-surface p-6">
                <h3 className="mb-4 font-display font-semibold">{g.group}</h3>
                <div className="flex flex-wrap gap-2">
                  {g.items.map((s) => (
                    <Tag key={s}>{s}</Tag>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-line bg-surface p-6">
              <p className="font-mono text-xs text-accent">Education · {education.year}</p>
              <h3 className="mt-2 font-display text-lg font-semibold">{education.degree}</h3>
              <p className="mt-1 text-muted">{education.school}</p>
              <p className="mt-3 text-sm text-muted">
                <span className="font-semibold text-fg">{education.grade}</span> · {education.details}
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-surface p-6">
              <p className="font-mono text-xs text-accent">Certifications</p>
              <ul className="mt-2 space-y-2">
                {certifications.map((c) => (
                  <li key={c.name}>
                    <h3 className="font-display text-lg font-semibold">{c.name}</h3>
                    <p className="text-muted">
                      {c.issuer} · {c.year}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        {/* Contact */}
        <Section id="contact" index="05" title="Contact">
          <div className="rounded-3xl border border-line bg-surface p-8 text-center sm:p-14">
            <h3 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">Let&apos;s build something together.</h3>
            <p className="mx-auto mt-4 max-w-lg text-muted">
              I&apos;m open to frontend roles and interesting projects. The quickest way to reach me is email.
            </p>
            <a
              href={`mailto:${profile.email}`}
              className="mt-8 inline-flex max-w-full items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold sm:px-6 sm:text-base text-bg transition-transform hover:-translate-y-0.5"
            >
              <MailIcon className="h-5 w-5 shrink-0" /> {profile.email}
            </a>
            <div>
              <a
                href={profile.cv}
                download
                className="mt-4 inline-flex items-center gap-2 rounded-lg border border-line px-5 py-3 text-sm font-semibold transition-colors hover:border-accent hover:text-accent"
              >
                <DownloadIcon className="h-4 w-4" /> Download my CV (PDF)
              </a>
            </div>
            <div className="mt-8 flex justify-center gap-2">
              {socials.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid h-11 w-11 place-items-center rounded-lg border border-line text-muted transition-colors hover:border-accent hover:text-accent"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
        </Section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-4 py-8 text-sm text-muted sm:flex-row sm:px-6">
          <p>© {new Date().getFullYear()} {profile.name}</p>
          <p>Built with Next.js &amp; Tailwind CSS</p>
        </div>
      </footer>
    </>
  );
}
