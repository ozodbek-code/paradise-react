import React from "react";
import { Container } from "@mui/material";
import { DELIVERY_COST, FREE_DELIVERY_FROM } from "../../../lib/data/shop";

export default function Advertisement() {
  return (
    <div className="ads-frame">
      <Container className="ads-container">
        <div className="ads-text">
          <h2>Free delivery from ${FREE_DELIVERY_FROM}</h2>
          <p>Smaller orders are delivered for ${DELIVERY_COST}.</p>
        </div>
        <img src="/img/delivery.svg" alt="A wrapped bouquet" />
      </Container>
    </div>
  );
}
