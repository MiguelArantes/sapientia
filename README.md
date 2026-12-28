# Sapientia

**Uma aplicação para ajudar as pessoas a crescer como seres humanos.**

A SAPIENTIA existe para contribuir para o crescimento pessoal e interior de quem a utiliza. Quer ajudar as pessoas a tornarem-se mais bondosas, justas, compassivas, íntegras e responsáveis; a compreenderem melhor a si próprias e aos outros; a construírem relações mais saudáveis; e a desenvolverem recursos para enfrentar dificuldades, perdas, frustrações e mudanças.

O objectivo não é simplesmente fazer pensar, apresentar informação interessante, transmitir cultura geral ou incentivar as pessoas a «pensar de maneira diferente». O objectivo é o crescimento humano concreto: ajudar cada pessoa a desenvolver qualidades, atitudes e capacidades que façam diferença na forma como vive, trata os outros e enfrenta a vida.

A SAPIENTIA não é uma aplicação de sermões nem pretende impor uma forma única de viver. Deve oferecer conteúdos que apoiem esse crescimento com humanidade, respeito e profundidade, sem moralismos, respostas pré-fabricadas ou exigências artificiais.

## Princípio editorial — critério obrigatório

Cada conteúdo tem de merecer o seu lugar na SAPIENTIA pelo contributo que pode dar ao crescimento pessoal e humano.

Antes de criar, manter ou rever um conteúdo, é necessário perguntar:

- **Que dimensão do crescimento humano pode desenvolver?** Por exemplo: bondade, justiça, empatia, compaixão, integridade, autoconhecimento, responsabilidade, capacidade de lidar com emoções e adversidades, qualidade das relações ou participação na comunidade.
- **De que forma concreta contribui para esse crescimento?** A ligação tem de estar no próprio conteúdo, não ser inventada através de uma pergunta, moral ou actividade acrescentada no fim.
- **É genuinamente útil para quem o lê?** Deve oferecer compreensão, orientação, experiência, conhecimento ou uma oportunidade de desenvolvimento que possa ter significado na vida real.
- **É honesto e respeita a inteligência e a liberdade do leitor?** Não deve pregar, manipular, culpabilizar, simplificar dificuldades humanas nem fingir que existe uma resposta fácil.

Se não existir uma ligação clara e genuína ao crescimento humano, o conteúdo não deve ser incluído. Uma curiosidade não se torna adequada só por ser interessante. Um acontecimento histórico não se torna relevante só por terminar com uma pergunta. Uma informação científica não se transforma em desenvolvimento pessoal através de uma actividade escolar ou de uma moral forçada.

Os campos técnicos do formato JSON nunca justificam acrescentar texto artificial. Os campos action, takeaway e example só devem conter elementos que acrescentem valor real e sejam coerentes com a mensagem. A estrutura serve o conteúdo; o conteúdo não deve ser deformado para preencher a estrutura.

**Regra fundamental: não confundir informação com crescimento, reflexão com desenvolvimento pessoal, nem texto bem escrito com conteúdo valioso. A qualidade e a relevância humana são mais importantes do que a quantidade de mensagens.**

## Temas

Os temas são áreas de conteúdo ao serviço do mesmo propósito — o crescimento pessoal e humano. Não são fins em si mesmos nem justificam a inclusão de conteúdos sem relevância para esse propósito.

- **Sabedoria:** desenvolver discernimento, autoconhecimento, maturidade, pensamento responsável e capacidade de decisão.
- **Comunidade:** cultivar bondade, empatia, justiça, respeito, cooperação e relações humanas saudáveis.
- **Resiliência:** desenvolver recursos para enfrentar dificuldades, sofrimento, perda, frustração, mudança e incerteza, reconhecendo também limites e vulnerabilidades.
- **História:** compreender experiências humanas do passado — escolhas, injustiças, coragem, conflitos, consequências e transformações — de modo que possam contribuir para a maturidade e compreensão do presente.
- **Descoberta:** explorar conhecimentos e fenómenos quando estes ajudam a desenvolver compreensão, humildade intelectual, consciência de si, dos outros ou do mundo. A curiosidade isolada não é critério suficiente.
## Experimentar

Depois de activar o GitHub Pages, a aplicação ficará disponível em:

https://miguelarantes.github.io/sapientia/

## Identidade visual

A identidade visual usa um símbolo de livro aberto e crescimento, em tons de índigo, dourado e verde. O ícone é disponibilizado em SVG escalável para os diferentes tamanhos da aplicação e instalação PWA.

## Instalar

- **Android / Chrome:** abrir o endereço e escolher «Instalar aplicação» ou «Adicionar ao ecrã principal».
- **iPhone / iPad:** abrir no Safari, tocar em Partilhar e escolher «Adicionar ao ecrã principal».
- **Computador:** usar a opção de instalação disponibilizada pelo navegador, quando suportada.

A aplicação guarda a estrutura essencial em cache para permitir a abertura offline depois da primeira visita.

## Conteúdo

A versão actual inclui 794 mensagens, após uma revisão editorial que retirou conteúdos genéricos, redundantes ou sem contributo humano suficientemente claro:
- Sabedoria (152)
- Comunidade (124)
- Resiliência (184)
- História (170)
- Descoberta (164)

## Desenvolvimento

É uma aplicação estática, sem contas, servidor de utilizadores ou sincronização entre dispositivos. Os gostos e as leituras ficam guardados localmente no navegador e não acompanham o utilizador para outro dispositivo.

Os conteúdos são mantidos em cinco ficheiros JSON, um por tema, dentro de `content/`. Cada tema tem um intervalo exclusivo de IDs: Sabedoria 1000001–1999999, Comunidade 2000001–2999999, Resiliência 3000001–3999999, História 4000001–4999999 e Descoberta 5000001–5999999. O contrato comum está definido em `content/schema.json`; `action`, `takeaway` e `example` são campos obrigatórios, mas só devem ser preenchidos com conteúdo que acrescente valor real à reflexão. A aplicação carrega e agrega estes ficheiros no arranque; `content/id-migrations.json` preserva referências antigas nos gostos, leituras e ligações partilhadas sempre que existe correspondência.

Ver:
- [Visão](docs/vision.md)
- [Roteiro](docs/roadmap.md)
- [Arquitectura](docs/architecture.md)
- [Orientações editoriais](docs/editorial-guidelines.md)
- [Leituras de referência e inspiração editorial](docs/reading-inspirations.md)
- [Exercícios editoriais — aplicação prática](docs/editorial-exercises.md)

## Licença

Código disponibilizado sob licença MIT. O conteúdo editorial da Sapientia não deve ser republicado ou reutilizado separadamente sem autorização.

## Qualidade e auditorias

- [Auditoria dos dez novos lotes de Resiliência](docs/resilience-audit.md)

- [Estado das auditorias](docs/quality-audit.md)
- [Registo de fontes e verificações factuais](docs/content-sources.md)
- [Auditoria dos dez novos lotes de Descoberta](docs/discovery-audit.md)
- [Roteiro de validação](docs/roadmap.md)

Executar localmente a validação estrutural dos conteúdos:

```bash
node scripts/validate-content.mjs
node scripts/validate-app.mjs
```

O GitHub Actions executa esta validação em cada push para `main` e em pull requests. O teste confirma estrutura, campos obrigatórios, IDs e distribuição por tema; não substitui a verificação factual das fontes nem os testes em dispositivos reais.
