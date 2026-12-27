# Auditoria de qualidade — Sapientia

**Estado desta revisão:** alterações preparadas na branch `audit/descoberta-210`; a integração na `main` depende de revisão e merge do pull request.

## Descoberta

- Conteúdos existentes antes da revisão: 196.
- Novas entradas propostas: 15.
- Total na branch: 211.
- IDs antigos preservados; novas entradas usam o intervalo reservado 5000000–5999999.
- As 80 acções que repetiam exactamente a mesma fórmula foram substituídas por convites de investigação e observação variados.
- A validação estrutural foi actualizada para exigir pelo menos 200 entradas em Descoberta.

## Achados e limites

A auditoria automática identificou 80 entradas cujo campo `example` repetia literalmente o `post`. Esta revisão não declara esses exemplos resolvidos: devem ser reescritos individualmente com situações concretas, e não com paráfrases automáticas.

Também não se declara verificação factual integral das 211 entradas. Os campos `origin` existentes identificam fontes ou instituições, mas a presença de um nome institucional não prova que cada frase esteja sustentada por uma página específica. As 15 novas entradas incluem referências institucionais adequadas como ponto de partida, mas carecem de verificação individual da fonte e da formulação.

## Filosofia editorial

A documentação anterior incluía objectivos secundários como crescimento pessoal e mudança de perspectiva. As orientações editoriais foram simplificadas: a SAPIENTIA tem um único objectivo — fazer as pessoas parar para pensar. A acção e a síntese são elementos opcionais, não obrigações.

## Critérios para aprovação integral

1. Confirmar cada afirmação factual na fonte indicada.
2. Rever individualmente todos os exemplos que repetem o texto principal.
3. Ler cada pergunta para confirmar que nasce da mensagem e abre reflexão.
4. Procurar duplicações conceptuais entre as 211 entradas.
5. Testar a aplicação e a validação automática após integração.

A contagem superior a 200 é um requisito quantitativo, não uma prova de qualidade editorial.
