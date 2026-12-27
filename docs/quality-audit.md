# Auditoria de qualidade — SAPIENTIA

**Objectivo único:** fazer as pessoas parar para pensar.

Este documento separa o que foi implementado, o que foi verificado automaticamente e o que ainda exige verificação humana ou testes em dispositivos reais. A existência de uma entrada, de uma fonte no campo `origin` ou de um teste estrutural não prova, por si só, a qualidade nem a exactidão dessa entrada.

## Estado da colecção

Última revisão desta branch: 27 de Dezembro de 2026.

| Tema | Entradas |
|---|---:|
| Sabedoria | 216 |
| Comunidade | 143 |
| Resiliência | 116 |
| História | 147 |
| Descoberta | 196 |
| **Total** | **818** |

Sabedoria ultrapassa o mínimo de 200 mensagens definido para este tema. Foram acrescentadas 100 reflexões com IDs 1000117–1000216.

## Verificações automatizadas

A validação cruzada dos cinco ficheiros confirmou:

- 818 registos;
- 818 IDs globalmente únicos e dentro dos intervalos dos respectivos temas;
- 818 títulos únicos após normalização de maiúsculas, minúsculas e acentos;
- 818 textos principais sem duplicação exacta;
- campos essenciais preenchidos;
- Sabedoria com pelo menos 200 entradas.

O script `scripts/validate-content.mjs` foi reforçado para aplicar estes controlos em cada execução. O workflow `Sapientia quality checks` executa o script em pull requests e em pushes para `main`.

A validação automática não detecta necessariamente paráfrases, ideias repetidas, raciocínios frágeis, erros factuais ou correspondências bíblicas incorrectas.

## Correcções editoriais aplicadas

- As 80 entradas de expansão de Descoberta (5000117–5000196) receberam acções e exemplos próprios, em substituição de formulações genéricas ou repetidas do texto principal.
- As entradas de História 4000063–4000146 deixaram de usar a origem genérica `Prática Sapientia — História`. Foram associadas a pistas bibliográficas institucionais ou académicas específicas no campo interno `origin`; 12 dessas afirmações foram já confrontadas directamente com fontes e têm resultado registado em `content-sources.md`.
- As orientações editoriais, a visão, o README, a interface e o manifesto PWA foram alinhados com o propósito único.
- A leitura detalhada distingue agora reflexão, pergunta, exemplo, ideia a reter e acção opcional.
- A cache do service worker foi actualizada para a versão v56.

**Nota sobre as fontes históricas:** as novas referências para os IDs 4000063–4000146 são pistas de verificação, não uma confirmação individual das afirmações. Cada fonte tem ainda de ser confrontada com a frase exacta que pretende sustentar. O estado das restantes 135 entradas não deve ser descrito como factualmente auditado.

## Verificação factual registada nesta ronda\n\nForam verificadas directamente 12 entradas de História (IDs 4000063, 4000067, 4000080, 4000099, 4000113, 4000114, 4000137, 4000140, 4000141, 4000144, 4000145 e 4000146). As fontes, o âmbito exacto da confirmação e as ressalvas estão registados em `content-sources.md`. A confirmação destas 12 não permite extrapolar para as restantes entradas.\n\n## Verificação factual registada nesta ronda\n\nForam verificadas directamente 12 entradas de História (IDs 4000063, 4000067, 4000080, 4000099, 4000113, 4000114, 4000137, 4000140, 4000141, 4000144, 4000145 e 4000146). As fontes, o âmbito exacto da confirmação e as ressalvas estão registados em `content-sources.md`. A confirmação destas 12 não permite extrapolar para as restantes entradas.\n\n## Revisão técnica por inspecção do código

A aplicação é estática e não depende de contas ou de um backend. O código implementa pesquisa, filtros, gostos e leituras locais, Ideia do Dia, partilha por ligação, diálogo de leitura e cache offline. O diálogo tem semântica de diálogo modal, nome acessível, fecho por Escape, contenção de foco e reposição do foco ao fechar. Os cartões de reflexão suportam teclado. Existe uma regra para movimento reduzido.

Esta inspecção é uma revisão de implementação, não um teste de execução. Não certifica comportamento em todos os navegadores, leitores de ecrã ou dispositivos.

## Pendências para fechar a auditoria

1. **História:** confrontar as restantes 135 afirmações com fontes directas, confirmar datas, causalidade, números e contexto; registar URL e resultado por entrada.
2. **Descoberta:** confrontar individualmente as 196 afirmações com fontes científicas ou institucionais, distinguindo consenso, hipótese e simplificação.
3. **Novo Testamento:** verificar cada uma das 225 entradas identificadas como derivadas do Novo Testamento, confirmando a passagem e a fidelidade ao sentido original.
4. **Revisão editorial:** ler as 818 mensagens, não apenas os títulos, e avaliar se cada uma cria uma oportunidade real de reflexão, sem moralização, repetição ou conselhos artificiais.
5. **Testes de produto:** executar testes de acessibilidade, pesquisa, filtros, partilha, instalação, actualização e funcionamento offline em dispositivos e navegadores reais.
6. **Publicação:** confirmar o resultado do GitHub Actions no último commit e só depois integrar e publicar.

## Critério de aprovação

Uma mensagem só cumpre a filosofia se fizer realmente parar para pensar. Curiosidade isolada, informação sem reflexão, uma frase inspiracional ou uma instrução genérica não são suficientes.

Os temas Sabedoria, Comunidade, Resiliência, História e Descoberta são apenas áreas de organização. Não têm missões ou objectivos independentes.

**Não declarar a auditoria global concluída enquanto as pendências acima não forem verificadas.**
