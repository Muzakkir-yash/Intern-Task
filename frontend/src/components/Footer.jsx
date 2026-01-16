export default function Footer({ footer }) {
  return (
    <div className="grid gap-4 md:grid-cols-3 text-sm text-white">
      <div className="p-3 rounded-xl bg-white/10 border border-white/15 backdrop-blur">
        <p className="font-semibold text-emerald-200">Email</p>
        <p className="mt-1 text-emerald-50/90">{footer.email}</p>
      </div>
      <div className="p-3 rounded-xl bg-white/10 border border-white/15 backdrop-blur">
        <p className="font-semibold text-emerald-200">Phone</p>
        <p className="mt-1 text-emerald-50/90">{footer.phone}</p>
      </div>
      <div className="p-3 rounded-xl bg-white/10 border border-white/15 backdrop-blur">
        <p className="font-semibold text-emerald-200">Address</p>
        <p className="mt-1 text-emerald-50/90">{footer.address}</p>
      </div>
    </div>
  );
}
