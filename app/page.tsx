'use client';
import { About } from "@/components/about";
import { ClosingCTA } from "@/components/closing-cta";
import { Contact } from "@/components/contact";
import { FeaturedProjects } from "@/components/featured-projects";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import NavBar from "@/components/navbar";
import { Projects } from "@/components/projects";
import { Services } from "@/components/services";
import { HighlightGrid } from "@/components/stack-highlight";
import { WhyWorkWithMe } from "@/components/why-work-with-me";
import { Toaster } from "sonner";


export default function Home() {
  return (
     <div className="min-h-screen bg-background text-foreground font-sans selection:bg-accent selection:text-accent-foreground">
      <NavBar/>
      <main  >
      <Hero />
      <Services />
      <About/>
      <HighlightGrid/>
      <FeaturedProjects />
      <Projects/>
      <WhyWorkWithMe />
      <Contact/>
      <ClosingCTA />
      </main>
      <Footer />
       <Toaster position="top-center" richColors />
    </div>
  );
}
