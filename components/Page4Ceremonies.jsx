"use client";

import ScrollReveal from "./ScrollReveal";
import LazyVideo from "./LazyVideo";


const BASE =
  "https://pub-1953a6673e864f3488c645252f75de98.r2.dev/April/Tejaswini%20%26%20Sourabh/";

const events = [
  {
    date: "07th May, 2026",
    title: "Sangeet",
    video: "215.mp4",
    venue: "Woodrose Banquets and Hotel, Belagavi",
    map: "https://maps.google.com/?q=Woodrose+Banquets+and+Hotel,+Belagavi",
  },
  {
    date: "08th May, 2026",
    title: "Marriage",
    video: "216.mp4",
    venue: "Woodrose Banquets and Hotel, Belagavi",
    map: "https://maps.google.com/?q=Woodrose+Banquets+and+Hotel,+Belagavi",
  },
  {
    date: "10th May, 2026",
    title: "Reception",
    video: "217.mp4",
    venue: "Mayur Belgaum Presidency Hotel & Spa, Belagavi",
    map: "https://maps.google.com/?q=Mayur+Belgaum+Presidency+Hotel+%26+Spa,+Belagavi",
  },
];

export default function Page4Ceremonies() {
  return (
    <section id="ceremonies-section">

      <div className="text-center" style={{ marginBottom: "3rem" }}>
        <ScrollReveal animation="fadeUp">
          <span className="section-label">The Celebration Unfolds</span>
        </ScrollReveal>

        <ScrollReveal animation="fadeUp" delay={0.2}>
          <h2
            className="section-heading"
            style={{ color: "var(--terracotta)" }}
          >
            Sacred
            <br />
            Ceremonies
          </h2>
        </ScrollReveal>

        <ScrollReveal animation="zoom" delay={0.4}>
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
        </ScrollReveal>
      </div>

      {events.map((ev, i) => (
        <div key={ev.title}>
          <div className="event-block">

            <ScrollReveal animation="fadeUp">
              <div className="text-center mb-4">
                <p className="event-subtitle">{ev.date}</p>
                <h3 className="event-title">{ev.title}</h3>
              </div>
            </ScrollReveal>

            <ScrollReveal
              animation={i % 2 === 0 ? "fadeLeft" : "fadeRight"}
              delay={0.15}
            >
              <div className="event-video-wrap unlocked">
                <video autoPlay muted loop playsInline>
                  <source src={BASE + ev.video} type="video/mp4" />
                </video>
              </div>
            </ScrollReveal>

            <ScrollReveal animation="fadeUp" delay={0.2}>
              <div className="event-venue-card">
                <span className="event-venue-name">Venue: {ev.venue}</span>
                <a
                  className="event-dir-btn"
                  href={ev.map}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View on Maps
                </a>
              </div>
            </ScrollReveal>

          </div>

          <ScrollReveal animation="zoom">
            <div className="event-sep">
              <div className="event-sep-line"></div>
              <div className="event-sep-dot"></div>
              <div className="event-sep-line"></div>
            </div>
          </ScrollReveal>
        </div>
      ))}

    </section>
  );
}