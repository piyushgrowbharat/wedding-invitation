
"use client";

export default function AudioButton({ isPlaying, onToggle }) {
  return (
    <button
      id="audio-btn"
      className="audio-btn"
      onClick={onToggle}
      title="Toggle music"
      aria-label="Toggle background music"
    >
      {isPlaying ? (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M11 5L6 9H2v6h4l5 4V5zM19.07 4.93a10 10 0 010 14.14M15.54 8.46a5 5 0 010 7.07"
          />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M11 5L6 9H2v6h4l5 4V5zM23 9l-6 6M17 9l6 6"
          />
        </svg>
      )}
    </button>
  );
}
