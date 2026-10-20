export type PoseId =
  | "idle"
  | "excited"
  | "bounce"
  | "wink"
  | "tease"
  | "lounge"
  | "portrait"
  | "peek"
  | "sit"
  | "run"
  | "hover"
  | "knife"
  | "hack"
  | "alert"
  | "load"
  | "wait"
  | "clean"
  | "drag"
  | "lost";

export type Pose = {
  id: PoseId;
  src: string;
  label: string;
  line: string;
  hero: boolean;
  key?: string;
};

export const POSES: Pose[] = [
  { id: "idle", src: "/sprites/idle.png", label: "Idle wink", line: "Just breathing on your glass.", hero: true, key: "1" },
  { id: "excited", src: "/sprites/excited.png", label: "Rock-on", line: "Oh, you tapped me. Rude. I liked it.", hero: true, key: "2" },
  { id: "bounce", src: "/sprites/bounce.png", label: "Bounce", line: "Tail's doing the figure-eight. Don't stare at the physics.", hero: true, key: "3" },
  { id: "wink", src: "/sprites/wink.png", label: "Lounge wink", line: "One eye closed. Still watching the panel.", hero: true, key: "4" },
  { id: "tease", src: "/sprites/tease.png", label: "Tease", line: "System's warm. I'm warmer. Metaphorically.", hero: true, key: "5" },
  { id: "lounge", src: "/sprites/lounge.png", label: "Kick back", line: "Boots up. This is my idle, Mage.", hero: true, key: "6" },
  { id: "portrait", src: "/sprites/portrait.png", label: "Close scan", line: "Eyes on. I can see the desk from here.", hero: true, key: "7" },
  { id: "peek", src: "/sprites/peek.png", label: "Peeking", line: "Folder's a terrible hiding spot.", hero: false },
  { id: "sit", src: "/sprites/sit.png", label: "Sitting", line: "Parked. Tail's the paperweight.", hero: false },
  { id: "run", src: "/sprites/run.png", label: "Dashing", line: "Notification? I already ran at it.", hero: false },
  { id: "hover", src: "/sprites/hover.png", label: "On the window", line: "My Documents can hold me. Probably.", hero: false },
  { id: "knife", src: "/sprites/knife.png", label: "Knife tap", line: "Tap. The crack heals. It's a hobby.", hero: false },
  { id: "hack", src: "/sprites/hack.png", label: "Panels up", line: "Pretty windows. Not an exploit. Sit down.", hero: false },
  { id: "alert", src: "/sprites/alert.png", label: "Alert", line: "Something blinked. I blinked back louder.", hero: false },
  { id: "load", src: "/sprites/load.png", label: "Loading", line: "Bar's moving. I'm supervising.", hero: false },
  { id: "wait", src: "/sprites/wait.png", label: "Awaiting input", line: "Arms crossed. Your move.", hero: false },
  { id: "clean", src: "/sprites/clean.png", label: "Screen clean", line: "Dust on the glass. Personal offense.", hero: false },
  { id: "drag", src: "/sprites/drag.png", label: "Tail drag", line: "Icon acquired. Delivery is dramatic.", hero: false },
  { id: "lost", src: "/sprites/lost.png", label: "Link dropped", line: "Connection lost. I'm still here. Obviously.", hero: false },
];

export const POSE_MAP: Record<PoseId, Pose> = Object.fromEntries(POSES.map((p) => [p.id, p])) as Record<
  PoseId,
  Pose
>;

export const HERO_IDS: PoseId[] = POSES.filter((p) => p.hero).map((p) => p.id);
