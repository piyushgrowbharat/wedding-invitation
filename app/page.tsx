
"use client";

import { useState, useRef } from "react";

import EntryGate from "@/components/EntryGate";
import Page1Cover from "@/components/page1Cover";
import Page2 from "@/components/Page2";
import Page3Moment from "@/components/page3Moment";
import Page4Ceremonies from "@/components/Page4Ceremonies";
import Page5RSVP from "@/components/Page5RSVP";
import Pagefooter from "@/components/Pagefooter";
import PetalsAnimation from "@/components/patelsAnimation";
import AudioButton from "@/components/AudioButton";
import GuestMessage from "@/components/GuestMessage"
import ThingsToKnow from "@/components/ThingsToKnow";

export default function Home() {
  const [isOpened, setIsOpened] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Start music when Entry Gate is clicked
  const startMusic = async () => {
    try {
      if (audioRef.current) {
        await audioRef.current.play();
        setIsPlaying(true);
      }
    } catch (error) {
      console.log("Music could not start:", error);
    }
  };

  // Music ON / OFF button
  const toggleMusic = async () => {
    if (!audioRef.current) return;

    if (audioRef.current.paused) {
      try {
        await audioRef.current.play();
        setIsPlaying(true);
      } catch (error) {
        console.log("Music could not play:", error);
      }
    } else {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  };

  return (
    <main>

      {/* One Audio Element for Entire Website */}
      <audio ref={audioRef} loop preload="none">
        <source
          src="https://pub-1953a6673e864f3488c645252f75de98.r2.dev/Ashish%20%26%20Ayushi/Jashn-E-Bahaaraa%20(Instrumental%20-%20Flute)%20%5B-2w18bd-ZQ4%5D.mp3"
          type="audio/mpeg"
        />
      </audio>

      {/* Entry Gate */}
      {!isOpened ? (
        <EntryGate
          onStartMusic={startMusic}
          onOpen={() => setIsOpened(true)}
        />
      ) : (
        <>
          <PetalsAnimation />

          <Page1Cover />
          <Page2 />
          <Page3Moment />
          <Page4Ceremonies />
          < GuestMessage />
            <ThingsToKnow />
          <Page5RSVP />
        
          <Pagefooter />

          <AudioButton
            isPlaying={isPlaying}
            onToggle={toggleMusic}
          />
        </>
      )}

    </main>
  );
}
