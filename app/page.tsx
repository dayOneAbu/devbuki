import { Footer } from "@/components/footer";
import NavBar from "@/components/navbar";
import Image from "next/image";

export default function Home() {
  return (
     <div className="min-h-screen bg-background text-foreground font-sans selection:bg-accent selection:text-accent-foreground">
      <NavBar/>
      <main  >
      
      </main>
      <Footer />
    </div>
  );
}
