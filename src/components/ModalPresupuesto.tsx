import React, { useState, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";

interface Props {
  onClose: () => void;
}

const ModalPresupuesto: React.FC<Props> = ({ onClose }) => {
  const { t } = useTranslation();
  const [enviado, setEnviado] = useState(false);
  const [servicio, setServicio] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const opciones = [
    { value: "estilo", label: t("presupuesto.servicio_estilo") },
    { value: "orto", label: t("presupuesto.servicio_orto") },
    { value: "integral", label: t("presupuesto.servicio_integral") },
  ];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setEnviado(true);
  };

  const servicioLabel = opciones.find(o => o.value === servicio)?.label;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>{t("presupuesto.cerrar")}</button>

        {enviado ? (
          <p className="modal-enviado">{t("presupuesto.enviado")}</p>
        ) : (
          <>
            <h2 className="modal-titulo">{t("presupuesto.titulo")}</h2>
            <form className="modal-form" onSubmit={handleSubmit}>
              <div className="modal-field">
                <label className="modal-label">{t("presupuesto.nombre")}</label>
                <input className="modal-input" type="text" required />
              </div>
              <div className="modal-field">
                <label className="modal-label">{t("presupuesto.email")}</label>
                <input className="modal-input" type="email" required />
              </div>
              <div className="modal-field" ref={dropdownRef}>
                <label className="modal-label">{t("presupuesto.servicio")}</label>
                <div className="modal-dropdown" onClick={() => setDropdownOpen(!dropdownOpen)}>
                  <span className={servicioLabel ? "modal-dropdown-value" : "modal-dropdown-placeholder"}>
                    {servicioLabel || t("presupuesto.servicio_placeholder")}
                  </span>
                  <span className="modal-dropdown-arrow">{dropdownOpen ? "↑" : "↓"}</span>
                  {dropdownOpen && (
                    <div className="modal-dropdown-list">
                      {opciones.map(o => (
                        <div
                          key={o.value}
                          className={`modal-dropdown-option ${servicio === o.value ? "modal-dropdown-option--active" : ""}`}
                          onClick={() => { setServicio(o.value); setDropdownOpen(false); }}
                        >
                          {o.label}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                <input type="hidden" value={servicio} required />
              </div>
              <div className="modal-field">
                <label className="modal-label">{t("presupuesto.texto")}</label>
                <textarea className="modal-input modal-textarea" placeholder={t("presupuesto.texto_placeholder")} rows={4} />
              </div>
              <button className="modal-submit" type="submit">
                <span className="cta-text">{t("presupuesto.enviar")}</span>
                <div className="cta-line" />
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default ModalPresupuesto;
