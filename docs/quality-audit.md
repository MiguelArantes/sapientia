# Auditoria de qualidade — Sapientia

**Estado:** revisão quantitativa e estrutural anterior integrada na `main`. Esta auditoria de filosofia detectou e corrigiu uma contradição documental: o propósito de crescimento através do pensamento tinha sido excluído em vez de ser distinguido de um objectivo editorial por mensagem.

## Descoberta — estado quantitativo e estrutural

- Conteúdos anteriores à revisão: 196.
- Novas mensagens: 15.
- Total actual na branch: **211**.
- Total dos cinco temas: **733**.
- As 80 entradas cujo `example` repetia o `post` foram corrigidas individualmente com exemplos distintos.
- Nos 211 registos, os campos `title`, `post`, `question`, `action`, `takeaway` e `example` não apresentam duplicações literais.
- As 80 acções repetitivas foram reescritas individualmente, com propostas ligadas ao tema de cada mensagem; não há acções repetidas neste lote.
- Os IDs existentes foram preservados; as 15 novas mensagens usam o intervalo reservado 5000000–5999999.
- A validação estrutural exige pelo menos 200 mensagens em Descoberta e verifica campos, IDs, contagens e duplicações literais nos seis campos editoriais.

## Verificação factual

As 15 mensagens novas (5000001–5000015) foram confrontadas com fontes institucionais ou académicas específicas. O registo de fontes inclui URLs directos e o âmbito da confirmação. O núcleo factual foi confirmado; foram mantidas ressalvas quando os mecanismos ou efeitos dependem do contexto.

**Limite importante:** esta verificação não cobre ainda, individualmente, as restantes 196 mensagens que já existiam. A lista de instituições no campo `origin` não equivale a uma auditoria. O workflow `Sapientia quality checks` (run 68) executou com sucesso a validação Node no commit `e8af497`. Os commits posteriores até ao estado actual alteraram apenas documentação. Este workflow valida estrutura e dados; não substitui testes funcionais da aplicação em dispositivos reais.

## Filosofia editorial

A SAPIENTIA tem um único objectivo: **fazer as pessoas parar para pensar**. O seu propósito é ajudar cada pessoa a crescer através do pensamento. Os temas são territórios editoriais diferentes ao serviço desse objectivo. Crescimento não é um segundo objectivo independente nem um requisito que cada mensagem tenha de cumprir; é o propósito global que a reflexão pode servir.

## Resultado da auditoria filosófica

A leitura dos documentos revelou uma contradição: as orientações editoriais diziam que não existia obrigação de promover crescimento pessoal, mas não distinguiam essa regra local do propósito global da aplicação. Essa formulação podia ser interpretada como se o crescimento não fizesse parte da identidade da SAPIENTIA. A visão, as orientações editoriais e este relatório foram alinhados: a aplicação ajuda a crescer através do pensamento, sem transformar cada mensagem numa lição, conselho ou tarefa.

A auditoria estrutural das cinco bibliotecas (832 mensagens) encontrou IDs únicos, campos actualmente preenchidos, zero títulos/textos/perguntas/sínteses/exemplos exactamente repetidos, zero exemplos iguais ao texto principal e uma acção repetida em duas mensagens de Comunidade. Essa acção foi corrigida. Foi também detectada uma duplicação conceptual entre as entradas 1788 e 2180 sobre vidro amorfo; a entrada 2180 foi reescrita sobre a composição dos tipos de vidro e verificada em fontes do Corning Museum of Glass e SCHOTT. Uma heurística lexical encontrou ainda proximidade entre as entradas 1831 e 2224 sobre dualidade onda-partícula; são assuntos relacionados mas com focos distintos (luz e partículas materiais), pelo que ficam assinalados para revisão editorial humana.

A revisão de amostras e da interface identificou risco de automatismo nos campos `action` e `takeaway`: alguns textos encaminham o leitor para uma resposta ou comportamento demasiado prescrito. A interface apresentava a síntese (`takeaway`) como texto principal da pausa diária; foi alterada para apresentar primeiro a pergunta de reflexão, deixando de antecipar uma conclusão. O esquema, o validador e a interface foram alterados para que `action`, `takeaway` e `example` sejam opcionais; a interface oculta secções sem conteúdo e deixa de exigir um conselho ou tarefa em cada reflexão. A validação estrutural não mede profundidade, autonomia de pensamento nem adequação filosófica. A análise lexical encontrou concentração de inícios imperativos nas acções (80 entradas começam por «Escolhe» e 67 por «Procura»); apesar de não haver duplicados literais após a correcção, esta repetição de fórmula é um sinal de que as acções ainda precisam de uma revisão editorial mensagem a mensagem. Esses critérios exigem revisão semântica individual e não podem ser declarados aprovados apenas com base em contagens ou ausência de duplicados literais.

## Critérios ainda por concluir

1. Verificação factual individual das mensagens preexistentes de Descoberta (excepto os lotes já documentados).
2. Verificação factual individual das mensagens de História e restantes temas.
3. Revisão semântica de duplicações conceptuais entre os cinco temas.
4. Testes automáticos e funcionais da aplicação em navegadores e dispositivos reais.

A meta de 200 mensagens foi atingida e a duplicação literal dos exemplos foi corrigida. Isso não significa que toda a biblioteca editorial esteja auditada ou pronta para publicação definitiva.


## Revisão editorial de Resiliência — 27 de Dezembro de 2026

A biblioteca de Resiliência foi revista e expandida de 116 para 215 mensagens. A revisão detectou que as 99 entradas acrescentadas tinham perguntas demasiado formulaicas, repetindo a mesma construção em vez de partir da tensão específica de cada reflexão. As 99 perguntas foram reescritas individualmente.

Foram também corrigidos 12 conjuntos de acção/exemplo que estavam repetidos ou insuficientemente alinhados com a ideia central. A revisão procurou preservar a definição editorial do tema: compreender a mudança, a dificuldade, a adaptação, os limites e a capacidade de recuperar, sem romantizar o sofrimento.

A distribuição actual da biblioteca é: Sabedoria 116, Comunidade 143, Resiliência 215, História 147 e Descoberta 211 — 832 mensagens no total. A validação estrutural foi actualizada para estes valores, para verificar o intervalo de IDs reservado a Resiliência e para rejeitar perguntas duplicadas.

**Limite:** esta etapa revê editorialmente o tema Resiliência. Não constitui uma verificação factual individual das origens nem fecha a auditoria semântica integral dos restantes temas. Os testes em dispositivos reais também permanecem em aberto.


## História — expansão para 200 mensagens (27 de Dezembro de 2026)

- A biblioteca passou de 147 para **200 mensagens**; total global: **786 mensagens**.
- Foram acrescentadas 53 entradas com IDs no intervalo reservado à História (4000001–4000053). Os 147 IDs anteriores foram preservados por compatibilidade: podem estar associados a favoritos, leituras ou outros dados persistidos. A migração desses identificadores exige uma estratégia própria e não foi feita nesta alteração.
- As 53 entradas novas tiveram acções, sínteses e exemplos revistos individualmente para remover texto genérico e ligar cada elemento à pergunta e ao assunto da mensagem.
- Validação estrutural: 200 registos, sem IDs ou títulos duplicados, sem campos obrigatórios em falta; as acções, sínteses e exemplos das 53 entradas novas são individualizados.
- **Limite factual:** 84 entradas antigas continuam com a origem interna «Prática Sapientia — História», sem fonte externa identificável. A indicação de instituições ou referências nos restantes registos também não equivale a uma verificação individual. Não se declara concluída a verificação factual integral das 200 mensagens.
- **Critério filosófico:** a revisão editorial usa a regra única: a SAPIENTIA ajuda uma pessoa a crescer através do pensamento. A pergunta deve abrir espaço à reflexão; acções e sínteses são opcionais e nunca devem impor uma lição ou resposta.

A alteração quantitativa e estrutural está validada. A verificação factual integral das entradas antigas permanece explicitamente pendente e não deve ser confundida com a auditoria editorial realizada.
