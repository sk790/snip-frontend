import { Scissors } from "lucide-react";

export const HeroSection = () => {
  return (
    <header className="hero-section">
      <h1 className="hero-title">
        <Scissors className="hero-icon" size={64} strokeWidth={2.5} />
        Snip<span className="text-gradient">URL</span>
      </h1>
      <p className="hero-subtitle">
        Say goodbye to long, messy URLs. <br />
        Create <span className="highlight-text">secure</span>,{" "}
        <span className="highlight-text">trackable</span>, and{" "}
        <span className="highlight-text">customizable</span> short links in
        seconds.
      </p>
    </header>
  );
};
