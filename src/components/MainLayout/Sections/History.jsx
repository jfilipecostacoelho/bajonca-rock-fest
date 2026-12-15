import "./History.css";
import { useLanguage } from "../../../context/LanguageContext";

const editions = [
  {
    year: "2026",
    date: "10 & 11/07/2026",
    bands: ["Wet Cactus (ESP)", "Undead (ESP)", "Foscor (ESP)", "Speedemon (PRT)", "Besta (PRT)", "Lóstregos (ESP)", "Cruzeiro (ESP)", "Murmur (ESP)", "Jarda (PRT)", "Rageful (PRT)", "El Saguaro (PRT)", "Danger Machine (PRT)", "Spiral Sputnik (PRT)"],
    poster: "cartaz2026.jpg",
  },
  {
    year: "2025",
    date: "11 & 12/07/2025",
    bands: ["Keres (ITA)", "Helevorn (ESP)", "All Against (PRT)", "Madmess (PRT)", "Wanderer (PRT)", "Nel Buio (ITA)", "Amaterazu (PRT)", "Tvmvlo (PRT)", "Santa Planta (ESP)", "Inverted Cross (ESP)", "Yaatana (PRT)", "Spin The Skull (PRT)", "Mau Jesus (PRT)"],
    poster: "cartaz2025.jpg",
  },
  {
    year: "2024",
    date: "31/08/2024",
    bands: ["The Temple (PRT)", "Infraktor (PRT)", "Perennial Isolation (ESP)", "Desert' Smoke (PRT)", "Vectis (PRT)", "Great Fool (PRT)", "Resurge (PRT)", "Ladon Heads (PRT)", "Sandmind (PRT)"],
    poster: "cartaz2024.jpg",
  },
  {
    year: "2023",
    date: "02/09/2023",
    bands: ["Revolution Within (PRT)", "Zurrapa (PRT)", "Godark (PRT)", "Warout (PRT)", "Raven Horse (PRT)", "Aoidos (PRT)", "Gizzah (PRT)", "Overhated (PRT)"],
    poster: "cartaz2023.jpg",
  },
];

function History() {
  const { t } = useLanguage();

  return (
    <section className="history-section">

      <div className="history-intro">
        <h1>{t("history-title")}</h1>
        <div>{t("history-intro")}</div>
      </div>

      <div className="history-editions">
        <h2>{t("past-editions")}</h2>

        <div className="editions-grid">
          {editions.map((edition) => (
            <article className="edition-card" key={edition.year}>

              <div className="edition-poster">
                <img
                  src={edition.poster}
                  alt={`Cartaz Bajonca Rock Fest ${edition.year}`}
                  loading="lazy"
                />
              </div>

              <div className="edition-info">
                <h3>{edition.year}</h3>

                <p className="edition-date">
                  {edition.date}
                </p>

                <h4>{t("bands")}</h4>

                <ul>
                  {edition.bands.map((band) => (
                    <li key={band}>{band}</li>
                  ))}
                </ul>
              </div>

            </article>
          ))}
        </div>
      </div>

    </section>
  );
}

export default History;