import Link from "next/link";

export default function Home() {
  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="text-center space-y-8 py-16">
        <div className="space-y-4">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-[var(--foreground)] leading-tight">
            Clean & Green
            <br />
            <span className="bg-gradient-to-r from-[var(--accent)] to-blue-600 bg-clip-text text-transparent">
              Energy
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-[var(--secondary)] max-w-3xl mx-auto leading-relaxed">
            Exploring the future of renewable energy through innovative solutions
            in tidal, biomass, and geothermal power systems.
          </p>
        </div>
        
        {/* Student Information Card */}
        <div className="max-w-md mx-auto mt-12 p-6 bg-[var(--surface)] rounded-2xl border border-[var(--border)] shadow-sm">
          <div className="space-y-3 text-center">
            <div className="space-y-1">
              <h2 className="text-lg font-semibold text-[var(--foreground)]">Aswath AS</h2>
              <p className="text-[var(--secondary)] text-sm">Registration: RA2311050010060</p>
              <p className="text-[var(--secondary)] text-sm">Section: AR1</p>
            </div>
            <div className="pt-2 border-t border-[var(--border)]">
              <p className="text-sm font-medium text-[var(--accent)]">Clean and Green Energy</p>
            </div>
          </div>
        </div>
      </section>

      {/* Energy Systems Grid */}
      <section className="space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--foreground)]">Energy Systems</h2>
          <p className="text-lg text-[var(--secondary)] max-w-2xl mx-auto">
            Discover three sustainable energy solutions that harness natural forces 
            to generate clean electricity for our future.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {/* Tidal Power Card */}
          <Link href="/activity1" className="group block">
            <div className="h-full p-8 bg-[var(--surface)] rounded-2xl border border-[var(--border)] hover:shadow-lg transition-all duration-300 group-hover:scale-105 group-active:scale-100">
              <div className="space-y-6">
                <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-2xl flex items-center justify-center">
                  <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg"></div>
                </div>
                <div className="space-y-3">
                  <h3 className="text-xl font-semibold text-[var(--foreground)] group-hover:text-[var(--accent)] transition-colors">
                    Tidal Power
                  </h3>
                  <p className="text-[var(--secondary)] text-sm leading-relaxed">
                    Harness the predictable power of ocean tides through advanced barrage 
                    systems and low-head turbines for reliable coastal energy generation.
                  </p>
                </div>
                <div className="flex items-center text-[var(--accent)] text-sm font-medium">
                  Explore System
                  <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </div>
          </Link>

          {/* Biomass Biogas Card */}
          <Link href="/activity2" className="group block">
            <div className="h-full p-8 bg-[var(--surface)] rounded-2xl border border-[var(--border)] hover:shadow-lg transition-all duration-300 group-hover:scale-105 group-active:scale-100">
              <div className="space-y-6">
                <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-2xl flex items-center justify-center">
                  <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-emerald-500 rounded-lg"></div>
                </div>
                <div className="space-y-3">
                  <h3 className="text-xl font-semibold text-[var(--foreground)] group-hover:text-[var(--accent)] transition-colors">
                    Biomass Biogas
                  </h3>
                  <p className="text-[var(--secondary)] text-sm leading-relaxed">
                    Convert agricultural waste from dairy farms into clean methane-rich 
                    biogas through anaerobic digestion for sustainable energy production.
                  </p>
                </div>
                <div className="flex items-center text-[var(--accent)] text-sm font-medium">
                  Explore System
                  <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </div>
          </Link>

          {/* Geothermal Card */}
          <Link href="/activity3" className="group block">
            <div className="h-full p-8 bg-[var(--surface)] rounded-2xl border border-[var(--border)] hover:shadow-lg transition-all duration-300 group-hover:scale-105 group-active:scale-100">
              <div className="space-y-6">
                <div className="w-16 h-16 bg-red-100 dark:bg-red-900/30 rounded-2xl flex items-center justify-center">
                  <div className="w-8 h-8 bg-gradient-to-br from-red-500 to-orange-500 rounded-lg"></div>
                </div>
                <div className="space-y-3">
                  <h3 className="text-xl font-semibold text-[var(--foreground)] group-hover:text-[var(--accent)] transition-colors">
                    Geothermal Power
                  </h3>
                  <p className="text-[var(--secondary)] text-sm leading-relaxed">
                    Tap into Earth's internal heat through deep wells and steam turbines 
                    for consistent, weather-independent baseload power generation.
                  </p>
                </div>
                <div className="flex items-center text-[var(--accent)] text-sm font-medium">
                  Explore System
                  <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* Bottom Section */}
      <section className="text-center py-16 border-t border-[var(--border)]">
        <div className="space-y-4">
          <h3 className="text-2xl font-semibold text-[var(--foreground)]">The Future is Clean</h3>
          <p className="text-[var(--secondary)] max-w-2xl mx-auto">
            These renewable energy systems represent our commitment to sustainable development 
            and environmental stewardship for generations to come.
          </p>
        </div>
      </section>
    </div>
  );
}
