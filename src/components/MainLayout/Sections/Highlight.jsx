import "./Highlight.css";
import { useLanguage } from "../../../context/LanguageContext";

function Highlight() {

  const { t } = useLanguage();

  return (
    <>
    <div className="highlight-container">
     <img className="highlight-image" src="/banner27.jpg" alt="Bajonca Rock Fest 27" />
     <div className="highlight-info">
        <div className="highlight-headliner">{t("headliner")}</div>
        <div className="highlight-sub-headliner">
          <span>{t("subheadliner-1")}</span>
          <span className="dot">•</span>
          <span>{t("subheadliner-2")}</span>

        </div>
        <div className="highlight-bands-mid">
          <span>{t("band-1")}</span>
          <span className="dot">•</span>
          <span>{t("band-2")}</span>
          <span className="dot">•</span>
          <span>{t("band-3")}</span>
        </div>
        <div className="highlight-bands-mid">
          <span>{t("band-4")}</span>
          <span className="dot">•</span>
          <span>{t("band-5")}</span>
          <span className="dot">•</span>
          <span>{t("band-6")}</span>
        </div>
        <div className="highlight-bands-bottom">
          <span>{t("band-7")}</span>
          <span className="dot">•</span>
          <span>{t("band-8")}</span>
          <span className="dot">•</span>
          <span>{t("band-9")}</span>
          <span className="dot">•</span>
          <span>{t("band-10")}</span>
        </div>
     </div>
    </div>
    </>
  )
}

export default Highlight
