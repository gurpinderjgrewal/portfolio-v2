import { ParallaxSection } from "../components/ParallaxSection";

export default function Home() {
  return (
    <div className="h-screen overflow-hidden font-sans text-[color:var(--foreground)] selection:text-amber-100">
      <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-[#0f0705]/50 bg-[#0f0705]/40 border-b border-amber-900/30 shadow-[0_4px_30px_rgba(185,28,28,0.1)]">
        <div className="mx-auto max-w-6xl px-5 py-3 flex items-center justify-between">
          <a
            href="#home"
            className="group inline-flex items-center gap-3 font-semibold tracking-wide"
          >
            <span className="relative inline-flex h-8 w-8 items-center justify-center rounded-lg border border-amber-600/30 bg-amber-900/20 shadow-[0_0_15px_rgba(217,119,6,0.15)]">
              <span className="absolute -inset-3 rounded-full blur-xl opacity-60 bg-[radial-gradient(circle_at_center,rgba(217,119,6,0.5),transparent_60%)] group-hover:opacity-80 transition-opacity" />
              <span className="relative text-sm text-amber-100 drop-shadow-[0_0_8px_rgba(217,119,6,0.8)] font-serif">武</span>
            </span>
            <span className="text-sm text-amber-100/80 group-hover:text-amber-50 group-hover:drop-shadow-[0_0_8px_rgba(217,119,6,0.5)] transition-all">
              Jordan's Portfolio
            </span>
          </a>

          <nav className="hidden sm:flex items-center gap-2 text-sm text-amber-100/70">
            <a
              className="rounded-full px-3 py-1.5 hover:bg-amber-900/40 hover:text-amber-50 hover:shadow-[0_0_15px_rgba(185,28,28,0.3)] transition-all"
              href="#home"
            >
              Hero
            </a>
            <a
              className="rounded-full px-3 py-1.5 hover:bg-amber-900/40 hover:text-amber-50 hover:shadow-[0_0_15px_rgba(185,28,28,0.3)] transition-all"
              href="#section-2"
            >
              Armory
            </a>
            <a
              className="rounded-full px-3 py-1.5 hover:bg-amber-900/40 hover:text-amber-50 hover:shadow-[0_0_15px_rgba(185,28,28,0.3)] transition-all"
              href="#section-3"
            >
              Summon
            </a>
          </nav>
        </div>
      </header>

      <main className="h-screen overflow-y-auto snap-y snap-mandatory scroll-smooth relative">
        {/* We can use a backdrop element to tie everything together implicitly to the theme color. */}
        <div className="fixed inset-0 pointer-events-none -z-50 bg-[radial-gradient(circle_at_center,rgba(185,28,28,0.05),transparent)] mix-blend-overlay" />
        
        <ParallaxSection
          id="home"
          eyebrow="The Journey Begins"
          title="Forged in Fire"
          description="A realm of code, honed to a razor's edge. Step into a world where performance meets art, drawing from the deep crimson of battle and the brilliant gold of dawn."
          speed={0.16}
        />

        <ParallaxSection
          id="section-2"
          eyebrow="The Armory"
          title="Weapons of Choice"
          description="Every great warrior needs their tools. Here are the projects, frameworks, and libraries forged across countless campaigns and conquered challenges."
          speed={0.16}
        />

        <ParallaxSection
          id="section-3"
          eyebrow="The Summit"
          title="Summon the Vanguard"
          description="Ready to embark on the next great quest? Send a raven, light the beacons, and let us shape the future together."
          speed={0.12}
        />
      </main>
    </div>
  );
}
