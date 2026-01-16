'use client';
import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import NavBar from "@/components/navbar";
import { Projects } from "@/components/projects";
import { HighlightGrid } from "@/components/stack-highlight";
import { Toaster } from "sonner";


export default function Home() {
  return (
     <div className="min-h-screen bg-background text-foreground font-sans selection:bg-accent selection:text-accent-foreground">
      <NavBar/>
      <main  >
      <Hero />
      <About/>
      <HighlightGrid/>
      <Projects/>
      <Contact/>
      </main>
      <Footer />
       <Toaster position="top-center" richColors />
    </div>
  );
}
