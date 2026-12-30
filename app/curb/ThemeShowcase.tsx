"use client";

import { useState, type CSSProperties } from "react";
import PhoneScreenshot from "./PhoneScreenshot";
import styles from "./curb-preview.module.css";

const themes = [
  { id: "red", name: "Red", accent: "#d93836", glow: "#e77a50" },
  { id: "ember", name: "Ember", accent: "#d65332", glow: "#d58235" },
  { id: "sunset", name: "Sunset", accent: "#aa75ca", glow: "#cc8cb0" },
  { id: "citrus", name: "Citrus", accent: "#81a62d", glow: "#bdc958" },
  { id: "forest", name: "Forest", accent: "#36875f", glow: "#5fa889" },
  { id: "coastal", name: "Coastal", accent: "#168f87", glow: "#60b2be" },
  { id: "cobalt", name: "Cobalt", accent: "#4979ee", glow: "#688fe1" },
  { id: "aurora", name: "Aurora", accent: "#7963e0", glow: "#9380df" },
  { id: "electric", name: "Electric", accent: "#cb4e9c", glow: "#a478d0" },
  { id: "rose", name: "Rose", accent: "#c85a91", glow: "#d59ebc" },
  { id: "linen", name: "Linen", accent: "#a19382", glow: "#c6b8a3" },
  { id: "graphite", name: "Graphite", accent: "#647c86", glow: "#869fa6" },
] as const;

export default function ThemeShowcase({ mode }: { mode: "light" | "dark" }) {
  const [themeId, setThemeId] = useState<string>("red");
  const [appearance, setAppearance] = useState<"light" | "dark" | null>(null);
  const theme = themes.find((item) => item.id === themeId)!;
  const previewMode = appearance ?? mode;

  return (
    <section
      id="themes"
      className={styles.themeDemo}
      aria-labelledby="themes-title"
      style={{ "--demo-accent": theme.accent } as CSSProperties}
    >
      <h2 id="themes-title">Make it <em>yours.</em></h2>
      <div className={styles.themeControls}>
        <div className={styles.themeSwatches} role="group" aria-label="App theme">
          {themes.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-label={item.name}
              aria-pressed={themeId === item.id}
              title={item.name}
              onClick={() => setThemeId(item.id)}
              style={{ "--swatch": item.accent } as CSSProperties}
            >
              <span aria-hidden="true">{themeId === item.id ? "✓" : ""}</span>
            </button>
          ))}
        </div>
        <p className={styles.themeName} aria-live="polite" aria-atomic="true">{theme.name}</p>
        <div className={styles.appearancePicker} role="group" aria-label="Preview appearance">
          {(["light", "dark"] as const).map((value) => (
            <button
              key={value}
              type="button"
              aria-pressed={previewMode === value}
              onClick={() => setAppearance(value)}
            >
              {value === "light" ? "Light" : "Dark"}
            </button>
          ))}
        </div>
      </div>
      <div className={styles.demoStage}>
        <div className={styles.demoGlows} aria-hidden="true">
          {themes.map((item) => (
            <span
              key={item.id}
              className={styles.demoGlow}
              data-active={themeId === item.id}
              style={{ backgroundImage: `radial-gradient(ellipse at center, ${item.glow}, transparent 68%)` }}
            />
          ))}
        </div>
        <div className={styles.demoPhones}>
          <PhoneScreenshot
            name="02-vehicle-overview"
            alt={`Curb vehicle details in the ${theme.name} theme, ${previewMode} mode`}
            mode={previewMode}
            theme={themeId}
            className={styles.demoPhone}
          />
          <PhoneScreenshot
            name="03-efficiency"
            alt={`Curb statistics in the ${theme.name} theme, ${previewMode} mode`}
            mode={previewMode}
            theme={themeId}
            className={styles.demoPhone}
          />
        </div>
      </div>
    </section>
  );
}
