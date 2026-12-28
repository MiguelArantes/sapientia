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
- [x] Biblioteca revista editorialmente; 747 mensagens permanecem distribuídas pelos cinco temas
- [x] Integração de dez lotes de Descoberta e criação/auditoria de dez lotes de Resiliência; 47 entradas redundantes removidas e 53 mantidas
- [x] Separação dos conteúdos em cinco ficheiros JSON, com schema comum
- [x] Carregamento dos ficheiros JSON pela aplicação e inclusão na cache offline
- [x] Validação estrutural automatizada dos conteúdos JSON
- [x] Remoção de 474 entradas genéricas, redundantes ou sem contributo humano suficientemente claro
- [x] Eliminação de duplicações literais em títulos, textos, perguntas, acções, sínteses e exemplos
- [x] Registo de verificações factuais e das respectivas limitações; rever correspondência dos IDs após a revisão editorial
- [x] Correcção de uma entrada com pergunta, acção e exemplo desalinhados
- [x] Respeito pela preferência do sistema por movimento reduzido
- [x] Ícone PNG dedicado para ecrã inicial iOS e incluído na cache PWA

## Auditorias e validação pendentes
- [ ] Verificar individualmente as afirmações e fontes das 148 entradas actuais de História sem verificação directa documentada
- [ ] Completar a correspondência individual entre afirmações e fontes nas 100 mensagens novas de Descoberta; as referências actuais estão documentadas por lote
- [ ] Verificar individualmente as 47 mensagens anteriores de Descoberta ainda sem verificação directa documentada
- [ ] Verificar individualmente afirmações factuais específicas que permaneçam nas 53 mensagens de Resiliência, caso existam; as fontes actuais são de enquadramento geral
- [ ] Obter revisão editorial externa independente das 53 mensagens de Resiliência mantidas
- [ ] Rever segurança editorial das mensagens sobre luto, saúde, violência, abuso e sofrimento
- [ ] Confirmar a correspondência entre as 225 reflexões do Novo Testamento e as respectivas passagens
- [ ] Rever semanticamente as 747 entradas actuais e avaliar o equilíbrio entre os cinco temas; não recuperar volume sem cumprir os critérios editoriais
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


## Retrato histórico após a consolidação editorial — 27 de Dezembro de 2026

À data desse retrato, antes da expansão de Descoberta e Resiliência, a revisão editorial de 27 de Dezembro retirou 474 entradas da biblioteca anterior de 1043, por serem genéricas, redundantes ou não demonstrarem contributo humano suficientemente claro. O catálogo actual tem 694 mensagens: Sabedoria 152, Comunidade 124, Resiliência 84, História 170 e Descoberta 164. Esta redução não deve ser revertida apenas para recuperar um objectivo quantitativo antigo.

Os IDs continuam separados por intervalos temáticos. O schema actual exige `action`, `takeaway` e `example`; estes campos têm de acrescentar valor e não podem ser preenchidos artificialmente. A migração de IDs preserva referências antigas sempre que existe correspondência.

Foram integradas práticas editoriais originais inspiradas em leituras sobre autoconhecimento, literacia emocional e autocompaixão: distinguir factos de interpretações (1000213), mapear recursos de apoio (2000167), rever falhas sem auto-agressão (3000016) e nomear emoções com maior precisão (3000065). A bibliografia e os exercícios estão documentados em `docs/reading-inspirations.md` e `docs/editorial-exercises.md`.

A auditoria factual individual, a revisão semântica integral e os testes em dispositivos reais continuam pendentes. A validação estrutural não equivale a uma avaliação de qualidade ou de rigor factual.


## Expansão de Resiliência — 28 de Dezembro de 2026

Foram criadas 100 mensagens em dez lotes (IDs 3000224–3000323). Após leitura individual e comparação com o catálogo anterior, 47 foram removidas por redundância ou falta de contributo distintivo e 53 foram mantidas. O relatório [docs/resilience-audit.md](resilience-audit.md) regista as decisões por lote. Resiliência ficou com 137 mensagens e o catálogo global com 747. As fontes de enquadramento não substituem a verificação de afirmações factuais específicas nem uma revisão externa independente.
