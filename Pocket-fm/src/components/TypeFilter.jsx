import React, { useState, useRef, useEffect } from "react";
import { getTypeColor, formatName } from "../utils/typeColors";
import "./TypeFilter.css";

export default function TypeFilter({ types, selected, onChange }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const color = selected ? getTypeColor(selected) : null;

  return (
    <div className="type-filter" ref={ref}>
      <button
        className={`type-btn ${selected ? "has-selection" : ""}`}
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-haspopup="listbox"
        style={
          selected
            ? {
                borderColor: color,
                color,
                background: `${color}22`
              }
            : {}
        }
      >
        {selected ? (
          <span className="type-dot" style={{ background: color }} />
        ) : (
          <svg
            className="type-chevron-icon"
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          >
            <polyline points="3 6 6 6 21 6" />
            <polyline points="3 12 9 12 21 12" />
            <polyline points="3 18 12 18 21 18" />
          </svg>
        )}
        <span>{selected ? formatName(selected) : "All Types"}</span>
        <svg
          className={`chevron ${open ? "open" : ""}`}
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      {open && (
        <div
          className="type-dropdown"
          role="listbox"
          aria-label="Filter by type"
        >
          <button
            className={`type-option ${!selected ? "selected" : ""}`}
            onClick={() => {
              onChange("");
              setOpen(false);
            }}
            role="option"
            aria-selected={!selected}
          >
            <span
              className="type-option-dot"
              style={{ background: "#555570" }}
            />
            All Types
          </button>
          {types.map((type) => (
            <button
              key={type}
              className={`type-option ${selected === type ? "selected" : ""}`}
              onClick={() => {
                onChange(type);
                setOpen(false);
              }}
              role="option"
              aria-selected={selected === type}
              style={
                selected === type
                  ? {
                      color: getTypeColor(type),
                      background: `${getTypeColor(type)}18`
                    }
                  : {}
              }
            >
              <span
                className="type-option-dot"
                style={{ background: getTypeColor(type) }}
              />
              {formatName(type)}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
