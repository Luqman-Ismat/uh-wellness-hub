"use client";

import React, { useState, useMemo, useRef } from "react";
import Image from "next/image";
import { resources, UH_EVENTS } from "@/lib/resources";
import ResourceCard from "./ResourceCard";
import FilterBar from "./FilterBar";
import Icon from "./Icon";

function StatCard({ num, label }: { num: string; label: string }) {
  return (
    <div
      style={{
        background: "#fff",
        border: "1px solid var(--border)",
        borderRadius: 4,
        padding: "28px 24px",
        boxShadow: "var(--shadow-sm)",
      }}
    >
      <div
        style={{
          fontFamily: "var(--font-mono)",
          fontWeight: 600,
          color: "var(--uh-red)",
          fontSize: "clamp(40px, 8vw, 56px)",
          lineHeight: 1,
          letterSpacing: "-0.02em",
          fontVariantNumeric: "tabular-nums",
        }}
      >
        {num}
      </div>
      <div style={{ marginTop: 12, fontSize: 15, color: "var(--fg-2)", lineHeight: 1.4 }}>
        {label}
      </div>
    </div>
  );
}

export default function Campaign() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [heroBtnHover, setHeroBtnHover] = useState(false);
  const gridRef = useRef<HTMLElement>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return resources.filter(
      (r) =>
        (category === "All" || r.category === category) &&
        (q === "" || (r.name + r.description + r.location).toLowerCase().includes(q))
    );
  }, [query, category]);

  const scrollToGrid = () =>
    gridRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <main>
      {/* HERO — page-pad for responsive horizontal padding */}
      <section
        className="page-pad"
        style={{
          background: "var(--uh-red)",
          color: "#fff",
          paddingTop: "clamp(52px, 8vw, 88px)",
          paddingBottom: "clamp(52px, 9vw, 96px)",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Watermark */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            pointerEvents: "none",
          }}
        >
          <Image
            src="/uh-interlocking-logo.png"
            alt=""
            width={480}
            height={480}
            style={{ opacity: 0.05, filter: "brightness(0) invert(1)" }}
          />
        </div>

        <div style={{ maxWidth: 880, margin: "0 auto", position: "relative", zIndex: 1 }}>
          <Image
            src="/uh-interlocking-logo.png"
            alt="University of Houston"
            width={64}
            height={64}
            style={{ filter: "brightness(0) invert(1)", marginBottom: 20, opacity: 0.95 }}
          />
          <div
            style={{
              fontFamily: "var(--font-sans)",
              fontWeight: 800,
              fontSize: 12,
              letterSpacing: "0.18em",
              color: "rgba(255,255,255,0.85)",
              marginBottom: 20,
              textTransform: "uppercase",
            }}
          >
            UH Wellness Hub
          </div>
          <h1
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              fontSize: "clamp(48px, 8vw, 96px)",
              lineHeight: 0.95,
              letterSpacing: "-0.03em",
              margin: "0 0 20px",
            }}
          >
            Be Well. <em>Do Well.</em>
          </h1>
          <p
            style={{
              fontSize: "clamp(16px, 2.5vw, 20px)",
              color: "rgba(255,255,255,0.92)",
              lineHeight: 1.45,
              margin: "0 auto 36px",
              maxWidth: 600,
            }}
          >
            Everything you need to thrive at UH — all in one place.
          </p>
          <button
            onClick={scrollToGrid}
            onMouseEnter={() => setHeroBtnHover(true)}
            onMouseLeave={() => setHeroBtnHover(false)}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              background: heroBtnHover ? "#fff" : "transparent",
              color: heroBtnHover ? "var(--uh-red)" : "#fff",
              border: "2px solid #fff",
              padding: "14px 28px",
              borderRadius: 4,
              fontFamily: "var(--font-sans)",
              fontWeight: 700,
              fontSize: 15,
              cursor: "pointer",
              transition: "all 140ms",
            }}
          >
            Find Your Resource
            <Icon name="ArrowRight" size={16} strokeWidth={2.25} />
          </button>
        </div>
      </section>

      {/* STATS */}
      <section
        className="page-pad"
        style={{ maxWidth: 1200, margin: "0 auto", paddingTop: 64, paddingBottom: 16 }}
      >
        {/* grid-3 handles responsive columns */}
        <div className="grid-3" style={{ gap: 18 }}>
          <StatCard num="43%" label="of students unaware resources exist" />
          <StatCard num="41%" label="have ever used a UH wellness resource" />
          <StatCard num="93%" label="say wellness resources are important for their success" />
        </div>
        <div
          style={{
            textAlign: "right",
            fontFamily: "var(--font-mono)",
            fontSize: 11,
            color: "var(--fg-3)",
            marginTop: 14,
          }}
        >
          Source: INDE 4337 student survey · n=152
        </div>
      </section>

      {/* EVENTS */}
      <section
        className="page-pad"
        style={{ maxWidth: 1200, margin: "0 auto", paddingTop: 64, paddingBottom: 48 }}
      >
        <div style={{ marginBottom: 28 }}>
          <div
            style={{
              fontFamily: "var(--font-sans)",
              fontWeight: 800,
              fontSize: 11,
              letterSpacing: "0.14em",
              color: "var(--uh-red)",
              marginBottom: 10,
              textTransform: "uppercase",
            }}
          >
            Upcoming
          </div>
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              fontSize: "clamp(22px, 4vw, 36px)",
              letterSpacing: "-0.02em",
              margin: 0,
              color: "var(--fg-1)",
            }}
          >
            Wellness events on campus
          </h2>
        </div>
        {/* grid-4 handles responsive columns */}
        <div className="grid-4" style={{ gap: 16 }}>
          {UH_EVENTS.map((ev, i) => (
            <article
              key={i}
              style={{
                background: "#fff",
                border: "1px solid var(--border)",
                borderRadius: 4,
                padding: 22,
                display: "flex",
                flexDirection: "column",
                gap: 10,
              }}
            >
              <Icon name="Calendar" size={20} color="var(--uh-red)" />
              <h3
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: 16,
                  fontWeight: 700,
                  margin: 0,
                  color: "var(--fg-1)",
                }}
              >
                {ev.title}
              </h3>
              <div style={{ fontSize: 13, color: "var(--fg-2)", fontWeight: 600 }}>{ev.when}</div>
              <div style={{ fontSize: 12, color: "var(--fg-3)" }}>{ev.where}</div>
            </article>
          ))}
        </div>
      </section>

      {/* RESOURCE GRID */}
      <section
        ref={gridRef}
        className="page-pad"
        style={{ maxWidth: 1200, margin: "0 auto", paddingTop: 48, paddingBottom: 96 }}
      >
        <div style={{ marginBottom: 24 }}>
          <div
            style={{
              fontFamily: "var(--font-sans)",
              fontWeight: 800,
              fontSize: 11,
              letterSpacing: "0.14em",
              color: "var(--uh-red)",
              marginBottom: 10,
              textTransform: "uppercase",
            }}
          >
            The Directory
          </div>
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              fontSize: "clamp(22px, 4vw, 36px)",
              letterSpacing: "-0.02em",
              margin: 0,
              color: "var(--fg-1)",
            }}
          >
            Find your resource
          </h2>
        </div>
        <FilterBar
          query={query}
          onQueryChange={setQuery}
          category={category}
          onCategoryChange={setCategory}
        />
        {/* grid-3 handles responsive columns */}
        <div className="grid-3" style={{ gap: 18, marginTop: 28 }}>
          {filtered.map((r, i) => (
            <div
              key={r.id}
              style={{ animation: `fadeUp 360ms cubic-bezier(.16,1,.3,1) ${i * 30}ms backwards` }}
            >
              <ResourceCard resource={r} />
            </div>
          ))}
        </div>
      </section>

      {/* SOCIAL */}
      <section
        className="page-pad"
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          paddingTop: 24,
          paddingBottom: 48,
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontFamily: "var(--font-sans)",
            fontWeight: 800,
            fontSize: 11,
            letterSpacing: "0.14em",
            color: "var(--uh-red)",
            marginBottom: 14,
            textTransform: "uppercase",
          }}
        >
          Follow
        </div>
        <div style={{ display: "flex", justifyContent: "center", gap: 12, flexWrap: "wrap" }}>
          <a
            href="#"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "10px 18px",
              border: "1px solid var(--border-strong)",
              borderRadius: 4,
              color: "var(--fg-1)",
              fontWeight: 600,
              fontSize: 14,
              textDecoration: "none",
            }}
          >
            <Icon name="Instagram" size={18} />
            @UHWellness
          </a>
          <a
            href="#"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "10px 18px",
              border: "1px solid var(--border-strong)",
              borderRadius: 4,
              color: "var(--fg-1)",
              fontWeight: 600,
              fontSize: 14,
              textDecoration: "none",
            }}
          >
            @UHWellness · TikTok
          </a>
        </div>
      </section>

      <footer
        className="page-pad"
        style={{
          borderTop: "1px solid var(--border)",
          paddingTop: 28,
          paddingBottom: 28,
          textAlign: "center",
          fontSize: 13,
          color: "var(--fg-3)",
          display: "flex",
          justifyContent: "center",
          flexWrap: "wrap",
          gap: 10,
        }}
      >
        <span>uh.edu/coogs-care</span>
        <span style={{ opacity: 0.4 }}>·</span>
        <span style={{ fontFamily: "var(--font-mono)" }}>713-743-5454</span>
      </footer>
    </main>
  );
}
