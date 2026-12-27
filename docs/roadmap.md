# Roteiro

## Estado actual
- [x] Feed contínuo com leitura detalhada das reflexões
- [x] Ideia do Dia, estável durante cada data local
- [x] Pesquisa por título, texto, tema, pergunta, exemplo, acção e síntese
- [x] Filtros para os cinco temas
- [x] Filtros locais para gostos, leituras e conteúdos por ler
- [x] Partilha de uma reflexão através de ligação directa
- [x] Interface responsiva para computador e dispositivos móveis
- [x] Manifesto PWA, ícones e service worker
- [x] Cache essencial e fallback offline após uma primeira visita online
- [x] 733 conteúdos distribuídos por cinco temas
- [x] Separação dos conteúdos em cinco ficheiros JSON, com schema comum
- [x] Carregamento dos ficheiros JSON pela aplicação e inclusão na cache offline
- [x] Validação estrutural automatizada dos conteúdos JSON
- [x] Descoberta expandida para 211 mensagens (mínimo editorial de 200 atingido)
- [x] Reescrita dos 80 exemplos que repetiam literalmente o texto principal
- [x] Primeira verificação factual individual das 15 novas mensagens de Descoberta
- [x] Correcção de uma entrada com pergunta, acção e exemplo desalinhados
- [x] Respeito pela preferência do sistema por movimento reduzido
- [x] Ícone PNG dedicado para ecrã inicial iOS e incluído na cache PWA

## Auditorias e validação pendentes
- [ ] Verificar individualmente as afirmações e fontes das 147 entradas de História
- [ ] Verificar individualmente as afirmações e fontes das 196 entradas preexistentes de Descoberta (15 novas já verificadas)
- [ ] Confirmar a correspondência entre as 225 reflexões do Novo Testamento e as respectivas passagens
- [ ] Rever as 150 entradas de prática e crescimento pessoal quanto a clareza, utilidade e ausência de promessas universais
- [ ] Rever sobreposições temáticas, repetições de ideias e equilíbrio entre os cinco temas
- [ ] Testar instalação e funcionamento offline em Android, iOS e desktop reais
- [ ] Testar acessibilidade com teclado, leitores de ecrã e ferramentas automáticas
- [ ] Testar pesquisa, filtros, partilha, leitura e selecção da Ideia do Dia em navegadores reais
- [ ] Rever a apresentação pública e onboarding
- [ ] Substituir a imagem de partilha SVG por PNG/JPEG e testar pré-visualizações em redes sociais e mensagens

## Evolução técnica
- [ ] Separar progressivamente conteúdo, interface e lógica para facilitar manutenção e testes
- [ ] Expandir testes automáticos para os fluxos funcionais e regressões visuais
- [ ] Avaliar melhorias de persistência apenas se existir uma necessidade clara

## Princípios de evolução
- Preservar a experiência pública secular, simples e acessível a adolescentes e adultos.
- Privilegiar qualidade, rigor e diversidade editorial em vez de aumentar o volume por si só.
- Não introduzir contas, sincronização ou notificações sem uma necessidade clara.
- Manter as preferências locais transparentes: gostos e leituras ficam guardados neste dispositivo e navegador.
- Não declarar uma auditoria factual concluída apenas porque a estrutura dos conteúdos passou nos testes.
