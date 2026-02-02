'use client';

import { Rocket, Brain, Building2, Target, TrendingUp } from 'lucide-react';

const services = [
  {
    icon: <Rocket className="w-6 h-6" />,
    number: '01',
    title: 'High-Velocity MVPs for Founders',
    description:
      'I take founders from "Idea" to "Launch" in 14–21 days. Using tRPC, I eliminate the "guessing game" between the frontend and backend.',
    focus: 'Scalable architecture, secure auth, and high-performance UIs.',
    outcome: 'A functional product you can demo to investors or launch to customers immediately.',
  },
  {
    icon: <Brain className="w-6 h-6" />,
    number: '02',
    title: 'AI-Powered Automation & RAG',
    description:
      "I don't just 'add a chatbot.' I give your application a brain. I build RAG (Retrieval-Augmented Generation) systems that allow your tools to 'read' your company's PDFs and docs to provide instant, intelligent answers.",
    outcome: 'Turning static data into an interactive knowledge base that saves your team hours of searching.',
  },
  {
    icon: <Building2 className="w-6 h-6" />,
    number: '03',
    title: 'Enterprise-Grade Internal Tools',
    description:
      "Drawing from my previous experience, I build the 'engine room' of your business. I create tools for people who use them 8 hours a day—meaning they are fast, secure, and reliable.",
    focus: 'Inventory management, custom dashboards, and automated reporting that replaces manual work.',
  },
];

export const Services = () => {
  return (
    <section id="services" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="mb-12">
        <p className="text-sm font-medium text-accent uppercase tracking-wider mb-3">What I Build</p>
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-foreground mb-4">
          What I Build (And How I Solve Your Problems)
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-8">
        {services.map((service, idx) => (
          <div
            key={idx}
            className="group relative rounded-2xl border border-white/10 bg-muted/30 p-8 md:p-10 transition-all duration-300 hover:border-accent/70 hover:bg-muted/50"
          >
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
              {/* Number & Icon */}
              <div className="md:col-span-2 flex items-start gap-4">
                <span className="text-4xl font-bold text-accent/30">{service.number}</span>
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent md:mt-0">
                  {service.icon}
                </div>
              </div>

              {/* Content */}
              <div className="md:col-span-10 space-y-4">
                <h3 className="text-2xl font-bold text-foreground">
                  {service.title}
                </h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
                
                {service.focus && (
                  <div className="flex items-start gap-3">
                    <Target className="h-5 w-5 text-accent mt-0.5 shrink-0" />
                    <p className="text-muted-foreground">
                      <span className="font-medium text-foreground">Focus:</span> {service.focus}
                    </p>
                  </div>
                )}
                
                {service.outcome && (
                  <div className="flex items-start gap-3">
                    <TrendingUp className="h-5 w-5 text-emerald-500 mt-0.5 shrink-0" />
                    <p className="text-muted-foreground">
                      <span className="font-medium text-foreground">Outcome:</span> {service.outcome}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
