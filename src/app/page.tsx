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
      <section className="py-24 bg-primary relative overflow-hidden" id="download">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Ready to make a difference?</h2>
          <p className="text-green-100 text-lg md:text-xl max-w-2xl mx-auto mb-10">
            Download EcoEarn today and start turning your waste into valuable rewards.
          </p>
          <button
            onClick={() => window.open('https://github.com/Bombastiksideeye/ecoearn/releases/latest/download/app-release.apk', '_blank')}
            className="bg-white text-primary font-bold text-lg px-8 py-4 rounded-full shadow-lg hover:shadow-xl hover:bg-gray-50 transition-all transform hover:-translate-y-1"
          >
            Download Now for Android
          </button>
        </div>
      </section>

      <Footer />
    </main>
  );
}
