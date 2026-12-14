import { useLanguage } from "../../../context/LanguageContext";

function Info() {

const { t } = useLanguage();


  return (
    <>
     <div>{t("soon")}</div>
    </>
  )
}

export default Info
