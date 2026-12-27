import { readFileSync } from "node:fs";

const themes = {
  Sabedoria: { file: "sabedoria.json", min: 1000000, max: 1999999, expected: 216 },
  Comunidade: { file: "comunidade.json", min: 2000000, max: 2999999, expected: 201 },
  Resiliência: { file: "resiliência.json", min: 3000000, max: 3999999, expected: 214 },
  História: { file: "história.json", min: 4000000, max: 4999999, expected: 200 },
  Descoberta: { file: "descoberta.json", min: 5000000, max: 5999999, expected: 205 }
};
const required = ["id", "title", "theme", "post", "question", "origin"];
const optionalText = ["action", "takeaway", "example"];
const uniqueText = ["title", "post", "question", "action", "takeaway", "example"];
const errors = [];
const ids = new Set();
const values = Object.fromEntries(uniqueText.map(field => [field, new Set()]));
const counts = {};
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
  if (entries.length !== config.expected) errors.push(`Contagem de ${theme}: esperado ${config.expected}, encontrado ${entries.length}`);

  for (const [index, item] of entries.entries()) {
    for (const field of required) {
      if (item[field] === undefined || item[field] === null || String(item[field]).trim() === "") {
        errors.push(`${config.file}, posição ${index}: campo obrigatório vazio: ${field}`);
      }
    }
    if (!Number.isInteger(item.id)) errors.push(`${config.file}, posição ${index}: ID não inteiro.`);
    if (ids.has(item.id)) errors.push(`ID duplicado globalmente: ${item.id}`);
    ids.add(item.id);
    if (!Number.isInteger(item.id) || item.id < config.min || item.id > config.max) {
      errors.push(`${config.file}, entrada ${item.id}: ID fora do intervalo ${config.min}–${config.max}.`);
    }
    if (item.theme !== theme) errors.push(`${config.file}, entrada ${item.id}: tema esperado "${theme}", encontrado "${item.theme}".`);

    for (const field of optionalText) {
      if (item[field] !== undefined && item[field] !== null && typeof item[field] !== "string") {
        errors.push(`${config.file}, entrada ${item.id}: ${field} tem de ser texto quando existe.`);
      }
    }

    for (const field of uniqueText) {
      const value = String(item[field] ?? "").trim().toLocaleLowerCase("pt-PT");
      if (!value) continue;
      if (values[field].has(value)) errors.push(`${config.file}, entrada ${item.id}: valor repetido no campo ${field}.`);
      values[field].add(value);
    }
    if (item.example && item.example === item.post) errors.push(`${config.file}, entrada ${item.id}: example repete literalmente o post.`);
  }
}

if (total !== 1036) errors.push(`Total esperado: 1036; encontrado: ${total}`);

if (errors.length) {
  console.error("Validação de conteúdos falhou:");
  for (const error of errors) console.error(`- ${error}`);
  process.exitCode = 1;
} else {
  console.log(`Validação concluída: ${total} mensagens, IDs globalmente únicos e dentro dos intervalos temáticos, sem duplicados literais nos campos editoriais.`);
  console.log(Object.entries(counts).map(([theme, count]) => `${theme}: ${count}`).join(" | "));
}
