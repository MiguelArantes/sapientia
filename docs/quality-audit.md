# Auditoria de qualidade — SAPIENTIA

**Estado:** validação estrutural e revisão de duplicações literais concluídas; auditoria semântica integral, verificação factual completa e testes em dispositivos continuam pendentes.

## Filosofia da aplicação

A SAPIENTIA tem um único objectivo: **fazer as pessoas parar para pensar**. O seu propósito é **ajudar cada pessoa a crescer através do pensamento**. O crescimento é o propósito global da experiência, não uma obrigação artificial imposta a cada mensagem. A aplicação não deve transformar cada reflexão numa lição, conselho ou tarefa.

## Inventário actual

| Tema | Mensagens |
|---|---:|
| Sabedoria | 116 |
| Comunidade | 202 |
| Resiliência | 214 |
| História | 200 |
| Descoberta | 206 |
| **Total** | **938** |

## Estrutura e IDs

Os cinco ficheiros foram migrados para intervalos exclusivos de IDs:
- Sabedoria: 1000000–1999999
- Comunidade: 2000000–2999999
- Resiliência: 3000000–3999999
- História: 4000000–4999999
- Descoberta: 5000000–5999999

O validador verifica os campos obrigatórios, o tema, os intervalos, a unicidade global dos IDs, as contagens e a ausência de duplicações literais em título, texto, pergunta, acção, síntese e exemplo.

## Correcções resultantes da revisão transversal

A comparação das cinco bibliotecas detectou duplicações literais de acções e exemplos, concentradas em Resiliência. Como os campos `action` e `example` são opcionais, as repetições foram removidas em vez de manter texto genérico apenas para preencher a estrutura. Foram removidas 36 repetições de acções e 36 de exemplos, preservando a primeira ocorrência de cada formulação. Foi também removida uma entrada de Resiliência cujo título e ideia repetiam uma mensagem de Sabedoria. A biblioteca de Resiliência ficou com 214 mensagens.

Na biblioteca de Descoberta foram removidas cinco entradas que repetiam factos já apresentados: Antártida como deserto, movimento das placas tectónicas, depressão do ponto de congelação da água com sal, petricor e ponto triplo da água. A biblioteca ficou com 206 mensagens, mantendo-se acima de 200.

Foram integradas 59 mensagens novas em Comunidade e 53 em História, preservando o conteúdo já existente na versão principal. A colecção total é agora de 938 mensagens.

A comparação lexical também assinalou grupos de História que tratam do mesmo acontecimento com perspectivas próximas, incluindo a partição da Índia, Yellowstone, o Tratado da Antártida, a ponte aérea de Berlim, a Restauração Meiji e a primeira imagem de um buraco negro. Algumas entradas parecem trabalhar ângulos diferentes; a distinção conceptual ainda exige leitura humana. A ausência de duplicações literais não prova que todas as mensagens apresentem ideias distintas.

## Descoberta

A biblioteca de Descoberta contém 206 mensagens. As 15 mensagens novas da expansão anterior foram confrontadas com fontes institucionais ou académicas específicas; o registo de fontes documenta URLs e o âmbito da confirmação. Esta verificação não cobre individualmente todas as mensagens anteriores. A presença de uma instituição no campo `origin` não prova, por si só, que a formulação específica esteja confirmada.

## Resiliência

A biblioteca foi expandida de 116 para 215 mensagens. As 99 perguntas acrescentadas foram reescritas individualmente para evitar fórmulas genéricas. Foram corrigidos conjuntos de acção/exemplo repetidos ou desalinhados. Na revisão transversal seguinte, foram ainda removidas acções e exemplos literalmente repetidos e uma entrada conceptualmente sobreposta com Sabedoria, resultando em 214 mensagens.

A revisão editorial não equivale a uma verificação factual de cada origem nem certifica que todas as 214 mensagens contribuam adequadamente para o crescimento através do pensamento.

## Comunidade

A biblioteca contém 202 mensagens, incluindo 59 entradas acrescentadas. A revisão anterior reescreveu as entradas 2000103–2000124 para evitar o formato de manual de técnicas sociais e privilegiar reflexão sobre autenticidade, reciprocidade, limites e relações de poder. A validação estrutural confirma IDs únicos e campos essenciais completos.

## História

A biblioteca contém 200 mensagens, incluindo 53 entradas acrescentadas sobre processos históricos, instituições, relações entre sociedades e escolhas colectivas. As origens estão registadas nos próprios conteúdos, mas as afirmações das 53 novas entradas ainda precisam de verificação factual individual antes de serem descritas como confirmadas.

## Fontes e limites factuais

O registo [content-sources.md](content-sources.md) documenta amostras de verificações factuais anteriores. As 15 novas mensagens de Descoberta foram verificadas individualmente. As verificações anteriores de História e Descoberta abrangem amostras, não a totalidade das bibliotecas. As mensagens de Comunidade e Resiliência também não foram todas verificadas contra as respectivas fontes.

As 225 reflexões identificadas como provenientes do Novo Testamento devem ser confrontadas individualmente com as passagens indicadas. A presença de uma referência bíblica não garante, por si só, fidelidade textual ou teológica.

## Produto, acessibilidade e PWA

A inspecção do código confirma funcionamento sem backend e sem contas, armazenamento local de gostos e leituras, Ideia do Dia determinística por data local, pesquisa, filtros, partilha por ligação e leitura detalhada. O service worker inclui cache da estrutura essencial e fallback offline após uma primeira visita online.

Ainda não estão certificados por testes em dispositivos reais a instalação, o funcionamento offline, a partilha nativa, a acessibilidade com leitores de ecrã ou o comportamento em todos os navegadores e sistemas operativos de destino.

## Critérios para fechar a auditoria

1. Ler cada mensagem à luz da filosofia: ajuda a pessoa a crescer através do pensamento?
2. Avaliar a ideia e a reflexão que a mensagem abre, não apenas a presença de campos editoriais.
3. Identificar repetições conceptuais mesmo quando o vocabulário e os títulos são diferentes.
4. Verificar individualmente as afirmações factuais e a correspondência das fontes.
5. Confirmar a fidelidade das reflexões associadas a passagens do Novo Testamento.
6. Testar os fluxos principais, a acessibilidade e o funcionamento PWA em dispositivos reais.

A validação estrutural e a revisão de duplicações literais são resultados concretos, mas não permitem declarar a biblioteca editorial integralmente auditada.
