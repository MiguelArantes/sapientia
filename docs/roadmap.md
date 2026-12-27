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
- [x] 1043 mensagens distribuídas por cinco temas, com pelo menos 200 em cada tema
- [x] Separação dos conteúdos em cinco ficheiros JSON, com schema comum
- [x] Carregamento dos ficheiros JSON pela aplicação e inclusão na cache offline
- [x] Validação estrutural automatizada dos conteúdos JSON
- [x] Cinco temas expandidos para pelo menos 200 mensagens cada (1043 no total)
- [x] Eliminação de duplicações literais em títulos, textos, perguntas, acções, sínteses e exemplos
- [x] 48 verificações directas de História e 35 de Descoberta, com registo explícito das fontes e limitações
- [x] Correcção de uma entrada com pergunta, acção e exemplo desalinhados
- [x] Respeito pela preferência do sistema por movimento reduzido
- [x] Ícone PNG dedicado para ecrã inicial iOS e incluído na cache PWA

## Auditorias e validação pendentes
- [ ] Verificar individualmente as afirmações e fontes das 152 entradas de História ainda não verificadas
- [ ] Verificar individualmente as afirmações e fontes das 176 entradas de Descoberta ainda não verificadas
- [ ] Confirmar a correspondência entre as 225 reflexões do Novo Testamento e as respectivas passagens
- [ ] Rever semanticamente, mensagem a mensagem, as 1043 entradas e o equilíbrio entre os cinco temas
- [ ] Testar instalação e funcionamento offline em Android, iOS e desktop reais
- [ ] Testar acessibilidade com teclado, leitores de ecrã e ferramentas automáticas (link de salto e estado de pesquisa já implementados)
- [ ] Testar pesquisa, filtros, partilha, leitura, migração de IDs e Ideia do Dia em navegadores reais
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


## Consolidação editorial — 27 de Dezembro de 2026

A biblioteca tem agora 1043 mensagens: Sabedoria 216, Comunidade 202, Resiliência 214, História 200 e Descoberta 211. Os IDs estão separados por intervalos temáticos. A interface e a documentação distinguem o objectivo único — fazer parar para pensar — do propósito — ajudar a crescer através do pensamento.

Os campos `action`, `takeaway` e `example` são opcionais. A migração de IDs preserva 575 referências antigas; 28 entradas antigas foram substituídas ou retiradas sem correspondência directa. A validação estrutural foi alargada a todos os temas e à aplicação.

A auditoria factual individual e os testes em dispositivos reais continuam explicitamente pendentes. Não devem ser marcados como concluídos por a validação estrutural passar.
