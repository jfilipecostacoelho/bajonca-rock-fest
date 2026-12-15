import "./MainLayout.css";
import { useEffect, useState } from "react";

// Componentes do lado esquerdo
import Home from "./Sections/Home";
import Location from "./Sections/Location";
import Partners from "./Sections/Partners";
import History from "./Sections/History";
import About from "./Sections/About";
import Info from "./Sections/Info";
import Lineup from "./Sections/Lineup";
import Schedule from "./Sections/Schedule";
import ArtMarket from "./Sections/ArtMarket";
import Stands from "./Sections/Stands";
import Highlight from "./Sections/Highlight";

function MainLayout({ activeSection }) {
    const sections = {
    home: <Home />,
    location: <Location />,
    partners: <Partners />,
    history: <History />,
    about: <About />,
    info: <Info />,
    lineup: <Lineup />,
    schedule: <Schedule />,
    "art-market": <ArtMarket />,
    stands: <Stands />
  };

const [visibleSection, setVisibleSection] = useState(activeSection);
const [animate, setAnimate] = useState(true);

useEffect(() => {
  setAnimate(false);

  const timeout = setTimeout(() => {
    setVisibleSection(activeSection);
    setAnimate(true);
  }, 150);

  return () => clearTimeout(timeout);
}, [activeSection]);

  return (
    <main className="main-layout">
      <section className={`left-container ${animate ? "section-enter" : "section-exit"}`}>
        {sections[activeSection]}
      </section>

      <aside className="right-container">
        <Highlight />
      </aside>
    </main>
  );
}

export default MainLayout;
