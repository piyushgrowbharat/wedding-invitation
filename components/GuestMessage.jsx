
"use client";

import { useSearchParams } from "next/navigation";

export default function GuestMessage() {
  const searchParams = useSearchParams();

  const guestName = searchParams.get("guest") || "Dear Guest";

  return (
    <section className="guest-message">
      <span>A PERSONAL INVITATION</span>

      <h2>Dear {guestName},</h2>

      <h3>You Are Specially Invited!</h3>

      <p>
        With immense joy, we invite you to celebrate
        the beautiful wedding of Sourabh & Tejaswini.
        Your presence will make our celebration
        even more special.
      </p>

      <h4>With Love,</h4>
      <p>The Mehta Family</p>
    </section>
  );
}
