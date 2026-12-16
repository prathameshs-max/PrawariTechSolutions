"use client";

import { useState } from "react";
import { spiceNFire } from "@/content/work";

export default function DemoLogins() {
  const [copied, setCopied] = useState("");
  const copy = async (v: string) => {
    try {
      await navigator.clipboard.writeText(v);
      setCopied(v);
      setTimeout(() => setCopied(""), 1600);
    } catch {
      /* clipboard blocked: the value is still visible to copy by hand */
    }
  };
  return (
    <details className="mt-6 rounded-xl border border-line p-4">
      <summary className="cursor-pointer font-semibold">Demo logins</summary>
      <table className="mt-3 w-full text-left text-[0.92rem]">
        <thead className="text-muted">
          <tr><th className="py-1.5 font-semibold">Role</th><th className="font-semibold">Username</th><th className="font-semibold">Password</th></tr>
        </thead>
        <tbody>
          {spiceNFire.logins.map((l) => (
            <tr key={l.user} className="border-t border-line">
              <td className="py-1.5">{l.role}</td>
              <td><button type="button" className="-mx-1.5 min-h-8 rounded px-1.5 font-mono hover:text-brand" onClick={() => copy(l.user)}>{l.user}</button></td>
              <td><button type="button" className="-mx-1.5 min-h-8 rounded px-1.5 font-mono hover:text-brand" onClick={() => copy(l.pass)}>{l.pass}</button></td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-3 text-[0.85rem] text-muted" aria-live="polite">
        {copied ? `Copied ${copied}` : "Sample data that resets regularly. Tap a username or password to copy it."}
      </p>
    </details>
  );
}
