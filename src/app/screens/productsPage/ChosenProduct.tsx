import React, { useEffect } from "react";
import { Container, Stack, Box, Button } from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, FreeMode, Thumbs } from "swiper/modules";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/free-mode";
import "swiper/css/thumbs";

import { useDispatch, useSelector } from "react-redux";
import { Dispatch } from "redux";
import { createSelector } from "@reduxjs/toolkit";
import { useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { setChosenProduct, setShop } from "./slice";
import { retrieveChosenProduct, retrieveShop } from "./selector";
import { Product } from "../../../lib/types/product";
import { Member } from "../../../lib/types/member";
import ProductService from "../../services/ProductService";
import MemberService from "../../services/MemberService";
import { serverApi } from "../../../lib/config";
import { getProductSize, isSoldOut, toCartItem } from "../../../lib/product";
import FavoriteButton from "../../components/product/FavoriteButton";
import StockNote from "../../components/product/StockNote";
import { CartItem } from "../../../lib/types/search";

const actionDispatch = (dispatch: Dispatch) => ({
  setShop: (data: Member) => dispatch(setShop(data)),
  setChosenProduct: (data: Product) => dispatch(setChosenProduct(data)),
});

const chosenProductRetriever = createSelector(
  retrieveChosenProduct,
  (chosenProduct) => ({ chosenProduct })
);

const shopRetriever = createSelector(
  retrieveShop,
  (shop) => ({ shop })
);

interface ChosenProductProps {
  onAdd: (item: CartItem) => void;
}


export default function ChosenProduct(props: ChosenProductProps ) {
  const { onAdd } = props;
  const { productId } = useParams<{ productId: string }>();
  const { setShop, setChosenProduct } = actionDispatch(useDispatch());
  const { chosenProduct } = useSelector(chosenProductRetriever);
  const { shop } = useSelector(shopRetriever);
  const { t } = useTranslation();

  useEffect(() => {
  const product = new ProductService();
  product
    .getProduct(productId)
    .then((data) => {
      setChosenProduct(data);
    })
    .catch((err) => console.log("Error, getProduct:", err));

  const member = new MemberService();
  member
    .getShop()
    .then((data) => setShop(data))
    .catch((err) => console.log("Error, getShop:", err));

  // eslint-disable-next-line react-hooks/exhaustive-deps
}, [productId]);

  if (!chosenProduct || chosenProduct._id !== productId) return null;

  return (
    <div className="chosen-product">
      <Container className="product-container">
        <Stack className="chosen-product-slider">
          <Swiper
            key={chosenProduct._id}
            loop={chosenProduct.productImages.length > 1}
            spaceBetween={10}
            navigation={true}
            modules={[FreeMode, Navigation, Thumbs]}
            className="swiper-area"
          >
            {chosenProduct.productImages.map((ele: string, index: number) => {
              const imagePath = `${serverApi}/${ele}`;
              return (
                <SwiperSlide key={index}>
                  <img
                    className="slider-image"
                    src={imagePath}
                    alt={chosenProduct.productName}
                  />
                </SwiperSlide>
              );
            })}
          </Swiper>
        </Stack>

        <Stack className="chosen-product-info">
          <Box className="info-box">
            <h1 className="product-name">{chosenProduct.productName}</h1>
            <span className="product-size">{getProductSize(chosenProduct)}</span>
            <StockNote leftCount={chosenProduct.productLeftCount} className="stock-note-large" />
            <span className="shop-name">
              {t("products.soldBy", { name: shop?.memberNick ?? "Paradise" })}
              {shop?.memberPhone ? `, ${shop.memberPhone}` : ""}
            </span>

            <Box className="rating-box">
              <div className="evaluation-box">
                <div className="product-view">
                  <RemoveRedEyeIcon sx={{ mr: "10px" }} />
                  <span>{chosenProduct.productViews}</span>
                </div>
              </div>
            </Box>

            <p className="product-desc">
              {chosenProduct.productDesc
                ? chosenProduct.productDesc
                : t("products.noDescription")}
            </p>

            <div className="product-price">
              <span>${chosenProduct.productPrice}</span>
            </div>

            <div className="button-box">
              <Button variant="contained"
              disabled={isSoldOut(chosenProduct)}
              onClick={(e) => {
                          onAdd(toCartItem(chosenProduct));
                          e.stopPropagation();
                        }}
              >{t("products.addToBasket")}</Button>
              <FavoriteButton productId={chosenProduct._id} className="fav-inline" />
            </div>
          </Box>
        </Stack>
      </Container>
    </div>
  );
}