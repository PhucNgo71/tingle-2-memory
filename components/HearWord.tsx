"use client";
import { useState, type ReactNode } from "react";

let player: HTMLAudioElement | null = null;
const packs: Record<string, Promise<Record<string, string | string[]>>> = {};

/** A picture that says its word when it is tapped. */
export default function HearWord({ voice, label, className, playing, children }: { voice: string[]; label: string; className: string; playing: string; children: ReactNode }) {
  const [on, setOn] = useState(false);
  const say = async () => {
    const [file, key] = voice;
    player ??= new Audio();
    const audio = player;
    audio.onpause = null;
    audio.pause();
    // Starts the element inside the tap itself; the clip may arrive a moment later.
    audio.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQQAAACAgICA";
    audio.play().catch(() => {});
    setOn(true);
    try {
      const pack = await (packs[file] ??= fetch(file).then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.json(); }));
      const clip = pack[key];
      audio.src = `data:audio/mpeg;base64,${Array.isArray(clip) ? clip[0] : clip}`;
      audio.onended = audio.onpause = audio.onerror = () => setOn(false);
      await audio.play();
    } catch { delete packs[file]; setOn(false); }
  };
  return <button type="button" className={`${className} ${on ? playing : ""}`} aria-label={label} onClick={say}>{children}</button>;
}
