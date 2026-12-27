# Auditoria de qualidade — Sapientia

**Estado:** revisão editorial aplicada na branch `audit/descoberta-210`; aguarda integração na `main` e execução dos testes no repositório.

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

A SAPIENTIA tem um único objectivo: **fazer as pessoas parar para pensar**. Os temas são territórios editoriais diferentes ao serviço desse mesmo objectivo. Crescimento pessoal, mudança de perspectiva, acção e conclusões positivas não são objectivos adicionais nem requisitos de cada mensagem.

## Critérios ainda por concluir

1. Verificação factual individual das 196 mensagens preexistentes de Descoberta.
2. Verificação factual individual das mensagens de História e restantes temas.
3. Revisão semântica de duplicações conceptuais entre os cinco temas.
4. Testes automáticos e funcionais da aplicação em navegadores e dispositivos reais.

A meta de 200 mensagens foi atingida e a duplicação literal dos exemplos foi corrigida. Isso não significa que toda a biblioteca editorial esteja auditada ou pronta para publicação definitiva.
