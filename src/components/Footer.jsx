export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--surface-soft)]">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8 text-sm text-[var(--muted)] md:px-10 md:flex-row md:items-center md:justify-between">
        <p>Designed with passion. Made to inspire.</p>
        <p>© {new Date().getFullYear()} Hritik Garg</p>
      </div>
    </footer>
  );
}
