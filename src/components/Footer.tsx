import React from "react";
import { useTranslation } from "react-i18next";

const Footer: React.FC = () => {
  const { t } = useTranslation();

  return (
    <footer>
      <span className="footer-logo">[sic]</span>
      <div className="footer-bottom">
        <span className="footer-email">hola@sic-correccion.es</span>
        <span className="footer-links">{t("footer.links")}</span>
      </div>
    </footer>
  );
};

export default Footer;
