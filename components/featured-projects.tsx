'use client';

import { ArrowUpRight, AlertCircle, CheckCircle2, Code2 } from 'lucide-react';

const featuredProjects = [
  {
    title: 'IPAM System',
    challenge:
      'Managed complex network IPs for the Financial institution using manual methods, leading to data integrity issues and security vulnerabilities.',
    solution:
      'Built a custom management system that ensured data integrity and security, streamlining IP allocation and tracking across the entire banking infrastructure.',
    tech: ['Next.js', 'PostgreSQL', 'TypeScript'],
    link: '#',
  },
  {
    title: 'Contact Center Chatbot',
    challenge:
      'High volume of repetitive customer inquiries overwhelming support staff and creating long wait times for banking customers.',
    solution:
      'Integrated an AI-powered chatbot with the contact center platform to handle common queries, reducing response times by 60% and improving customer satisfaction.',
    tech: ['Node.js', 'AI/ML APIs', 'Integration'],
    link: '#',
  },
];

export const FeaturedProjects = () => {
  return (
    <section id="featured-projects" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="mb-12">
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-foreground">
          Featured Systems
        </h2>
        <p className="mt-3 text-muted-foreground text-base md:text-lg max-w-2xl">
          Enterprise-grade solutions built for real-world impact.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8">
        {featuredProjects.map((project, idx) => (
          <div
            key={idx}
            className="group relative rounded-2xl border border-white/10 bg-muted/30 p-8 md:p-10 transition-all duration-300 hover:border-accent/70 hover:bg-muted/50"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Left: Problem/Solution */}
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-foreground">
                  {project.title}
                </h3>

                <div className="space-y-4">
                  <div className="flex gap-4">
                    <div className="mt-1">
                      <AlertCircle className="h-5 w-5 text-amber-500" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">
                        The Challenge
                      </h4>
                      <p className="text-muted-foreground leading-relaxed">
                        {project.challenge}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="mt-1">
                      <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">
                        The Solution
                      </h4>
                      <p className="text-muted-foreground leading-relaxed">
                        {project.solution}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right: Tech Stack & CTA */}
              <div className="flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <Code2 className="h-5 w-5 text-accent" />
                    <h4 className="font-semibold text-foreground">The Tech</h4>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, techIdx) => (
                      <span
                        key={techIdx}
                        className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {project.link !== '#' && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-6 inline-flex items-center gap-2 text-accent hover:text-accent/80 font-medium transition-colors"
                  >
                    View Project
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
