"use client";

import React, { useState } from "react";
import { Resource } from "@/types/wellness";
import Icon from "./Icon";

const CATEGORY_META: Record<string, { color: string; icon: "Brain" | "Heart" | "Dumbbell" | "ShoppingCart" | "BookOpen" | "AlertTriangle" }> = {
  "Mental Health":   { color: "var(--cat-mental)",   icon: "Brain" },
  "Physical Health": { color: "var(--cat-physical)", icon: "Heart" },
  "Fitness":         { color: "var(--cat-fitness)",  icon: "Dumbbell" },
  "Basic Needs":     { color: "var(--cat-basic)",    icon: "ShoppingCart" },
  "Academic":        { color: "var(--cat-academic)", icon: "BookOpen" },
  "Crisis":          { color: "var(--cat-crisis)",   icon: "AlertTriangle" },
};

interface ResourceCardProps {
  resource: Resource;
  ctaLabel?: string;
}

export default function ResourceCard({ resource, ctaLabel = "Visit Page" }: ResourceCardProps) {
  const [hover, setHover] = useState(false);
  const meta = CATEGORY_META[resource.category];
  const isCrisis = resource.category === "Crisis";

  return (
    <a
      href={resource.url}
      target="_blank"
      rel="noreferrer"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display: "block",
        position: "relative",
        background: "#fff",
        borderStyle: "solid",
        borderWidth: isCrisis ? "3px 1px 1px 1px" : "1px",
        borderColor: hover
          ? "var(--uh-red)"
          : isCrisis
          ? `var(--uh-red) var(--border) var(--border) var(--border)`
          : "var(--border)",
        borderRadius: 4,
        padding: 22,
        textDecoration: "none",
        color: "inherit",
        boxShadow: hover ? "var(--shadow-md)" : "var(--shadow-sm)",
        overflow: "hidden",
        transition: "all 220ms cubic-bezier(.16,1,.3,1)",
        transform: hover ? "translateY(-2px)" : "none",
      }}
    >
      {/* Red top bar on hover */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 0,
          height: 3,
          background: "var(--uh-red)",
          transformOrigin: "left",
          transform: hover ? "scaleX(1)" : "scaleX(0)",
          transition: "transform 220ms cubic-bezier(.16,1,.3,1)",
        }}
      />

      {/* Badge row */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            padding: "4px 10px",
            borderRadius: 9999,
            fontFamily: "var(--font-sans)",
            fontWeight: 700,
            fontSize: 10,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            whiteSpace: "nowrap",
            color: meta?.color,
            background: meta ? `color-mix(in oklab, ${meta.color} 14%, white)` : "var(--neutral-100)",
          }}
        >
          {meta && <Icon name={meta.icon} size={11} strokeWidth={2.25} color={meta.color} />}
          {resource.category}
        </span>
        {resource.hours === "24/7" && (
          <span
            style={{
              padding: "3px 8px",
              border: "1px solid var(--status-success)",
              color: "var(--status-success)",
              borderRadius: 2,
              fontFamily: "var(--font-mono)",
              fontWeight: 600,
              fontSize: 11,
            }}
          >
            24/7
          </span>
        )}
      </div>

      <h3
        style={{
          fontFamily: "var(--font-sans)",
          fontSize: 17,
          fontWeight: 700,
          color: "var(--fg-1)",
          margin: "4px 0 6px",
          lineHeight: 1.25,
        }}
      >
        {resource.name}
      </h3>

      <p style={{ fontSize: 14, color: "var(--fg-2)", lineHeight: 1.5, margin: "0 0 14px" }}>
        {resource.description}
      </p>

      {/* Metadata */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 6,
          fontSize: 13,
          color: "var(--fg-3)",
          marginBottom: 18,
          paddingTop: 12,
          borderTop: "1px solid var(--border)",
        }}
      >
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <Icon name="MapPin" size={14} />
          <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
            {resource.location}
          </span>
        </div>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <Icon name="Clock" size={14} />
          <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
            {resource.hours}
          </span>
        </div>
        {resource.phone !== "—" && (
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <Icon name="Phone" size={14} />
            <span style={{ fontFamily: "var(--font-mono)", color: "var(--fg-1)", fontWeight: 500, whiteSpace: "nowrap" }}>
              {resource.phone}
            </span>
          </div>
        )}
      </div>

      {/* CTA */}
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 8,
          background: hover ? "var(--uh-red-700)" : "var(--uh-red)",
          boxShadow: hover ? "var(--shadow-brand)" : "none",
          color: "#fff",
          padding: "9px 16px",
          borderRadius: 4,
          fontFamily: "var(--font-sans)",
          fontWeight: 600,
          fontSize: 13,
          transition: "all 140ms",
        }}
      >
        {ctaLabel}
        <Icon name="ArrowRight" size={14} strokeWidth={2.25} />
      </div>
    </a>
  );
}
