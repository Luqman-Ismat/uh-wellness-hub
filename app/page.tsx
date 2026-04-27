"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Icon from "@/components/Icon";

const tiers = [
  {
    route: "/rec-1",
    title: "Basic Portal",
    desc: "A centralized directory of all UH wellness resources, organized by category.",
    cost: "$1.25K–$6.25K",
  },
  {
    route: "/rec-2",
    title: "Campaign Hub",
    desc: "The portal plus a full promotional campaign and extended virtual access.",
    cost: "$3.7K–$8.2K/yr",
    recommended: true,
  },
  {
    route: "/rec-3",
    title: "Integrated Hub",
    desc: "A unified intake platform that routes you to the right service automatically.",
    cost: "$250K–$510K",
  },
];

function TierCard({ tier, index }: { tier: (typeof tiers)[number]; index: number }) {
  const [hover, setHover] = useState(false);

  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        position: "relative",
        background: "#fff",
        border: hover ? "1px solid var(--uh-red)" : "1px solid var(--border)",
        borderRadius: 4,
        padding: "32px 28px 28px",
        boxShadow: hover ? "var(--shadow-md)" : "var(--shadow-sm)",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        minHeight: 260,
        transition: "all 220ms cubic-bezier(.16,1,.3,1)",
        transform: hover ? "translateY(-4px)" : "none",
        animation: `fadeUp 480ms cubic-bezier(.16,1,.3,1) ${index * 80}ms backwards`,
      }}
    >
      {/* Red top bar */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 0,
          height: 4,
          background: "var(--uh-red)",
          transformOrigin: "left",
          transform: hover ? "scaleX(1)" : "scaleX(0)",
          transition: "transform 320ms cubic-bezier(.16,1,.3,1)",
        }}
      />

      {tier.recommended && (
        <span
          style={{
            position: "absolute",
            top: 16,
            right: 16,
            padding: "4px 10px",
            background: "var(--uh-red)",
            color: "#fff",
            fontSize: 10,
            fontWeight: 700,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            borderRadius: 2,
          }}
        >
          Recommended
        </span>
      )}

      <div
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: 12,
          fontWeight: 600,
          color: "var(--fg-3)",
          background: "var(--neutral-100)",
          padding: "4px 8px",
          borderRadius: 2,
          alignSelf: "flex-start",
          marginBottom: 16,
        }}
      >
        {tier.cost}
      </div>

      <h3
        style={{
          fontFamily: "var(--font-display)",
          fontWeight: 700,
          fontSize: 30,
          letterSpacing: "-0.02em",
          color: "var(--fg-1)",
          margin: "0 0 10px",
        }}
      >
        {tier.title}
      </h3>

      <p
        style={{
          fontSize: 15,
          color: "var(--fg-2)",
          lineHeight: 1.55,
          margin: "0 0 24px",
          flex: 1,
        }}
      >
        {tier.desc}
      </p>

      <a
        href={tier.route}
        style={{
          alignSelf: "flex-start",
          display: "inline-flex",
          alignItems: "center",
          gap: 8,
          background: hover ? "var(--uh-red-700)" : "var(--uh-red)",
          boxShadow: hover ? "var(--shadow-brand)" : "none",
          color: "#fff",
          border: 0,
          padding: "12px 22px",
          borderRadius: 4,
          fontFamily: "var(--font-sans)",
          fontWeight: 600,
          fontSize: 14,
          cursor: "pointer",
          transition: "all 140ms",
          textDecoration: "none",
          transform: hover ? "translateX(2px)" : "none",
        }}
      >
        Launch
        <Icon name="ArrowRight" size={16} strokeWidth={2} />
      </a>
    </div>
  );
}

export default function LandingPage() {
  return (
    <>
      <Navbar showBack={false} />
      {/* page-pad handles responsive left/right padding */}
      <main
        className="page-pad"
        style={{ maxWidth: 1200, margin: "0 auto", paddingTop: 48, paddingBottom: 72 }}
      >
        <section style={{ textAlign: "center", marginBottom: 48 }}>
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
            UH Wellness Hub
          </div>
          <h1
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              fontSize: "clamp(36px, 5vw, 64px)",
              letterSpacing: "-0.025em",
              lineHeight: 1.05,
              margin: "0 0 16px",
              color: "var(--fg-1)",
            }}
          >
            Find the support you need.
          </h1>
          <p
            style={{
              fontSize: "clamp(15px, 2.5vw, 18px)",
              color: "var(--fg-2)",
              maxWidth: 560,
              margin: "0 auto",
              lineHeight: 1.5,
            }}
          >
            Select a version of the UH Wellness Hub below.
          </p>
        </section>

        {/* grid-3 handles responsive columns */}
        <section
          className="grid-3"
          style={{ gap: 20, marginBottom: 48 }}
        >
          {tiers.map((t, i) => (
            <TierCard key={t.route} tier={t} index={i} />
          ))}
        </section>

        <section
          style={{
            textAlign: "center",
            fontSize: 13,
            color: "var(--fg-3)",
            display: "flex",
            justifyContent: "center",
            gap: 10,
          }}
        >
          <span>uh.edu/coogs-care</span>
          <span style={{ opacity: 0.4 }}>·</span>
          <span style={{ fontFamily: "var(--font-mono)" }}>713-743-5454</span>
        </section>
      </main>
    </>
  );
}
