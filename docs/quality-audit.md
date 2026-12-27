# Auditoria editorial e de qualidade — SAPIENTIA

**Data:** 27 de Dezembro de 2026  
**Estado:** consolidação integrada em `main`; as validações automáticas passaram. A auditoria semântica integral e a verificação factual completa continuam pendentes.

## Critério central

A SAPIENTIA tem um único objectivo: **fazer as pessoas parar para pensar**. O seu propósito é ajudar cada pessoa a crescer através do pensamento.

O objectivo descreve o que a aplicação faz; o propósito descreve o que a reflexão pode tornar possível. Não são duas metas concorrentes. A SAPIENTIA não diz às pessoas como crescer: dá-lhes motivos para pensar, questionar, confrontar perspectivas e chegar às suas próprias conclusões.

Nenhuma mensagem tem de dar um conselho, propor uma tarefa, ensinar uma lição ou terminar numa conclusão positiva. `action`, `takeaway` e `example` são campos complementares e opcionais.

## Biblioteca consolidada

| Tema | Mensagens |
|---|---:|
| Sabedoria | 216 |
| Comunidade | 202 |
| Resiliência | 214 |
| História | 200 |
| Descoberta | 211 |
| **Total** | **1043** |

Todos os temas ultrapassam o mínimo de 200 mensagens. Os IDs são únicos e usam intervalos exclusivos por tema:

- Sabedoria: 1000001–1999999
- Comunidade: 2000001–2999999
- Resiliência: 3000001–3999999
- História: 4000001–4999999
- Descoberta: 5000001–5999999

## Resultados estruturais e editoriais

- 1043 mensagens, sem campos essenciais vazios.
- Zero IDs duplicados.
- Zero duplicações literais nos campos `title`, `post`, `question`, `action`, `takeaway` e `example`.
- Zero exemplos iguais ao texto principal.
- 36 mensagens de Resiliência deixaram de ter `action` e `example` repetidos. Esses campos ficam ausentes quando não acrescentam algo próprio.
- Uma mensagem de Resiliência que repetia quase integralmente uma reflexão de Sabedoria foi retirada.
- Títulos repetidos entre temas foram diferenciados.
- Foram revistas sobreposições conceptuais detectadas por análise lexical: água no ponto triplo/densidade, petricor/memória olfactiva, deserto antárctico/núcleos de gelo, deriva continental/magnetização de rochas, infinitude dos conjuntos/infinitude dos primos, democracia ateniense/ostracismo e duas entradas sobre a imagem de M87.
- Algumas mensagens continuam a tratar do mesmo acontecimento ou fenómeno a partir de ângulos diferentes. A semelhança lexical é um sinal para revisão, não prova automática de duplicação.

## Correcções técnicas

- O schema e o validador deixam de exigir `action`, `takeaway` e `example`.
- O validador verifica os intervalos de IDs, unicidade global, campos essenciais, ausência de duplicações literais e mínimo de 200 mensagens por tema.
- A interface esconde secções opcionais vazias e coloca a pergunta de reflexão no centro da pausa diária.
- O título, os metadados, o manifesto PWA e a apresentação da contagem reflectem a identidade editorial.
- Foi acrescentado um link de salto para o conteúdo e uma região de estado acessível para resultados de pesquisa.
- O service worker foi actualizado e passou a guardar também `content/id-migrations.json`.
- Os IDs guardados em gostos, leituras e ligações partilhadas são migrados sempre que existe correspondência.

## Compatibilidade de IDs

A biblioteca anterior tinha 885 entradas. O mapa de migração cobre 575 identificadores. Vinte e sete mensagens antigas de Comunidade foram substituídas por conteúdos editorialmente diferentes e uma mensagem de Resiliência foi retirada por duplicação conceptual; esses 28 identificadores não têm correspondência automática. Os restantes gostos, leituras e links antigos são migrados para os novos IDs.

## Verificação factual documentada

- **História:** 48 entradas verificadas directamente, de um total de 200; permanecem 152 por confrontar individualmente.
- **Descoberta:** 35 entradas verificadas directamente, de um total de 211; permanecem 176 por confrontar individualmente.

As afirmações verificadas, as fontes consultadas e as respectivas ressalvas estão registadas em `docs/content-sources.md`.

## Limites que permanecem

A auditoria não é uma verificação factual individual das 1043 mensagens. Existem 390 registos cuja origem é uma nota editorial interna do tipo «Prática Sapientia», sem uma fonte externa directa identificada: Sabedoria 53, Comunidade 100, Resiliência 154 e História 83. Esses registos não devem ser considerados factualmente verificados apenas por terem um campo `origin`.

Também permanecem por concluir:
1. Verificação factual individual de todas as mensagens históricas, científicas e de reflexão.
2. Confirmação individual das passagens do Novo Testamento associadas às mensagens que as indicam.
3. Revisão semântica humana de todas as 1043 mensagens, para além da detecção lexical e da revisão das sobreposições identificadas.
4. Testes funcionais em Android, iOS e desktop, incluindo funcionamento offline e leitor de ecrã.

**Conclusão:** a biblioteca consolidada cumpre o mínimo quantitativo e os controlos estruturais definidos, e as correcções editoriais identificadas foram aplicadas. A identidade filosófica está reflectida na documentação e na interface. Não se declara concluída a auditoria factual integral nem a validação em dispositivos reais.


## Revisão de sobreposições conceptuais — Dezembro de 2026

Uma comparação lexical dos títulos e textos das 1043 mensagens assinalou 79 pares candidatos a revisão antes das correcções. A semelhança lexical não prova duplicação: em vários casos, o mesmo tema é abordado a partir de contextos diferentes. A revisão dos candidatos de maior proximidade levou à reescrita de dezassete mensagens, em Sabedoria, Comunidade, Resiliência, História e Descoberta, para separar melhor os respectivos focos:

- confiança como consistência, em vez de verificação;
- transparência institucional, em vez de transparência na gestão de recursos;
- reparação depois de um pedido de desculpa, em vez de intenção e impacto;
- silêncio em grupos, em vez de ausência de resposta individual;
- interrupção da atenção, em vez de atenção como escolha ética;
- recuperação irregular, em vez de paciência e espera;
- preparação de alternativas, em vez de esperança como reconhecimento da realidade;
- dimensão estratégica da ponte aérea de Berlim, em vez de logística;
- influência de perguntas sugestivas na memória, em vez de memória reconstrutiva em geral.

A validação estrutural continua a encontrar zero duplicações literais nos campos editoriais. Os restantes pares assinalados pela análise lexical não são declarados semanticamente aprovados; a revisão humana integral continua pendente.


A segunda ronda acrescentou mais seis reescritas: pioneirismo de Tereshkova e mudança institucional; diversidade de mercadorias na Rota da Seda; presença indígena e ideia de natureza intocada em Yellowstone; transmissão contemporânea da navegação polinésia; paleomagnetismo como evidência da expansão dos fundos oceânicos; rotação síncrona da Lua. O total desta revisão direccionada é de dezassete mensagens reescritas. As fontes directas estão registadas em `docs/content-sources.md`.


A revisão de proximidade também diferenciou a reconstrução de confiança após uma quebra (2000137) da consistência quotidiana (1000157), e o recomeço de uma rotina (3000128) da recuperação irregular após uma dificuldade (3000123).


Depois das dezassete reescritas, a mesma triagem lexical assinala 63 pares por semelhança de títulos. A semelhança máxima entre os textos principais desses pares é 0,25 (Jaccard de palavras, após normalização e remoção de palavras funcionais). Estes pares não são duplicações literais e não foram automaticamente eliminados; a revisão semântica humana dos restantes candidatos continua pendente.
