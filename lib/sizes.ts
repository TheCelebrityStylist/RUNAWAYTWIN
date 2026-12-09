import type { SizeTable } from "@/components/SizeConverter";

// Numeric conversions as published in ASOS's and Primark's women's size guides (checked Nov 2026).
// FR is EU + 2, the usual French labelling. Letter sizes are typical, not universal.
export const CLOTHING: SizeTable = {
  id: "clothing",
  label: "Women's clothing",
  systems: ["UK", "EU", "US", "IT", "FR", "Letter"],
  rows: [
    ["4", "32", "0", "36", "34", "XXS"],
    ["6", "34", "2", "38", "36", "XS"],
    ["8", "36", "4", "40", "38", "S"],
    ["10", "38", "6", "42", "40", "M"],
    ["12", "40", "8", "44", "42", "M/L"],
    ["14", "42", "10", "46", "44", "L"],
    ["16", "44", "12", "48", "46", "XL"],
    ["18", "46", "14", "50", "48", "XL/XXL"],
    ["20", "48", "16", "52", "50", "XXL"],
  ],
};
export const SHOES: SizeTable = {
  id: "shoes",
  label: "Women's shoes",
  systems: ["UK", "EU", "US"],
  rows: [
    ["2", "35", "4"],
    ["3", "36", "5"],
    ["4", "37", "6"],
    ["5", "38", "7"],
    ["6", "39", "8"],
    ["7", "40/41", "9"],
    ["8", "42", "10"],
  ],
};

