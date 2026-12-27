# Sapientia

**Fazer as pessoas parar para pensar.**

A SAPIENTIA é uma aplicação de leitura de pequenas mensagens. Tem um único objectivo: fazer as pessoas parar para pensar. O seu propósito é ajudar cada pessoa a crescer através do pensamento. A experiência pública é secular e acessível; as referências de origem são mantidas internamente para verificação. Não pretende dar lições, impor respostas ou exigir uma acção: cria espaço para a reflexão e para que cada leitor chegue às suas próprias conclusões.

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

A versão em revisão inclui 1043 mensagens, com pelo menos 200 em cada tema:
- Sabedoria (216)
- Comunidade (202)
- Resiliência (214)
- História (200)
- Descoberta (211)

## Desenvolvimento

É uma aplicação estática, sem contas, servidor de utilizadores ou sincronização entre dispositivos. Os gostos e as leituras ficam guardados localmente no navegador e não acompanham o utilizador para outro dispositivo.

Os conteúdos são mantidos em cinco ficheiros JSON, um por tema, dentro de `content/`. Cada tema tem um intervalo exclusivo de IDs: Sabedoria 1000001–1999999, Comunidade 2000001–2999999, Resiliência 3000001–3999999, História 4000001–4999999 e Descoberta 5000001–5999999. O contrato comum está definido em `content/schema.json`; `action`, `takeaway` e `example` são campos obrigatórios, mas só devem ser preenchidos com conteúdo que acrescente valor real à reflexão. A aplicação carrega e agrega estes ficheiros no arranque; `content/id-migrations.json` preserva referências antigas nos gostos, leituras e ligações partilhadas sempre que existe correspondência.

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
node scripts/validate-app.mjs
```

O GitHub Actions executa esta validação em cada push para `main` e em pull requests. O teste confirma estrutura, campos obrigatórios, IDs e distribuição por tema; não substitui a verificação factual das fontes nem os testes em dispositivos reais.
