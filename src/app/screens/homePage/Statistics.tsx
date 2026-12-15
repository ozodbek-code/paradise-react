import React from "react";
import { Box, Container, Stack } from "@mui/material";
import { useHistory } from "react-router-dom";
import { collections } from "../../../lib/product";

/** Collections shown right under the header */
export default function Statistics() {
  const history = useHistory();

  return (
    <div className="static-frame">
      <Container>
        <Stack className="info">
          {collections.map((ele) => (
            <button
              key={ele.value}
              className="static-box"
              onClick={() => history.push(`/products?collection=${ele.value}`)}
            >
              <img src={ele.img} alt="" />
              <Box className="static-text">{ele.label}</Box>
            </button>
          ))}
        </Stack>
      </Container>
    </div>
  );
}
