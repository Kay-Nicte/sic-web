import React from "react";
import { useTranslation } from "react-i18next";

const Servicios: React.FC = () => {
  const { t } = useTranslation();
  const items = t("servicios.items", { returnObjects: true }) as { num: string; name: string; tags: string }[];

  return (
    <section className="servicios" id="servicios">
      <p className="section-label">{t("servicios.label")}</p>
      {items.map((s) => (
        <div className="servicio" key={s.num}>
          <div className="servicio-row">
            <span className="servicio-num">{s.num}</span>
            <span className="servicio-name">{s.name}</span>
            <span className="servicio-arrow">→</span>
          </div>
          <p className="servicio-tags">{s.tags}</p>
        </div>
      ))}
    </section>
  );
};

export default Servicios;
