"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { resources } from "@/lib/resources";
import ResourceCard from "./ResourceCard";
import Icon from "./Icon";

// ── Step 1 options ──────────────────────────────────────────────────────────
const STEP1_OPTIONS = [
  { id: "mental",   label: "Mental Health",        icon: "Brain"         as const },
  { id: "physical", label: "Physical Health",      icon: "Heart"         as const },
  { id: "fitness",  label: "Fitness & Recreation", icon: "Dumbbell"      as const },
  { id: "basic",    label: "Basic Needs",          icon: "ShoppingCart"  as const },
  { id: "academic", label: "Academic Support",     icon: "BookOpen"      as const },
  { id: "crisis",   label: "Crisis Support",       icon: "AlertTriangle" as const, highlight: true },
];

// ── Step 2 questions by track ───────────────────────────────────────────────
const STEP2_QUESTIONS: Record<string, { q: string; opts: string[] }[]> = {
  mental:   [
    { q: "How are you feeling right now?", opts: ["Overwhelmed", "Anxious", "Depressed", "Just need someone to talk to"] },
    { q: "Have you used CAPS before?",     opts: ["Yes", "No"] },
  ],
  physical: [
    { q: "What do you need?",       opts: ["Routine care", "Mental health medication", "Dental", "Vision", "Pharmacy"] },
    { q: "Do you have insurance?",  opts: ["Yes", "No", "Not sure"] },
  ],
  fitness:  [{ q: "What are you looking for?", opts: ["Gym access", "Group classes", "Personal training", "Sports leagues"] }],
  basic:    [{ q: "What do you need help with?", opts: ["Food", "Clothing", "Housing", "Financial support", "Multiple things"] }],
  academic: [{ q: "What kind of support?", opts: ["Disability accommodations", "Personal crisis", "Spiritual support", "Recovery support"] }],
};

// ── Matching logic ───────────────────────────────────────────────────────────
function matchResources(track: string, answers: string[]): typeof resources {
  const get = (id: string) => resources.find((r) => r.id === id);
  const ids =
    track === "crisis"   ? ["caps-crisis", "988", "caps"] :
    track === "mental"   ? (() => {
      const a = (answers[0] || "").toLowerCase();
      return (a.includes("overwhelm") || a.includes("depressed") || a.includes("anxious"))
        ? ["caps", "lets-talk", "togetherall"]
        : ["lets-talk", "togetherall", "caps"];
    })() :
    track === "physical" ? (() => {
      const a = (answers[0] || "").toLowerCase();
      if (a.includes("mental health med")) return ["psychiatry", "pharmacy", "caps"];
      if (a.includes("dental"))           return ["smiles", "shc"];
      if (a.includes("vision"))           return ["eye", "shc"];
      if (a.includes("pharmacy"))         return ["pharmacy", "shc"];
      return ["shc", "pharmacy"];
    })() :
    track === "fitness"  ? ["crwc", "intramural"] :
    track === "basic"    ? (() => {
      const a = (answers[0] || "").toLowerCase();
      if (a.includes("food"))     return ["cupboard", "csac"];
      if (a.includes("clothing")) return ["closet", "csac"];
      return ["csac", "cupboard", "closet"];
    })() :
    track === "academic" ? (() => {
      const a = (answers[0] || "").toLowerCase();
      if (a.includes("disability")) return ["dart", "sos"];
      if (a.includes("personal"))   return ["sos", "caps"];
      if (a.includes("spiritual"))  return ["religion", "sos"];
      if (a.includes("recovery"))   return ["recovery", "csac", "caps"];
      return ["dart", "sos"];
    })() :
    ["caps", "shc", "crwc"];
  return ids.map((id) => get(id)).filter(Boolean) as typeof resources;
}

// ── Progress bar ─────────────────────────────────────────────────────────────
function Progress({ step, total }: { step: number; total: number }) {
  return (
    <div style={{ marginBottom: 32 }}>
      <div style={{ display: "flex", gap: 4 }}>
        {Array.from({ length: total }).map((_, i) => (
          <div
            key={i}
            style={{
              flex: 1,
              height: 4,
              borderRadius: 2,
              background: i < step ? "var(--uh-red)" : "var(--neutral-200)",
              transition: "background 360ms cubic-bezier(.16,1,.3,1)",
            }}
          />
        ))}
      </div>
      <div
        style={{
          marginTop: 10,
          fontFamily: "var(--font-mono)",
          fontSize: 11,
          color: "var(--fg-3)",
          letterSpacing: "0.08em",
          textTransform: "uppercase",
        }}
      >
        Step {Math.min(step, total)} of {total}
      </div>
    </div>
  );
}

// ── Step 1 ────────────────────────────────────────────────────────────────────
function StepOne({ value, onSelect }: { value: string | null; onSelect: (id: string) => void }) {
  return (
    <div>
      <div style={{ fontFamily: "var(--font-sans)", fontWeight: 800, fontSize: 11, letterSpacing: "0.14em", color: "var(--uh-red)", marginBottom: 12, textTransform: "uppercase" }}>
        Step 1
      </div>
      <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "clamp(24px, 5vw, 38px)", letterSpacing: "-0.02em", margin: "0 0 8px", lineHeight: 1.1, color: "var(--fg-1)" }}>
        What brings you here today?
      </h2>
      <p style={{ fontSize: 16, color: "var(--fg-2)", margin: "0 0 28px" }}>
        Pick the area you'd like support with. You can change this later.
      </p>
      {/* grid-intake: 3 cols on desktop, 2 cols on mobile */}
      <div className="grid-intake" style={{ gap: 12 }}>
        {STEP1_OPTIONS.map((o) => {
          const active = value === o.id;
          return (
            <button
              key={o.id}
              onClick={() => onSelect(o.id)}
              style={{
                background: active ? "var(--uh-red)" : o.highlight ? "var(--uh-red-50)" : "#fff",
                border: active
                  ? "1px solid var(--uh-red)"
                  : o.highlight
                  ? "2px solid var(--uh-red)"
                  : "1px solid var(--border-strong)",
                borderRadius: 8,
                padding: "20px 12px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 10,
                cursor: "pointer",
                transition: "all 180ms cubic-bezier(.16,1,.3,1)",
                minHeight: 110,
                boxShadow: active ? "var(--shadow-brand)" : "none",
                transform: active ? "translateY(-2px)" : "none",
              }}
            >
              <Icon
                name={o.icon}
                size={28}
                strokeWidth={1.5}
                color={active ? "#fff" : o.highlight ? "var(--uh-red)" : "var(--fg-1)"}
              />
              <span
                style={{
                  fontFamily: "var(--font-sans)",
                  fontWeight: 600,
                  fontSize: 13,
                  textAlign: "center",
                  color: active ? "#fff" : "var(--fg-1)",
                  lineHeight: 1.3,
                }}
              >
                {o.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ── Step 2 ────────────────────────────────────────────────────────────────────
function StepTwo({
  track,
  answers,
  onAnswer,
}: {
  track: string;
  answers: string[];
  onAnswer: (idx: number, val: string) => void;
}) {
  const qs = STEP2_QUESTIONS[track] || [];
  return (
    <div>
      <div style={{ fontFamily: "var(--font-sans)", fontWeight: 800, fontSize: 11, letterSpacing: "0.14em", color: "var(--uh-red)", marginBottom: 12, textTransform: "uppercase" }}>
        Step 2
      </div>
      <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "clamp(24px, 5vw, 38px)", letterSpacing: "-0.02em", margin: "0 0 8px", lineHeight: 1.1, color: "var(--fg-1)" }}>
        A few more questions.
      </h2>
      <p style={{ fontSize: 16, color: "var(--fg-2)", margin: "0 0 28px" }}>
        This helps us match you to the right service.
      </p>
      <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
        {qs.map((q, qi) => (
          <div key={qi}>
            <div style={{ fontFamily: "var(--font-sans)", fontSize: "clamp(15px, 3vw, 18px)", fontWeight: 700, color: "var(--fg-1)", marginBottom: 14 }}>
              {q.q}
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {q.opts.map((opt) => {
                const active = answers[qi] === opt;
                return (
                  <button
                    key={opt}
                    onClick={() => onAnswer(qi, opt)}
                    style={{
                      padding: "10px 16px",
                      borderRadius: 9999,
                      background: active ? "var(--uh-red)" : "#fff",
                      border: active ? "1px solid var(--uh-red)" : "1px solid var(--border-strong)",
                      color: active ? "#fff" : "var(--fg-1)",
                      fontFamily: "var(--font-sans)",
                      fontWeight: 500,
                      fontSize: 14,
                      cursor: "pointer",
                      transition: "all 140ms",
                    }}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Results ───────────────────────────────────────────────────────────────────
function Results({
  track,
  answers,
  onContact,
}: {
  track: string;
  answers: string[];
  onContact: () => void;
}) {
  const [btnHover, setBtnHover] = useState(false);
  const matches = matchResources(track, answers);
  const isCrisis = track === "crisis";

  return (
    <div>
      <div style={{ fontFamily: "var(--font-sans)", fontWeight: 800, fontSize: 11, letterSpacing: "0.14em", color: "var(--uh-red)", marginBottom: 12, textTransform: "uppercase" }}>
        Step 3
      </div>
      <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "clamp(24px, 5vw, 38px)", letterSpacing: "-0.02em", margin: "0 0 8px", lineHeight: 1.1, color: "var(--fg-1)" }}>
        Here's what we recommend for you.
      </h2>
      <p style={{ fontSize: 16, color: "var(--fg-2)", margin: "0 0 28px" }}>
        {isCrisis
          ? "If you're in immediate danger, please call now."
          : "Based on what you shared, these UH services match."}
      </p>
      {/* auto-fit naturally collapses to 1 col on mobile */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: 16,
          marginBottom: 28,
        }}
      >
        {matches.map((r) => (
          <ResourceCard key={r.id} resource={r} ctaLabel={isCrisis ? "Call now" : "Book / Visit"} />
        ))}
      </div>
      <button
        onClick={onContact}
        onMouseEnter={() => setBtnHover(true)}
        onMouseLeave={() => setBtnHover(false)}
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 10,
          background: btnHover ? "var(--uh-red-50)" : "#fff",
          color: "var(--fg-1)",
          border: btnHover ? "1px solid var(--uh-red)" : "1px solid var(--border-strong)",
          padding: "12px 22px",
          borderRadius: 4,
          fontFamily: "var(--font-sans)",
          fontWeight: 600,
          fontSize: 14,
          cursor: "pointer",
          transition: "all 140ms",
        }}
      >
        <Icon name="Sparkles" size={16} color="var(--uh-red)" />
        Talk to a Coordinator
      </button>
    </div>
  );
}

// ── Contact modal ─────────────────────────────────────────────────────────────
function ContactModal({ onClose }: { onClose: () => void }) {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", need: "" });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(10,10,10,0.55)",
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "center",
        zIndex: 100,
        padding: 0,
        animation: "fade 200ms",
      }}
    >
      {/* modal-inner handles responsive padding */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="modal-inner"
        style={{
          background: "#fff",
          borderRadius: "8px 8px 0 0",
          maxWidth: 520,
          width: "100%",
          position: "relative",
          boxShadow: "var(--shadow-xl)",
          animation: "fadeUp 280ms cubic-bezier(.16,1,.3,1)",
          maxHeight: "90vh",
          overflowY: "auto",
        }}
      >
        <button
          onClick={onClose}
          aria-label="Close"
          style={{
            position: "absolute",
            top: 14,
            right: 14,
            background: "transparent",
            border: 0,
            padding: 8,
            cursor: "pointer",
            color: "var(--fg-3)",
            borderRadius: 4,
          }}
        >
          <Icon name="X" size={18} />
        </button>

        {!submitted ? (
          <form onSubmit={submit}>
            <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 26, letterSpacing: "-0.02em", margin: "0 0 8px", color: "var(--fg-1)" }}>
              Talk to a Coordinator
            </h3>
            <p style={{ fontSize: 14, color: "var(--fg-2)", margin: "0 0 22px", lineHeight: 1.5 }}>
              A UH wellness coordinator will reach out within one business day.
            </p>
            {[
              { label: "Name", key: "name", type: "text", placeholder: "" },
              { label: "Email", key: "email", type: "email", placeholder: "you@uh.edu" },
            ].map(({ label, key, type, placeholder }) => (
              <div key={key} style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: 14 }}>
                <label style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--fg-2)" }}>
                  {label}
                </label>
                <input
                  type={type}
                  placeholder={placeholder}
                  value={form[key as keyof typeof form]}
                  onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                  required
                  style={{ fontFamily: "var(--font-sans)", fontSize: 15, padding: "11px 13px", border: "1px solid var(--border-strong)", borderRadius: 4, background: "#fff", outline: "none", transition: "all 140ms" }}
                />
              </div>
            ))}
            <div style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: 20 }}>
              <label style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--fg-2)" }}>
                Brief description of need
              </label>
              <textarea
                value={form.need}
                onChange={(e) => setForm({ ...form, need: e.target.value })}
                style={{ fontFamily: "var(--font-sans)", fontSize: 15, padding: "11px 13px", border: "1px solid var(--border-strong)", borderRadius: 4, background: "#fff", outline: "none", minHeight: 90, resize: "vertical", transition: "all 140ms" }}
              />
            </div>
            <button
              type="submit"
              style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "var(--uh-red)", color: "#fff", border: 0, padding: "12px 22px", borderRadius: 4, fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 14, cursor: "pointer" }}
            >
              Submit <Icon name="ArrowRight" size={14} strokeWidth={2.25} />
            </button>
          </form>
        ) : (
          <div style={{ textAlign: "center", padding: "24px 8px" }}>
            <div style={{ width: 56, height: 56, borderRadius: 9999, background: "var(--uh-red)", display: "inline-flex", alignItems: "center", justifyContent: "center", marginBottom: 14 }}>
              <Icon name="Check" size={28} color="#fff" strokeWidth={2.5} />
            </div>
            <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 26, letterSpacing: "-0.02em", margin: "0 0 8px", color: "var(--fg-1)" }}>
              Got it — a coordinator will reach out.
            </h3>
            <p style={{ fontSize: 14, color: "var(--fg-2)", margin: "0 0 22px", lineHeight: 1.5 }}>
              You'll hear from us within one business day at the email you provided.
            </p>
            <button
              onClick={onClose}
              style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "var(--uh-red)", color: "#fff", border: 0, padding: "12px 22px", borderRadius: 4, fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 14, cursor: "pointer" }}
            >
              Close
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// ── Footer nav ────────────────────────────────────────────────────────────────
function Footer({
  back,
  next,
  nextDisabled,
  restart,
}: {
  back?: (() => void) | null;
  next?: (() => void) | null;
  nextDisabled?: boolean;
  restart?: () => void;
}) {
  return (
    <div
      style={{
        marginTop: 36,
        paddingTop: 20,
        borderTop: "1px solid var(--border)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap: 12,
      }}
    >
      {back ? (
        <button
          onClick={back}
          style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "transparent", border: 0, color: "var(--fg-2)", padding: "10px 14px", borderRadius: 4, fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 13, cursor: "pointer", flexShrink: 0 }}
        >
          <Icon name="ArrowLeft" size={14} /> Back
        </button>
      ) : (
        <span />
      )}
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", justifyContent: "flex-end" }}>
        {restart && (
          <button
            onClick={restart}
            style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "transparent", border: 0, color: "var(--fg-2)", padding: "10px 14px", borderRadius: 4, fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 13, cursor: "pointer" }}
          >
            Start over
          </button>
        )}
        {next && (
          <button
            onClick={next}
            disabled={nextDisabled}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              background: nextDisabled ? "var(--neutral-300)" : "var(--uh-red)",
              color: "#fff",
              border: 0,
              padding: "12px 22px",
              borderRadius: 4,
              fontFamily: "var(--font-sans)",
              fontWeight: 600,
              fontSize: 14,
              cursor: nextDisabled ? "not-allowed" : "pointer",
              transition: "all 140ms",
            }}
          >
            Continue <Icon name="ArrowRight" size={14} strokeWidth={2.25} />
          </button>
        )}
      </div>
    </div>
  );
}

// ── Welcome screen ────────────────────────────────────────────────────────────
function Welcome({ onStart, onSkip }: { onStart: () => void; onSkip: () => void }) {
  const [startHover, setStartHover] = useState(false);

  return (
    /* welcome-shell handles responsive padding */
    <main
      className="welcome-shell"
      style={{
        minHeight: "calc(100vh - 64px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "var(--neutral-50)",
      }}
    >
      {/* welcome-card handles responsive inner padding */}
      <div
        className="welcome-card"
        style={{
          background: "#fff",
          border: "1px solid var(--border)",
          borderRadius: 12,
          textAlign: "center",
          maxWidth: 540,
          width: "100%",
          boxShadow: "var(--shadow-xl)",
          animation: "fadeUp 480ms cubic-bezier(.16,1,.3,1)",
        }}
      >
        <Image
          src="/uh-interlocking-logo.png"
          alt="University of Houston"
          width={56}
          height={56}
          style={{ marginBottom: 20 }}
        />
        <div style={{ fontFamily: "var(--font-sans)", fontWeight: 800, fontSize: 11, letterSpacing: "0.14em", color: "var(--uh-red)", marginBottom: 16, textTransform: "uppercase" }}>
          Recommendation 03 · Integrated Hub
        </div>
        <h1 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "clamp(26px, 6vw, 40px)", letterSpacing: "-0.025em", lineHeight: 1.1, margin: "0 0 14px", color: "var(--fg-1)" }}>
          Welcome to the UH Wellness Hub.
        </h1>
        <p style={{ fontSize: "clamp(14px, 3vw, 17px)", color: "var(--fg-2)", margin: "0 0 32px" }}>
          Let's find you the right support.
        </p>
        <button
          onClick={onStart}
          onMouseEnter={() => setStartHover(true)}
          onMouseLeave={() => setStartHover(false)}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            background: startHover ? "var(--uh-red-700)" : "var(--uh-red)",
            boxShadow: startHover ? "var(--shadow-brand)" : "none",
            color: "#fff",
            border: 0,
            padding: "14px 28px",
            borderRadius: 4,
            fontWeight: 700,
            fontSize: 15,
            cursor: "pointer",
            transition: "all 140ms",
            marginBottom: 18,
          }}
        >
          Get Started <Icon name="ArrowRight" size={16} strokeWidth={2.25} />
        </button>
        <button
          onClick={onSkip}
          style={{ display: "block", margin: "0 auto", background: "transparent", border: 0, color: "var(--fg-3)", fontSize: 13, cursor: "pointer", textDecoration: "underline", textUnderlineOffset: 3 }}
        >
          Skip — browse all resources
        </button>
      </div>
    </main>
  );
}

// ── Main IntakeFlow ───────────────────────────────────────────────────────────
export default function IntakeFlow() {
  const [step, setStep] = useState(0);
  const [track, setTrack] = useState<string | null>(null);
  const [answers, setAnswers] = useState<string[]>([]);
  const [direction, setDirection] = useState(1);
  const [showContact, setShowContact] = useState(false);

  const goto = (s: number) => {
    setDirection(s > step ? 1 : -1);
    setStep(s);
  };

  if (step === 0) {
    return (
      <Welcome
        onStart={() => goto(1)}
        onSkip={() => { window.location.href = "/rec-1"; }}
      />
    );
  }

  return (
    /* intake-shell handles max-width, margin, and responsive padding */
    <main className="intake-shell">
      <Progress step={step} total={3} />
      <div style={{ position: "relative", overflow: "hidden" }}>
        <div
          key={step}
          style={{
            willChange: "transform, opacity",
            animation: `${direction > 0 ? "slideInR" : "slideInL"} 360ms cubic-bezier(.16,1,.3,1)`,
          }}
        >
          {step === 1 && (
            <>
              <StepOne value={track} onSelect={(t) => { setTrack(t); setAnswers([]); }} />
              <Footer
                back={null}
                next={() => {
                  if (!track) return;
                  goto(track === "crisis" ? 3 : 2);
                }}
                nextDisabled={!track}
              />
            </>
          )}

          {step === 2 && track && track !== "crisis" && (
            <>
              <StepTwo
                track={track}
                answers={answers}
                onAnswer={(idx, val) => {
                  const next = [...answers];
                  next[idx] = val;
                  setAnswers(next);
                }}
              />
              <Footer
                back={() => goto(1)}
                next={() => goto(3)}
                nextDisabled={answers.filter(Boolean).length < (STEP2_QUESTIONS[track] || []).length}
              />
            </>
          )}

          {step === 3 && (
            <>
              <Results
                track={track!}
                answers={answers}
                onContact={() => setShowContact(true)}
              />
              <Footer
                back={() => goto(track === "crisis" ? 1 : 2)}
                next={null}
                restart={() => { setTrack(null); setAnswers([]); goto(1); }}
              />
            </>
          )}
        </div>
      </div>

      {showContact && <ContactModal onClose={() => setShowContact(false)} />}

      <div style={{ marginTop: 48, paddingTop: 20, borderTop: "1px solid var(--border)", textAlign: "center" }}>
        <Link
          href="/rec-1"
          style={{ fontSize: 13, color: "var(--fg-3)", textDecoration: "underline", textUnderlineOffset: 3 }}
        >
          Browse all resources instead
        </Link>
      </div>
    </main>
  );
}
