"use client";
import dynamic from "next/dynamic";
import { Component, useEffect, useState, type ReactNode } from "react";
const Scene = dynamic(() => import("./DistributedSystemsScene"), {
  ssr: false,
  loading: () => null,
});
class SceneBoundary extends Component<
  { children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}
export function HeroScene() {
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const timer = setTimeout(() => {
      if (!motion.matches) {
        const canvas = document.createElement("canvas");
        if (canvas.getContext("webgl2")) setReady(true);
      }
    }, 1600);
    const change = () => {
      const canvas = document.createElement("canvas");
      setReady(!motion.matches && !!canvas.getContext("webgl2"));
    };
    motion.addEventListener("change", change);
    return () => {
      clearTimeout(timer);
      motion.removeEventListener("change", change);
    };
  }, []);
  return (
    <div className="hero-visual">
      <div className="scene-grid" aria-hidden="true" />
      <div className="scene-fallback" aria-hidden="true">
        <svg viewBox="0 0 600 600">
          <defs>
            <radialGradient id="halo">
              <stop stopColor="#b9ed6b" stopOpacity=".15" />
              <stop offset="1" stopColor="#b9ed6b" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="300" cy="300" r="270" fill="url(#halo)" />
          <g fill="none" stroke="#c2f866">
            <ellipse
              cx="300"
              cy="300"
              rx="225"
              ry="85"
              opacity=".25"
              transform="rotate(-30 300 300)"
            />
            <ellipse
              cx="300"
              cy="300"
              rx="205"
              ry="80"
              opacity=".3"
              transform="rotate(45 300 300)"
            />
            <ellipse
              cx="300"
              cy="300"
              rx="170"
              ry="200"
              opacity=".15"
              transform="rotate(-25 300 300)"
            />
            <path
              d="M300 205 382 253 382 347 300 395 218 347 218 253Z M218 253 300 300 382 253 M300 300V395"
              strokeWidth="2"
              opacity=".75"
            />
          </g>
          {[
            [110, 250],
            [420, 150],
            [470, 350],
            [190, 440],
            [320, 100],
          ].map(([x, y]) => (
            <g key={x}>
              <path d={`M300 300L${x} ${y}`} stroke="#829c5c" opacity=".2" />
              <circle cx={x} cy={y} r="7" fill="#c2f866" />
            </g>
          ))}
        </svg>
      </div>
      {ready && (
        <SceneBoundary>
          <Scene paused={paused} />
        </SceneBoundary>
      )}
      <div className="scene-label label-service">
        <span />
        GO SERVICE
      </div>
      <div className="scene-label label-events">
        <span />
        EVENT STREAM
      </div>
      <div className="scene-label label-store">
        <span />
        PERSISTENCE
      </div>
      <div className="scene-caption">
        <span className="mono">DISTRIBUTED BY DESIGN</span>
        {ready ? (
          <button onClick={() => setPaused(!paused)} aria-pressed={paused}>
            {paused ? "Resume motion" : "Pause motion"}
          </button>
        ) : (
          <span className="mono">STATIC VIEW</span>
        )}
      </div>
    </div>
  );
}
