import { useEffect, useMemo, useState } from 'react';

export default function Dashboard({ data, onChange, onSave, saving, message }) {
  const [draft, setDraft] = useState(data);
  const [uploading, setUploading] = useState(false);
  const [uploadNote, setUploadNote] = useState('');
  const [uploadPreview, setUploadPreview] = useState('');
  const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
  const uploadPreset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;

  useEffect(() => {
    setDraft(data);
  }, [data]);

  useEffect(() => () => uploadPreview && URL.revokeObjectURL(uploadPreview), [uploadPreview]);

  const sync = (next) => {
    setDraft(next);
    onChange(next);
  };

  const updateHeader = (changes) => {
    sync({ ...draft, header: { ...draft.header, ...changes } });
  };

  const updateNav = (index, changes) => {
    const updated = draft.navLinks.map((link, i) => (i === index ? { ...link, ...changes } : link));
    sync({ ...draft, navLinks: updated });
  };

  const updateFooter = (changes) => {
    sync({ ...draft, footer: { ...draft.footer, ...changes } });
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadPreview(URL.createObjectURL(file));
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    const file = e.target.form?.image?.files?.[0];
    if (!file) {
      setUploadNote('Select an image first.');
      return;
    }
    if (!cloudName || !uploadPreset) {
      setUploadNote('Set VITE_CLOUDINARY_CLOUD_NAME and VITE_CLOUDINARY_UPLOAD_PRESET.');
      return;
    }

    const formData = new FormData();
    formData.append('file', file);
    formData.append('upload_preset', uploadPreset);

    setUploading(true);
    setUploadNote('Uploading to Cloudinary...');

    try {
      const res = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/upload`, {
        method: 'POST',
        body: formData,
      });
      if (!res.ok) throw new Error('Upload failed');
      const result = await res.json();
      updateHeader({ imageUrl: result.secure_url });
      setUploadNote('Upload success. Image bound to header.');
    } catch (err) {
      setUploadNote('Upload failed. Check preset and network.');
    } finally {
      setUploading(false);
    }
  };

  const headerSection = useMemo(
    () => (
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-semibold text-emerald-100">Header title</label>
          <input
            type="text"
            value={draft.header.title}
            onChange={(e) => updateHeader({ title: e.target.value })}
            className="mt-2 w-full rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-emerald-400/80 focus:border-transparent"
            placeholder="Enter header title"
          />
        </div>
        <div className="grid gap-3 md:grid-cols-[2fr,1fr] items-center">
          <div>
            <label className="block text-sm font-semibold text-emerald-100">Upload header image (Cloudinary)</label>
            <form className="mt-2 flex flex-col gap-3">
              <input
                name="image"
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="w-full text-sm text-slate-100"
              />
              <div className="flex items-center gap-2 text-xs text-emerald-100/80">
                <span>Preset:</span>
                <code className="px-2 py-1 rounded bg-white/10 text-white">{uploadPreset || 'not set'}</code>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={handleUpload}
                  className="inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-emerald-500/30 hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-60"
                  disabled={uploading}
                  type="submit"
                >
                  {uploading ? 'Uploading...' : 'Upload & Bind'}
                </button>
                {uploadNote && <p className="text-xs text-emerald-50 self-center">{uploadNote}</p>}
              </div>
            </form>
          </div>
          <div className="flex justify-end">
            {uploadPreview ? (
              <img
                src={uploadPreview}
                alt="Preview"
                className="w-32 h-32 rounded-xl border border-dashed border-white/30 object-cover shadow-lg shadow-cyan-500/20"
              />
            ) : (
              <div className="w-32 h-32 rounded-xl border border-dashed border-white/25 flex items-center justify-center text-xs text-emerald-50/80 text-center px-2 bg-white/5">
                Preview selected image before upload
              </div>
            )}
          </div>
        </div>
      </div>
    ),
    [draft.header.title, uploadNote, uploadPreview, uploadPreset, uploading],
  );

  const navSection = useMemo(
    () => (
      <div className="space-y-3">
        <p className="text-sm font-semibold text-emerald-100">Navbar links</p>
        <div className="grid gap-3">
          {draft.navLinks.map((link, idx) => (
            <div key={idx} className="grid gap-2 md:grid-cols-2 md:items-center md:gap-3">
              <input
                type="text"
                value={link.label}
                onChange={(e) => updateNav(idx, { label: e.target.value })}
                className="rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-emerald-400/80 focus:border-transparent"
                placeholder={`Link ${idx + 1} label`}
              />
              <input
                type="url"
                value={link.href}
                onChange={(e) => updateNav(idx, { href: e.target.value })}
                className="rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-emerald-400/80 focus:border-transparent"
                placeholder={`https://example.com/${idx + 1}`}
              />
            </div>
          ))}
        </div>
      </div>
    ),
    [draft.navLinks],
  );

  const footerSection = useMemo(
    () => (
      <div className="space-y-3">
        <p className="text-sm font-semibold text-emerald-100">Footer contact</p>
        <div className="grid gap-3 md:grid-cols-3">
          <input
            type="email"
            value={draft.footer.email}
            onChange={(e) => updateFooter({ email: e.target.value })}
            className="rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-emerald-400/80 focus:border-transparent"
            placeholder="email@example.com"
          />
          <input
            type="tel"
            value={draft.footer.phone}
            onChange={(e) => updateFooter({ phone: e.target.value })}
            className="rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-emerald-400/80 focus:border-transparent"
            placeholder="+1 (555) 000-0000"
          />
          <input
            type="text"
            value={draft.footer.address}
            onChange={(e) => updateFooter({ address: e.target.value })}
            className="rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-emerald-400/80 focus:border-transparent"
            placeholder="Address"
          />
        </div>
      </div>
    ),
    [draft.footer.address, draft.footer.email, draft.footer.phone],
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-semibold text-white">Dashboard</h2>
        <div className="flex items-center gap-3">
          {message && <span className="text-xs text-emerald-50">{message}</span>}
          <button
            onClick={onSave}
            className="inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-emerald-500/30 hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-60"
            disabled={saving}
            type="button"
          >
            {saving ? 'Saving...' : 'Save to Backend'}
          </button>
        </div>
      </div>

      <div className="space-y-8">
        <section className="border border-white/10 rounded-2xl p-4 md:p-5 bg-white/5 backdrop-blur">
          <p className="text-sm font-semibold text-emerald-100 mb-3">Header</p>
          {headerSection}
        </section>

        <section className="border border-white/10 rounded-2xl p-4 md:p-5 bg-white/5 backdrop-blur">
          <p className="text-sm font-semibold text-emerald-100 mb-3">Navbar</p>
          {navSection}
        </section>

        <section className="border border-white/10 rounded-2xl p-4 md:p-5 bg-white/5 backdrop-blur">
          <p className="text-sm font-semibold text-emerald-100 mb-3">Footer</p>
          {footerSection}
        </section>
      </div>
    </div>
  );
}
