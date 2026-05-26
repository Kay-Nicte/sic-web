import React from "react";
import { useTranslation } from "react-i18next";

const Como: React.FC = () => {
  const { t } = useTranslation();
  const pasos = t("como.pasos", { returnObjects: true }) as { num: string; title: string; desc: string }[];

  return (
    <section className="como" id="como">
      <p className="section-label">{t("como.label")}</p>
      <h2 className="como-h2">{t("como.h2")}</h2>
      {pasos.map((p) => (
        <div className="paso" key={p.num}>
          <div className="paso-row">
            <span className="paso-num">{p.num}</span>
            <span className="paso-title">{p.title}</span>
          </div>
          <p className="paso-desc">{p.desc}</p>
        </div>
      ))}
    </section>
  );
};

export default Como;
