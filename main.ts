import { mkdirSync, writeFileSync } from "node:fs";

// One sentence: the funniest possible excuse for arriving late to a meeting.
const line = "Sorry I'm late — my alarm clock unionized, picketed the snooze button, and management is still in negotiations.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
