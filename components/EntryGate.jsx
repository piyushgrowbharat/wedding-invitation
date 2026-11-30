
"use client";

import { useState, useRef } from "react";

export default function EntryGate({ onOpen, onStartMusic }) {
  const [opening, setOpening] = useState(false);
   const videoRef = useRef(null);
 const handleOpen = async () => {
  if (opening) return;

  setOpening(true);

  // Play Entry Video only after user click
  try {
    await videoRef.current?.play();
  } catch (error) {
    console.log("Entry video could not play:", error);
  }

  // Start background music
  onStartMusic?.();

  setTimeout(() => {
    onOpen?.();
  }, 1800);
};

  return (
    <section
      className={`entry-gate ${opening ? "opening" : ""}`}
      onClick={handleOpen}
    >
      
<video
  ref={videoRef}

  className="entry-gate-video"
  loop
  playsInline
  preload="none"
>
  <source
    src="https://pub-1953a6673e864f3488c645252f75de98.r2.dev/April/Tejaswini%20%26%20Sourabh/Entry%20Video%20Best%20Wedding%20Invite%20(24).mp4"
    type="video/mp4"
  />
</video>


      <div className="entry-overlay"></div>

      <div className="entry-content">
        <p className="entry-tap-text">✦</p>

        <h2 className="entry-instruction">
          Tap the Invite to Open
        </h2>

        <p className="entry-subtitle">
          A beautiful celebration awaits you
        </p>
      </div>

      <div className="entry-light"></div>
    </section>
  );
}
