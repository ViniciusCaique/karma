import Link from "next/link"

const projects = [
  {
    title: "seasonal animes",
    description: "An anime website that shows all the current season animes",
    tech: ["Next.js", "Tailwind", "TanStack Query"],
    href: "https://github.com/ViniciusCaique/seasonal-animes"
  },
  {
    title: "video game",
    description: "An backend application that the core is to build teams and compare to others team points and ranking stuff",
    tech: ["Node.js", "Fastify", "Drizzle ORM"],
    href: "https://github.com/ViniciusCaique/video-game-node"
  }
]

export function ProjectList() {
  return (
      <div className="flex flex-wrap gap-8 pt-6 border-t border-zinc-900">
        <h2 className="text-xl font-bold text-white tracking-tighter">
          <span className="text-gold">/</span> projects
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
          {projects.map((project) => (
            <Link 
              key={project.title} 
              href={project.href}
              target="_blank"
              className="group block space-y-3"
            >
              <div className="relative inline-block">
                <h3 className="text-lg font-bold text-white transition-all group-hover:text-gold group-hover:italic">
                  {project.title}
                </h3>
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-gold transition-all duration-300 group-hover:w-full" />
              </div>

              <p className="text-sm leading-relaxed text-zinc-400">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-3">
                {project.tech.map((t) => (
                  <span key={t} className="text-[10px] uppercase tracking-widest text-zinc-600 font-mono">
                    {t}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </div>
  )
}