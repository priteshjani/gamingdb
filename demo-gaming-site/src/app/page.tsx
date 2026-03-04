import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-slate-100 flex flex-col font-sans">
      {/* Navigation */}
      <nav className="p-6 border-b border-white/10 flex justify-between items-center backdrop-blur-sm bg-slate-900/50 sticky top-0 z-50">
        <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-500 tracking-tight">
          GC Games
        </h1>
        <div className="space-x-6">
          <Link href="/leaderboard" className="hover:text-cyan-400 transition-colors duration-200">
            Leaderboard
          </Link>
          <Link href="/ai-npc" className="hover:text-cyan-400 transition-colors duration-200">
            AI NPC Demo
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex-1 flex flex-col items-center justify-center text-center px-4 py-24 relative overflow-hidden">
        {/* Abstract background blobs */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-500/20 rounded-full blur-[120px] -z-10 pointer-events-none" />
        <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-cyan-500/20 rounded-full blur-[100px] -z-10 pointer-events-none" />

        <h2 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight max-w-5xl leading-tight">
          Powering the Future of Gaming with <br className="hidden md:block"/>
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500">
            AI-Native Databases
          </span>
        </h2>
        <p className="text-xl md:text-2xl text-slate-300 max-w-3xl mb-12 font-light leading-relaxed">
          Scale infinitely, deliver real-time global experiences, and build intelligent gameplay powered by Google Cloud.
        </p>

        <div className="flex gap-6">
          <Link href="/leaderboard" className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full font-semibold text-lg hover:scale-105 transition-transform duration-200 shadow-lg shadow-cyan-500/25">
            View Live Leaderboard
          </Link>
          <Link href="/ai-npc" className="px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/20 rounded-full font-semibold text-lg backdrop-blur-sm transition-all duration-200">
            Chat with AI NPC
          </Link>
        </div>
      </section>

      {/* Why Google Cloud Section */}
      <section className="py-24 px-8 bg-slate-900/50 border-y border-white/5 relative z-10">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-3xl md:text-4xl font-bold mb-16 text-center">Why Google Cloud Databases for Gaming?</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard
              title="Global Scale & Spanner"
              description="Deliver consistent, low-latency gameplay globally. Handle massive concurrency for match-making and player profiles without breaking a sweat."
              icon="🌍"
            />
            <FeatureCard
              title="AI-Native with AlloyDB"
              description="Embed vector search directly into your operational database to power intelligent NPCs, dynamic narratives, and personalized experiences."
              icon="🧠"
            />
            <FeatureCard
              title="Real-Time Leaderboards"
              description="Keep millions of players engaged with lightning-fast leaderboard updates using Memorystore and Cloud Bigtable."
              icon="🏆"
            />
          </div>
        </div>
      </section>

      {/* Customer References Section */}
      <section className="py-24 px-8">
        <div className="max-w-6xl mx-auto text-center">
          <h3 className="text-3xl font-bold mb-12">Trusted by Industry Leaders</h3>
          <div className="flex flex-wrap justify-center gap-16 items-center opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
            {/* Using text representations since we don't have actual logos */}
            <div className="text-4xl font-black tracking-tighter hover:text-cyan-400 transition-colors">NIANTIC</div>
            <div className="text-4xl font-black tracking-tighter text-orange-500 hover:text-orange-400 transition-colors">KING</div>
            <div className="text-4xl font-bold tracking-widest text-red-500 hover:text-red-400 transition-colors">RIOT GAMES</div>
            <div className="text-4xl font-bold tracking-tight text-blue-400 hover:text-blue-300 transition-colors">SQUARE ENIX</div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center text-slate-500 text-sm border-t border-white/10">
        <p>Google Cloud Databases for Gaming Demo &copy; {new Date().getFullYear()}</p>
      </footer>
    </main>
  );
}

function FeatureCard({ title, description, icon }: { title: string, description: string, icon: string }) {
  return (
    <div className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors duration-300">
      <div className="text-4xl mb-6">{icon}</div>
      <h4 className="text-xl font-bold mb-4">{title}</h4>
      <p className="text-slate-400 leading-relaxed">{description}</p>
    </div>
  );
}
