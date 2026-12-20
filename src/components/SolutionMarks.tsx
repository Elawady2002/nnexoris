"use client";

/**
 * 8 bespoke, borderless, high-craft expressive brand/tech SVG marks for N NEXORIS solutions.
 * Designed with zero background box — crisp monochrome + soft electric-blue accent that illuminates on hover.
 */

export function FuelStationMark() {
  return (
    <svg viewBox="0 0 36 36" className="w-8 h-8" fill="none" aria-hidden="true">
      {/* Sleek Fuel Droplet + Wireless Telemetry Wave */}
      <path
        d="M15.5 5.5C15.5 5.5 7 15.2 7 21.5C7 26.2 10.8 30 15.5 30C20.2 30 24 26.2 24 21.5C24 15.2 15.5 5.5 15.5 5.5Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M11.5 22C11.5 24.2 13.3 26 15.5 26"
        stroke="var(--blue-bright)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Telemetry signal arcs */}
      <path
        d="M24.5 10.5C26.8 11.8 28.4 14.1 28.7 16.8"
        stroke="var(--blue-bright)"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        d="M26.5 6.5C30 8.4 32.4 11.9 32.8 16"
        stroke="var(--blue-bright)"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.55"
      />
    </svg>
  );
}

export function WorkflowAutomationMark() {
  return (
    <svg viewBox="0 0 36 36" className="w-8 h-8" fill="none" aria-hidden="true">
      {/* n8n / Make inspired connected automation nodes */}
      <circle cx="8" cy="18" r="3.5" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="27" cy="10" r="3.5" stroke="var(--blue-bright)" strokeWidth="1.8" />
      <circle cx="27" cy="26" r="3.5" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M11.5 18H16C18.2 18 19.5 16.6 19.5 14.5V13.5C19.5 11.4 20.8 10 23.5 10"
        stroke="var(--blue-bright)"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M16 18C18.2 18 19.5 19.4 19.5 21.5V22.5C19.5 24.6 20.8 26 23.5 26"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        opacity="0.7"
      />
    </svg>
  );
}

export function ErpIntegrationMark() {
  return (
    <svg viewBox="0 0 36 36" className="w-8 h-8" fill="none" aria-hidden="true">
      {/* Interlocking Enterprise ERP / API Rings (Odoo / API Hub vibe) */}
      <circle cx="13.5" cy="18" r="7.5" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="22.5" cy="18" r="7.5" stroke="var(--blue-bright)" strokeWidth="1.8" />
      <circle cx="18" cy="18" r="2.2" fill="var(--blue-bright)" />
    </svg>
  );
}

export function MobilePlatformsMark() {
  return (
    <svg viewBox="0 0 44 36" className="w-10 h-8" fill="none" aria-hidden="true">
      {/* Clean minimalist Apple + Android paired silhouette marks */}
      {/* Apple-inspired silhouette (left) */}
      <path
        d="M15.6 13.8C14.4 13.8 13.4 14.5 12.7 14.5C12 14.5 11 13.8 9.9 13.8C8 13.8 6.4 15.5 6.4 18.4C6.4 21.5 8.5 25.4 10.3 25.4C11.1 25.4 11.6 24.9 12.6 24.9C13.6 24.9 14 25.4 14.9 25.4C16.5 25.4 18.2 22.3 18.5 21.1C16.7 20.3 16.4 18 18.2 16.8C17.6 15.4 16.7 13.8 15.6 13.8Z"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinejoin="round"
      />
      <path
        d="M13 11.8C13.6 11 14 9.9 13.8 8.8C12.8 8.9 11.8 9.6 11.3 10.4C10.8 11.1 10.5 12.1 10.7 13.1C11.7 13.1 12.5 12.5 13 11.8Z"
        fill="currentColor"
      />
      {/* Android-inspired dome & antennae (right) */}
      <path
        d="M24.5 23.5H37.5C37.5 19.6 34.6 16.5 31 16.5C27.4 16.5 24.5 19.6 24.5 23.5Z"
        stroke="var(--blue-bright)"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path d="M27.8 17.2L26.2 14.3M34.2 17.2L35.8 14.3" stroke="var(--blue-bright)" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="28.7" cy="20.7" r="1" fill="var(--blue-bright)" />
      <circle cx="33.3" cy="20.7" r="1" fill="var(--blue-bright)" />
    </svg>
  );
}

export function WebPlatformsMark() {
  return (
    <svg viewBox="0 0 36 36" className="w-8 h-8" fill="none" aria-hidden="true">
      {/* Crisp React/Next-inspired geometric code brackets + orbital spark */}
      <path
        d="M12.5 12L6.5 18L12.5 24"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M23.5 12L29.5 18L23.5 24"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M20.5 9.5L15.5 26.5"
        stroke="var(--blue-bright)"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function EcommerceMark() {
  return (
    <svg viewBox="0 0 36 36" className="w-8 h-8" fill="none" aria-hidden="true">
      {/* Sleek Commerce Bag + Live Sync Arrow */}
      <path
        d="M9 13.5H27L25.5 28.5H10.5L9 13.5Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M13.5 13.5V11C13.5 8.5 15.5 6.5 18 6.5C20.5 6.5 22.5 8.5 22.5 11V13.5"
        stroke="var(--blue-bright)"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M15 21L17.2 23.2L21.5 18.8"
        stroke="var(--blue-bright)"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CloudSecurityMark() {
  return (
    <svg viewBox="0 0 36 36" className="w-8 h-8" fill="none" aria-hidden="true">
      {/* Cloud Infrastructure + Security Shield Core */}
      <path
        d="M10.5 26H25.5C28.5 26 31 23.6 31 20.7C31 18 28.9 15.7 26.2 15.5C25.3 11.4 21.7 8.5 17.5 8.5C12.7 8.5 8.8 12.2 8.5 16.9C6.5 17.6 5 19.5 5 21.8C5 24.1 7.4 26 10.5 26Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M18 14.5L22 16.2V19.6C22 21.8 20.3 23.6 18 24.3C15.7 23.6 14 21.8 14 19.6V16.2L18 14.5Z"
        stroke="var(--blue-bright)"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function NxsAiMark() {
  return (
    <svg viewBox="0 0 36 36" className="w-8 h-8" fill="none" aria-hidden="true">
      {/* Precision 4-point Neural AI Star + Satellite Spark */}
      <path
        d="M17 6C17.8 12.2 20.8 15.2 27 16C20.8 16.8 17.8 19.8 17 26C16.2 19.8 13.2 16.8 7 16C13.2 15.2 16.2 12.2 17 6Z"
        stroke="var(--blue-bright)"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M27.5 22C27.8 24.4 29 25.6 31.4 25.9C29 26.2 27.8 27.4 27.5 29.8C27.2 27.4 26 26.2 23.6 25.9C26 25.6 27.2 24.4 27.5 22Z"
        fill="currentColor"
      />
    </svg>
  );
}
