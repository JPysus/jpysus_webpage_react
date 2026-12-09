import React, { useState } from 'react';
import {
  Cake,
  Check,
  Copy,
  FileText,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { calculateAge, PORTFOLIO_OWNER } from '../../data/portfolioData';
import { soundFx } from '../../utils/soundFx';

const SOCIAL_ICONS = {
  github: Github,
  linkedin: Linkedin,
  resume: FileText,
} as const;

export const ContactWindow: React.FC = () => {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(
    null,
  );
  const age = calculateAge();

  const handleCopy = async (field: 'email' | 'phone', value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      soundFx.play('copy');
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((prev) => (prev === field ? null : prev));
      }, 2000);
    } catch {
      soundFx.play('click');
    }
  };

  return (
    <div className="space-y-4">
      <div
        className="rounded-2xl border p-4 sm:p-5"
        style={{
          backgroundColor: 'var(--os-surface-subtle)',
          borderColor: 'var(--os-border)',
        }}
      >
        <h2
          className="text-lg font-bold"
          style={{ color: 'var(--os-text)' }}
        >
          Let&apos;s Connect
        </h2>
        <p
          className="mt-1 text-sm"
          style={{ color: 'var(--os-text-muted)' }}
        >
          Open to full-stack &amp; software developer opportunities. Feel free
          to reach out via email, phone, or LinkedIn!
        </p>
      </div>

      {/* Contact Details Grid */}
      <div className="space-y-3">
        {/* Email with one-click copy */}
        <div
          className="flex flex-col justify-between gap-3 rounded-2xl border p-4 sm:flex-row sm:items-center"
          style={{
            backgroundColor: 'var(--os-surface-elevated)',
            borderColor: 'var(--os-border)',
          }}
        >
          <div className="flex min-w-0 items-center gap-3">
            <div
              className="shrink-0 rounded-xl p-2.5"
              style={{
                backgroundColor: 'var(--os-surface-subtle)',
                color: 'var(--os-accent)',
              }}
            >
              <Mail className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p
                className="text-xs font-semibold uppercase"
                style={{ color: 'var(--os-text-muted)' }}
              >
                E-Mail
              </p>
              <a
                href={`mailto:${PORTFOLIO_OWNER.email}`}
                onClick={() => soundFx.play('click')}
                className="block truncate text-sm font-bold hover:underline"
                style={{ color: 'var(--os-text)' }}
              >
                {PORTFOLIO_OWNER.email}
              </a>
            </div>
          </div>

          <button
            type="button"
            onClick={() => handleCopy('email', PORTFOLIO_OWNER.email)}
            className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-bold transition-transform active:scale-95"
            style={{
              backgroundColor:
                copiedField === 'email' ? '#2e9e6b' : 'var(--os-accent)',
              borderColor: 'transparent',
              color:
                copiedField === 'email'
                  ? '#ffffff'
                  : 'var(--os-accent-contrast)',
            }}
          >
            {copiedField === 'email' ? (
              <>
                <Check className="h-3.5 w-3.5" />
                <span>Copied!</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Copy Email</span>
              </>
            )}
          </button>
        </div>

        {/* Cellphone with copy */}
        <div
          className="flex flex-col justify-between gap-3 rounded-2xl border p-4 sm:flex-row sm:items-center"
          style={{
            backgroundColor: 'var(--os-surface-elevated)',
            borderColor: 'var(--os-border)',
          }}
        >
          <div className="flex min-w-0 items-center gap-3">
            <div
              className="shrink-0 rounded-xl p-2.5"
              style={{
                backgroundColor: 'var(--os-surface-subtle)',
                color: 'var(--os-accent)',
              }}
            >
              <Phone className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p
                className="text-xs font-semibold uppercase"
                style={{ color: 'var(--os-text-muted)' }}
              >
                Cellphone
              </p>
              <a
                href="tel:+639991700870"
                onClick={() => soundFx.play('click')}
                className="block truncate text-sm font-bold hover:underline"
                style={{ color: 'var(--os-text)' }}
              >
                {PORTFOLIO_OWNER.cellphone}
              </a>
            </div>
          </div>

          <button
            type="button"
            onClick={() => handleCopy('phone', PORTFOLIO_OWNER.cellphone)}
            className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-bold transition-transform active:scale-95"
            style={{
              backgroundColor:
                copiedField === 'phone'
                  ? '#2e9e6b'
                  : 'var(--os-surface-subtle)',
              borderColor:
                copiedField === 'phone' ? '#2e9e6b' : 'var(--os-border)',
              color: copiedField === 'phone' ? '#ffffff' : 'var(--os-text)',
            }}
          >
            {copiedField === 'phone' ? (
              <>
                <Check className="h-3.5 w-3.5" />
                <span>Copied!</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Copy Number</span>
              </>
            )}
          </button>
        </div>

        {/* Location & Age */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div
            className="flex items-center gap-3 rounded-2xl border p-4"
            style={{
              backgroundColor: 'var(--os-surface-elevated)',
              borderColor: 'var(--os-border)',
            }}
          >
            <div
              className="shrink-0 rounded-xl p-2.5"
              style={{
                backgroundColor: 'var(--os-surface-subtle)',
                color: 'var(--os-accent)',
              }}
            >
              <MapPin className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p
                className="text-xs font-semibold uppercase"
                style={{ color: 'var(--os-text-muted)' }}
              >
                Place
              </p>
              <p
                className="text-sm font-bold"
                style={{ color: 'var(--os-text)' }}
              >
                {PORTFOLIO_OWNER.location}
              </p>
            </div>
          </div>

          <div
            className="flex items-center gap-3 rounded-2xl border p-4"
            style={{
              backgroundColor: 'var(--os-surface-elevated)',
              borderColor: 'var(--os-border)',
            }}
          >
            <div
              className="shrink-0 rounded-xl p-2.5"
              style={{
                backgroundColor: 'var(--os-surface-subtle)',
                color: 'var(--os-accent)',
              }}
            >
              <Cake className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p
                className="text-xs font-semibold uppercase"
                style={{ color: 'var(--os-text-muted)' }}
              >
                Age
              </p>
              <p
                className="text-sm font-bold"
                style={{ color: 'var(--os-text)' }}
              >
                {age} years old
              </p>
              <p
                className="text-[11px]"
                style={{ color: 'var(--os-text-muted)' }}
              >
                Born {PORTFOLIO_OWNER.birthdateDisplay}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Social & Resume Links */}
      <div className="grid grid-cols-1 gap-2.5 pt-1 sm:grid-cols-3">
        {PORTFOLIO_OWNER.quickLinks.map((link) => {
          const Icon = SOCIAL_ICONS[link.id];
          return (
            <a
              key={link.id}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => soundFx.play('click')}
              className="inline-flex items-center justify-center gap-2 rounded-2xl border px-4 py-3 text-sm font-bold transition-transform hover:-translate-y-0.5"
              style={{
                backgroundColor: 'var(--os-surface-elevated)',
                borderColor: 'var(--os-border)',
                color: 'var(--os-text)',
              }}
            >
              <Icon className="h-4 w-4" style={{ color: 'var(--os-accent)' }} />
              <span>{link.label === 'Resume' ? 'Résumé' : link.label}</span>
            </a>
          );
        })}
      </div>
    </div>
  );
};
