export default function AnimeGenzChatWebsite() {
  const features = [
    '1:1 Chat + Group Rooms',
    'HD Video & Crystal Audio Calls',
    'Send Reels, Videos, Links & App URLs',
    'Custom Profile Photo + Bio',
    'Creator Logo Spotlight',
    'Online Friends Sidebar',
    'Anime Theme Intro Loader',
    'Dark Neon Gen-Z UI'
  ];

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* Hero */}
      <section className="relative px-6 py-16 md:px-16">
        <div className="absolute inset-0 bg-gradient-to-br from-fuchsia-600/20 via-cyan-500/10 to-violet-700/20 blur-3xl" />
        <div className="relative max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="uppercase tracking-[0.3em] text-cyan-300 text-sm mb-4">Anime • Gen Z • Social</p>
            <h1 className="text-5xl md:text-7xl font-black leading-tight">
              Welcome to <span className="text-fuchsia-400">Daddy's Home</span>
            </h1>
            <p className="mt-6 text-zinc-300 text-lg leading-8 max-w-xl">
              A stylish social website where anyone can join, call each other, create groups,
              share videos, app links, and flex their profile with custom photos and your creator logo.
            </p>
            <div className="mt-8 flex gap-4">
              <button className="px-6 py-3 rounded-2xl bg-fuchsia-500 font-semibold shadow-2xl">Launch Website</button>
              <button className="px-6 py-3 rounded-2xl border border-white/20 bg-white/5">View Demo</button>
            </div>
          </div>

          {/* Mock app preview */}
          <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-4 shadow-2xl">
            <div className="rounded-3xl bg-zinc-950 p-4 min-h-[420px]">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-xs text-zinc-400">Creator Logo</p>
                  <div className="text-xl font-bold text-cyan-300">⚡ DaDD'ys Home</div>
                </div>
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-fuchsia-500 to-cyan-400" />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="col-span-1 rounded-2xl bg-white/5 p-3">
                  <p className="font-semibold mb-3">Groups</p>
                  <div className="space-y-2 text-sm text-zinc-300">
                    <div className="rounded-xl bg-white/5 p-2">Anime Squad</div>
                    <div className="rounded-xl bg-white/5 p-2">Gaming Bros</div>
                    <div className="rounded-xl bg-white/5 p-2">Movie Night</div>
                  </div>
                </div>
                <div className="col-span-2 rounded-2xl bg-white/5 p-3">
                  <div className="flex justify-between items-center mb-3">
                    <p className="font-semibold">Live Chat Room</p>
                    <div className="flex gap-2">
                      <button className="px-3 py-1 rounded-xl bg-cyan-500/20">Audio</button>
                      <button className="px-3 py-1 rounded-xl bg-fuchsia-500/20">Video</button>
                    </div>
                  </div>
                  <div className="space-y-2 text-sm text-zinc-300">
                    <div className="bg-white/5 rounded-xl p-2">Yo, join the anime VC 🎧</div>
                    <div className="bg-white/5 rounded-xl p-2">Sending trailer video + app link 🔗</div>
                    <div className="bg-white/5 rounded-xl p-2">New profile pic looks fire ✨</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="px-6 md:px-16 py-12 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-8">Mandatory Features Included</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((feature, i) => (
            <div key={i} className="rounded-2xl border border-white/10 bg-white/5 p-5 hover:bg-white/10 transition">
              {feature}
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 md:px-16 py-10 border-t border-white/10 text-zinc-400">
        Daddy's Home • Live at subzeroOnlinechat.vercel.app • Anime social calling platform
      </footer>
    </div>
  );
}
