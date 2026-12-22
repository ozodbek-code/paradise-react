import React from "react";
import IconButton from "@mui/material/IconButton";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import { useTranslation } from "react-i18next";
import useFavorites from "../../hooks/useFavorites";

interface FavoriteButtonProps {
  productId: string;
  className?: string;
}

export default function FavoriteButton({ productId, className }: FavoriteButtonProps) {
  const { t } = useTranslation();
  const { isFavorite, toggleFavorite } = useFavorites();
  const active = isFavorite(productId);
  const label = t(active ? "favorites.remove" : "favorites.add");

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    // cards open the product when clicked; the heart should not
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(productId);
  };

  return (
    <IconButton
      className={["fav-btn", className].filter(Boolean).join(" ")}
      aria-pressed={active}
      aria-label={label}
      title={label}
      onClick={handleClick}
    >
      {active ? <FavoriteIcon /> : <FavoriteBorderIcon />}
    </IconButton>
  );
}
