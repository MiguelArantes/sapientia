# Auditoria de qualidade — Sapientia

**Estado:** revisão editorial do tema Resiliência concluída em branch de trabalho; auditorias factuais, dos restantes temas, dispositivos e utilização real continuam abertas.

## Âmbito verificado

Foi inspeccionado o conteúdo de `index.html` na branch `main`, bem como o manifesto PWA, o service worker e a documentação existente.

| Tema | Entradas |
|---|---:|
| Sabedoria | 116 |
| Comunidade | 143 |
| Resiliência | 215 |
| História | 147 |
| Descoberta | 116 |
| **Total** | **817** |

A validação estrutural confirmou 638 entradas, IDs únicos e presença dos campos essenciais: título, tema, texto, pergunta, acção, síntese, exemplo e origem.

## Achados da primeira passagem

1. **Desalinhamento editorial na entrada 1443.** A reflexão abordava compaixão, mas a pergunta, a acção e o exemplo eram sobre verificação de notícias. A entrada foi corrigida para recuperar a coerência entre texto, pergunta, acção, exemplo e origem.
2. **Título repetido entre temas.** O título anterior da entrada 1443 também existia na entrada 1457, em Comunidade. A entrada 1443 recebeu um título distinto.
3. **Rastreabilidade das fontes.** As 147 entradas de História e as 116 de Descoberta identificam instituições ou obras no campo `origin`, mas a documentação de fontes é sobretudo uma lista de instituições e temas, não um registo individual com URL, página e afirmação sustentada para cada entrada. A presença de uma instituição não prova, por si só, que a formulação específica esteja confirmada.
4. **Reflexões do Novo Testamento.** Existem 225 entradas identificadas como `source_testament: "Novo"`. A validação estrutural não confirma a correspondência teológica e textual de cada reflexão com a passagem indicada.
5. **Conteúdo original de prática.** As restantes 150 entradas de Sabedoria, Comunidade e Resiliência devem ser revistas quanto a clareza, limites, aplicabilidade e ausência de generalizações apresentadas como regras universais.

## Primeira verificação factual — IDs 1715–1730

Foi concluída uma primeira amostra de 16 entradas de História e Descoberta, confrontando as afirmações centrais com fontes institucionais ou académicas. O lote ficou confirmado, com nuances assinaladas para Magna Carta, Revolução de 25 de Abril e história do zero. O registo individual, com ligações e observações, está em [content-sources.md](content-sources.md). Esta amostra não permite extrapolar a confirmação às restantes 247 entradas.

## Segunda verificação factual — IDs 1731–1741

Foi verificado um segundo lote de dez entradas históricas e científicas (IDs 1731–1741; o ID 1734 não existe). As dez afirmações centrais foram confirmadas ou confirmadas com nuance. O registo individual está em [content-sources.md](content-sources.md). Em conjunto com o primeiro lote, são 26 entradas verificadas de 263 entradas de História e Descoberta.

## Terceira verificação factual — IDs 1742–1753

Foi verificado um terceiro lote de 12 entradas de Descoberta. As afirmações centrais foram confirmadas com fontes institucionais ou científicas, incluindo NINDS, APA, Smithsonian, NIH, NIDCD, NASA e IPCC. O registo individual está em [content-sources.md](content-sources.md). A amostra acumulada é agora de 38 entradas verificadas em 263 de História e Descoberta.

## Coerência transversal — primeira passagem automática

Foi feita uma comparação lexical entre textos de temas diferentes. Depois da correcção do ID 1443, não foram encontrados títulos duplicados nem pares de textos com semelhança lexical elevada nesta primeira varredura. Isto reduz a probabilidade de duplicações evidentes, mas não substitui a leitura humana: ideias semelhantes podem ser expressas com vocabulário diferente.

## Validação contínua

O workflow de GitHub Actions `Sapientia quality checks` foi executado com sucesso na versão actual da branch `main`. A verificação automática confirma contagem, distribuição por tema, IDs únicos e campos essenciais preenchidos. Não executa testes de navegador nem auditoria factual.

## Quarta verificação factual — IDs 1754–1772

Foi verificado um quarto lote de 15 entradas históricas. As afirmações centrais foram confirmadas ou confirmadas com nuance através de arquivos, organismos internacionais, museus e instituições científicas. O registo individual está em [content-sources.md](content-sources.md). A amostra acumulada é agora de 53 entradas verificadas em 263 de História e Descoberta.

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


## Revisão editorial de Resiliência — 27 de Dezembro de 2026

A revisão do tema Resiliência expandiu o conjunto de 116 para 215 entradas. A auditoria detectou um problema concreto nas 99 entradas acrescentadas: a pergunta de reflexão repetia uma fórmula genérica, sem partir suficientemente da tensão específica de cada mensagem. As 99 perguntas foram reescritas individualmente para abrir uma questão ligada à ideia de cada texto.

Foram ainda corrigidos 12 pares de acção/exemplo que estavam repetidos ou insuficientemente alinhados com a reflexão, incluindo comparação, limites de responsabilidade, medo, silêncio, respeito, compromissos, atenção e passagem da reflexão à acção.

A validação automática foi actualizada para a nova distribuição (817 entradas; Resiliência 215), para verificar o intervalo de IDs reservado a Resiliência e para rejeitar perguntas duplicadas. Esta validação continua a ser estrutural: não certifica, por si só, a qualidade semântica integral nem a correspondência factual de cada origem.

**Limite da auditoria:** a revisão editorial incidiu sobre Resiliência. Os restantes quatro temas não foram alterados nesta etapa. As verificações factuais e os testes em dispositivos reais permanecem em aberto, conforme os limites já descritos neste documento.
