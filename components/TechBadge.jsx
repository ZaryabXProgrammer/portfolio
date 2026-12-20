"use client";

import { motion } from "framer-motion";

function getTechIcon(name) {
  const key = name.toLowerCase();

  // Java (coffee cup)
  if (key === "java") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5">
        <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
        <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
        <line x1="6" y1="2" x2="6" y2="4" />
        <line x1="10" y1="2" x2="10" y2="4" />
        <line x1="14" y1="2" x2="14" y2="4" />
      </svg>
    );
  }

  // Spring Boot (leaf)
  if (key.includes("spring")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5">
        <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.5 10-10 10Z" />
        <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
      </svg>
    );
  }

  // Android
  if (key.includes("android")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5">
        <path d="M5 16v-3a7 7 0 0 1 14 0v3" />
        <path d="M4 16h16" />
        <line x1="8" y1="7" x2="6" y2="4" />
        <line x1="16" y1="7" x2="18" y2="4" />
        <circle cx="9.5" cy="12" r="0.8" fill="currentColor" />
        <circle cx="14.5" cy="12" r="0.8" fill="currentColor" />
      </svg>
    );
  }

  // Redis (cache layers)
  if (key.includes("redis")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5">
        <polygon points="12 2 2 7 12 12 22 7 12 2" />
        <polyline points="2 12 12 17 22 12" />
        <polyline points="2 17 12 22 22 17" />
      </svg>
    );
  }

  // Databases (Oracle DB, SQL, PostgreSQL, MongoDB)
  if (
    key.includes("oracle db") ||
    key.includes("sql") ||
    key.includes("mongo") ||
    key.includes("database")
  ) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5">
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M3 5v14a9 3 0 0 0 18 0V5" />
        <path d="M3 12a9 3 0 0 0 18 0" />
      </svg>
    );
  }

  // OBDX / Enterprise Banking
  if (key.includes("obdx") || key.includes("weblogic") || key.includes("oracle jet")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5">
        <line x1="3" y1="22" x2="21" y2="22" />
        <line x1="6" y1="18" x2="6" y2="11" />
        <line x1="10" y1="18" x2="10" y2="11" />
        <line x1="14" y1="18" x2="14" y2="11" />
        <line x1="18" y1="18" x2="18" y2="11" />
        <polygon points="12 2 20 7 4 7 12 2" />
      </svg>
    );
  }

  // REST APIs / Networking / HTTP / DNS / Swagger
  if (
    key.includes("api") ||
    key.includes("http") ||
    key.includes("tcp") ||
    key.includes("dns") ||
    key.includes("socket") ||
    key.includes("swagger")
  ) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5">
        <circle cx="12" cy="12" r="9" />
        <line x1="3.6" y1="9" x2="20.4" y2="9" />
        <line x1="3.6" y1="15" x2="20.4" y2="15" />
        <path d="M11.5 3a17 17 0 0 0 0 18" />
        <path d="M12.5 3a17 17 0 0 1 0 18" />
      </svg>
    );
  }

  // Security tools & concepts
  if (
    key.includes("security") ||
    key.includes("owasp") ||
    key.includes("burp") ||
    key.includes("wireshark") ||
    key.includes("nmap") ||
    key.includes("jadx") ||
    key.includes("rbac") ||
    key.includes("encryption")
  ) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
      </svg>
    );
  }

  // React / Next / Frontend
  if (key.includes("react") || key.includes("next") || key.includes("tailwind") || key.includes("knockout")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5">
        <circle cx="12" cy="12" r="2" />
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(30 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(-30 12 12)" />
      </svg>
    );
  }

  // Blockchain / Web3 / Solidity
  if (
    key.includes("solidity") ||
    key.includes("smart contract") ||
    key.includes("hardhat") ||
    key.includes("ethers") ||
    key.includes("web3")
  ) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
        <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
        <line x1="12" y1="22.08" x2="12" y2="12" />
      </svg>
    );
  }

  // Docker
  if (key.includes("docker")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5">
        <rect x="3" y="10" width="4" height="4" />
        <rect x="8" y="10" width="4" height="4" />
        <rect x="13" y="10" width="4" height="4" />
        <rect x="8" y="5" width="4" height="4" />
        <path d="M2 14h19a4 4 0 0 1-4 5H6a4 4 0 0 1-4-5Z" />
      </svg>
    );
  }

  // ML / Data / AI
  if (
    key.includes("scikit") ||
    key.includes("xgboost") ||
    key.includes("unsw") ||
    key.includes("data") ||
    key.includes("ai")
  ) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    );
  }

  // Stripe / Plaid
  if (key.includes("stripe") || key.includes("plaid")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5">
        <rect x="2" y="5" width="20" height="14" rx="2" />
        <line x1="2" y1="10" x2="22" y2="10" />
      </svg>
    );
  }

  // Default crisp code icon (JS, TS, Python, Node, Express, Nest, CSS)
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5">
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  );
}

export default function TechBadge({ name, size = "md" }) {
  const sizeClass =
    size === "sm"
      ? "px-2.5 py-1 text-xs gap-1.5"
      : "px-3.5 py-1.5 text-xs sm:text-[13px] gap-2";

  return (
    <motion.li
      whileHover={{ y: -2, scale: 1.03 }}
      transition={{ type: "spring", stiffness: 450, damping: 24 }}
      className={`group/badge inline-flex cursor-default items-center rounded-md border border-line bg-graphite/85 font-mono text-ink/85 transition-colors hover:border-lime-accent/55 hover:bg-charcoal hover:text-ink ${sizeClass}`}
    >
      <span
        aria-hidden="true"
        className="text-muted transition-transform duration-200 group-hover/badge:scale-110 group-hover/badge:text-lime-accent"
      >
        {getTechIcon(name)}
      </span>
      <span>{name}</span>
    </motion.li>
  );
}
