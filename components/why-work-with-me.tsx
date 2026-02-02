'use client';

import { Zap, Shield, MessageSquare } from 'lucide-react';

const reasons = [
  {
    icon: <Zap className="w-6 h-6" />,
    title: 'Speed without Sacrifice',
    description:
      'The T3 stack allows me to ship production code 2x faster than traditional setups.',
  },
  {
    icon: <Shield className="w-6 h-6" />,
    title: 'Banking-Level Discipline',
    description:
      'I prioritize security and data integrity in every line of code.',
  },
  {
    icon: <MessageSquare className="w-6 h-6" />,
    title: 'Proactive Communication',
    description:
      'Daily updates, clear technical roadmaps, and a "no surprises" approach.',
  },
];

export const WhyWorkWithMe = () => {
  return (
    <section id="why-me" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="mb-12 text-center">
        <p className="text-sm font-medium text-accent uppercase tracking-wider mb-3">The Difference</p>
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-foreground">
          Why Work With Me?
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {reasons.map((reason, idx) => (
          <div
            key={idx}
            className="group relative flex flex-col rounded-2xl border border-white/10 bg-muted/30 p-8 transition-all duration-300 hover:-translate-y-1 hover:border-accent/70 hover:bg-muted/50 text-center"
          >
            <div className="mx-auto mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/10 text-accent group-hover:scale-110 transition-transform">
              {reason.icon}
            </div>
            <h3 className="mb-3 text-xl font-bold text-foreground">
              {reason.title}
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              {reason.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};
