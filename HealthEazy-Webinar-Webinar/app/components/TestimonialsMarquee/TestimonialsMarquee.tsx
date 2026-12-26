"use client";

import React, { useState, useRef } from "react";
import styles from "./TestimonialsMarquee.module.css";

// Sample Data (Mixing Videos and Audios)
const row1Data = [
  { id: 1, type: "video", name: "Suresh K.", role: "Patient", src: "https://www.w3schools.com/html/mov_bbb.mp4" },
  { id: 2, type: "audio", name: "Priya M.", role: "Teacher", src: "audio1.mp3" },
  { id: 3, type: "video", name: "Ramesh T.", role: "Businessman", src: "https://www.w3schools.com/html/mov_bbb.mp4" },
  { id: 4, type: "audio", name: "Karthik R.", role: "Engineer", src: "audio2.mp3" },
];

const row2Data = [
  { id: 5, type: "audio", name: "Anitha S.", role: "Homemaker", src: "audio3.mp3" },
  { id: 6, type: "video", name: "Vikram P.", role: "IT Professional", src: "https://www.w3schools.com/html/mov_bbb.mp4" },
  { id: 7, type: "audio", name: "Meena D.", role: "Doctor", src: "audio4.mp3" },
  { id: 8, type: "video", name: "Arjun V.", role: "Student", src: "https://www.w3schools.com/html/mov_bbb.mp4" },
];

interface TestimonialItem {
  id: number;
  type: string;
  name: string;
  role: string;
  src: string;
}

const TestimonialsMarquee = () => {
  // Global state to pause marquee when an audio is playing
  const [playingAudioId, setPlayingAudioId] = useState<number | null>(null);
  const audioRefs = useRef<{ [key: number]: HTMLAudioElement | null }>({});

  const handleAudioPlay = (id: number) => {
    // If clicking the currently playing audio, pause it
    if (playingAudioId === id) {
      audioRefs.current[id]?.pause();
      setPlayingAudioId(null);
    } else {
      // Pause any previously playing audio
      if (playingAudioId !== null && audioRefs.current[playingAudioId]) {
        audioRefs.current[playingAudioId]?.pause();
      }
      // Play new audio
      audioRefs.current[id]?.play();
      setPlayingAudioId(id);
    }
  };

  const TestimonialCard = ({ item }: { item: TestimonialItem }) => {
    const isPlaying = playingAudioId === item.id;

    if (item.type === "video") {
      return (
        <div className={styles.card}>
          <div className={styles.videoWrapper}>
            {/* autoPlay, muted, loop allows the video to play silently in background */}
            <video 
              src={item.src} 
              autoPlay 
              muted 
              loop 
              playsInline
              className={styles.videoElement} 
            />
          </div>
          <div className={styles.userInfo}>
            <div className={styles.avatar}>{item.name.charAt(0)}</div>
            <div className={styles.textData}>
              <h4>{item.name}</h4>
              <p>{item.role}</p>
            </div>
          </div>
        </div>
      );
    }

    // Audio Card Layout
    return (
      <div className={`${styles.card} ${styles.audioCard}`}>
        <div className={styles.audioContent}>
          <button 
            className={styles.playBtn} 
            onClick={() => handleAudioPlay(item.id)}
          >
            {isPlaying ? "⏸" : "▶"}
          </button>
          <div className={`${styles.waveGraphic} ${isPlaying ? styles.playing : ""}`}></div>
          {/* Hidden HTML5 Audio Element */}
          <audio 
            ref={(el) => { audioRefs.current[item.id] = el; }} 
            src={item.src} 
            onEnded={() => setPlayingAudioId(null)}
          />
        </div>
        <div className={styles.userInfo}>
          <div className={styles.avatar}>{item.name.charAt(0)}</div>
          <div className={styles.textData}>
            <h4>{item.name}</h4>
            <p>Voice Note • {item.role}</p>
          </div>
        </div>
      </div>
    );
  };

  // Helper to render a track twice for infinite scroll seamless effect
  const renderTrack = (dataArray: TestimonialItem[], isReverse = false) => {
    const pauseClass = playingAudioId ? styles.paused : "";
    const reverseClass = isReverse ? styles.reverse : "";
    
    return (
      <div className={styles.marqueeContainer}>
        {/* First set of items */}
        <div className={`${styles.marqueeTrack} ${pauseClass} ${reverseClass}`}>
          {dataArray.map((item, index) => <TestimonialCard key={`a-${index}`} item={item} />)}
        </div>
        {/* Second identical set of items to loop seamlessly */}
        <div className={`${styles.marqueeTrack} ${pauseClass} ${reverseClass}`}>
          {dataArray.map((item, index) => <TestimonialCard key={`b-${index}`} item={item} />)}
        </div>
      </div>
    );
  };

  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <h2 className={styles.title}>Real People. Real Results.</h2>
      </div>

      {/* Row 1: Moves Left */}
      {renderTrack(row1Data, false)}

      {/* Row 2: Moves Right */}
      {renderTrack(row2Data, true)}
      
    </section>
  );
};

export default TestimonialsMarquee;