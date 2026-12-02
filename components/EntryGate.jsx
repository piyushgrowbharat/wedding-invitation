"use client";

import { useState, useRef } from "react";

const ENTRY_VIDEO = "/videos/EntryGate_video.mp4";

export default function EntryGate({ onOpen, onStartMusic }) {
  const [opening, setOpening] = useState(false);
  const videoRef = useRef(null);

  const handleOpen = async () => {
    if (opening) return;
    setOpening(true);

    try {
      await videoRef.current?.play();
    } catch (error) {
      console.log("Entry video could not play:", error);
    }

    onStartMusic?.();

    // Video ni length mujab time rakho (ms)
    setTimeout(() => {
      onOpen?.();
    }, 5000);
  };

  return (
    <section className="entry-gate" onClick={handleOpen}>
      <video
        ref={videoRef}
        className="entry-gate-video"
        playsInline
        preload="auto"
      >
        {/* #t=0.001 thi first frame (envelope + seal) turant dekhay */}
        <source src={`${ENTRY_VIDEO}#t=0.001`} type="video/mp4" />
      </video>
    </section>
  );
}