import "./MainLayout.css";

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

  return (
    <main className="main-layout">
      <section className="left-container">
        {sections[activeSection]}
      </section>

      <aside className="right-container">
        <Highlight />
      </aside>
    </main>
  );
}

export default MainLayout;
