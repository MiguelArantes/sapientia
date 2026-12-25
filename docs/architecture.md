# Arquitectura

A primeira versão é uma aplicação estática, sem backend.

- `index.html`: interface, estilos, lógica do feed e conjunto de reflexões.
- `manifest.webmanifest`: nome, ícones, âmbito e comportamento de instalação.
- `service-worker.js`: cache da estrutura essencial e fallback offline.
- `assets/icons/`: ícones da aplicação.

## Publicação

O projecto foi preparado para GitHub Pages num repositório de projecto. O manifesto, o service worker e os recursos usam caminhos relativos para funcionar sob o subcaminho `/sapientia/`.

## Limitações actuais

Não existem autenticação, perfis, sincronização, comentários, backend ou gestão remota de conteúdo. O modo offline depende de uma primeira visita online bem-sucedida.
