import React from "react";
import { Box, Container, Stack } from "@mui/material";
import { createSelector } from "@reduxjs/toolkit";
import { useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import { retrieveNewProducts } from "./selector";
import { Product } from "../../../lib/types/product";
import ProductTile from "../../components/product/ProductTile";

/** REDUX SLICE & SELECTOR */
const newProductsRetriever = createSelector(retrieveNewProducts, (newProducts) => ({
  newProducts,
}));

export default function NewProducts() {
  const { t } = useTranslation();
  const { newProducts } = useSelector(newProductsRetriever);

  return (
    <div className="new-products-frame">
      <Container>
        <Stack className="main">
          <Box className="category-title">{t("home.newTitle")}</Box>

          <Stack className="cards-frame">
            {newProducts.length !== 0 ? (
              newProducts.map((product: Product) => (
                <ProductTile key={product._id} product={product} />
              ))
            ) : (
              <Box className="no-data">{t("home.newEmpty")}</Box>
            )}
          </Stack>
        </Stack>
      </Container>
    </div>
  );
}
