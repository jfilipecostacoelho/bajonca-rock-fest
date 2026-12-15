
import "./About.css";
import { useLanguage } from "../../../context/LanguageContext";

function About() {
  const { t } = useLanguage();

  return (
    <section className="about-section">

      <div className="about-header">
        <h1>{t("about-title")}</h1>
        <div className="about-line"></div>
      </div>

      <div className="about-content">
        <p>{t("about-intro")}</p>
      </div>

      <div className="about-invitation">
        <h2>{t("about-join-title")}</h2>
        <p>{t("about-join-text")}</p>
      </div>

      <div className="about-contacts">
        <h2>{t("about-contacts-title")}</h2>

        <div className="about-contact-card">
          <span className="contact-label">
            {t("institutional-email")}
          </span>
          <a href="mailto:bajonca.acr@gmail.com">
            bajonca.acr@gmail.com
          </a>
        </div>

        <div className="about-contact-card">
          <span className="contact-label">
            {t("booking-email")}
          </span>
          <a href="mailto:bajonca.booking@gmail.com">
            bajonca.booking@gmail.com
          </a>
        </div>
      </div>

    </section>
  );
}

export default About;
