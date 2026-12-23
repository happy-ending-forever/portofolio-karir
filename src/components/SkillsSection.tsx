import { ArrowUpRight, BarChart3, BrainCircuit } from 'lucide-react';
import { Fragment, useState } from 'react';
import {
  SKILL_DOMAINS,
  SKILL_FILTERS,
  type SkillDomainId,
  type SkillFilter,
} from '../data/portfolioData';

function DomainIcon({ id }: { id: SkillDomainId }) {
  if (id === 'data-analysis') {
    return <BarChart3 size={22} aria-hidden="true" />;
  }
  return <BrainCircuit size={22} aria-hidden="true" />;
}

export function SkillsSection() {
  const [activeFilter, setActiveFilter] = useState<SkillFilter>('all');

  const visibleDomains =
    activeFilter === 'all'
      ? SKILL_DOMAINS
      : SKILL_DOMAINS.filter((domain) => domain.id === activeFilter);

  return (
    <section
      id="keahlian"
      className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 border-t border-outline"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div className="flex flex-col gap-3 max-w-2xl">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
            Keahlian Berdasarkan Bidang
          </h2>
          <p className="font-body text-body-md text-on-surface text-pretty">
            Kombinasi ketajaman analitik bisnis dan rekayasa algoritma untuk menghasilkan solusi
            berbasis data dari tahap eksplorasi hingga deployment.
          </p>
        </div>

        <div
          className="flex flex-wrap items-center gap-2 shrink-0"
          role="group"
          aria-label="Filter bidang keahlian"
        >
          {SKILL_FILTERS.map((filter) => {
            const isActive = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveFilter(filter.id)}
                className={`inline-flex items-center px-4 py-2 rounded-full border font-label text-label-md whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                  isActive
                    ? 'bg-primary text-on-primary border-primary'
                    : 'bg-surface text-on-surface border-outline hover:bg-tertiary hover:border-primary/40'
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>
      </div>

      <div
        className={`grid grid-cols-1 gap-8 items-stretch ${
          activeFilter === 'all' ? 'lg:grid-cols-2' : 'lg:grid-cols-1'
        }`}
      >
        {visibleDomains.map((domain) => (
          <div
            key={domain.id}
            className="flex flex-col gap-6 p-6 sm:p-8 rounded-xl bg-surface border border-outline"
          >
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-outline">
              <div className="flex items-center gap-3.5">
                <span className="inline-flex items-center justify-center w-11 h-11 rounded-md bg-surface-container border border-outline text-primary shrink-0">
                  <DomainIcon id={domain.id} />
                </span>
                <div className="flex flex-col gap-1">
                  <h3 className="font-headline text-headline-md text-primary">{domain.title}</h3>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    {domain.subtitle}
                  </p>
                </div>
              </div>
              <span className="font-label text-label-md text-primary tabular-nums shrink-0">
                {domain.index}
              </span>
            </div>

            <div className="flex flex-col gap-4 flex-1">
              {domain.items.map((item) => (
                <a
                  key={item.title}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col gap-2 p-5 rounded-lg bg-background border border-outline transition-colors duration-state-change ease-state-change hover:border-primary/50 hover:bg-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h4 className="font-headline text-title-md text-primary group-hover:text-primary text-pretty">
                      {item.title}
                    </h4>
                    <div className="flex items-center gap-2 shrink-0 pt-0.5">
                      <span className="font-label text-label-sm text-on-surface-variant whitespace-nowrap">
                        {item.tag}
                      </span>
                      <ArrowUpRight
                        size={16}
                        aria-hidden="true"
                        className="text-primary transition-transform duration-state-change ease-state-change group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </div>
                  </div>
                  <p className="font-body text-body-sm text-on-surface text-pretty">
                    {item.description}
                  </p>
                </a>
              ))}
            </div>

            <div className="pt-4 border-t border-outline flex flex-wrap items-center gap-x-2.5 gap-y-1 font-label text-label-sm text-primary">
              {domain.tools.map((tool, index) => (
                <Fragment key={tool}>
                  {index > 0 && (
                    <span aria-hidden="true" className="text-on-surface-variant/60">
                      ·
                    </span>
                  )}
                  <span>{tool}</span>
                </Fragment>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
