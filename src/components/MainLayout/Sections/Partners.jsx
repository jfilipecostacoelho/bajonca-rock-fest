import { useLanguage } from "../../../context/LanguageContext";

function Partners() {

const { t } = useLanguage();


  return (
    <>
     <div>{t("soon")}</div>
    </>
  )
}

export default Partners
