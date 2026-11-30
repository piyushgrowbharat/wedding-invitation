
"use client";

export default function Pagefooter() {
  return (
    <section id="footer-section">

      <div className="reveal revealed footer-names">
        <span className="footer-couple-name">
          Sourabh
          <br />

          <span className="footer-ampersand">&amp;</span>

          Tejaswini
        </span>

        <div className="footer-heart-divider">
          <div className="footer-divider-line"></div>
          <span>♥</span>
          <div className="footer-divider-line"></div>
        </div>
      </div>

      <div className="footer-credit reveal revealed">
        MADE WITH <span className="footer-red-heart">♥</span> BY{" "}
        <a
          href="https://www.instagram.com/house_of_invitation_?igsh=azBiaXM4eWptZXp0"
          target="_blank"
          rel="noopener"
        >
          HOUSE OF INVITATION
        </a>
      </div>

    </section>
  );
}
