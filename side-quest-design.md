# Side Quest — especificação (etapa 3)

App de missões do Zyra Phone (ícone roxo da tela inicial). Hoje ele abre uma tela "Em construção"; esta etapa constrói o app.
Nada dos dados existentes pode ser perdido. Guardar as missões num campo novo (`sq`) dentro de `meutreino.v1`, para entrar no backup/sync que já existe.

## Visual

Mesmo sistema do Smart Fat (ver `smart-fat-design.md`): fundo `#15122B` com formas, Space Grotesk + Inter, cartões `rgba(255,255,255,.06)` raio 20–22px.
- Cor do Side Quest: roxo `#7B4DFF` (texto claro `#B79CFF`).
- Formas do fundo em roxo: círculo `rgba(123,77,255,.32)` no topo direito e círculo vazado `rgba(123,77,255,.3)` embaixo à esquerda.
- Selo "TRABALHO": amarelo `#FFD21F` com texto escuro. Dinheiro: verde `#7FE0A8`.
- Topo: "‹ Início" à esquerda; ícone do caderno + "Side Quest" em roxo à direita. Sem barra de abas (é um app de tela única com filtros).

## Tipos de missão

- **Tarefa**: nome, prazo (data e hora opcionais), repetir (Não / Todo dia / Toda semana, com dias da semana), lembrete, descrição.
  Ex.: lavar a louça, estender a roupa, passear com o cachorro, entregar trabalho da faculdade.
- **Trabalho**: tudo da Tarefa + **valor a receber (R$)**, **cliente** (opcional) e **locais opcionais**: "Onde começa" e "Onde termina" (pode ter só um ou nenhum).
  Ex.: uma entrega (coleta → entrega), um freela, um bico.

## Tela Missões (principal)

- Título "Missões"; subtítulo "Hoje · N pendentes · R$ X em jogo" (soma dos trabalhos pendentes de hoje).
- Botão "+" roxo (48px) abre Nova missão.
- Filtros em pílulas: **Hoje · Semana · Trabalhos · Feitas**.
- Cartão de trabalho em destaque (gradiente roxo, borda roxa): selo TRABALHO, prazo, valor em verde, nome, e o caminho "● local 1 → ● local 2" quando houver locais.
- Tarefas: quadradinho roxo pra concluir com um toque (vira check roxo e o texto fica riscado com "Feita às HH:MM"); subtítulo com horário e repetição; ícone de sino se tiver lembrete.
- Bloco tracejado "AMANHÃ" mostrando o que vem depois.
- Missões repetidas: ao concluir, a próxima ocorrência aparece no dia certo.

## Tela da missão (detalhe)

"‹ Missões", menu ⋯ (editar, excluir). Selo, nome grande, prazo e lembrete.
Trabalho: cartão verde "Você recebe R$ X — vai pro InterBucks"; cartão com os locais em linha do tempo (bolinha amarela = começo, quadradinho verde = fim) e botão **"Abrir no mapa ↗"** em cada um (abre o Apple Maps/Google Maps com o endereço).
Descrição. Botões fixos embaixo: **Adiar** (pra mais tarde / amanhã) e **Concluir missão**.

## Nova missão / editar

Cancelar / Salvar no topo. Alternador **Tarefa | Trabalho**. Campos conforme o tipo (acima). Em Tarefa somem locais, valor e cliente.
Lembrete: liga/desliga + quando (na hora, 15 min, 30 min, 1 h antes, ou horário escolhido).

## Missão concluída (momento GTA)

Tela cheia por ~2,5 s (ou até tocar): fundo escuro, faixa roxa no meio com **"MISSÃO CONCLUÍDA"** em amarelo grande, nome da missão embaixo.
Se for trabalho: "+ R$ X" em verde e "lançado como recebimento no InterBucks" (guardar num campo `ib` com os recebimentos, pra quando o InterBucks for construído).
Dois cartões: "N de M missões hoje" e "R$ X ganho no dia". Botão "Voltar às missões". Respeitar "reduzir movimento".

## Lembretes (esta etapa: opções 1 + 2)

1. **Dentro do app:** o cartão da tela inicial do Zyra Phone mostra o número real de missões pendentes de hoje (hoje está fixo "3 missões pendentes") e a missão mais próxima; a bolinha vermelha do ícone do Side Quest só aparece se houver pendente/atrasada. Missão atrasada fica destacada em vermelho na lista.
2. **No iPhone:** na tela da missão, botão **"Adicionar aos Lembretes/Calendário do iPhone"** que gera um arquivo `.ics` com alarme (VALARM) no horário do lembrete, incluindo repetição (RRULE) quando houver. O iPhone abre e oferece adicionar ao Calendário, que dispara a notificação de verdade.

**Etapa futura (não fazer agora):** notificações próprias via Web Push com um Cloudflare Worker gratuito (cron a cada minuto). Deixar o código organizado pra isso (lembretes com data/hora em formato claro), mas não implementar.

## Integração com o resto

- Tela inicial: cartão do Side Quest e bolinha do ícone com dados reais; tocar no cartão abre o Side Quest.
- Backup: incluir `sq` e `ib`. Restaurar backup antigo (sem esses campos) continua funcionando.
- Atualização automática: não recarregar com o formulário de missão aberto.
