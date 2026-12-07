"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import styles from "./PageScene.module.css";

export function SceneVideo({ src, focalPoint }: { src: string; focalPoint: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const [eligible, setEligible] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(min-width: 768px) and (prefers-reduced-motion: no-preference)");
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const update = () => setEligible(query.matches && !connection?.saveData);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const player = video.current;
    if (!eligible || !player) return;
    const update = () => {
      if (paused || document.hidden) player.pause();
      else void player.play().catch(() => setPlaying(false));
    };
    update();
    document.addEventListener("visibilitychange", update);
    return () => document.removeEventListener("visibilitychange", update);
  }, [eligible, paused]);

  if (!eligible) return null;

  const controls = document.getElementById("scene-motion-controls");

  return (
    <>
      <video ref={video} src={src} muted loop playsInline preload="none" aria-hidden="true"
        className={styles.video} style={{ objectPosition: focalPoint, opacity: playing ? 1 : 0 }}
        onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)}
        onError={() => setEligible(false)} />
      {controls && createPortal(<button type="button" className={`${styles.motionControl} action-link action-link--primary type-action`}
        onClick={() => {
          if (playing) setPaused(true);
          else { setPaused(false); void video.current?.play().catch(() => setPlaying(false)); }
        }}>
        {playing ? "Pause background motion" : "Play background motion"}
      </button>, controls)}
    </>
  );
}
