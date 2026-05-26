import React, { useState } from "react";
import { useTranslation } from "react-i18next";

const Nav: React.FC = () => {
  const { t, i18n } = useTranslation();
  const [menuOpen, setMenuOpen] = useState(false);
  const isEs = i18n.language === "es";

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <>
      <nav>
        <span className="nav-side nav-menu-btn" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? "✕" : t("nav.menu")}
        </span>
        <span className="nav-logo">[sic]</span>
        <span className="nav-side nav-lang" onClick={() => i18n.changeLanguage(isEs ? "en" : "es")}>
          {isEs ? "ES / EN" : "EN / ES"}
        </span>
      </nav>
      {menuOpen && (
        <div className="menu-overlay">
          <button className="menu-item" onClick={() => scrollTo("servicios")}>{t("nav.servicios")}</button>
          <button className="menu-item" onClick={() => scrollTo("como")}>{t("nav.como")}</button>
          <button className="menu-item" onClick={() => scrollTo("nosotros")}>{t("nav.nosotros")}</button>
          <button className="menu-item" onClick={() => scrollTo("contacto")}>{t("nav.contacto")}</button>
        </div>
      )}
    </>
  );
};

export default Nav;
