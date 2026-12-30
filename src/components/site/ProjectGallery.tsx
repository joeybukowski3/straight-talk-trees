import { PROJECTS, type Project } from "@/lib/projects";

function Photo({ photo, label }: { photo: Project["after"]; label?: string }) {
  return (
    <div className="relative overflow-hidden rounded-md bg-[color:var(--sage)]">
      <img
        src={photo.src}
        alt={photo.alt}
        loading="lazy"
        decoding="async"
        className="aspect-[4/3] w-full object-cover"
      />
      {label ? (
        <span className="absolute left-2 top-2 rounded bg-black/65 px-2 py-0.5 text-xs font-semibold uppercase tracking-wide text-white">
          {label}
        </span>
      ) : null}
    </div>
  );
}

export function ProjectGallery({ projects = PROJECTS }: { projects?: readonly Project[] }) {
  if (projects.length === 0) return null;

  return (
    <section
      id="recent-work"
      aria-labelledby="recent-work-heading"
      className="scroll-mt-24 bg-white"
    >
      <div className="section-shell section-pad">
        <p className="type-eyebrow text-[color:var(--forest)]">Recent work</p>
        <h2 id="recent-work-heading" className="type-h2 mt-2 text-[color:var(--forest)]">
          Recent Bukowski Tree Company Jobs
        </h2>
        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <li key={project.after.src}>
              <figure>
                {project.before ? (
                  <div className="grid grid-cols-2 gap-2">
                    <Photo photo={project.before} label="Before" />
                    <Photo photo={project.after} label="After" />
                  </div>
                ) : (
                  <Photo photo={project.after} />
                )}
                <figcaption className="mt-3">
                  <span className="block font-semibold text-[color:var(--forest)]">
                    {project.title}
                  </span>
                  <span className="type-meta text-[color:var(--foreground)]/75">
                    {project.location}
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
