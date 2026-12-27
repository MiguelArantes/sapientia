# Auditoria de qualidade — SAPIENTIA

**Estado:** validação estrutural concluída; auditoria editorial integral, verificação factual e testes em dispositivos continuam pendentes.

## Filosofia usada na auditoria

**A SAPIENTIA deve ajudar uma pessoa a crescer através do pensamento.**

Esta é a filosofia da aplicação e o critério orientador da revisão editorial. A auditoria não considera suficiente que uma mensagem tenha uma pergunta, uma acção, um exemplo ou uma síntese. Esses campos podem apoiar a reflexão, mas não demonstram por si só que a mensagem contribui para o crescimento através do pensamento.

## Inventário actual

| Tema | Mensagens |
|---|---:|
| Sabedoria | 116 |
| Comunidade | 202 |
| Resiliência | 116 |
| História | 145 |
| Descoberta | 190 |
| **Total** | **769** |

A validação estrutural confirma IDs inteiros e globalmente únicos, intervalos de IDs próprios de cada tema, correspondência entre o tema do registo e o ficheiro, e presença dos campos essenciais.

## Correcções editoriais aplicadas nesta revisão

- Foram analisadas as colecções de História e Descoberta para localizar redundâncias lexicais e conceptuais evidentes.
- Foram removidas oito entradas redundantes: 4000067 e 4000071 (História); 5000077, 5000143, 5000152, 5000173, 5000179 e 5000190 (Descoberta).
- Os pares removidos repetiam, com formulações muito próximas, respectivamente a Rota da Seda, a democracia ateniense, a Antártida como deserto, o movimento das placas tectónicas, a estrutura amorfa do vidro, a depressão do ponto de congelação, o petricor e o ponto triplo da água.
- A remoção não altera a filosofia nem a estrutura da aplicação; reduz repetição sem transformar a quantidade de mensagens num objectivo.

Esta passagem é uma triagem de redundâncias claras, não uma certificação de originalidade conceptual de todas as 769 mensagens. Uma revisão semântica integral dos cinco temas continua necessária.

## Verificação factual e fontes

O registo [content-sources.md](content-sources.md) documenta amostras de verificações factuais. Foram registadas 50 entradas verificadas em História e Descoberta, mas isso não permite declarar todas as afirmações das 335 entradas desses dois temas confirmadas.

Existem 225 entradas identificadas como provenientes do Novo Testamento nos temas Sabedoria, Comunidade e Resiliência. A validação estrutural não confirma a correspondência teológica e textual de cada reflexão com a passagem indicada; essa verificação individual continua pendente.

A presença de uma instituição ou obra no campo `origin` não prova, por si só, que a formulação específica esteja confirmada. A fonte deve sustentar a afirmação concreta, incluindo datas, números, causalidade e afirmações de prioridade.

## Comunidade

A colecção de Comunidade contém 202 mensagens. As 59 entradas acrescentadas receberam perguntas, acções e exemplos específicos; as entradas 2000103–2000124 foram reescritas para deixarem de funcionar como um manual de técnicas sociais e passarem a questionar autenticidade, reciprocidade, limites e relações de poder. Foram ainda corrigidos desalinhamentos entre título, texto, pergunta, acção e origem nas entradas 2000024, 2000027–2000029, 2000071 e 2000092.

A validação estrutural confirma 202 IDs únicos, campos obrigatórios completos e ausência de duplicados exactos em títulos, textos, perguntas e exemplos. Isto não substitui a avaliação de redundância semântica nem a verificação teológica das 102 entradas identificadas como Novo Testamento.

## Produto, acessibilidade e PWA

A inspecção do código confirma que a aplicação funciona sem backend e sem contas, guarda gostos e leituras em `localStorage`, apresenta uma Ideia do Dia determinística por data local e inclui pesquisa, filtros, partilha por ligação e leitura detalhada. O service worker disponibiliza cache da estrutura essencial e fallback offline após uma primeira visita online.

Ainda não estão certificados por testes em dispositivos reais a instalação, o funcionamento offline, a partilha nativa, a acessibilidade com leitores de ecrã ou o comportamento em todos os navegadores e sistemas operativos de destino.

## Critérios para fechar a auditoria

1. Ler cada mensagem à luz da filosofia da aplicação: ajuda a pessoa a crescer através do pensamento?
2. Avaliar a ideia e o efeito reflexivo, não apenas a presença de campos editoriais.
3. Identificar repetições de ideias mesmo quando o vocabulário e os títulos são diferentes.
4. Verificar individualmente afirmações factuais e a correspondência das fontes.
5. Confirmar a fidelidade das reflexões associadas a passagens do Novo Testamento.
6. Testar os fluxos principais, a acessibilidade e o funcionamento PWA em dispositivos reais.

## Regra de comunicação

A SAPIENTIA só deve ser descrita como editorial ou factualmente auditada quando a revisão integral correspondente tiver sido efectivamente concluída. A validação estrutural, a triagem de redundâncias e a verificação de amostras são resultados diferentes e não devem ser confundidos.
