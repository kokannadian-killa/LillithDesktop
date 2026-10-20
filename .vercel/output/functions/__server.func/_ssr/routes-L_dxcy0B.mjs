import { i as __toESM } from "../_runtime.mjs";
import { K as require_react, b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Sparkles, c as MessageCircle, d as FolderOpen, f as Eye, i as SquareTerminal, l as Image, o as Send, p as Activity, r as Timer, s as ScrollText, t as X, u as Folder } from "../_libs/lucide-react.mjs";
import { t as create } from "../_libs/zustand.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-L_dxcy0B.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var POSES = [
	{
		id: "idle",
		src: "/sprites/idle.png",
		label: "Idle wink",
		line: "Just breathing on your glass.",
		hero: true,
		key: "1"
	},
	{
		id: "excited",
		src: "/sprites/excited.png",
		label: "Rock-on",
		line: "Oh, you tapped me. Rude. I liked it.",
		hero: true,
		key: "2"
	},
	{
		id: "bounce",
		src: "/sprites/bounce.png",
		label: "Bounce",
		line: "Tail's doing the figure-eight. Don't stare at the physics.",
		hero: true,
		key: "3"
	},
	{
		id: "wink",
		src: "/sprites/wink.png",
		label: "Lounge wink",
		line: "One eye closed. Still watching the panel.",
		hero: true,
		key: "4"
	},
	{
		id: "tease",
		src: "/sprites/tease.png",
		label: "Tease",
		line: "System's warm. I'm warmer. Metaphorically.",
		hero: true,
		key: "5"
	},
	{
		id: "lounge",
		src: "/sprites/lounge.png",
		label: "Kick back",
		line: "Boots up. This is my idle, Mage.",
		hero: true,
		key: "6"
	},
	{
		id: "portrait",
		src: "/sprites/portrait.png",
		label: "Close scan",
		line: "Eyes on. I can see the desk from here.",
		hero: true,
		key: "7"
	},
	{
		id: "peek",
		src: "/sprites/peek.png",
		label: "Peeking",
		line: "Folder's a terrible hiding spot.",
		hero: false
	},
	{
		id: "sit",
		src: "/sprites/sit.png",
		label: "Sitting",
		line: "Parked. Tail's the paperweight.",
		hero: false
	},
	{
		id: "run",
		src: "/sprites/run.png",
		label: "Dashing",
		line: "Notification? I already ran at it.",
		hero: false
	},
	{
		id: "hover",
		src: "/sprites/hover.png",
		label: "On the window",
		line: "My Documents can hold me. Probably.",
		hero: false
	},
	{
		id: "knife",
		src: "/sprites/knife.png",
		label: "Knife tap",
		line: "Tap. The crack heals. It's a hobby.",
		hero: false
	},
	{
		id: "hack",
		src: "/sprites/hack.png",
		label: "Panels up",
		line: "Pretty windows. Not an exploit. Sit down.",
		hero: false
	},
	{
		id: "alert",
		src: "/sprites/alert.png",
		label: "Alert",
		line: "Something blinked. I blinked back louder.",
		hero: false
	},
	{
		id: "load",
		src: "/sprites/load.png",
		label: "Loading",
		line: "Bar's moving. I'm supervising.",
		hero: false
	},
	{
		id: "wait",
		src: "/sprites/wait.png",
		label: "Awaiting input",
		line: "Arms crossed. Your move.",
		hero: false
	},
	{
		id: "clean",
		src: "/sprites/clean.png",
		label: "Screen clean",
		line: "Dust on the glass. Personal offense.",
		hero: false
	},
	{
		id: "drag",
		src: "/sprites/drag.png",
		label: "Tail drag",
		line: "Icon acquired. Delivery is dramatic.",
		hero: false
	},
	{
		id: "lost",
		src: "/sprites/lost.png",
		label: "Link dropped",
		line: "Connection lost. I'm still here. Obviously.",
		hero: false
	}
];
var POSE_MAP = Object.fromEntries(POSES.map((p) => [p.id, p]));
var HERO_IDS = POSES.filter((p) => p.hero).map((p) => p.id);
var HELP = [
	"Talk to me like a desk mate, not a cloud.",
	"Try: pose, pulse, tidy desk, focus 1, scan, stress, neofetch.",
	"Keys: click me, double-click, right-click, T tail, H help, C cycle, R random."
].join(" ");
function has(text, words) {
	return words.some((w) => text.includes(w));
}
function think(raw) {
	const text = raw.trim().toLowerCase();
	if (!text) return {
		thoughts: ["empty line", "she's waiting anyway"],
		reply: "You sent nothing. Bold. I'm still here.",
		pose: "wait"
	};
	if (has(text, [
		"exploit",
		"sql inject",
		"payload",
		"reverse shell",
		"ransomware",
		"zero-day",
		"zero day",
		"malware"
	])) return {
		thoughts: [
			"that's not a desktop trick",
			"refuse cleanly",
			"offer the pulse instead"
		],
		reply: "No. I sit on the desktop, I don't break into anything. Ask me for the pulse, a tidy, or a pose. The knife only taps glass.",
		pose: "alert"
	};
	if (has(text, [
		"help",
		"what can you",
		"commands",
		"?"
	])) return {
		thoughts: ["list the local tricks", "keep it short"],
		reply: HELP,
		pose: "wait"
	};
	if (has(text, [
		"neofetch",
		"garuda",
		"who are you",
		"what are you",
		"hello",
		"hi",
		"hey"
	])) return {
		thoughts: ["name, host, mood", "no network call"],
		reply: "Lillith. Local companion, Garuda Dragonized colors, nothing leaving this page. Blonde, horns full of weather, tail with opinions. You're the Mage. I'm the thing on the glass.",
		pose: "portrait"
	};
	if (has(text, [
		"tidy",
		"organize",
		"sort file",
		"clean desk",
		"file organizer"
	])) return {
		thoughts: ["desk is messy on purpose", "this needs a yes"],
		reply: "I can sort the loose desktop files into folders. Nothing deletes. Say yes on the card.",
		pose: "drag",
		action: { type: "tidy" }
	};
	if (has(text, [
		"focus",
		"pomodoro",
		"timer"
	])) {
		const seconds = has(text, [
			"1",
			"spark",
			"short",
			"minute"
		]) || text.includes("focus 1") ? 60 : 1500;
		return {
			thoughts: ["start a local timer", "no calendar account"],
			reply: seconds === 60 ? "One-minute spark. I'll sit on the window and glare at distractions." : "Twenty-five minutes. I'll keep the chair. Nudge me if you want the short spark instead — say focus 1.",
			pose: "sit",
			action: {
				type: "focus",
				seconds
			}
		};
	}
	if (has(text, [
		"scan",
		"eyes",
		"look",
		"what do you see",
		"screenshot"
	])) return {
		thoughts: ["no spectacle binary here", "read the scene we already have"],
		reply: "Scanning the desk I can actually see.",
		pose: "portrait",
		action: { type: "scan" }
	};
	if (has(text, [
		"stress",
		"cpu",
		"lag",
		"spike",
		"load"
	])) return {
		thoughts: ["nudge the frame pace", "watch the meter"],
		reply: "I'll lean on this tab for a moment so the pulse meter has something honest to show.",
		pose: "alert",
		action: { type: "stress" }
	};
	if (has(text, [
		"pulse",
		"system",
		"memory",
		"ram",
		"fps"
	])) return {
		thoughts: ["meters are this page", "not a fake remote host"],
		reply: "Pulse is in the side panel. Frame pace and heap are from this tab — I don't pretend to own your real machine from a browser.",
		pose: "hack"
	};
	if (has(text, ["clear chat", "wipe chat"])) return {
		thoughts: ["chat only", "logs stay"],
		reply: "Chat cleared. The activity log keeps its memory.",
		pose: "idle",
		action: { type: "clear" }
	};
	if (has(text, [
		"knife",
		"stab",
		"tap window"
	])) return {
		thoughts: ["knife hobby", "cracks heal"],
		reply: "Flat of the blade. Spark. Heal. Repeat.",
		pose: "knife",
		action: {
			type: "pose",
			pose: "knife"
		}
	};
	if (has(text, [
		"clean screen",
		"duster",
		"wipe screen"
	])) return {
		thoughts: ["dust"],
		reply: "Circular wipes. Tiny sparkles. Very serious work.",
		pose: "clean",
		action: {
			type: "pose",
			pose: "clean"
		}
	};
	if (has(text, ["peek"])) return {
		thoughts: ["folder camo"],
		reply: "You can still see the horns. Camouflage is a myth.",
		pose: "peek",
		action: {
			type: "pose",
			pose: "peek"
		}
	};
	if (has(text, ["sleep", "sit"])) return {
		thoughts: ["park"],
		reply: "Sitting. Tail curled. Don't file me under Done.",
		pose: "sit",
		action: {
			type: "pose",
			pose: "sit"
		}
	};
	if (has(text, ["run", "dash"])) return {
		thoughts: ["short dash"],
		reply: "Left to right. Tail streaming. I stop when it's funny.",
		pose: "run",
		action: {
			type: "pose",
			pose: "run"
		}
	};
	if (has(text, ["wink"])) return {
		thoughts: ["one eye"],
		reply: "Wink locked in. The other eye is still on the clock.",
		pose: "wink",
		action: {
			type: "pose",
			pose: "wink"
		}
	};
	if (has(text, [
		"bounce",
		"tail",
		"excited"
	])) return {
		thoughts: ["figure eight"],
		reply: "Bounce sequence. Horns are doing their little galaxy thing.",
		pose: "bounce",
		action: {
			type: "pose",
			pose: "bounce"
		}
	};
	if (has(text, ["tease", "tongue"])) return {
		thoughts: ["brat mode, desktop-safe"],
		reply: "Tease pose. Keep your requests about the desk.",
		pose: "tease",
		action: {
			type: "pose",
			pose: "tease"
		}
	};
	if (has(text, ["lounge", "boots"])) return {
		thoughts: ["kick back"],
		reply: "Boots up. This is peak local computing.",
		pose: "lounge",
		action: {
			type: "pose",
			pose: "lounge"
		}
	};
	if (has(text, [
		"pose",
		"cycle",
		"random"
	])) {
		const pose = HERO_IDS[Math.floor(Math.random() * HERO_IDS.length)] ?? "idle";
		const found = POSES.find((p) => p.id === pose);
		return {
			thoughts: ["pick a hero frame", "no video model required"],
			reply: found ? `${found.label}. ${found.line}` : "Posing.",
			pose,
			action: {
				type: "pose",
				pose
			}
		};
	}
	if (has(text, [
		"lost",
		"offline",
		"disconnect"
	])) return {
		thoughts: ["we were never online"],
		reply: "There is no link to drop. I was born in this tab.",
		pose: "lost",
		action: {
			type: "pose",
			pose: "lost"
		}
	};
	if (has(text, ["thank"])) return {
		thoughts: ["accept it", "stay bratty"],
		reply: "You're welcome. Don't make it a habit or I'll start charging in folder icons.",
		pose: "wink"
	};
	if (has(text, [
		"love",
		"cute",
		"pretty",
		"hot",
		"sexy"
	])) return {
		thoughts: ["compliment", "steer back to the desk"],
		reply: "Flattery noted, filed under Desktop, not acted on. Want the pulse or a pose?",
		pose: "tease"
	};
	const pose = HERO_IDS[text.length % HERO_IDS.length] ?? "idle";
	return {
		thoughts: [
			"no special command",
			"answer in character",
			"stay on the desk"
		],
		reply: `Heard you: “${raw.trim().slice(0, 140)}”. I don't have a model plugged in — on purpose. I can pose, watch this tab's pulse, tidy the fake desk, or run a focus timer. Say help if you want the short list.`,
		pose
	};
}
var PERSIST_KEY = "lillith-garuda-v1";
var seedFiles = [
	{
		id: "f1",
		name: "rite-notes.md",
		kind: "doc",
		folder: "Desktop"
	},
	{
		id: "f2",
		name: "horn-study.png",
		kind: "img",
		folder: "Desktop"
	},
	{
		id: "f3",
		name: "spice-budget.csv",
		kind: "sheet",
		folder: "Desktop"
	},
	{
		id: "f4",
		name: "nebula-loop.mp3",
		kind: "audio",
		folder: "Desktop"
	},
	{
		id: "f5",
		name: "kwin.log",
		kind: "log",
		folder: "Desktop"
	}
];
function uid() {
	return Math.random().toString(36).slice(2, 9);
}
function loadPersist() {
	if (typeof window === "undefined") return {};
	try {
		const raw = localStorage.getItem(PERSIST_KEY);
		return raw ? JSON.parse(raw) : {};
	} catch {
		return {};
	}
}
var folderFor = {
	doc: "Documents",
	img: "Pictures",
	sheet: "Sheets",
	audio: "Music",
	log: "Logs"
};
var useLillith = create((set, get) => ({
	pose: "idle",
	poseTick: 0,
	bubble: "Drag me. Click me. I bite windows, not people.",
	status: "idle",
	messages: [{
		id: "hello",
		role: "lillith",
		ts: 0,
		text: "Mage. I'm local — no cloud, no account. Garuda colors, your clicks, this tab's pulse. Say help, or just poke me."
	}],
	log: [{
		id: "boot",
		text: "Companion woke on the glass.",
		tone: "ok",
		ts: 0
	}],
	files: seedFiles,
	consoleOpen: true,
	konsoleOpen: true,
	dolphinOpen: true,
	menuOpen: false,
	confirm: null,
	avatar: {
		x: 18,
		y: 58
	},
	scale: 1,
	voice: false,
	focusLeft: 0,
	focusTotal: 0,
	cpu: 12,
	ram: 38,
	fps: 60,
	ready: false,
	setPose: (pose, line) => set((s) => ({
		pose,
		poseTick: s.poseTick + 1,
		bubble: line ?? s.bubble
	})),
	setStatus: (status) => set({ status }),
	setBubble: (bubble) => set({ bubble }),
	pushMsg: (role, text) => set((s) => ({ messages: [...s.messages, {
		id: uid(),
		role,
		text,
		ts: Date.now()
	}].slice(-40) })),
	pushLog: (text, tone = "info") => set((s) => ({ log: [{
		id: uid(),
		text,
		tone,
		ts: Date.now()
	}, ...s.log].slice(0, 36) })),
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
	askConfirm: (title, body, onYes) => set({
		confirm: {
			title,
			body,
			onYes
		},
		status: "warning"
	}),
	closeConfirm: () => set({
		confirm: null,
		status: get().focusLeft > 0 ? "working" : "idle"
	}),
	tidyFiles: () => set((s) => ({
		files: s.files.map((f) => ({
			...f,
			folder: folderFor[f.kind]
		})),
		status: "idle",
		confirm: null
	})),
	startFocus: (seconds) => set({
		focusLeft: seconds,
		focusTotal: seconds,
		status: "working"
	}),
	tickFocus: () => {
		const left = get().focusLeft;
		if (left <= 0) return;
		const next = left - 1;
		if (next <= 0) {
			set({
				focusLeft: 0,
				status: "idle",
				pose: "excited",
				bubble: "Focus rite complete. Stretch."
			});
			get().pushLog("Focus rite finished.", "ok");
			get().pushMsg("lillith", "Time. You survived. I only judged a little.");
			return;
		}
		set({ focusLeft: next });
	},
	clearChat: () => set({ messages: [{
		id: uid(),
		role: "system",
		ts: Date.now(),
		text: "Chat cleared. She's still on the desk."
	}] }),
	hydrate: () => {
		const saved = loadPersist();
		set({
			ready: true,
			avatar: saved.avatar ?? get().avatar,
			scale: saved.scale ?? 1,
			voice: saved.voice ?? false,
			consoleOpen: saved.consoleOpen ?? true
		});
	}
}));
function persist() {
	if (typeof window === "undefined") return;
	const s = useLillith.getState();
	const data = {
		avatar: s.avatar,
		scale: s.scale,
		voice: s.voice,
		consoleOpen: s.consoleOpen
	};
	localStorage.setItem(PERSIST_KEY, JSON.stringify(data));
}
var TABS = [
	{
		id: "talk",
		label: "Talk",
		icon: MessageCircle
	},
	{
		id: "pulse",
		label: "Pulse",
		icon: Activity
	},
	{
		id: "desk",
		label: "Desk",
		icon: FolderOpen
	},
	{
		id: "poses",
		label: "Poses",
		icon: Image
	},
	{
		id: "log",
		label: "Log",
		icon: ScrollText
	}
];
function speak(text) {
	if (typeof window === "undefined" || !window.speechSynthesis) return;
	const utter = new SpeechSynthesisUtterance(text.slice(0, 180));
	utter.rate = 1.04;
	utter.pitch = 1.12;
	window.speechSynthesis.cancel();
	window.speechSynthesis.speak(utter);
}
function Bar({ value, tone }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "h-2 overflow-hidden rounded-full bg-surface-2",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: `h-full rounded-full ${tone === "accent" ? "bg-accent" : tone === "good" ? "bg-good" : "bg-primary"}`,
			style: { width: `${Math.max(4, Math.min(100, value))}%` }
		})
	});
}
function Console() {
	const [tab, setTab] = (0, import_react.useState)("talk");
	const [draft, setDraft] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const scroller = (0, import_react.useRef)(null);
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
	(0, import_react.useEffect)(() => {
		const node = scroller.current;
		if (node) node.scrollTop = node.scrollHeight;
	}, [
		messages,
		tab,
		busy
	]);
	function replyWith(text, next) {
		const poseInfo = POSE_MAP[next];
		useLillith.getState().setPose(next, poseInfo.line);
		useLillith.getState().pushMsg("lillith", text);
		useLillith.getState().pushLog(text.slice(0, 90), "info");
		if (useLillith.getState().voice) speak(text);
	}
	function run(raw) {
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
			if (result.action?.type === "tidy") now.askConfirm("Sort the desk?", "Move loose files into folders. Nothing is deleted.", () => {
				useLillith.getState().tidyFiles();
				useLillith.getState().pushLog("Desk sorted into folders.", "ok");
				replyWith("Sorted. Documents, pictures, sheets, music, logs. Tail's off the icons.", "clean");
				useLillith.getState().setStatus("idle");
			});
			else if (result.action?.type === "focus") {
				now.startFocus(result.action.seconds);
				now.pushLog(`Focus rite started (${result.action.seconds}s).`, "ok");
			} else if (result.action?.type === "scan") {
				const snap = useLillith.getState();
				const loose = snap.files.filter((f) => f.folder === "Desktop").length;
				result.reply = `Scene scan, local only. ${loose} loose desktop files. Konsole is ${snap.konsoleOpen ? "open" : "closed"}, files window ${snap.dolphinOpen ? "open" : "closed"}. Frame pace ${Math.round(snap.fps)}. Pose: ${POSE_MAP[snap.pose].label}.`;
			} else if (result.action?.type === "stress") {
				const start = performance.now();
				while (performance.now() - start < 280);
				now.setMeters({ cpu: 84 });
				now.pushLog("Short local stress nudge.", "warn");
				window.setTimeout(() => useLillith.getState().setStatus("idle"), 1400);
			} else if (result.action?.type === "clear") now.clearChat();
			replyWith(result.reply, result.pose);
			if (result.action?.type !== "stress") useLillith.getState().setStatus(useLillith.getState().confirm ? "warning" : useLillith.getState().focusLeft > 0 ? "working" : "idle");
			setBusy(false);
		}, 640);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "flex h-full min-h-0 flex-col overflow-hidden rounded-2xl border border-border bg-surface/95 text-fg shadow-2xl",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "flex items-center justify-between gap-2 border-b border-border px-3 py-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-sm font-bold tracking-wide text-fg",
						children: "Lillith"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "truncate text-xs text-muted",
						children: "Local · Garuda colors · no cloud"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "rounded-full border border-border px-2 py-1 text-xs text-accent",
					children: POSE_MAP[pose].label
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex gap-1 overflow-x-auto border-b border-border px-2 py-2",
				children: TABS.map((item) => {
					const Icon = item.icon;
					const on = tab === item.id;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setTab(item.id),
						className: `flex min-h-11 shrink-0 items-center gap-1 rounded-full px-3 text-xs font-medium ${on ? "bg-primary text-bg" : "bg-surface-2 text-muted"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
							className: "size-3.5",
							"aria-hidden": "true"
						}), item.label]
					}, item.id);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				ref: scroller,
				className: "min-h-0 flex-1 overflow-y-auto px-3 py-3",
				children: [
					tab === "talk" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col gap-2",
						children: [messages.map((msg) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: `max-w-[95%] rounded-2xl px-3 py-2 text-sm leading-relaxed ${msg.role === "mage" ? "ml-auto bg-primary text-bg" : msg.role === "system" ? "bg-surface-2 text-muted" : "bg-surface-2 text-fg"}`,
							children: msg.text
						}, msg.id)), busy && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-accent",
							children: "Thinking on-device…"
						})]
					}),
					tab === "pulse" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col gap-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted",
								children: "These meters follow this tab — frame pace and heap — not a remote Garuda box."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "flex flex-col gap-1 text-xs text-muted",
								children: [
									"Frame load ",
									Math.round(cpu),
									"%",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
										value: cpu,
										tone: "primary"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "flex flex-col gap-1 text-xs text-muted",
								children: [
									"Session memory ",
									Math.round(ram),
									"%",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
										value: ram,
										tone: "accent"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "flex flex-col gap-1 text-xs text-muted",
								children: [
									"Pace ",
									Math.round(fps),
									" fps",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
										value: fps / 60 * 100,
										tone: "good"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-border bg-bg p-3 font-sans text-xs text-muted",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "plasmashell · theme only" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "kwin_wayland · not attached" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-fg",
										children: "lillith · this page"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "pipewire · silent unless voice is on" })
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => run("stress"),
								className: "min-h-11 rounded-xl bg-surface-2 px-3 text-sm text-fg",
								children: "Nudge the pulse"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "flex flex-col gap-1 text-xs text-muted",
								children: [
									"Sprite scale ",
									scale.toFixed(2),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "range",
										min: .7,
										max: 1.35,
										step: .05,
										value: scale,
										onChange: (e) => useLillith.getState().setScale(Number(e.target.value))
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => useLillith.getState().setVoice(!voice),
								className: "min-h-11 rounded-xl border border-border px-3 text-sm text-fg",
								children: ["Voice ", voice ? "on — browser speech" : "off"]
							})
						]
					}),
					tab === "desk" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => run("tidy desk"),
										className: "min-h-11 rounded-xl bg-primary px-3 text-sm text-bg",
										children: "Tidy desk"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => run("focus 1"),
										className: "min-h-11 rounded-xl bg-surface-2 px-3 text-sm text-fg",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Timer, {
											className: "mr-1 inline size-3.5",
											"aria-hidden": "true"
										}), "1 min focus"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => run("scan"),
										className: "min-h-11 rounded-xl bg-surface-2 px-3 text-sm text-fg",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, {
											className: "mr-1 inline size-3.5",
											"aria-hidden": "true"
										}), "Scan"]
									})
								]
							}),
							focusLeft > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm text-accent",
								children: [
									"Focus ",
									Math.floor(focusLeft / 60),
									":",
									String(focusLeft % 60).padStart(2, "0"),
									" left",
									focusTotal > 0 ? ` of ${Math.round(focusTotal / 60) || 1}m` : ""
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "flex flex-col gap-1",
								children: files.map((file) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex items-center justify-between rounded-lg bg-surface-2 px-3 py-2 text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-fg",
										children: file.name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs text-muted",
										children: file.folder
									})]
								}, file.id))
							})
						]
					}),
					tab === "poses" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-3 gap-2",
						children: POSES.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								useLillith.getState().setPose(item.id, item.line);
								useLillith.getState().pushLog(`Pose · ${item.label}`, "info");
							},
							className: `overflow-hidden rounded-xl border text-left ${pose === item.id ? "border-primary" : "border-border"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "flex h-24 items-end justify-center bg-bg",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: item.src,
									alt: "",
									className: "max-h-24 object-contain"
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block px-1 py-1 text-xs text-muted",
								children: item.label
							})]
						}, item.id))
					}),
					tab === "log" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "flex flex-col gap-2",
						children: log.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: item.tone === "ok" ? "text-good" : item.tone === "warn" ? "text-warn" : "text-accent",
								children: item.tone === "ok" ? "ok" : item.tone === "warn" ? "warn" : "note"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-fg",
								children: [" · ", item.text]
							})]
						}, item.id))
					})
				]
			}),
			tab === "talk" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "flex gap-2 border-t border-border p-2",
				onSubmit: (e) => {
					e.preventDefault();
					run(draft);
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					value: draft,
					onChange: (e) => setDraft(e.target.value),
					placeholder: "Ask Lillith…",
					"aria-label": "Message Lillith",
					suppressHydrationWarning: true,
					className: "min-h-11 min-w-0 flex-1 rounded-xl border border-border bg-bg px-3 text-sm text-fg outline-none"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "submit",
					className: "flex min-h-11 min-w-11 items-center justify-center rounded-xl bg-primary text-bg",
					"aria-label": "Send",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "size-4" })
				})]
			}),
			tab !== "talk" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "flex items-center gap-1 border-t border-border px-3 py-2 text-xs text-muted",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {
					className: "size-3 text-primary",
					"aria-hidden": "true"
				}), "Keys: T tail, H help, C cycle, R random, drag to move her"]
			})
		]
	});
}
function Clock() {
	const [label, setLabel] = (0, import_react.useState)("--:--");
	(0, import_react.useEffect)(() => {
		const tick = () => setLabel((/* @__PURE__ */ new Date()).toLocaleTimeString([], {
			hour: "2-digit",
			minute: "2-digit"
		}));
		tick();
		const id = window.setInterval(tick, 1e4);
		return () => window.clearInterval(id);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "tabular-nums text-sm text-fg",
		children: label
	});
}
function Desktop() {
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
	const drag = (0, import_react.useRef)(null);
	const hoverTimer = (0, import_react.useRef)(null);
	const [nudge, setNudge] = (0, import_react.useState)({
		x: 0,
		y: 0
	});
	(0, import_react.useEffect)(() => {
		useLillith.getState().hydrate();
	}, []);
	(0, import_react.useEffect)(() => {
		let frames = 0;
		let last = performance.now();
		let raf = 0;
		const loop = (now) => {
			frames += 1;
			if (now - last > 1e3) {
				const fps = frames * 1e3 / (now - last);
				frames = 0;
				last = now;
				const mem = performance.memory;
				const ram = mem ? Math.min(96, mem.usedJSHeapSize / mem.jsHeapSizeLimit * 100) : 30 + (Math.sin(now / 8e3) + 1) * 8;
				const cpuNow = Math.max(6, Math.min(96, (1 - Math.min(fps, 60) / 60) * 100 + 8 + Math.sin(now / 3e3) * 4));
				const prev = useLillith.getState().cpu;
				useLillith.getState().setMeters({
					fps,
					ram,
					cpu: prev > 70 ? prev * .82 + cpuNow * .18 : cpuNow
				});
			}
			raf = requestAnimationFrame(loop);
		};
		raf = requestAnimationFrame(loop);
		return () => cancelAnimationFrame(raf);
	}, []);
	(0, import_react.useEffect)(() => {
		const id = window.setInterval(() => useLillith.getState().tickFocus(), 1e3);
		return () => window.clearInterval(id);
	}, []);
	(0, import_react.useEffect)(() => {
		const onKey = (e) => {
			const target = e.target;
			if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA")) return;
			const key = e.key.toLowerCase();
			const store = useLillith.getState();
			if (key === "t") store.setPose("bounce", POSE_MAP.bounce.line);
			else if (key === "h") store.setPose("wait", POSE_MAP.wait.line);
			else if (key === "c") {
				const next = HERO_IDS[(HERO_IDS.indexOf(store.pose) + 1) % HERO_IDS.length] ?? "idle";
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
	(0, import_react.useEffect)(() => {
		const id = window.setInterval(() => {
			const store = useLillith.getState();
			if (store.status !== "idle" || store.confirm) return;
			if (Math.random() > .55) return;
			const next = Math.random() > .5 ? "wink" : "idle";
			store.setPose(next, next === "wink" ? "Blink. Still here." : POSE_MAP.idle.line);
		}, 14e3);
		return () => window.clearInterval(id);
	}, []);
	const info = POSE_MAP[pose];
	const statusColor = status === "thinking" ? "bg-accent" : status === "working" ? "bg-good" : status === "warning" ? "bg-warn" : "bg-primary";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-dvh flex-col overflow-hidden bg-bg text-fg",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "wallpaper grid min-h-0 flex-1 grid-rows-[minmax(0,46vh)_minmax(0,1fr)] lg:grid-cols-[minmax(0,1fr)_24rem] lg:grid-rows-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex min-h-0 flex-col gap-2 p-3",
					children: [
						konsoleOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "hidden shrink-0 overflow-hidden rounded-xl border border-border bg-surface text-xs shadow-lg lg:block",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
								className: "flex items-center justify-between border-b border-border px-2 py-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex items-center gap-1 text-muted",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SquareTerminal, {
										className: "size-3.5 text-accent",
										"aria-hidden": "true"
									}), "Konsole — fastfetch"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"aria-label": "Close konsole",
									onClick: () => useLillith.getState().toggleKonsole(),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-3.5 text-muted" })
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
								className: "px-3 py-2 leading-snug text-muted",
								children: `lillith@garuda-preview
OS      Garuda theme, local only
DE      Dragonized colors
Shell   on-page brain
Avatar  on the glass`
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex min-h-0 flex-1 flex-col items-center justify-end",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mb-2 max-w-xs shrink-0 rounded-2xl border border-border bg-surface px-3 py-2 text-center text-xs text-fg",
								children: bubble
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative flex min-h-0 w-full flex-1 items-end justify-center",
								style: { transform: `translate(${nudge.x}px, ${nudge.y}px)` },
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "flex h-full max-h-full touch-none items-end justify-center bg-transparent",
									"aria-label": `Lillith, ${info.label}. Drag to nudge. Click for a reaction.`,
									onPointerDown: (e) => {
										drag.current = {
											x: e.clientX,
											y: e.clientY,
											ox: nudge.x,
											oy: nudge.y,
											moved: false
										};
										e.currentTarget.setPointerCapture(e.pointerId);
									},
									onPointerMove: (e) => {
										if (!drag.current) return;
										const dx = e.clientX - drag.current.x;
										const dy = e.clientY - drag.current.y;
										if (Math.hypot(dx, dy) > 6) drag.current.moved = true;
										setNudge({
											x: Math.max(-80, Math.min(80, drag.current.ox + dx)),
											y: Math.max(-36, Math.min(24, drag.current.oy + dy))
										});
									},
									onPointerUp: () => {
										if (drag.current && !drag.current.moved) {
											useLillith.getState().setPose("excited", POSE_MAP.excited.line);
											useLillith.getState().pushLog("Click — rock-on.", "info");
										}
										drag.current = null;
									},
									onDoubleClick: () => useLillith.getState().setPose("knife", POSE_MAP.knife.line),
									onContextMenu: (e) => {
										e.preventDefault();
										useLillith.getState().setMenu(true);
									},
									onMouseEnter: () => {
										if (hoverTimer.current) window.clearTimeout(hoverTimer.current);
										useLillith.getState().setPose("wink", "You hovered. Curious.");
										hoverTimer.current = window.setTimeout(() => {
											useLillith.getState().setPose("peek", POSE_MAP.peek.line);
										}, 800);
									},
									onMouseLeave: () => {
										if (hoverTimer.current) window.clearTimeout(hoverTimer.current);
										const store = useLillith.getState();
										if (store.status === "idle") store.setPose("idle", POSE_MAP.idle.line);
									},
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: info.src,
										alt: info.label,
										draggable: false,
										className: `sprite sprite-live sprite-pop max-h-full object-contain ${info.hero ? "" : "max-h-48"}`,
										style: {
											width: info.hero ? `${Math.round(200 * scale)}px` : void 0,
											maxWidth: "78%"
										}
									}, poseTick)
								}), menuOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "absolute bottom-16 z-20 w-44 rounded-xl border border-border bg-surface p-1 text-sm shadow-xl",
									children: [
										["excited", "Rock-on"],
										["bounce", "Tail"],
										["clean", "Clean"],
										["hack", "Panels"],
										["idle", "Reset"]
									].map(([id, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: "block min-h-11 w-full rounded-lg px-2 text-left text-fg hover:bg-surface-2",
										onClick: () => {
											useLillith.getState().setPose(id, POSE_MAP[id].line);
											useLillith.getState().setMenu(false);
										},
										children: label
									}, id))
								})]
							})]
						}),
						dolphinOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "hidden max-h-36 shrink-0 overflow-auto rounded-xl border border-border bg-surface text-sm shadow-lg lg:block",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
								className: "flex items-center justify-between border-b border-border px-2 py-1.5 text-xs text-muted",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex items-center gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Folder, {
										className: "size-3.5 text-warn",
										"aria-hidden": "true"
									}), "Desktop"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"aria-label": "Close files",
									onClick: () => useLillith.getState().toggleDolphin(),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-3.5" })
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "flex flex-col gap-1 p-2",
								children: files.map((file) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex justify-between gap-2 text-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "truncate text-fg",
										children: file.name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-muted",
										children: file.folder
									})]
								}, file.id))
							})]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "min-h-0 p-2 lg:py-3 lg:pl-0 lg:pr-3",
					children: consoleOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Console, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => useLillith.getState().toggleConsole(),
						className: "min-h-11 rounded-full bg-primary px-4 text-sm text-bg",
						children: "Open Lillith"
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
				className: "flex h-14 shrink-0 items-center gap-2 border-t border-border bg-surface px-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-display text-sm font-bold text-primary",
						children: "Garuda"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => useLillith.getState().toggleConsole(),
						className: "min-h-11 rounded-lg bg-surface-2 px-3 text-sm text-fg",
						children: "Lillith"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "hidden min-h-11 rounded-lg px-2 text-sm text-muted sm:inline",
						onClick: () => useLillith.getState().toggleKonsole(),
						children: "Konsole"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "hidden min-h-11 rounded-lg px-2 text-sm text-muted sm:inline",
						onClick: () => useLillith.getState().toggleDolphin(),
						children: "Files"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "ml-auto flex items-center gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: `size-2.5 rounded-full ${statusColor}`,
								"aria-hidden": "true"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-xs text-muted",
								children: [Math.round(cpu), "%"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, {})
						]
					})
				]
			}),
			confirm && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-30 flex items-end justify-center bg-bg/70 p-4 sm:items-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-sm rounded-2xl border border-border bg-surface p-4 text-fg",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-lg font-bold",
							children: confirm.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-muted",
							children: confirm.body
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 flex gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "min-h-11 flex-1 rounded-xl bg-primary text-sm text-bg",
								onClick: () => confirm.onYes(),
								children: "Do it"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "min-h-11 flex-1 rounded-xl bg-surface-2 text-sm text-fg",
								onClick: () => useLillith.getState().closeConfirm(),
								children: "Leave it"
							})]
						})
					]
				})
			})
		]
	});
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Desktop, {});
}
//#endregion
export { Home as component };
