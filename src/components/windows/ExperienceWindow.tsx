import React from 'react';
import {
  Award,
  Briefcase,
  Calendar,
  ExternalLink,
  GraduationCap,
  MapPin,
} from 'lucide-react';
import {
  EDUCATION_AND_CERTIFICATES,
  WORK_EXPERIENCE,
} from '../../data/portfolioData';
import { soundFx } from '../../utils/soundFx';

export const ExperienceWindow: React.FC = () => {
  return (
    <div className="space-y-5">
      {/* Work Timeline */}
      <div className="relative space-y-4">
        {WORK_EXPERIENCE.map((job, idx) => (
          <article
            key={job.id}
            className="rounded-2xl border p-4 sm:p-5"
            style={{
              backgroundColor: 'var(--os-surface-elevated)',
              borderColor: 'var(--os-border)',
            }}
          >
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
              <div className="min-w-0 space-y-1">
                <div className="flex items-center gap-2">
                  <span
                    className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-xs font-bold"
                    style={{
                      backgroundColor: 'var(--os-accent)',
                      color: 'var(--os-accent-contrast)',
                    }}
                  >
                    {idx + 1}
                  </span>
                  <h3
                    className="text-base font-bold leading-snug"
                    style={{ color: 'var(--os-text)' }}
                  >
                    {job.role}
                  </h3>
                </div>
                <p
                  className="flex items-center gap-1.5 text-sm font-semibold"
                  style={{ color: 'var(--os-accent)' }}
                >
                  <Briefcase className="h-3.5 w-3.5 shrink-0" />
                  <span>{job.company}</span>
                </p>
              </div>

              <div
                className="flex flex-wrap gap-2 text-xs font-medium sm:flex-col sm:items-end sm:gap-1"
                style={{ color: 'var(--os-text-muted)' }}
              >
                <span className="inline-flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5" />
                  {job.period}
                </span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" />
                  {job.location}
                </span>
              </div>
            </div>

            {/* Tech Stack badges */}
            <div className="mt-3 flex flex-wrap gap-1.5">
              {job.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border px-2 py-0.5 text-[11px] font-semibold"
                  style={{
                    backgroundColor: 'var(--os-surface-subtle)',
                    borderColor: 'var(--os-border)',
                    color: 'var(--os-text)',
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Responsibilities / Projects */}
            <ul className="mt-3.5 space-y-2">
              {job.highlights.map((item, hIdx) => (
                <li
                  key={hIdx}
                  className="rounded-xl border px-3 py-2 text-xs leading-relaxed sm:text-sm"
                  style={{
                    backgroundColor: 'var(--os-surface-subtle)',
                    borderColor: 'var(--os-border)',
                    color: 'var(--os-text)',
                  }}
                >
                  {item.title && (
                    <span className="font-bold">{item.title}: </span>
                  )}
                  <span style={{ color: 'var(--os-text-muted)' }}>
                    {item.detail}
                  </span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      {/* Education & Certifications Strip */}
      <section
        className="rounded-2xl border p-4 sm:p-5"
        style={{
          backgroundColor: 'var(--os-surface-subtle)',
          borderColor: 'var(--os-border-strong)',
        }}
      >
        <h3
          className="mb-3 text-xs font-bold tracking-wider uppercase"
          style={{ color: 'var(--os-text-muted)' }}
        >
          Education & Certifications
        </h3>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {EDUCATION_AND_CERTIFICATES.map((item, idx) => {
            const Icon = idx === 0 ? GraduationCap : Award;
            return (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-xl border p-3.5"
                style={{
                  backgroundColor: 'var(--os-surface-elevated)',
                  borderColor: 'var(--os-border)',
                }}
              >
                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <Icon
                      className="h-4 w-4"
                      style={{ color: 'var(--os-accent)' }}
                    />
                    <span
                      className="text-xs font-semibold"
                      style={{ color: 'var(--os-text-muted)' }}
                    >
                      {item.periodOrDate}
                    </span>
                  </div>
                  <h4
                    className="text-sm font-bold"
                    style={{ color: 'var(--os-text)' }}
                  >
                    {item.title}
                  </h4>
                  <p
                    className="text-xs"
                    style={{ color: 'var(--os-text-muted)' }}
                  >
                    {item.issuer} · {item.subtitle}
                  </p>
                </div>

                {item.credentialUrl && (
                  <a
                    href={item.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => soundFx.play('click')}
                    className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold underline-offset-2 hover:underline"
                    style={{ color: 'var(--os-accent)' }}
                  >
                    <span>View Credly Certificate</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
