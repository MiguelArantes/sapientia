# Auditoria de qualidade — SAPIENTIA

**Estado:** validação estrutural, revisão de duplicações literais e verificação factual de amostras concluídas; auditoria semântica integral, verificação factual completa e testes em dispositivos continuam pendentes.

## Filosofia da aplicação

A SAPIENTIA tem um único objectivo: **fazer as pessoas parar para pensar**. O seu propósito é **ajudar cada pessoa a crescer através do pensamento**. O crescimento é o propósito global da experiência, não uma obrigação artificial imposta a cada mensagem. A aplicação não deve transformar cada reflexão numa lição, conselho ou tarefa.

## Inventário actual

| Tema | Mensagens |
|---|---:|
| Sabedoria | 216 |
| Comunidade | 201 |
| Resiliência | 213 |
| História | 200 |
| Descoberta | 205 |
| **Total** | **1035** |

Todos os cinco temas têm pelo menos 200 mensagens.

## Estrutura e IDs

Os cinco ficheiros foram migrados para intervalos exclusivos de IDs:
- Sabedoria: 1000000–1999999
- Comunidade: 2000000–2999999
- Resiliência: 3000000–3999999
- História: 4000000–4999999
- Descoberta: 5000000–5999999

O schema e o validador verificam os intervalos temáticos. O validador também verifica campos obrigatórios, correspondência do tema, unicidade global dos IDs, contagens e ausência de duplicações literais em título, texto, pergunta, acção, síntese e exemplo.

## Correcções resultantes da revisão transversal

Na biblioteca de Resiliência foram removidas 36 repetições literais de acções e 36 de exemplos, preservando a primeira ocorrência de cada formulação. Como estes campos são opcionais, as repetições foram removidas em vez de manter texto genérico apenas para preencher a estrutura. Foram também removidas uma reflexão redundante sobre fazer uma pausa antes de responder e outra sobre dizer não a novos compromissos; o título de uma terceira entrada foi reformulado para se distinguir de uma mensagem de Sabedoria. Resiliência ficou com 213 mensagens.

Em Descoberta foram removidas seis entradas que repetiam factos já apresentados: Antártida como deserto, movimento das placas tectónicas, depressão do ponto de congelação da água com sal, petricor, ponto triplo da água e tamanhos diferentes do infinito. Descoberta ficou com 205 mensagens.

Em Comunidade foi removida uma entrada sobre perdão cuja ideia e pergunta se sobrepunham fortemente a uma reflexão de Sabedoria. O tema ficou com 201 mensagens.

Na revisão de História, duas entradas foram reformuladas para se distinguirem melhor de mensagens sobre a Rota da Seda e a democracia ateniense. Outra entrada foi reformulada para distinguir a ideia de natureza intocada da história específica da criação de Yellowstone. Permanecem grupos que tratam do mesmo acontecimento com perspectivas próximas, incluindo a partição da Índia, Yellowstone, o Tratado da Antártida, a ponte aérea de Berlim, a Restauração Meiji e a primeira imagem de um buraco negro; a distinção conceptual ainda exige leitura humana.

Foram integradas 100 mensagens novas em Sabedoria. A colecção total é agora de 1035 mensagens. A ausência de duplicações literais não prova que todas as mensagens apresentem ideias distintas; a revisão semântica integral continua pendente.

## Sabedoria

A biblioteca contém 216 mensagens, incluindo 100 entradas novas sobre julgamento, decisão, dúvida, conhecimento, atenção, linguagem, responsabilidade e interpretação. A estrutura e a ausência de duplicações literais foram verificadas. A adequação de cada mensagem à filosofia — ajudar a pessoa a crescer através do pensamento — ainda requer leitura editorial individual.

## Comunidade

A biblioteca contém 201 mensagens. As 59 entradas acrescentadas receberam perguntas, acções e exemplos específicos; as entradas 2000103–2000124 foram reescritas para deixarem de funcionar como um manual de técnicas sociais e passarem a questionar autenticidade, reciprocidade, limites e relações de poder. Uma entrada redundante sobre perdão foi removida na revisão transversal.

## Resiliência

A biblioteca contém 213 mensagens. As 99 perguntas acrescentadas foram reescritas individualmente para evitar fórmulas genéricas. A revisão transversal removeu acções e exemplos literalmente repetidos e duas reflexões demasiado próximas sobre a pausa antes de responder. A revisão editorial não equivale a uma verificação factual de cada origem nem certifica que todas as mensagens contribuem adequadamente para o crescimento através do pensamento.

## História

A biblioteca contém 200 mensagens, incluindo 53 entradas acrescentadas sobre processos históricos, instituições, relações entre sociedades e escolhas colectivas. **48 das 200 entradas têm verificação factual directa documentada** em [content-sources.md](content-sources.md). As restantes 152 continuam por confrontar individualmente com as fontes.

## Descoberta

A biblioteca contém 205 mensagens. **35 das 205 entradas têm verificação factual directa documentada** em [content-sources.md](content-sources.md). As restantes 170 continuam por confrontar individualmente com as fontes. Seis entradas que repetiam factos já presentes foram removidas.

## Fontes e limites factuais

O registo [content-sources.md](content-sources.md) distingue fontes directamente consultadas de pistas bibliográficas. As verificações confirmam afirmações concretas com ressalvas quando necessário; não validam automaticamente todas as interpretações ou aplicações presentes nas reflexões.

As 225 reflexões identificadas como provenientes do Novo Testamento devem ser confrontadas individualmente com as passagens indicadas. A presença de uma referência bíblica não garante, por si só, fidelidade textual ou teológica.

## Produto, acessibilidade e PWA

A aplicação tem validação automatizada de HTML, JavaScript, manifesto PWA, cache e alguns requisitos de acessibilidade estrutural, incluindo atalho para o conteúdo, estado acessível do feed e estrutura do diálogo. Isto não substitui testes com teclado, leitores de ecrã, navegadores e dispositivos reais.

Ainda não estão certificados por testes em dispositivos reais a instalação, o funcionamento offline, a partilha nativa, a acessibilidade completa ou o comportamento em todos os navegadores e sistemas operativos de destino.

## Critérios para fechar a auditoria

1. Ler cada mensagem à luz da filosofia: ajuda a pessoa a crescer através do pensamento?
2. Avaliar a ideia e a reflexão que a mensagem abre, não apenas a presença de campos editoriais.
3. Identificar repetições conceptuais mesmo quando o vocabulário e os títulos são diferentes.
4. Verificar individualmente as afirmações factuais e a correspondência das fontes.
5. Confirmar a fidelidade das reflexões associadas a passagens do Novo Testamento.
6. Testar os fluxos principais, a acessibilidade e o funcionamento PWA em dispositivos reais.

A validação estrutural, a revisão de duplicações literais e a verificação factual de amostras são resultados concretos, mas não permitem declarar a biblioteca editorial integralmente auditada.
