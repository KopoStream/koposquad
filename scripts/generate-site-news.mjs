import fs from "node:fs";
import crypto from "node:crypto";
import { execFileSync } from "node:child_process";

const git = (...args) =>
  execFileSync("git", args, { encoding: "utf8" }).trim();

const commit = process.argv[2] || "HEAD";
const hash = git("rev-parse", commit);

const files = git(
  "diff-tree",
  "--no-commit-id",
  "--name-only",
  "-r",
  commit
).split(/\r?\n/);

const pages = files.filter(
  (file) =>
    file.startsWith("app/") &&
    file.endsWith("/page.tsx") &&
    file !== "app/uutiset/page.tsx" &&
    file !== "app/palvelut/page.tsx"
);

const components = files.filter(
  (file) =>
    file.startsWith("components/") &&
    file.endsWith(".tsx")
);

if (!pages.length && !components.length) {
  console.log("Ei uusia sivustopäivityksiä.");
  process.exit(0);
}

const historyPath = "scripts/news-history.json";
const history = JSON.parse(
  fs.readFileSync(historyPath, "utf8")
);

const id = `site-${hash}`;

if (history.some((news) => news.id === id)) {
  console.log("Päivitys on jo uutisissa.");
  process.exit(0);
}

const title = git("show", "-s", "--format=%s", commit);

const routes = pages
  .map((file) =>
    file.replace(/^app/, "").replace(/\/page\.tsx$/, "") || "/"
  )
  .filter((route) => !route.includes("["));

const href = routes.length === 1 ? routes[0] : "";

const images = files.filter(
  (file) =>
    file.startsWith("public/") &&
    /\.(png|jpg|jpeg|webp)$/i.test(file) &&
    fs.existsSync(file)
);

const image = images.length
  ? "/" + images[0].replace(/^public\//, "")
  : "/images/publicog-image.png";

history.unshift({
  id,
  category: "Sivustopäivitykset",
  label: "Sivustopäivitys",
  title,
  description: `Sivuston uusi päivitys: ${title}.`,
  image,
  href,
  button: href ? "Tutustu päivitykseen" : "",
  date: git("show", "-s", "--format=%cI", commit),
  portrait: false,
});

fs.writeFileSync(
  historyPath,
  JSON.stringify(history, null, 2),
  "utf8"
);

console.log("Sivustopäivitys lisätty uutisiin.");