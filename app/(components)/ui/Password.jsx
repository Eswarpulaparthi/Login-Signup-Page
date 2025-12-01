"use client";
import { useState } from "react";

export default function PasswordInput({ placeholder = "Password" }) {
  const [show, setShow] = useState(false);

  return (
    <div className="relative w-[310px] h-[52px] mt-[11px]">
      <input
        type={show ? "text" : "password"}
        placeholder={placeholder}
        className="
          font-semibold text-[15px] text-[var(--tx_color)] outline-[var(--outln)] outline-1 w-[310px] h-[52px] px-[32px] rounded-[12px] shadow-[var(--shaw)]
        "
      />

      <button
        type="button"
        onClick={() => setShow(!show)}
        className="absolute inset-y-0 right-6 flex items-center"
      >
        {show ? (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-6 h-6 text-gray-500"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="1.5"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.964-7.178z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
            />
          </svg>
        ) : (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-6 h-6 text-gray-500"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="1.5"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.42 7.244 19.5 12 19.5c.993 0 1.953-.138 2.86-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.08 10.065 7.5a10.62 10.62 0 01-1.28 2.68M6.228 6.228L3 3m3.228 3.228l14.142 14.142M9.878 9.878a3 3 0 104.244 4.244"
            />
          </svg>
        )}
      </button>
    </div>
  );
}
