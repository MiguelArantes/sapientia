# Arquitectura

A aplicação é estática e não depende de um backend.

- `index.html`: interface, estilos, lógica do feed e conjunto de reflexões.
- `manifest.webmanifest`: nome, ícones, âmbito e comportamento de instalação.
- `service-worker.js`: cache da estrutura essencial e fallback offline.
- `assets/icons/`: ícones da aplicação e imagem de partilha.

## Estado local
Os gostos e as reflexões lidas são guardados no armazenamento local do navegador (`localStorage`). Não são sincronizados entre dispositivos nem enviados para um servidor. Se os dados do site forem apagados ou o utilizador mudar de navegador/dispositivo, esse histórico não acompanha a pessoa.

## Publicação
O projecto está preparado para GitHub Pages num repositório de projecto. O manifesto, o service worker e os recursos usam caminhos relativos para funcionar sob o subcaminho `/sapientia/`.

## Limitações actuais
Não existem autenticação, perfis, sincronização, comentários, backend ou gestão remota de conteúdo. O modo offline depende de uma primeira visita online bem-sucedida. A instalação e o comportamento offline devem ser validados nos navegadores e dispositivos de destino.
