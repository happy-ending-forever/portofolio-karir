import { NAV_LINKS, PROFILE } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="border-t border-outline bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-body text-body-sm text-on-surface-variant">
          © {PROFILE.copyrightYear} {PROFILE.brand} — Portofolio Karir
        </p>
        <nav aria-label="Navigasi footer" className="flex items-center gap-6">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-body text-body-sm text-on-surface-variant hover:text-primary transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
