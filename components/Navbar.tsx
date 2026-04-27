"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Icon from "./Icon";

interface NavbarProps {
  showBack?: boolean;
}

export default function Navbar({ showBack = true }: NavbarProps) {
  const [backHover, setBackHover] = useState(false);

  return (
    <header
      style={{
        background: "var(--uh-red)",
        color: "#fff",
        height: 64,
        position: "sticky",
        top: 0,
        zIndex: 50,
        boxShadow: "0 1px 0 rgba(0,0,0,0.06)",
      }}
    >
      {/* nav-pad handles responsive left/right padding */}
      <div
        className="nav-pad"
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          height: "100%",
          display: "flex",
          alignItems: "center",
          gap: 16,
        }}
      >
        <Link
          href="/"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            textDecoration: "none",
            color: "inherit",
            flexShrink: 0,
          }}
        >
          <Image
            src="/uh-interlocking-logo.png"
            alt="University of Houston"
            width={36}
            height={36}
            style={{ filter: "brightness(0) invert(1)", height: 36, width: "auto" }}
          />
          {/* Hidden on mobile via .nav-sep */}
          <div
            className="nav-sep"
            style={{ width: 1, height: 26, background: "rgba(255,255,255,0.35)" }}
          />
          {/* Hidden on mobile via .nav-wordmark */}
          <span
            className="nav-wordmark"
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              fontSize: 22,
              letterSpacing: "-0.02em",
              whiteSpace: "nowrap",
              color: "#fff",
            }}
          >
            UH Wellness Hub
          </span>
        </Link>

        <div style={{ flex: 1 }} />

        {showBack && (
          <Link
            href="/"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              color: backHover ? "#fff" : "rgba(255,255,255,0.92)",
              fontFamily: "var(--font-sans)",
              fontWeight: 600,
              fontSize: 13,
              padding: "8px 12px",
              borderRadius: 4,
              transition: "color 140ms",
              whiteSpace: "nowrap",
              textDecoration: "none",
              flexShrink: 0,
            }}
            onMouseEnter={() => setBackHover(true)}
            onMouseLeave={() => setBackHover(false)}
          >
            <Icon name="ArrowLeft" size={16} />
            {/* Hidden on mobile via .back-label — arrow alone remains a tap target */}
            <span className="back-label">Back to landing</span>
          </Link>
        )}
      </div>
    </header>
  );
}
