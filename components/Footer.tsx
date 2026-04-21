export default function Footer() {
  return (
    <footer className="border-t border-ink/10 mt-32 py-12 px-8">
      <div className="max-w-4xl mx-auto flex flex-col items-center gap-4">
        <p className="font-display text-lg tracking-widest uppercase">Phuong Vu</p>
        <p className="font-body text-xs tracking-widest uppercase text-ink/40">
          Work &amp; Growth Insights — Sharing &amp; Discussing
        </p>
        <div className="flex gap-6 mt-2">
          {[
            { label: "LinkedIn", href: "https://linkedin.com" },
            { label: "Email", href: "mailto:phuongvumkt97@gmail.com" },
          ].map(({ label, href }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="font-body text-xs tracking-widest uppercase text-ink/40 hover:text-ink transition-colors"
            >
              {label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
