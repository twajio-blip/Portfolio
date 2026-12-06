import { Suspense } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Services from "@/components/Services";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import BinaryBackground from "@/components/BinaryBackground";
import LowerBackdrop from "@/components/LowerBackdrop";
import { defaultPortfolioData, getPortfolioData } from "@/lib/portfolio";

async function PortfolioContent() {
  const data = await getPortfolioData();

  return (
    <>
      <Hero profile={data.profile} />
      <About profile={data.profile} />

      <div className="relative overflow-x-clip">
        <LowerBackdrop />
        <Skills skills={data.skills} />
        <Experience experiences={data.experiences} />
        <Projects projects={data.projects} />
        <Services services={data.services} />
        <Contact profile={data.profile} />
      </div>
    </>
  );
}

function PortfolioFallback() {
  return (
    <>
      <Hero profile={defaultPortfolioData.profile} />
      <About profile={defaultPortfolioData.profile} />

      <div className="relative overflow-x-clip">
        <LowerBackdrop />
        <Skills skills={defaultPortfolioData.skills} />
        <Experience experiences={defaultPortfolioData.experiences} />
        <Projects projects={defaultPortfolioData.projects} />
        <Services services={defaultPortfolioData.services} />
        <Contact profile={defaultPortfolioData.profile} />
      </div>
    </>
  );
}

export default function Home() {
  return (
    <main className="relative overflow-hidden">
      <BinaryBackground />

      <div className="relative z-10">
        <Navbar />
        <Suspense fallback={<PortfolioFallback />}>
          <PortfolioContent />
        </Suspense>
        <Footer />
      </div>
    </main>
  );
}
