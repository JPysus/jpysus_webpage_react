import React from 'react';
import {
  Award,
  Compass,
  ExternalLink,
  GraduationCap,
  MapPin,
  Sparkles,
} from 'lucide-react';
import {
  calculateAge,
  EDUCATION_AND_CERTIFICATES,
  PORTFOLIO_OWNER,
} from '../../data/portfolioData';
import { soundFx } from '../../utils/soundFx';
import { DeveloperAvatar } from '../DeveloperAvatar';

export const AboutWindow: React.FC = () => {
  const age = calculateAge();

  return (
    <div className="space-y-5">
      {/* Header profile card */}
      <section
        className="flex flex-col items-start gap-4 rounded-2xl border p-4 sm:flex-row sm:items-center sm:p-5"
        style={{
          backgroundColor: 'var(--os-surface-elevated)',
          borderColor: 'var(--os-border)',
        }}
      >
        {/* Self-contained SVG avatar (swap via PORTFOLIO_OWNER.customAvatarUrl) */}
        <div className="shrink-0">
          <DeveloperAvatar className="h-20 w-20 sm:h-24 sm:w-24" />
        </div>

        <div className="min-w-0 flex-1 space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <h2
              className="text-xl font-bold tracking-tight sm:text-2xl"
              style={{ color: 'var(--os-text)' }}
            >
              {PORTFOLIO_OWNER.fullName}
            </h2>
            <span
              className="rounded-full border px-2.5 py-0.5 text-xs font-semibold"
              style={{
                backgroundColor: 'var(--os-surface-subtle)',
                borderColor: 'var(--os-border)',
                color: 'var(--os-accent)',
              }}
            >
              {PORTFOLIO_OWNER.nickname} / {PORTFOLIO_OWNER.initials}
            </span>
          </div>

          <p
            className="text-sm font-medium"
            style={{ color: 'var(--os-text-muted)' }}
          >
            Full Stack Developer · {age} years old
          </p>

          <div
            className="flex flex-wrap items-center gap-3 pt-1 text-xs"
            style={{ color: 'var(--os-text-muted)' }}
          >
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5" />
              {PORTFOLIO_OWNER.location}
            </span>
            <span className="inline-flex items-center gap-1">
              <Sparkles className="h-3.5 w-3.5 text-amber-500" />
              Coding · Gaming / Watching
            </span>
          </div>
        </div>
      </section>

      {/* Bio paragraphs */}
      <section
        className="space-y-3 rounded-2xl border p-4 sm:p-5"
        style={{
          backgroundColor: 'var(--os-surface-elevated)',
          borderColor: 'var(--os-border)',
        }}
      >
        <h3
          className="text-sm font-bold tracking-wide uppercase"
          style={{ color: 'var(--os-text-muted)' }}
        >
          Hello & Background
        </h3>
        {PORTFOLIO_OWNER.aboutParagraphs.map((paragraph, idx) => (
          <p
            key={idx}
            className="text-sm leading-relaxed"
            style={{ color: 'var(--os-text)' }}
          >
            {paragraph}
          </p>
        ))}
      </section>

      {/* Career goal callout */}
      <section
        className="rounded-2xl border p-4 sm:p-5"
        style={{
          backgroundColor: 'var(--os-surface-subtle)',
          borderColor: 'var(--os-border-strong)',
        }}
      >
        <div className="flex items-start gap-3">
          <div
            className="mt-0.5 rounded-xl p-2"
            style={{
              backgroundColor: 'var(--os-accent)',
              color: 'var(--os-accent-contrast)',
            }}
          >
            <Compass className="h-4 w-4" />
          </div>
          <div className="min-w-0 flex-1">
            <h3
              className="text-sm font-bold"
              style={{ color: 'var(--os-text)' }}
            >
              Looking Ahead
            </h3>
            <p
              className="mt-1 text-sm leading-relaxed"
              style={{ color: 'var(--os-text)' }}
            >
              {PORTFOLIO_OWNER.careerGoal}
            </p>
          </div>
        </div>
      </section>

      {/* Education & Certification highlights */}
      <section className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {EDUCATION_AND_CERTIFICATES.map((item, idx) => {
          const Icon = idx === 0 ? GraduationCap : Award;
          return (
            <div
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border p-4"
              style={{
                backgroundColor: 'var(--os-surface-elevated)',
                borderColor: 'var(--os-border)',
              }}
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Icon
                    className="h-4 w-4 shrink-0"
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
                  {item.issuer}
                </p>
              </div>

              {item.credentialUrl && (
                <a
                  href={item.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => soundFx.play('click')}
                  className="mt-3 inline-flex items-center gap-1 text-xs font-semibold underline-offset-2 hover:underline"
                  style={{ color: 'var(--os-accent)' }}
                >
                  <span>Verify Credly Badge</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </div>
          );
        })}
      </section>
    </div>
  );
};
