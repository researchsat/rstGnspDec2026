"use client";

import { useState } from "react";

export function Accordion({
  items,
  defaultOpen = -1,
  name = "acc"
}: {
  items: { q: string; a: string }[];
  defaultOpen?: number;
  name?: string;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="acc">
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div className="acc-item" key={i} data-open={isOpen}>
            <button
              className="acc-q"
              aria-expanded={isOpen}
              aria-controls={name + "-p-" + i}
              onClick={() => setOpen(isOpen ? -1 : i)}
            >
              <span>{it.q}</span>
              <span className="acc-icon" aria-hidden="true" />
            </button>
            <div className="acc-a" id={name + "-p-" + i} role="region">
              <div className="acc-a-inner">
                <p>{it.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
