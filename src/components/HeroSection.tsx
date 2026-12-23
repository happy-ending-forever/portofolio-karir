import { Mail, User } from 'lucide-react';
import { useState } from 'react';
import { PROFILE } from '../data/portfolioData';

export function HeroSection() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="profil"
      className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 lg:py-20"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <div className="lg:col-span-7 flex flex-col items-start gap-6">
          <div className="flex flex-col gap-4">
            <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-primary text-balance">
              {PROFILE.headline}
            </h1>
            <p className="font-body text-body-lg text-on-surface max-w-prose text-pretty">
              {PROFILE.bio}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-primary text-on-primary font-body text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change hover:bg-primary-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <Mail size={18} aria-hidden="true" />
              <span>Hubungi Saya</span>
            </a>

            <a
              href="#keahlian"
              className="inline-flex items-center justify-center px-6 py-3 rounded-md bg-secondary text-on-secondary border border-outline font-body text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change hover:bg-tertiary hover:border-primary/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              Lihat Keahlian
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <aside className="p-4 sm:p-5 rounded-xl bg-surface border border-outline flex flex-col gap-4">
            <div className="overflow-hidden rounded-lg border border-outline bg-background aspect-square flex items-center justify-center">
              {!imgFailed ? (
                <img
                  src={PROFILE.portraitUrl}
                  alt={PROFILE.portraitAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-surface-container via-surface to-background text-primary p-6 text-center">
                  <div className="w-16 h-16 rounded-full bg-surface-container border border-outline flex items-center justify-center">
                    <User size={32} aria-hidden="true" />
                  </div>
                  <p className="font-headline text-title-md text-primary">{PROFILE.displayName}</p>
                  <p className="font-body text-body-sm text-on-surface-variant">{PROFILE.role}</p>
                </div>
              )}
            </div>

            <div className="flex items-start justify-between gap-4 pt-1">
              <div className="flex flex-col gap-1">
                <h2 className="font-headline text-title-lg text-primary">{PROFILE.displayName}</h2>
                <p className="font-body text-body-sm text-on-surface-variant">{PROFILE.role}</p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
