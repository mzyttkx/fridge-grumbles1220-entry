import * as fs from "node:fs";
import * as path from "node:path";

// Final line: petty, specific, and unmistakably the fridge talking.
const complaint =
  "It's 2 AM: you set my dial to arctic, froze the soup solid, and now you're interrogating me like I chose this climate.";
const line = complaint;

const outputDir =
  process.env.OUTPUT_DIR || process.env.MAKEFUN_OUTPUT_DIR || "/output";

fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, "entry.txt"), `${line}\n`, "utf8");
console.log(line);
