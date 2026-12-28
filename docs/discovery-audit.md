# Auditoria dos novos lotes de Descoberta

**Data:** 28 de Dezembro de 2026  
**Âmbito:** 100 mensagens, IDs 5000222–5000321, organizadas em dez lotes de dez.  
**Estado:** validação estrutural concluída; fontes de referência registadas; revisão editorial individual efectuada. A auditoria não substitui uma revisão externa independente.

## Critério de aprovação

Cada mensagem foi avaliada por cinco perguntas:

1. O conceito de partida está descrito de forma factual e proporcional?
2. A ligação ao crescimento humano está presente no próprio texto, em vez de ser acrescentada artificialmente no fim?
3. A pergunta aproxima a reflexão de uma experiência humana concreta?
4. A acção, quando proposta, é opcional, realista e não coerciva?
5. O exemplo acrescenta uma situação reconhecível sem repetir o texto principal?

Foi também feita uma revisão de títulos e ideias face às 64 mensagens de Descoberta já existentes. Vinte mensagens foram revistas após essa leitura para melhorar a precisão factual, distinguir ideias próximas ou evitar uma aplicação demasiado genérica. A revisão não transforma automaticamente todas as metáforas em evidência científica: o conceito factual e a interpretação humana são avaliados separadamente.

## Resultado estrutural

- 100 mensagens novas, com IDs consecutivos de 5000222 a 5000321.
- 164 mensagens em Descoberta.
- 694 mensagens no catálogo completo.
- 694 IDs globais únicos nos cinco ficheiros de conteúdo.
- Nenhum campo obrigatório vazio nas novas mensagens.
- Nenhuma duplicação literal nos campos title, post, question, action, takeaway ou example, após normalização de maiúsculas, acentos e espaços.
- Nenhum exemplo novo é cópia literal do respectivo post.
- Todos os novos conteúdos usam o tema Descoberta e o intervalo de IDs reservado a esse tema.

A validação estrutural foi reproduzida de acordo com as regras de `scripts/validate-content.mjs`: campos obrigatórios, intervalos temáticos, unicidade global de IDs, tema correcto, duplicações literais e exemplo diferente do texto principal. A validação estrutural não prova, por si só, qualidade editorial ou rigor factual.

## Lotes e auditoria temática

| Lote | IDs | Foco de crescimento | Resultado editorial |
|---|---:|---|---|
| 2. Aprendizagem, cérebro e memória | 5000222–5000231 | Humildade para aprender, limites cognitivos, prática, descanso, feedback e empatia | Aprovado após revisão. Foram reforçadas as ressalvas sobre reconsolidação, memória de trabalho, sono e prática distribuída. |
| 3. Economia comportamental e decisões | 5000232–5000241 | Decisões conscientes, comparação, pressão, custos ocultos e justiça | Aprovado após revisão. Os efeitos comportamentais são apresentados como tendências contextuais, não como leis universais. |
| 4. Biologia, adaptação e vida em relação | 5000242–5000251 | Contexto, adaptação, reciprocidade, recuperação e limites das soluções | Aprovado após revisão. As analogias biológicas são explicitamente limitadas e não equiparam evolução a progresso moral. |
| 5. Astronomia, escala e perspectiva | 5000252–5000261 | Indícios, incerteza, escala, condições e conhecimento colectivo | Aprovado após revisão. Foi reforçada a distinção entre candidato e confirmação e entre zona habitável e vida comprovada. |
| 6. Geologia, tempo profundo e transformação | 5000262–5000271 | Mudança lenta, memória, desgaste, herança e reconstrução | Aprovado após revisão. Os processos geológicos são usados como metáforas, sem os apresentar como equivalentes directos da experiência humana. |
| 7. Linguagem, cultura e antropologia | 5000272–5000281 | Vocabulário, pressupostos, pertença, tradição e comunicação | Aprovado após revisão. As mensagens evitam tratar culturas como blocos homogéneos ou atribuir a uma língua poder determinista sobre o pensamento. |
| 8. Arte, criação e modos de ver | 5000282–5000291 | Atenção, espaço, interpretação, processo criativo e expressão | Aprovado com ressalva. A fonte Smithsonian sustenta a rotina de observação; os restantes princípios são conceitos artísticos gerais e não alegações de efeitos psicológicos universais. |
| 9. Engenharia, segurança e responsabilidade | 5000292–5000301 | Apoio, prevenção, desenho de sistemas, clareza e responsabilidade | Aprovado após revisão. A analogia com sistemas técnicos não reduz pessoas a máquinas; redundância e checklists são apresentados com limites. |
| 10. Filosofia moral e sabedoria prática | 5000302–5000311 | Prudência, justiça, responsabilidade, virtudes e limites | Aprovado com ressalva. Os conceitos são apresentados como debates filosóficos, não como respostas consensuais. |
| 11. Literatura, narrativas e compreensão humana | 5000312–5000321 | Perspectiva, autojustificação, julgamento, compromisso e consequências | Aprovado com ressalva. Os conceitos literários estão documentados; as aplicações à vida são reflexão original, não resultados empíricos atribuídos à literatura. |

## Referências factuais consultadas

### Lote 2 — Aprendizagem, cérebro e memória
- [Neuroplasticidade — PubMed 35034744](https://pubmed.ncbi.nlm.nih.gov/35034744/)
- [Memória e reconsolidação — PubMed 29792441](https://pubmed.ncbi.nlm.nih.gov/29792441/)
- [Limites da memória de trabalho — PubMed 26950009](https://pubmed.ncbi.nlm.nih.gov/26950009/)
- [Prática de recuperação — PubMed 33006925](https://pubmed.ncbi.nlm.nih.gov/33006925/)
- [Sono e consolidação factual — PubMed 33035340](https://pubmed.ncbi.nlm.nih.gov/33035340/)
- [Prática distribuída — PubMed 40564553](https://pubmed.ncbi.nlm.nih.gov/40564553/)
- [Feedback accionável — PubMed 34108277](https://pubmed.ncbi.nlm.nih.gov/34108277/)

### Lote 3 — Economia comportamental
- [NCBI Bookshelf — Foundational Behavioral and Economic Ideas](https://www.ncbi.nlm.nih.gov/books/NBK593520/)
- [Revisão sobre aversão à perda — PubMed 34547221](https://pubmed.ncbi.nlm.nih.gov/34547221/)

### Lote 4 — Biologia e ecologia
- [OpenStax Biology 2e — Adaptive Evolution](https://openstax.org/books/biology-2e/pages/19-3-adaptive-evolution)
- [OpenStax — Ecology of Ecosystems](https://openstax.org/books/biology-2e/pages/46-1-ecology-of-ecosystems)
- [National Geographic — Keystone Species](https://education.nationalgeographic.org/resource/keystone-species/)
- [Organização Mundial da Saúde — Determinants of health](https://www.who.int/news-room/questions-and-answers/item/determinants-of-health/)

### Lote 5 — Astronomia
- [NASA — What is the Universe?](https://science.nasa.gov/exoplanets/what-is-the-universe/)
- [NASA — Exoplanet Facts](https://science.nasa.gov/exoplanets/facts/); [NASA — What’s a transit?](https://science.nasa.gov/exoplanets/whats-a-transit/); [NASA — Habitable Zone](https://science.nasa.gov/exoplanets/what-is-the-habitable-zone-or-goldilocks-zone/)
- [NASA — Exoplanets](https://science.nasa.gov/exoplanets/)

### Lote 6 — Geologia
- [USGS — Fossils, Rocks, and Time](https://pubs.usgs.gov/gip/fossils/intro.html)
- [USGS — How fast do tectonic plates move?](https://www.usgs.gov/faqs/how-fast-do-tectonic-plates-move)
- [USGS — Geologic Time](https://pubs.usgs.gov/gip/geotime/geotime.html)
- [USGS — Relative Time Scale](https://pubs.usgs.gov/gip/geotime/relative.html)

### Lote 7 — Linguagem e cultura
- [UNESCO — Concepts Glossary](https://www.unesco.org/interculturaldialogue/en/concept-glossary)
- [UNESCO — Multilingual education](https://www.unesco.org/en/articles/multilingual-education-key-quality-and-inclusive-learning)

### Lote 8 — Arte
- [Smithsonian — Looking: Ten Times Two](https://www.si.edu/object/looking-ten-times-two:SCLDA_4653)

### Lote 9 — Engenharia e factores humanos
- [NIST SP 800-160 Rev. 1](https://nvlpubs.nist.gov/nistpubs/specialpublications/nist.sp.800-160v1r1.pdf)
- [Health and Safety Executive — Maintenance error](https://www.hse.gov.uk/humanfactors/topics/error.htm)
- [Health and Safety Executive — Design](https://www.hse.gov.uk/humanfactors/topics/design.htm)

### Lote 10 — Filosofia moral
- [Stanford Encyclopedia of Philosophy — Virtue Ethics](https://plato.stanford.edu/entries/ethics-virtue/)
- [Stanford Encyclopedia of Philosophy — Moral Luck](https://plato.stanford.edu/entries/moral-luck/)
- [Stanford Encyclopedia of Philosophy — Moral Responsibility](https://plato.stanford.edu/entries/moral-responsibility/)

### Lote 11 — Literatura e narrativa
- [Open University — Approaching Prose Fiction glossary](https://www.open.edu/openlearn/history-the-arts/literature/approaching-prose-fiction/content-section--glossary)
- [Oregon State University — Unreliable Narrator](https://liberalarts.oregonstate.edu/wlf/what-unreliable-narrator)

## Limites e próximos controlos

1. As fontes sustentam os conceitos factuais de partida; não demonstram automaticamente a conclusão moral ou a analogia humana de cada mensagem.
2. As mensagens de arte, filosofia e literatura contêm interpretações editoriais, não alegações experimentais sobre o efeito universal dessas áreas nas pessoas.
3. A revisão semântica foi feita contra o catálogo disponível e os novos lotes; uma avaliação independente por outro editor continua a ser útil antes de considerar a expansão definitivamente encerrada.
4. A execução do validador em CI deve ser confirmada no GitHub Actions. A verificação estrutural reproduzida nesta auditoria não deve ser confundida com um resultado de CI.
5. O critério final continua a ser o propósito da SAPIENTIA: crescimento humano concreto. A quantidade de mensagens nunca é razão suficiente para manter um conteúdo.
