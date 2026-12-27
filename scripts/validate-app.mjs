import { readFileSync, existsSync } from "node:fs";

const errors = [];
const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const manifest = JSON.parse(readFileSync(new URL("../manifest.webmanifest", import.meta.url), "utf8"));
const serviceWorker = readFileSync(new URL("../service-worker.js", import.meta.url), "utf8");

const requiredHtml = [
  ['idioma PT-PT', /<html[^>]+lang=["']pt-PT["']/i],
  ['título com o propósito único', /<h1[^>]*>Ajudar uma pessoa a crescer através do pensamento\.<\/h1>/i],
  ['atalho para o conteúdo', /class=["']skip-link["'][^>]*href=["']#feed["']/i],
  ['estado acessível do feed', /id=["']feedStatus["'][^>]*role=["']status["'][^>]*aria-live=["']polite["']/i],
  ['diálogo modal acessível', /role=["']dialog["'][^>]*aria-modal=["']true["']/i],
  ['nome acessível do diálogo', /aria-labelledby=["']mTitle["']/i],
  ['fecho do diálogo por Escape', /e\.key===['"]Escape['"]/],
  ['contenção do foco no diálogo', /e\.key===['"]Tab['"]/],
  ['suporte para movimento reduzido', /prefers-reduced-motion/],
  ['registo do service worker', /serviceWorker\.register/],
  ['descrição social alinhada', /name=["']twitter:description["'] content=["']Ajudar uma pessoa a crescer através do pensamento\./i]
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

const files = ["sabedoria.json", "comunidade.json", "resiliência.json", "história.json", "descoberta.json"];
let total = 0;
for (const file of files) {
  const path = new URL(`../content/${file}`, import.meta.url);
  if (!existsSync(path)) errors.push(`Ficheiro em falta: content/${file}`);
  else total += JSON.parse(readFileSync(path, "utf8")).length;
}
if (!html.includes(`>${total}<`)) errors.push(`index.html: o contador apresentado não corresponde ao total de ${total} reflexões.`);
if (html.includes(">638<")) errors.push("index.html: contador antigo de 638 reflexões.");

if (manifest.lang !== "pt-PT" || manifest.start_url !== "./" || manifest.scope !== "./") errors.push("manifest.webmanifest: idioma ou âmbito PWA incorrecto.");
for (const icon of manifest.icons ?? []) {
  if (!existsSync(new URL(`../${icon.src.replace(/^\.\//, "")}`, import.meta.url))) errors.push(`Ícone do manifesto em falta: ${icon.src}`);
}
for (const file of files) if (!serviceWorker.includes(`./content/${file}`)) errors.push(`service-worker.js: ${file} não está na cache offline.`);

if (errors.length) {
  console.error("Validação da aplicação falhou:");
  for (const error of errors) console.error(`- ${error}`);
  process.exitCode = 1;
} else {
  console.log(`Validação da aplicação concluída: HTML, JavaScript, manifesto PWA, acessibilidade estrutural e cache de ${total} reflexões verificados.`);
}
