import { readFileSync, existsSync } from "node:fs";

const errors = [];
const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const manifest = JSON.parse(readFileSync(new URL("../manifest.webmanifest", import.meta.url), "utf8"));
const serviceWorker = readFileSync(new URL("../service-worker.js", import.meta.url), "utf8");
const files = ["sabedoria.json", "comunidade.json", "resiliência.json", "história.json", "descoberta.json"];
const all = [];
const counts = {};

const requiredHtml = [
  ["idioma PT-PT", /<html[^>]+lang=["']pt-PT["']/i],
  ["objectivo único no título principal", /<h1[^>]*>Fazer as pessoas parar para pensar\.<\/h1>/i],
  ["propósito no subtítulo", /crescer através do pensamento/i],
  ["síntese opcional da reflexão", /id=.mTakeawayWrap./i],
  ["ocultação da síntese quando ausente", /mTakeawayWrap.*hidden\s*=\s*!x\.takeaway/s],
  ["atalho para o conteúdo", /class=["']skip-link["'][^>]*href=["']#feed["']/i],
  ["estado acessível do feed", /id=["']feedStatus["'][^>]*role=["']status["'][^>]*aria-live=["']polite["']/i],
  ["diálogo modal acessível", /role=["']dialog["'][^>]*aria-modal=["']true["']/i],
  ["nome acessível do diálogo", /aria-labelledby=["']mTitle["']/i],
  ["fecho do diálogo por Escape", /e\.key\s*===\s*["']Escape["']/],
  ["contenção do foco no diálogo", /e\.key\s*===\s*["']Tab["']/],
  ["suporte para movimento reduzido", /prefers-reduced-motion/],
  ["registo do service worker", /serviceWorker\.register/],
  ["carregamento do mapa de migração", /content\/id-migrations\.json/],
  ["migração de gostos e leituras", /migrateStoredIds/],
  ["migração de ligações partilhadas", /idMigrations\[String\(oldId\)\]/],
  ["contador actualizado", />1043</]
];
for (const [label, pattern] of requiredHtml) if (!pattern.test(html)) errors.push(`index.html: falta ${label}.`);

const moduleScripts = [...html.matchAll(/<script\b[^>]*type=["']module["'][^>]*>([\s\S]*?)<\/script>/gi)];
if (moduleScripts.length !== 1) errors.push(`index.html: esperado um script module, encontrados ${moduleScripts.length}.`);
else {
  try { new Function(`return (async () => { ${moduleScripts[0][1]}\n})()`); }
  catch (error) { errors.push(`index.html: erro de sintaxe no JavaScript: ${error.message}`); }
}
try { new Function(serviceWorker); }
catch (error) { errors.push(`service-worker.js: erro de sintaxe: ${error.message}`); }

for (const file of files) {
  const path = new URL(`../content/${file}`, import.meta.url);
  if (!existsSync(path)) errors.push(`Ficheiro em falta: content/${file}`);
  else {
    const entries = JSON.parse(readFileSync(path, "utf8"));
    counts[file] = entries.length;
    all.push(...entries);
  }
}
if (all.length < 1000) errors.push(`Biblioteca com apenas ${all.length} mensagens; são necessárias pelo menos 1000.`);
for (const [file, count] of Object.entries(counts)) if (count < 200) errors.push(`content/${file}: ${count} mensagens; mínimo 200.`);

const migrationPath = new URL("../content/id-migrations.json", import.meta.url);
if (!existsSync(migrationPath)) errors.push("Falta content/id-migrations.json.");
else {
  const migrations = JSON.parse(readFileSync(migrationPath, "utf8"));
  const validIds = new Set(all.map(item => item.id));
  const legacyIds = new Set(Object.keys(migrations));
  for (const [oldId, newId] of Object.entries(migrations)) {
    if (!/^\d+$/.test(oldId)) errors.push(`ID antigo inválido no mapa de migração: ${oldId}`);
    if (!Number.isInteger(newId) || !validIds.has(newId)) errors.push(`Migração ${oldId} aponta para um ID inexistente: ${newId}`);
    if (legacyIds.has(String(newId))) errors.push(`Migração não idempotente: o novo ID ${newId} também é uma chave antiga.`);
  }
}
if (!html.includes(`>${all.length}<`)) errors.push(`index.html: contador apresentado não corresponde ao total de ${all.length} reflexões.`);
if (manifest.lang !== "pt-PT" || manifest.start_url !== "./" || manifest.scope !== "./") errors.push("manifest.webmanifest: idioma ou âmbito PWA incorrecto.");
if (!/Fazer as pessoas parar para pensar/.test(manifest.description) || !/crescer através do pensamento/.test(manifest.description)) errors.push("manifest.webmanifest: descrição não reflecte a filosofia.");
for (const icon of manifest.icons ?? []) {
  if (!existsSync(new URL(`../${icon.src.replace(/^\.\//, "")}`, import.meta.url))) errors.push(`Ícone do manifesto em falta: ${icon.src}`);
}
for (const file of files) if (!serviceWorker.includes(`./content/${file}`)) errors.push(`service-worker.js: ${file} não está na cache offline.`);
if (!serviceWorker.includes("./content/id-migrations.json")) errors.push("service-worker.js: mapa de migração não está na cache offline.");

if (errors.length) {
  console.error("Validação da aplicação falhou:");
  for (const error of errors) console.error(`- ${error}`);
  process.exitCode = 1;
} else {
  console.log(`Validação da aplicação concluída: HTML, JavaScript, manifesto PWA, acessibilidade estrutural, migração de ${Object.keys(JSON.parse(readFileSync(migrationPath, "utf8"))).length} IDs e cache de ${all.length} reflexões verificados.`);
  console.log(Object.entries(counts).map(([file, count]) => `${file}: ${count}`).join(" | "));
}
