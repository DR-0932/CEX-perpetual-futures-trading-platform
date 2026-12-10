import { Link } from "react-router-dom";

export default function NewHero() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-black">
      {/* Layer 0: video */}
      <video
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster="/cityScape.png"
      >
        <source
          src="https://res.cloudinary.com/<cloud>/video/upload/f_auto,q_auto/hero.webm"
          type="video/webm"
        />
        <source
          src="https://res.cloudinary.com/<cloud>/video/upload/f_auto,q_auto/hero.mp4"
          type="video/mp4"
        />
      </video>

      {/* Layer 1: overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80" />

      {/* Layer 2: content */}
      <div className="relative z-10 mx-auto flex min-h-screen max-w-6xl items-center px-6 py-24">
        <div className="w-full rounded-3xl border border-white/10 bg-gradient-to-br from-orange-500/10 via-black/40 to-black/60 p-8 shadow-2xl backdrop-blur-xl md:p-12">
          <div className="grid items-center gap-10 md:grid-cols-2">
            {/* Left: text */}
            <div>
              <h1 className="text-lg font-bold leading-tight text-white md:text-3xl">
                Perpetual futures, built from the engine up.
              </h1>
              <p className="mt-4 text-lg text-white/70">
                Crypto exchange prototype with a custom matching engine, live market data, and position risk management.  
              </p>
              <div className="mt-8 flex gap-4">
                <Link to="/trade" className="rounded-xl bg-orange-500 px-6 py-3 font-semibold text-black transition hover:bg-orange-400">
                  Start Trading
                </Link>
                <Link to="/trade" className="rounded-xl border border-white/20 px-6 py-3 text-white transition hover:bg-white/10">
                  View Markets
                </Link>
              </div>
            </div>

           {/* Right: screenshot */}
          <Link
            to="/trade"
            aria-label="Open trading view"
            className="group relative block overflow-hidden rounded-2xl border border-white/10 shadow-xl transition duration-300 hover:-translate-y-1 hover:border-orange-500/50 hover:shadow-orange-500/20"
          >
            <img
              src="/tradingViewSS.png"
              alt="Trading view"
              className="w-full transition duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 flex items-end justify-center bg-gradient-to-t from-black/60 to-transparent pb-4 opacity-0 transition duration-300 group-hover:opacity-100">
              <span className="rounded-full bg-green-500 px-4 py-1.5 text-sm font-semibold text-black">
                  TradeView
              </span>
            </div>
          </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
