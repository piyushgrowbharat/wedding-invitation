
export default function HeroCard() {
  return (
    <section id="Hero">

      {/* Background Video - Outside White Card */}
      <video
        className="hero-background-video"
        autoPlay
        muted
        loop
        playsInline
      >
        <source
          src="https://pub-1953a6673e864f3488c645252f75de98.r2.dev/common-assets/Background.mp4"
          type="video/mp4"
        />
      </video>

      {/* White Card */}
      <div className="hero-card">

        <div className="card-corner tl"></div>
        <div className="card-corner tr"></div>
        <div className="card-corner bl"></div>
        <div className="card-corner br"></div>

        <img
          className="ganesh-icon"
          src="https://pub-1953a6673e864f3488c645252f75de98.r2.dev/Shriya%20%26%20Ashutosh/Vianyak%20png.png"
          alt="Shri Ganesh"
        />

        <p className="ganesh-mantra">
          वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ
          <br />
          निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा
        </p>

        <p className="blessings-text">
          With the blessings of the Almighty & our respected elders,
          <br />
          we joyfully request your gracious presence on the wedding celebration of
        </p>

        <div className="couple-block">
          <span className="couple-name shimmer-gold">
            Sourabh
          </span>

          <p className="family-line">
            Son of Mr. Kamlesh M Mehta & Mrs. Madhu Mehta
          </p>

          <p className="family-subline">
            (Grandson of Late Shri Motilalji Mehta & Late Smt. Jaywanti)
          </p>
        </div>

        <div className="ampersand-wrap">
          <div className="ampersand-line"></div>
          <span className="ampersand">&</span>
          <div className="ampersand-line"></div>
        </div>

        <div className="couple-block">
          <span className="couple-name shimmer-gold">
            Tejaswini
          </span>

          <p className="family-line">
            Daughter of Mr. Kedar M Ghasari & Mrs. Shaila
          </p>

          <p className="family-subline">
            (Granddaughter of Late Shri Marutirao Ghasari & Smt Chanda, Smt Ranjana)
          </p>
        </div>

      </div>
    </section>
  );
}
