
"use client";

export default function Pagefooter() {
  return (
    <section id="footer-section">

      {/* Thank You Message */}

      <div className="footer-thankyou reveal revealed">

        <span className="footer-thankyou-label">
          WITH LOVE & GRATITUDE
        </span>

        <h2 className="footer-thankyou-title">
          Thank You
        </h2>

        <p className="footer-thankyou-text">
          Your love, blessings and presence mean the
          world to us. Thank you for being a part of
          our beautiful journey and making our
          celebration even more special.
        </p>

        <span className="footer-blessing">
          We can't wait to celebrate with you!
        </span>

      </div>


      {/* Couple Names */}

      <div className="reveal revealed footer-names">

        <span className="footer-couple-name">
          Sourabh
          <br />

          <span className="footer-ampersand">
            &amp;
          </span>
<br />
          Tejaswini
        </span>

        <div className="footer-heart-divider">
          <div className="footer-divider-line"></div>
          <span>♥</span>
          <div className="footer-divider-line"></div>
        </div>

        <p className="footer-date-line">
          FOREVER BEGINS HERE
        </p>

      </div>


      {/* Website Credit */}

      <div className="footer-credit reveal revealed">
        MADE WITH <span className="footer-red-heart">♥</span> BY{" "}
        <a
          href="https://www.instagram.com/house_of_invitation_?igsh=azBiaXM4eWptZXp0"
          target="_blank"
          rel="noopener noreferrer"
        >
          HOUSE OF INVITATION
        </a>
      </div>

    </section>
  );
}
