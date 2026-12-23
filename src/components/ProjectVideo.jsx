import { useEffect, useRef, useState } from "react";
import { FaPause, FaPlay } from "react-icons/fa";
import { usePreferences } from "../context/preferences.js";

/** Vidéo muette du site. Démarre à l'écran, sauf si l'on préfère moins d'animations. */
export default function ProjectVideo({ project }) {
  const { t } = usePreferences();
  const video = useRef(null);
  const stoppedByUser = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const element = video.current;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) element.pause();
        // play() est refusé par certains navigateurs : le bouton prend le relais.
        else if (!stoppedByUser.current) element.play().catch(() => {});
      },
      { threshold: 0.35 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const toggle = () => {
    stoppedByUser.current = playing;
    if (playing) video.current.pause();
    else video.current.play().catch(() => {});
  };

  return (
    <div className="relative mt-12">
      <video
        ref={video}
        src={`/video/${project.id}.mp4`}
        poster={`/img/projets/${project.id}.webp`}
        width="1280"
        height="800"
        muted
        loop
        playsInline
        preload="none"
        aria-label={`${t.project.videoLabel} ${project.title}`}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="block h-auto w-full rounded-xl"
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? t.project.pause : t.project.play}
        className="absolute right-4 bottom-4 grid size-12 cursor-pointer place-items-center rounded-full bg-dark text-pale"
      >
        {playing ? <FaPause /> : <FaPlay className="translate-x-0.5" />}
      </button>
    </div>
  );
}
