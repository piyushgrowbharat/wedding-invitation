"use client";

import { useState } from "react";
import ScrollReveal from "./ScrollReveal";

export default function Page5RSVP() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    guess_emotional_first: "",
    wedding_mood: "",
    message: "",
    advice_for_forever: "",
  });

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    console.log("RSVP Form Data:", formData);

    alert("Thank you for sending your love!");
  }

  return (
    <section id="rsvp-section">

      {/* HEADING */}

      <div className="rsvp-heading text-center">
        <ScrollReveal animation="fadeUp">
          <span className="section-label">Join the Celebration</span>
        </ScrollReveal>

        <ScrollReveal animation="fadeUp" delay={0.2}>
          <h2
            className="section-heading"
            style={{ color: "var(--terracotta)" }}
          >
            Celebrate
            <br />
            With Us
          </h2>
        </ScrollReveal>

        <ScrollReveal animation="zoom" delay={0.4}>
          <p
            className="mt-4"
            style={{
              display: "block",
              fontSize: "12px",
              letterSpacing: "5px",
              textTransform: "uppercase",
              color: "var(--gold)",
              marginBottom: "2.5rem",
            }}
          >
            A few fun questions before the big day!
          </p>
        </ScrollReveal>
      </div>

      <form
        id="rsvp-form"
        className="rsvp-form"
        onSubmit={handleSubmit}
      >

        {/* GUEST DETAILS */}

        <ScrollReveal animation="fadeUp">
          <div className="form-card">
            <p className="form-card-title">Guest Details</p>

            <div className="field-group">
              <label className="field-label" htmlFor="f-name">
                Your Name
              </label>

              <input
                className="field-input"
                type="text"
                id="f-name"
                name="name"
                required
                placeholder="Full name"
                autoComplete="name"
                value={formData.name}
                onChange={handleChange}
              />
            </div>

            <div className="field-group" style={{ marginBottom: 0 }}>
              <label className="field-label" htmlFor="f-phone">
                Phone Number
              </label>

              <input
                className="field-input"
                type="tel"
                id="f-phone"
                name="phone"
                required
                placeholder="+91 00000 00000"
                autoComplete="tel"
                value={formData.phone}
                onChange={handleChange}
              />
            </div>
          </div>
        </ScrollReveal>

        {/* MAKE A GUESS */}

        <ScrollReveal animation="fadeUp">
          <div className="form-card" id="extra-cards">
            <p className="form-card-title">Make a Guess</p>
            <p className="form-card-subtitle">
              Who will get emotional first?
            </p>

            <div className="circle-select">
              {[
                { value: "Sourabh", label: "Sourabh" },
                { value: "Tejaswini", label: "Tejaswini" },
                { value: "Both", label: "Both" },
              ].map((option) => (
                <label className="circle-opt" key={option.value}>
                  <input
                    type="radio"
                    name="guess_emotional_first"
                    value={option.value}
                    checked={formData.guess_emotional_first === option.value}
                    onChange={handleChange}
                  />

                  <div className="circle-face">
                    {option.value[0]}
                  </div>

                  <span className="circle-opt-label">
                    {option.label}
                  </span>
                </label>
              ))}
            </div>

            <p className="guess-note">
              Reveal after the wedding 😉
            </p>
          </div>
        </ScrollReveal>

        {/* WEDDING MOOD */}

        <ScrollReveal animation="fadeUp">
          <div className="form-card" id="mood-card">
            <p className="form-card-title">Your Wedding Mood</p>
            <p className="form-card-subtitle">I'm coming for...</p>

            <div className="mood-grid">
              {[
                "The Food",
                "The Dance Floor",
                "The Love",
                "All of It",
              ].map((mood, index) => (
                <label className="mood-opt" key={mood}>
                  <input
                    type="radio"
                    name="wedding_mood"
                    value={mood}
                    checked={formData.wedding_mood === mood}
                    onChange={handleChange}
                  />

                  {[
                    "The Food 🍛",
                    "Dance Floor 💃",
                    "The Love ❤️",
                    "All of It ✨",
                  ][index]}
                </label>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* MESSAGE */}

        <ScrollReveal animation="fadeUp">
          <div className="form-card">
            <p className="form-card-title">Leave Us a Note</p>
            <p className="form-card-subtitle">
              Share a wish or memory.
            </p>

            <textarea
              className="text-area"
              name="message"
              rows={3}
              placeholder="Write something from the heart..."
              value={formData.message}
              onChange={handleChange}
            />

            <p className="form-note">
              🔥 This becomes a digital memory book.
            </p>
          </div>
        </ScrollReveal>

        {/* ADVICE */}

        <ScrollReveal animation="fadeUp">
          <div className="form-card">
            <p className="form-card-title">Words for Forever</p>
            <p className="form-card-subtitle">
              Advice for married life.
            </p>

            <textarea
              className="text-area"
              name="advice_for_forever"
              rows={3}
              placeholder="One piece of advice..."
              value={formData.advice_for_forever}
              onChange={handleChange}
            />
          </div>
        </ScrollReveal>

        {/* SUBMIT BUTTON */}

        <ScrollReveal animation="zoom">
          <div style={{ marginTop: "2rem" }}>
            <button type="submit" className="submit-btn" id="submit-btn">
              Send Love
            </button>
          </div>
        </ScrollReveal>

      </form>
    </section>
  );
}