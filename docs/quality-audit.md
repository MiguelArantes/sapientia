# Auditoria de qualidade — SAPIENTIA

**Filosofia única:** ajudar uma pessoa a crescer através do pensamento.

O pensamento é o caminho; o crescimento é o efeito humano que a reflexão pode produzir. A aplicação não deve impor respostas, moralizar ou transformar cada mensagem numa tarefa. Este documento distingue verificações automatizadas, verificações factuais documentadas e trabalho ainda pendente.

## Estado da colecção

Última revisão: 27 de Dezembro de 2026.

| Tema | Entradas |
|---|---:|
| Sabedoria | 216 |
| Comunidade | 202 |
| Resiliência | 215 |
| História | 200 |
| Descoberta | 206 |
| **Total** | **1039** |

Sabedoria, Comunidade, Resiliência, História e Descoberta têm uma colecção consolidada. Sabedoria e Descoberta ultrapassam o mínimo de 200 mensagens definido para cada um destes temas; História e Comunidade também chegaram a 200.

## Verificações automatizadas

A execução anterior do GitHub Actions confirmou a estrutura editorial, os IDs globais únicos, os títulos únicos após normalização e os textos principais sem duplicação exacta. Nesta consolidação, os cinco ficheiros foram combinados preservando os conteúdos exclusivos de Sabedoria e Resiliência, integrando a expansão de Comunidade e mantendo as correcções de História e Descoberta. A validação automatizada é executada novamente no commit de integração actual.

A colecção consolidada contém 1039 entradas. A validação automática verifica IDs globais únicos nos intervalos temáticos, títulos únicos após normalização, textos principais sem duplicação exacta e campos essenciais preenchidos.

A validação automática não prova qualidade reflexiva, não detecta necessariamente paráfrases ou ideias repetidas e não confirma a exactidão factual nem a correspondência das referências bíblicas.

## Verificação factual documentada

- **História:** 33 entradas verificadas directamente, de um total actual de 200. Permanecem 167 por confrontar individualmente.
- **Descoberta:** 35 entradas verificadas directamente, de um total actual de 206. Permanecem 171 por confrontar individualmente.
- **Novo Testamento:** 225 reflexões estão identificadas como derivadas do Novo Testamento. A correspondência entre cada reflexão e a passagem indicada ainda precisa de verificação individual.

As fontes, afirmações verificadas e ressalvas estão registadas em `docs/content-sources.md`. Uma referência em `origin` é uma pista editorial, não prova de que a afirmação concreta esteja confirmada.

## Revisão técnica

A aplicação é estática e não depende de contas ou de um backend. O código implementa pesquisa, filtros, gostos e leituras locais, Ideia do Dia, partilha por ligação e cache offline. O diálogo de leitura tem semântica modal, nome acessível, fecho por Escape, contenção de foco e reposição do foco ao fechar. Os cartões suportam teclado, existe atalho para saltar para o feed e há suporte para movimento reduzido.

A inspecção do código e os testes estáticos não substituem a execução em navegadores reais nem testes com leitores de ecrã. Não foram realizados testes em dispositivos Android, iOS e desktop nesta auditoria.

## Trabalho ainda necessário

1. Verificar individualmente as restantes 167 afirmações de História e 171 de Descoberta, com URL e passagem exacta por ID.
2. Confirmar a correspondência entre as 225 reflexões do Novo Testamento e as respectivas passagens.
3. Fazer leitura editorial humana das 1039 mensagens, avaliando se cada uma ajuda a crescer através do pensamento, sem moralização, repetição conceptual ou campos artificiais.
4. Rever sobreposições e equilíbrio entre os cinco temas.
5. Executar testes de navegador para pesquisa, filtros, gostos, leituras, partilha e ligações directas.
6. Testar instalação, actualização e modo offline em Android, iOS e desktop reais.
7. Testar acessibilidade com leitores de ecrã, teclado e ferramentas automáticas.
8. Validar pré-visualizações de partilha em redes sociais e aplicações de mensagens.

## Critério de aprovação

Uma mensagem só cumpre a filosofia se a reflexão tiver substância e puder ajudar uma pessoa a crescer através do pensamento. Curiosidade isolada, informação sem reflexão, uma frase inspiracional ou uma instrução genérica não são suficientes.

Os cinco temas são áreas de organização editorial, não objectivos independentes. Não declarar a auditoria editorial ou factual integralmente concluída enquanto as verificações acima não estiverem feitas.
