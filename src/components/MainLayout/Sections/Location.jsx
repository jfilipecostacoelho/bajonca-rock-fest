import { useLanguage } from "../../../context/LanguageContext";
import "./Location.css";

function Location() {

    const { language, setLanguage, t } = useLanguage();

    
  return (
    <section className="location-section">

      <div className="map-container">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d483.62749759224323!2d-8.200121058930074!3d40.75683701318415!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd2369337ccd57f9%3A0xa1500d391db815ba!2sBajonca%20Rock%20Fest!5e1!3m2!1spt-PT!2spt!4v1797327266938!5m2!1spt-PT!2spt"
          title="Localização do Bajonca Rock Fest"
          allowFullScreen
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>


<div className="how-to-get">
  <h2>{t("how-to-get")}</h2>
  <p className="how-to-get-intro">
    {t("how-to-get-intro")}
  </p>

  <div className="travel-grid">
    <article className="travel-card">
      <h3>{t("car")}</h3>
      <p>
        {t("car-info")}
      </p>
      <a
        href="https://www.google.com/maps/dir/?api=1&destination=40.75683701318415,-8.200121058930074"
        target="_blank"
        rel="noreferrer"
      >
        {t("directions")} ↗
      </a>
    </article>

    <article className="travel-card">
      <h3>{t("gps-coordinates")}</h3>
      <p>
        40.756837, -8.200121
      </p>
      <button
        onClick={() =>
          navigator.clipboard.writeText("40.756837, -8.200121")
        }
      >
        {t("copy-coordinates")}
      </button>
    </article>
  </div>
</div>

    </section>
  );
}

export default Location;