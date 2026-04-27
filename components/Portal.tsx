"use client";

import React, { useState, useMemo } from "react";
import { resources } from "@/lib/resources";
import ResourceCard from "./ResourceCard";
import FilterBar from "./FilterBar";

export default function Portal() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return resources.filter(
      (r) =>
        (category === "All" || r.category === category) &&
        (q === "" || (r.name + r.description + r.location).toLowerCase().includes(q))
    );
  }, [query, category]);

  return (
    /* page-pad handles responsive left/right padding */
    <main
      className="page-pad"
      style={{ maxWidth: 1200, margin: "0 auto", paddingTop: 48, paddingBottom: 96 }}
    >
      <header style={{ marginBottom: 32 }}>
        <div
          style={{
            fontFamily: "var(--font-sans)",
            fontWeight: 800,
            fontSize: 11,
            letterSpacing: "0.14em",
            color: "var(--uh-red)",
            marginBottom: 12,
            textTransform: "uppercase",
          }}
        >
          Recommendation 01 · Basic Portal
        </div>
        <h1
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 700,
            fontSize: "clamp(28px, 4.5vw, 52px)",
            letterSpacing: "-0.025em",
            lineHeight: 1.05,
            margin: "0 0 14px",
            color: "var(--fg-1)",
          }}
        >
          Wellness resources, all in one place.
        </h1>
        <p style={{ fontSize: "clamp(14px, 2vw, 17px)", color: "var(--fg-2)", maxWidth: 700, lineHeight: 1.5, margin: 0 }}>
          Twenty UH-supported services across mental health, physical health, fitness, basic needs,
          academic support, and crisis response.
        </p>
      </header>

      <div
        style={{
          borderTop: "1px solid var(--border)",
          borderBottom: "1px solid var(--border)",
          padding: "24px 0",
          marginBottom: 32,
          display: "flex",
          flexDirection: "column",
          gap: 16,
        }}
      >
        <FilterBar
          query={query}
          onQueryChange={setQuery}
          category={category}
          onCategoryChange={setCategory}
        />
        <div
          style={{
            fontSize: 13,
            color: "var(--fg-3)",
            display: "flex",
            alignItems: "baseline",
            gap: 4,
            flexWrap: "wrap",
          }}
        >
          <span style={{ fontFamily: "var(--font-mono)", color: "var(--uh-red)", fontWeight: 600 }}>
            {filtered.length}
          </span>{" "}
          {filtered.length === 1 ? "resource" : "resources"}
          {category !== "All" && (
            <>
              {" "}in <b style={{ color: "var(--fg-1)" }}>{category}</b>
            </>
          )}
          {query && (
            <>
              {" "}matching <b style={{ color: "var(--fg-1)" }}>"{query}"</b>
            </>
          )}
        </div>
      </div>

      {/* grid-3 handles responsive columns */}
      <section className="grid-3" style={{ gap: 18 }}>
        {filtered.map((r, i) => (
          <div
            key={r.id}
            style={{ animation: `fadeUp 360ms cubic-bezier(.16,1,.3,1) ${i * 30}ms backwards` }}
          >
            <ResourceCard resource={r} />
          </div>
        ))}
        {filtered.length === 0 && (
          <div
            style={{
              gridColumn: "1 / -1",
              textAlign: "center",
              padding: "64px 24px",
              color: "var(--fg-3)",
              background: "var(--neutral-50)",
              borderRadius: 4,
              border: "1px dashed var(--border-strong)",
            }}
          >
            No resources match your search. Try clearing filters.
          </div>
        )}
      </section>
    </main>
  );
}
