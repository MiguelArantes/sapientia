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
- [x] 938 mensagens distribuídas por cinco temas
- [x] Separação dos conteúdos em cinco ficheiros JSON, com schema comum
- [x] IDs globais migrados para intervalos exclusivos por tema
- [x] Validação estrutural de IDs, campos e duplicações literais nos campos editoriais
- [x] Sabedoria: 116; Comunidade: 202; Resiliência: 214; História: 200; Descoberta: 206
- [x] Remoção de duplicações literais de acções e exemplos detectadas na revisão transversal
- [x] Remoção de cinco entradas de Descoberta que repetiam factos já apresentados

## Auditorias e validação pendentes
- [ ] Rever semanticamente todas as 938 mensagens à luz da filosofia: ajudar uma pessoa a crescer através do pensamento
- [ ] Verificar individualmente as afirmações e fontes das 200 mensagens de História
- [ ] Verificar individualmente as afirmações e fontes das 206 mensagens de Descoberta (15 mensagens novas já verificadas)
- [ ] Confirmar a correspondência entre as reflexões identificadas como Novo Testamento e as respectivas passagens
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
