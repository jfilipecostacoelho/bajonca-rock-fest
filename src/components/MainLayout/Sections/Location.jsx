import { useLanguage } from "../../../context/LanguageContext";

function Location() {

const { t } = useLanguage();


  return (
    <>
     <div>{t("soon")}</div>
    </>
  )
}

export default Location
