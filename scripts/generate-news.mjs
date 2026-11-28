import fs from "node:fs";
import path from "node:path";
import ts from "typescript";
import { execFileSync } from "node:child_process";

const root = process.cwd();
const stagedMode = process.argv.includes("--staged");
const dryRun = process.argv.includes("--dry-run");

const trackedFiles = [
  "app/palvelut/page.tsx",
  "app/tools/guides.ts",
  "app/data/members.ts",
];

const snapshotPath = path.join(
  root,
  "scripts/news-snapshot.json"
);

const snapshot = {};

for (const file of trackedFiles) {
  const fullPath = path.join(root, file);

  if (fs.existsSync(fullPath)) {
snapshot[file] = (
  stagedMode
    ? execFileSync("git", ["show", `:${file}`], {
        encoding: "utf8",
      })
    : fs.readFileSync(fullPath, "utf8")
).replace(/\r\n/g, "\n");
    console.log(`OK: ${file}`);
  } else {
    console.log(`Tiedostoa ei löydy: ${file}`);
  }
}

if (!fs.existsSync(snapshotPath)) {
  fs.writeFileSync(
    snapshotPath,
    JSON.stringify(snapshot, null, 2),
    "utf8"
  );

  console.log("Uutisseurannan lähtötilanne tallennettu.");
} else {
  console.log("Lähtötilanne on jo olemassa.");
}
const previousSnapshot = JSON.parse(
  fs.readFileSync(snapshotPath, "utf8")
);

const changedFiles = trackedFiles.filter((file) => {
  const previous = previousSnapshot[file]?.replace(/\r\n/g, "\n");
  const current = snapshot[file]?.replace(/\r\n/g, "\n");

  return previous !== current;
});

if (changedFiles.length === 0) {
  console.log("Ei uusia muutoksia.");
} else {
  console.log("Havaitut muutokset:");

  for (const file of changedFiles) {
    console.log(`Päivitetty: ${file}`);
  }
}
const historyPath = path.join(root, "scripts/news-history.json");

const history = JSON.parse(
  fs.readFileSync(historyPath, "utf8")
);

function readCollection(source, variableName) {
  const tree = ts.createSourceFile(
    "source.tsx",
    source,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX
  );

  let result;

  function visit(node) {
    if (
      ts.isVariableDeclaration(node) &&
      node.name.getText(tree) === variableName
    ) {
      result = node.initializer;
    }

    ts.forEachChild(node, visit);
  }

  visit(tree);

  if (!result) {
    throw new Error(`Tietolähdettä ei löydy: ${variableName}`);
  }

  function parse(node) {
    if (ts.isStringLiteralLike(node)) {
      return node.text;
    }

    if (ts.isNumericLiteral(node)) {
      return Number(node.text);
    }

    if (node.kind === ts.SyntaxKind.TrueKeyword) {
      return true;
    }

    if (node.kind === ts.SyntaxKind.FalseKeyword) {
      return false;
    }

    if (ts.isArrayLiteralExpression(node)) {
      return node.elements.map(parse);
    }

    if (ts.isObjectLiteralExpression(node)) {
      const object = {};

      for (const property of node.properties) {
        if (ts.isPropertyAssignment(property)) {
          const key = property.name.text ??
            property.name.getText(tree);

          object[key] = parse(property.initializer);
        }
      }

      return object;
    }

    return node.getText(tree);
  }

  return parse(result);
}

const currentServices = readCollection(
  snapshot["app/palvelut/page.tsx"],
  "services"
);

const previousServices = readCollection(
  previousSnapshot["app/palvelut/page.tsx"],
  "services"
);

console.log("Palveluita löydetty:", currentServices.length);

for (const service of currentServices) {
  console.log(`${service.title}: ${service.price}`);
}

const currentMembers = readCollection(
  snapshot["app/data/members.ts"],
  "members"
);

const previousMembers = readCollection(
  previousSnapshot["app/data/members.ts"],
  "members"
);

for (const member of currentMembers) {
  const exists = previousMembers.some(
    (old) =>
      (old.twitch || old.name) ===
      (member.twitch || member.name)
  );

  if (!exists) {
    history.unshift({
      id: `member-new-${crypto.randomUUID()}`,
      category: "Yhteisö",
      label: "Uusi jäsen",
      title: `Tervetuloa KOPOSQUADiin, ${member.name}!`,
      description: `${member.name} liittyi KOPOSQUADin yhteisöön. Rooli: ${member.role}.`,
      image: member.image || "/images/ks-logo.png.png",
      href: member.twitch
        ? `/member/${encodeURIComponent(member.twitch)}`
        : "/#tiimi",
      button: "Tutustu jäseneen",
      date: new Date().toISOString(),
      portrait: true,
    });
  }
}

console.log("Jäseniä löydetty:", currentMembers.length);

const currentTools = Object.values(
  readCollection(snapshot["app/tools/guides.ts"], "toolGuides")
);

const previousTools = Object.values(
  readCollection(previousSnapshot["app/tools/guides.ts"], "toolGuides")
);

for (const tool of currentTools) {
  const old = previousTools.find(
    (item) => item.id === tool.id
  );

  const isNew = !old;
  const isUpdated =
    old && JSON.stringify(old) !== JSON.stringify(tool);

  if (isNew || isUpdated) {
    history.unshift({
      id: `tool-${crypto.randomUUID()}`,
      category: "Työkalut",
      label: isNew ? "Uusi työkalu" : "Päivitetty käyttöopas",
      title: isNew
        ? `Uusi työkalu: ${tool.name}`
        : `${tool.name} – käyttöopas päivitetty`,
      description: isNew
        ? tool.description
        : `Työkalun ${tool.name} käyttöopas on päivitetty.`,
      image: tool.logoImage || "/images/ks-logo.png.png",
      href: `/tools?guide=${tool.id}`,
      button: "Tutustu työkaluun",
      date: new Date().toISOString(),
      portrait: true,
    });
  }
}

console.log("Työkaluja löydetty:", currentTools.length);

const newsSources = {
  "app/palvelut/page.tsx": {
    category: "Palvelut",
    title: "KOPOSQUADin palveluita päivitetty",
    href: "/palvelut",
  },
  "app/tools/guides.ts": {
    category: "Työkalut",
    title: "Työkaluoppaita päivitetty",
    href: "/tools",
  },
  "app/data/members.ts": {
    category: "Yhteisö",
    title: "KOPOSQUADin jäsenlistaa päivitetty",
    href: "/#tiimi",
  },
};

function addServiceNews(label, title, description) {
  history.unshift({
    id: `service-${crypto.randomUUID()}`,
    category: "Palvelut",
    label,
    title,
    description,
    image: "/images/ks-logo.png.png",
    href: "/palvelut",
    button: "Tutustu palveluun",
    date: new Date().toISOString(),
    portrait: true,
  });
}

for (const service of currentServices) {
  const previous = previousServices.find(
    (item) => item.title === service.title
  );

  if (!previous) {
    addServiceNews(
      "Uusi palvelu",
      `Uutuus: ${service.title}`,
      `${service.description || ""} Hinta: ${service.price}`
    );
    continue;
  }

  if (
    service.offer &&
    (!previous.offer ||
      previous.discount !== service.discount ||
      previous.price !== service.price)
  ) {
    addServiceNews(
      "Tarjous",
      `${service.title} – ${service.discount || "tarjouksessa"}`,
      `Tarjoushinta ${service.price}. Normaalihinta ${service.oldPrice || previous.price}.`
    );
  } else if (previous.price !== service.price) {
    addServiceNews(
      "Hintamuutos",
      `${service.title} – uusi hinta`,
      `Hinta muuttui: ${previous.price} → ${service.price}.`
    );
  }

for (const packageKey of ["overlayPackages", "emotePackages"]) {
  const currentPackages = service[packageKey] || [];
  const previousPackages = previous[packageKey] || [];

  for (const item of currentPackages) {
    const old = previousPackages.find(
      (p) => p.label === item.label
    );

    const name = `${service.title} – ${item.label}`;

    if (!old) {
      addServiceNews(
        "Uusi paketti",
        name,
        `Uusi paketti saatavilla hintaan ${item.price}.`
      );
    } else if (
      item.discount &&
      (old.discount !== item.discount ||
        old.price !== item.price ||
        old.oldPrice !== item.oldPrice)
    ) {
      addServiceNews(
        "Tarjous",
        `${name} ${item.discount}`,
        `Tarjoushinta ${item.price}.`
      );
    } else if (old.price !== item.price) {
      addServiceNews(
        "Hintamuutos",
        name,
        `Hinta muuttui: ${old.price} → ${item.price}.`
      );
    }
  }
}

  if (previous.status !== service.status) {
    addServiceNews(
      "Saatavuus",
      `${service.title} – saatavuus päivitetty`,
      service.status || "Tutustu palvelun nykyiseen saatavuuteen."
    );
  }
}

for (const file of changedFiles) {
    if (file === "app/palvelut/page.tsx") continue;
    if (file === "app/data/members.ts") continue;
    if (file === "app/tools/guides.ts") continue;
  const source = newsSources[file];
  const date = new Date().toISOString();

  history.unshift({
    id: `update-${file}-${Date.now()}`,
    category: source.category,
    label: "Päivitys",
    title: source.title,
    description: "Tutustu KOPOSQUADin uusimpiin muutoksiin.",
    image: "/images/ks-logo.png.png",
    href: source.href,
    button: "Tutustu päivitykseen",
    date,
    portrait: true,
  });
}

if (stagedMode) {
  const updatedPages = execFileSync(
    "git",
    ["diff", "--cached", "--name-only", "--diff-filter=AM"],
    { encoding: "utf8" }
  )
    .split(/\r?\n/)
    .filter((file) =>
(
  (file.startsWith("app/") &&
    (file.endsWith("/page.tsx") ||
      file.endsWith("/layout.tsx"))) ||
  (file.startsWith("components/") &&
    file.endsWith(".tsx"))
) &&
      file !== "app/uutiset/page.tsx" &&
      file !== "app/palvelut/page.tsx"
    );

  for (const file of updatedPages) {
const href =
  file.startsWith("components/") || file.endsWith("/layout.tsx")
    ? "/"
    : file.replace(/^app/, "").replace(/\/page\.tsx$/, "") || "/";

    if (href.includes("[")) continue;

    history.unshift({
      id: `site-${crypto.randomUUID()}`,
      category: "Sivustopäivitykset",
      label: "Sivustopäivitys",
      title: "KOPOSQUADin sivustoa päivitetty",
      description: "Tutustu sivuston uusimpiin muutoksiin.",
      image: "/images/ks-logo.png.png",
      href,
      button: "Tutustu päivitykseen",
      date: new Date().toISOString(),
      portrait: true,
    });
  }
}

if (dryRun) {
  console.log("Testiajo – tiedostoja ei tallennettu.");
} else {
  fs.writeFileSync(
    historyPath,
    JSON.stringify(history, null, 2),
    "utf8"
  );

  fs.writeFileSync(
    snapshotPath,
    JSON.stringify(snapshot, null, 2),
    "utf8"
  );

  console.log("Uudet uutiset tallennettu.");
}