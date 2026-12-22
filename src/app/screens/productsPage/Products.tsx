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
import {
  PriceRange,
  collections,
  getProductSize,
  isSamePriceRange,
  isSoldOut,
  parsePrice,
  toCartItem,
} from "../../../lib/product";
import FavoriteButton from "../../components/product/FavoriteButton";
import StockNote from "../../components/product/StockNote";
import PriceFilter from "./PriceFilter";
import { shopInfo } from "../../../lib/data/shop";
import { CartItem } from "../../../lib/types/search";

/** Collection and price range from "?collection=&minPrice=&maxPrice=" */
const readUrlFilter = (search: string) => {
  const params = new URLSearchParams(search);
  const collectionParam = params.get("collection");
  let minPrice = parsePrice(params.get("minPrice"));
  let maxPrice = parsePrice(params.get("maxPrice"));
  // a swapped range in a hand-edited link still means something
  if (minPrice !== undefined && maxPrice !== undefined && minPrice > maxPrice) {
    [minPrice, maxPrice] = [maxPrice, minPrice];
  }
  return {
    productCollection:
      collections.find((ele) => ele.value === collectionParam)?.value ??
      ProductCollection.BOUQUET,
    minPrice,
    maxPrice,
  };
};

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
  const urlFilter = readUrlFilter(location.search);
  const [productSearch, setProductSearch] = useState<ProductInquiry> ({
        page: 1,
        limit: 8,
        order: "createdAt",
        productCollection: urlFilter.productCollection,
        search: "",
        minPrice: urlFilter.minPrice,
        maxPrice: urlFilter.maxPrice,
  });

  const [searchText, setSearchText] = useState<string>("");
  const history = useHistory();
  const { t } = useTranslation();

  /** Collection and price range live in the URL too, so a filtered page can be shared */
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const setParam = (name: string, value?: string | number) => {
      if (value === undefined) params.delete(name);
      else params.set(name, String(value));
    };
    setParam("collection", productSearch.productCollection);
    setParam("minPrice", productSearch.minPrice);
    setParam("maxPrice", productSearch.maxPrice);
    const search = params.toString();
    if (search !== location.search.replace(/^\?/, "")) {
      history.replace({ pathname: location.pathname, search });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [productSearch.productCollection, productSearch.minPrice, productSearch.maxPrice]);

  /** ...and follow the URL when it changes from outside (back button, a pasted link) */
  useEffect(() => {
    setProductSearch((prev) =>
      prev.productCollection === urlFilter.productCollection &&
      isSamePriceRange(prev, urlFilter)
        ? prev
        : { ...prev, page: 1, ...urlFilter }
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.search]);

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

const priceFilterHandler = (range: PriceRange) => {
  setProductSearch((prev) => ({
    ...prev,
    page: 1,
    minPrice: range.minPrice,
    maxPrice: range.maxPrice,
  }));
};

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
            <PriceFilter
              value={{ minPrice: productSearch.minPrice, maxPrice: productSearch.maxPrice }}
              onChange={priceFilterHandler}
            />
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
                  const soldOut = isSoldOut(product);
                  return (
                    <Stack key={product._id} className={`product-card${soldOut ? " sold-out" : ""}`} 
                    onClick={() => chooseProductHandler(product._id)}>
                      <Stack
                        className={"product-img"}
                        sx={{
                          backgroundImage: `url("${imagePath}")`,
                        }}
                      >
                        <div className={"product-sale"}>{getProductSize(product)}</div>
                        <FavoriteButton productId={product._id} className={"fav-on-image"} />

                        <Button className={"shop-btn"}
                        aria-label={t("products.addItemToBasket", { name: product.productName })}
                        disabled={soldOut}
                        onClick={(e) => {
                          onAdd(toCartItem(product));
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
                        <StockNote leftCount={product.productLeftCount} />
                      </Box>
                    </Stack>
                  );
                })
              ) : (
                <Box className={"no-data"}>
                  {productSearch.minPrice !== undefined || productSearch.maxPrice !== undefined
                    ? t("priceFilter.empty")
                    : t("products.empty")}
                </Box>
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
