import React from "react";
import { Box, Container, Stack } from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility";
import { createSelector } from "@reduxjs/toolkit";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { retrievePopularProducts } from "./selector";
import { serverApi } from "../../../lib/config";
import { getProductSize } from "../../../lib/product";
import { Product } from "../../../lib/types/product";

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
                <Link
                  key={product._id}
                  to={`/products/${product._id}`}
                  className="card"
                >
                  <img
                    className="card-img"
                    src={`${serverApi}/${product.productImages[0]}`}
                    alt={product.productName}
                  />
                  <span className="product-title">{product.productName}</span>
                  <span className="product-size">{getProductSize(product)}</span>
                  <span className="price">${product.productPrice}</span>
                  <span className="views">
                    {product.productViews} <VisibilityIcon sx={{ fontSize: 18 }} />
                  </span>
                </Link>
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
