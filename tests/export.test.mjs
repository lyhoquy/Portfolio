import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import legacyLinks from "../lib/legacy-links.json" with { type: "json" };

const fileFor = (path) =>
  join("out", path, path.endsWith("/") ? "index.html" : "");
const read = (path) => readFileSync(fileFor(path), "utf8");
const home = read("/");
const projects = Array.from(
  home.matchAll(/<a [^>]*href="(\/projects\/[^/]+\/)"/g),
  (m) => m[1],
);
const pages = ["/", "/controller.html", ...projects];

test("the site consistently identifies Ly Ho as a frontend developer", () => {
  assert.match(home, /<title>Ly Ho — Frontend Developer<\/title>/);
  assert.match(home, /<h1[^>]*>Ly Ho</);
  assert.match(home, /<p class="role">Frontend Developer<\/p>/);
  assert.match(home, /Kiandas/);
  for (const path of pages) {
    const html = read(path);
    assert.match(html, /<html lang="en"/);
    assert.doesNotMatch(
      html,
      /Hồ Quý Ly|Ly Hồ|Bàn Máy|UI\s*\/\s*UX|Ho-Quy-Ly-CV|\/projects\/ban-may/i,
    );
  }
});

test("the project cards lead to unique case studies, including Table Desk", () => {
  assert.equal(new Set(projects).size, projects.length);
  assert.ok(projects.includes("/projects/table-desk/"));
  assert.match(
    read("/projects/table-desk/"),
    /<title>Table Desk \| Ly Ho<\/title>/,
  );
  assert.match(read("/controller.html"), /<title>Table Desk/);
  for (const path of projects) assert.match(read(path), /<h1[ >]/);
  const rendered = readdirSync("out/projects", { withFileTypes: true })
    .filter((item) => item.isDirectory())
    .map((item) => `/projects/${item.name}/`)
    .filter((path) => !(path in legacyLinks));
  assert.deepEqual(rendered.sort(), [...projects].sort());
});

test("legacy links resolve and the resume is optional", () => {
  const hasResume = existsSync("public/Ly-Ho-Resume.pdf");
  assert.equal(home.includes('href="/Ly-Ho-Resume.pdf"'), hasResume);
  if (!hasResume) assert.ok(home.includes('href="#experience"'));
  for (const [path, target] of Object.entries(legacyLinks)) {
    if (path.endsWith(".pdf")) {
      if (!hasResume) {
        assert.equal(existsSync(fileFor(path)), false);
        continue;
      }
      const pdf = readFileSync(fileFor(target));
      assert.equal(pdf.subarray(0, 5).toString(), "%PDF-");
      assert.deepEqual(readFileSync(fileFor(path)), pdf);
    } else {
      assert.ok(read(path).includes(`url=${target}`));
      assert.ok(projects.includes(target) || target === "/#projects");
    }
  }
});

test("internal links, icons, images, scripts and frames resolve", () => {
  for (const file of pages) {
    for (const [, value] of read(file).matchAll(/\s(?:href|src)="([^"]+)"/g)) {
      const url = new URL(value, `https://local.test${file}`);
      if (url.origin !== "https://local.test") continue;
      const path = decodeURIComponent(url.pathname);
      assert.ok(existsSync(fileFor(path)), `${file} links to missing ${value}`);
      if (url.hash)
        assert.ok(
          read(path).includes(`id="${url.hash.slice(1)}"`),
          `${file} links to missing anchor ${value}`,
        );
    }
  }
});
