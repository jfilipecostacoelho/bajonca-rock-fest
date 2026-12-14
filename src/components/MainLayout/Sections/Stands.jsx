import { useLanguage } from "../../../context/LanguageContext";

function Stands() {

const { t } = useLanguage();


  return (
    <>
     <div>{t("soon")}</div>
    </>
  )
}

export default Stands
