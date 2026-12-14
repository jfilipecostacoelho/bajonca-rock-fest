import { useLanguage } from "../../../context/LanguageContext";

function Lineup() {

const { t } = useLanguage();


  return (
    <>
     <div>{t("soon")}</div>
    </>
  )
}

export default Lineup
