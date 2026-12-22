import { useEffect, useState } from "react";
import { Button, Chip, Stack, TextField } from "@mui/material";
import { useTranslation } from "react-i18next";
import {
  PRICE_PRESETS,
  PriceRange,
  isSamePriceRange,
  parsePrice,
} from "../../../lib/product";

interface PriceFilterProps {
  value: PriceRange;
  onChange: (range: PriceRange) => void;
}

/** Wait this long after typing before searching */
const TYPING_DELAY = 600;

const toText = (price?: number) => (price === undefined ? "" : String(price));

type PriceError = "priceFilter.errorNegative" | "priceFilter.errorOrder" | null;

const checkTexts = (minText: string, maxText: string) => {
  const min = parsePrice(minText);
  const max = parsePrice(maxText);
  let minError: PriceError = null;
  let maxError: PriceError = null;
  if (minText.trim() !== "" && min === undefined) minError = "priceFilter.errorNegative";
  if (maxText.trim() !== "" && max === undefined) maxError = "priceFilter.errorNegative";
  if (!minError && !maxError && min !== undefined && max !== undefined && min > max) {
    minError = "priceFilter.errorOrder";
  }
  return { range: { minPrice: min, maxPrice: max }, minError, maxError };
};

export default function PriceFilter({ value, onChange }: PriceFilterProps) {
  const { t } = useTranslation();
  const [minText, setMinText] = useState(toText(value.minPrice));
  const [maxText, setMaxText] = useState(toText(value.maxPrice));

  // the range can also change from outside (chips, clear, the URL)
  useEffect(() => {
    const current = checkTexts(minText, maxText).range;
    if (!isSamePriceRange(current, value)) {
      setMinText(toText(value.minPrice));
      setMaxText(toText(value.maxPrice));
    }
    // only when the applied range changes, not while typing
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value.minPrice, value.maxPrice]);

  const { range, minError, maxError } = checkTexts(minText, maxText);

  // apply typed prices once they are valid and typing has paused
  useEffect(() => {
    if (minError || maxError || isSamePriceRange(range, value)) return;
    const timer = setTimeout(() => onChange(range), TYPING_DELAY);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [minText, maxText]);

  const applyNow = () => {
    if (!minError && !maxError && !isSamePriceRange(range, value)) onChange(range);
  };

  const presetLabel = (id: string, preset: PriceRange) => {
    if (id === "under25") return t("priceFilter.under", { amount: preset.maxPrice });
    if (id === "over100") return t("priceFilter.over", { amount: preset.minPrice });
    return t("priceFilter.between", { min: preset.minPrice, max: preset.maxPrice });
  };

  const hasFilter = value.minPrice !== undefined || value.maxPrice !== undefined;

  const priceInput = (
    which: "min" | "max",
    text: string,
    setText: (v: string) => void,
    error: PriceError
  ) => (
    <TextField
      className="price-input"
      size="small"
      type="number"
      label={t(which === "min" ? "priceFilter.min" : "priceFilter.max")}
      value={text}
      onChange={(e) => setText(e.target.value)}
      onBlur={applyNow}
      onKeyDown={(e) => {
        if (e.key === "Enter") applyNow();
      }}
      error={Boolean(error)}
      helperText={error ? t(error) : undefined}
      inputProps={{ min: 0, step: 1, inputMode: "decimal" }}
    />
  );

  return (
    <Stack className="price-filter" role="group" aria-label={t("priceFilter.label")}>
      <Stack className="price-chips">
        {PRICE_PRESETS.map(({ id, range: preset }) => {
          const active = isSamePriceRange(preset, value);
          return (
            <Chip
              key={id}
              label={presetLabel(id, preset)}
              color={active ? "primary" : "secondary"}
              aria-pressed={active}
              onClick={() => onChange(active ? {} : preset)}
            />
          );
        })}
      </Stack>
      <Stack className="price-inputs">
        {priceInput("min", minText, setMinText, minError)}
        {priceInput("max", maxText, setMaxText, maxError)}
        {hasFilter && (
          <Button
            className="price-clear"
            aria-label={t("priceFilter.clearLabel")}
            onClick={() => onChange({})}
          >
            {t("priceFilter.clear")}
          </Button>
        )}
      </Stack>
    </Stack>
  );
}
