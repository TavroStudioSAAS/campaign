import React, { useEffect, useRef } from "react";
import "plyr/dist/plyr.css";
import { track } from "./tracking";

interface PlyrYoutubePlayerProps {
  videoId: string;
  title?: string;
}

export default function PlyrYoutubePlayer({
  videoId,
  title = "Free Odia AI Workshop",
}: PlyrYoutubePlayerProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let playerInstance: { destroy: () => void } | null = null;
    let mounted = true;

    import("plyr").then(({ default: Plyr }) => {
      if (!mounted || !containerRef.current) return;
      const plyr = new Plyr(containerRef.current, {
        ratio: "16:9",
        controls: [
          "play-large",
          "play",
          "progress",
          "current-time",
          "mute",
          "volume",
          "settings",
          "pip",
          "fullscreen",
        ],
        youtube: {
          noCookie: true,
          rel: 0,
          modestbranding: 1,
          enablejsapi: 1,
          origin: window.location.origin,
        },
        storage: { enabled: true, key: `plyr:${videoId}` },
      });
      let started = false;
      let completed = false;
      const sentMilestones = new Set<number>();
      const duration = () => plyr.duration || 0;
      plyr.on("play", () => {
        if (!started) {
          started = true;
          track("youtube_workshop_play", { video_id: videoId, video_title: title });
        }
      });
      plyr.on("timeupdate", () => {
        const total = duration();
        if (!total) return;
        const percent = Math.floor((plyr.currentTime / total) * 100);
        [10, 25, 50, 75, 90].forEach(mark => {
          if (percent >= mark && !sentMilestones.has(mark)) {
            sentMilestones.add(mark);
            track("workshop_video_progress", { video_id: videoId, percent: mark });
          }
        });
        if (plyr.currentTime >= 600 && !sentMilestones.has(600)) {
          sentMilestones.add(600);
          track("workshop_video_10_minute", { video_id: videoId, current_time: Math.floor(plyr.currentTime) });
        }
      });
      plyr.on("ended", () => {
        if (completed) return;
        completed = true;
        track("workshop_video_complete", { video_id: videoId });
      });
      playerInstance = plyr;
    }).catch(() => {});

    return () => {
      mounted = false;
      playerInstance?.destroy();
    };
  }, [videoId, title]);

  return (
    <div className="plyr-brand-wrap overflow-hidden rounded-[1.4rem] bg-black shadow-2xl">
      <div
        ref={containerRef}
        data-plyr-provider="youtube"
        data-plyr-embed-id={videoId}
        aria-label={title}
      />
    </div>
  );
}
