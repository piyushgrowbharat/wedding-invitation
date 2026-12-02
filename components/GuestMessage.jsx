"use client";

import { useSearchParams } from "next/navigation";
import ScrollReveal from "./ScrollReveal";

export default function GuestMessage() {
  const searchParams = useSearchParams();
  const guestName = searchParams.get("guest") || "Dear Guest";

  return (
    <section className="guest-message">
      <ScrollReveal animation="fadeDown">
        <span>A PERSONAL INVITATION</span>
      </ScrollReveal>

      <ScrollReveal animation="fadeUp" delay={0.15}>
        <h2>Dear {guestName},</h2>
      </ScrollReveal>

      <ScrollReveal animation="zoom" delay={0.3}>
        <h3>You Are Specially Invited!</h3>
      </ScrollReveal>

      <ScrollReveal animation="fadeUp" delay={0.45}>
        <p>
          With immense joy, we invite you to celebrate
          the beautiful wedding of Sourabh & Tejaswini.
          Your presence will make our celebration
          even more special.
        </p>
      </ScrollReveal>

      <ScrollReveal animation="fadeUp" delay={0.6}>
        <h4>With Love,</h4>
        <p>The Mehta Family</p>
      </ScrollReveal>
    </section>
  );
}