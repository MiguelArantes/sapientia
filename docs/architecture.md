# Arquitectura

A aplicação é estática e não depende de um backend. Os ficheiros JSON são a fonte editorial dos conteúdos; a aplicação agrega-os no arranque, mantendo a experiência pública independente da organização dos ficheiros.

- `index.html`: interface, estilos e lógica do feed; carrega os conteúdos JSON no arranque.
- `content/sabedoria.json`, `content/comunidade.json`, `content/resiliência.json`, `content/história.json`, `content/descoberta.json`: fonte editorial, separada por tema.
- `content/schema.json`: JSON Schema comum para validar a estrutura das entradas e os intervalos de IDs por tema.\n\n## Identificadores de conteúdo\n\nOs IDs são inteiros globalmente únicos, atribuídos dentro de intervalos reservados por tema: Sabedoria `1000000–1999999`, Comunidade `2000000–2999999`, Resiliência `3000000–3999999`, História `4000000–4999999` e Descoberta `5000000–5999999`. Os IDs actualmente atribuídos são migrados em conjunto; um ID que deixe de estar atribuído pode voltar a ser utilizado. A validação verifica o intervalo e a unicidade global.
- `scripts/validate-content.mjs`: validação estrutural, campos obrigatórios, IDs únicos e distribuição por tema.
- `manifest.webmanifest`: nome, ícones, âmbito e comportamento de instalação.
- `service-worker.js`: cache da estrutura essencial e fallback offline, incluindo os ficheiros JSON.
- `assets/icons/`: ícones da aplicação e imagem de partilha.

## Estado local

Os gostos e as reflexões lidas são guardados no armazenamento local do navegador (`localStorage`). Não são sincronizados entre dispositivos nem enviados para um servidor. Se os dados do site forem apagados ou o utilizador mudar de navegador/dispositivo, esse histórico não acompanha a pessoa.

## Conteúdo e evolução

Cada tema tem um ficheiro JSON próprio para permitir revisão editorial e trabalho paralelo. Os cinco ficheiros partilham o mesmo schema e são agregados pela aplicação. Esta organização permite, no futuro, importar os conteúdos para uma base de dados sem tornar a base de dados uma dependência da aplicação actual.

## Publicação

O projecto está preparado para GitHub Pages num repositório de projecto. O manifesto, o service worker e os recursos usam caminhos relativos para funcionar sob o subcaminho `/sapientia/`.

## Limitações actuais

Não existem autenticação, perfis, sincronização, comentários, backend ou gestão remota de conteúdo. O modo offline depende de uma primeira visita online bem-sucedida. A instalação e o comportamento offline devem ser validados nos navegadores e dispositivos de destino.
