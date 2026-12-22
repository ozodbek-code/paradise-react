import React from "react";
import { Box, Container, Stack } from "@mui/material";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useGlobals } from "../../hooks/useGlobals";
import { shopInfo } from "../../../lib/data/shop";

export default function Footer() {
  const { authMember } = useGlobals();
  const { t } = useTranslation();

  return (
    <footer className={"footer"}>
      <Container>
        <Stack className={"footer-main"}>
          <Stack className={"footer-brand"}>
            <span className={"brand-logo"}>
              <img src={"/icons/favicon.svg"} alt="" />
              Paradise
            </span>
            <Box className={"foot-desc-txt"}>
              {t("footer.description")}
            </Box>
          </Stack>
          <Stack>
            <Box className={"foot-category-title"}>{t("footer.shop")}</Box>
            <Box className={"foot-category-link"}>
              <Link to="/">{t("nav.home")}</Link>
              <Link to="/products">{t("nav.products")}</Link>
              {authMember && <Link to="/orders">{t("nav.orders")}</Link>}
              <Link to="/help">{t("nav.help")}</Link>
            </Box>
          </Stack>
          <Stack>
            <Box className={"foot-category-title"}>{t("footer.findUs")}</Box>
            <Box className={"foot-category-link"}>
              <div>{shopInfo.address}</div>
              <div>{shopInfo.phone}</div>
              <div>{shopInfo.email}</div>
              <div>{t("footer.hours")}</div>
            </Box>
          </Stack>
        </Stack>
        <Stack className={"copyright-txt"}>
          © {new Date().getFullYear()} Paradise
        </Stack>
      </Container>
    </footer>
  );
}
