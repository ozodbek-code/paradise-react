import React from "react";
import { Box, Container, Stack } from "@mui/material";
import { Link } from "react-router-dom";
import { useGlobals } from "../../hooks/useGlobals";
import { shopInfo } from "../../../lib/data/shop";

export default function Footer() {
  const { authMember } = useGlobals();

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
              An online flower shop for bouquets, plants and small gifts.
            </Box>
          </Stack>
          <Stack>
            <Box className={"foot-category-title"}>Shop</Box>
            <Box className={"foot-category-link"}>
              <Link to="/">Home</Link>
              <Link to="/products">Products</Link>
              {authMember && <Link to="/orders">Orders</Link>}
              <Link to="/help">Help</Link>
            </Box>
          </Stack>
          <Stack>
            <Box className={"foot-category-title"}>Find us</Box>
            <Box className={"foot-category-link"}>
              <div>{shopInfo.address}</div>
              <div>{shopInfo.phone}</div>
              <div>{shopInfo.email}</div>
              <div>{shopInfo.hours}</div>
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
