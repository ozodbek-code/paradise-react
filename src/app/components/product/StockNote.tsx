import { useTranslation } from "react-i18next";
import { getStockStatus } from "../../../lib/product";

interface StockNoteProps {
  leftCount: number | undefined;
  className?: string;
}

/** "Sold out" at 0, "Only N left" when stock is low, nothing otherwise */
export default function StockNote({ leftCount, className }: StockNoteProps) {
  const { t } = useTranslation();
  const status = getStockStatus(leftCount);
  if (!status) return null;

  const classes = ["stock-note", status === "soldOut" ? "sold-out" : "low", className]
    .filter(Boolean)
    .join(" ");

  return (
    <span className={classes}>
      {status === "soldOut"
        ? t("stock.soldOut")
        : t("stock.onlyLeft", { count: leftCount })}
    </span>
  );
}
