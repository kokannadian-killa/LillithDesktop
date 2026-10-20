import { HERO_IDS, POSES, type PoseId } from "./poses";

export type BrainAction =
  | { type: "pose"; pose: PoseId }
  | { type: "tidy" }
  | { type: "focus"; seconds: number }
  | { type: "scan" }
  | { type: "stress" }
  | { type: "clear" };

export type BrainResult = {
  thoughts: string[];
  reply: string;
  pose: PoseId;
  action?: BrainAction;
};

const HELP = [
  "Talk to me like a desk mate, not a cloud.",
  "Try: pose, pulse, tidy desk, focus 1, scan, stress, neofetch.",
  "Keys: click me, double-click, right-click, T tail, H help, C cycle, R random.",
].join(" ");

function has(text: string, words: string[]) {
  return words.some((w) => text.includes(w));
}

export function think(raw: string): BrainResult {
  const text = raw.trim().toLowerCase();

  if (!text) {
    return {
      thoughts: ["empty line", "she's waiting anyway"],
      reply: "You sent nothing. Bold. I'm still here.",
      pose: "wait",
    };
  }

  if (has(text, ["exploit", "sql inject", "payload", "reverse shell", "ransomware", "zero-day", "zero day", "malware"])) {
    return {
      thoughts: ["that's not a desktop trick", "refuse cleanly", "offer the pulse instead"],
      reply:
        "No. I sit on the desktop, I don't break into anything. Ask me for the pulse, a tidy, or a pose. The knife only taps glass.",
      pose: "alert",
    };
  }

  if (has(text, ["help", "what can you", "commands", "?"])) {
    return {
      thoughts: ["list the local tricks", "keep it short"],
      reply: HELP,
      pose: "wait",
    };
  }

  if (has(text, ["neofetch", "garuda", "who are you", "what are you", "hello", "hi", "hey"])) {
    return {
      thoughts: ["name, host, mood", "no network call"],
      reply:
        "Lillith. Local companion, Garuda Dragonized colors, nothing leaving this page. Blonde, horns full of weather, tail with opinions. You're the Mage. I'm the thing on the glass.",
      pose: "portrait",
    };
  }

  if (has(text, ["tidy", "organize", "sort file", "clean desk", "file organizer"])) {
    return {
      thoughts: ["desk is messy on purpose", "this needs a yes"],
      reply: "I can sort the loose desktop files into folders. Nothing deletes. Say yes on the card.",
      pose: "drag",
      action: { type: "tidy" },
    };
  }

  if (has(text, ["focus", "pomodoro", "timer"])) {
    const spark = has(text, ["1", "spark", "short", "minute"]);
    const seconds = spark || text.includes("focus 1") ? 60 : 25 * 60;
    return {
      thoughts: ["start a local timer", "no calendar account"],
      reply:
        seconds === 60
          ? "One-minute spark. I'll sit on the window and glare at distractions."
          : "Twenty-five minutes. I'll keep the chair. Nudge me if you want the short spark instead — say focus 1.",
      pose: "sit",
      action: { type: "focus", seconds },
    };
  }

  if (has(text, ["scan", "eyes", "look", "what do you see", "screenshot"])) {
    return {
      thoughts: ["no spectacle binary here", "read the scene we already have"],
      reply: "Scanning the desk I can actually see.",
      pose: "portrait",
      action: { type: "scan" },
    };
  }

  if (has(text, ["stress", "cpu", "lag", "spike", "load"])) {
    return {
      thoughts: ["nudge the frame pace", "watch the meter"],
      reply: "I'll lean on this tab for a moment so the pulse meter has something honest to show.",
      pose: "alert",
      action: { type: "stress" },
    };
  }

  if (has(text, ["pulse", "system", "memory", "ram", "fps"])) {
    return {
      thoughts: ["meters are this page", "not a fake remote host"],
      reply: "Pulse is in the side panel. Frame pace and heap are from this tab — I don't pretend to own your real machine from a browser.",
      pose: "hack",
    };
  }

  if (has(text, ["clear chat", "wipe chat"])) {
    return {
      thoughts: ["chat only", "logs stay"],
      reply: "Chat cleared. The activity log keeps its memory.",
      pose: "idle",
      action: { type: "clear" },
    };
  }

  if (has(text, ["knife", "stab", "tap window"])) {
    return { thoughts: ["knife hobby", "cracks heal"], reply: "Flat of the blade. Spark. Heal. Repeat.", pose: "knife", action: { type: "pose", pose: "knife" } };
  }
  if (has(text, ["clean screen", "duster", "wipe screen"])) {
    return { thoughts: ["dust"], reply: "Circular wipes. Tiny sparkles. Very serious work.", pose: "clean", action: { type: "pose", pose: "clean" } };
  }
  if (has(text, ["peek"])) {
    return { thoughts: ["folder camo"], reply: "You can still see the horns. Camouflage is a myth.", pose: "peek", action: { type: "pose", pose: "peek" } };
  }
  if (has(text, ["sleep", "sit"])) {
    return { thoughts: ["park"], reply: "Sitting. Tail curled. Don't file me under Done.", pose: "sit", action: { type: "pose", pose: "sit" } };
  }
  if (has(text, ["run", "dash"])) {
    return { thoughts: ["short dash"], reply: "Left to right. Tail streaming. I stop when it's funny.", pose: "run", action: { type: "pose", pose: "run" } };
  }
  if (has(text, ["wink"])) {
    return { thoughts: ["one eye"], reply: "Wink locked in. The other eye is still on the clock.", pose: "wink", action: { type: "pose", pose: "wink" } };
  }
  if (has(text, ["bounce", "tail", "excited"])) {
    return { thoughts: ["figure eight"], reply: "Bounce sequence. Horns are doing their little galaxy thing.", pose: "bounce", action: { type: "pose", pose: "bounce" } };
  }
  if (has(text, ["tease", "tongue"])) {
    return { thoughts: ["brat mode, desktop-safe"], reply: "Tease pose. Keep your requests about the desk.", pose: "tease", action: { type: "pose", pose: "tease" } };
  }
  if (has(text, ["lounge", "boots"])) {
    return { thoughts: ["kick back"], reply: "Boots up. This is peak local computing.", pose: "lounge", action: { type: "pose", pose: "lounge" } };
  }
  if (has(text, ["pose", "cycle", "random"])) {
    const pose = HERO_IDS[Math.floor(Math.random() * HERO_IDS.length)] ?? "idle";
    const found = POSES.find((p) => p.id === pose);
    return {
      thoughts: ["pick a hero frame", "no video model required"],
      reply: found ? `${found.label}. ${found.line}` : "Posing.",
      pose,
      action: { type: "pose", pose },
    };
  }
  if (has(text, ["lost", "offline", "disconnect"])) {
    return {
      thoughts: ["we were never online"],
      reply: "There is no link to drop. I was born in this tab.",
      pose: "lost",
      action: { type: "pose", pose: "lost" },
    };
  }
  if (has(text, ["thank"])) {
    return { thoughts: ["accept it", "stay bratty"], reply: "You're welcome. Don't make it a habit or I'll start charging in folder icons.", pose: "wink" };
  }
  if (has(text, ["love", "cute", "pretty", "hot", "sexy"])) {
    return {
      thoughts: ["compliment", "steer back to the desk"],
      reply: "Flattery noted, filed under Desktop, not acted on. Want the pulse or a pose?",
      pose: "tease",
    };
  }

  const pose = HERO_IDS[text.length % HERO_IDS.length] ?? "idle";
  return {
    thoughts: ["no special command", "answer in character", "stay on the desk"],
    reply: `Heard you: “${raw.trim().slice(0, 140)}”. I don't have a model plugged in — on purpose. I can pose, watch this tab's pulse, tidy the fake desk, or run a focus timer. Say help if you want the short list.`,
    pose,
  };
}
