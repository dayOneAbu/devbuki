'use client';

import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export const ClosingCTA = () => {
  return (
    <section className="py-24 px-6 max-w-7xl mx-auto">
      <div className="relative rounded-3xl border border-white/10 bg-muted/30 p-12 md:p-16 text-center overflow-hidden">
        {/* Background gradient effect */}
        <div className="absolute inset-0 bg-linear-to-br from-accent/5 via-transparent to-accent/5 pointer-events-none" />
        
        <div className="relative z-10">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6 max-w-3xl mx-auto leading-tight">
            Tired of slow dev cycles and buggy prototypes?
          </h2>
          
          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
            Send me a message. I&apos;ll outline exactly how we can build your system and how quickly we can launch it.
          </p>

          <Link href="#contact">
            <Button className="rounded-full bg-white text-black hover:bg-white/90 px-8 py-6 text-lg font-semibold group">
              Book a Technical Roadmap Session
              <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};
