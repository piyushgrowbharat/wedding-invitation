"use client";

import { Shirt, CarFront, MapPin, Camera } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const tips = [
  {
    icon: <Shirt />,
    title: "Dress Code",
    description:
      "Dress up in your elegant traditional outfits and be part of our beautiful celebration.",
    detail: "Traditional & Ethnic Wear",
  },
  {
    icon: <CarFront />,
    title: "Parking",
    description:
      "Parking facilities will be available at the wedding venue for your convenience.",
    detail: "Parking Available",
  },
  {
    icon: <MapPin />,
    title: "Venue Guidelines",
    description:
      "Please arrive a little early to enjoy every special moment of the celebration.",
    detail: "Arrive on Time",
  },
  {
    icon: <Camera />,
    title: "Capture Memories",
    description:
      "Feel free to capture beautiful moments and make unforgettable memories with us.",
    detail: "Smile & Celebrate",
  },
];

export default function ThingsToKnow() {
  return (
    <section className="things-section" id="things-to-know">

      <div className="things-heading">
        <ScrollReveal animation="fadeDown">
          <span className="things-label">A LITTLE NOTE</span>
        </ScrollReveal>

        <ScrollReveal animation="fadeUp" delay={0.15}>
          <h2>Things to Know</h2>
        </ScrollReveal>

        <ScrollReveal animation="fadeUp" delay={0.3}>
          <p>
            A few little details to make your celebration
            experience even more special.
          </p>
        </ScrollReveal>
      </div>

      <div className="things-grid">
        {tips.map((tip, index) => (
          <ScrollReveal
            key={index}
            animation="zoom"
            delay={(index % 2) * 0.15}
          >
            <div className="things-card">
              <div className="things-icon">{tip.icon}</div>
              <h3>{tip.title}</h3>
              <p>{tip.description}</p>
              <span className="things-detail">{tip.detail}</span>
            </div>
          </ScrollReveal>
        ))}
      </div>

    </section>
  );
}