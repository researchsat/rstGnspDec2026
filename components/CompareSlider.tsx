"use client";

import { useEffect, useRef, useState } from "react";
import { FigureNote } from "./FigureNote";

export function CompareSlider({ height }: { height?: string }) {
  const [pos, setPos] = useState(46);
  const ref = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const setFromEvent = (clientX: number) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const p = ((clientX - r.left) / r.width) * 100;
    setPos(Math.max(2, Math.min(98, p)));
  };

  useEffect(() => {
    const move = (e: MouseEvent | TouchEvent) => {
      if (!dragging.current) return;
      const x = "touches" in e ? e.touches[0].clientX : e.clientX;
      setFromEvent(x);
    };
    const up = () => {
      dragging.current = false;
    };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseup", up);
    window.addEventListener("touchmove", move, { passive: true });
    window.addEventListener("touchend", up);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseup", up);
      window.removeEventListener("touchmove", move);
      window.removeEventListener("touchend", up);
    };
  }, []);

  return (
    <figure className="figure" style={{ margin: 0 }}>
      <div
        className="compare"
        ref={ref}
        style={height ? { aspectRatio: height } : undefined}
        onMouseDown={(e) => {
          dragging.current = true;
          setFromEvent(e.clientX);
        }}
        onTouchStart={(e) => {
          dragging.current = true;
          setFromEvent(e.touches[0].clientX);
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/img/micrograph-ground.jpg"
          alt="Protein crystals grown in a laboratory on Earth: irregular, clustered, many different sizes."
          width={1000}
          height={1000}
          fetchPriority="high"
          decoding="async"
        />
        <div className="compare-after" style={{ clipPath: "inset(0 0 0 " + pos + "%)" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/img/micrograph-orbit.jpg"
            alt="Protein crystals grown in microgravity: uniform, evenly sized, well separated."
            width={1200}
            height={1200}
            fetchPriority="high"
            decoding="async"
          />
        </div>
        <div className="compare-line" style={{ left: pos + "%" }}>
          <div
            className="compare-knob"
            role="slider"
            aria-label="Drag to compare ground-grown and orbit-grown crystals"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(pos)}
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft") {
                setPos((p) => Math.max(2, p - 4));
                e.preventDefault();
              }
              if (e.key === "ArrowRight") {
                setPos((p) => Math.min(98, p + 4));
                e.preventDefault();
              }
            }}
          >
            <svg width="15" height="11" viewBox="0 0 15 11" aria-hidden="true">
              <path d="M4.5 1L1 5.5 4.5 10M10.5 1L14 5.5 10.5 10" stroke="currentColor" strokeWidth="1.2" fill="none" />
            </svg>
          </div>
        </div>
        <span className="compare-tag compare-tag--l">1 g · ground control</span>
        <span className="compare-tag compare-tag--r">µg · orbit</span>
      </div>
      <FigureNote num="Fig. 01">
        Same material, same scale, same analytics. Ground-grown crystals sort themselves by size; in orbit they do not.
        <span className="chip chip--ghost" style={{ marginLeft: "0.5rem" }}>Illustrative render</span>
      </FigureNote>
    </figure>
  );
}
