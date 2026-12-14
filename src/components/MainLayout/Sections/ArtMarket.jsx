import { useLanguage } from "../../../context/LanguageContext";

function ArtMarket() {

const { t } = useLanguage();


  return (
    <>
     <div>{t("soon")}</div>
    </>
  )
}

export default ArtMarket
