export default function Header({ title, imageUrl }) {
  const hasImage = Boolean(imageUrl);
  return (
    <div
      className="relative overflow-hidden rounded-b-2xl"
      style={
        hasImage
          ? {
              backgroundImage: `url(${imageUrl})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }
          : undefined
      }
    >
      <div
        className={`absolute inset-0 ${
          hasImage
            ? 'bg-gradient-to-br from-slate-950/65 via-indigo-900/60 to-teal-800/60'
            : 'bg-gradient-to-br from-indigo-600 via-violet-600 to-emerald-500'
        }`}
        aria-hidden="true"
      />
      <div className="relative px-6 py-14 md:py-16 text-white flex flex-col gap-4 md:max-w-2xl">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.3em] text-teal-100/90">
          <span className="rounded-full bg-white/20 px-3 py-1 backdrop-blur">Live</span>
          <span className="rounded-full bg-white/10 px-3 py-1 backdrop-blur">Dashboard</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-semibold leading-tight drop-shadow-lg">{title}</h1>
        <p className="text-sm md:text-base text-slate-50/90 drop-shadow">
          Tune the hero, navigation, and footer in seconds. Your changes shine instantly on the page.
        </p>
      </div>
      {!hasImage && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-72 h-44 rounded-xl border border-dashed border-white/40 bg-white/20 backdrop-blur-md flex items-center justify-center text-white text-sm text-center px-4">
            Upload an image from the dashboard to paint this hero with your brand
          </div>
        </div>
      )}
    </div>
  );
}
