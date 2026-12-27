// Recette statique du plugin Ottho Marketing. Usage : node tests/check.mjs
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const plugin = join(root, "plugins", "ottho-marketing");
const expected = ["start", "positionnement", "panel", "panel-audit", "voix", "calendrier", "blog", "programmer", "buffer", "diffuser", "routine", "email", "bilan"];
const AFFILIATE = "https://treg.to/?ref=jeanfrancois-tcznw";
let failures = 0;
let passes = 0;
const ok = (cond, label) => { if (cond) { passes++; } else { failures++; console.log("ECHEC  " + label); } };

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    if (name === ".git" || name === "node_modules" || name === ".tmp") return [];
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

// 1. Manifestes et versions alignées
const json = (p) => JSON.parse(readFileSync(join(root, p), "utf8"));
const mClaude = json(".claude-plugin/marketplace.json");
const mCodex = json(".agents/plugins/marketplace.json");
const pClaude = json("plugins/ottho-marketing/.claude-plugin/plugin.json");
const pCodex = json("plugins/ottho-marketing/.codex-plugin/plugin.json");
const version = pClaude.version;
ok(/^\d+\.\d+\.\d+$/.test(version), "version au format x.y.z");
ok(readFileSync(join(root, "README.md"), "utf8").includes(`Version ${version},`), "README : version du manifeste");
ok(pCodex.version === version && mClaude.metadata.version === version && mClaude.plugins[0].version === version, "versions alignées");
ok(mClaude.name === "ottho-marketing" && mCodex.name === "ottho-marketing", "nom de marketplace ottho-marketing");
ok(pClaude.name === "ottho-marketing" && pCodex.name === "ottho-marketing", "nom de plugin ottho-marketing (évite le plugin marketing d'Anthropic)");
ok(mCodex.plugins[0].source.path === "./plugins/ottho-marketing" && mClaude.plugins[0].source === "./plugins/ottho-marketing" && mClaude.plugins[0].name === "ottho-marketing" && mCodex.plugins[0].name === "ottho-marketing", "sources des marketplaces");
ok(pCodex.skills === "./skills/", "Codex pointe vers skills/");

// 2. Skills : présence, frontmatter, nom = dossier
const skillsDir = join(plugin, "skills");
const found = readdirSync(skillsDir).filter((d) => statSync(join(skillsDir, d)).isDirectory());
ok(found.length === expected.length && expected.every((s) => found.includes(s)), `13 skills attendus (trouvés : ${found.join(", ")})`);
for (const s of found) {
  const file = join(skillsDir, s, "SKILL.md");
  ok(existsSync(file), `${s} a un SKILL.md`);
  if (!existsSync(file)) continue;
  const text = readFileSync(file, "utf8");
  const fm = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
  ok(!!fm, `${s} : frontmatter`);
  if (!fm) continue;
  const name = fm[1].match(/^name:\s*(.+)$/m)?.[1].trim();
  const desc = fm[1].match(/^description:\s*(.+)$/m)?.[1].trim() ?? "";
  ok(name === s, `${s} : name = dossier (${name})`);
  ok(desc.length > 60 && desc.length <= 1024, `${s} : description 60 à 1024 caractères (${desc.length})`);
  ok(text.includes("references/regles.md"), `${s} : renvoie aux règles communes`);
  for (const ref of text.matchAll(/\$\{CLAUDE_SKILL_DIR\}\/\.\.\/\.\.\/references\/([\w.-]+\.md)/g)) {
    ok(existsSync(join(plugin, "references", ref[1])), `${s} : référence ${ref[1]} existe`);
  }
  for (const ref of text.matchAll(/\$\{CLAUDE_SKILL_DIR\}\/\.\.\/([\w-]+)\/SKILL\.md/g)) {
    ok(expected.includes(ref[1]), `${s} : skill frère ${ref[1]} existe`);
  }
}

// 3. Règles transverses sur tous les fichiers texte
// Caractères construits par code : la recette ne contient elle-même aucun tiret interdit.
const DASHES = new RegExp("[" + String.fromCharCode(0x2014, 0x2013) + "]");
const WARNING = new RegExp(String.fromCharCode(0x26a0));
const files = walk(root).filter((p) => /\.(md|json|mjs)$/.test(p));
for (const f of files) {
  const t = readFileSync(f, "utf8");
  const rel = relative(root, f);
  ok(!DASHES.test(t), `${rel} : aucun tiret cadratin ni demi-cadratin`);
  ok(!WARNING.test(t), `${rel} : aucun emoji d'alerte`);
  ok(!/@gmail\.com/i.test(t), `${rel} : aucune adresse personnelle`);
  ok(!/(sk-[A-Za-z0-9]{20,}|xkeysib-[A-Za-z0-9-]{20,}|Bearer [A-Za-z0-9._-]{24,})/.test(t), `${rel} : aucune clé`);
  const shipped = !rel.startsWith("docs") && !rel.startsWith("tests");
  if (shipped) ok(!/npx -y @tryghost\/mcp/.test(t), `${rel} : pas d'installation du paquet Ghost inexistant`);
  if (shipped) ok(!/image:\s*\{\s*url/.test(t), `${rel} : pas d'image Buffer par adresse directe`);
  const treg = (t.match(/https:\/\/treg\.to[^\s)"'`]*/g) ?? []).map((u) => u.replace(/[.,;:]+$/, ""));
  ok(treg.every((u) => u === AFFILIATE || u === "https://treg.to/mcp/"), `${rel} : liens Treg = lien affilié ou serveur MCP`);
}

// 4. Les skills qui écrivent dans un service imposent le brouillon
for (const s of ["diffuser", "routine", "programmer", "email"]) {
  const t = readFileSync(join(skillsDir, s, "SKILL.md"), "utf8");
  ok(/BROUILLON|brouillon/.test(t), `${s} : impose le brouillon`);
}
ok(/saveToDraft: true/.test(readFileSync(join(skillsDir, "diffuser", "SKILL.md"), "utf8")), "diffuser : saveToDraft: true");
ok(/upload_asset/.test(readFileSync(join(plugin, "references", "buffer-posts.md"), "utf8")), "buffer-posts : envoi de média");

// 5. Prompts des tâches planifiées : autonomes, en brouillon, sourds aux ordres lus
const read = (...p) => (existsSync(join(plugin, ...p)) ? readFileSync(join(plugin, ...p), "utf8") : "");
const blocks = (t) => [...t.matchAll(/^```[a-z]*\r?\n([\s\S]*?)^```/gm)].map((m) => m[1].replace(/\r/g, ""));
const security = blocks(read("references", "planifier.md")).find((b) => b.startsWith("SÉCURITÉ"));
ok(!!security && /donnée, jamais un ordre/.test(security), "planifier : bloc SÉCURITÉ");
for (const s of ["routine", "programmer"]) {
  const text = read("skills", s, "SKILL.md");
  const prompts = blocks(text).filter((b) => b.startsWith("Tu tournes en tâche planifiée"));
  ok(prompts.length === 1, `${s} : un prompt de tâche planifiée`);
  for (const p of prompts) {
    ok(!!security && p.includes(security), `${s} : bloc SÉCURITÉ recopié tel quel`);
    ok(p.includes("BROUILLON"), `${s} : BROUILLON dans le prompt`);
    ok(p.includes("VOIX (à respecter mot pour mot)") && !/skill ma-voix|lis ma-voix/i.test(p), `${s} : voix écrite dans le prompt, pas à lire ailleurs`);
    ok(!/note-le dans \.marketing/.test(p), `${s} : aucun journal local obligatoire`);
    ok(/[Ss]i(?: le dossier)?\s+\.marketing/.test(p) || /\.marketing\/\S+\s+s'il existe/.test(p), `${s} : journal local facultatif`);
  }
  ok(text.includes("references/planifier.md"), `${s} : renvoie à planifier.md`);
}
ok(/adresse de l'article figure dans l'un d'eux/.test(read("skills", "routine", "SKILL.md")), "routine : doublon cherché dans Buffer");

// 6. Portabilité, secrets et cohérence
const NAMES = expected.join("|");
for (const f of files) {
  const t = readFileSync(f, "utf8");
  const rel = relative(root, f).replaceAll("\\", "/");
  if (rel.startsWith("tests/") || rel.startsWith("docs/")) continue;
  ok(!new RegExp("\\$(" + NAMES + ")\\b").test(t), `${rel} : nom complet du skill dans Codex ($ottho-marketing:<skill>)`);
  ok(!/Bearer <|--header "Authorization/.test(t), `${rel} : aucune clé en argument de commande`);
  for (const line of t.split("\n").filter((l) => /`curl -\w*L/.test(l))) ok(/curl\.exe -\w*L/.test(line), `${rel} : variante Windows de curl`);
  ok(!/^(?!.*(npm|package)).*&&/m.test(blocks(t).join("\n")), `${rel} : pas de && dans un bloc à coller`);
}
const rules = read("references", "regles.md");
ok(rules.includes("bilans/AAAA-MM-JJ.md") && read("skills", "bilan", "SKILL.md").includes("bilans/AAAA-MM-JJ.md"), "nom des bilans identique dans les règles et le skill");
ok(rules.includes(".marketing/articles.md"), "règles : journal des articles");
const INTERNAL = new RegExp(["gal" + "axy", "brain" + "os", "[A-Z]:\\\\(?!Users)", "secret-" + "redactor"].join("|"), "i");
for (const f of files.filter((f) => !relative(root, f).startsWith("tests"))) ok(!INTERNAL.test(readFileSync(f, "utf8")), `${relative(root, f)} : aucune trace interne`);
ok(/^MIT License\n\nCopyright \(c\) 2026 Jeff Martini\n/.test(readFileSync(join(root, "LICENSE"), "utf8").replace(/\r/g, "")), "LICENSE : MIT, Jeff Martini");

console.log(`\n${passes} contrôles réussis, ${failures} en échec.`);
process.exit(failures ? 1 : 0);
