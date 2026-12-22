
import  { useState } from "react";
import { useLanguage } from "../../context/LanguageContext";
import "./Menu.css";

const Menu = ({ activeSection, onNavigate }) => {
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
            <a
              href="#home"
              className={activeSection === "home" ? "active" : ""}
              onClick={(e) => {
                e.preventDefault();
                onNavigate("home");
              }}
            >
              {t("home")}
            </a>
            <span>·</span>
            <a 
              href="#location" 
              className={activeSection === "location" ? "active" : ""}
               onClick={(e) => {
                e.preventDefault();
                onNavigate("location");
              }}
            >
              {t("location")}</a>
            <span>·</span>
            <a 
              href="#history" 
              className={activeSection === "history" ? "active" : ""}
              onClick={(e) => {
                e.preventDefault();
                onNavigate("history");
              }}
            >
              {t("history")}</a>
            <span>·</span>
            <a 
              href="#partners" 
              className={activeSection === "partners" ? "active" : ""}
              onClick={(e) => {
                e.preventDefault();
                onNavigate("partners");
              }}
            >
              {t("partners")}</a>
            <span>·</span>
            <a 
              href="#about" 
              className={activeSection === "about" ? "active" : ""}
              onClick={(e) => {
                e.preventDefault();
                onNavigate("about");
              }}
            >
          {t("about")}</a>
        </nav>

        <nav className="menu-bottom">
          <div className="menu-submenu">
            <span className="menu-year">2027</span>
            <span className="menu-divider"></span>

            <div className="menu-bottom-links">
                <a 
                  href="#info" 
                  className={activeSection === "info" ? "active" : ""}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("info");
                  }}
                >
                {t("info")}
                </a> 
                <span className="menu-dot">·</span>
                <a 
                  href="#lineup"
                  className={activeSection === "lineup" ? "active" : ""}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("lineup");
                  }}
                >
                  {t("lineup")}
                </a>
                <span className="menu-dot">·</span>
                <a 
                  href="#schedule"
                  className={activeSection === "schedule" ? "active" : ""}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("schedule");
                  }}
                >
                  {t("schedule")}
                </a>
                <span className="menu-dot">·</span>
                <a 
                  href="#art-market"
                  className={activeSection === "art-market" ? "active" : ""}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("art-market");
                  }}
                >
                  {t("artMarket")}
                </a>
                <span className="menu-dot">·</span>
                <a 
                  href="#stands"
                  className={activeSection === "stands" ? "active" : ""}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("stands");
                  }}
                >
                  {t("stands")}
                </a>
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

        <a href="https://bajonca-acr.sumupstore.com/" className="menu-tickets disabled" target="_blank" rel="noopener noreferrer">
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

           <a 
              href="#info" 
              className={activeSection === "info" ? "active" : ""}
              onClick={(e) => {
                e.preventDefault();
                onNavigate("info");
                closeMenu();
              }}
            >
              {t("info")}
            </a>
            <a href="#lineup" 
              className={activeSection === "lineup" ? "active" : ""}
              onClick={(e) => {
                e.preventDefault();
                onNavigate("lineup");
                closeMenu();
              }}
            >
              {t("lineup")}
            </a>
            <a href="#schedule" 
              className={activeSection === "schedule" ? "active" : ""}
              onClick={(e) => {
                e.preventDefault();
                onNavigate("schedule");
                closeMenu();
              }}
            >
              {t("schedule")}
            </a>
            <a href="#art-market" 
              className={activeSection === "art-market" ? "active" : ""}
              onClick={(e) => {
                e.preventDefault();
                onNavigate("art-market");
                closeMenu();
              }}
            >
              {t("artMarket")}
            </a>
            <a href="#stands" 
              className={activeSection === "stands" ? "active" : ""}
              onClick={(e) => {
                e.preventDefault();
                onNavigate("stands");
                closeMenu();
              }}
            >
              {t("stands")}
            </a>

            <div className="mobile-nav-divider"></div>
            <a href="#home"
              className={activeSection === "home" ? "active" : ""}
              onClick={(e) => {
                e.preventDefault();
                onNavigate("home");
                closeMenu();
              }}
            >
              {t("home")}
            </a>
            <a href="#location"
              className={activeSection === "location" ? "active" : ""}
              onClick={(e) => {
                e.preventDefault();
                onNavigate("location");
                closeMenu();
              }}
            >
              {t("location")}
            </a>
            <a href="#partners"
              className={activeSection === "partners" ? "active" : ""}
              onClick={(e) => {
                e.preventDefault();
                onNavigate("partners");
                closeMenu();
              }}
            >
              {t("partners")}
            </a>
            <a href="#history"
              className={activeSection === "history" ? "active" : ""}
              onClick={(e) => {
                e.preventDefault();
                onNavigate("history");
                closeMenu();
              }}
            >
              {t("history")}
            </a>
            <a href="#about"
              className={activeSection === "about" ? "active" : ""}
              onClick={(e) => {
                e.preventDefault();
                onNavigate("about");
                closeMenu();
              }}
            >
              {t("about")}
              </a>
             <a
              href="https://bajonca-acr.sumupstore.com/"
              className="mobile-store disabled"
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
