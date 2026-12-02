
"use client";
import ScrollReveal from "./ScrollReveal";
import { useEffect, useRef, useState } from "react";

export default function Page2() {
  const canvasRefs = useRef([]);

  const [revealedCount, setRevealedCount] = useState(0);
  const [showSurprise, setShowSurprise] = useState(false);
  const [time, setTime] = useState({
    days: "00",
    hours: "00",
    mins: "00",
    secs: "00",
  });

  // =================================
  // 3 HEARTS SCRATCH LOGIC
  // =================================

  useEffect(() => {
    const cleanups = [];

    canvasRefs.current.forEach((canvas, index) => {
      if (!canvas) return;

      const ctx = canvas.getContext("2d", {
        willReadFrequently: true,
      });

      const width = 150;
      const height = 136;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = width * dpr;
      canvas.height = height * dpr;

      ctx.scale(dpr, dpr);

      // Heart Shape
      const heartPath = new Path2D();

      heartPath.moveTo(width / 2, height * 0.95);
      heartPath.bezierCurveTo(
        width * 0.38, height * 0.78,
        width * 0.02, height * 0.58,
        width * 0.02, height * 0.30
      );
      heartPath.bezierCurveTo(
        width * 0.02, height * 0.02,
        width * 0.38, height * 0.02,
        width / 2, height * 0.27
      );
      heartPath.bezierCurveTo(
        width * 0.62, height * 0.02,
        width * 0.98, height * 0.02,
        width * 0.98, height * 0.30
      );
      heartPath.bezierCurveTo(
        width * 0.98, height * 0.58,
        width * 0.62, height * 0.78,
        width / 2, height * 0.95
      );

      // Terracotta Scratch Layer
      ctx.save();
      ctx.clip(heartPath);

      const gradient = ctx.createLinearGradient(0, 0, 0, height);
      gradient.addColorStop(0, "#A94329");
      gradient.addColorStop(1, "#D4806A");

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      // Scratch Text
      ctx.fillStyle = "rgba(255,255,255,0.75)";
      ctx.font = "bold 12px Tenor Sans, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("SCRATCH", width / 2, height / 2 + 4);

      ctx.restore();

      // Original Heart Pixels Mask
      const originalPixels = ctx.getImageData(
        0, 0, canvas.width, canvas.height
      );

      const mask = [];

      for (let i = 3; i < originalPixels.data.length; i += 4) {
        mask.push(originalPixels.data[i] > 0);
      }

      let isDrawing = false;
      let revealed = false;

      function getPosition(e) {
        const rect = canvas.getBoundingClientRect();

        const point = e.touches ? e.touches[0] : e;

        return {
          x: (point.clientX - rect.left) * (width / rect.width),
          y: (point.clientY - rect.top) * (height / rect.height),
        };
      }

      function checkProgress() {
        if (revealed) return;

        const imageData = ctx.getImageData(
          0, 0, canvas.width, canvas.height
        );

        let transparentPixels = 0;
        let totalHeartPixels = 0;
        let pixelIndex = 0;

        for (let i = 3; i < imageData.data.length; i += 4) {
          if (mask[pixelIndex]) {
            totalHeartPixels++;

            if (imageData.data[i] < 128) {
              transparentPixels++;
            }
          }

          pixelIndex++;
        }

        const percentage =
          (transparentPixels / totalHeartPixels) * 100;

        // Original 45% reveal logic
        if (percentage > 45) {
          revealed = true;

          canvas.style.opacity = "0";

          setTimeout(() => {
            canvas.style.display = "none";
            setRevealedCount((previous) => {
              const next = previous + 1;

              if (next === 3) {
                setShowSurprise(true);
              }

              return next;
            });
          }, 1000);
        }
      }

      function scratch(e) {
        if (!isDrawing || revealed) return;

        if (e.cancelable && e.type.startsWith("touch")) {
          e.preventDefault();
        }

        const pos = getPosition(e);

        ctx.globalCompositeOperation = "destination-out";
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, width * 0.22, 0, Math.PI * 2);
        ctx.fill();

        if (Math.random() > 0.2) {
          checkProgress();
        }
      }

      function startScratch(e) {
        if (revealed) return;
        isDrawing = true;
        scratch(e);
      }

      function stopScratch() {
        isDrawing = false;
      }

      canvas.addEventListener("mousedown", startScratch);
      canvas.addEventListener("mousemove", scratch);
      window.addEventListener("mouseup", stopScratch);

      canvas.addEventListener("touchstart", startScratch, {
        passive: false,
      });

      canvas.addEventListener("touchmove", scratch, {
        passive: false,
      });

      window.addEventListener("touchend", stopScratch);

      cleanups.push(() => {
        canvas.removeEventListener("mousedown", startScratch);
        canvas.removeEventListener("mousemove", scratch);
        window.removeEventListener("mouseup", stopScratch);

        canvas.removeEventListener("touchstart", startScratch);
        canvas.removeEventListener("touchmove", scratch);
        window.removeEventListener("touchend", stopScratch);
      });
    });

    return () => {
      cleanups.forEach((cleanup) => cleanup());
    };
  }, []);

  // =================================
  // COUNTDOWN TIMER LOGIC
  // =================================

  useEffect(() => {
    if (!showSurprise) return;

    const weddingDate = new Date(
      "May 8, 2027 00:00:00"
    ).getTime();

    function updateTimer() {
      const now = Date.now();
      const distance = weddingDate - now;

      if (distance < 0) {
        setTime({
          days: "00",
          hours: "00",
          mins: "00",
          secs: "00",
        });
        return;
      }

      const days = Math.floor(
        distance / (1000 * 60 * 60 * 24)
      );

      const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) /
          (1000 * 60 * 60)
      );

      const minutes = Math.floor(
        (distance % (1000 * 60 * 60)) /
          (1000 * 60)
      );

      const seconds = Math.floor(
        (distance % (1000 * 60)) / 1000
      );

      setTime({
        days: String(days).padStart(2, "0"),
        hours: String(hours).padStart(2, "0"),
        mins: String(minutes).padStart(2, "0"),
        secs: String(seconds).padStart(2, "0"),
      });
    }

    updateTimer();

    const interval = setInterval(updateTimer, 1000);

    return () => clearInterval(interval);
  }, [showSurprise]);

  return (
    <section id="scratch-reveal-section">
      {/* Heading */}
      <div className="page2-heading text-center">

  <ScrollReveal animation="fadeUp">
    <span className="section-label">Save The Date</span>
  </ScrollReveal>

  <ScrollReveal animation="fadeUp" delay={0.2}>
    <h2 className="section-heading">
      Reveal Our
      <br />
      Big Day
    </h2>
  </ScrollReveal>

  <ScrollReveal animation="zoom" delay={0.4}>
    <p className="mt-4 page2-subtitle">Scratch the hearts to reveal</p>
  </ScrollReveal>

</div>

      {/* Three Scratch Hearts */}
      <div className="hearts-row reveal reveal-delay-2 revealed">

        {/* DAY */}
        <div className="heart-container">
          <div className="hidden-content">
            <span className="label">DAY</span>
            <span className="value">08</span>
          </div>

          <canvas
            ref={(el) => (canvasRefs.current[0] = el)}
            className="scratch-canvas"
          />
        </div>

        {/* MONTH */}
        <div className="heart-container">
          <div className="hidden-content">
            <span className="label">MONTH</span>
            <span className="value">May</span>
          </div>

          <canvas
            ref={(el) => (canvasRefs.current[1] = el)}
            className="scratch-canvas"
          />
        </div>

        {/* YEAR */}
        <div className="heart-container">
          <div className="hidden-content">
            <span className="label">YEAR</span>
            <span className="value">2027</span>
          </div>

          <canvas
            ref={(el) => (canvasRefs.current[2] = el)}
            className="scratch-canvas"
          />
        </div>

      </div>

      {/* Surprise Message */}
      <div className="surprise-section">

        <div
          className={`surprise-message ${
            showSurprise ? "revealed" : ""
          }`}
        >
          The start of a beautiful journey...
        </div>

        {/* Countdown */}
        <div
          className={`countdown-container ${
            showSurprise ? "revealed" : ""
          }`}
        >
          <div className="cd-item">
            <span>{time.days}</span>
            <small>Days</small>
          </div>

          <div className="cd-item">
            <span>{time.hours}</span>
            <small>Hrs</small>
          </div>

          <div className="cd-item">
            <span>{time.mins}</span>
            <small>Mins</small>
          </div>

          <div className="cd-item">
            <span>{time.secs}</span>
            <small>Secs</small>
          </div>
        </div>

      </div>

    </section>
  );
}
