import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Cloud, Cpu, Database, Layout, Server } from 'lucide-react';
import { TECH_STACK_GROUPS } from '../../data/portfolioData';
import { soundFx } from '../../utils/soundFx';

const CATEGORY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  backend: Server,
  frontend: Layout,
  'cloud-ai': Cloud,
  'db-platforms': Database,
};

export const TechStackWindow: React.FC = () => {
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);

  return (
    <div className="space-y-4">
      <div
        className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border px-4 py-3"
        style={{
          backgroundColor: 'var(--os-surface-subtle)',
          borderColor: 'var(--os-border)',
        }}
      >
        <div className="flex items-center gap-2">
          <Cpu className="h-4 w-4" style={{ color: 'var(--os-accent)' }} />
          <p className="text-xs font-medium sm:text-sm" style={{ color: 'var(--os-text)' }}>
            {selectedSkill
              ? `Highlighted skill: ${selectedSkill}`
              : 'Tap or hover any skill tile to inspect JM’s production toolkit.'}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {TECH_STACK_GROUPS.map((group) => {
          const Icon = CATEGORY_ICONS[group.id] ?? Cpu;
          return (
            <section
              key={group.id}
              className="rounded-2xl border p-4"
              style={{
                backgroundColor: 'var(--os-surface-elevated)',
                borderColor: 'var(--os-border)',
              }}
            >
              <div className="mb-3 flex items-start gap-2.5">
                <div
                  className="rounded-xl border p-2"
                  style={{
                    backgroundColor: 'var(--os-surface-subtle)',
                    borderColor: 'var(--os-border)',
                    color: 'var(--os-accent)',
                  }}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <h3
                    className="text-sm font-bold"
                    style={{ color: 'var(--os-text)' }}
                  >
                    {group.category}
                  </h3>
                  <p
                    className="text-xs"
                    style={{ color: 'var(--os-text-muted)' }}
                  >
                    {group.description}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => {
                  const isSelected = selectedSkill === skill;
                  return (
                    <motion.button
                      key={skill}
                      type="button"
                      whileHover={{ y: -2, scale: 1.02 }}
                      whileTap={{ scale: 0.96 }}
                      onClick={() => {
                        soundFx.play('pop');
                        setSelectedSkill((prev) => (prev === skill ? null : skill));
                      }}
                      className="cursor-pointer rounded-xl border px-3 py-1.5 text-left text-xs font-semibold transition-colors"
                      style={{
                        backgroundColor: isSelected
                          ? 'var(--os-accent)'
                          : 'var(--os-surface-subtle)',
                        borderColor: isSelected
                          ? 'var(--os-accent)'
                          : 'var(--os-border)',
                        color: isSelected
                          ? 'var(--os-accent-contrast)'
                          : 'var(--os-text)',
                      }}
                    >
                      {skill}
                    </motion.button>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};
