import React from "react";
import { Box, Container, Stack } from "@mui/material";
import { createSelector } from "@reduxjs/toolkit";
import { useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import { retrievePopularProducts } from "./selector";
import { Product } from "../../../lib/types/product";
import ProductTile from "../../components/product/ProductTile";

/** REDUX SLICE & SELECTOR */
const popularProductsRetriever = createSelector(retrievePopularProducts, (popularProducts) => ({
  popularProducts,
}));

export default function PopularProducts() {
  const { t } = useTranslation();
  const { popularProducts } = useSelector(popularProductsRetriever);

  return (
    <div className="popular-products-frame">
      <Container>
        <Stack className="main">
          <Box className="category-title">{t("home.popularTitle")}</Box>

          <Stack className="cards-frame">
            {popularProducts.length !== 0 ? (
              popularProducts.map((product: Product) => (
                <ProductTile key={product._id} product={product} />
              ))
            ) : (
              <Box className="no-data">{t("home.popularEmpty")}</Box>
            )}
          </Stack>
        </Stack>
      </Container>
    </div>
  );
}
