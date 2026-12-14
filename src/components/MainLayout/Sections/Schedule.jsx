import { useLanguage } from "../../../context/LanguageContext";

function Schedule() {

const { t } = useLanguage();


  return (
    <>
     <div>{t("soon")}</div>
    </>
  )
}

export default Schedule
