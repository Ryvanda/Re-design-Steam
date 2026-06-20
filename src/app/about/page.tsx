import React from "react";

export default function AboutPage() {
  return (
    <div className="bg-[#1b2838] min-h-screen text-[#c6d4df] font-sans pb-16">
      {/* Hero Section */}
      <div 
        className="relative h-[550px] flex items-center justify-center text-center px-4 overflow-hidden"
        style={{
          background: "radial-gradient(circle at center, rgba(31, 53, 79, 0.6) 0%, rgba(23, 29, 37, 0.95) 80%)"
        }}
      >
        {/* Background Grid Pattern */}
        <div className="absolute inset-0 opacity-10 bg-[linear-gradient(rgba(102,192,244,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(102,192,244,0.1)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none"></div>
        {/* Glowing aura */}
        <div className="absolute w-[400px] h-[400px] bg-[#1a9fff]/10 blur-[120px] rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>

        <div className="relative z-10 max-w-[800px] mx-auto animate-fade-in">
          <span className="text-[#1a9fff] text-xs font-bold uppercase tracking-[0.25em] border border-[#1a9fff]/30 px-3 py-1.5 rounded-sm bg-[#1a9fff]/5 mb-6 inline-block">
            The Future of Play
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6 leading-tight tracking-wide">
            Building the World's Ultimate <span className="bg-gradient-to-r from-[#57cbde] to-[#1a9fff] bg-clip-text text-transparent">Gaming Nexus</span>
          </h1>
          <p className="text-white/80 text-lg md:text-xl font-normal leading-relaxed mb-8 max-w-2xl mx-auto">
            Nexus Gaming exists to empower creators and connect players through an unparalleled digital ecosystem. We believe in the transformative power of play and the communities that call it home.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="bg-gradient-to-r from-[#1a82c4] to-[#156fa8] hover:from-[#2296dc] hover:to-[#1a82c4] text-white px-8 py-3 rounded text-sm font-semibold transition-all transform hover:-translate-y-0.5 shadow-lg shadow-[#1a9fff]/20 w-full sm:w-auto">
              Explore the Platform
            </button>
            <button className="border border-white/20 hover:border-white/50 hover:bg-white/5 text-white px-8 py-3 rounded text-sm font-semibold transition-all w-full sm:w-auto">
              Watch Our Story
            </button>
          </div>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="max-w-[1000px] mx-auto px-4 -mt-16 relative z-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { value: "124M", label: "Active Monthly Players" },
            { value: "50K+", label: "Games Hosted" },
            { value: "210", label: "Countries Supported" },
            { value: "1.2B", label: "Community Trades" }
          ].map((stat, i) => (
            <div 
              key={i} 
              className="bg-[#182029]/95 border border-[#2d3b48]/80 backdrop-blur-md p-6 rounded-md text-center shadow-xl hover:border-[#1a9fff]/40 transition-all group"
            >
              <div className="text-3xl font-extrabold text-white mb-2 bg-gradient-to-r from-white to-[#c6d4df] bg-clip-text group-hover:text-[#57cbde] transition-colors">
                {stat.value}
              </div>
              <div className="text-[11px] text-[#7b9ab5] uppercase tracking-wider font-semibold">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Timeline Section */}
      <div className="max-w-[1000px] mx-auto px-4 py-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl font-bold text-white mb-6">
            Born in the Garage, <br />
            <span className="text-[#1a9fff]">Leading the Industry</span>
          </h2>
          <p className="text-white/70 leading-relaxed mb-6">
            Founded in 2012 by a small team of passionate developers and gamers, Nexus Gaming was built on a simple promise: gamers deserve a better way to find, play, and share their favorite experiences.
          </p>
        </div>

        <div className="space-y-4">
          {[
            { year: "2012", title: "Genesis", desc: "First alpha launch with 5 independent titles." },
            { year: "2016", title: "Nexus Social", desc: "Revolutionary community features and friend lists." },
            { year: "2023", title: "Global Scale", desc: "Reached 100 million active users worldwide." }
          ].map((item, i) => (
            <div 
              key={i} 
              className="bg-[#182029] border-l-4 border-[#1a9fff] p-5 rounded-r hover:bg-[#1f2936] transition-colors flex gap-6"
            >
              <div className="text-[#1a9fff] text-2xl font-extrabold">{item.year}</div>
              <div>
                <h4 className="text-white font-semibold text-base mb-1">{item.title}</h4>
                <p className="text-white/60 text-sm">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Values Section */}
      <div className="bg-[#101822] py-20 border-y border-[#2d3b48]/30">
        <div className="max-w-[1000px] mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-2">The Nexus Code</h2>
          <p className="text-[#7b9ab5] max-w-lg mx-auto text-sm mb-12">
            Our culture is defined by our players. We move fast, stay hungry, and always put the community first.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            {[
              {
                icon: "👥",
                title: "Community First",
                desc: "We build for players, by players. Every feature is vetted by the community before it hits the production branch."
              },
              {
                icon: "🚀",
                title: "Innovation at Speed",
                desc: "In an industry that never sleeps, we iterate constantly. We aren't afraid to fail fast to find what's next."
              },
              {
                icon: "🛡️",
                title: "Trusted Security",
                desc: "Your digital library is your legacy. We employ enterprise-grade security to keep your profile and transactions safe."
              }
            ].map((value, i) => (
              <div key={i} className="bg-[#182029] border border-[#2d3b48]/50 p-6 rounded hover:border-[#1a9fff]/30 transition-all">
                <div className="text-3xl mb-4">{value.icon}</div>
                <h4 className="text-white font-bold text-lg mb-2">{value.title}</h4>
                <p className="text-white/60 text-sm leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Careers Section */}
      <div className="max-w-[1000px] mx-auto px-4 py-20">
        <div 
          className="bg-gradient-to-r from-[#172535] to-[#121c27] border border-[#2d3b48]/60 p-10 md:p-14 rounded-lg text-center relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-[200px] h-[200px] bg-[#a4d007]/5 blur-[80px] rounded-full pointer-events-none"></div>
          <div className="relative z-10">
            <h2 className="text-3xl font-bold text-white mb-4">Shape the Future of Play</h2>
            <p className="text-[#c6d4df] max-w-xl mx-auto mb-8">
              We're always looking for brilliant minds in engineering, design, and player support. Come build the next generation of gaming with us.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button className="bg-[#a4d007] hover:bg-[#bbf00a] text-black font-bold px-8 py-3 rounded text-sm transition-all transform hover:scale-[1.02] w-full sm:w-auto">
                View Open Roles &rarr;
              </button>
              <button className="border border-white/20 hover:border-white/40 hover:bg-white/5 text-white px-8 py-3 rounded text-sm font-semibold transition-all w-full sm:w-auto">
                Life at Nexus
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
