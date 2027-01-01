/**
 * Brings what the editors publish in Passage to Axiom into this repository.
 * It asks the app for its list, saves the files of anything new exactly as the app made them, takes out what was unpublished, and writes the lists and front pages again.
 * If the app can't be reached or its list is wrong, nothing changes and the run shows a warning. Something missing from the list is never deleted: only an entry marked as taken down is.
 */
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const REPO = process.env.GITHUB_REPOSITORY || "OpenControls-AI/ontologies", NAMES = "https://opencontrols.ai/ontology";
const PAGES = `https://${REPO.split("/")[0].toLowerCase()}.github.io/${REPO.split("/")[1]}`;
const LIST = "ontologies.json", START = "<!-- list: written by the publishing job -->", END = "<!-- end of list -->";
const ID = /^[0-9a-hjkmnp-tv-z]{6}$/, FOLDER = /^[A-Za-z0-9](?:[A-Za-z0-9.-]{0,60}[A-Za-z0-9])?$/, FILE = /^[A-Za-z0-9][A-Za-z0-9._-]{0,180}\.(?:html|ttl|owl|rdf|jsonld|json|svg)$/;
const NAME = [[/-model\.html$/, "Model"], [/-vocabulary\.html$/, "Vocabulary"], [/-semantics\.html$/, "Semantics"], [/-use-cases\.html$/, "Use cases"], [/-checks\.html$/, "Checks and results"], [/-diagram\.svg$/, "Diagram"], [/-checks\.ttl$/, "Checking file (SHACL)"], [/\.schema\.json$/, "Schema in GRC Schema's layout"], [/\.jsonld$/, "JSON-LD schema"], [/\.ttl$/, "Data file (OWL, Turtle)"]];
const named = (f) => NAME.find(([x]) => x.test(f))?.[1] ?? f, order = (f) => { const n = NAME.findIndex(([x]) => x.test(f)); return n < 0 ? 99 : n; };

const need = (ok, why) => { if (!ok) throw new Error(why); }, words = (x, most) => typeof x === "string" && x.length <= most;
export const goodFolder = (x) => words(x, 62) && FOLDER.test(x) && !x.includes("..") && !/^(?:index\.html|readme\.md)$/i.test(x);
/** Everything the app sends is checked before anything is written. */
export function checkItem(x) { need(x && ID.test(x.id) && goodFolder(x.folder) && words(x.at, 40) && !Number.isNaN(Date.parse(x.at)) && typeof x.up === "boolean", "The app's list has an entry that isn't right."); return x; }
export function checkSent(s, item) {
  need(s && s.id === item.id && s.folder === item.folder && s.at === item.at, `${item.id}/${item.folder} isn't the one the list names.`);
  need(words(s.version, 40) && words(s.title, 500) && words(s.about, 20_000) && words(s.license, 2500) && words(s.notes, 2000) && Array.isArray(s.editors) && s.editors.length <= 50 && s.editors.every((e) => words(e, 300)), `${item.id}/${item.folder} has a field that isn't right.`);
  need(Array.isArray(s.files) && s.files.length > 0 && s.files.length <= 20 && new Set(s.files.map((f) => String(f?.path).toLowerCase())).size === s.files.length, `${item.id}/${item.folder} has a list of files that isn't right.`);
  for (const f of s.files) { need(words(f.path, 200) && FILE.test(f.path) && !f.path.includes("..") && f.path !== "index.html" && words(f.text, 15_000_000), `${item.id}/${item.folder} has a file that isn't right.`); if (/\.(html|svg)$/.test(f.path)) need(!/<(?:script|iframe|object|embed|foreignobject|base|form)\b|<meta[^>]+http-equiv|(?:href|src)\s*=\s*["']?\s*javascript:|<[^>]*\son[a-z]+\s*=/i.test(f.text), `${f.path} holds something that would run in a browser.`); }
  return s;
}

const E = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`), day = (at) => new Date(at).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "America/Los_Angeles" });
const web = (s) => /^https:\/\/[^\s<>"]+$/i.test(s), a = (href, text) => `<a href="${E(href)}">${E(text)}</a>`, md = (s) => s.replace(/\s+/g, " ").trim().replace(/[\\`*_[\]<>|#&@!]/g, (c) => `\\${c}`).replace(/:\/\//g, ":&#47;&#47;");
const page = (title, body) => `<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${E(title)}</title><style>body{font:17px/1.6 Arial,Helvetica,sans-serif;color:#111;background:#fff;max-width:46rem;margin:0 auto;padding:2.5rem 1.25rem 4rem}h1{font-size:2.1rem;line-height:1.2;color:#005a9c;margin:0 0 .5rem}h2{font-size:1.4rem;color:#005a9c;font-weight:400;margin:2rem 0 .5rem}h3{font-size:1.05rem;margin:1.25rem 0 .25rem}a{color:#034575}li{margin:.35rem 0}.fine{color:#444;font-size:.95rem}code,p{overflow-wrap:anywhere}</style></head><body>\n${body}\n</body></html>\n`;
const OURS = "https://creativecommons.org/licenses/by/4.0/", QUOTED = "Words quoted from the source documents stay under those documents' own terms.";
const links = (v, at) => `<ul>${v.files.map((f) => `<li>${a(at + f, named(f))}</li>`).join("")}</ul>`;
export function onePage(x) {
  const [now, ...old] = x.versions; return page(x.title, `<p class="fine">${a("../", "All ontologies")}</p><h1>${E(x.title)}</h1><p class="fine">Version ${E(now.version)}, published ${E(day(now.at))}</p><p>${E(x.about)}</p>${links(now, `${now.folder}/`)}<h2>About it</h2><p>Permanent name: <code>${E(`${NAMES}/${x.id}`)}</code></p><p>Editors: ${E(x.editors.join(", ") || "Not named")}</p><p>License: ${web(x.license) ? a(x.license, x.license === OURS ? "CC BY 4.0" : x.license) : E(x.license || "None stated")}. ${E(QUOTED)}</p><p>It is not a standard, and no standards body has endorsed it.</p>${old.length ? `<h2>Earlier versions</h2>${old.map((v) => `<h3>Version ${E(v.version)}, ${E(day(v.at))}</h3>${links(v, `${v.folder}/`)}`).join("")}` : ""}`);
}
export const frontPage = (all) => page("OpenControls ontologies", `<h1>OpenControls ontologies</h1>${all.length ? `<ul>${all.map((x) => `<li>${a(`${x.id}/`, x.title)}, version ${E(x.versions[0].version)}</li>`).join("")}</ul>` : "<p>None published yet.</p>"}<p class="fine">${a(`https://github.com/${REPO}`, "Repository and issue list")}</p>`);
export const readme = (x) => `# ${md(x.title)}\n\n${md(x.about)}\n\n[Read it as web pages](${PAGES}/${x.id}/)\n\n- **ID:** ${x.id}\n- **Permanent name:** \`${NAMES}/${x.id}\`\n- **Latest version:** ${md(x.versions[0].version)}\n- **Editors:** ${x.editors.map(md).join(", ") || "Not named"}\n- **License:** ${web(x.license) ? `<${x.license}>` : md(x.license) || "None stated"}. ${QUOTED}\n\nIt is not a standard, and no standards body has endorsed it.\n\n## Versions\n\n| Version | Published | What changed |\n|---|---|---|\n${x.versions.map((v, i) => `| [${md(v.version)}](${v.folder}/) | ${day(v.at)} | ${md(v.notes) || (i === x.versions.length - 1 ? "First version" : "")} |`).join("\n")}\n`;
const table = (all) => `${START}\n| Name | ID | Latest version | Read it |\n|---|---|---|---|\n${all.length ? all.map((x) => `| [${md(x.title)}](${x.id}/) | \`${x.id}\` | ${md(x.versions[0].version)} | [Web pages](${PAGES}/${x.id}/) |`).join("\n") : "| None published here yet | | | |"}\n${END}`;

/** `get(path)` answers with what the app has at that path. Returns one line for each change. */
export async function sync(root, get, skip = (e) => { throw e; }) {
  const list = await get(""); need(list?.format === "passage-to-axiom-online/1" && Array.isArray(list.items) && list.items.length <= 2000, "The app's list isn't right."); const items = [];
  for (const x of list.items) try { items.push(checkItem(x)); } catch (e) { skip(e); }
  const at = (...p) => join(root, ...p), all = existsSync(at(LIST)) ? JSON.parse(readFileSync(at(LIST), "utf8")) : [], done = [], sent = [];
  const had = (x) => all.find((y) => y.id === x.id)?.versions.find((v) => v.folder === x.folder);
  for (const x of items) if (x.up && had(x)?.at !== x.at) try { sent.push(checkSent(await get(`/${x.id}/${x.folder}`), x)); } catch (e) { skip(e); } // Read and checked before anything is written. One that is wrong doesn't hold back the others.
  for (const x of items) if (!x.up) { const one = all.find((y) => y.id === x.id), v = had(x); if (!v || v.at > x.at) continue; one.versions = one.versions.filter((y) => y !== v); rmSync(at(x.id, x.folder), { recursive: true, force: true }); if (!one.versions.length) { all.splice(all.indexOf(one), 1); rmSync(at(x.id), { recursive: true, force: true }); } done.push(`Unpublish ${one.title} ${v.version}`); }
  for (const s of sent) {
    let one = all.find((y) => y.id === s.id); if (!one) all.push((one = { id: s.id, versions: [] })); rmSync(at(s.id, s.folder), { recursive: true, force: true }); mkdirSync(at(s.id, s.folder), { recursive: true });
    for (const f of s.files) writeFileSync(at(s.id, s.folder, f.path), f.text);
    one.versions = [...one.versions.filter((v) => v.folder !== s.folder), { version: s.version, folder: s.folder, at: s.at, notes: s.notes, files: s.files.map((f) => f.path).sort((x, y) => order(x) - order(y)) }].sort((x, y) => y.at.localeCompare(x.at));
    if (one.versions[0].at === s.at) Object.assign(one, { title: s.title, about: s.about, editors: s.editors, license: s.license }); done.push(`Publish ${s.title} ${s.version}`);
  }
  if (!done.length && existsSync(at("index.html"))) return done;
  all.sort((x, y) => x.title.localeCompare(y.title)); writeFileSync(at(LIST), `${JSON.stringify(all, null, 2)}\n`); writeFileSync(at("index.html"), frontPage(all));
  for (const x of all) { writeFileSync(at(x.id, "index.html"), onePage(x)); writeFileSync(at(x.id, "README.md"), readme(x)); }
  const top = existsSync(at("README.md")) ? readFileSync(at("README.md"), "utf8") : "", i = top.indexOf(START), j = top.indexOf(END); if (i >= 0 && j > i) writeFileSync(at("README.md"), top.slice(0, i) + table(all) + top.slice(j + END.length));
  return done.length ? done : ["Write the first lists"];
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const FROM = process.env.FROM || "https://ocontology.pplx.app/port/5000/api/online";
  const get = async (path) => { const r = await fetch(FROM + path, { signal: AbortSignal.timeout(60_000), redirect: "error" }); need(r.ok && /json/.test(r.headers.get("content-type") ?? ""), `The app didn't answer with its list (${r.status}). Nothing was changed.`); return r.json(); };
  const warn = (e) => console.log(`::warning::${String(e.message).replace(/\s+/g, " ")}`); let done = []; try { done = await sync(process.cwd(), get, warn); } catch (e) { warn(e); }
  const title = done.length > 1 ? `${done.length} changes from Passage to Axiom\n\n${done.join("\n")}` : done[0] ?? "";
  if (title) writeFileSync(process.env.MESSAGE || "/tmp/message.txt", `${title.replace(/[\x00-\x09\x0b-\x1f]/g, " ")}\n`); console.log(done.join("\n") || "Nothing new.");
}
