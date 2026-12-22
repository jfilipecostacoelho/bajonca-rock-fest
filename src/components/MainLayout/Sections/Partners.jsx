
import "./Partners.css";

import { useLanguage } from "../../../context/LanguageContext";

const partnerLogos = [
  "/partners/parceiro1.png",
  "/partners/parceiro2.png",
  "/partners/parceiro3.png",
  "/partners/parceiro4.png",
  "/partners/parceiro5.png",
  "/partners/parceiro6.png"
];

function Partners() {
  const { t } = useLanguage();
  const partners = t("partners-list");


  return (
  <section className="partners-section">
    <p className="partners-intro">
          {t("partners-intro")}
        </p>

        <div className="partners-grid">
          {partners.map((partner, index) => (
            <article className="partner-card" key={index}>
              <div className="partner-logo">
                <img
                  src={partnerLogos[index]}
                  alt={partner.name}
                />
              </div>

              <h2>{partner.name}</h2>

              {partner.link && (
                <a
                  className="partner-link"
                  href={partner.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {partner.link} ↗
                </a>
              )}

              <span className="partner-type">
                {partner.type}
              </span>

              
            </article>
          ))}
        </div>
      </section>
  );
}

export default Partners;
