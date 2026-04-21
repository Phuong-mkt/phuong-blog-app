import Link from "next/link";
import LangToggle from "@/components/LangToggle";

export default function Nav() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-5 bg-paper/90 backdrop-blur-sm">
      <Link href="/" className="flex flex-col items-start leading-tight">
        <span className="font-display text-base tracking-widest2 uppercase text-ink">Phuong Vu</span>
        <span className="font-display italic text-[0.65rem] text-ink/40 tracking-normal normal-case mt-0.5">@myfreedomnote</span>
      </Link>
      <div className="flex items-center gap-8">
        <ul className="flex gap-8">
          {[
            { label: "Writing", href: "/writing" },
            { label: "About", href: "/about" },
            { label: "Contact", href: "/contact" },
          ].map(({ label, href }) => (
            <li key={href}>
              <Link
                href={href}
                className="font-body text-xs tracking-widest uppercase text-ink/60 hover:text-ink transition-colors"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
        <LangToggle />
      </div>
    </nav>
  );
}
