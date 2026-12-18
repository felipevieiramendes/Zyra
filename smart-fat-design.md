# Smart Fat — especificação do redesign (etapa 2)

Referência visual: `tela-inicial.html` (mesma linguagem do Zyra Phone).
Esta etapa transforma o Zyra antigo (abas Treinos, Água, Eu) no app **Smart Fat**, com visual novo, **Cardio** e **Níveis**.
Nada de dados existentes pode ser perdido: tudo continua na chave `meutreino.v1` (só acrescentar campos novos).

## Visual (vale para todas as abas, inclusive Água e Eu)

- Fundo: `#15122B` (roxo bem escuro) com duas formas decorativas:
  - círculo 460px no canto superior direito, `rgba(123,77,255,.28)` (no Cardio: `rgba(255,122,89,.22)`)
  - círculo 520px vazado no canto inferior esquerdo, borda 2px `rgba(255,210,31,.18)`
- Texto: `#F4F2FF`; texto secundário: `#A9A3C7`.
- Cor principal: amarelo `#FFD21F` com texto `#1B1A1F` em cima.
- Cores das categorias: Força `#FFD21F` · Cardio `#FF7A59` (texto claro `#FF9B80`) · Foco `#9B7BFF` (texto claro `#C2AFFF`) · Bike `#4EC9B0` · Caminhada `#9B7BFF`.
- Fontes: títulos `Space Grotesk` 700; corpo `Inter` (Google Fonts). Título da tela 34px.
- Cartões: `rgba(255,255,255,.06)`, borda 1px `rgba(255,255,255,.08)`, raio 22px, padding 16–18px.
- Botões principais: amarelo, raio 16px (ou pílula 999px para INICIAR/CONTINUAR).
- Topo de toda aba: pílula "‹ Início" (volta pra tela inicial do celular) à esquerda; à direita, o ícone de haltere + "Smart Fat" em amarelo.
- Barra de abas flutuante embaixo: fundo `rgba(34,29,64,.96)`, raio 24px, 5 abas com ícone + rótulo 11px:
  **Status · Treinos · Cardio · Água · Eu**. A aba ativa fica com fundo amarelo e texto escuro.
- A aba inicial do Smart Fat passa a ser **Status**.

## Aba Status (nova)

Título "Seu status", subtítulo "Frequência faz a barra subir. A prova libera o próximo nível."
Três cartões — **Força**, **Cardio**, **Foco** — cada um com:
- bolinha 42px na cor da categoria com ícone; nome; "Nível N · <nome do nível>"; selo "NV N" à direita
- barra de 4 segmentos: segmentos até o nível atual cheios; o próximo mostra o progresso parcial até o próximo nível; os demais vazios
- linha 1: progresso de frequência (ex.: "9 de 12 treinos nas últimas 4 semanas")
- linha 2: a prova do próximo nível e quanto falta (ex.: "Prova do nível 3 · 1 de 3 recordes de carga"); no Foco: "Esta semana: 2 de 3 · falta 1 até domingo"
Link "Como funcionam os níveis ›" abre a tela de regras.

Nomes dos níveis: 1 Iniciante · 2 Em forma · 3 Sarado · 4 Monstro. Todo mundo começa no nível 1.

## Regras dos níveis

Janela de frequência: **últimas 4 semanas (28 dias)**. Do nível 3 em diante também exige uma **prova**.

| | Nível 2 | Nível 3 | Nível 4 |
|---|---|---|---|
| **Força** (treinos de musculação concluídos) | 8 treinos | 12 treinos + 3 recordes de carga | 14 treinos + 6 recordes de carga |
| **Cardio** (sessões registradas) | 4 sessões | 8 sessões + 5 km sem parar (bike 15 km) | 12 sessões + 10 km sem parar (bike 30 km) |
| **Foco** (semanas seguidas com ≥3 treinos; cardio conta) | 2 semanas | 4 semanas | 8 semanas |

- Recordes de carga: usar os recordes (PR) que o app já registra; contar os batidos nas últimas 4 semanas.
- Prova de cardio: uma sessão marcada "fui sem parar" com a distância mínima (caminhada não conta pra prova). Prova cumprida fica guardada.
- Treino de força "concluído" = dia em que pelo menos uma série foi marcada naquele treino (usar o histórico de séries já existente).
- **Queda:** depois de 14 dias sem nenhum treino/cardio, a barra perde um pouco por dia; se esvaziar, desce um nível. Mostrar um aviso discreto no Status quando estiver perto de cair.
- Subir de nível deve dar um feedback de comemoração simples (ex.: um aviso "Subiu pro nível 3 · Sarado!").

## Aba Treinos (redesign do que já existe)

Mesma lógica de hoje, visual novo:
- Título "Treinos", data por extenso embaixo, botão amarelo "+ Novo".
- Faixa amarela clara: 3 bolinhas da semana + "2 de 3 treinos na semana".
- Cartões de treino: nome (22px), "N exercícios · ~min · ~kcal", botão pílula INICIAR (cinza) / CONTINUAR (amarelo).
- Treino em andamento: borda amarela, selo "EM ANDAMENTO", barra de progresso das séries e "9 de 16 séries · 24:10".
- A tela de dentro do treino (séries, pesos, descanso) mantém todas as funções, só com as cores/fontes novas.

## Aba Cardio (nova)

- Título "Cardio" + botão "+ Registrar" (cor do cardio).
- Cartão do mês: sessões · km · tempo total; chips por tipo (Corrida, Bike, Caminhada) com km.
- "Últimas sessões": linha com ícone do tipo (quadrado arredondado colorido), "Corrida · 5,2 km", "Ontem · 31:40 · 6:05 /km" (bike mostra km/h). Selo "Prova 5 km ✓" quando a sessão cumpriu uma prova.
- Tocar numa sessão permite editar ou excluir.

## Registrar cardio (folha que sobe de baixo)

Campos: Tipo (Corrida / Bicicleta / Caminhada, botões grandes com ícone), Distância (km, aceita vírgula), Tempo (min:seg), Data (padrão hoje), Ritmo calculado sozinho, caixa "Fui sem parar · conta pra prova de nível".
Se a sessão cumprir uma prova, mostrar aviso amarelo: "Isso completa a prova de 5 km do Cardio nível 3".
Botões: Cancelar / Salvar (amarelo).

## Tela "Níveis" (regras)

Botão "‹ Status", título "Níveis", explicação curta, a tabela acima em três cartões (Força, Cardio, Foco) e um cartão de aviso "Parou, caiu." sobre a queda.

## Água e Eu

Manter todas as funções atuais; só aplicar o visual novo (cores, fontes, cartões, barra de abas). O backup continua no Eu e deve incluir os dados novos (cardio, níveis).
