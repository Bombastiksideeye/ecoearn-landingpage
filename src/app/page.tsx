import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { HowItWorks } from "@/components/HowItWorks";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground antialiased overflow-x-hidden selection:bg-primary/20">
      <Navbar />
      <Hero />
      <Features />
      <HowItWorks />

      {/* Call to Action Section */}


      <Footer />
    </main>
  );
}
