"use client";

import { useEffect } from "react";

// Beautiful 4K nature relaxation video - mountains, sunrise, peaceful
// Using a known peaceful nature video from YouTube
// Stunning 4K nature - Swiss Alps sunrise, peaceful mountains
const YOUTUBE_VIDEO_ID = "BHACKCNDMW8";

export default function ZenPage() {
  useEffect(() => {
    // Hide any overflow on body when this page is mounted
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <div className="fixed inset-0 z-[9999] bg-black">
      {/* Fullscreen YouTube embed with autoplay */}
      <iframe
        src={`https://www.youtube.com/embed/${YOUTUBE_VIDEO_ID}?autoplay=1&mute=1&loop=1&playlist=${YOUTUBE_VIDEO_ID}&controls=0&showinfo=0&rel=0&modestbranding=1&iv_load_policy=3&disablekb=1`}
        className="absolute inset-0 w-full h-full"
        style={{ border: "none" }}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />

      {/* Subtle exit hint */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/30 text-sm font-light tracking-wider">
        Press ESC or click anywhere to exit
      </div>

      {/* Clickable overlay to exit */}
      <div
        className="absolute inset-0 cursor-pointer z-10"
        onClick={() => window.history.back()}
        onKeyDown={(e) => e.key === "Escape" && window.history.back()}
        tabIndex={0}
      />
    </div>
  );
}
