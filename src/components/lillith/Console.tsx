import { useEffect, useRef, useState } from "react";
import {
  Activity,
  Eye,
  FolderOpen,
  ImageIcon,
  MessageCircle,
  ScrollText,
  Send,
  Sparkles,
  Timer,
} from "lucide-react";
import { think } from "@/lib/lillith/brain";
import { POSE_MAP, POSES, type PoseId } from "@/lib/lillith/poses";
import { useLillith } from "@/lib/lillith/store";

const TABS = [
  { id: "talk", label: "Talk", icon: MessageCircle },
  { id: "pulse", label: "Pulse", icon: Activity },
  { id: "desk", label: "Desk", icon: FolderOpen },
  { id: "poses", label: "Poses", icon: ImageIcon },
  { id: "log", label: "Log", icon: ScrollText },
] as const;

type TabId = (typeof TABS)[number]["id"];

function speak(text: string) {
  if (typeof window === "undefined" || !window.speechSynthesis) return;
  const utter = new SpeechSynthesisUtterance(text.slice(0, 180));
  utter.rate = 1.04;
  utter.pitch = 1.12;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utter);
}

function Bar({ value, tone }: { value: number; tone: "accent" | "primary" | "good" }) {
  const color = tone === "accent" ? "bg-accent" : tone === "good" ? "bg-good" : "bg-primary";
  return (
    <div className="h-2 overflow-hidden rounded-full bg-surface-2">
      <div className={`h-full rounded-full ${color}`} style={{ width: `${Math.max(4, Math.min(100, value))}%` }} />
    </div>
  );
}

export function Console() {
  const [tab, setTab] = useState<TabId>("talk");
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const scroller = useRef<HTMLDivElement>(null);
  const messages = useLillith((s) => s.messages);
  const files = useLillith((s) => s.files);
  const log = useLillith((s) => s.log);
  const cpu = useLillith((s) => s.cpu);
  const ram = useLillith((s) => s.ram);
  const fps = useLillith((s) => s.fps);
  const voice = useLillith((s) => s.voice);
  const scale = useLillith((s) => s.scale);
  const focusLeft = useLillith((s) => s.focusLeft);
  const focusTotal = useLillith((s) => s.focusTotal);
  const pose = useLillith((s) => s.pose);

  useEffect(() => {
    const node = scroller.current;
    if (node) node.scrollTop = node.scrollHeight;
  }, [messages, tab, busy]);

  function replyWith(text: string, next: PoseId) {
    const poseInfo = POSE_MAP[next];
    useLillith.getState().setPose(next, poseInfo.line);
    useLillith.getState().pushMsg("lillith", text);
    useLillith.getState().pushLog(text.slice(0, 90), "info");
    if (useLillith.getState().voice) speak(text);
  }

  function run(raw: string) {
    const text = raw.trim();
    if (!text || busy) return;
    setBusy(true);
    setDraft("");
    const store = useLillith.getState();
    store.pushMsg("mage", text);
    store.setStatus("thinking");
    const result = think(text);
    window.setTimeout(() => {
      const now = useLillith.getState();
      if (result.action?.type === "tidy") {
        now.askConfirm("Sort the desk?", "Move loose files into folders. Nothing is deleted.", () => {
          useLillith.getState().tidyFiles();
          useLillith.getState().pushLog("Desk sorted into folders.", "ok");
          replyWith("Sorted. Documents, pictures, sheets, music, logs. Tail's off the icons.", "clean");
          useLillith.getState().setStatus("idle");
        });
      } else if (result.action?.type === "focus") {
        now.startFocus(result.action.seconds);
        now.pushLog(`Focus rite started (${result.action.seconds}s).`, "ok");
      } else if (result.action?.type === "scan") {
        const snap = useLillith.getState();
        const loose = snap.files.filter((f) => f.folder === "Desktop").length;
        result.reply = `Scene scan, local only. ${loose} loose desktop files. Konsole is ${snap.konsoleOpen ? "open" : "closed"}, files window ${snap.dolphinOpen ? "open" : "closed"}. Frame pace ${Math.round(snap.fps)}. Pose: ${POSE_MAP[snap.pose].label}.`;
      } else if (result.action?.type === "stress") {
        const start = performance.now();
        while (performance.now() - start < 280) Math.sqrt(Math.random());
        now.setMeters({ cpu: 84 });
        now.pushLog("Short local stress nudge.", "warn");
        window.setTimeout(() => useLillith.getState().setStatus("idle"), 1400);
      } else if (result.action?.type === "clear") {
        now.clearChat();
      }
      replyWith(result.reply, result.pose);
      if (result.action?.type !== "stress") useLillith.getState().setStatus(useLillith.getState().confirm ? "warning" : useLillith.getState().focusLeft > 0 ? "working" : "idle");
      setBusy(false);
    }, 640);
  }

  return (
    <section className="flex h-full min-h-0 flex-col overflow-hidden rounded-2xl border border-border bg-surface/95 text-fg shadow-2xl">
      <header className="flex items-center justify-between gap-2 border-b border-border px-3 py-2">
        <div className="min-w-0">
          <p className="font-display text-sm font-bold tracking-wide text-fg">Lillith</p>
          <p className="truncate text-xs text-muted">Local · Garuda colors · no cloud</p>
        </div>
        <span className="rounded-full border border-border px-2 py-1 text-xs text-accent">{POSE_MAP[pose].label}</span>
      </header>

      <div className="flex gap-1 overflow-x-auto border-b border-border px-2 py-2">
        {TABS.map((item) => {
          const Icon = item.icon;
          const on = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`flex min-h-11 shrink-0 items-center gap-1 rounded-full px-3 text-xs font-medium ${on ? "bg-primary text-bg" : "bg-surface-2 text-muted"}`}
            >
              <Icon className="size-3.5" aria-hidden="true" />
              {item.label}
            </button>
          );
        })}
      </div>

      <div ref={scroller} className="min-h-0 flex-1 overflow-y-auto px-3 py-3">
        {tab === "talk" && (
          <div className="flex flex-col gap-2">
            {messages.map((msg) => (
              <p
                key={msg.id}
                className={`max-w-[95%] rounded-2xl px-3 py-2 text-sm leading-relaxed ${
                  msg.role === "mage"
                    ? "ml-auto bg-primary text-bg"
                    : msg.role === "system"
                      ? "bg-surface-2 text-muted"
                      : "bg-surface-2 text-fg"
                }`}
              >
                {msg.text}
              </p>
            ))}
            {busy && <p className="text-xs text-accent">Thinking on-device…</p>}
          </div>
        )}

        {tab === "pulse" && (
          <div className="flex flex-col gap-4">
            <p className="text-sm text-muted">
              These meters follow this tab — frame pace and heap — not a remote Garuda box.
            </p>
            <label className="flex flex-col gap-1 text-xs text-muted">
              Frame load {Math.round(cpu)}%
              <Bar value={cpu} tone="primary" />
            </label>
            <label className="flex flex-col gap-1 text-xs text-muted">
              Session memory {Math.round(ram)}%
              <Bar value={ram} tone="accent" />
            </label>
            <label className="flex flex-col gap-1 text-xs text-muted">
              Pace {Math.round(fps)} fps
              <Bar value={(fps / 60) * 100} tone="good" />
            </label>
            <div className="rounded-xl border border-border bg-bg p-3 font-sans text-xs text-muted">
              <p>plasmashell · theme only</p>
              <p>kwin_wayland · not attached</p>
              <p className="text-fg">lillith · this page</p>
              <p>pipewire · silent unless voice is on</p>
            </div>
            <button
              type="button"
              onClick={() => run("stress")}
              className="min-h-11 rounded-xl bg-surface-2 px-3 text-sm text-fg"
            >
              Nudge the pulse
            </button>
            <label className="flex flex-col gap-1 text-xs text-muted">
              Sprite scale {scale.toFixed(2)}
              <input
                type="range"
                min={0.7}
                max={1.35}
                step={0.05}
                value={scale}
                onChange={(e) => useLillith.getState().setScale(Number(e.target.value))}
              />
            </label>
            <button
              type="button"
              onClick={() => useLillith.getState().setVoice(!voice)}
              className="min-h-11 rounded-xl border border-border px-3 text-sm text-fg"
            >
              Voice {voice ? "on — browser speech" : "off"}
            </button>
          </div>
        )}

        {tab === "desk" && (
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={() => run("tidy desk")} className="min-h-11 rounded-xl bg-primary px-3 text-sm text-bg">
                Tidy desk
              </button>
              <button type="button" onClick={() => run("focus 1")} className="min-h-11 rounded-xl bg-surface-2 px-3 text-sm text-fg">
                <Timer className="mr-1 inline size-3.5" aria-hidden="true" />
                1 min focus
              </button>
              <button type="button" onClick={() => run("scan")} className="min-h-11 rounded-xl bg-surface-2 px-3 text-sm text-fg">
                <Eye className="mr-1 inline size-3.5" aria-hidden="true" />
                Scan
              </button>
            </div>
            {focusLeft > 0 && (
              <p className="text-sm text-accent">
                Focus {Math.floor(focusLeft / 60)}:{String(focusLeft % 60).padStart(2, "0")} left
                {focusTotal > 0 ? ` of ${Math.round(focusTotal / 60) || 1}m` : ""}
              </p>
            )}
            <ul className="flex flex-col gap-1">
              {files.map((file) => (
                <li key={file.id} className="flex items-center justify-between rounded-lg bg-surface-2 px-3 py-2 text-sm">
                  <span className="text-fg">{file.name}</span>
                  <span className="text-xs text-muted">{file.folder}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {tab === "poses" && (
          <div className="grid grid-cols-3 gap-2">
            {POSES.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  useLillith.getState().setPose(item.id, item.line);
                  useLillith.getState().pushLog(`Pose · ${item.label}`, "info");
                }}
                className={`overflow-hidden rounded-xl border text-left ${pose === item.id ? "border-primary" : "border-border"}`}
              >
                <span className="flex h-24 items-end justify-center bg-bg">
                  <img src={item.src} alt="" className="max-h-24 object-contain" />
                </span>
                <span className="block px-1 py-1 text-xs text-muted">{item.label}</span>
              </button>
            ))}
          </div>
        )}

        {tab === "log" && (
          <ul className="flex flex-col gap-2">
            {log.map((item) => (
              <li key={item.id} className="text-sm">
                <span className={item.tone === "ok" ? "text-good" : item.tone === "warn" ? "text-warn" : "text-accent"}>
                  {item.tone === "ok" ? "ok" : item.tone === "warn" ? "warn" : "note"}
                </span>
                <span className="text-fg"> · {item.text}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {tab === "talk" && (
        <form
          className="flex gap-2 border-t border-border p-2"
          onSubmit={(e) => {
            e.preventDefault();
            run(draft);
          }}
        >
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Ask Lillith…"
            aria-label="Message Lillith"
            suppressHydrationWarning
            className="min-h-11 min-w-0 flex-1 rounded-xl border border-border bg-bg px-3 text-sm text-fg outline-none"
          />
          <button type="submit" className="flex min-h-11 min-w-11 items-center justify-center rounded-xl bg-primary text-bg" aria-label="Send">
            <Send className="size-4" />
          </button>
        </form>
      )}
      {tab !== "talk" && (
        <p className="flex items-center gap-1 border-t border-border px-3 py-2 text-xs text-muted">
          <Sparkles className="size-3 text-primary" aria-hidden="true" />
          Keys: T tail, H help, C cycle, R random, drag to move her
        </p>
      )}
    </section>
  );
}
