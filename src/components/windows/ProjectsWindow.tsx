import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Code2,
  ExternalLink,
  Eye,
  FileText,
  Github,
  Layers,
  Sparkles,
  X,
} from 'lucide-react';
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../../data/portfolioData';
import { soundFx } from '../../utils/soundFx';

const SimulatedProjectPreview: React.FC<{ project: ProjectItem }> = ({
  project,
}) => {
  const [sampleIdx, setSampleIdx] = useState(0);

  switch (project.id) {
    case 'stray-thoughts': {
      const notes = [
        {
          tag: 'Reflection',
          text: 'Quiet rainy evening, warm coffee, and clean ASP.NET endpoints.',
        },
        {
          tag: 'Dev Note',
          text: 'Decoupled React SPA on Vercel + MS SQL persistence on IIS.',
        },
      ];
      return (
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold">Stray Thoughts Stream</span>
            <button
              type="button"
              onClick={() => {
                soundFx.play('pop');
                setSampleIdx((i) => (i + 1) % notes.length);
              }}
              className="cursor-pointer rounded-lg border px-2 py-0.5 text-[11px] font-semibold"
              style={{
                backgroundColor: 'var(--os-surface-elevated)',
                borderColor: 'var(--os-border)',
              }}
            >
              Cycle Thought
            </button>
          </div>
          <div
            className="rounded-xl border p-3"
            style={{
              backgroundColor: 'var(--os-surface-elevated)',
              borderColor: 'var(--os-border)',
            }}
          >
            <span
              className="inline-block rounded-full px-2 py-0.5 text-[10px] font-bold"
              style={{
                backgroundColor: 'var(--os-accent)',
                color: 'var(--os-accent-contrast)',
              }}
            >
              {notes[sampleIdx].tag}
            </span>
            <p className="mt-2 text-xs leading-relaxed">
              &ldquo;{notes[sampleIdx].text}&rdquo;
            </p>
          </div>
        </div>
      );
    }

    case 'transpose': {
      const examples = [
        {
          sentence: 'Seven more than twice a number x is fifteen.',
          expr: '2x + 7 = 15',
        },
        {
          sentence: 'The sum of a number y and twelve divided by three.',
          expr: '(y + 12) / 3',
        },
        {
          sentence: 'Five less than four times a number n.',
          expr: '4n - 5',
        },
      ];
      const current = examples[sampleIdx % examples.length];
      return (
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold">
              Interactive NLP Math Translator
            </span>
            <button
              type="button"
              onClick={() => {
                soundFx.play('pop');
                setSampleIdx((i) => (i + 1) % examples.length);
              }}
              className="cursor-pointer rounded-lg border px-2.5 py-1 text-[11px] font-semibold"
              style={{
                backgroundColor: 'var(--os-accent)',
                borderColor: 'transparent',
                color: 'var(--os-accent-contrast)',
              }}
            >
              Try Next Sample
            </button>
          </div>
          <div
            className="rounded-xl border p-3 text-xs"
            style={{
              backgroundColor: 'var(--os-surface-elevated)',
              borderColor: 'var(--os-border)',
            }}
          >
            <p className="font-semibold" style={{ color: 'var(--os-text-muted)' }}>
              Input Sentence:
            </p>
            <p className="mt-0.5 font-medium">&ldquo;{current.sentence}&rdquo;</p>
            <p
              className="mt-2.5 font-semibold"
              style={{ color: 'var(--os-text-muted)' }}
            >
              Parsed Algebraic Expression:
            </p>
            <code
              className="mt-1 inline-block rounded-lg border px-2.5 py-1 font-mono text-sm font-bold"
              style={{
                backgroundColor: 'var(--os-surface-subtle)',
                borderColor: 'var(--os-border)',
                color: 'var(--os-accent)',
              }}
            >
              {current.expr}
            </code>
          </div>
        </div>
      );
    }

    case 'action-center': {
      const tickets = [
        { id: 'DENRAC-NCR-000001', status: 'For Compliance', region: 'National Capital Region' },
        { id: 'DENRAC-R4A-000002', status: 'Ongoing', region: 'Region IV-A' },
        { id: 'DENRAC-R3-000003', status: 'Complete', region: 'Region III' },
      ];
      return (
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold">
              DENR Action Center Monitoring Queue
            </span>
            <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
              Nationwide UAT Ready
            </span>
          </div>
          <div className="space-y-1.5">
            {tickets.map((t, i) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  soundFx.play('click');
                  setSampleIdx(i);
                }}
                className="flex w-full cursor-pointer items-center justify-between rounded-xl border px-3 py-2 text-left text-xs transition-colors"
                style={{
                  backgroundColor:
                    sampleIdx === i
                      ? 'var(--os-surface-elevated)'
                      : 'transparent',
                  borderColor:
                    sampleIdx === i
                      ? 'var(--os-accent)'
                      : 'var(--os-border)',
                }}
              >
                <span className="font-bold">
                  {t.id} · {t.region}
                </span>
                <span
                  className="rounded-full px-2 py-0.5 text-[10px] font-bold"
                  style={{
                    backgroundColor: 'var(--os-surface-elevated)',
                    color: 'var(--os-accent)',
                  }}
                >
                  {t.status}
                </span>
              </button>
            ))}
          </div>
        </div>
      );
    }

    case 'denr-accounting-portal': {
      const modules = [
        { name: 'Disbursement Guides', count: '18 docs' },
        { name: 'Budget Allocation', count: '12 templates' },
        { name: 'Audit Checklists', count: '9 forms' },
      ];
      return (
        <div className="space-y-2">
          <span className="block text-xs font-bold">
            National Capital Accounting Knowledge Modules
          </span>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            {modules.map((m, idx) => (
              <button
                key={m.name}
                type="button"
                onClick={() => {
                  soundFx.play('click');
                  setSampleIdx(idx);
                }}
                className="cursor-pointer rounded-xl border p-2.5 text-left text-xs"
                style={{
                  backgroundColor: 'var(--os-surface-elevated)',
                  borderColor:
                    sampleIdx === idx ? 'var(--os-accent)' : 'var(--os-border)',
                }}
              >
                <p className="font-bold">{m.name}</p>
                <p
                  className="mt-1 text-[11px]"
                  style={{ color: 'var(--os-text-muted)' }}
                >
                  {m.count}
                </p>
              </button>
            ))}
          </div>
        </div>
      );
    }

    case 'pcss': {
      const slots = ['09:00 AM · Available', '10:30 AM · Booked', '02:00 PM · Available'];
      return (
        <div className="space-y-2">
          <span className="block text-xs font-bold">
            Consultation Slot Scheduler
          </span>
          <div className="flex flex-wrap gap-2">
            {slots.map((slot, i) => (
              <button
                key={slot}
                type="button"
                onClick={() => {
                  soundFx.play('pop');
                  setSampleIdx(i);
                }}
                className="cursor-pointer rounded-xl border px-3 py-1.5 text-xs font-semibold"
                style={{
                  backgroundColor:
                    sampleIdx === i
                      ? 'var(--os-accent)'
                      : 'var(--os-surface-elevated)',
                  borderColor: 'var(--os-border)',
                  color:
                    sampleIdx === i
                      ? 'var(--os-accent-contrast)'
                      : 'var(--os-text)',
                }}
              >
                {slot}
              </button>
            ))}
          </div>
        </div>
      );
    }

    case 'pickrev': {
      const reviews = [
        {
          text: '"Super fast shipping and sturdy packaging! Worth every peso."',
          sentiment: 'Positive (96%)',
          emotion: 'Joy / Satisfaction',
        },
        {
          text: '"Item arrived late and the box was slightly dented."',
          sentiment: 'Negative (88%)',
          emotion: 'Frustration',
        },
      ];
      const active = reviews[sampleIdx % reviews.length];
      return (
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold">
              PickRev Sentiment &amp; Emotion Classifier
            </span>
            <button
              type="button"
              onClick={() => {
                soundFx.play('pop');
                setSampleIdx((i) => (i + 1) % reviews.length);
              }}
              className="cursor-pointer rounded-lg border px-2 py-0.5 text-[11px] font-semibold"
              style={{
                backgroundColor: 'var(--os-surface-elevated)',
                borderColor: 'var(--os-border)',
              }}
            >
              Switch Review
            </button>
          </div>
          <div
            className="rounded-xl border p-3 text-xs"
            style={{
              backgroundColor: 'var(--os-surface-elevated)',
              borderColor: 'var(--os-border)',
            }}
          >
            <p className="italic">{active.text}</p>
            <div className="mt-2 flex flex-wrap gap-2">
              <span
                className="rounded-full px-2.5 py-0.5 text-[11px] font-bold"
                style={{
                  backgroundColor: 'var(--os-accent)',
                  color: 'var(--os-accent-contrast)',
                }}
              >
                {active.sentiment}
              </span>
              <span
                className="rounded-full border px-2.5 py-0.5 text-[11px] font-semibold"
                style={{ borderColor: 'var(--os-border)' }}
              >
                Emotion: {active.emotion}
              </span>
            </div>
          </div>
        </div>
      );
    }

    case 'click-me': {
      const keys = ['Ctrl + S', 'Left Click', 'Alt + Tab'];
      return (
        <div className="space-y-2">
          <span className="block text-xs font-bold">
            Live Input Overlay HUD Simulation
          </span>
          <div className="flex flex-wrap items-center gap-2">
            {keys.map((k, i) => (
              <button
                key={k}
                type="button"
                onClick={() => {
                  soundFx.play('click');
                  setSampleIdx(i);
                }}
                className="cursor-pointer rounded-xl border px-3 py-1.5 font-mono text-xs font-bold shadow-sm"
                style={{
                  backgroundColor:
                    sampleIdx === i
                      ? 'var(--os-accent)'
                      : 'var(--os-surface-elevated)',
                  borderColor: 'var(--os-border-strong)',
                  color:
                    sampleIdx === i
                      ? 'var(--os-accent-contrast)'
                      : 'var(--os-text)',
                }}
              >
                {k}
              </button>
            ))}
          </div>
        </div>
      );
    }

    default: {
      const parts = [
        { layer: 'UI View', desc: 'Buttons, lists & cards users tap' },
        { layer: 'App Logic', desc: 'State handlers & screen navigation' },
        { layer: 'Storage', desc: 'Local preferences & API requests' },
      ];
      return (
        <div className="space-y-2">
          <span className="block text-xs font-bold">
            Smartphone App Anatomy Explorer
          </span>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            {parts.map((part, idx) => (
              <button
                key={part.layer}
                type="button"
                onClick={() => {
                  soundFx.play('pop');
                  setSampleIdx(idx);
                }}
                className="cursor-pointer rounded-xl border p-2.5 text-left text-xs"
                style={{
                  backgroundColor: 'var(--os-surface-elevated)',
                  borderColor:
                    sampleIdx === idx ? 'var(--os-accent)' : 'var(--os-border)',
                }}
              >
                <p className="font-bold">{part.layer}</p>
                <p
                  className="mt-1 text-[11px]"
                  style={{ color: 'var(--os-text-muted)' }}
                >
                  {part.desc}
                </p>
              </button>
            ))}
          </div>
        </div>
      );
    }
  }
};

export const ProjectsWindow: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [previewProject, setPreviewProject] = useState<ProjectItem | null>(
    null,
  );

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.categories.includes(activeCategory));

  useEffect(() => {
    if (!previewProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        soundFx.play('windowClose');
        setPreviewProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [previewProject]);

  return (
    <div className="space-y-4">
      {/* Filter Pills */}
      <div
        role="tablist"
        aria-label="Filter projects by technology"
        className="flex flex-wrap items-center gap-2"
      >
        {PROJECT_CATEGORIES.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => {
                soundFx.play('click');
                setActiveCategory(category);
              }}
              className="cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-bold transition-transform active:scale-95"
              style={{
                backgroundColor: isActive
                  ? 'var(--os-accent)'
                  : 'var(--os-surface-elevated)',
                borderColor: isActive ? 'var(--os-accent)' : 'var(--os-border)',
                color: isActive
                  ? 'var(--os-accent-contrast)'
                  : 'var(--os-text)',
              }}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Project Cards Grid */}
      <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
        {filteredProjects.map((project) => (
          <motion.article
            key={project.id}
            layout
            whileHover={{ y: -2 }}
            className="flex flex-col justify-between rounded-2xl border p-4"
            style={{
              backgroundColor: 'var(--os-surface-elevated)',
              borderColor: 'var(--os-border)',
            }}
          >
            <div className="space-y-2.5">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className="inline-block h-2.5 w-2.5 shrink-0 rounded-full"
                      style={{ backgroundColor: project.accentColor }}
                    />
                    <h3
                      className="text-sm font-bold leading-snug sm:text-base"
                      style={{ color: 'var(--os-text)' }}
                    >
                      {project.title}
                    </h3>
                  </div>
                  {(project.subtitle || project.tagline) && (
                    <p
                      className="mt-1 text-xs font-medium italic"
                      style={{ color: 'var(--os-text-muted)' }}
                    >
                      {project.tagline ?? project.subtitle}
                    </p>
                  )}
                </div>
              </div>

              <p
                className="text-xs leading-relaxed sm:text-sm"
                style={{ color: 'var(--os-text)' }}
              >
                {project.description}
              </p>

              {/* Architecture snippet */}
              <div
                className="rounded-xl border px-3 py-2 text-xs"
                style={{
                  backgroundColor: 'var(--os-surface-subtle)',
                  borderColor: 'var(--os-border)',
                  color: 'var(--os-text-muted)',
                }}
              >
                <span
                  className="font-bold"
                  style={{ color: 'var(--os-text)' }}
                >
                  Architecture:{' '}
                </span>
                {project.architectureHighlights}
              </div>

              {/* Tech tags */}
              <div className="flex flex-wrap gap-1.5">
                {project.techStack.map((tech) => (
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
            </div>

            {/* Action row */}
            <div className="mt-4 flex flex-wrap items-center gap-2 pt-2">
              <button
                type="button"
                onClick={() => {
                  soundFx.play('windowOpen');
                  setPreviewProject(project);
                }}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition-transform active:scale-95"
                style={{
                  backgroundColor: 'var(--os-accent)',
                  color: 'var(--os-accent-contrast)',
                }}
              >
                <Eye className="h-3.5 w-3.5" />
                <span>Interactive Preview</span>
              </button>

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => soundFx.play('click')}
                  className="inline-flex items-center gap-1 rounded-xl border px-3 py-1.5 text-xs font-semibold"
                  style={{
                    backgroundColor: 'var(--os-surface-subtle)',
                    borderColor: 'var(--os-border)',
                    color: 'var(--os-text)',
                  }}
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>Live</span>
                </a>
              )}

              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => soundFx.play('click')}
                  className="inline-flex items-center gap-1 rounded-xl border px-3 py-1.5 text-xs font-semibold"
                  style={{
                    backgroundColor: 'var(--os-surface-subtle)',
                    borderColor: 'var(--os-border)',
                    color: 'var(--os-text)',
                  }}
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>Repo</span>
                </a>
              )}

              {project.docsUrl && (
                <a
                  href={project.docsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => soundFx.play('click')}
                  className="inline-flex items-center gap-1 rounded-xl border px-3 py-1.5 text-xs font-semibold"
                  style={{
                    backgroundColor: 'var(--os-surface-subtle)',
                    borderColor: 'var(--os-border)',
                    color: 'var(--os-text)',
                  }}
                >
                  <FileText className="h-3.5 w-3.5" />
                  <span>Docs / Files</span>
                </a>
              )}
            </div>
          </motion.article>
        ))}
      </div>

      {/* Interactive Preview Modal */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {previewProject && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => {
                  soundFx.play('windowClose');
                  setPreviewProject(null);
                }}
                className="fixed inset-0 z-[100] flex items-center justify-center bg-black/55 p-3 backdrop-blur-sm sm:p-6"
              >
                <motion.div
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="project-preview-title"
                  initial={{ scale: 0.94, opacity: 0, y: 12 }}
                  animate={{ scale: 1, opacity: 1, y: 0 }}
                  exit={{ scale: 0.94, opacity: 0, y: 12 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 26 }}
                  onClick={(e) => e.stopPropagation()}
                  className="flex max-h-[88vh] w-full max-w-xl flex-col overflow-hidden rounded-3xl border shadow-2xl"
                  style={{
                    backgroundColor: 'var(--os-surface)',
                    borderColor: 'var(--os-border-strong)',
                    color: 'var(--os-text)',
                  }}
                >
                  {/* Modal Header */}
                  <div
                    className="flex items-center justify-between gap-3 border-b px-5 py-3.5"
                    style={{
                      backgroundColor: 'var(--os-surface-subtle)',
                      borderColor: 'var(--os-border)',
                    }}
                  >
                    <div className="flex min-w-0 items-center gap-2">
                      <Sparkles
                        className="h-4 w-4 shrink-0"
                        style={{ color: 'var(--os-accent)' }}
                      />
                      <h3
                        id="project-preview-title"
                        className="truncate text-sm font-bold sm:text-base"
                      >
                        {previewProject.title}
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        soundFx.play('windowClose');
                        setPreviewProject(null);
                      }}
                      aria-label="Close project preview"
                      className="cursor-pointer rounded-xl border p-1.5 transition-colors"
                      style={{
                        backgroundColor: 'var(--os-surface-elevated)',
                        borderColor: 'var(--os-border)',
                        color: 'var(--os-text)',
                      }}
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Modal Body */}
                  <div className="cozy-scroll space-y-4 overflow-y-auto p-5">
                    {previewProject.tagline && (
                      <p
                        className="text-sm font-medium italic"
                        style={{ color: 'var(--os-text-muted)' }}
                      >
                        &ldquo;{previewProject.tagline}&rdquo;
                      </p>
                    )}

                    {/* Simulated Live UI Preview */}
                    <div
                      className="rounded-2xl border p-4"
                      style={{
                        backgroundColor: 'var(--os-surface-subtle)',
                        borderColor: 'var(--os-border-strong)',
                      }}
                    >
                      <div className="mb-2.5 flex items-center gap-1.5 text-[11px] font-bold tracking-wide uppercase"
                        style={{ color: 'var(--os-text-muted)' }}
                      >
                        <Code2 className="h-3.5 w-3.5" />
                        <span>Interactive UI Preview (not real info)</span>
                      </div>
                      <SimulatedProjectPreview project={previewProject} />
                    </div>

                    {/* Architecture Breakdown */}
                    <div
                      className="rounded-2xl border p-4"
                      style={{
                        backgroundColor: 'var(--os-surface-elevated)',
                        borderColor: 'var(--os-border)',
                      }}
                    >
                      <div className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase"
                        style={{ color: 'var(--os-text-muted)' }}
                      >
                        <Layers className="h-3.5 w-3.5" />
                        <span>Architecture Highlights</span>
                      </div>
                      <p className="text-sm leading-relaxed">
                        {previewProject.architectureHighlights}
                      </p>
                    </div>

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-1.5">
                      {previewProject.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border px-2.5 py-1 text-xs font-semibold"
                          style={{
                            backgroundColor: 'var(--os-surface-elevated)',
                            borderColor: 'var(--os-border)',
                          }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* External Action Links */}
                    {(previewProject.liveUrl ||
                      previewProject.repoUrl ||
                      previewProject.docsUrl) && (
                      <div className="flex flex-wrap gap-2.5 pt-1">
                        {previewProject.liveUrl && (
                          <a
                            href={previewProject.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => soundFx.play('click')}
                            className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold"
                            style={{
                              backgroundColor: 'var(--os-accent)',
                              color: 'var(--os-accent-contrast)',
                            }}
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                            <span>Open Live Site</span>
                          </a>
                        )}
                        {previewProject.repoUrl && (
                          <a
                            href={previewProject.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => soundFx.play('click')}
                            className="inline-flex items-center gap-1.5 rounded-xl border px-4 py-2 text-xs font-bold"
                            style={{
                              backgroundColor: 'var(--os-surface-elevated)',
                              borderColor: 'var(--os-border)',
                            }}
                          >
                            <Github className="h-3.5 w-3.5" />
                            <span>View GitHub Repo</span>
                          </a>
                        )}
                        {previewProject.docsUrl && (
                          <a
                            href={previewProject.docsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => soundFx.play('click')}
                            className="inline-flex items-center gap-1.5 rounded-xl border px-4 py-2 text-xs font-bold"
                            style={{
                              backgroundColor: 'var(--os-surface-elevated)',
                              borderColor: 'var(--os-border)',
                            }}
                          >
                            <FileText className="h-3.5 w-3.5" />
                            <span>Open Docs / Drive</span>
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </div>
  );
};
