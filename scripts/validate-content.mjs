import { readFileSync } from "node:fs";

const themes = {
  Sabedoria: { file: "sabedoria.json", min: 1000000, max: 1999999 },
  Comunidade: { file: "comunidade.json", min: 2000000, max: 2999999 },
  Resiliência: { file: "resiliência.json", min: 3000000, max: 3999999 },
  História: { file: "história.json", min: 4000000, max: 4999999 },
  Descoberta: { file: "descoberta.json", min: 5000000, max: 5999999 }
};
const required = ["id", "title", "theme", "post", "question", "origin"];
const optionalText = ["action", "takeaway", "example"];
const discoveryFields = ["title", "post", "question", "action", "takeaway", "example"];
const discoverySeen = Object.fromEntries(discoveryFields.map(field => [field, new Set()]));
const errors = [];
const ids = new Set();
const counts = {};
const titles = new Set();
const posts = new Set();
let total = 0;

for (const [theme, config] of Object.entries(themes)) {
  let entries;
  try {
    entries = JSON.parse(readFileSync(new URL(`../content/${config.file}`, import.meta.url), "utf8"));
  } catch (error) {
    errors.push(`Não foi possível ler content/${config.file}: ${error.message}`);
    continue;
  }
  if (!Array.isArray(entries)) {
    errors.push(`content/${config.file} tem de conter um array JSON.`);
    continue;
  }
  counts[theme] = entries.length;
  total += entries.length;
  for (const [index, item] of entries.entries()) {
    for (const field of required) {
      if (item[field] === undefined || item[field] === null || String(item[field]).trim() === "") errors.push(`${config.file}, posição ${index}: campo obrigatório vazio: ${field}`);
    }
    if (!Number.isInteger(item.id)) errors.push(`${config.file}, posição ${index}: ID não inteiro.`);
    const normalizedTitle = String(item.title ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("pt-PT").replace(/\s+/g, " ").trim();
    if (normalizedTitle && titles.has(normalizedTitle)) errors.push(`Título duplicado (normalizado): ${item.title}`);
    if (normalizedTitle) titles.add(normalizedTitle);
    const normalizedPost = String(item.post ?? "").replace(/\s+/g, " ").trim();
    if (normalizedPost && posts.has(normalizedPost)) errors.push(`Texto principal duplicado: ${item.id}`);
    if (normalizedPost) posts.add(normalizedPost);
    for (const field of optionalText) if (item[field] !== undefined && item[field] !== null && (typeof item[field] !== "string" || !item[field].trim())) errors.push(`${config.file}, entrada ${item.id}: ${field} tem de ser texto não vazio quando existe.`);
    if (item.example && item.example === item.post) errors.push(`${config.file}, entrada ${item.id}: example repete literalmente o post.`);
    if (theme === "Descoberta") for (const field of discoveryFields) { const value = String(item[field] ?? "").trim().toLocaleLowerCase("pt-PT"); if (value && discoverySeen[field].has(value)) errors.push(`${config.file}, entrada ${item.id}: valor repetido no campo ${field}.`); if (value) discoverySeen[field].add(value); }
    if (item.origin === "Prática Sapientia — História") errors.push(`Origem genérica sem rastreabilidade: ${item.id}`);
    if (ids.has(item.id)) errors.push(`ID duplicado globalmente: ${item.id}`);
    ids.add(item.id);
    if (item.theme !== theme) errors.push(`${config.file}, entrada ${item.id}: tema esperado "${theme}", encontrado "${item.theme}".`);
    if (!Number.isInteger(item.id) || item.id < config.min || item.id > config.max) errors.push(`${config.file}, entrada ${item.id}: ID fora do intervalo ${config.min}–${config.max}.`);
  }
}
if ((counts.Sabedoria ?? 0) < 200) errors.push(`Sabedoria tem ${counts.Sabedoria ?? 0} entradas; mínimo editorial definido: 200.`);
if ((counts.Descoberta ?? 0) < 200) errors.push(`Descoberta tem ${counts.Descoberta ?? 0} entradas; mínimo editorial definido: 200.`)
if (errors.length) {
  console.error("Validação de conteúdos falhou:");
  for (const error of errors) console.error(`- ${error}`);
  process.exitCode = 1;
} else {
  console.log(`Validação concluída: ${total} entradas; IDs globais únicos e nos intervalos temáticos; títulos e textos principais sem duplicados exactos; campos essenciais preenchidos; Sabedoria e Descoberta ≥ 200.`);
  console.log(Object.entries(counts).map(([theme, count]) => `${theme}: ${count}`).join(" | "));
}
