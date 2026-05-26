import Link from 'next/link'

type AuthShellProps = {
  eyebrow: string
  title: string
  description: string
  children: React.ReactNode
}

export default function AuthShell({ eyebrow, title, description, children }: AuthShellProps) {
  return (
    <main className="min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(251,191,36,0.16),_transparent_36%),radial-gradient(circle_at_top_right,_rgba(255,255,255,0.08),_transparent_24%),linear-gradient(180deg,_#0b0b0f_0%,_#111827_100%)] text-white">
      <div className="mx-auto grid min-h-screen max-w-7xl lg:grid-cols-[1.1fr_0.9fr]">
        <section className="hidden flex-col justify-between px-8 py-10 lg:flex xl:px-12">
          <div>
            <Link href="/" className="inline-flex items-center gap-3 text-sm font-medium tracking-[0.35em] text-amber-300 uppercase">
              Aureum Reserve
            </Link>
            <div className="mt-20 max-w-xl space-y-6">
              <p className="text-xs font-semibold uppercase tracking-[0.45em] text-white/50">{eyebrow}</p>
              <h1 className="font-serif text-5xl leading-tight text-white xl:text-7xl">{title}</h1>
              <p className="max-w-lg text-base leading-8 text-white/68 xl:text-lg">{description}</p>
            </div>
          </div>

          <div className="grid max-w-2xl grid-cols-3 gap-4 border-t border-white/10 pt-8 text-sm text-white/68">
            <div>
              <p className="text-2xl font-semibold text-white">24/7</p>
              <p className="mt-2">Guest access with secure JWT sessions.</p>
            </div>
            <div>
              <p className="text-2xl font-semibold text-white">5</p>
              <p className="mt-2">Dashboard modules for reservations, menu, reviews, profile, and notifications.</p>
            </div>
            <div>
              <p className="text-2xl font-semibold text-white">1</p>
              <p className="mt-2">Unified panel with responsive mobile-first workflows.</p>
            </div>
          </div>
        </section>

        <section className="flex items-center justify-center px-5 py-10 sm:px-8 lg:px-10">
          <div className="w-full max-w-lg rounded-[2rem] border border-white/12 bg-white/7 p-6 shadow-[0_30px_100px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:p-8">
            <div className="mb-8 lg:hidden">
              <Link href="/" className="inline-flex items-center gap-3 text-xs font-medium tracking-[0.35em] text-amber-300 uppercase">
                Aureum Reserve
              </Link>
            </div>
            {children}
          </div>
        </section>
      </div>
    </main>
  )
}
