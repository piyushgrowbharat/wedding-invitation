
"use client";

export default function Page4Ceremonies() {
  return (
    <section id="ceremonies-section">

      <div
        className="text-center reveal revealed"
        style={{ marginBottom: "3rem" }}
      >
        <span className="section-label">
          The Celebration Unfolds
        </span>

        <h2
          className="section-heading"
          style={{ color: "var(--terracotta)" }}
        >
          Sacred
          <br />
          Ceremonies
        </h2>

        <div className="ornament mt-4">

          <div className="ornament-line rev"></div>

          <svg
            width="12"
            height="12"
            fill="currentColor"
            viewBox="0 0 24 24"
            style={{ color: "var(--gold)" }}
          >
            <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z"></path>
          </svg>

          <div className="ornament-line"></div>

        </div>
      </div>

<div className="event-block reveal revealed">

  <div className="text-center mb-4">
    <p className="event-subtitle">07th May, 2026</p>
    <h3 className="event-title">Sangeet</h3>
  </div>

  <div className="event-video-wrap unlocked">
    <video autoPlay muted loop playsInline>
      <source
        src="https://pub-1953a6673e864f3488c645252f75de98.r2.dev/April/Tejaswini%20%26%20Sourabh/215.mp4"
        type="video/mp4"
      />
    </video>
  </div>

  <div className="event-venue-card reveal reveal-delay-1 revealed">

    <span className="event-venue-name">
      Venue: Woodrose Banquets and Hotel, Belagavi
    </span>

    <a
      className="event-dir-btn"
      href="https://maps.google.com/?q=Woodrose+Banquets+and+Hotel,+Belagavi"
      target="_blank"
      rel="noopener noreferrer"
    >
      View on Maps
    </a>

  </div>

</div>

<div className="event-sep reveal revealed">
  <div className="event-sep-line"></div>
  <div className="event-sep-dot"></div>
  <div className="event-sep-line"></div>
</div>

{/* MARRIAGE EVENT */}

<div className="event-block reveal revealed">

  <div className="text-center mb-4">
    <p className="event-subtitle">08th May, 2026</p>
    <h3 className="event-title">Marriage</h3>
  </div>

  <div className="event-video-wrap unlocked">
    <video autoPlay muted loop playsInline>
      <source
        src="https://pub-1953a6673e864f3488c645252f75de98.r2.dev/April/Tejaswini%20%26%20Sourabh/216.mp4"
        type="video/mp4"
      />
    </video>
  </div>

  <div className="event-venue-card reveal reveal-delay-1 revealed">

    <span className="event-venue-name">
      Venue: Woodrose Banquets and Hotel, Belagavi
    </span>

    <a
      className="event-dir-btn"
      href="https://maps.google.com/?q=Woodrose+Banquets+and+Hotel,+Belagavi"
      target="_blank"
      rel="noopener noreferrer"
    >
      View on Maps
    </a>

  </div>

</div>
<div className="event-sep reveal revealed">
  <div className="event-sep-line"></div>
  <div className="event-sep-dot"></div>
  <div className="event-sep-line"></div>
</div>

{/* RECEPTION EVENT */}

<div className="event-block reveal revealed">

  <div className="text-center mb-4">
    <p className="event-subtitle">10th May, 2026</p>
    <h3 className="event-title">Reception</h3>
  </div>

  <div className="event-video-wrap unlocked">
    <video autoPlay muted loop playsInline>
      <source
        src="https://pub-1953a6673e864f3488c645252f75de98.r2.dev/April/Tejaswini%20%26%20Sourabh/217.mp4"
        type="video/mp4"
      />
    </video>
  </div>

  <div className="event-venue-card reveal reveal-delay-1 revealed">

    <span className="event-venue-name">
      Venue: Mayur Belgaum Presidency Hotel &amp; Spa, Belagavi
    </span>

    <a
      className="event-dir-btn"
      href="https://maps.google.com/?q=Mayur+Belgaum+Presidency+Hotel+%26+Spa,+Belagavi"
      target="_blank"
      rel="noopener noreferrer"
    >
      View on Maps
    </a>

  </div>

</div>
<div className="event-sep reveal revealed">
  <div className="event-sep-line"></div>
  <div className="event-sep-dot"></div>
  <div className="event-sep-line"></div>
</div>
    </section>
  );
}
