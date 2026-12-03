import { useState } from "react";
import "@/styles/experience.css";
import SmoothScroll from "@/components/experience/SmoothScroll";
import Preloader from "@/components/experience/Preloader";
import Cursor from "@/components/experience/Cursor";
import Nav from "@/components/experience/Nav";
import Hero3D from "@/components/experience/Hero3D";
import Manifesto from "@/components/experience/Manifesto";
import VeloraCase from "@/components/experience/VeloraCase";
import ProjectsRail from "@/components/experience/ProjectsRail";
import ServicesList from "@/components/experience/ServicesList";
import Numbers from "@/components/experience/Numbers";
import FinalCTA from "@/components/experience/FinalCTA";
import SiteFooter from "@/components/experience/SiteFooter";
import { useReducedMotion } from "@/lib/scrollState";

const Index = () => {
  const [ready, setReady] = useState(false);
  const reduced = useReducedMotion();

  return (
    <div className="xp-root relative min-h-screen">
      <Preloader onDone={() => setReady(true)} />
      <SmoothScroll locked={!ready}>
        <Cursor />
        <Nav ready={ready} />
        <main>
          <Hero3D ready={ready} reduced={reduced} />
          <Manifesto reduced={reduced} />
          <VeloraCase reduced={reduced} />
          <ProjectsRail reduced={reduced} />
          <ServicesList reduced={reduced} />
          <Numbers reduced={reduced} />
          <FinalCTA reduced={reduced} />
        </main>
        <SiteFooter />
      </SmoothScroll>
    </div>
  );
};

export default Index;
