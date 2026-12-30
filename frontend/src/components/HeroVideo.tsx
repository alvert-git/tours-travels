import { Pause, Play } from "lucide-react";
import { useRef, useState } from "react";

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function HeroVideo() {
  const video = useRef<HTMLVideoElement>(null);
  const [autoPlay] = useState(() => !prefersReducedMotion());
  const [playing, setPlaying] = useState(false);

  function toggle() {
    if (!video.current) return;
    if (video.current.paused) {
      // A blocked play() leaves the poster showing, which is a fine fallback.
      video.current.play().catch(() => setPlaying(false));
    } else {
      video.current.pause();
    }
  }

  return (
    <>
      <video
        ref={video}
        className="hero-video"
        src="/video/nepalMP4.mp4"
        poster="/images/hero-poster.jpg"
        autoPlay={autoPlay}
        preload={autoPlay ? "auto" : "none"}
        muted
        loop
        playsInline
        disablePictureInPicture
        aria-hidden
        tabIndex={-1}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button
        type="button"
        className="video-toggle"
        aria-label={playing ? "Pause background video" : "Play background video"}
        onClick={toggle}
      >
        {playing ? <Pause aria-hidden /> : <Play aria-hidden />}
      </button>
    </>
  );
}
