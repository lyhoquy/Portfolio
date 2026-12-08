import { execSync } from "node:child_process";
import { copyFileSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import legacyLinks from "../lib/legacy-links.json" with { type: "json" };

// Keep the same command on Windows, macOS and Linux.
execSync("next build", {
  env: { ...process.env, STATIC_EXPORT: "1" },
  stdio: "inherit",
});

// Static hosts do not run Next.js redirects. Generate aliases only in out/.
for (const [source, destination] of Object.entries(legacyLinks)) {
  const file = join("out", source, source.endsWith("/") ? "index.html" : "");
  mkdirSync(dirname(file), { recursive: true });
  if (source.endsWith(".pdf")) {
    if (existsSync(join("out", destination)))
      copyFileSync(join("out", destination), file);
    continue;
  }
  writeFileSync(
    file,
    `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<title>Portfolio</title>
<meta name="robots" content="noindex">
<meta http-equiv="refresh" content="0; url=${destination}">
</head><body><a href="${destination}">View project portfolio</a></body></html>\n`,
  );
}
