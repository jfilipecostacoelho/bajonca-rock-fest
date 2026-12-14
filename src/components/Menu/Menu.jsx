
import  { useState } from "react";
import { useLanguage } from "../../context/LanguageContext";
import "./Menu.css";

const Menu = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="menu">

      {/* LOGO */}
      <div className="menu-logo">
        <a href="/" onClick={closeMenu}>
          <img src="/logo.png" alt="Bajonca Rock Fest" />
        </a>
      </div>

      {/* MENU DESKTOP */}
      <div className="menu-content">

        <nav className="menu-top">
            <a href="#home">{t("home")}</a>
            <span>·</span>
            <a href="#location">{t("location")}</a>
            <span>·</span>
            <a href="#partners">{t("partners")}</a>
            <span>·</span>
            <a href="#history">{t("history")}</a>
            <span>·</span>
            <a href="#about">{t("about")}</a>
        </nav>

        <nav className="menu-bottom">
          <div className="menu-submenu">
            <span className="menu-year">2027</span>
            <span className="menu-divider"></span>

            <div className="menu-bottom-links"> 
                <a href="#info">{t("info")}</a>
                <span className="menu-dot">·</span>
                <a href="#lineup">{t("lineup")}</a>
                <span className="menu-dot">·</span>
                <a href="#schedule">{t("schedule")}</a>
                <span className="menu-dot">·</span>
                <a href="#art-market">{t("artMarket")}</a>
                <span className="menu-dot">·</span>
                <a href="#stands">{t("stands")}</a>
            </div>
          </div>
        </nav>

      </div>

      {/* DESKTOP DIREITA */}
      <div className="menu-right">
        <div className="menu-languages">
            <button
                className={language === "pt" ? "selected" : ""}
                onClick={() => setLanguage("pt")}
            >
                🇵🇹 PT
            </button>
            <button
                className={language === "es" ? "selected" : ""}
                onClick={() => setLanguage("es")}
            >
                🇪🇸 ESP
            </button>
            <button
                className={language === "en" ? "selected" : ""}
                onClick={() => setLanguage("en")}
            >
                🇬🇧 ENG
            </button>
        </div>

        <a href="https://bajonca-acr.sumupstore.com/" className="menu-tickets" target="_blank" rel="noopener noreferrer">
         {t("store")}
        </a>
      </div>

      {/* MOBILE HEADER */}
      <div className="mobile-header">

        <a href="/" className="mobile-logo">
          <img src="/logo.png" alt="Bajonca Rock Fest" />
        </a>

        <button
          className={`burger ${menuOpen ? "active" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

      </div>

      {/* MOBILE MENU */}
      <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>

        <div className="mobile-menu-content">

          <nav className="mobile-nav">
  
            <div className="mobile-languages">
                <button onClick={() => {
                    setLanguage("pt");
                    closeMenu();
                }}>🇵🇹 PT</button>

                <button onClick={() => {
                    setLanguage("es");
                    closeMenu();
                }}>🇪🇸 ESP</button>

                <button onClick={() => {
                    setLanguage("en");
                    closeMenu();
                }}>🇬🇧 ENG</button>
            </div>

            <span className="mobile-year">2027</span>

           <a href="#info">{t("info")}</a>
            <span className="menu-dot">·</span>
            <a href="#lineup">{t("lineup")}</a>
            <span className="menu-dot">·</span>
            <a href="#schedule">{t("schedule")}</a>
            <span className="menu-dot">·</span>
            <a href="#art-market">{t("artMarket")}</a>
            <span className="menu-dot">·</span>
            <a href="#stands">{t("stands")}</a>

            <div className="mobile-nav-divider"></div>

            <a href="#home" onClick={closeMenu}>HOME</a>
            <a href="#location" onClick={closeMenu}>LOCATION</a>
            <a href="#partners" onClick={closeMenu}>PARTNERS</a>
            <a href="#history" onClick={closeMenu}>HISTORY</a>
            <a href="#about" onClick={closeMenu}>ABOUT</a>
             <a
              href="https://bajonca-acr.sumupstore.com/"
              className="mobile-store"
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
            >
              {t("store")}
            </a>

            
          </nav>

         

        </div>

      </div>

    </header>
  );
};

export default Menu;
