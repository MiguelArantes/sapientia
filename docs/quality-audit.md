# Auditoria de qualidade — Sapientia

**Estado:** primeira passagem concluída; auditorias de conteúdo, dispositivos e utilização real continuam abertas.

## Âmbito verificado

Foi inspeccionado o conteúdo de `index.html` na branch `main`, bem como o manifesto PWA, o service worker e a documentação existente.

| Tema | Entradas |
|---|---:|
| Sabedoria | 116 |
| Comunidade | 143 |
| Resiliência | 116 |
| História | 147 |
| Descoberta | 116 |
| **Total** | **638** |

A validação estrutural confirmou 638 entradas, IDs únicos e presença dos campos essenciais: título, tema, texto, pergunta, acção, síntese, exemplo e origem.

## Achados da primeira passagem

1000001. **Desalinhamento editorial na entrada 3000024.** A reflexão abordava compaixão, mas a pergunta, a acção e o exemplo eram sobre verificação de notícias. A entrada foi corrigida para recuperar a coerência entre texto, pergunta, acção, exemplo e origem.
2. **Título repetido entre temas.** O título anterior da entrada 3000024 também existia na entrada 2000025, em Comunidade. A entrada 3000024 recebeu um título distinto.
3. **Rastreabilidade das fontes.** As 147 entradas de História e as 116 de Descoberta identificam instituições ou obras no campo `origin`, mas a documentação de fontes é sobretudo uma lista de instituições e temas, não um registo individual com URL, página e afirmação sustentada para cada entrada. A presença de uma instituição não prova, por si só, que a formulação específica esteja confirmada.
4. **Reflexões do Novo Testamento.** Existem 1000011 entradas identificadas como `source_testament: "Novo"`. A validação estrutural não confirma a correspondência teológica e textual de cada reflexão com a passagem indicada.
5. **Conteúdo original de prática.** As restantes 150 entradas de Sabedoria, Comunidade e Resiliência devem ser revistas quanto a clareza, limites, aplicabilidade e ausência de generalizações apresentadas como regras universais.

## Primeira verificação factual — IDs migrados

Foi concluída uma primeira amostra de 16 entradas de História e Descoberta, confrontando as afirmações centrais com fontes institucionais ou académicas. O lote ficou confirmado, com nuances assinaladas para Magna Carta, Revolução de 25 de Abril e história do zero. O registo individual, com ligações e observações, está em [content-sources.md](content-sources.md). Esta amostra não permite extrapolar a confirmação às restantes 247 entradas.

## Segunda verificação factual — IDs migrados

Foi verificado um segundo lote de dez entradas históricas e científicas (IDs migrados; o ID 1734 não existe). As dez afirmações centrais foram confirmadas ou confirmadas com nuance. O registo individual está em [content-sources.md](content-sources.md). Em conjunto com o primeiro lote, são 26 entradas verificadas de 263 entradas de História e Descoberta.

## Terceira verificação factual — IDs migrados

Foi verificado um terceiro lote de 12 entradas de Descoberta. As afirmações centrais foram confirmadas com fontes institucionais ou científicas, incluindo NINDS, APA, Smithsonian, NIH, NIDCD, NASA e IPCC. O registo individual está em [content-sources.md](content-sources.md). A amostra acumulada é agora de 38 entradas verificadas em 263 de História e Descoberta.

## Coerência transversal — primeira passagem automática

Foi feita uma comparação lexical entre textos de temas diferentes. Depois da correcção do ID 3000024, não foram encontrados títulos duplicados nem pares de textos com semelhança lexical elevada nesta primeira varredura. Isto reduz a probabilidade de duplicações evidentes, mas não substitui a leitura humana: ideias semelhantes podem ser expressas com vocabulário diferente.

## Validação contínua

O workflow de GitHub Actions `Sapientia quality checks` foi executado com sucesso na versão actual da branch `main`. A verificação automática confirma contagem, distribuição por tema, IDs únicos e campos essenciais preenchidos. Não executa testes de navegador nem auditoria factual.

## Quarta verificação factual — IDs migrados

Foi verificado um quarto lote de 1000002 entradas históricas. As afirmações centrais foram confirmadas ou confirmadas com nuance através de arquivos, organismos internacionais, museus e instituições científicas. O registo individual está em [content-sources.md](content-sources.md). A amostra acumulada é agora de 53 entradas verificadas em 263 de História e Descoberta.

## Identidade, acessibilidade e PWA — correcções aplicadas

- Cor de tema do navegador e cores de fundo do manifesto PWA alinhadas com a interface.
- Regra CSS para respeitar a preferência `prefers-reduced-motion`.
- Ícone PNG de 180 × 180 dedicado ao ecrã inicial iOS; a referência `apple-touch-icon` foi actualizada e o ficheiro incluído na cache do service worker (versão v51).
- A imagem Open Graph/Twitter continua em SVG. A compatibilidade das pré-visualizações deve ser testada; recomenda-se disponibilizar também PNG/JPEG.

## Auditoria funcional e PWA

A leitura do código confirma que a aplicação:
- funciona sem backend e sem contas;
- guarda gostos e leituras em `localStorage`, no dispositivo e navegador;
- apresenta uma Ideia do Dia determinística por data local;
- permite pesquisa, filtros, partilha por ligação e leitura detalhada;
- usa um service worker com cache da estrutura essencial e fallback offline após uma primeira visita online.

Foi acrescentada uma regra CSS para respeitar `prefers-reduced-motion`.

**Ainda não foi possível certificar** instalação, cache offline, partilha nativa, acessibilidade com leitores de ecrã ou comportamento em dispositivos físicos. A inspecção do código não substitui testes reais nos navegadores e sistemas operativos de destino.

## Critérios para fechar as auditorias

### Conteúdo e fontes
- Cada afirmação factual deve ter uma fonte identificável e consultável.
- A fonte deve sustentar a afirmação concreta, não apenas o tema geral.
- Datas, números, causalidade e afirmações de prioridade devem ser confirmados.
- Distinguir consenso, hipótese, interpretação e simplificação.
- Pergunta, acção, exemplo e síntese devem corresponder à ideia central.

### Coerência editorial
- Procurar repetição de ideias, não apenas títulos iguais.
- Preservar diferenças legítimas entre temas.
- Evitar moralizações forçadas e fórmulas genéricas.
- Não confundir persistência com obrigação de suportar dano, nem compaixão com ausência de limites.

### Produto e tecnologia
- Testar os fluxos principais com teclado e leitor de ecrã.
- Verificar contraste, foco, semântica e movimento reduzido.
- Testar instalação e actualização PWA, primeira visita, modo offline e recuperação após falhas.
- Testar ligações partilhadas, pesquisa, filtros, gostos e leituras em Android, iOS e desktop.
- Manter as limitações de armazenamento local explícitas.

## Regra de comunicação

A Sapientia só deve ser descrita como factualmente auditada quando as afirmações e as fontes das entradas relevantes tiverem sido verificadas individualmente. A validação estrutural e a revisão editorial são etapas necessárias, mas diferentes.

## Revisão editorial transversal — 27 de Dezembro de 2026

A revisão foi alargada aos cinco ficheiros de conteúdo da branch de trabalho, num total de **718 entradas**: Sabedoria (116), Comunidade (143), Resiliência (116), História (147) e Descoberta (196).

### Verificações estruturais e de consistência

- Os 718 registos têm os campos essenciais preenchidos.
- Não foram encontrados títulos duplicados após normalização de maiúsculas, minúsculas e acentos.
- Não foram encontrados textos principais integralmente repetidos.
- Foram identificados pares com proximidade temática elevada, sobretudo em História e Descoberta. A semelhança lexical é um sinal para revisão humana, não uma decisão automática de eliminar conteúdos.
- Foram identificadas 80 entradas de expansão em Descoberta (5000117–5000196) com a acção editorial genérica «Procura uma fonte fiável...» e com o exemplo igual ao texto principal. As 80 entradas foram revistas: cada uma recebeu uma acção de observação ou análise adequada ao fenómeno e um exemplo distinto e concreto. As perguntas e sínteses existentes foram preservadas.

### Limite da verificação

A revisão acima confirma a integridade estrutural e corrige uma falha editorial identificável no lote de Descoberta. **Não equivale a uma auditoria factual individual das 718 entradas.** As afirmações históricas e científicas continuam a exigir confronto com fontes específicas; as reflexões baseadas no Novo Testamento exigem verificação de correspondência com as passagens indicadas. As referências institucionais no campo `origin` são pistas de rastreabilidade, não prova automática de que cada formulação esteja sustentada.

### Trabalho ainda necessário antes de declarar a auditoria concluída

1. Confirmar individualmente as afirmações factuais de História e Descoberta, registando a fonte directa e as nuances necessárias.
2. Rever a correspondência entre as entradas de Sabedoria, Comunidade e Resiliência e as passagens do Novo Testamento indicadas.
3. Concluir a revisão de profundidade, originalidade e coerência de cada entrada dos cinco temas, incluindo os pares com proximidade temática.
4. Confirmar que o objectivo editorial permanece único: **fazer as pessoas parar para pensar**. Os cinco temas são domínios de conteúdo, não cinco objectivos diferentes.
5. Executar a validação automatizada e os testes funcionais e de acessibilidade antes da publicação.

A SAPIENTIA não deve ser descrita como totalmente auditada enquanto estes pontos permanecerem por concluir.



## Expansão de Sabedoria — 27 de Dezembro de 2026

A colecção de Sabedoria foi ampliada de 116 para **216 entradas**, ultrapassando o mínimo de 200 solicitado. Foram acrescentadas 100 reflexões originais, com IDs 1000117–1000216. Cada registo inclui título, ângulo editorial, reflexão, pergunta, acção, síntese e exemplo; as novas entradas estão identificadas como conteúdo editorial original e não como citações bíblicas.

A expansão foi orientada pelo único objectivo da SAPIENTIA: **fazer as pessoas parar para pensar**. Os temas internos de cada entrada são ângulos de reflexão, não objectivos adicionais. A validação cruzada dos cinco ficheiros confirmou agora 818 entradas no total (Sabedoria 216, Comunidade 143, Resiliência 116, História 147 e Descoberta 196), com 818 IDs únicos, 818 títulos únicos após normalização de acentos e maiúsculas/minúsculas, 818 textos principais únicos e todos os campos essenciais preenchidos.

**Limite importante:** esta validação confirma estrutura e ausência de duplicados exactos, não certifica por si só a qualidade editorial de cada reflexão, nem a exactidão factual das entradas históricas e científicas. A revisão factual individual e os testes reais de acessibilidade, instalação e funcionamento offline continuam por concluir; não se declara a auditoria global fechada.
