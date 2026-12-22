import React, { ChangeEvent, useEffect, useState } from "react";
import { Box, Button, Container, Stack } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";
import Pagination from "@mui/material/Pagination";
import PaginationItem from "@mui/material/PaginationItem";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { Dispatch } from "@reduxjs/toolkit";
import { useDispatch, useSelector } from "react-redux";
import { createSelector } from "@reduxjs/toolkit";
import { setProducts } from "./slice";
import { Product, ProductInquiry } from "../../../lib/types/product";
import { retrieveProducts } from "./selector";
import ProductService from "../../services/ProductService";
import { ProductCollection } from "../../../lib/enums/product.enam";
import { serverApi } from "../../../lib/config";
import { Link, useHistory, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { collections, getProductSize } from "../../../lib/product";
import { shopInfo } from "../../../lib/data/shop";
import { CartItem } from "../../../lib/types/search";

/** REDUX SLICE & SELECTOR */
const actionDispatch = (dispatch: Dispatch) => ({
  setProducts: (data: Product[]) => dispatch(setProducts(data)),
});
const productsRetriever = createSelector(retrieveProducts, (products) => ({
  products,
}));

interface ProductsProps {
  onAdd: (item: CartItem) => void;
}


export default function Products(props:ProductsProps ) {
  const { onAdd } = props;
  const { setProducts } = actionDispatch(useDispatch());
  const { products } = useSelector(productsRetriever); 
  const location = useLocation();
  const collectionParam = new URLSearchParams(location.search).get("collection");
  const startCollection =
    collections.find((ele) => ele.value === collectionParam)?.value ??
    ProductCollection.BOUQUET;
  const [productSearch, setProductSearch] = useState<ProductInquiry> ({
        page: 1,
        limit: 8,
        order: "createdAt",
        productCollection: startCollection,
        search: "",
  });
  
  const [searchText, setSearchText] = useState<string>("");
  const history = useHistory();
  const { t } = useTranslation();

  useEffect(() => {
    const product = new ProductService();
    product
      .getProducts(productSearch)
      .then((data) => setProducts(data))
      .catch((err) => console.log(err));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [productSearch]);

  useEffect(() => {
    if(searchText === "") {
      setProductSearch((prev) =>
        prev.search ? { ...prev, page: 1, search: "" } : prev
      );
    }
  }, [searchText]);

  /** HANDLERS */

const searchCollectionHandler = (collection: ProductCollection) => {
  setProductSearch({ 
    ...productSearch,
    page: 1,
    productCollection: collection });
};

const searchOrderHandler = (order: string) => {
   productSearch.page = 1;
   productSearch.order = order;
   setProductSearch({...productSearch});
};

const searchProductHandler = () => {
  productSearch.page = 1;
  productSearch.search = searchText;
  setProductSearch({...productSearch});
};

const paginationHandler = (e: ChangeEvent<any>, value: number) => {
   productSearch.page = value;
   setProductSearch({...productSearch})
};

const chooseProductHandler = (id: string) => {
   history.push(`/products/${id}`)
}

  return (
    <div className={"products-page"}>
      <Container>
        <Stack flexDirection={"column"} alignItems={"center"}>
          <Stack className={"avatar-big-box"}>
            <Stack className={"top-title"}>
              <Box className={"category-title"}>{t("products.title")}</Box>
              <Stack className={"single-search-big-box"}>
                <input
                  type={"search"}
                  className={"single-search-input"}
                  name={"singleResearch"}
                  aria-label={t("products.searchLabel")}
                  placeholder={t("products.searchPlaceholder")}
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  onKeyDown={(e) => {
                    if(e.key === "Enter") searchProductHandler();
                  }}
                />
                <Button
                  className={"single-button-search"}
                  variant="contained"
                  endIcon={<SearchIcon />}
                  onClick={searchProductHandler}
                >
                  {t("products.search")}
                </Button>
              </Stack>
            </Stack>
          </Stack>

          <Stack className={"products-filter-section"}>
            <Stack className={"products-filter-box"}>
              <Button
                variant={"contained"}
                color={
                  productSearch.order === "createdAt" ? "primary" : "secondary"
                }
                className={"order"}
                onClick={() => searchOrderHandler("createdAt")}
              >
                {t("products.sortNew")}
              </Button>
              <Button
                variant={"contained"}
                color={
                  productSearch.order === "productPrice" ? "primary" : "secondary"
                }
                className={"order"}
                 onClick={() => searchOrderHandler("productPrice")}
              >
                {t("products.sortPrice")}
              </Button>
              <Button
                variant={"contained"}
                color={
                  productSearch.order === "productViews" ? "primary" : "secondary"
                }
                className={"order"}
                 onClick={() => searchOrderHandler("productViews")}
              >
                {t("products.sortViews")}
              </Button>
            </Stack>
          </Stack>

          <Stack className={"list-category-section"}>
            <Stack className={"product-category"}>
              <Stack className={"category-main"}>
                {collections.map((ele) => (
                  <Button
                    key={ele.value}
                    variant={"contained"}
                    color={
                      productSearch.productCollection === ele.value
                        ? "primary"
                        : "secondary"
                    }
                    onClick={() => searchCollectionHandler(ele.value)}
                  >
                    {t(ele.labelKey)}
                  </Button>
                ))}
              </Stack>
            </Stack>

            <Stack className={"product-wrapper"}>
              {products.length !== 0 ? (
                products.map((product: Product) => {
                  const imagePath = `${serverApi}/${product.productImages[0]}`;
                  return (
                    <Stack key={product._id} className={"product-card"} 
                    onClick={() => chooseProductHandler(product._id)}>
                      <Stack
                        className={"product-img"}
                        sx={{
                          backgroundImage: `url("${imagePath}")`,
                        }}
                      >
                        <div className={"product-sale"}>{getProductSize(product)}</div>

                        <Button className={"shop-btn"}
                        aria-label={t("products.addItemToBasket", { name: product.productName })}
                        onClick={(e) => {
                          onAdd({
                            _id: product._id,
                            quantity: 1,
                            name: product.productName,
                            price: product.productPrice,
                            image: product.productImages[0]
                          });
                          e.stopPropagation();
                        }}
                        >
                          <img
                            src={"/icons/shopping-cart.svg"}
                            alt={t("products.basketIcon")}
                            style={{ display: "flex" }}
                          />
                        </Button>

                      </Stack>

                 
                      <Box className={"product-desc-box"}>
                        <Link
                          className={"product-title"}
                          to={`/products/${product._id}`}
                          onClick={(e) => e.stopPropagation()}
                        >
                          {product.productName}
                        </Link>

                        <span className={"price"}>${product.productPrice}</span>
                        <span className={"views"}>
                          {product.productViews}
                          <RemoveRedEyeIcon sx={{ fontSize: 18 }} />
                        </span>
                      </Box>
                    </Stack>
                  );
                })
              ) : (
                <Box className={"no-data"}>{t("products.empty")}</Box>
              )}
            </Stack>
          </Stack>

          <Stack className={"pagination-section"}>
            <Pagination
              count={products.length === productSearch.limit ? productSearch.page + 1 : productSearch.page}
              page={productSearch.page}
              renderItem={(item) => (
                <PaginationItem
                  components={{
                    previous: ArrowBackIcon,
                    next: ArrowForwardIcon,
                  }}
                  {...item}
                  color={"secondary"}
                />
              )}
              onChange={paginationHandler}
            />
          </Stack>
        </Stack>
      </Container>

      <div className={"address"}>
        <Container>
          <Stack className={"address-area"}>
            <Box className={"category-title"}>{t("products.visitShop")}</Box>
            <p>{shopInfo.address}</p>
            <iframe
              title={t("products.mapTitle")}
              src={`https://www.google.com/maps?q=${encodeURIComponent(shopInfo.mapQuery)}&output=embed`}
              loading="lazy"
            ></iframe>
          </Stack>
        </Container>
      </div>
    </div>
  );
}
