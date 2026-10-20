import { useEffect, useRef, useState } from "react";
import { Folder, TerminalSquare, X } from "lucide-react";
import { Console } from "./Console";
import { HERO_IDS, POSE_MAP, type PoseId } from "@/lib/lillith/poses";
import { useLillith } from "@/lib/lillith/store";

function Clock() {
  const [label, setLabel] = useState("--:--");
  useEffect(() => {
    const tick = () => setLabel(new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
    tick();
    const id = window.setInterval(tick, 10000);
    return () => window.clearInterval(id);
  }, []);
  return <span className="tabular-nums text-sm text-fg">{label}</span>;
}

export function Desktop() {
  const pose = useLillith((s) => s.pose);
  const poseTick = useLillith((s) => s.poseTick);
  const bubble = useLillith((s) => s.bubble);
  const scale = useLillith((s) => s.scale);
  const status = useLillith((s) => s.status);
  const cpu = useLillith((s) => s.cpu);
  const consoleOpen = useLillith((s) => s.consoleOpen);
  const konsoleOpen = useLillith((s) => s.konsoleOpen);
  const dolphinOpen = useLillith((s) => s.dolphinOpen);
  const menuOpen = useLillith((s) => s.menuOpen);
  const confirm = useLillith((s) => s.confirm);
  const files = useLillith((s) => s.files);
  const drag = useRef<{ x: number; y: number; ox: number; oy: number; moved: boolean } | null>(null);
  const hoverTimer = useRef<number | null>(null);
  const [nudge, setNudge] = useState({ x: 0, y: 0 });

  useEffect(() => {
    useLillith.getState().hydrate();
  }, []);

  useEffect(() => {
    let frames = 0;
    let last = performance.now();
    let raf = 0;
    const loop = (now: number) => {
      frames += 1;
      if (now - last > 1000) {
        const fps = (frames * 1000) / (now - last);
        frames = 0;
        last = now;
        const mem = (performance as Performance & { memory?: { usedJSHeapSize: number; jsHeapSizeLimit: number } }).memory;
        const ram = mem ? Math.min(96, (mem.usedJSHeapSize / mem.jsHeapSizeLimit) * 100) : 30 + (Math.sin(now / 8000) + 1) * 8;
        const cpuNow = Math.max(6, Math.min(96, (1 - Math.min(fps, 60) / 60) * 100 + 8 + Math.sin(now / 3000) * 4));
        const prev = useLillith.getState().cpu;
        useLillith.getState().setMeters({
          fps,
          ram,
          cpu: prev > 70 ? prev * 0.82 + cpuNow * 0.18 : cpuNow,
        });
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    const id = window.setInterval(() => useLillith.getState().tickFocus(), 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA")) return;
      const key = e.key.toLowerCase();
      const store = useLillith.getState();
      if (key === "t") store.setPose("bounce", POSE_MAP.bounce.line);
      else if (key === "h") store.setPose("wait", POSE_MAP.wait.line);
      else if (key === "c") {
        const idx = HERO_IDS.indexOf(store.pose);
        const next = HERO_IDS[(idx + 1) % HERO_IDS.length] ?? "idle";
        store.setPose(next, POSE_MAP[next].line);
      } else if (key === "r") {
        const next = HERO_IDS[Math.floor(Math.random() * HERO_IDS.length)] ?? "idle";
        store.setPose(next, POSE_MAP[next].line);
      } else if (key === "k") store.setPose("knife", POSE_MAP.knife.line);
      else if (key === "escape") store.setMenu(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    const id = window.setInterval(() => {
      const store = useLillith.getState();
      if (store.status !== "idle" || store.confirm) return;
      if (Math.random() > 0.55) return;
      const next: PoseId = Math.random() > 0.5 ? "wink" : "idle";
      store.setPose(next, next === "wink" ? "Blink. Still here." : POSE_MAP.idle.line);
    }, 14000);
    return () => window.clearInterval(id);
  }, []);

  const info = POSE_MAP[pose];
  const statusColor =
    status === "thinking" ? "bg-accent" : status === "working" ? "bg-good" : status === "warning" ? "bg-warn" : "bg-primary";

  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-bg text-fg">
      <div className="wallpaper grid min-h-0 flex-1 grid-rows-[minmax(0,46vh)_minmax(0,1fr)] lg:grid-cols-[minmax(0,1fr)_24rem] lg:grid-rows-1">
        <div className="flex min-h-0 flex-col gap-2 p-3">
          {konsoleOpen && (
            <article className="hidden shrink-0 overflow-hidden rounded-xl border border-border bg-surface text-xs shadow-lg lg:block">
              <header className="flex items-center justify-between border-b border-border px-2 py-1.5">
                <span className="flex items-center gap-1 text-muted">
                  <TerminalSquare className="size-3.5 text-accent" aria-hidden="true" />
                  Konsole — fastfetch
                </span>
                <button type="button" aria-label="Close konsole" onClick={() => useLillith.getState().toggleKonsole()}>
                  <X className="size-3.5 text-muted" />
                </button>
              </header>
              <pre className="px-3 py-2 leading-snug text-muted">{`lillith@garuda-preview
OS      Garuda theme, local only
DE      Dragonized colors
Shell   on-page brain
Avatar  on the glass`}</pre>
            </article>
          )}

          <div className="flex min-h-0 flex-1 flex-col items-center justify-end">
            <p className="mb-2 max-w-xs shrink-0 rounded-2xl border border-border bg-surface px-3 py-2 text-center text-xs text-fg">
              {bubble}
            </p>
            <div
              className="relative flex min-h-0 w-full flex-1 items-end justify-center"
              style={{ transform: `translate(${nudge.x}px, ${nudge.y}px)` }}
            >
              <button
                type="button"
                className="flex h-full max-h-full touch-none items-end justify-center bg-transparent"
                aria-label={`Lillith, ${info.label}. Drag to nudge. Click for a reaction.`}
                onPointerDown={(e) => {
                  drag.current = { x: e.clientX, y: e.clientY, ox: nudge.x, oy: nudge.y, moved: false };
                  e.currentTarget.setPointerCapture(e.pointerId);
                }}
                onPointerMove={(e) => {
                  if (!drag.current) return;
                  const dx = e.clientX - drag.current.x;
                  const dy = e.clientY - drag.current.y;
                  if (Math.hypot(dx, dy) > 6) drag.current.moved = true;
                  setNudge({
                    x: Math.max(-80, Math.min(80, drag.current.ox + dx)),
                    y: Math.max(-36, Math.min(24, drag.current.oy + dy)),
                  });
                }}
                onPointerUp={() => {
                  if (drag.current && !drag.current.moved) {
                    useLillith.getState().setPose("excited", POSE_MAP.excited.line);
                    useLillith.getState().pushLog("Click — rock-on.", "info");
                  }
                  drag.current = null;
                }}
                onDoubleClick={() => useLillith.getState().setPose("knife", POSE_MAP.knife.line)}
                onContextMenu={(e) => {
                  e.preventDefault();
                  useLillith.getState().setMenu(true);
                }}
                onMouseEnter={() => {
                  if (hoverTimer.current) window.clearTimeout(hoverTimer.current);
                  useLillith.getState().setPose("wink", "You hovered. Curious.");
                  hoverTimer.current = window.setTimeout(() => {
                    useLillith.getState().setPose("peek", POSE_MAP.peek.line);
                  }, 800);
                }}
                onMouseLeave={() => {
                  if (hoverTimer.current) window.clearTimeout(hoverTimer.current);
                  const store = useLillith.getState();
                  if (store.status === "idle") store.setPose("idle", POSE_MAP.idle.line);
                }}
              >
                <img
                  key={poseTick}
                  src={info.src}
                  alt={info.label}
                  draggable={false}
                  className={`sprite sprite-live sprite-pop max-h-full object-contain ${info.hero ? "" : "max-h-48"}`}
                  style={{ width: info.hero ? `${Math.round(200 * scale)}px` : undefined, maxWidth: "78%" }}
                />
              </button>
              {menuOpen && (
                <div className="absolute bottom-16 z-20 w-44 rounded-xl border border-border bg-surface p-1 text-sm shadow-xl">
                  {(
                    [
                      ["excited", "Rock-on"],
                      ["bounce", "Tail"],
                      ["clean", "Clean"],
                      ["hack", "Panels"],
                      ["idle", "Reset"],
                    ] as const
                  ).map(([id, label]) => (
                    <button
                      key={id}
                      type="button"
                      className="block min-h-11 w-full rounded-lg px-2 text-left text-fg hover:bg-surface-2"
                      onClick={() => {
                        useLillith.getState().setPose(id, POSE_MAP[id].line);
                        useLillith.getState().setMenu(false);
                      }}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {dolphinOpen && (
            <article className="hidden max-h-36 shrink-0 overflow-auto rounded-xl border border-border bg-surface text-sm shadow-lg lg:block">
              <header className="flex items-center justify-between border-b border-border px-2 py-1.5 text-xs text-muted">
                <span className="flex items-center gap-1">
                  <Folder className="size-3.5 text-warn" aria-hidden="true" />
                  Desktop
                </span>
                <button type="button" aria-label="Close files" onClick={() => useLillith.getState().toggleDolphin()}>
                  <X className="size-3.5" />
                </button>
              </header>
              <ul className="flex flex-col gap-1 p-2">
                {files.map((file) => (
                  <li key={file.id} className="flex justify-between gap-2 text-xs">
                    <span className="truncate text-fg">{file.name}</span>
                    <span className="text-muted">{file.folder}</span>
                  </li>
                ))}
              </ul>
            </article>
          )}
        </div>

        <div className="min-h-0 p-2 lg:py-3 lg:pl-0 lg:pr-3">
          {consoleOpen ? (
            <Console />
          ) : (
            <button
              type="button"
              onClick={() => useLillith.getState().toggleConsole()}
              className="min-h-11 rounded-full bg-primary px-4 text-sm text-bg"
            >
              Open Lillith
            </button>
          )}
        </div>
      </div>

      <footer className="flex h-14 shrink-0 items-center gap-2 border-t border-border bg-surface px-3">
        <span className="font-display text-sm font-bold text-primary">Garuda</span>
        <button type="button" onClick={() => useLillith.getState().toggleConsole()} className="min-h-11 rounded-lg bg-surface-2 px-3 text-sm text-fg">
          Lillith
        </button>
        <button type="button" className="hidden min-h-11 rounded-lg px-2 text-sm text-muted sm:inline" onClick={() => useLillith.getState().toggleKonsole()}>
          Konsole
        </button>
        <button type="button" className="hidden min-h-11 rounded-lg px-2 text-sm text-muted sm:inline" onClick={() => useLillith.getState().toggleDolphin()}>
          Files
        </button>
        <span className="ml-auto flex items-center gap-3">
          <span className={`size-2.5 rounded-full ${statusColor}`} aria-hidden="true" />
          <span className="text-xs text-muted">{Math.round(cpu)}%</span>
          <Clock />
        </span>
      </footer>

      {confirm && (
        <div className="fixed inset-0 z-30 flex items-end justify-center bg-bg/70 p-4 sm:items-center">
          <div className="w-full max-w-sm rounded-2xl border border-border bg-surface p-4 text-fg">
            <h2 className="font-display text-lg font-bold">{confirm.title}</h2>
            <p className="mt-1 text-sm text-muted">{confirm.body}</p>
            <div className="mt-4 flex gap-2">
              <button type="button" className="min-h-11 flex-1 rounded-xl bg-primary text-sm text-bg" onClick={() => confirm.onYes()}>
                Do it
              </button>
              <button type="button" className="min-h-11 flex-1 rounded-xl bg-surface-2 text-sm text-fg" onClick={() => useLillith.getState().closeConfirm()}>
                Leave it
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
