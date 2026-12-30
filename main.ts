import { readFileSync, writeFileSync, readdirSync } from "node:fs";
const input = readdirSync("/input")[0];
const lines = readFileSync("/input/" + input, "utf8").split("\n");
lines.pop();
const answers = [];
for (const line of lines) {
  let fields = 1;
  let quoted = false;
  const length = line.length;
  for (let i = 0; i < length; i++) {
    const character = line[i];
    if (character === '"') {
      if (quoted && line[i + 1] === '"') {
        i++;
      } else {
        quoted = !quoted;
      }
    } else if (character === "," && !quoted) {
      fields++;
    }
  }
  answers.push(fields);
}
writeFileSync("/output/" + input.replace(/\.in$/, ".out"), answers.join("\n") + "\n");
