# Auditoria editorial e de qualidade — SAPIENTIA

**Data do retrato:** 28 de Dezembro de 2026  
**Estado:** biblioteca actual revista; verificação factual e revisão semântica integral pendentes.

## Critério central

A SAPIENTIA existe para contribuir para o crescimento humano concreto: mais autoconhecimento, carácter, compaixão, responsabilidade, relações saudáveis e capacidade de enfrentar dificuldades. Fazer pensar é um meio; não é suficiente por si só.

A qualidade e a relevância humana são mais importantes do que a quantidade. Uma curiosidade, um acontecimento histórico ou uma frase inspiradora não merece lugar no catálogo sem uma ligação genuína à experiência humana.

## Estado actual da biblioteca

A revisão editorial de 27 de Dezembro retirou 474 entradas da biblioteca anterior de 1043, por serem genéricas, redundantes ou não demonstrarem contributo humano suficientemente claro. O catálogo actual tem 747 mensagens:

| Tema | Mensagens actuais |
|---|---:|
| Sabedoria | 152 |
| Comunidade | 124 |
| Resiliência | 137 |
| História | 170 |
| Descoberta | 164 |
| **Total** | **747** |

Os números anteriores que ainda aparecem em registos de auditoria ou fontes correspondem à biblioteca antes desta revisão. Não devem ser apresentados como contagens actuais. A redução não deve ser revertida apenas para recuperar o volume anterior.

Os IDs usam intervalos exclusivos:
- Sabedoria: 1000001–1999999
- Comunidade: 2000001–2999999
- Resiliência: 3000001–3999999
- História: 4000001–4999999
- Descoberta: 5000001–5999999

## Verificação estrutural do retrato actual

Foi feita uma verificação directa dos cinco ficheiros JSON actuais:

- 747 mensagens analisadas.
- Zero campos obrigatórios vazios.
- Zero IDs duplicados.
- Zero duplicações literais nos campos `title`, `post`, `question`, `action`, `takeaway` e `example`.
- Zero exemplos iguais ao texto principal.
- 230 entradas usam uma origem editorial interna do tipo «Prática Sapientia»: Sabedoria 29, Comunidade 57, Resiliência 54, História 90 e Descoberta 0.

A existência de uma origem editorial interna não equivale a verificação factual. As mensagens com afirmações verificáveis continuam a precisar de fontes adequadas.

## Schema e validador

O schema actual exige os campos `id`, `title`, `theme`, `post`, `question`, `origin`, `action`, `takeaway` e `example`. Os três últimos não são opcionais no formato técnico, mas devem conter apenas elementos que acrescentem valor real.

O script `scripts/validate-content.mjs` verifica campos obrigatórios, intervalos e unicidade global dos IDs, tema correcto, duplicações literais e exemplos iguais ao texto principal. Não impõe um mínimo de mensagens por tema. A validação estrutural não substitui a revisão editorial nem a verificação factual.

## Verificação factual documentada

O documento `docs/content-sources.md` conserva registos de verificação da versão anterior. A correspondência com a biblioteca actual foi reavaliada:

- **História:** 22 IDs com verificação directa documentada continuam presentes, num catálogo de 170 mensagens; 148 mensagens actuais não têm verificação directa documentada.
- **Descoberta:** 17 IDs com verificação directa documentada continuam presentes, num catálogo de 164 mensagens; 147 mensagens actuais não têm verificação directa documentada.

As restantes referências das tabelas históricas dizem respeito a IDs que já não estão presentes na biblioteca actual. Devem ser mantidas como histórico, não contadas como verificações de conteúdos activos.

As passagens do Novo Testamento associadas às mensagens também exigem confirmação individual. A presença de uma referência bíblica em `origin` não garante que a reflexão represente fielmente a passagem.

## Integração de métodos de autoconhecimento e literacia emocional

Foram integradas quatro práticas editoriais originais, sem copiar textos ou exercícios dos livros consultados:

- **1000213 — Uma dificuldade não é uma definição de quem és:** distinguir o acontecimento da conclusão pessoal.
- **2000167 — A pertença não se mede pela quantidade de contactos:** reconhecer uma rede de apoio com recursos diferentes.
- **3000016 — Uma falha merece análise, não uma sentença:** separar responsabilidade, factores externos e aprendizagem sem auto-agressão.
- **3000065 — Dá um nome ao que estás a sentir:** identificar emoção, acontecimento, sinal corporal e necessidade possível.

A bibliografia e os padrões de exercícios estão em `docs/reading-inspirations.md` e `docs/editorial-exercises.md`. O primeiro lote acrescentou dez conteúdos originais (1000217, 1000218, 2000203–2000205 e 3000215–3000219). Um segundo lote de dez candidatos foi revisto: cinco foram aprovados (1000219–1000221 e 3000222–3000223) e cinco removidos por redundância semântica com conteúdos existentes (2000206–2000207 e 3000220–3000221, 3000224). Os conteúdos aprovados foram verificados quanto à estrutura, unicidade de IDs e ausência de duplicações literais. Estas práticas são convites opcionais de reflexão, não instrumentos de diagnóstico ou tratamento.

## Pendências

1. Rever semanticamente as 569 mensagens actuais, com atenção especial a redundâncias, especificidade e contributo humano.
2. Verificar individualmente afirmações factuais e fontes de História e Descoberta ainda não confirmadas.
3. Confirmar as passagens do Novo Testamento associadas às mensagens que as indicam.
4. Avaliar o equilíbrio dos cinco temas sem transformar uma meta quantitativa numa razão para aceitar conteúdos fracos.
5. Testar instalação, pesquisa, filtros, partilha, migração de IDs, funcionamento offline e acessibilidade em Android, iOS e desktop reais.
6. Rever a acessibilidade por teclado e leitor de ecrã em utilização real.

## Histórico da revisão de Dezembro de 2026

A versão anterior da auditoria documentava 1043 mensagens, 79 pares candidatos a revisão lexical e várias rondas de reescrita. Esses resultados descrevem a biblioteca anterior à remoção de 474 entradas em 27 de Dezembro. A triagem lexical é apenas um instrumento para localizar possíveis sobreposições; não aprova nem reprova semanticamente uma mensagem.

**Conclusão:** a biblioteca actual é mais selectiva e mantém a prioridade da relevância humana. A validação estrutural foi verificada nos ficheiros actuais, mas não declara concluída a revisão semântica, a verificação factual ou os testes em dispositivos reais.


## Expansão de Descoberta — 28 de Dezembro de 2026

Foram acrescentadas 100 mensagens, IDs 5000222–5000321, organizadas em dez lotes temáticos. A Descoberta passou de 64 para 164 mensagens e o catálogo global de 594 para 694.

A auditoria específica está em [docs/discovery-audit.md](discovery-audit.md). Inclui critérios de aprovação, intervalos dos dez lotes, fontes de referência consultadas, limites factuais e resultados estruturais.

**Resultado estrutural reproduzido após a expansão:**
- 747 mensagens nos cinco ficheiros.
- 694 IDs globais únicos e nos intervalos temáticos.
- Nenhum campo obrigatório vazio nas novas entradas.
- Nenhuma duplicação literal normalizada nos campos editoriais verificados.
- Nenhum exemplo igual ao respectivo post.

**Limite importante:** as fontes da expansão estão documentadas por lote e sustentam os conceitos factuais de partida. Nem todas as interpretações humanas são resultados demonstrados pelas fontes. A correspondência individual de cada afirmação com uma fonte continua identificada como trabalho a completar. A validação estrutural e a auditoria editorial não equivalem a uma auditoria factual individual completa nem a uma revisão independente externa.


## Expansão de Resiliência — 28 de Dezembro de 2026

Foram criadas 100 mensagens, IDs 3000224–3000323, organizadas em dez lotes. Após auditoria individual comparativa, 47 foram removidas e 53 mantidas. Resiliência passou de 84 para 137 mensagens; o catálogo global passou de 694 para 747.

A auditoria específica está em [docs/resilience-audit.md](resilience-audit.md). As fontes de enquadramento estão registadas em [docs/content-sources.md](content-sources.md).

**Resultado estrutural reproduzido após a auditoria editorial:**
- 747 mensagens nos cinco ficheiros.
- 747 IDs globais únicos.
- Nenhum campo obrigatório vazio.
- Nenhuma duplicação literal normalizada nos campos editoriais verificados.
- Nenhum exemplo mantido igual ao respectivo post.

**Resultado editorial:** foram comparadas as 100 mensagens novas de Resiliência com o catálogo anterior; 53 foram mantidas e 47 removidas. O detalhe por lote está em `docs/resilience-audit.md`. A auditoria é editorial e comparativa, não clínica nem uma revisão externa independente. A validação estrutural não equivale a verificação factual.
