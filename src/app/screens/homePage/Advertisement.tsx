import React from "react";
import { Container } from "@mui/material";
import { useTranslation } from "react-i18next";
import { DELIVERY_COST, FREE_DELIVERY_FROM } from "../../../lib/data/shop";

export default function Advertisement() {
  const { t } = useTranslation();
  return (
    <div className="ads-frame">
      <Container className="ads-container">
        <div className="ads-text">
          <h2>{t("home.deliveryTitle", { amount: FREE_DELIVERY_FROM })}</h2>
          <p>{t("home.deliveryText", { amount: DELIVERY_COST })}</p>
        </div>
        <img src="/img/delivery.svg" alt={t("home.deliveryImageAlt")} />
      </Container>
    </div>
  );
}
