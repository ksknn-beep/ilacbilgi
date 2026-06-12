export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: "var(--surface)" }}>
      <div className="flex flex-col items-center gap-4">
        <div
          className="w-12 h-12 rounded-2xl flex items-center justify-center animate-pulse"
          style={{ background: "linear-gradient(135deg, var(--navy), var(--teal))" }}
        />
        <p className="text-sm" style={{ color: "var(--text-muted)" }}>Yükleniyor…</p>
      </div>
    </div>
  );
}
