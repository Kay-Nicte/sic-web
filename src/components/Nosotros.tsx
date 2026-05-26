import React from "react";
import { useTranslation } from "react-i18next";

const Nosotros: React.FC = () => {
  const { t } = useTranslation();

  return (
    <section className="nosotros" id="nosotros">
      <p className="section-label">{t("nosotros.label")}</p>
      <h2 className="nosotros-h2">{t("nosotros.h2")}</h2>
      <p className="nosotros-desc">{t("nosotros.desc")}</p>
    </section>
  );
};

export default Nosotros;
