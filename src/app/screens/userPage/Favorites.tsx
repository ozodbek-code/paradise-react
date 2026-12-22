import { useEffect, useState } from "react";
import { Box, Button } from "@mui/material";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import useFavorites from "../../hooks/useFavorites";
import ProductService from "../../services/ProductService";
import { Product } from "../../../lib/types/product";
import ProductTile from "../../components/product/ProductTile";

/** Saved products, loaded one by one; ones that no longer exist are skipped */
export function Favorites() {
  const { t } = useTranslation();
  const { favorites } = useFavorites();
  const [loaded, setLoaded] = useState<Record<string, Product>>({});
  /** ids whose product could not be loaded (removed or paused by the shop) */
  const [missing, setMissing] = useState<Record<string, true>>({});

  const toLoad = favorites.filter((id) => !loaded[id] && !missing[id]);
  const loading = toLoad.length > 0;

  useEffect(() => {
    if (!toLoad.length) return;
    let cancelled = false;
    const service = new ProductService();
    Promise.allSettled(toLoad.map((id) => service.getProduct(id))).then((results) => {
      if (cancelled) return;
      const found: Record<string, Product> = {};
      const gone: Record<string, true> = {};
      results.forEach((result, index) => {
        if (result.status === "fulfilled" && result.value?._id) {
          found[toLoad[index]] = result.value;
        } else {
          gone[toLoad[index]] = true;
        }
      });
      setLoaded((prev) => ({ ...prev, ...found }));
      setMissing((prev) => ({ ...prev, ...gone }));
    });
    return () => {
      cancelled = true;
    };
    // a new list of ids to load is the only reason to fetch
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [toLoad.join(",")]);

  // newest first; a removed heart disappears at once
  const products = favorites
    .map((id) => loaded[id])
    .filter((product): product is Product => Boolean(product))
    .reverse();

  if (products.length === 0) {
    return loading ? (
      <Box className="no-data" role="status">
        {t("favorites.loading")}
      </Box>
    ) : (
      <Box className="favorites-empty">
        <p className="no-data">{t("favorites.empty")}</p>
        <Button variant="contained" component={Link} to="/products">
          {t("favorites.browse")}
        </Button>
      </Box>
    );
  }

  return (
    <div className="favorites-grid">
      {products.map((product) => (
        <ProductTile key={product._id} product={product} />
      ))}
    </div>
  );
}
