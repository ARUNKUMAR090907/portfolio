import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, ExternalLink, Layers } from "lucide-react";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { PROJECTS, getProjectBySlug } from "@/data/projects";
import { SiteShell } from "@/components/layout/SiteShell";
import { ProjectSceneWrapper } from "@/components/three/ProjectSceneWrapper";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <SiteShell>
      <article className="relative min-h-screen bg-[#0d1422] pt-28 pb-24">
        <div
          aria-hidden="true"
          className="atlantis-grid pointer-events-none absolute inset-0 opacity-40"
        />

        <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-8">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/75 px-4 py-2 font-mono-tech text-xs text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-cyan-200"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Projects</span>
          </Link>

          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono-tech text-xs font-semibold tracking-[0.2em] text-cyan-300">
                  CASE STUDY {project.index}
                </span>
                <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-0.5 font-mono-tech text-[11px] text-cyan-200">
                  {project.status}
                </span>
              </div>

              <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
                {project.title}
              </h1>

              <p className="mt-3 font-mono-tech text-xs uppercase tracking-wider text-slate-400">
                {project.category}
              </p>

              <p className="mt-6 text-base leading-relaxed text-slate-300 sm:text-lg">
                {project.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-slate-700/70 bg-slate-900/75 px-3.5 py-1 font-mono-tech text-xs text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                {project.links.github ? (
                  <a
                    href={project.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-slate-700/80 bg-slate-900/85 px-5 py-2.5 text-xs font-medium text-slate-100 transition-colors hover:border-cyan-400/50 hover:text-cyan-200"
                  >
                    <GithubIcon className="h-4 w-4" aria-hidden="true" />
                    <span>View GitHub</span>
                  </a>
                ) : null}
                {project.links.live ? (
                  <a
                    href={project.links.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-cyan-400 px-5 py-2.5 text-xs font-semibold text-slate-950 transition-colors hover:bg-cyan-300"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    <span>Open Live Application</span>
                  </a>
                ) : null}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="glass-panel h-80 overflow-hidden rounded-3xl p-4 sm:h-96">
                <ProjectSceneWrapper visualType={project.visualType} />
              </div>
            </div>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            <section className="glass-panel rounded-3xl p-7">
              <h2 className="font-display text-xl font-semibold text-white">
                Key Capabilities
              </h2>
              <ul className="mt-5 space-y-3">
                {project.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="glass-panel rounded-3xl p-7">
              <h2 className="font-display text-xl font-semibold text-white">
                My Contributions
              </h2>
              <ul className="mt-5 space-y-3">
                {project.contributions.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300"
                  >
                    <Layers
                      className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <h3 className="mt-8 font-mono-tech text-xs uppercase tracking-[0.18em] text-cyan-300">
                Architecture Notes
              </h3>
              <ul className="mt-3 space-y-2.5">
                {project.architectureNotes.map((note) => (
                  <li
                    key={note}
                    className="rounded-xl border border-slate-800/80 bg-slate-950/60 px-4 py-3 text-xs leading-relaxed text-slate-300"
                  >
                    {note}
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </article>
    </SiteShell>
  );
}
