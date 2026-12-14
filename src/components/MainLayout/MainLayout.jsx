
import React, { useState } from "react";
import "./MainLayout.css";

// Componentes do lado esquerdo
import Info from "./Sections/Info";
import Lineup from "./Sections/Lineup";
import Schedule from "./Sections/Schedule";
import ArtMarket from "./Sections/ArtMarket";
import Highlight from "./Sections/Highlight";

function MainLayout() {
  const [activeSection, setActiveSection] = useState("info");

  const sections = {
    info: <Info />,
    lineup: <Lineup />,
    schedule: <Schedule />,
    "art-market": <ArtMarket />,
  };

  return (
    <main className="main-layout">

      {/* CONTAINER ESQUERDO - 60% */}
      <section className="left-container">
        {sections[activeSection]}
      </section>

      {/* CONTAINER DIREITO - 40% */}
      <aside className="right-container">
        <Highlight />
      </aside>

    </main>
  );
}

export default MainLayout;
