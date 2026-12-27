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
- [x] 1035 mensagens distribuídas por cinco temas
- [x] Cada tema ultrapassa 200 mensagens
- [x] Separação dos conteúdos em cinco ficheiros JSON, com schema comum e intervalos exclusivos de IDs
- [x] Validação estrutural de IDs, campos e duplicações literais nos campos editoriais
- [x] Validação estrutural da aplicação, manifesto PWA e alguns requisitos de acessibilidade
- [x] Sabedoria: 216; Comunidade: 201; Resiliência: 213; História: 200; Descoberta: 205
- [x] Remoção de duplicações literais de acções e exemplos detectadas na revisão transversal
- [x] Remoção de seis entradas de Descoberta que repetiam factos já apresentados
- [x] Integração de 48 verificações directas de História e 35 de Descoberta

## Auditorias e validação pendentes
- [ ] Rever semanticamente todas as 1035 mensagens à luz da filosofia: ajudar uma pessoa a crescer através do pensamento
- [ ] Verificar individualmente as afirmações e fontes das 152 mensagens de História ainda não verificadas
- [ ] Verificar individualmente as afirmações e fontes das 170 mensagens de Descoberta ainda não verificadas
- [ ] Confirmar a correspondência entre as 225 reflexões identificadas como provenientes do Novo Testamento e as respectivas passagens
- [ ] Rever sobreposições conceptuais entre os cinco temas, para além de duplicações literais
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
- A SAPIENTIA tem um único objectivo: fazer as pessoas parar para pensar. O seu propósito é ajudar cada pessoa a crescer através do pensamento.
- Não introduzir contas, sincronização ou notificações sem uma necessidade clara.
- Manter as preferências locais transparentes: gostos e leituras ficam guardados neste dispositivo e navegador.
- Não declarar uma auditoria factual ou editorial concluída apenas porque a estrutura dos conteúdos passou nos testes.
