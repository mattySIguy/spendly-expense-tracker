"use client";

import { Category, CATEGORY_BG, CATEGORY_ICONS } from "@/lib/types";

interface Props {
  category: Category;
  size?: "sm" | "md";
}

export default function CategoryBadge({ category, size = "md" }: Props) {
  const base = CATEGORY_BG[category];
  const icon = CATEGORY_ICONS[category];
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full font-medium ${base} ${
        size === "sm" ? "px-2 py-0.5 text-xs" : "px-2.5 py-1 text-sm"
      }`}
    >
      <span>{icon}</span>
      {category}
    </span>
  );
}
