import { writeFileSync, mkdirSync } from "node:fs";

function main() {
  // One-line programmer joke under 140 chars, lands on the last few words
  const message = "My code works on my machine — because that's the only place I tested it.";

  const outputDir = "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(`${outputDir}/entry.txt`, message, "utf-8");
  console.log("Entry written:", message);
}

main();