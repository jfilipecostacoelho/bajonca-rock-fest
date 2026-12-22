
import { useState } from "react";
import "./Lineup.css";
import { useLanguage } from "../../../context/LanguageContext";

function BandCard({ band }) {
  const [flipped, setFlipped] = useState(false);
  const { t } = useLanguage();

  const handleFlip = () => {
    setFlipped((current) => !current);
  };

  return (
    <article
      className={`band-card ${flipped ? "flipped" : ""}`}
      onClick={handleFlip}
      role="button"
      tabIndex={0}
      aria-label={`${band.name} - ${flipped ? t("band-to-front") : t("band-details")}`}
      aria-pressed={flipped}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleFlip();
        }
      }}
    >
      <div className="band-card-inner">

        {/* FRENTE */}
        <div className="band-card-front">
          <div className="band-photo">
            <img
              src={`/bands/${band.id}.jpg`}
              alt={band.name}
              loading="lazy"
              draggable="false"
            />
          </div>

          <div className="band-front-info">
            <h2>{band.name}</h2>

            <span className="band-origin">
              {band.origin}
            </span>

            <span className="band-genre">
              {band.genre}
            </span>

            <span className="band-flip-hint">
              + {t("more-details")}
            </span>
          </div>
        </div>

        {/* VERSO */}
        <div className="band-card-back">
          <h2>{band.name}</h2>

          <div
            className="band-video"
            onClick={(e) => e.stopPropagation()}
          >
            {band.youtube && (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${band.youtube}`}
                title={`${band.name} - YouTube`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                loading="lazy"
              />
            )}
          </div>

          <div className="band-bio">
            <p>{band.bio}</p>
          </div>

          <span className="band-flip-hint">
            ↶ {t("back")}
          </span>
        </div>

      </div>
    </article>
  );
}

function Lineup() {
  const { t } = useLanguage();
  const bands = t("bands-list");

  return (
    <section className="lineup-section">

      <div className="bands-grid">
        {bands.map((band) => (
          <BandCard key={band.id} band={band} />
        ))}
      </div>

    </section>
  );
}

export default Lineup;
