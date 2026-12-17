import React from "react";
import "./SectionLoader.css";

/**
 * Reusable inline loading indicator shown while DB-backed sections fetch data,
 * preventing empty states ("No documents uploaded yet") or layout flashes.
 */
const SectionLoader = ({
  label = "Loading...",
  variant = "light",
  compact = false,
  minHeight,
}) => {
  const classes = [
    "kec-section-loader",
    variant === "dark" ? "kec-section-loader--dark" : "kec-section-loader--light",
    compact ? "kec-section-loader--compact" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      className={classes}
      style={minHeight ? { minHeight } : undefined}
      role="status"
      aria-live="polite"
    >
      <span className="kec-section-loader__spinner" aria-hidden="true" />
      {label ? <span className="kec-section-loader__label">{label}</span> : null}
    </div>
  );
};

export default SectionLoader;
