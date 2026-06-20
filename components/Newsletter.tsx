"use client";

import { useState } from "react";
import { newsletter } from "@/content/blog";
import { Button } from "./ui/Button";

/** Newsletter strip. Submit is stubbed pending CRM / email provider wiring. */
export function Newsletter() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    // TODO: connect to email provider / WP newsletter integration.
    console.log("[newsletter] subscribe (stubbed):", email);
    setDone(true);
  }

  return (
    <div className="relative overflow-hidden rounded-card bg-navy-deep p-8 sm:p-12">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-20 h-80 w-80 rounded-full"
        style={{
          background:
            "radial-gradient(closest-side, rgba(245,166,35,0.35), rgba(245,166,35,0) 70%)",
        }}
      />
      <div className="relative grid items-center gap-8 lg:grid-cols-2">
        <div>
          <span className="accent-line mb-4" aria-hidden="true" />
          <h2 className="text-2xl font-extrabold text-white sm:text-3xl">{newsletter.title}</h2>
          <p className="mt-3 max-w-md text-body text-white/80">{newsletter.body}</p>
        </div>
        {done ? (
          <p className="text-lg font-semibold text-white lg:text-right">
            Thanks for subscribing! Check your inbox to confirm.
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={newsletter.placeholder}
              className="w-full rounded-card border border-white/20 bg-white/10 px-4 py-3.5 text-[15px] text-white outline-none placeholder:text-white/50 focus:border-solar-amber"
            />
            <Button type="submit" variant="primary" size="lg" className="sm:flex-none">
              {newsletter.cta}
            </Button>
          </form>
        )}
      </div>
    </div>
  );
}
