
"use client";

export default function Page3Moments() {
  return (
    <section id="moments-section" className="py-20 px-6">

      <div className="text-center reveal revealed">

        <span className="section-label">
          A Glimpse of Us
        </span>

        <h2
          className="section-heading"
          style={{ color: "var(--terracotta)" }}
        >
          Our Beautiful
          <br />
          Moments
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


<div className="memories-frame reveal reveal-delay-2 revealed">
  <div className="memories-inner">
    <video
      autoPlay
      loop
      muted
      playsInline
    >
      <source
        src="https://pub-1953a6673e864f3488c645252f75de98.r2.dev/April/Tejaswini%20%26%20Sourabh/Tejaswini%20%26%20Sourabh%20%20Swiper%20video%20(1).mp4"
        type="video/mp4"
      />
    </video>
  </div>
</div>


<p className="text-center reveal reveal-delay-3 mt-8 revealed moments-caption">
  A moment captured in time, forever in our hearts
</p>

    </section>
  );
}
