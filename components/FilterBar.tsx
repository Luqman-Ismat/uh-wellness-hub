"use client";

import React, { useState } from "react";
import Icon from "./Icon";

const CATEGORY_ICONS: Record<string, "Grid" | "Brain" | "Heart" | "Dumbbell" | "ShoppingCart" | "BookOpen" | "AlertTriangle"> = {
  All:             "Grid",
  "Mental Health": "Brain",
  "Physical Health": "Heart",
  Fitness:         "Dumbbell",
  "Basic Needs":   "ShoppingCart",
  Academic:        "BookOpen",
  Crisis:          "AlertTriangle",
};

const CATEGORIES = ["All", "Mental Health", "Physical Health", "Fitness", "Basic Needs", "Academic", "Crisis"];

interface FilterBarProps {
  query: string;
  onQueryChange: (q: string) => void;
  category: string;
  onCategoryChange: (c: string) => void;
}

function Pill({ cat, active, onClick }: { cat: string; active: boolean; onClick: () => void }) {
  const [hover, setHover] = useState(false);
  const icon = CATEGORY_ICONS[cat];

  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        padding: "8px 14px",
        borderRadius: 9999,
        fontFamily: "var(--font-sans)",
        fontWeight: 600,
        fontSize: 13,
        cursor: "pointer",
        transition: "all 140ms",
        background: active ? "var(--uh-red)" : "#fff",
        border: active
          ? "1px solid var(--uh-red)"
          : hover
          ? "1px solid var(--uh-red)"
          : "1px solid var(--border-strong)",
        color: active ? "#fff" : hover ? "var(--uh-red)" : "var(--fg-2)",
      }}
    >
      {icon && <Icon name={icon} size={14} strokeWidth={2} />}
      {cat}
    </button>
  );
}

export default function FilterBar({ query, onQueryChange, category, onCategoryChange }: FilterBarProps) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      {/* Search input */}
      <div style={{ position: "relative", maxWidth: 560 }}>
        <span
          style={{
            position: "absolute",
            left: 14,
            top: "50%",
            transform: "translateY(-50%)",
            display: "flex",
            color: "var(--fg-3)",
          }}
        >
          <Icon name="Search" size={16} />
        </span>
        <input
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Search resources by name or keyword"
          style={{
            width: "100%",
            fontFamily: "var(--font-sans)",
            fontSize: 15,
            padding: "12px 40px",
            border: "1px solid var(--border-strong)",
            borderRadius: 4,
            background: "#fff",
            color: "var(--fg-1)",
            outline: "none",
            transition: "all 140ms",
          }}
        />
        {query && (
          <button
            onClick={() => onQueryChange("")}
            aria-label="Clear"
            style={{
              position: "absolute",
              right: 10,
              top: "50%",
              transform: "translateY(-50%)",
              background: "transparent",
              border: 0,
              color: "var(--fg-3)",
              cursor: "pointer",
              padding: 6,
              display: "flex",
            }}
          >
            <Icon name="X" size={14} />
          </button>
        )}
      </div>

      {/* Category pills */}
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        {CATEGORIES.map((cat) => (
          <Pill
            key={cat}
            cat={cat}
            active={cat === category}
            onClick={() => onCategoryChange(cat)}
          />
        ))}
      </div>
    </div>
  );
}
