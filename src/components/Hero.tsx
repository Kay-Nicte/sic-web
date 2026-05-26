import React from "react";
import { useTranslation } from "react-i18next";

interface Props {
  onPresupuesto: () => void;
}

const Hero: React.FC<Props> = ({ onPresupuesto }) => {
  const { t } = useTranslation();

  return (
    <section className="hero">
      <div className="hero-bg-char">§</div>
      <p className="hero-location fade-1">{t("hero.location")}</p>
      <h1 className="hero-h1 fade-2">{t("hero.h1")}</h1>
      <p className="hero-sub fade-3">{t("hero.sub")}</p>
      <div className="hero-rule fade-3" />
      <p className="hero-desc fade-3">{t("hero.desc")}</p>
      <div className="cta fade-4" onClick={onPresupuesto}>
        <span className="cta-text">{t("hero.cta")}</span>
        <div className="cta-line" />
      </div>
    </section>
  );
};

export default Hero;
