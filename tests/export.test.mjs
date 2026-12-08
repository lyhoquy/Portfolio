import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";

const read = (file) => readFileSync(join("out", file), "utf8");
const home = read("index.html");
const routes = {
  "ban-may.html": "ban-may",
  "navigation.html": "traffic-navigation-dashboard",
  "afterhours.html": "afterhours",
};

test("the homepage links to exactly three featured projects and the English resume", () => {
  const links = Array.from(
    home.matchAll(/<a [^>]*href="\/projects\/([^/]+)\/"/g),
    (match) => match[1],
  );
  assert.deepEqual(links, Object.values(routes));
  assert.match(home, /<html lang="en"/);
  const resume = home.match(/href="\/([^"]+\.pdf)"/)?.[1];
  assert.ok(resume);
  assert.equal(read(resume).slice(0, 5), "%PDF-");
});

test("previous public addresses still lead to their case studies", () => {
  for (const [file, slug] of Object.entries(routes)) {
    assert.ok(read(file).includes(`url=/projects/${slug}/`));
    assert.match(read(`projects/${slug}/index.html`), /<h1[ >]/);
  }
});

test("every local link, image, script and frame resolves in the static export", () => {
  const slugs = [
    ...Object.values(routes),
    "vietnamese-food-recognition",
    "personal-portfolio",
  ];
  const pages = [
    "index.html",
    "controller.html",
    ...slugs.map((slug) => `projects/${slug}/index.html`),
  ];
  for (const file of pages) {
    const html = read(file);
    for (const [, value] of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
      const url = new URL(value, `https://local.test/${file}`);
      if (url.origin !== "https://local.test") continue;
      const path = decodeURIComponent(url.pathname);
      const target = join("out", path, path.endsWith("/") ? "index.html" : "");
      assert.ok(existsSync(target), `${file} links to missing ${value}`);
      if (url.hash && !path.endsWith(".svg")) {
        assert.ok(
          readFileSync(target, "utf8").includes(`id="${url.hash.slice(1)}"`),
          `${file} links to missing anchor ${value}`,
        );
      }
    }
  }
});
