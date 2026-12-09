"use client";

import { useState } from "react";
import { FaBuildingColumns, FaCheck, FaRegCopy } from "react-icons/fa6";
import PaymentInstructions from "./PaymentInstructions";

const cityscapersBanks = [
  {
    sl: "01",
    bank: "Sonali Bank PLC",
    branch: "Nagar Bhaban Branch, Dhaka",
    accountName: "Anondo Cityscapers Ltd.",
    accountNo: "1623803000066",
    swift: "BSONBDDH",
    routing: "200274573",
  },
  {
    sl: "02",
    bank: "Janata Bank PLC",
    branch: "Nagar Bhaban Branch, Dhaka",
    accountName: "Anondo Cityscapers Ltd.",
    accountNo: "0100281648840",
    swift: "JANBBDDHKRN",
    routing: "135274572",
  },
];

const paymentChecks = [
  "Use approved company bank accounts only",
  "Mention full name, member number, and project name",
  "Preserve the deposit slip or transfer receipt",
];

export default function PaymentInfo() {
  const [copied, setCopied] = useState("");

  const handleCopy = async (text) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      await navigator.clipboard.writeText(text);
    }

    setCopied(text);
    setTimeout(() => setCopied(""), 1500);
  };

  return (
    <section className="bg-off_white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
          <div className="min-w-0">
            <span className="inline-flex items-center gap-2 rounded-lg border border-border_color bg-white px-4 py-3 text-xs font-bold uppercase tracking-[0.22em] text-primary shadow-soft">
              <FaBuildingColumns className="text-secondary" />
              Payment Procedures
            </span>

          </div>

        </div>


        <PaymentInstructions />
      </div>
    </section>
  );
}

function InfoRow({ label, value }) {
  return (
    <div className="rounded-lg border border-border_color bg-off_white px-4 py-3">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-secondary">
        {label}
      </p>
      <p className="mt-1 break-words text-sm font-semibold text-primary">
        {value}
      </p>
    </div>
  );
}

function CopyRow({ label, value, copied, onCopy }) {
  const isCopied = copied === value;

  return (
    <div className="flex items-center justify-between gap-4 rounded-lg border border-border_color bg-off_white px-4 py-3">
      <div className="min-w-0">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-secondary">
          {label}
        </p>
        <p className="mt-1 break-words text-sm font-semibold text-primary">
          {value}
        </p>
      </div>

      <button
        type="button"
        onClick={() => onCopy(value)}
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-primary/20 bg-white text-primary transition hover:bg-primary hover:text-white"
        aria-label={`Copy ${label}`}
      >
        {isCopied ? <FaCheck /> : <FaRegCopy />}
      </button>
    </div>
  );
}
