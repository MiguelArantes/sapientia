import { readFileSync } from "node:fs";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const match = html.match(/const messages = ([\s\S]*?);\s*\nconst \$=/);
if (!match) throw new Error("Não foi possível localizar o conjunto de conteúdos em index.html.");

let messages;
try {
  messages = JSON.parse(match[1]);
} catch (error) {
  throw new Error(`O conjunto de conteúdos não é JSON válido: ${error.message}`);
}

const expected = {
  Sabedoria: 116,
  Comunidade: 143,
  Resiliência: 116,
  História: 147,
  Descoberta: 116
};
const required = ["id", "title", "theme", "post", "question", "action", "takeaway", "example", "origin"];
const errors = [];
const ids = new Set();
const counts = Object.fromEntries(Object.keys(expected).map(theme => [theme, 0]));

for (const [index, item] of messages.entries()) {
  for (const field of required) {
    if (item[field] === undefined || item[field] === null || String(item[field]).trim() === "") {
      errors.push(`Entrada na posição ${index}: campo obrigatório vazio: ${field}`);
    }
  }
  if (!Number.isInteger(item.id)) errors.push(`Entrada na posição ${index}: ID não inteiro.`);
  if (ids.has(item.id)) errors.push(`ID duplicado: ${item.id}`);
  ids.add(item.id);
  if (!(item.theme in expected)) errors.push(`Tema desconhecido na entrada ${item.id}: ${item.theme}`);
  else counts[item.theme]++;
}

for (const [theme, expectedCount] of Object.entries(expected)) {
  if (counts[theme] !== expectedCount) {
    errors.push(`Contagem de ${theme}: esperado ${expectedCount}, encontrado ${counts[theme]}`);
  }
}
if (messages.length !== 638) errors.push(`Total esperado: 638; encontrado: ${messages.length}`);

if (errors.length) {
  console.error("Validação de conteúdos falhou:");
  for (const error of errors) console.error(`- ${error}`);
  process.exitCode = 1;
} else {
  console.log(`Validação concluída: ${messages.length} entradas, IDs únicos, campos essenciais preenchidos.`);
  console.log(Object.entries(counts).map(([theme, count]) => `${theme}: ${count}`).join(" | "));
}
