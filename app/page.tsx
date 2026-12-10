import FloatingNav from "./components/FloatingNav";
import SmoothScroll from "./components/SmoothScroll";
import SketchDraw from "./components/SketchDraw";
import ScrollJourneyPath from "./components/ScrollJourneyPath";
import PortfolioHero from "./components/PortfolioHero";
import NotebookGSoC from "./components/NotebookGSoC";
import ProjectsScrapbook from "./components/ProjectsScrapbook";
import PinnedStackWall from "./components/PinnedStackWall";
import ContactBrief from "./components/ContactBrief";
import PortfolioFooter from "./components/PortfolioFooter";

export default function Page() {
  return (
    <main style={{ position: "relative", overflowX: "clip", background: "#ebe8dc" }}>
      <SmoothScroll />
      <SketchDraw />
      <ScrollJourneyPath />
      <FloatingNav />
      <PortfolioHero />
      <NotebookGSoC />
      <ProjectsScrapbook />
      <PinnedStackWall />
      <ContactBrief />
      <PortfolioFooter />
    </main>
  );
}
