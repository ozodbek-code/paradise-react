import React from "react";
import { Box, Container, Stack } from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility";
import { createSelector } from "@reduxjs/toolkit";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { retrieveNewProducts } from "./selector";
import { serverApi } from "../../../lib/config";
import { getProductSize } from "../../../lib/product";
import { Product } from "../../../lib/types/product";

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
              <Box className="no-data">{t("home.newEmpty")}</Box>
            )}
          </Stack>
        </Stack>
      </Container>
    </div>
  );
}
