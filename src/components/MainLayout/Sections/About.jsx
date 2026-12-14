import { useLanguage } from "../../../context/LanguageContext";

function About() {

const { t } = useLanguage();


  return (
    <>
     <div>{t("soon")}</div>
    </>
  )
}

export default About
