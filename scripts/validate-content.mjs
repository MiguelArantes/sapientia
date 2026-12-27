import { readFileSync } from "node:fs";

const themes = {
  Sabedoria: { file: "sabedoria.json", min: 1000001, max: 1999999 },
  Comunidade: { file: "comunidade.json", min: 2000001, max: 2999999 },
  Resiliência: { file: "resiliência.json", min: 3000001, max: 3999999 },
  História: { file: "história.json", min: 4000001, max: 4999999 },
  Descoberta: { file: "descoberta.json", min: 5000001, max: 5999999 }
};
const required = ["id", "title", "theme", "post", "question", "origin"];
const optionalText = ["angle", "action", "takeaway", "example"];
const uniqueFields = ["title", "post", "question", "action", "takeaway", "example"];
const errors = [];
const ids = new Set();
const values = Object.fromEntries(uniqueFields.map(field => [field, new Set()]));
const counts = {};
const genericOrigins = {};
const all = [];
const normalize = value => String(value ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("pt-PT").replace(/\s+/g, " ").trim();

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
  genericOrigins[theme] = 0;
  for (const [index, item] of entries.entries()) {
    for (const field of required) {
      if (item[field] === undefined || item[field] === null || String(item[field]).trim() === "") {
        errors.push(`${config.file}, posição ${index}: campo obrigatório vazio: ${field}`);
      }
    }
    for (const field of optionalText) {
      if (item[field] !== undefined && item[field] !== null && (typeof item[field] !== "string" || !item[field].trim())) {
        errors.push(`${config.file}, entrada ${item.id}: ${field} tem de ser texto não vazio quando existe.`);
      }
    }
    if (!Number.isInteger(item.id) || item.id < config.min || item.id > config.max) {
      errors.push(`${config.file}, entrada ${item.id}: ID fora do intervalo reservado ${config.min}–${config.max}.`);
    }
    if (ids.has(item.id)) errors.push(`ID duplicado globalmente: ${item.id}`);
    ids.add(item.id);
    if (item.theme !== theme) errors.push(`${config.file}, entrada ${item.id}: tema esperado "${theme}", encontrado "${item.theme}".`);
    if (item.example && normalize(item.example) === normalize(item.post)) errors.push(`${config.file}, entrada ${item.id}: exemplo repete o texto principal.`);
    if (/prática sapientia/i.test(item.origin ?? "")) genericOrigins[theme]++;
    for (const field of uniqueFields) {
      const value = normalize(item[field]);
      if (!value) continue;
      if (values[field].has(value)) errors.push(`${config.file}, entrada ${item.id}: valor duplicado no campo ${field}.`);
      values[field].add(value);
    }
    all.push(item);
  }
}
for (const [theme, count] of Object.entries(counts)) {
  if (count < 200) errors.push(`${theme} tem ${count} mensagens; o mínimo editorial é 200.`);
}
if (all.length < 1000) errors.push(`A biblioteca tem ${all.length} mensagens; esperadas pelo menos 1000 (200 por tema).`);

if (errors.length) {
  console.error("Validação de conteúdos falhou:");
  for (const error of errors) console.error(`- ${error}`);
  process.exitCode = 1;
} else {
  console.log(`Validação concluída: ${all.length} mensagens; IDs globais únicos e nos intervalos temáticos; sem duplicações literais nos campos editoriais; campos essenciais preenchidos; mínimo de 200 por tema.`);
  console.log(Object.entries(counts).map(([theme, count]) => `${theme}: ${count}`).join(" | "));
  console.log("Origens editoriais sem fonte externa directa (não equivalem a verificação factual): " + Object.values(genericOrigins).reduce((sum, n) => sum + n, 0));
}
