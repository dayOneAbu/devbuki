'use client';
import { ArrowRight } from 'lucide-react';
import { SplitText } from '@/components/ui/split-text';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import Link from 'next/link';

export const Hero = () => {
  return (
    <section id="about" className="pt-32 pb-16 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col gap-12">
        {/* Top Section */}
        <div className="flex flex-col gap-6">
          {/* Upwork-style headline */}
          <div className="flex flex-wrap items-center gap-3 text-sm md:text-base text-muted-foreground">
            <span className="px-3 py-1 rounded-full bg-accent/10 text-accent font-medium">Next.js & tRPC Specialist</span>
            <span className="hidden md:inline">•</span>
            <span>Production-Ready MVPs</span>
            <span className="hidden md:inline">•</span>
            <span>AI & Internal Tools</span>
            <span className="hidden md:inline">•</span>
            <span className="font-semibold text-foreground">$20/hr</span>
          </div>

          <div className="flex justify-between items-start flex-wrap gap-4">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-foreground max-w-3xl">
              <SplitText delay={0.1}>I build the systems that help</SplitText>
              <br />
              <SplitText delay={0.2}>businesses outgrow their spreadsheets.</SplitText>
            </h1>
            
            <div className="flex flex-col gap-3 self-start mt-4 md:mt-0">
              <Link href="#contact">
                <Button className="rounded-full bg-white text-black hover:bg-white/90 px-6 py-3 font-semibold">
                  Get a Production-Ready MVP
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </Link>
              <Link href="#projects">
                <Button variant="outline" className="rounded-full px-6 py-3 font-semibold border-white/20 hover:bg-white/10">
                  View My Systems
                </Button>
              </Link>
            </div>
          </div>
          
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl font-light">
            If your team is struggling with manual work, slow internal tools, or a database that doesn&apos;t help you make decisions, I can help. By leveraging the <span className="text-foreground font-medium">T3 Stack (Next.js, tRPC, TypeScript, Prisma/Drizzle)</span>, I deliver full-stack applications with end-to-end type safety. This means fewer bugs, faster deployment, and a product that is ready for real-world use from day one.
          </p>
        </div>

      
        <div className="w-full aspect-video md:aspect-21/9 bg-muted/20 rounded-lg overflow-hidden relative group">
            
             <Image src={'/landscape-web.webp'} width={'1732'} height={'520'} alt="landscape computer buki" />
        </div>

       
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-lg md:text-xl font-light leading-relaxed text-muted-foreground">
          <p>
            Mission-driven Full Stack Developer with over 3 years of hands-on experience building scalable, production-ready web applications.<span className="underline decoration-accent underline-offset-4 text-foreground cursor-pointer"> Specializes in the TypeScript  (React, Next.js, Node.js) </span> with a strong emphasis on clean, maintainable, and well-tested code. Proven ability to deliver impactful internal systems at a major financial institution and high-quality freelance web solutions. 
          </p>
          <p>
           oI bring broad experience from low-level Bash scripts automating installations to integrating chatbot with contact center platform. also on the freelance side, I&apos;ve helped businesses build strong online presences, showcase their offerings, and attract more customers through clean, responsive websites.
          </p>
        </div>
      </div>
    </section>
  );
};
