import React from "react";
import { useTranslation } from "react-i18next";

const Statement: React.FC = () => {
  const { t } = useTranslation();

  return (
    <div className="statement">
      <p className="statement-quote">{t("statement.quote")}</p>
      <p className="statement-attr">{t("statement.attr")}</p>
    </div>
  );
};

export default Statement;
