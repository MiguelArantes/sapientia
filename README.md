# Sapientia

**Ideias para pensar melhor.**

A Sapientia é uma aplicação de leitura e descoberta de reflexões breves, organizada num feed contínuo. A experiência pública é secular e acessível; o trabalho editorial mantém referências de origem apenas para verificação interna. O seu propósito é provocar novas perspectivas — «nunca tinha olhado para isto desta maneira» — e transformar essa descoberta numa oportunidade de crescimento: pensar melhor, compreender os outros e o mundo com maior profundidade e agir com mais consciência. Não pretende dar lições nem impor respostas, mas criar espaço para cada pessoa se tornar mais completa.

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

A versão em revisão inclui 718 conteúdos distribuídos por cinco temas:
- Sabedoria (116)
- Comunidade (143)
- Resiliência (116)
- História (147)
- Descoberta (196)

## Desenvolvimento

É uma aplicação estática, sem contas, servidor de utilizadores ou sincronização entre dispositivos. Os gostos e as leituras ficam guardados localmente no navegador e não acompanham o utilizador para outro dispositivo.

Os conteúdos são mantidos em cinco ficheiros JSON, um por tema, dentro de `content/`. Cada tema tem um intervalo exclusivo de IDs: Sabedoria 1000000–1999999, Comunidade 2000000–2999999, Resiliência 3000000–3999999, História 4000000–4999999 e Descoberta 5000000–5999999. Os IDs são únicos globalmente; IDs livres podem ser reutilizados. O contrato comum está definido em `content/schema.json`. A aplicação carrega e agrega estes ficheiros no arranque; a validação estrutural é executada por `scripts/validate-content.mjs`.

Ver:
- [Visão](docs/vision.md)
- [Roteiro](docs/roadmap.md)
- [Arquitectura](docs/architecture.md)
- [Orientações editoriais](docs/editorial-guidelines.md)

## Licença

Código disponibilizado sob licença MIT. O conteúdo editorial da Sapientia não deve ser republicado ou reutilizado separadamente sem autorização.

## Qualidade e auditorias

- [Estado das auditorias](docs/quality-audit.md)
- [Registo de fontes e verificações factuais](docs/content-sources.md)
- [Roteiro de validação](docs/roadmap.md)

Executar localmente a validação estrutural dos conteúdos:

```bash
node scripts/validate-content.mjs
```

O GitHub Actions executa esta validação em cada push para `main` e em pull requests. O teste confirma estrutura, campos obrigatórios, IDs e distribuição por tema; não substitui a verificação factual das fontes nem os testes em dispositivos reais.
