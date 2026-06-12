import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Journey } from "@/components/sections/journey";
import { Gallery } from "@/components/sections/gallery";
import { Curiosities } from "@/components/sections/curiosities";
import { Practices } from "@/components/sections/practices";
import { Quiz } from "@/components/sections/quiz";
import { VideoSection } from "@/components/sections/video";
import { ComicStrip } from "@/components/sections/comic";
import { Footer } from "@/components/sections/footer";

export default function Home() {
  return (
    <div className="w-full bg-background min-h-[100dvh] flex flex-col">
      <Navbar />
      <main className="flex-1 w-full">
        <Hero />
        <About />
        <Journey />
        <Gallery />
        <Curiosities />
        <Practices />
        <Quiz />
        <VideoSection />
        <ComicStrip />
      </main>
      <Footer />
    </div>
  );
}
