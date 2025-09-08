"use client";

import { useState, useEffect, useRef } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

export default function Dropdown({
  options = [],
  selected,
  onSelect,
  placeholder = "Select...",
  width = "w-48", // customizable width
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (ref.current && !ref.current.contains(event.target)) {
        setOpen(false);
      }
    };

    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [open]);

  const handleSelect = (value) => {
    onSelect(value);
    setOpen(false);
  };

  const selectedOption = options.find((o) => o.value === selected);

  return (
    <div ref={ref} className="relative inline-block text-left select-none">
      {/* Button */}
      <button
        onClick={() => setOpen((prev) => !prev)}
        className={`flex items-center justify-between gap-2 px-4 py-2 ${width}
          bg-gray-100 rounded-3xl border border-gray-300 hover:bg-gray-200 
          text-gray-800 focus:outline-none transition`}
      >
        <span className="flex items-center gap-2">
          {selectedOption?.icon && <span>{selectedOption.icon}</span>}
          {selectedOption?.label || placeholder}
        </span>
        {open ? (
          <FaChevronUp className="text-gray-500" />
        ) : (
          <FaChevronDown className="text-gray-500" />
        )}
      </button>

      {/* Dropdown menu */}
      {open && (
        <div
          className={`absolute z-10 mt-2 ${width} bg-white border border-gray-200 rounded-2xl shadow-lg`}
        >
          {options.map((opt) => (
            <button
              key={opt.value}
              onClick={() => handleSelect(opt.value)}
              className={`flex items-center gap-2 w-full px-4 py-2 text-sm text-gray-700 
                hover:bg-gray-100 rounded-xl transition
                ${selected === opt.value ? "bg-gray-200 font-semibold" : ""}`}
            >
              {opt.icon && <span>{opt.icon}</span>}
              {opt.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
