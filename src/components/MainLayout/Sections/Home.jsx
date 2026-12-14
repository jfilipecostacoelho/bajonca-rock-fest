import { useLanguage } from "../../../context/LanguageContext";
import "./Home.css";

function Home() {

const { t } = useLanguage();

  return (
    <>
     <div className="home-title">
        <span>{t("date")}</span>
        <span>{t("feature-1")}</span>
       <div className="home-title-sub" >
        <span>{t("local")}</span>
        <span>{t("local-2")}</span>
        </div>
        <span>{t("feature-2")}</span>
        <span>{t("feature-3")}</span>
       <div className="home-title-sub" >
        <span>{t("feature-4")}</span>
        </div>
        
    </div>
    </>
  )
}

export default Home
