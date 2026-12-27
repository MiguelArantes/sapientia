# Auditoria de qualidade — SAPIENTIA

**Objectivo único:** fazer as pessoas parar para pensar.

Este documento separa o que foi implementado, o que foi verificado automaticamente e o que ainda exige verificação humana ou testes em dispositivos reais. A presença de uma fonte em `origin` não prova, por si só, a exactidão da afirmação.

## Estado da colecção

Última revisão desta branch: 27 de Dezembro de 2026.

| Tema | Entradas |
|---|---:|
| Sabedoria | 216 |
| Comunidade | 143 |
| Resiliência | 116 |
| História | 147 |
| Descoberta | 211 |
| **Total** | **833** |

Sabedoria e Descoberta ultrapassam cada uma o mínimo de 200 mensagens definido para os respectivos temas.

## Verificações automatizadas

A validação cruzada dos cinco ficheiros confirmou 833 registos, 833 IDs únicos nos intervalos temáticos, 833 títulos únicos após normalização e 833 textos principais sem duplicação exacta. Todos os campos essenciais estão preenchidos.

O validador verifica ainda duplicações literais nos campos editoriais de Descoberta e impede que o exemplo repita o texto principal. Os campos `action`, `takeaway` e `example` são opcionais quando não acrescentam valor; não devem ser inventados para satisfazer uma estrutura.

A validação automática não detecta necessariamente paráfrases, ideias repetidas, raciocínios frágeis, erros factuais ou correspondências bíblicas incorrectas.

## Correcções editoriais e factuais aplicadas

- As 80 entradas preexistentes de Descoberta receberam exemplos distintos e acções revistas.
- Foi integrada uma nova entrada sobre as propriedades do vidro, substituindo a formulação anterior mais limitada.
- Foram acrescentadas 15 novas mensagens de Descoberta, com IDs 5000197–5000211 e fontes directas.
- As entradas de História 4000063–4000146 que tinham origem genérica passaram a ter pistas bibliográficas específicas.
- Foram verificadas directamente **48 entradas de História** e **35 de Descoberta**. Fontes, afirmações e ressalvas estão registadas em `docs/content-sources.md`.
- As orientações editoriais, a visão, o README, a interface e o manifesto PWA estão alinhados com o objectivo único.

**Pendências factuais:** 99 entradas de História e 176 de Descoberta continuam por confrontar individualmente com fontes directas. As 225 reflexões identificadas como derivadas do Novo Testamento ainda precisam de verificação individual da passagem e da fidelidade ao contexto.

## Revisão técnica por inspecção do código

A aplicação é estática e não depende de contas ou de um backend. O código implementa pesquisa, filtros, gostos e leituras locais, Ideia do Dia, partilha por ligação, diálogo de leitura e cache offline. O diálogo tem semântica modal, nome acessível, fecho por Escape, contenção de foco e reposição do foco ao fechar. Os cartões suportam teclado, existe atalho para saltar para o feed e a actualização de resultados é anunciada sem ler todo o feed. Existe suporte para movimento reduzido.

Foi acrescentada validação estática da sintaxe JavaScript, manifesto PWA, ícones, cache offline e estrutura de acessibilidade. Esta inspecção e os testes estáticos não substituem a execução em navegadores reais nem testes com leitores de ecrã.

## Pendências para fechar a auditoria

1. Verificar as restantes 99 afirmações de História e 176 de Descoberta, com URL e passagem exacta por ID.
2. Confirmar a correspondência entre as 225 reflexões do Novo Testamento e as respectivas passagens.
3. Fazer leitura editorial humana das 833 mensagens, avaliando se cada uma cria uma oportunidade real de reflexão, sem moralização, repetição conceptual ou campos artificiais.
4. Rever sobreposições e equilíbrio entre os cinco temas.
5. Executar testes de navegador para pesquisa, filtros, gostos, leituras, partilha e ligações directas.
6. Testar instalação, actualização e modo offline em Android, iOS e desktop reais.
7. Testar acessibilidade com leitores de ecrã, teclado e ferramentas automáticas.
8. Validar pré-visualizações de partilha em redes sociais e aplicações de mensagens.
9. Confirmar o GitHub Actions no commit de integração e só depois integrar/publicar.

## Critério de aprovação

Uma mensagem só cumpre a filosofia se fizer realmente parar para pensar. Curiosidade isolada, informação sem reflexão, uma frase inspiracional ou uma instrução genérica não são suficientes.

Os temas Sabedoria, Comunidade, Resiliência, História e Descoberta são apenas áreas de organização. Não têm missões ou objectivos independentes.

**Não declarar a auditoria global concluída enquanto as pendências acima não forem verificadas.**
