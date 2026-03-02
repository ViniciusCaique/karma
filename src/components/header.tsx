


export function Header() {
  return(
  <div className="space-y-6 pt-10">
      <div className="space-y-1">
        <h1 className="text-4xl font-bold tracking-tighter text-white">
          Vinicius
        </h1>
        <div className="flex items-center gap-2 text-sm text-zinc-500">
          <span className="text-gold">/</span> 
          <span>Brazil</span>
        </div>
      </div>
      
      <p className="max-w-prose text-lg leading-relaxed text-zinc-300">
        I&apos;m a <span className="text-gold italic font-semibold">software engineer</span> and I build stuff.
      </p>
    </div>
  )
}