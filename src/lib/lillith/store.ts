import { create } from "zustand";
import type { PoseId } from "./poses";

export type Role = "mage" | "lillith" | "system";

export type ChatMsg = {
  id: string;
  role: Role;
  text: string;
  ts: number;
};

export type LogTone = "info" | "ok" | "warn";

export type LogItem = {
  id: string;
  text: string;
  tone: LogTone;
  ts: number;
};

export type DeskFile = {
  id: string;
  name: string;
  kind: "doc" | "img" | "sheet" | "audio" | "log";
  folder: string;
};

export type Status = "idle" | "thinking" | "working" | "warning";

type Persisted = {
  avatar: { x: number; y: number };
  scale: number;
  voice: boolean;
  consoleOpen: boolean;
};

const PERSIST_KEY = "lillith-garuda-v1";

const seedFiles: DeskFile[] = [
  { id: "f1", name: "rite-notes.md", kind: "doc", folder: "Desktop" },
  { id: "f2", name: "horn-study.png", kind: "img", folder: "Desktop" },
  { id: "f3", name: "spice-budget.csv", kind: "sheet", folder: "Desktop" },
  { id: "f4", name: "nebula-loop.mp3", kind: "audio", folder: "Desktop" },
  { id: "f5", name: "kwin.log", kind: "log", folder: "Desktop" },
];

function uid() {
  return Math.random().toString(36).slice(2, 9);
}

function loadPersist(): Partial<Persisted> {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(PERSIST_KEY);
    return raw ? (JSON.parse(raw) as Persisted) : {};
  } catch {
    return {};
  }
}

type Store = {
  pose: PoseId;
  poseTick: number;
  bubble: string;
  status: Status;
  messages: ChatMsg[];
  log: LogItem[];
  files: DeskFile[];
  consoleOpen: boolean;
  konsoleOpen: boolean;
  dolphinOpen: boolean;
  menuOpen: boolean;
  confirm: null | { title: string; body: string; onYes: () => void };
  avatar: { x: number; y: number };
  scale: number;
  voice: boolean;
  focusLeft: number;
  focusTotal: number;
  cpu: number;
  ram: number;
  fps: number;
  ready: boolean;
  setPose: (pose: PoseId, line?: string) => void;
  setStatus: (status: Status) => void;
  setBubble: (bubble: string) => void;
  pushMsg: (role: Role, text: string) => void;
  pushLog: (text: string, tone?: LogTone) => void;
  setMeters: (m: { cpu?: number; ram?: number; fps?: number }) => void;
  setAvatar: (avatar: { x: number; y: number }) => void;
  setScale: (scale: number) => void;
  setVoice: (voice: boolean) => void;
  toggleConsole: () => void;
  toggleKonsole: () => void;
  toggleDolphin: () => void;
  setMenu: (menuOpen: boolean) => void;
  askConfirm: (title: string, body: string, onYes: () => void) => void;
  closeConfirm: () => void;
  tidyFiles: () => void;
  startFocus: (seconds: number) => void;
  tickFocus: () => void;
  clearChat: () => void;
  hydrate: () => void;
};

const folderFor: Record<DeskFile["kind"], string> = {
  doc: "Documents",
  img: "Pictures",
  sheet: "Sheets",
  audio: "Music",
  log: "Logs",
};

export const useLillith = create<Store>((set, get) => ({
  pose: "idle",
  poseTick: 0,
  bubble: "Drag me. Click me. I bite windows, not people.",
  status: "idle",
  messages: [
    {
      id: "hello",
      role: "lillith",
      ts: 0,
      text: "Mage. I'm local — no cloud, no account. Garuda colors, your clicks, this tab's pulse. Say help, or just poke me.",
    },
  ],
  log: [
    { id: "boot", text: "Companion woke on the glass.", tone: "ok", ts: 0 },
  ],
  files: seedFiles,
  consoleOpen: true,
  konsoleOpen: true,
  dolphinOpen: true,
  menuOpen: false,
  confirm: null,
  avatar: { x: 18, y: 58 },
  scale: 1,
  voice: false,
  focusLeft: 0,
  focusTotal: 0,
  cpu: 12,
  ram: 38,
  fps: 60,
  ready: false,
  setPose: (pose, line) =>
    set((s) => ({
      pose,
      poseTick: s.poseTick + 1,
      bubble: line ?? s.bubble,
    })),
  setStatus: (status) => set({ status }),
  setBubble: (bubble) => set({ bubble }),
  pushMsg: (role, text) =>
    set((s) => ({
      messages: [...s.messages, { id: uid(), role, text, ts: Date.now() }].slice(-40),
    })),
  pushLog: (text, tone = "info") =>
    set((s) => ({
      log: [{ id: uid(), text, tone, ts: Date.now() }, ...s.log].slice(0, 36),
    })),
  setMeters: (m) => set(m),
  setAvatar: (avatar) => {
    set({ avatar });
    persist();
  },
  setScale: (scale) => {
    set({ scale });
    persist();
  },
  setVoice: (voice) => {
    set({ voice });
    persist();
  },
  toggleConsole: () => {
    set((s) => ({ consoleOpen: !s.consoleOpen }));
    persist();
  },
  toggleKonsole: () => set((s) => ({ konsoleOpen: !s.konsoleOpen })),
  toggleDolphin: () => set((s) => ({ dolphinOpen: !s.dolphinOpen })),
  setMenu: (menuOpen) => set({ menuOpen }),
  askConfirm: (title, body, onYes) => set({ confirm: { title, body, onYes }, status: "warning" }),
  closeConfirm: () => set({ confirm: null, status: get().focusLeft > 0 ? "working" : "idle" }),
  tidyFiles: () =>
    set((s) => ({
      files: s.files.map((f) => ({ ...f, folder: folderFor[f.kind] })),
      status: "idle",
      confirm: null,
    })),
  startFocus: (seconds) => set({ focusLeft: seconds, focusTotal: seconds, status: "working" }),
  tickFocus: () => {
    const left = get().focusLeft;
    if (left <= 0) return;
    const next = left - 1;
    if (next <= 0) {
      set({ focusLeft: 0, status: "idle", pose: "excited", bubble: "Focus rite complete. Stretch." });
      get().pushLog("Focus rite finished.", "ok");
      get().pushMsg("lillith", "Time. You survived. I only judged a little.");
      return;
    }
    set({ focusLeft: next });
  },
  clearChat: () =>
    set({
      messages: [
        {
          id: uid(),
          role: "system",
          ts: Date.now(),
          text: "Chat cleared. She's still on the desk.",
        },
      ],
    }),
  hydrate: () => {
    const saved = loadPersist();
    set({
      ready: true,
      avatar: saved.avatar ?? get().avatar,
      scale: saved.scale ?? 1,
      voice: saved.voice ?? false,
      consoleOpen: saved.consoleOpen ?? true,
    });
  },
}));

function persist() {
  if (typeof window === "undefined") return;
  const s = useLillith.getState();
  const data: Persisted = {
    avatar: s.avatar,
    scale: s.scale,
    voice: s.voice,
    consoleOpen: s.consoleOpen,
  };
  localStorage.setItem(PERSIST_KEY, JSON.stringify(data));
}
