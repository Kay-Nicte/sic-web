import React from "react";
import { useTranslation } from "react-i18next";

const Contacto: React.FC = () => {
  const { t } = useTranslation();

  return (
    <section className="contacto" id="contacto">
      <p className="section-label">{t("contacto.label")}</p>
      <h2 className="contacto-h2">{t("contacto.h2")}</h2>
      <p className="contacto-desc">{t("contacto.desc")}</p>
      <a className="cta" href={`mailto:${t("contacto.email")}`}>
        <span className="cta-text">{t("contacto.cta")}</span>
        <div className="cta-line" />
      </a>
    </section>
  );
};

export default Contacto;
