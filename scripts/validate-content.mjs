import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const themes = {
  Sabedoria: "sabedoria.json",
  Comunidade: "comunidade.json",
  Resiliência: "resiliência.json",
  História: "história.json",
  Descoberta: "descoberta.json"
};
const required = ["id", "title", "theme", "post", "question", "origin"];
const optionalText = ["action", "takeaway", "example"];
const errors = [];
const ids = new Set();
const counts = {};
const all = [];
const questions = new Set();
const descobertaText = Object.fromEntries(["title", "post", "question", "action", "takeaway", "example"].map(field => [field, new Set()]));

for (const [theme, file] of Object.entries(themes)) {
  let entries;
  try {
    entries = JSON.parse(readFileSync(new URL(`../content/${file}`, import.meta.url), "utf8"));
  } catch (error) {
    errors.push(`Não foi possível ler content/${file}: ${error.message}`);
    continue;
  }
  if (!Array.isArray(entries)) {
    errors.push(`content/${file} tem de conter um array JSON.`);
    continue;
  }
  counts[theme] = entries.length;
  for (const [index, item] of entries.entries()) {
    for (const field of required) {
      if (item[field] === undefined || item[field] === null || String(item[field]).trim() === "") {
        errors.push(`${file}, posição ${index}: campo obrigatório vazio: ${field}`);
      }
    }
    if (!Number.isInteger(item.id)) errors.push(`${file}, posição ${index}: ID não inteiro.`);
    if (ids.has(item.id)) errors.push(`ID duplicado: ${item.id}`);
    ids.add(item.id);
    if (item.theme !== theme) errors.push(`${file}, entrada ${item.id}: tema esperado "${theme}", encontrado "${item.theme}".`);
    if (questions.has(item.question)) errors.push("Pergunta duplicada: " + item.question);
    questions.add(item.question);
    if (theme === "Resiliência" && (item.id < 3000001 || item.id > 3999999)) errors.push(file + ", entrada " + item.id + ": ID fora do intervalo reservado a Resiliência.");
    for (const field of optionalText) {
      if (item[field] !== undefined && item[field] !== null && typeof item[field] !== "string") errors.push(`${file}, entrada ${item.id}: ${field} tem de ser texto quando existe.`);
    }
    if (item.example && item.example === item.post) errors.push(`${file}, entrada ${item.id}: example repete literalmente o post.`);
    if (item.id >= 5000000 && (theme !== "Descoberta" || item.id > 5999999)) errors.push(`${file}, entrada ${item.id}: ID fora do intervalo reservado para Descoberta.`);
    if (theme === "Descoberta") {
      for (const field of Object.keys(descobertaText)) {
        const value = String(item[field] ?? "").trim().toLocaleLowerCase("pt-PT");
        if (value && descobertaText[field].has(value)) errors.push(`${file}, entrada ${item.id}: valor repetido no campo ${field}.`);
        if (value) descobertaText[field].add(value);
      }
    }
    all.push(item);
  }
}
const expected = { Sabedoria: 116, Comunidade: 143, Resiliência: 215, História: 147, Descoberta: 211 };
for (const [theme, count] of Object.entries(expected)) {
  if (counts[theme] !== count) errors.push(`Contagem de ${theme}: esperado ${count}, encontrado ${counts[theme] ?? 0}`);
}
if (counts.Descoberta < 200) errors.push(`Descoberta tem de ter pelo menos 200 entradas; encontrado: ${counts.Descoberta ?? 0}`);
for (const item of all.filter(item => item.id >= 5000000)) {
  if (item.id < 5000000 || item.id > 5999999) errors.push(`ID de Descoberta fora do intervalo reservado: ${item.id}`);
}
if (all.length !== 832) errors.push(`Total esperado: 832; encontrado: ${all.length}`);

if (errors.length) {
  console.error("Validação de conteúdos falhou:");
  for (const error of errors) console.error(`- ${error}`);
  process.exitCode = 1;
} else {
  console.log(`Validação concluída: ${all.length} entradas, IDs únicos, campos essenciais preenchidos.`);
  console.log(Object.entries(counts).map(([theme, count]) => `${theme}: ${count}`).join(" | "));
}
