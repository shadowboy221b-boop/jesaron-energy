/* One command to rebuild the whole site:  node build-all.js [https://jesaronenergy.com] */
const { execFileSync } = require("child_process");
const base = process.argv[2] || "https://jesaronenergy.com";
for (const [script, args] of [["build-site.js", [base]], ["build-pages.js", [base]], ["seo-post.js", [base]]]) {
  const out = execFileSync("node", [script, ...args], { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
  const last = out.trim().split("\n").filter(l => !/home: text not found/.test(l)).pop();
  console.log(script + " ok" + (last ? " | " + last.slice(0, 110) : ""));
}
