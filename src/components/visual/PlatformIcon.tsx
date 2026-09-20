import type { Platform } from "@/data/creators";

const paths: Record<Platform, string> = {
  instagram:
    "M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm5 3.5A4.5 4.5 0 1 1 7.5 12 4.5 4.5 0 0 1 12 7.5Zm0 2A2.5 2.5 0 1 0 14.5 12 2.5 2.5 0 0 0 12 9.5ZM17.8 6a1.2 1.2 0 1 1-1.2 1.2A1.2 1.2 0 0 1 17.8 6Z",
  tiktok:
    "M13.5 2h2.6a5.6 5.6 0 0 0 4.4 4.3v2.6a8.2 8.2 0 0 1-4.4-1.5v6.9a6.3 6.3 0 1 1-6.3-6.3c.3 0 .6 0 .9.1v2.7a3.6 3.6 0 1 0 2.8 3.5Z",
  youtube:
    "M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4a2.5 2.5 0 0 0-1.8 1.8A26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8ZM10 15V9l5.2 3Z",
  twitch:
    "M4 2h17v12.2L16.2 19H12l-3 3H6.8v-3H4Zm2 2v13h3v3l3-3h4.2L19 13.2V4Zm6 3h2v5h-2Zm5 0h2v5h-2Z",
  substack: "M3 3h18v2.7H3Zm0 5.1h18V21l-9-4.6L3 21Z",
};

export function PlatformIcon({ platform, className = "size-4" }: { platform: Platform; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden focusable="false">
      <path d={paths[platform]} fill="currentColor" />
    </svg>
  );
}

export const platformLabel: Record<Platform, string> = {
  instagram: "Instagram",
  tiktok: "TikTok",
  youtube: "YouTube",
  twitch: "Twitch",
  substack: "Substack",
};
