import Link from "next/link"

const socials = [
  { name: "github", href: "https://github.com/ViniciusCaique" },
  { name: "linkedin", href: "https://www.linkedin.com/in/vinicius-caique/?locale=en_US" },
  { name: "twitter", href: "https://x.com/kwrmaw" },
]

export function SocialList() {
  return (
    <div className="flex flex-wrap gap-8 pt-6 border-t border-zinc-900">
      {socials.map((s) => (
        <Link
          key={s.name}
          href={s.href}
          target="_blank"
          className="group relative text-xl text-zinc-400 transition-all duration-300 hover:text-gold hover:italic"
        >
          {s.name}
          <span className="absolute -bottom-1 left-0 h-px w-0 bg-gold transition-all duration-300 group-hover:w-full" />
        </Link>
      ))}
    </div>
  )
}