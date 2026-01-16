export default function Navbar({ links }) {
  return (
    <nav className="border-t border-b border-white/15 bg-white/5 backdrop-blur">
      <div className="max-w-5xl mx-auto px-6 py-4 flex flex-wrap items-center gap-3 text-sm font-semibold text-white">
        {links.map((link, idx) => (
          <a
            key={idx}
            href={link.href || '#'}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 transition hover:-translate-y-0.5 hover:bg-gradient-to-r hover:from-emerald-400/70 hover:via-cyan-400/70 hover:to-indigo-400/70 hover:text-slate-950 shadow-lg shadow-emerald-500/20"
            target="_blank"
            rel="noreferrer"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-300" aria-hidden="true" />
            {link.label || `Link ${idx + 1}`}
          </a>
        ))}
      </div>
    </nav>
  );
}
