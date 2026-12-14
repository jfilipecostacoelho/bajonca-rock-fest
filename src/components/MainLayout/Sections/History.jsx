import { useLanguage } from "../../../context/LanguageContext";

function History() {

const { t } = useLanguage();


  return (
    <>
     <div>{t("soon")}</div>
    </>
  )
}

export default History
