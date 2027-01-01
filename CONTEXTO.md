# CONTEXTO COMPLETO — Automação Leads Hapvida + MoviMenta

> Estado em **04/12/2026 09:15**, escrito a partir de toda a conversa com o Kalyl e do `Codigo.gs` **v272**.
> Este arquivo **complementa** o `LEIA-ME.md`, que descreve o sistema como estava em 29/11 (v210): visão geral, abas, integrações e glossário. Aqui está tudo o que veio depois, as regras atuais e o que ficou pendente.
> Se algo aqui estiver diferente do código, o **código vence**. Confirme com `grep` antes de afirmar.

---

## 1. Regras firmes (não quebrar)

1. **Segredos:** nunca coloque senha, token, chave de API ou CPF/CNPJ em arquivo, resposta, commit ou log. Os segredos ficam em *Propriedades do script* do Apps Script. A chave da API do MoviMenta fica só em Propriedade do script.
2. **Leads e cards:** a automação **não** muda, move nem troca o dono de leads/cards sem autorização do Kalyl.
3. **Aba `_registros`** (oculta): nunca apagar, renomear nem editar.
4. **Nada financeiro:** sem pagamentos nem ações financeiras.
5. **CPF/CNPJ:** não digitar o de cliente sem confirmação do Kalyl. Nunca repetir CPF/CNPJ; sempre mascarar.
6. **MoviMenta:** sem gambiarra para o erro 403, sem tokens de sessão e sem login no painel. Só a API oficial.
7. **Logs** sem dados pessoais.
8. **E-mails:** nenhum entre 23h e 6h.
9. **Escopo:** mudar só o que foi pedido. Nunca duplicar (1 linha por proposta, 1 cadastro por cliente).
10. **Card não achado no PipeRun:** perguntar ao Kalyl.
11. **Plano e valor** sempre existem no contrato PME (PDF do Planium) ou no ASI: "procure até encontrar".
12. **Versão — cada mudança tem de:**
    - Atualizar a linha 4 do cabeçalho para `* VERSÃO: vN (dd/mm/aaaa) — …`. A versão anterior desce como linha de histórico (`* vN-1 …`).
    - Subir `const VERSAO_CODIGO = N;`.
    - ⚠ **A atualização automática só aplica quando `VERSAO_CODIGO` AUMENTA.** Um commit com o mesmo número **nunca entra** (aconteceu na v270, que obrigou a criar a v271).
13. **Comentários:** nunca colocar `//` no meio da linha depois de código novo; usar `/* */`.
14. **Antes de cada push:**
    ```bash
    cp Codigo.gs "$SCRATCH/c.js" && node --check "$SCRATCH/c.js"
    ```
15. **Git:**
    - Branch: `claude/relaxed-cori-57cnjz`. A automação lê o código deste branch.
    - Os commits terminam com:
      ```
      Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
      Claude-Session: https://claude.ai/code/session_01PJZ6nfKa8YybWxBvTWR2kE
      ```
16. **Comunicação:** respostas ao Kalyl em português, curtas, objetivas e numeradas.

**Intenção permanente do Kalyl:**
- Toda proposta que entra no **ASI** (PF) ou no **Planium** (PME) tem de chegar ao **MoviMenta sozinha**.
- O sistema se corrige sozinho e só pergunta ao Kalyl quando for realmente necessário. Nas palavras dele: "isso precisa funcionar ta, sem por a mao".

---

## 2. Como o código chega na produção

- Planilha: `1VcAVBC00KTM8xx1S2k6GLDeWZHU_MF3-2REqpFcsGKg`. O Apps Script fica ligado a ela.
- O `rodar()` roda a cada 5 min (`Codigo.gs` ~linha 443).
  - A primeira coisa que ele faz é `autoAtualizar_`, que lê o GitHub e troca o código quando a versão é maior.
  - Para ver a versão que está rodando, olhe a linha "Atualização automática (GitHub → Apps Script → TVs)" da aba `_status`.
- **Contas no revezamento:**
  - `automacao@w3gconsultoria.com` é a principal.
  - As outras duas são `josekalyl@gmail.com` e `kalylsoarescorporativo@gmail.com`.
  - Cada conta tem 20.000 chamadas externas em 24h.
  - Com **80%** da cota, entra o **🛑 FREIO**: a rodada faz só entrada de leads, fila e criação de card, e volta (`economia_`/`outraContaMelhor_`).
- **O link das TVs** (implantação …BFuR3k) só é atualizado pela conta que o criou (`kalylsoarescorporativo@gmail.com`). Nas outras contas o 403 ali é esperado.
- **Início do `rodar()`** — o que roda mesmo com o freio, na ordem:
  1. `autoAtualizar_` e `autoImplantar_`
  2. `dadosLinksBate_`
  3. `implantacoesDaJornada_`, para as urgentes (pasta no Drive)
  4. `mmContratoPME_`, se t < 60 s (v270)
  5. `movimentaFila_`, se t < 70 s; ele mesmo limita a 1 vez a cada 15 min (v270)
  6. `mmUrgenteEnviar_` (MoviMenta pela API), que começa chamando `mmRecadastrar_` (v270)
  7. `movimentaTeste_` e `ajusteCardsKalyl_`
  8. `drenarEmails_`
  9. Aqui fica o ponto de saída do freio/revezamento.

---

## 3. Fluxo "proposta → MoviMenta" (como está na v272)

### PF (ASI)
1. A proposta aparece no ASI e no histórico `_orc_hist`.
2. **Desde a v270**, todo `_orc_hist` com status *aguardando pagamento / assinado / processad / autorizad* dos últimos 60 dias que ainda não está na aba vira linha PF na aba **MoviMenta**:
   - o card é achado pelo telefone (últimos 8 dígitos, `telCard`);
   - a Observação fica "No ASI · a pasta no Drive é criada sozinha".
3. **Sem pasta no Drive** (a pasta é onde ficam o CPF e as fichas):
   - a cadeia é `mmFaltando_().semPasta` → `implUrg_()` → `implUrgentePendente_()` → `implantacoesDaJornada_()`, que usa o `_orc_hist` pelo ID do orçamento;
   - tenta a cada 30 min, até 8 vezes (propriedade `IMPL_AUTO_TENT`);
   - quem fica sem pasta aparece com o motivo em `IMPL_PULOU`, na linha "Pastas de implantação" da aba `_status`.
4. **Com pasta**, o cadastro pela API sai por `mmUrgenteEnviar_`:
   - as linhas "Falta cadastrar" tentam 1 vez a cada 30 min (propriedade `MM_AUTO_TENT`);
   - as da lista `MM_URGENTE` tentam em toda rodada.
5. **Sem equipe ou vendedor** (sem card), não sobe. A aba diz "avisar o Kalyl de quem é a venda".
   - As respostas do Kalyl ficam em `MM_EQUIPE_INFORMADA`. Hoje: `{'4777837': {equipe:'Mogi', vend:'Wanderleia'}}`.

### PME (Planium)
1. `planiumPropostasAtualizar_` lê as propostas **finalizadas** (`getpropostas`).
2. **v270:** `planiumAndamento_(props, finalizadas)` também tenta ler as propostas **em digitação**:
   - o nome do `tipo` certo é desconhecido, então ele testa: `PLANIUM_TIPO_ANDAMENTO` (guardado) → andamento → emandamento → em_andamento → abertas → digitacao → rascunho → pendentes;
   - guarda `PLANIUM_ANDAMENTO` com {id, cli, st, em, vidas, data}, sem CNPJ, só dos últimos 20 dias;
   - escreve o resultado em `PLANIUM_ANDAMENTO_RES`;
   - na aba MoviMenta essas propostas entram como "📝 Em digitação no Planium (sem nº)", sem caixa ✔;
   - linha nova no `_status`: **"PME em digitação (Planium)"**. Se disser "não consegui ler a lista…", nenhum tipo funcionou e é preciso descobrir o nome certo na API.
3. **Plano e valor vêm do contrato PDF** (`mmContratoPME_`):
   - **v270:** sem o limite de 3 tentativas. Pula só quem já tem plano ou foi tentado há menos de 30 min.
   - Acha o plano por "Nome do plano:", "Plano:" ou "Produto:" na mesma linha ou na próxima.
   - Se não achar, procura pelo nome do produto (NOSSO PLANO, NOSSO MÉDICO, SMART, PLENO, MIX… com ENF/APT).
   - O valor vem de "Tot/ plano".
   - Quando não acha o plano, grava em `_mm_busca` as linhas do PDF que falam de plano/produto/acomodação, mascaradas (fonte "contrato (sem plano) p1"). Use isso para corrigir a leitura.

### API do MoviMenta
- Chamadas: `POST /proposta` (cria) e `PATCH /proposta/status/{id}` (move). **Não existe GET**: não dá para consultar se uma proposta já está lá.
- Número repetido volta 400, que vira "Já estava no MoviMenta", sem duplicar.
- **v270:** `mmApi_` devolve também `corpo`, a resposta mascarada (e-mails e números com 9+ dígitos viram `***`, até 160 caracteres).
  - Criou mas não veio ID: a Observação fica "MoviMenta respondeu 200 (cadastrada, Em Análise) · resposta: … · se não aparecer no painel, avisar".
- **v268:** quando vem ID, ele é guardado. Se a proposta já é Implantada, é movida na hora.
- Para mover uma proposta é preciso o ID MoviMenta. Ele vem da API ou do link do painel colado na coluna "ID MoviMenta".

### Aba MoviMenta
- Linha 1 é o resumo, linha 2 o cabeçalho. É uma fila da proposta mais antiga para a mais recente.
- Colunas: # · SITUAÇÃO · O que fazer · Quem faz · Quando · Feito? (✔) · Nº proposta · Data · Tipo · Cliente · Equipe · Vendedor(a) · Situação na Hapvida · Status no MoviMenta (hoje) · Lançar como · Projeto Hapvida · … · Observação · ID MoviMenta.
- **Caixa ✔:**
  - existe só onde há tarefa;
  - quando é marcada, a rodada confere a linha em até 15 min;
  - tudo certo → a linha fica ✅ OK, sem caixa;
  - algo faltando → vira nova tarefa, com a caixa desmarcada.
- "Aguardando Confirmação do Cliente" fica como está (Kalyl confirmou).
- **"Falta mover para Implantada": o Kalyl move à mão.** Não automatizar sem ordem.
- **v272:** PF sem pasta diz "⏳ a automação cria a pasta no Drive sozinha (tenta a cada 30 min) e depois cadastra sozinha — não precisa fazer nada". Antes dizia, errado, "NÃO SOBE SOZINHO".

---

## 4. O que foi feito em 04/12/2026 (v270 → v272)

| Problema relatado pelo Kalyl | Causa | Correção |
|---|---|---|
| 2 PME feitas em 03/12 não estavam no MoviMenta nem na fila | Só as finalizadas do Planium eram lidas | `planiumAndamento_` (v270). O nome do tipo ainda não foi confirmado. |
| Propostas do ASI fora do MoviMenta: GIRLENE 4839071, MOACIR 4840281 e 4841252, MATHEUS LOUREIRO 4842010, ELIENE 4842403, THAIS DA SILVA BATISTA 4842954 | A linha PF exigia pasta no Drive | Linhas vindas do `_orc_hist` (v270). **Já aparecem na aba desde 09:06.** |
| "Força o envio de tudo", com a conta principal no freio | A aba e o contrato PME ficavam depois do ponto de saída do freio | Os dois passaram para o início do `rodar()` (v270) |
| VALDECIR 4777837 sem equipe | Sem card | `MM_EQUIPE_INFORMADA` = Mogi / Wanderleia |
| RAMILLY 1252724 (PME) sem plano | Limite de 3 tentativas e regex estreita | Leitura nova do contrato (v270) + `_mm_busca` |
| SÔNIA 4840424: a API deu 200, mas ela **não está no MoviMenta** | Desconhecida | `MM_RECADASTRAR` = 4840424, 4841210, 4841308, 4841403, 1199712. Cadastra de novo 1 vez (`MM_RECAD_FEITO`), só nas linhas sem ID: limpa o status, volta para "Falta cadastrar" e apaga `MM_API_ST`/`MM_API_ERR`. A resposta da API agora fica na Observação. |
| A v270 tinha vários commits com o mesmo número | Atualização só com número maior | v271 (mesmo conteúdo, número novo) |
| Texto enganoso "NÃO SOBE SOZINHO" em PF sem pasta | Texto antigo | v272 |

**`MM_URGENTE` atual:** 4777837, 1252724, 4838057, 4836446, 1148284, 1160511, 1151583, 1199712, 451247655, 4840415, 4840424.

**Commits do dia:** 17c35d1, 1f69205, 3960d6a, d3a6f47 (v270), d0dc9ee (v271), 0fd8cd3 (v272).

---

## 5. Situação na última conferência (04/12 09:13)

- **Aba MoviMenta** (atualizada às 09:06): 133 propostas.
  - ⏳ Falta cadastrar: 8
    - Valdecir;
    - as 6 do ASI listadas acima, todas ainda **sem pasta e sem card ligado**;
    - Ramilly, ainda sem plano.
  - 🔁 Falta mover: 1 (Sônia).
  - ✅ OK: 122.
  - ✅ Mesmo cliente: 2.
- **Atualização automática:** o `_status` diz "última: 04/12 08:49: v269 → v270 aplicada". Ainda **não confirmou a v271/v272**.
  - Sinais de que elas não entraram: Valdecir ainda aparece como "sem equipe", Sônia continua em "Falta mover" e o texto antigo "NÃO SOBE SOZINHO" ainda está na aba.
- **`_status`:** "Atualizado em" parado em **08:51**, embora as rodadas continuem (a aba mudou às 09:06).
  - Provável causa: a conta principal está no 🛑 freio (16.119/20.000) e a rodada sai antes de gravar o `_status`.
  - Com o revezamento, a vez deveria passar para `kalylsoarescorporativo@` (9.491) ou `josekalyl@` (0).
- **Ramilly:** ainda "faltam dados (plano)".
- **Kolmeya:** erro 403. Falta liberar o IP com o suporte do Kolmeya. Não é com a gente.
- **Planium:** o último erro de login (senha recusada) é de 16/11 e já passou.

---

## 6. Pendências (para quem continuar)

1. **Confirmar a v271/v272 aplicada.** Olhar a linha "Atualização automática" do `_status`. Se não entrou, ver `ATUALIZA_ERRO` e `ATUALIZA_PAUSA*` nas propriedades, ou pedir ao Kalyl o menu "🔄 Atualização automática: atualizar agora".
2. **Sônia 4840424 e o recadastro.** Ler a Observação da linha:
   - "MoviMenta respondeu 200 … resposta: …" → analisar a resposta;
   - "Já estava no MoviMenta" → pedir ao Kalyl para buscar no painel pelo número.
3. **As 6 PF do ASI.** Confirmar que ganharam pasta no Drive e subiram. Se alguma ficou sem card, o motivo está em `IMPL_PULOU`; nesse caso perguntar ao Kalyl de quem é a venda.
4. **Ramilly 1252724.** Se continuar sem plano, ler as linhas "contrato (sem plano)" da aba `_mm_busca` e ajustar a leitura em `mmContratoPME_`.
5. **PME em digitação.** Conferir a linha "PME em digitação (Planium)" do `_status`. Se nenhum tipo funcionou, descobrir o nome certo do `tipo` na API do Planium.
6. **`_status` parado desde 08:51.** Entender por que a rodada não chega ao fim (freio ou tempo).
7. **"Falta mover para Implantada"** fica com o Kalyl.

**Agendamentos:** em 04/12 09:15 o Kalyl pediu para parar ("não faz mais nada"). As conferências automáticas agendadas nesta sessão foram canceladas. Não há nada rodando por conta do Claude.

---

## 7. Passagem entre sessões (registro)

**04/12/2026 — sessão nova (branch `claude/stoic-volta-a72g2w`) assumiu.**
- A sessão anterior (branch `claude/relaxed-cori-57cnjz`) parou às 09:15 por ordem do Kalyl e cancelou os agendamentos. Nada ficou rodando.
- O branch `claude/stoic-volta-a72g2w` está **idêntico** ao `claude/relaxed-cori-57cnjz` até o commit 5efe7b8 (v272 + CONTEXTO.md). Nenhum código foi alterado nesta sessão.
- ⚠ **A produção lê só o `claude/relaxed-cori-57cnjz`** (`ATUALIZA_BRANCH`). Mudança de código feita em outro branch **não entra na planilha** até ser levada para ele. Esta sessão só empurra para o `relaxed-cori` com autorização do Kalyl.
- Esta sessão **não tem acesso à planilha** (Google Drive não autorizado aqui). As pendências 1 a 6 da seção 6, que dependem de olhar o `_status`, a aba MoviMenta, `_mm_busca` e as Propriedades do script, precisam que o Kalyl mande o que aparece lá (print ou texto) ou que o Google Drive seja autorizado.
- Próximo passo: aguardando o Kalyl dizer por qual pendência começar.

**Regra para qualquer sessão:** ao terminar um trabalho, acrescentar aqui uma entrada com data/hora, branch, o que foi feito, commits e o que ficou pendente; fazer commit e push.

**04/12/2026 (tarde) — branch `claude/stoic-volta-a72g2w` — diagnóstico do fluxo + v273 (AINDA NÃO ESTÁ EM PRODUÇÃO).**
Sem acesso à planilha, ao Drive ou ao MoviMenta nesta sessão: o diagnóstico foi feito lendo o código.
Problemas encontrados no código:
1. **PME parava inteira com o freio de cota.** `planiumPropostasAtualizar_`, que lê o Planium e dispara `planiumPastas_` e `planiumAndamento_`, só era chamada dentro de `implDatasAtualizar_`. Essa função fica **depois** do ponto de saída do freio/revezamento e ainda exige `contaLivre_` (sem freio). Com a conta principal em 80% da cota (16.119/20.000), nenhuma PME nova era lida, ganhava pasta ou entrava na aba MoviMenta. Por isso a correção da v270 para as PME em digitação também nunca rodou.
2. **`_status` parado.** `gravarStatus_()` só roda no fim da rodada. Quando a rodada sai pelo revezamento, ele não é chamado. Isso explica o "Atualizado em 08:51".
3. **PF sem card não sobe no MoviMenta.** `mmUrgenteEnviar_` exige a coluna Equipe. A pasta é criada mesmo sem card ("Unidade não identificada"), mas o cadastro fica parado até o Kalyl dizer de quem é a venda. Isso é regra (perguntar ao Kalyl), não bug.
4. **Risco de dado errado na PF.** Em `implantacoesAsi_`, quando o valor do orçamento não bate com nenhum plano do ASI, o plano vira `'Plano ' + PlanCode`, ou seja, um código e não o nome. Não foi alterado: precisa conferir na aba se aparece "Plano <código>".
Correção v273 (commit neste branch):
- No início do `rodar()`, antes de `mmContratoPME_`: `planiumPropostasAtualizar_(props0, true, 5)` a cada 30 min (`PLANIUM_PROP_ULTIMA`), mesmo com o freio, até 45 s de rodada. A própria função respeita `cotaRecusada_`.
- `gravarStatus_()` antes do `return` do revezamento.
- `VERSAO_CODIGO = 273`, `node --check` OK.
**Para entrar em produção:** levar o commit para o `claude/relaxed-cori-57cnjz`. Isso só pode ser feito com autorização do Kalyl.
- Acesso à planilha nesta sessão: o conector Google Drive não está ligado, e a rede da sessão bloqueia `docs.google.com` (403 do proxy). O Kalyl precisa ligar o Google Drive em claude.ai/customize/connectors e **abrir uma sessão nova**. A v273 continua fora de produção, aguardando o "pode subir" explícito.

**04/12/2026 — mesma sessão (`claude/stoic-volta-a72g2w`), com o Google Drive ligado: conferência real da planilha (exportada ~09:55).**
- `_status`: rodando a **v272**, aplicada às 09:14. Conta principal em 🛑 freio (16.893/20.000). `kalylsoarescorporativo` com última rodada às 09:04. `josekalyl` com **última rodada em 29/11**, ou seja, o gatilho dessa conta não está rodando.
- "PME em digitação (Planium)" = **ainda não rodou**. A última leitura do Planium foi às 07:35. Isso confirma o problema 1: o Planium não roda durante o freio.
- **As 6 PF do ASI** (4839071, 4840281, 4841252, 4842010, 4842403, 4842954) estão sem pasta. Motivo em `IMPL_PULOU`: "ASI não devolveu o contrato" às 09:14, nas 6 ao mesmo tempo. Nenhuma pasta é atualizada desde 07:39, então a causa é geral (provavelmente a sessão do ASI venceu), e não um problema dessas propostas. Elas também estão **sem card** e por isso sem equipe: é preciso o Kalyl dizer quem vendeu.
- **Dados errados que já foram para o MoviMenta:**
  - Ramilly 1252724 foi com o plano "Reg. ANS". O certo, pelo contrato, é **NOSSO MEDICO SERTAOZINHO VJ AHO CCF ENF**, R$ 452,55.
  - Estas PF foram com o código no lugar do nome do plano: 4809898, 4810465 e 4804162 ("Plano 36197"/"Plano 42220"), 4818696 ("Plano 41795"), 4824710 ("Plano 35489"), 4834874 ("Plano 42219"), 4799471 ("Plano 11330").
  - A API do MoviMenta não permite alterar o plano, então a correção no painel é **à mão**.
- **IDs do MoviMenta:** 0 das 120 linhas OK têm ID, e toda resposta 200 da API vem vazia. Sem ID a automação não consegue mover para Implantada. Sônia, Thales, Fábio, Mirari e Vitória continuam em "Falta mover", e esse passo é do Kalyl. Também é preciso confirmar no painel se a Sônia aparece.
- **v273, adicionado a esta versão:**
  - (a) Em `implantacoesAsi_`, quando o ASI não devolve o contrato, a automação faz login de novo no ASI uma vez (`__ASI_RELOGOU`) e tenta outra vez.
  - (b) `mmPlanoValido_()`: o `mmCorpo_` não envia ao MoviMenta plano que não seja nome ("Plano 123", "Reg. ANS", número). Nesse caso a linha fica com "faltam dados: plano (…)".
  - (c) Em `mmContratoPME_`, "Reg. ANS" não é aceito como plano, e um plano inválido já guardado é lido de novo.
  - `node --check` OK e teste da função de plano OK.
- **v273 em produção:** o Kalyl autorizou ("pode subir, você tem autorização"), e o `claude/relaxed-cori-57cnjz` avançou até o 05a646e.
- **v274 (mesmo dia):** bug em `movimentaFila_`, no `telCard`. O telefone do card fica na foto do funil no formato "(51) 98206-4548". O código trocava tudo que não era dígito por espaço e depois exigia pedaços de 10 a 13 dígitos, então **nenhuma PF vinda do ASI achava o card**. Por isso Girlene (card 66119151, Isabela), Moacir (66091309, Karoline), Matheus (66066022, Wanderleia) e Eliene (66199267, Karoline) apareciam como "sem card". Todos esses cards estão EM CONTRATO/Ganha. Corrigido: o código agora junta os dígitos de cada parte separada por "|".
- **Thais 4842954:** é a única sem lead e sem card na planilha ("telefone não está na planilha"). Falta o Kalyl dizer de quem é a venda.
- **v275 (mesmo dia, autorizada):** a proposta não pode ficar parada.
  - `implUrg_` não tem mais o limite de 8 tentativas: a pasta é tentada a cada 30 min, sem fim.
  - `mmDestrava`: para PF sem pasta, a aba diz "⏳ SOBE SOZINHO" e não manda preencher à mão e-mail, telefone, CPF, plano e vidas, porque esses dados vêm da pasta. Só pede a equipe quando não há card.
- **Situação às 10:04:** a planilha ainda roda a v272, porque a v273/v274/v275 foram enviadas depois da última conferência do GitHub. As 6 PF continuam com "ASI não devolveu o contrato", com tentativas às 09:14 e às 09:54.
- **Cadeia que travava as 6 PF:**
  1. A linha nasce do `_orc_hist` sem card, por causa do bug do `telCard` (v274).
  2. A pasta não sai porque o ASI não devolve o contrato (a v273 faz login de novo).
  3. Sem pasta não há e-mail, telefone, CPF, plano nem vidas, e a API recusa.
  4. O texto da aba mandava o humano preencher tudo (corrigido na v275).
- **Próxima sessão:** confirmar no `_status` "rodando v275", conferir se a linha "Pastas de implantação" mostra pasta criada para as 6 e se a aba mostra Equipe preenchida. Se continuar "ASI não devolveu o contrato" mesmo depois do relogin, investigar `getFullContractByBudgetId` (ação `ASI_ACAO_CONTRATO`) para esses budget_id.
- **v276 (Kalyl: "corrigir a ponto de não haver mais erros"; "não pode haver nenhuma duplicidade"):**
  - Nova busca central `cardDoCliente_(nu, tel, nome)` com índice `cardIdx_()`. Ela procura nesta ordem: _orcamentos pelo nº do orçamento → telefone do orçamento → telefone do card no funil → `mapaTelDeal_` (lead e ficha) → nome do titular (só se der 1 card).
  - É usada em `implantacoesAsi_` e na aba MoviMenta, nos blocos _implantacao, procASI e _orc_hist.
  - Só liga a um card que já existe: nunca cria card nem linha.
  - Simulação offline sobre a planilha de 04/12 ~10h: das 6 PF "sem card", 5 foram achadas (Girlene pelo orçamento; Moacir ×2, Matheus e Eliene pelo orçamento/telefone). **Não achada: Thais 4842954.** Todas as PME de `_planium_propostas` têm card. Só 1 pasta no Drive está sem card: Valdecir 4777837, cuja equipe o Kalyl já informou (`MM_EQUIPE_INFORMADA`).
- **v277 (Kalyl: "força a atualização do sistema inteiro"):** `forcarTudo_()` é chamado no início do `rodar()`. Ele roda 1x por versão nova, ou de novo com a propriedade `FORCAR_TUDO=1`.
  - Apaga `IMPL_AUTO_TENT`, `MM_AUTO_TENT`, `MM_API_ERR`, `IMPL_PULOU`, `PLANIUM_PROP_ULTIMA`, `IMPL_ULTIMA`, `MM_FILA_TS` e `ASI_COOKIE_TS`, o que força um login novo no ASI.
  - Liga `MM_FORCAR`.
  - Não mexe em `MM_API_ST`, então nada é reenviado nem duplicado.
  - O resultado fica em `FORCAR_TUDO_RES`.
- **Thais 4842954:** fica **pendente**. O Kalyl manda a equipe e a vendedora quando souber.
- **v278 (Kalyl: "subir com o máximo de dados possível, nenhum erro de dado"):**
  - Em `mmCorpo_`, e-mail e celular são procurados nesta ordem: contrato (planilha "Dados para cadastro" da pasta) → Planium (`_planium_propostas`) → linha da aba → lead do card (`contatoDoCard_`, via `cardIdx_().contato`).
  - O e-mail precisa ter formato válido. O celular precisa ter 10 ou 11 dígitos, sem o 55.
  - A acomodação também é lida pelo código do plano (ENF/APT).
  - `mmPlanoValido_` recusa "(ver contrato)", "conferir" etc. Cerca de 30 PME estão com "(ver contrato)" na coluna Plano. Essas já estão no MoviMenta; daqui para a frente esse valor não é enviado.
  - A aba MoviMenta preenche as colunas E-mail e Telefone quando estão vazias: PME pelo Planium; PF pela planilha de dados da pasta (até 6 leituras por rodada, `mmDadosPF_(…, leve=true)`, sem ler o PDF); depois pelo lead do card. O valor achado fica gravado na linha.
  - Simulação: 31 linhas estavam sem e-mail/telefone na aba, e 16 se resolvem só pelo lead. O resto vem da planilha de dados da pasta ou do Planium.
- **Thais 4842954:** CANCELADA. É cliente do Vitor Henrique e desistiu (Kalyl 04/12). Está em `MM_CANCELADA_INFORMADA`: status "Cancelada (não foi ao MoviMenta)", situação ✅, não é cadastrada e não ganha pasta.
- **Limite da API do MoviMenta:** os campos enviados são só os que o código já conhece (`mmCorpo_`). Não há documentação no repo de campos extras (endereço, nascimento etc.), e mandar campo desconhecido pode dar 400 em tudo. Para incluir mais campos é preciso a documentação da API.
- **v279 (Kalyl: "não pode estar no MoviMenta sem pasta"; inverter só em extrema urgência, e criar a pasta logo em seguida):**
  - `mmFaltando_().noMM`: PF com status no MoviMenta (coluna ou `MM_API_ST`), sem pasta, não cancelada. Essas propostas vão para a frente de `implUrg_()` (nova tentativa a cada 10 min) e têm o peso mais alto no `prio` de `implantacoesAsi_`.
  - `_status` › Pastas de implantação mostra "⚠ JÁ NO MOVIMENTA SEM PASTA (1ª prioridade): …" ou "nenhuma proposta no MoviMenta sem pasta".
  - `movimentaEnviar_`: na ordem normal, a pasta vem antes do MoviMenta. PF sem pasta só sobe antes quando `mmPodeSemPasta_` libera:
    - a proposta está em `MM_URGENTE`; ou
    - a Hapvida já processou/autorizou/implantou; ou
    - a pasta falhou 4 vezes (cerca de 2h).
  - Quando sobe sem pasta, a Observação registra o motivo e a pasta passa a ser a 1ª prioridade.
  - PME não entra nessa trava: `planiumPastas_` cria a pasta de todas as linhas em toda rodada.
- **Conferência 04/12 10:31 (planilha):**
  - Planilha rodando v276 → v277 aplicada às 10:29. A v278 e a v279 ainda estavam a caminho.
  - As 6 PF de hoje têm equipe (Isabela, Karoline ×3, Wanderleia), menos a Thais. A Thais fica cancelada pela v278.
  - Pastas: continuam todas sem pasta, "ASI não devolveu o contrato" às 10:29, mesmo depois do relogin da v273.
  - "PME em digitação": "não consegui ler a lista".
  - Nenhuma PF está no MoviMenta sem pasta.
  - automacao@ no freio (17.884/20.000). kalylsoares@ tem cota. josekalyl@ continua parada desde 29/11.
- **v280:** em `implantacoesAsi_`, quando o ASI não devolve o contrato:
  - a resposta passa a ser lida em qualquer linha do RSC;
  - tenta também o `budget.id` que vem pelo telefone (a trava de nº do orçamento continua);
  - `IMPL_PULOU` registra o motivo exato: HTTP, resposta ilegível, notFound ou recusado.
  - Próximo passo: ler esse motivo no `_status` e corrigir a causa.
- **Números diferentes entre visões (Kalyl 04/12): "Desempenho — Projeto Hapvida", "Painel de Implantação", TV e MoviMenta precisam bater (vendas do projeto; as de fora do projeto ficam só na TV).**
  - Diagnóstico (foto 04/12 09:42): hoje são 3 motores e réguas diferentes.
    - **Desempenho** (`painelEquipesSimples_`/`painelDadosCalc_` com mês) só considera os leads que chegaram no mês. Dez: Em contrato 4 (8 vidas), Standby 4 (5 vidas), Implantado 13 (28 vidas, R$ 7.737,21).
    - **Painel** (`painelImplantacaoDados_`, mês civil) considera tudo o que está aberto agora. Dez: Em contrato 41 vidas, Ag. pagamento 21 vidas, Standby 98 vidas, Implantado 28 vidas (R$ 7.737,21: **bate** com o Desempenho).
    - **TV** (`tvDados_` → `painelDados_`, `cicloImpl_`) usa outro corte: o ciclo de novembro vai até 04/12. Por isso a TV soma dez/01–04 dentro de novembro.
    - **MoviMenta** conta propostas, com valor e vidas do contrato. Os painéis usam valor/vidas do card no PipeRun. Implantadas com vigência em dez: 15 propostas, 30 vidas, R$ 8.990,25 (o Painel dá 28 vidas e R$ 7.737,21). Nov: MoviMenta 108 vidas, R$ 27.808; Painel 100 vidas, R$ 30.128.
    - 36 propostas PF estão em Ag. pagamento/Assinado/Ag. confirmação, várias paradas desde o início de novembro.
  - Perguntas mandadas ao Kalyl (mês, fonte de valor/vidas, data do implantado, régua de Em contrato, propostas velhas, Standby). **Não mudar nada antes da resposta.**
- **Respostas do Kalyl (04/12) sobre a régua:**
  1. Cada lugar com a sua régua de data: Painel e Desempenho usam o mês civil, a TV usa o ciclo.
  2. Valor e vidas vêm da proposta (contrato). Se o card estiver diferente, corrigir o PipeRun pelo contrato, mesmo sobrepondo o vendedor.
  3. Implantado conta na vigência.
  4. Pendentes: só os do mês. A etapa vem só do ASI/Planium, e o PipeRun pode ser corrigido.
  5. Pendente sai depois de 7 dias sem nenhuma ação.
  6. Standby: só o card na etapa Standby.
  7. Duas propostas são dois contratos, e isso deve ser sinalizado.
- **v281 — régua única:**
  - Funções novas (antes de `painelDados_`):
    - `reguaIdx_()`: lê a aba MoviMenta e liga nº → card via `_implantacao`, `_planium_propostas`, `cardIdx_` e `cardDoCliente_`.
    - `reguaEtapa_`, `reguaVal_`, `reguaVid_`, `reguaVig_`, `reguaPagCard_`.
    - `reguaPipeRun_`: até 15 por rodada, a cada 30 min, fora do freio. Grava a nota no card e o resultado em `REGUA_PR_RES`.
  - "Sem ação" = sem mudança da situação na Hapvida (propriedade `REGUA_ACAO`, semeada com a data da proposta) e sem movimento do card (Movimentações do funil).
  - `painelDadosCalc_` (Desempenho e TV) e `painelImplantacaoDados_` (Painel) passam a usar a régua:
    - pendentes (Ag. doc, Em contrato, Standby) só contam se o lead chegou no período: TV pelo ciclo, Painel e Desempenho pelo mês;
    - Parado vira "Follow up" no Desempenho e fica fora do Painel;
    - proposta cancelada → Perdido.
  - Nova linha no `_status`: "Régua única", com os casos de 2+ contratos no mesmo card, os parados e as propostas sem card.
  - `forcarTudo_` também zera `PAINEL_EQ_TS`, `TV_CACHE_TS` e `REGUA_PR_ULTIMA`.
  - **Aberto:** a aba MoviMenta ainda junta "mesmo cliente" num registro só (regra antiga). Perguntar ao Kalyl se, com "2 propostas = 2 contratos", os dois devem ir ao MoviMenta.
- **v282 (Kalyl: "use as cotas reservas das outras 2 contas… dividir os limites… atualizar o mais rápido possível"):**
  - **Causa:** `contaRegistrar_` rodava depois da trava. A conta de reserva perdia o `tryLock` para a rodada longa da principal, saía sem se registrar, e `outraContaMelhor_` a via como inativa. Por isso a principal nunca cedia a vez (kalylsoares@ parada desde 09:04, josekalyl@ desde 29/11).
  - **Correção:** `contaRegistrar_` passa a rodar antes da trava.
  - `outraContaMelhor_` divide a carga: cede a vez sempre que outra conta viva gastou pelo menos 10% do limite a menos. No modo economia, cede também para conta abaixo de 55%. Não cede para conta acima de 75% nem para conta de reserva que passou do teto de 75 min/dia. O `economia_` saiu da condição em `rodar()`.
  - **Intervalos:** painéis e TV (`PAINEL_EQ_TS`) 60 → 15 min; Planium no início 30 → 15 min; `reguaPipeRun_` 30 → 15 min.
  - Se josekalyl@ continuar sem aparecer no `_status` depois disso, o gatilho dela não existe mais: o Kalyl precisa abrir a planilha com essa conta e ativar a automação.
- **Kalyl confirmou (04/12):** todos os clientes da lista "🔁 Falta mover para Implantada" estavam certos: estavam cadastrados no MoviMenta e não estavam implantados. Ele moveu à mão e "funcionou perfeitamente". A regra dessa situação está validada.
  - Daqui para a frente: se a API devolver o ID, a automação move sozinha. Se não devolver, a linha continua pedindo para mover à mão, ou para colar o link na coluna "ID MoviMenta".
- **v283 (Kalyl: Wellington 4796980/4791472 e Anderson 4837660/4781246 "fala que tem dois no MoviMenta mas só tem um"):**
  - A aba estava certa (1 registro cada), mas o texto era ambíguo.
  - Agora, mesmo cliente + mesmo valor = proposta **repetida**:
    - situação "✅ Repetida — não vai ao MoviMenta";
    - Observação: "NÃO vai ao MoviMenta; lá fica só a Nº X";
    - a que fica é a que já tem status no MoviMenta; se nenhuma tiver, a mais adiantada na Hapvida;
    - conta 1 vez na régua (`reguaIdx_` ignora as repetidas);
    - nunca são enviadas as duas.
  - Mesmo cliente com **valor diferente** = 2 contratos (regra 7 do Kalyl): os dois vão ao MoviMenta e os dois contam. Caso atual: Karoline 4840281 (R$ 1.668,75) e 4841252 (R$ 2.917,38).
  - O texto antigo "mesmo cliente das propostas…" é apagado de todas as linhas.
- **04/12 10:57: a v280 resolveu o ASI.** Saíram pastas para 4839071, 4841252 e 4842010, e as três foram cadastradas no MoviMenta (Girlene, Moacir e Matheus). A kalylsoares@ voltou a rodar às 10:54, e o link da TV está na versão 136.
  - **Pendente:** Eliene 4842403, que só falta a pasta.
  - **Moacir 4840281:** o ASI diz que o orçamento do telefone passou a ser o 4841252 (2 vidas, R$ 2.917,38), e esse já está no MoviMenta. A 4840281 (1 vida, R$ 1.668,75, Assinado) ficou como "mesmo cliente".
  - **v284:** `MM_SEGURAR` segura a 4840281. Ela não vai ao MoviMenta até o Kalyl dizer se é a mesma venda refeita ou um 2º contrato.
- **Conferência 04/12 11:02 (foto da planilha das 10:55):**
  - Planilha na v282; a v283–v285 estavam a caminho.
  - As 5 PF de hoje:
    - 4839071, 4841252 e 4842010: com pasta e cadastradas.
    - Eliene 4842403: falta só a pasta (sem erro, esperando a vez).
    - Moacir 4840281: segurada (v284).
    - Thais 4842954: cancelada.
  - Nenhuma linha "Falta mover para Implantada": o Kalyl já moveu as 5.
  - A linha "⚠ JÁ NO MOVIMENTA SEM PASTA" listava 4839071/4841252/4842010 porque o `_status` foi gravado antes de a aba se refazer. Some na rodada seguinte.
  - A régua lista 8 cards com 2+ propostas. Wellington, Anderson e Moacir são repetidas ou trocadas: deixam de contar 2 vezes com a v283/v284. Os demais (4800250+4785672, 917349+1187021, 4799471+4823542, 4812985+4831036, 4841403+4827410) ainda precisam de conferência: na próxima foto, ver se são repetidas (mesmo valor) ou 2 contratos.
- **v285:** "PME em digitação" deixa de dizer "não consegui ler" quando a lista do Planium vem vazia, e mostra o erro quando falha de verdade.
- **Conferência 04/12 11:34 (foto das 11:15, v285 rodando):**
  - Eliene 4842403 e Mayara 4794731 foram cadastradas às 11:22. O `_status` mostra "nenhuma proposta no MoviMenta sem pasta".
  - automacao@ e kalylsoares@ rodaram às 11:04. josekalyl@ continua parada desde 29/11: o Kalyl precisa ligar pelo menu nessa conta.
  - **Painéis parados desde 09:42:** a linha do `rodar()` exigia t0 < 200 s, e a rodada nunca chegava lá. Por isso a régua da v281 ainda não aparece nos números.
  - **Cards com 2+ propostas:**
    - Anderson Souza Franco 4800250 + 4785672: mesmo valor, as duas com status no MoviMenta.
    - Joana 4812985 + 4831036: mesmo valor, as duas no MoviMenta.
    - Luciano 4799471 + 4823542: mesmo valor, as duas no MoviMenta (Validação SISWEB).
    - Humanamente 917349 + 1187021: mesmo valor, as duas implantadas. São 2 contratos de fato, conforme nota antiga do Kalyl.
    - Mirari 4841403 + José Willames 4827410: clientes diferentes no mesmo card, 2 contratos.
- **Kalyl: Moacir — só a 4841252 (R$ 2.917,38) continua.** A 4840281 entrou em `MM_CANCELADA_INFORMADA`. `MM_SEGURAR` está vazio.
- **v286:**
  - Painéis e TV passam para o início da rodada, a cada 15 min, sem gastar cota.
  - Régua: mesmo card + mesmo valor conta 1x, salvo quando as duas foram implantadas.
  - Aba MoviMenta:
    - mesmo valor com as duas implantadas = 2 contratos;
    - repetida que também está no MoviMenta recebe "⚠ … conferir: no MoviMenta deve ficar só a X";
    - linha cancelada informada fica fora do agrupamento por cliente.
  - **A perguntar ao Kalyl:** cancelar no painel do MoviMenta as repetidas 4785672, 4812985 e uma das duas do Luciano?
- **Kalyl: Luciano (Gabrielly), "apaga uma e deixa só uma, são iguais".**
  - v287: fica a 4799471 (Aguardando pagamento, mais adiantada). A 4823542 (Assinado) entrou em `MM_CANCELADA_INFORMADA`.
  - Na aba, a 4823542 aparece como "🔁 Falta marcar Cancelada", com prioridade sobre a Validação SISWEB, e sai das contas.
  - A API só cancela com o ID da proposta, e a API não devolve esse ID. O Kalyl cancela no painel do MoviMenta, ou cola o link na coluna "ID MoviMenta" e a automação marca CANCELADA.
- **Kalyl confirmou:** Luciano fica com a 4799471 (Ag. pagamento). Pediu que o cancelamento apareça como ação na planilha.
  - v288: o "O que fazer" da linha cancelada informada diz exatamente "Cancelar no painel do MoviMenta a proposta X (motivo) e marcar Feito ✔ — ou colar o link…".
  - Quem faz: Equipe do Kalyl.
  - Ao marcar ✔, o status vira Cancelada.
- **Pergunta do Kalyl, vendedores das repetidas:** Anderson Souza Franco (4785672) é da Wanderleia; Joana Stefany (4812985) é da Kevelin. Aguarda o Kalyl dizer se cancela.
- **Kalyl: "mantém apenas uma" (Anderson Souza Franco e Joana).** v289: 4785672 (Wanderleia) e 4812985 (Kevelin) entraram em `MM_CANCELADA_INFORMADA`. Viram ação "Cancelar no painel do MoviMenta…" e saem das contas. Ficam 4800250 e 4831036, ambas Implantadas.
- **Kalyl, sobre o fechamento da TV (ciclo de dezembro 05/12 → 05/01):** "vale a data em que a proposta foi inserida no Planium ou no ASI". Inserida em 04/12 conta para novembro; em 05/12, para dezembro.
  - v290: o quadro "Hapvida · contrato + impl." (meta) conta cada proposta no ciclo da sua data de inserção.
  - Fonte da data: `_orc_hist` "Criado em" pelo nº (ASI); se não tiver, "Data da proposta" da aba MoviMenta (PME: data da operadora).
  - Card sem proposta continua pela data de entrada em Em contrato/Implantado.
  - "Implantados no mês" continua pela vigência. Perguntei ao Kalyl se esse quadro também passa a usar a data de inserção.
- **Kalyl, regras da TV:**
  - O valor só vai para a TV quando a proposta é identificada no ASI/Planium.
  - Proposta identificada mas sem equipe vai para a planilha como "definir qual é a equipe" e só conta quando o Kalyl disser.
  - A data é a da criação da proposta no ASI/Planium.
  - Pediu também os números de novembro (fechamento de hoje, 04/12) por essa lógica.
- **v291:**
  - Em `painelDadosCalc_`, a meta (fat) e os implantados do ciclo (impC) só contam com proposta. Card sem proposta não entra.
  - Data da proposta: `_orc_hist` "Criado em" (ASI) e `PLANIUM_CRIADA`, gravada em `planiumPropostasAtualizar_` a partir de `p.datacriacao`. A "Data da proposta" da aba só é usada como reserva para PME.
  - Proposta sem card: entra em `MM_VEND_INFORMADA` (nº → vendedora), preenchido quando o Kalyl informar. Enquanto isso fica em `R.semCard`, que aparece no `_status` como "⚠ DEFINIR QUAL É A EQUIPE", e a linha da aba diz "DEFINIR QUAL É A EQUIPE — o Kalyl diz de quem é a venda".
- **Kalyl, venda fora do projeto:** só começa a valer quando o card chega à etapa Em contrato no PipeRun.
- **v292:**
  - `foraManualAtualizar_` busca só os cards em Em contrato ou Implantado. A busca por "ganho" em qualquer etapa foi removida.
  - Data da venda: `stage_changed_at`/`last_stage_updated_at`, se o PipeRun mandar. Sem isso, vale a 1ª vez que a automação viu o card na etapa. Linhas antigas mantêm a data já gravada.
  - Card que sai da etapa deixa de contar. Se voltar, conta pela nova data.
- **Kalyl (fora do projeto):** um card ganho em outra etapa dentro do período também conta, pela data do ganho.
  - v293: a busca por `status=1` voltou; a data é `closed_at`.
- **Kalyl (Victor Brito, desligado):** as 190 oportunidades no nome dele vão todas, de forma justa, para Gabrielly, Samia, Karoline e Vitor Henrique, como leads novos, com nota da etapa em que pararam.
  - **v293 (`victorRedistribuir_`, no `rodar`):**
    - Lista todas as oportunidades do Victor: `owner_id`, com reserva de varrer os funis.
    - Ordena por etapa (as perdidas por último) e divide em rodízio.
    - Cria o card novo em Novo lead no funil da Consolação, com a mesma pessoa, empresa e origem, e com nota.
    - O card antigo só muda de título e ganha uma nota; nada é apagado.
    - Controle na aba `_victor_redist`; o resultado fica em `VICTOR_REDIST_RES` e no `_status`.
  - **Para não duplicar:**
    - Os cards antigos ficam fora da troca de equipe e do retrabalho.
    - O card novo de lead Hapvida entra na foto e não conta como card recebido.
    - O card novo não vira "fora do projeto".
- **Kalyl corrigiu a regra de implantação:** implantado (valor e vidas) conta na data em que foi implantado, não na vigência.
  - **v294:** a v281 foi desfeita nesse ponto. `reguaVig_` saiu de `painelDadosCalc_` (Desempenho/TV) e de `painelImplantacaoDados_`.
  - **Data usada:** a do ASI ("Data Hapvida (Processado)", `_impl_datas`); sem ela, a do Planium ("Data implantada (Hapvida)"); por último, a do funil.
  - Os textos da aba foram ajustados.
- **Kalyl: "não é para nada mais ficar com o Victor".**
  - **v295:** depois de criar o card novo, o card antigo também passa para quem recebeu o lead (PUT `owner_id`), com o título "HISTÓRICO · …".
  - As linhas já marcadas como "feito" recebem a transferência nas próximas rodadas.
  - Nas contas, o card antigo continua sendo do Victor: na foto do funil (`monitorarFunil_`) e no fora do projeto. Assim, a venda ou perda antiga não infla a vendedora.
- **Kalyl: "novembro também tem que contar os números do Victor Brito".**
  - **v296:**
    - `CFG.DESLIGADOS_ATE` (Victor até 2026-12-05, equipe Consolação), com `desligadosTela_()` e `vendTela_()`.
    - `painelDadosCalc_` (Desempenho/TV) e as tabelas por equipe incluem o Victor até o fim do ciclo de novembro.
    - O Painel de Implantação mantém o histórico dele sempre.
  - Os cards antigos dele (redistribuídos) continuam com "Victor" como responsável na foto (v295).
- **Verus (MoviMenta) × TV Consolação, conferência de 04/12, período 05/11 a 04/12:**
  - **Aba MoviMenta (o que a automação manda para a Verus):** 46 propostas, 75 vidas, R$ 20.620; 31 implantadas, com 50 vidas e R$ 11.097.
  - **Carteira da Verus no MoviMenta:** 74 contratos, 116 vidas, R$ 48.237; 57 implantações.
  - **Diferença:** cerca de 28 contratos lançados na Verus fora da automação (vendas fora do projeto ou outras). Como não há GET no MoviMenta, é preciso a exportação da carteira para cruzar.
- **Conferência agendada (15:23Z, planilha das 12:18, rodando v293; v294 e v295 já aplicadas no Apps Script):**
  - **Desempenho e Painel em dia:** Desempenho 12:15, Painel 12:17.
  - **Dezembro bate entre Desempenho e Painel:**
    - Em contrato + Ag. pagamento: R$ 1.983,36 (8 vidas);
    - Standby: R$ 1.160,49 (5 vidas);
    - Implantado: R$ 6.813,39 (23 vidas).
  - **Régua com 2 contratos no mesmo card:**
    - 65324930: 917349 + 1187021;
    - 65900124: 4841403 + 4827410.
  - **Definir equipe:** 4777837.
  - **PME em digitação:** "não consegui ler" (erro de leitura no Planium).
  - **Leads do Victor:** aguardando a 1ª rodada.
  - **Contas:** a automacao@ está no freio (16.973/20.000); kalylsoares@ OK; josekalyl@ parada desde 29/11.
  - **Janeiro/2027:** aparece 1 vida implantada (1199712, vigência 30/01). Deve ir para dezembro com a v294.
- **Kalyl: "faz voltar o que estava antes, onde os números eram 40 e poucos mil, que era o mais real, baseado no PipeRun".**
  - **v297:** a meta da TV (fat) e os implantados do ciclo (impC) voltam a ser contados exatamente como na v289, pelo card no PipeRun e pela data em que ele entrou em Em contrato/Implantado. As mudanças da v290/v291 na meta foram desfeitas.
  - **Fora do projeto:** volta à data do card (`created_at`). O ganho em outra etapa continua contando, pela data do ganho (pedido do Kalyl).
  - **Mantidos:** a pendência "definir qual é a equipe" na aba e no `_status` (só aviso, não muda número), a v294 (implantado pela data de implantação) e a v296 (Victor em novembro).
- **Leads do Victor, conferência das 15:20:**
  - **Situação:** nada distribuído; a aba `_victor_redist` não existia.
  - **Causa:** a chamada ficava no fim do `rodar` (t0 < 180 s). A automacao@ está no freio e a kalylsoares@ não chegava lá a tempo.
  - **v298:** `victorRedistribuir_` passou para o início do `rodar`, logo depois de `mmUrgenteEnviar_`, com até ~90 s e 40 cards por rodada.
- **Kalyl: "força a atualização disso tudo e da TV".**
  - **v299:** `forcarTudo_` também zera `FORA_MAN_TS`, `PAINEL_NAOHAP_TS` e `IMPL_DATAS_ULTIMA` e liga `FORA_FORCAR`.
  - **Novo início do `rodar`:** fora do projeto (forçado) → painéis/TV → leads do Victor (até 90 s).
- **Base do MoviMenta enviada pelo Kalyl (CSV "propostas 05-11 a 04-12", 544 linhas, todas as carteiras), conferência da Verus (Consolação):**
  - **Total da Verus, sem canceladas:** 74 contratos, 116 vidas, R$ 48.237,07. Bate com a tela.
  - **A) Automação (Hapvida, na aba MoviMenta):** 51 contratos, 86 vidas, R$ 24.430,03.
    - 37 implantadas: 66 vidas, R$ 15.886,76.
    - 13 em análise: R$ 8.076,76.
    - 1 em pendência: R$ 466,51.
  - **B) 18 propostas Hapvida que a automação marca como "outra promotoria" e tira de todas as contas:** 18 vidas, R$ 7.594,09.
    - 17 implantadas e 1 em análise (4832927).
    - Estão na carteira da Verus, cadastradas em 27/11 e 30/11.
  - **C) 5 de outras operadoras:** 12 vidas, R$ 16.212,95.
    - AMIL 2 (Samia e Vitor no PipeRun "fora do projeto").
    - Unimed Guarulhos, MedSênior e Bradesco R$ 8.121,86 (sem card achado).
  - A + B + C = 74 contratos, 116 vidas, R$ 48.237,07.
  - **Diferença para a TV:**
    - A TV conta só Em contrato + Implantado do projeto, sem os parados (+7 dias) e sem outra promotoria.
    - Fora do projeto vem dos cards do PipeRun.
  - **Decisões pendentes do Kalyl:** contar ou cancelar as 18 de outra promotoria; usar a exportação do MoviMenta como fonte da TV.
- **Kalyl:**
  - "faça bater e ser considerado nos números da TV, Mogi e Consolação".
  - Depois: "a TV de dezembro mais assertiva, mantendo como está: primeiro TV, Drive, depois MoviMenta".
- **v300:**
  - **Fonte:** a base exportada do MoviMenta (CSV das propostas) fica na pasta do Drive "MoviMenta — base exportada (TV)", criada ao lado da planilha. Vale o arquivo mais novo.
  - **Aba oculta `_mm_base`:** guarda a base, sem CPF/CNPJ.
  - **Carteira → equipe (`CFG.MM_CARTEIRAS`):** Verus = Consolação, Optas Mogi = Mogi, Guilherme Kaique = Gileade.
  - **Regras:**
    - período = ciclo da TV pela data de cadastro;
    - não cancelada = produção;
    - IMPLANTADA ou EM_IMPLANTACAO = implantado;
    - operadora Hapvida/GNDI/Notre Dame = Projeto Hapvida; outras = fora do projeto.
  - **Vendedora:** pelo nº da proposta (aba MoviMenta, Implantações (Drive), outra promotoria e Planium → card) ou pelo nome do cliente nos cards. Sem vendedora → soma no total da equipe e aparece no `_status` (`MM_VEND_INFORMADA` aceita o nº ou o nome).
  - **Ciclos:** a base manda só no fechamento de novembro (`CFG.MM_BASE_MANDA = ['2026-11']`). Em dezembro a TV continua pelo PipeRun e o `_status` mostra a conferência TV × MoviMenta por equipe (`MM_CONF_RES`).
  - **Teste com o CSV de 04/12:** a vendedora foi achada em quase todas. Sem vendedora: Verus 4, Mogi 14, Gileade 2, quase todas de outras operadoras.
- **Kalyl: fluxo da TV de dezembro em diante.**
  - **Projeto:** proposta inserida no ASI/Planium → venda na TV (vendedor e equipe) → pasta no Drive → MoviMenta.
  - **Fora do projeto:** card no PipeRun em Em contrato, Implantado ou ganho → só a TV. A pasta e o MoviMenta são feitos à mão pelo adm de vendas fora do projeto.
  - **Destino final de todas as vendas:** TV + MoviMenta.
- **v301:** `mmBaseForaSemCadastro_` entra na conferência do `_status` e lista as vendas fora do projeto que já estão na TV e não aparecem na base exportada do MoviMenta (por nome do cliente).
- **Kalyl: "outra promotoria não conta como venda; se entrou no MoviMenta, só me sinaliza".**
  - **v302:** na `_mm_base`, a proposta que está na `_outra_promotoria` fica marcada "OUTRA PROMOTORIA — não conta na TV" e sai de todas as somas. O `_status` lista as que entraram no MoviMenta.
  - **Novembro pela base de 04/12, sem outra promotoria:**

    | Carteira | Contratos | Vidas | Valor | Outra promotoria sinalizada |
    |---|---|---|---|---|
    | Verus | 56 | 98 | R$ 40.642,98 | 18 propostas, R$ 7.594,09 |
    | Optas Mogi | 87 | 126 | R$ 46.705,33 | 20 propostas, R$ 7.297,15 |
    | Guilherme | 5 | 8 | R$ 2.071,21 | — |
- **Kalyl: "o que entrou já foi, pode deixar; só daqui pra frente não contamos mais outra promotoria".**
  - **v303:** `CFG.MM_OUTRA_CONTA_ATE = '2026-12-04'`.
    - A outra promotoria cadastrada no MoviMenta até 04/12 conta no fechamento de novembro, com a vendedora pelo card do cliente.
    - A cadastrada depois de 04/12 não conta e é só sinalizada.
  - **Novembro, base de 04/12:** Verus 74 contratos, 116 vidas, R$ 48.237,07; Optas Mogi 107 sem canceladas; Guilherme 5.

### 04/12 — v304 e conferência do Victor (16h)
- **Kalyl: "propostas paradas há mais de 7 dias — isso só vale para o PF, o PME não entra nisso".**
  - **v304:** em `reguaIdx_`, a proposta só vira "parada" (sai das contas) quando `p.tipo !== 'PME'`. PME em Em contrato fica nas contas, sem limite de 7 dias.
  - Card em Em contrato **sem nº de proposta** continua com a regra antiga dos 7 dias (`reguaEtapa_`), porque o card sozinho não diz se é PF ou PME.
- **Victor (planilha de 15:56):**
  - A `_victor_redist` listou **348** cards, não 190: 208 abertos, 131 perdidos e 9 ganhos.
  - 11 feitos (Gabrielly 3, Samia 3, Karoline 3, Vitor 2) e 337 na fila, sem erro.
  - Ritmo: ~11 por rodada, então a fila deve levar ~2–3 h.
  - Os 5 primeiros feitos eram IMPLANTADO — GANHA; viraram card novo em Novo lead. Os próximos na fila também são ganhos (EM CONTRATO — GANHA). Perguntado ao Kalyl se ganhos e perdidos devem mesmo virar lead novo.
- **Versão:** rodava a v299, e a v301 tinha sido aplicada às 15:54. O link da TV não foi atualizado (403): só a conta que criou o link consegue atualizar.

### 04/12 — v305: outra promotoria não pode ficar no MoviMenta
- **Kalyl:** "isso não pode acontecer; caso aconteça, precisa ser colocada na aba MoviMenta para deletar do MoviMenta, sai do cálculo da TV e é movida para o Drive onde fica outra promotoria".
- **Aba MoviMenta:**
  - Nova situação `MM_SIT.excluir` = "🗑️ EXCLUIR do MoviMenta (outra promotoria)". Fica no topo da aba, em vermelho claro, com "Quem faz: Equipe do Kalyl" e Feito ✔.
  - Quando aparece: o nº está em `_outra_promotoria` e a proposta está no MoviMenta (status pela aba, pela API ou pela `_mm_base`), não está cancelada nem excluída, e entrou depois de `CFG.MM_OUTRA_CONTA_ATE` (04/12). A data de entrada vem do "Cadastrada em" da base exportada; sem ela, usa a data da proposta. A que entrou até 04/12 fica, como na v303.
  - Feito ✔ grava o nº em `MM_OUTRA_EXCLUIDA`. O status passa a "Excluída (outra promotoria)" e a linha sai da aba.
  - A outra promotoria que só existe na base exportada também entra como tarefa.
  - A API não mexe nessas linhas: a exclusão é à mão, porque a API oficial não tem como excluir.
- **TV:** `reguaIdx_` ignora toda linha com "outra promotoria" na SITUAÇÃO (Desempenho, Painel e TV). A base de novembro já tirava (v302/v303).
- **Drive:** já era automático (v167). `implRenomearStatus_` põe "⛔ OUTRA PROMOTORIA" no nome da pasta e a move para "NÃO CADASTRAR — outra promotoria" (a cada 20 min).
- O aviso no `_status` (linha "Base do MoviMenta") agora aponta para a tarefa EXCLUIR.

### 04/12 — v306: base do MoviMenta aceita Excel
- O Kalyl salvou "propostas - 05-11 a 04-12.csv" na pasta "MoviMenta — base exportada (TV)" às 16:21. A automação lê esse arquivo em até 10 min, e a TV de novembro passa a seguir o MoviMenta.
- **Kalyl:** "se eu quiser fazer um bate, coloco um Excel lá e ele confere". Antes, Excel era recusado.
- **v306:** `mmBaseLerExcel_` converte o .xlsx numa cópia temporária em Planilha Google (Drive API v3 oficial, `files.copy`), lê e manda a cópia para a lixeira. Continua valendo o arquivo mais novo da pasta.
- **Kalyl confirmou o fluxo:** de dezembro em diante a TV não se baseia no MoviMenta (TV → Drive → MoviMenta). O arquivo de dezembro serve só como conferência: a diferença por equipe aparece no `_status`.

### 04/12 — v307: o que o Victor já tinha implantado fica com ele
- **Kalyl:** "se tiver venda do Victor que já estava implantada não precisa distribuir … deixa implantado para ele e só distribui o que não tiver implantado, em contrato para trás".
- **Regra:** `victorFica_(etapa)` é verdadeiro quando a etapa é Implantado ou Standby. Standby conta como venda fechada com vigência futura. De Em contrato para trás continua indo para a Consolação, inclusive os 4 cards "EM CONTRATO — GANHA".
- **Na fila:** os cards nessas etapas recebem o resultado "fica com o Victor (já implantado)" e não são distribuídos.
- **Os que já tinham ido** (planilha das 15:56: 5 IMPLANTADO — GANHA e 6 STANDBY):
  - o card antigo volta para o Victor (PUT owner_id, com o título original), com nota;
  - o card novo criado por engano fica PERDIDO, pelo motivo de perda padrão (`modeloPerda_`), com nota "criado por engano". Nada é apagado.
  - Resultado: "fica com o Victor (desfeito: antigo voltou, novo perdido)".
- **Estado:** `VICTOR_REDIST` só refaz a lista quando está vazio (antes refazia com qualquer valor diferente de 'listado'). `VICTOR_FICA='1'` marca que a correção terminou.
- **`_status`:** a linha do Victor mostra quantos ficam com ele e quantos ainda faltam desfazer.

### 04/12 — v308: atualização geral forçada
- O Kalyl aplicou a v307 pelo menu (v305 → v307, implantação BFuR3k na versão 147) e pediu "força a atualização geral".
- **v308:** a versão nova faz o `forcarTudo_` rodar de novo (1x). A lista do que ele zera ganhou `MM_BASE_TS` (base do MoviMenta lida já), `IMPL_PREFIXO_TS` (pastas renomeadas e movidas para NÃO CADASTRAR já) e `OUTRA_PERDER_TS`.

### 04/12 — v309: TV de novembro = carteira do MoviMenta (o total não fechava)
- **Kalyl mandou a foto da TV da Consolação às 16:34:** Projeto R$ 28.566,34 · Fora R$ 16.405,59 · **Total R$ 32.465,99**. O MoviMenta (Verus) diz R$ 48.237,07.
- **Causa 1:** o "Total · conta na meta" somava só as linhas das vendedoras. O que é da equipe sem vendedora (R$ 12.505,94) aparecia no card Fora e ficava fora do total.
- **Causa 2:** venda de vendedora de outra equipe dentro da carteira Verus ia para a TV da equipe dela (Mogi/Gileade): Guilherme R$ 1.096,70, Isabela R$ 402,32, Kevelin R$ 545,92, Wanderleia R$ 1.220,20 (soma R$ 3.265,14). A Mogi ficava inflada por isso.
- **Correção:**
  - `mmBaseCiclo_`: venda de vendedora cuja equipe (`unidadeDe_`) é diferente da equipe da carteira entra no bucket da equipe (`semVend`/`semVendHap`).
  - `gestorForaPorUnidade_`: devolve também `hap`.
  - `tvFormato_`: a parte Hapvida desse bucket vai para o card Projeto Hapvida e o resto para o Fora. Novo campo `extra`.
  - HTML: `feito` e `proj` somam `D.extra`.
  - Em dezembro, o gestor (`CRIAR_CARDS_KALYL` com gestor) também passa a entrar no Total.
- **Esperado:**

  | Equipe | Projeto Hapvida | Fora do projeto | Total |
  |---|---|---|---|
  | Consolação | ≈ R$ 32.024,12 | ≈ R$ 16.212,95 | **R$ 48.237,07** |
  | Mogi | — | — | **R$ 54.002,48** |

- Link da TV: o host script.google.com é bloqueado aqui, então a conferência é pela planilha ou pela foto.

### 04/12 — v310: card Implantados da TV pelo MoviMenta
- **Foto da TV Mogi às 16:38 (antes da v309):** Total R$ 41.249,53, que é só a soma das vendedoras. As vendedoras da Mogi levavam as vendas delas da carteira Verus e da Gileade (Wanderleia, Kevelin, Elaine, Isabela).
- Com a v309, as quatro somam R$ 38.523,94 e o extra da equipe R$ 15.478,54, total **R$ 54.002,48**: igual à tela "Carteira da Equipe" do MoviMenta (107 contratos, 147 vidas).
- **Implantados:** a TV mostrava 65 / R$ 30.815,62 (só Hapvida das vendedoras). O MoviMenta mostra 86 / R$ 45.278,56.
- **v310:** `mmBaseCiclo_` guarda `E.imp` (IMPLANTADA + EM_IMPLANTACAO da carteira, todas as operadoras). `tvFormato_` usa esse número no card Implantados enquanto a base manda.
- **Pelo CSV:** Mogi 84 / R$ 42.797,38 · Consolação 55 / R$ 26.559,03.
- **Diferença que sobra na Mogi (2 propostas, R$ 2.481,18):** o MoviMenta conta implantações do período de propostas cadastradas antes de 05/11, e a exportação só traz as cadastradas no período (o filtro é pela `cadastrada_em`).

### 04/12 — v311: vendas de hoje depois da exportação + virada às 00h
- **Kalyl:** "temos vendas de hoje que subiram para o MoviMenta e uma na fila — isso precisa bater também; até 00h finalizamos e de 00h em diante entramos na contagem de dezembro".
- **`mmBaseCiclo_` reescrita:** função `soma` única. Além da `_mm_base`, soma as linhas da aba MoviMenta (Projeto Hapvida) que atendem a tudo isto:
  - não estão na base, nem pelo nº nem pelo nome do cliente (≥ 2–3 palavras iguais). Ex.: a 4803596 (Aline) foi cadastrada no MoviMenta como 4803696 e por isso não duplica;
  - não estão canceladas, repetidas, seguradas nem são de outra promotoria;
  - estão no MoviMenta ou em "⏳ Falta cadastrar";
  - foram cadastradas depois da última `cadastrada_em` da exportação (pelo carimbo "API MoviMenta dd/MM HH:MM: cadastrada" da Observação) ou têm proposta do dia da exportação em diante.
  - Na planilha das 16:17, só a 1264886 (Wanderleia, PME, R$ 188,08, na fila porque o MoviMenta deu erro 500).
- **`_status`:** a linha "Base do MoviMenta" lista essas vendas ("+ N de depois da exportação").
- **Virada:**
  - `cicloImpl_` já fecha novembro em 04/12. A partir de 05/12, `MM_BASE_MANDA` (só '2026-11') deixa de valer e a TV conta pelo PipeRun.
  - **v311:** quando a chave do ciclo muda (`TV_CICLO`), o `rodar` zera `PAINEL_EQ_TS`/`TV_CACHE_TS`/`FORA_MAN_TS`/`PAINEL_NAOHAP_TS` e liga `FORA_FORCAR`. A TV de dezembro sai na primeira rodada depois da 00h.

### 04/12 — conferência das 16:41 (planilha exportada às 16:40)
- A v310 foi aplicada às 16:41 e o link da TV está na versão 150. A v311 ainda não tinha entrado.
- **Victor (`_victor_redist`):**
  - 11 com "fica com o Victor (desfeito: antigo voltou, novo perdido)": os 5 Implantado e os 6 Standby.
  - 60 redistribuídos e 277 na fila, sem erro.
- **Base do MoviMenta (lida às 16:14):** Consolação R$ 48.237,07 · Mogi R$ 54.002,48 · Gileade R$ 2.071,21.

### 04/12 — versão 1.1.10 (nº interno 312): versão A.B.C + limpeza do código
- **Kalyl:** "faz a versão ser 1.1.10 e começamos a contar até 20 e aí vira 1.2.1, e quando o segundo bater 5 vira 2.1.1 … muita versão 310". "Faça uma limpa no código em cima de tudo que não usamos ou é redundante".
- **Versão:**
  - `VERSAO_CODIGO` continua inteiro e crescente, porque a atualização automática compara números. Agora vale **312**.
  - O que aparece para as pessoas sai de `versaoTxt_(n)`: p = n − 303; A = ⌊p/80⌋+1; B = ⌊p/20⌋ mod 4 + 1; C = p mod 20 + 1.
  - Sequência: 312 = 1.1.10 · 322 = 1.1.20 · 323 = 1.2.1 · 382 = 1.4.20 · 383 = 2.1.1.
  - Status, e-mails, menu, descrição da implantação e `FORCAR_TUDO_RES` usam `versaoTxt_`. A "novidade" lê o cabeçalho `* VERSÃO 1.1.10 …`.
  - **Daqui pra frente:** cada versão sobe `VERSAO_CODIGO` em 1 e atualiza a linha "VERSÃO A.B.C" do cabeçalho.
- **Limpeza:**
  - Removidos 1.086 comentários de histórico ("vNNN …", o cabeçalho de ~140 linhas e as notas inline), com acorn. Ficaram os `/** */` que descrevem as funções e os banners `// =====`.
  - Prova: a árvore sintática (AST) antes e depois da remoção dos comentários é idêntica, ou seja, o código executado é o mesmo.
  - Removido código sem nenhuma referência: `outraFunil_`, `reguaVig_`, `redistribuirNovoLead_`, `VALORES_2510`, `JORNADA_JA`.
  - As funções públicas (menu e editor) ficaram, mesmo sem chamada no código.
  - Tamanho: 10.877 linhas / 1,15 MB → ver o commit. O grosso que sobra é código ativo: HTML das TVs, ícones em base64, MoviMenta, auditoria.
- O histórico das versões fica só neste CONTEXTO.md e no git.

### 04/12 — 1.1.11 (313): proposta errada / duplicada no MoviMenta — "isso não pode acontecer de jeito nenhum"
- **Kalyl mandou a tela da 4840424 no MoviMenta:** cliente "Mariana" (só o primeiro nome), Em Análise, e a adm anotou "não achei no drive - nome completo?". O contrato é da SÔNIA REGINA… (ASI/pasta).
- **O que aconteceu (pelo CSV exportado):**
  - Em 04/12 09:15 o `MM_RECADASTRAR` (lista 4840424, 4841210, 4841308, 4841403, 1199712) zerou o status e mandou as 5 de novo pela API. Ficaram **5 propostas duplicadas** no MoviMenta.
  - A 4840424 tem um registro de 03/12 17:29 com nome "Mariana", 2 vidas, Em Análise. Ele veio do envio sem pasta (urgente), com o nome tirado do card e não do contrato.
  - As duplicadas somam Verus R$ 547,72 e Optas Mogi R$ 2.555,55.
- **Travas da 1.1.11:**
  - **Nunca sobe sem pasta no Drive**, nem urgente: `mmPodeSemPasta_` devolve '' e o envio pula sem pasta (PF e PME).
  - **Nunca sobe o mesmo nº duas vezes:** `MM_POSTADOS` guarda para sempre todo nº enviado (inclusive quando a resposta foi erro 5xx ou timeout) e começa com o que já está em `MM_API_ST`. Nº que está na base exportada (`mmBaseNus_`) também não sobe.
  - O nome enviado vem da pasta ("Nome completo" da planilha de dados), com pelo menos 2 palavras. Sem isso, o motivo fica "faltam dados: nome completo".
  - `MM_RECADASTRAR` agora é uma lista vazia.
- **Base/TV:** `mmBaseAtualizar_` conta o mesmo nº uma vez só. Fica o registro implantado, depois o de nome mais completo, depois o mais antigo. As duplicadas vão para `MM_BASE_DUP`, aparecem no `_status` e viram a tarefa "🗑️ EXCLUIR a DUPLICADA do MoviMenta" no topo da aba MoviMenta, com data, nome e status do registro a excluir. O Feito ✔ grava em `MM_DUP_FEITO`.
- **TV de novembro sem as duplicadas:** Consolação ≈ R$ 47.689,35 · Mogi ≈ R$ 51.446,93. O MoviMenta só volta a bater com a TV depois que as 5 duplicadas forem excluídas lá.

### 04/12 — 1.1.12 (314): plantão do fim de semana + PROXIMA-SESSAO.md
- **Kalyl:** de 18h de sexta até 18h de sábado fica quem está no plantão de sábado; de 18h de sábado até 18h de domingo, quem está no plantão de domingo; de 18h de domingo em diante volta a fila normal.
  - Sábado 05/12: Consolação Vitor Henrique, Mogi Kevelin.
  - Domingo 06/12: Consolação Samia, Mogi Elaine.
- **1.1.12:** `CFG.ESCALA_GARANTIR` + `escalaGarantir_(aba)`, chamada em `lerEscala_`, põem as 2 linhas na aba "Escala da fila" uma vez só (flag `ESCALA_GARANTIDA_<ini>`). Se a equipe apagar a linha, ela não volta. Linha já vencida não entra.
  - 04/12 18:00 → 05/12 18:00: Vitor Henrique Souza dos Santos, Kevelin Diniz
  - 05/12 18:00 → 06/12 18:00: Samia Pereira Mesquita, Elaine Aparecida Martinez
  - A escala faz rodízio entre as vendedoras da linha, e fora dos períodos vale a fila normal.
- **Novo `PROXIMA-SESSAO.md`:** passagem completa para a próxima sessão (regras, versão, fluxo da TV e do MoviMenta, Victor, plantão, pendências, como conferir).

### 04/12 — 1.1.13 (315): lead parado em Novo lead desde o início do plantão → plantonistas
- **Kalyl:** "o que tiver parado desde 18h em lead novo você distribui para os dois do plantão de sábado". É autorização explícita para trocar o dono.
- **`plantaoNovoLead_`** roda no início do `rodar`, a cada 10 min, enquanto houver plantão em `CFG.ESCALA_GARANTIR` (até 1h depois do fim). Lê a `_registros` sem editar nada nela: só leads com Tipo = Verdadeiro e Criado em dentro do período.
  - Se o card está aberto, em Novo lead e com dono que não é plantonista, vai para o plantonista com menos leads naquele período (rodízio entre os dois).
  - Se a equipe muda, o card troca de funil (`funilUnidade_`).
  - Também atualiza a coluna Vendedora na aba do mês e põe nota "🔁 Plantão" no card.
  - Card que já andou de etapa não mexe.
  - Controle em `PLANTAO_FEITO` e nova linha no `_status`: "Plantão: Novo lead desde o início → plantonistas".

## Conferência do plantão — 04/12 (planilha de 18:52)
- Rodando 1.1.13 (aplicada 18:28; TVs na implantação 154 ✅).
- Aba "Escala da fila": as 2 linhas do plantão entraram — sex 18h→sáb 18h Vitor Henrique + Kevelin "▶️ em andamento" (Vitor 1 · Kevelin 0); sáb 18h→dom 18h Samia + Elaine "⏰ agendada".
- `_registros` desde 04/12 18:00: 1 lead (18:28) → Vitor Henrique (PipeRun e fila). Nenhum foi para fora do plantão.
- `_status` "Plantão": 0 movido(s) — não havia lead parado em Novo lead com outra vendedora.
- Victor: 337 de 337 redistribuídos, 0 na fila, 11 implantados ficam com ele.
- Base MoviMenta (18:50): Consolação R$ 47.689,35 · Mogi R$ 51.635,01 · Gileade R$ 2.071,21.

## 1.1.14 (316) — 05/12: TV de dezembro sem contar de novo o que foi de novembro
- Kalyl (foto da TV 05/12 15:22): Vitor H. com 1 proposta R$ 269,83 e Wanderleia com 1 na TV de dezembro.
- Causa: o "Contrato + Impl." do mês usava a data em que o card ENTROU em Em contrato/Implantado. A régua (`reguaPipeRun_`) levou hoje para Em contrato cards de propostas de novembro:
  - Leidiane (Vitor, 4833912, R$ 269,83): cadastrada no MoviMenta 03/12 17:08 → já contou em novembro.
  - Raul (Wanderleia, PME 1264886, R$ 188,08): emitida no Planium 04/12 15:33, já no MoviMenta (Em Análise) e com pasta → contou em novembro (depois da exportação).
- Correção em `painelDadosCalc_` (bloco `fat`): para card com proposta na régua, a data vale a MENOR entre a do card e a da proposta — `_mm_base` "Cadastrada em" (prova de que contou em novembro) ou "Data da proposta" da aba MoviMenta (novo campo `dp` em `reguaIdx_`).
- Venda de verdade de dezembro (proposta de 05/12 em diante) continua contando normal; "Implantados no mês" segue pela data de implantação.

## 1.1.15 (317) — 05/12: pasta no Drive que não sai vira pendência; leitura do ASI com prioridade
- Achado ao conferir o fluxo (Kalyl 05/12): "Pastas de implantação" e "Assistente de Vendas (valores)" parados desde 04/12 (07:39 / 11:15). `valoresDoOrcamento_` (lê o ASI e chama `implantacoesAsi_`, que cria as pastas) fica no fim da rodada com `t0 < 180 s` e não era alcançada; sem `ASI_ERRO` (não falhava, só não rodava).
- `rodar`: se `ASI_ULTIMA` tem mais de 2 h, `valoresDoOrcamento_` roda logo no início (t0 < 40 s, só bloqueia com `cotaRecusada_`).
- Aba MoviMenta (`movimentaFila_`): linha "Falta cadastrar" sem pasta mostra "⚠ PENDÊNCIA: a automação NÃO conseguiu criar a pasta no Drive (motivo · nº de tentativas) — sem pasta NÃO sobe no MoviMenta…" quando: `IMPL_PULOU` tem motivo, `IMPL_AUTO_TENT` ≥ 2 tentativas, ou a leitura do ASI está atrasada (> 2 h). Vale para PF e PME. Texto antigo "se for urgente cadastra antes" removido (desde 1.1.11 nunca sobe sem pasta).
- Visto: proposta PF em "Aguardando Confirmação do Cliente" (cód. 6) não entra na aba MoviMenta (só a partir de Assinado/Aguardando pagamento/Processado); na TV conta pelo card em Em contrato. Perguntado ao Kalyl se deve entrar já no cód. 6.

## 1.1.16 (318) — 05/12: "Aguardando confirmação do cliente" já entra na aba MoviMenta
- Kalyl: "pode fazer com que fique criada nessa aguardando confirmação do cliente também, isso fica mais real pois a proposta já foi inserida com os documentos".
- `movimentaFila_` (fonte `_orc_hist`): regex de entrada passa a aceitar `aguardando confirma` além de assinado / aguardando pagamento / processado / autorizado. Pasta (`IMPLANTACAO.statusAsi` já tinha o cód. 6) → depois MoviMenta (Em Análise), com as travas da 1.1.11.
- Kelly (Vitor, 4841963, R$ 1.043,15): proposta emitida no ASI em 03/12 10:58 (cód. 6), card em Em contrato desde 02/12 15:45. Não estava no MoviMenta → não contou na TV de novembro; e pela data (antes de 05/12) também não conta na de dezembro. Perguntado ao Kalyl se propostas do período de novembro que ficaram fora do MoviMenta entram em dezembro.

## 1.1.17 (319) — 05/12: venda 4841963 (Kelly, Vitor H.) conta como entrada em 05/12
- Kalyl: "somente essa venda vai valer para dezembro… vamos fingir que essa venda entrou hoje dia 5… deve contar para o dia 5, na tv, no drive e no movimenta". Fechamento de novembro já passou; erro aqui vira erro no fechamento geral.
- `DATA_VENDA_FIXA = { '4841963': { card: '66162296', dia: '2026-12-05' } }` + `dataVendaFixa_(nu)`:
  - aba MoviMenta: "Data da proposta" = 05/12 → vai como `dataAssinatura` 05/12 no cadastro da API do MoviMenta (depois da pasta).
  - régua (`dp`) e TV (`fat` em `painelDadosCalc_`): a data do card 66162296 / da proposta é forçada para 05/12 (não usa a menor data).
- Drive: a pasta não leva data no nome; sai pela leitura do ASI (cód. 6 já está em `IMPLANTACAO.statusAsi`; 1.1.16 põe na aba).
- Só essa venda; o resto segue a regra da 1.1.14.

## 1.1.18 (320) — 05/12: trava da 1.1.16 (só de 05/12 em diante)
- Conferência "tem mais alguma venda que não subiu?": no `_orc_hist` há ~25 propostas PF de out–nov ainda em "Aguardando confirmação do cliente" (cliente nunca assinou) e 15 "Sem status" de 02/12 (R$ 240,86 cada, uma série de orçamentos). A 1.1.16 levaria as de cód. 6 para a aba MoviMenta → pasta → cadastro com data de NOVEMBRO (fechamento já passou).
- Correção: cód. 6 só entra na aba MoviMenta se o orçamento é de 05/12 em diante, ou se está em `DATA_VENDA_FIXA` (4841963). Assinado / Aguardando pagamento / Processado / Autorizado seguem como antes.

## 1.1.19 (321) — 05/12: 7 dias sem aceite do cliente → fora das contas + cancelar no MoviMenta
- Kalyl: "daqui em diante tudo que entrar no sistema entra pra contagem e fluxo… se ficar mais de 7 dias sem ser dado aceite pelo cliente você vai tirar do cálculo, e mandar cancelar no MoviMenta… de forma retroativa não daria certo". As ~25 antigas de novembro em cód. 6 ficam de fora (não contam, não sobem). Kelly (4841963) conta como entrada em 05/12 (1.1.17).
- `reguaIdx_`: proposta PF em "Aguardando confirmação do cliente" com início (máx. entre quando a situação foi vista e a Data da proposta) ≥ 05/12 (`MM_REGRA_ACEITE_DESDE`) e há mais de 7 dias → `parado` (sai da TV/painéis, mesmo se o card andou) e `R.semAceite[nu]`.
- Aba MoviMenta: já no MoviMenta → "🔁 Falta marcar Cancelada" com o motivo (ou cola o link e a automação cancela); ainda não subiu → nova situação "⛔ Não sobe — 7 dias sem aceite do cliente" (sem tarefa; não vai à API). Se o cliente aceitar (a situação muda), volta sozinha para o fluxo.
- `mmBaseCiclo_` (extras): ignora "sem aceite".

## Conferência 05/12 16:00 + 1.1.20 (322)
- 1.1.19 aplicada às 15:53 (implantação → versão 156; TV ✅). Leitura do ASI voltou (15:56: 720 orçamentos). Kelly 4841963 na aba MoviMenta com Data da proposta 05/12, "Falta cadastrar" (aguardando pasta). Nenhuma proposta antiga de novembro em cód. 6 entrou na aba.
- Pastas de implantação: "ERRO: Acesso negado: DriveApp." — uma conta do revezamento roda sem autorização do Drive; pastas paradas desde 04/12 11:15.
- 1.1.20: `implErroTxt_` grava o erro das pastas com data e a conta que tentou; `pastaPend` mostra "⚠ PENDÊNCIA … (erro do Drive: …)" na aba MoviMenta enquanto `IMPL_ERRO` existir (some quando uma rodada cria as pastas).

## 1.2.1 (323) — 05/12: a venda da Kelly é a 4844911
- Conferência 16:18: kalylsoarescorporativo@ e josekalyl@ rodam o script sem pedir autorização (Kalyl testou). Pastas voltaram a rodar (16:10: 4 atualizadas); a mensagem "Acesso negado: DriveApp" ainda é a antiga (sem conta) — falta testar automacao@.
- Kelly: a pasta da 4841963 não saiu porque o ASI devolve outro orçamento: 4844911, criado em 04/12 16:37, mesmo telefone e valor (R$ 1.043,15), titular Kelly, situação "Em digitação pela Concessionária" (cód. 11). A 4841963 (titular Patricia, cód. 6) foi substituída.
- `DATA_VENDA_FIXA` passa para a 4844911 (card 66162296, dia 05/12). Novo `MM_SUBSTITUIDA = { '4841963': '4844911' }`: fora da régua, da aba MoviMenta (fontes `_orc_hist` e linhas antigas) e do MoviMenta.
- Fonte `_orc_hist` da aba MoviMenta: aceita também "Em digitação pela Concessionária", com a mesma trava de data (só de 05/12 em diante, ou `DATA_VENDA_FIXA`).

## 1.2.2 (324) — 05/12: proposta atrasada não conta no mês novo
- Kalyl: "se você subir proposta atrasada, não é para contar para esse mês, a não ser aquela da Kelly… fora isso, só vale se for venda inserida de hoje em diante".
- Brecha achada: card SEM proposta na régua (ex.: as ~25 antigas em cód. 6 que não entram na aba) contava pela data em que o card entrou em Em contrato — se a vendedora mover agora, contaria em dezembro.
- `painelDadosCalc_` (`fat`): novo `orcCard` (card → nº válido em `_orcamentos` → data mais antiga do orçamento em `_orc_hist`, ou cadastro no MoviMenta). A data da venda é a menor entre card, régua e `orcCard`; depois a exceção `DATA_VENDA_FIXA` (Kelly 4844911 = 05/12). `MM_SUBSTITUIDA` ignorada.
- "Implantados no mês" continua pela data de implantação (regra combinada).

## Conferência 05/12 16:48 + 1.2.3 (325)
- 1.2.2 aplicada às 16:29 (TVs na versão 158 ✅; o PUT da implantação pela conta da vez deu 403, mas outra conta atualizou o link).
- Aba MoviMenta: 4841963 saiu; 4844911 (Kelly, Consolação/Vitor) entrou com Data da proposta 05/12, "Falta cadastrar", já com pasta (sem pendência) → a API cadastra na próxima leva com dataAssinatura 05/12.
- Pastas rodando (16:40). O "ERRO: Acesso negado: DriveApp." do _status era antigo e não saía porque só `valoresDoOrcamento_` apagava `IMPL_ERRO`. 1.2.3: `implantacoesAsi_` apaga `IMPL_ERRO` ao terminar bem.

## 06/12 — PROXIMA-SESSAO.md reescrito (passagem completa)
- Reescrito do zero para outra sessão entender tudo: regras firmes, esquema de versão, tabela das mudanças desta sessão (304 → 325), o que o sistema faz hoje (rodada, fila/plantão, TV de novembro × dezembro, fluxo proposta → TV → pasta → MoviMenta, regra dos 7 dias sem aceite, exceção da Kelly 4844911, travas do MoviMenta, Victor), pendências e como conferir.
- Sem mudança de código (continua 1.2.3 / 325).

## 06/12 — FECHAMENTO-NOVEMBRO.md (reunião de fechamento)
- Guarda a estrutura da apresentação de 7 telas: entrada, números por vendedor, parabéns, 2027, meta do mês, campanha de dezembro, encerramento. O conteúdo será escrito com o Kalyl.
- Tela 2: a implantação já está calculada, pelas planilhas de novembro da Mogi e da Verus (Consolação). A produção aguarda o relatório do SisWeb.
- Sem mudança de código (continua 1.2.3 / 325).
- Kalyl: fora do projeto mostra só valor, sem vidas. A tela 2 foi ajustada para isso.
- Rascunho das telas 1 e 3 a 7, com o texto do Kalyl. Meta de dezembro: R$ 7.500 e 13/13/12/12 vidas por vendedor. Prêmios sem valores. Faltam os 4 nomes e os prints.
- Kalyl: reunião só da Consolação; a Mogi terá a mesma apresentação com os resultados dela. O arquivo virou FECHAMENTO-NOVEMBRO-CONSOLACAO.md e foi criado FECHAMENTO-NOVEMBRO-MOGI.md. Meta 2027 = R$ 100 mil por mês. Dezembro Consolação: Gabrielly, Vitor Henrique, Karoline e Samia (13 vidas para Karoline e Gabrielly). Mogi: mesma meta, a confirmar.
- Kalyl: o Victor saiu da equipe. Conta no resultado de novembro (tela 2, total R$ 19.374,46 e 47 vidas), mas não na meta de dezembro. Sem frase individual na tela 3.
- Kalyl: tela 3 (parabéns) fica geral, sem frases individuais, nas duas equipes.
- Kalyl: meta de dezembro igual para todos, número fechado: R$ 7.500 e 15 vidas por vendedor (R$ 30.000 e 60 vidas por equipe; 120 vidas nas duas equipes). Substitui a divisão 13/13/12/12.
- Kalyl: tudo vale igual para Consolação e Mogi (meta, campanha, "melhor mês do ano", "primeiro mês juntos"). Só mudam os nomes e o resultado de novembro.
- Tela 6: imagens em `fechamento-novembro/` (um cartão por prêmio, o vale Riachuelo sozinho e a tela 6 pronta em 1920x1080). Fotos dos kits recortadas dos prints do Kalyl, sem preço; vale Riachuelo desenhado, sem valor.
- Status atualizado nos dois documentos: telas 1, 3–7 prontas; o que falta está marcado como FALTANDO (produção do SisWeb; na Mogi, também a diferença de R$ 283,00).
- Tela 3: texto do Kalyl (projeto novo, adaptação, melhor mês do ano), só com correção de português. Igual nas duas equipes.
- Tela 2 produção: relatório SisWeb (CSV do Kalyl, sem coluna de vendedor). Vendedor pelo nº da proposta (MoviMenta, Propostas MoviMenta, Implantações (Drive), _mm_base) e, sem isso, pelo cliente na planilha de novembro. Projeto = subproduto Hapvida "Condição Especial". Consolação R$ 54.432,59 (73 propostas; 6 sem vendedor; Guilherme 2 e Elaine 1 a confirmar). Mogi R$ 53.427,29 (106; 9 sem vendedor).
- Kalyl: Guilherme não entra na conta. Saíram as 2 propostas dele da produção da Consolação → total R$ 53.335,89 (71 propostas).
- Kalyl: neste fechamento (passado), vendas de outra promotoria que entraram no SisWeb contam para o vendedor dono do lead; a regra atual (outra promotoria fora) continua valendo daqui em diante e não muda. 11 propostas ligadas por `_outra_promotoria` + telefone do lead. Cada venda vai para a equipe do vendedor. Produção final: Consolação R$ 53.274,87 (5 PME sem vendedor, R$ 17.938,48); Mogi R$ 53.120,80. Guilherme: 3 propostas fora.
- Kalyl: vale o vendedor que estava com o card quando a venda fechou (não o dono do lead). Pelo histórico do funil: 4789715 → Wanderleia (card dela de 28/10; o da Samia só entrou em 10/11); 4800424 → Guilherme (card dele de 31/10 a 03/11; o da Kevelin só em 10/11) → fora. Final: Consolação R$ 52.955,17; Mogi R$ 53.175,43.
- Kalyl deu o vendedor de 4 PME da Consolação: Central Utilidades → Karoline; Rodrigo Meireles → Vitor H.; Camila Siqueira → Samia; Comércio S. Domingos → Vitor H. AM Buffet (R$ 8.121,86) → Karoline (confirmado). Produção da Consolação completa: R$ 52.955,17.
- Kalyl: diferença de R$ 283,00 da Mogi — vale a soma das linhas (R$ 23.882,90). Apresentações das duas equipes finalizadas, sem FALTANDO.
- `fechamento-novembro/BRIEFING-CLAUDE-DESIGN.md`: briefing completo das duas apresentações para o Claude Design (contexto, formato, paleta, regras, texto e números tela por tela, imagens, checklist).

## 07/12 — Regra: "quantas vendas fizemos"
- Kalyl: quando ele pergunta quantas vendas foram feitas, vale **proposta inserida no sistema** (produção), na data em que foi inserida. Não vale card movido no funil.
- Fim de semana 05–06/12: 4 propostas inseridas (Consolação 2: Vitor R$ 1.043,15 e Samia R$ 190,10; Mogi 2: Wanderleia PME R$ 413,38 com 2 vidas e Elaine R$ 185,53), total R$ 1.832,16 e 5 vidas. Fonte: aba MoviMenta e `_status` ("subiu depois da exportação").

## 1.2.4 (326) — 07/12: MoviMenta × TV não batiam no fim de semana
- Kalyl (prints 07/12, período 05–07/12): Hub Consolação R$ 2.109,63 (5 contratos) × TV R$ 1.503,08; Hub Mogi R$ 4.695,72 (10 contratos, 12 vidas) × TV R$ 185,53.
- Causa 1 (MoviMenta a mais): a fila automática (`mmUrgenteEnviar_` → `movimentaEnviar_`) cadastrou em 05–07/12 **12 propostas de out/nov** que estavam em "Falta cadastrar" e ganharam pasta no fim de semana (11 sem aceite do cliente + 4831066 Maria, R$ 246,80). O MoviMenta conta pela data do cadastro → entraram em dezembro. A trava da 1.1.18 só barrava a ENTRADA na aba, não o envio de linha antiga. Consolação: 4806704, 4817978, 4819553. Mogi: 4819947, 4799769, 4804383, 4809774, 4811317, 4814309, 4814412 (mesmo cliente da 4814309), 4831066. Gileade: 4808873.
- Causa 2 (TV a mais): Vitor H. com a Leidiane (4833912, R$ 269,83), cadastrada 03/12 → já contou em novembro (a 1.1.14 não pegou mais o vínculo card ↔ proposta).
- Causa 3 (TV a menos): Wanderleia PME 1244926 (R$ 413,38, 2 vidas, 05/12) não está no "Contrato + Impl." de Mogi.
- 1.2.4: `movimentaEnviar_` não envia proposta cuja Data da proposta é de ciclo anterior (só `DATA_VENDA_FIXA`). Anota na Observação.
- Pendente (decisão do Kalyl): o que fazer com as 12 já cadastradas; TV contar direto pelo MoviMenta em todo mês (hoje só em novembro, `CFG.MM_BASE_MANDA`).

## 1.2.5 (327) — 07/12: PF parada aguardando assinatura → tarefa do Kalyl "APAGAR do MoviMenta"
- Kalyl: "toda vez que uma proposta acontecer isso, você vai pôr na planilha do MoviMenta como uma ação para eu fazer: apagar proposta no MoviMenta pois está há mais de 7 dias aguardando assinatura". Daqui pra frente; o que ficou para trás ele já resolveu (apagou as 12 de out/nov à mão).
- Nova situação `MM_SIT.apagar` ("🗑️ APAGAR do MoviMenta (7 dias sem assinatura)"), quem faz: Kalyl, no topo da aba. Vale para PF da régua dos 7 dias (`reguaIdx_().semAceite`, proposta de 05/12 em diante) que JÁ está no MoviMenta. Se ainda não subiu: continua "Não sobe" (1.1.19).
- Feito ✔ → Status no MoviMenta "Excluída (7 dias sem assinatura)" → linha vira OK e não conta em nada. A API não mexe nessa linha (não cancela sozinha).
- Régua dos 7 dias: "Confirmação cliente" (texto do Planium) também conta como aguardando assinatura, além de "Aguardando confirmação".

## 1.2.6 (328) — 07/12: TV = MoviMenta (de dezembro em diante)
- Kalyl: "o número da TV tem que ser das propostas que foram para o MoviMenta; se eu cancelar uma proposta no MoviMenta ou apagar tem que sair da TV também; quando eu ticar na planilha você já entende que precisa remover".
- `CFG.MM_MANDA_DESDE = '2026-12'`: em `mmBaseCiclo_`, ciclo ≥ dezembro → `manda` sempre (não depende da exportação estar em dia). Conta:
  - aba MoviMenta: proposta com status no MoviMenta (subiu pela API ou ticada), Data da proposta no ciclo (exceção `DATA_VENDA_FIXA`);
  - base exportada: cadastrada no ciclo (pega o cadastro à mão, ex.: fora do projeto — esse só aparece depois de exportar).
- Sai da conta: "Falta cadastrar" (ainda não está no MoviMenta), tarefa APAGAR (7 dias sem assinatura), Status no MoviMenta cancelada/excluída (ticou Feito ✔ em "marcar Cancelada" ou "APAGAR"), proposta de mês anterior (mesmo se cadastrada agora — ex.: as 12 de out/nov e a Leidiane 4833912).
- `R.soProd`: "Implantados no mês" continua pela data de implantação (PipeRun/ASI), não pela base.
- Esperado 05–07/12: Consolação Vitor H. R$ 1.043,15 (Kelly) + Samia R$ 190,10 = R$ 1.233,25 · 2 vidas; Mogi Elaine R$ 185,53 + Wanderleia R$ 413,38 (PME Vanilda) = R$ 598,91 · 3 vidas.

## 1.2.7 (329) — 07/12: a aba MoviMenta avisa o que apagar
- Kalyl: "me fala na planilha se preciso apagar algo ou cancelar".
- Proposta de mês anterior que subiu no MoviMenta no mês atual (carimbo "API MoviMenta dd/MM … cadastrada/respondeu 200" no ciclo atual, Data da proposta de ciclo anterior, fora `DATA_VENDA_FIXA`) → tarefa "🗑️ APAGAR do MoviMenta" (quem: Kalyl), com o motivo no "O que fazer". Hoje: as 12 de out/nov que subiram em 05–07/12.
- Rótulo da situação passou a ser só "🗑️ APAGAR do MoviMenta" (o motivo — 7 dias sem assinatura ou mês anterior — vai no "O que fazer"). Feito ✔ → "Excluída pelo Kalyl" → OK, fora das contas.
- Ajuste da Leidiane e da Vanilda na TV: resolvido pela 1.2.6 (TV pelo MoviMenta, não pelo card). Card no PipeRun não foi mexido.

## 1.2.8 (330) — 07/12: tudo que o Kalyl precisa fazer vai para a aba MoviMenta como tarefa
- Kalyl: "faz todas as atualizações que precisam ser feitas irem para a planilha como tarefas, pois eu irei atualizar tudo por lá e você vai verificando e ajustando".
- Tarefas da aba (com caixa "Feito? (✔)"): 🗑️ APAGAR do MoviMenta (7 dias sem assinatura · mês anterior que subiu no mês atual) · 🗑️ EXCLUIR a DUPLICADA · 🗑️ EXCLUIR (outra promotoria) · ⏳ Falta cadastrar · 🔁 Falta mover para Implantada · 🔁 Falta marcar Cancelada · 🙋 Validação SISWEB · 📝 Falta completar o cadastro. Ticou → em até 15 min a automação confere e tira da TV o que foi cancelado/apagado (1.2.6).
- Novo: proposta de mês anterior que NÃO está no MoviMenta → "⛔ Não sobe — proposta de mês anterior" (cinza, sem tarefa). Era "Falta cadastrar" (4817998, 4836701), mas a 1.2.4 não deixa subir e o Kalyl disse que o passado está resolvido.
- Novo: exportação do MoviMenta com mais de 48 h (ou sem arquivo) → "📥 TAREFA DO KALYL: exportar…" no começo da linha 1 da aba.
- Conferência: sessão agendada para olhar a aba e o `_status` ao longo do dia e ajustar.

## 1.2.9 (07/12/2026) — conferência das 9h13 da aba MoviMenta
- Achado 1: a 1.2.8 fez as propostas **repetidas** de mês anterior (ex.: 4796980, 4800188, 4804200, 4808856, 4814380, 4837660) aparecerem como "⛔ Não sobe — proposta de mês anterior" em vez de "✅ Repetida — não vai ao MoviMenta". Correção: a regra de repetida também troca o rótulo "mês anterior". Só rótulo — nada sobe, nada conta, nenhuma tarefa nova.
- Achado 2: a Observação de repetida que também está no MoviMenta (ex.: 4790542) acumulava um "⚠" a cada rodada. `limpa` agora tira o "⚠" junto e os que sobraram.
- Conferido e OK: 12 tarefas APAGAR (Kalyl), nenhum Feito ✔ marcado ainda, tarefa de exportar a base no topo. 4790542/4803331/4818696 como OK é de propósito (MM_MANTER_ANALISE).
- VERSAO_CODIGO 331.

## 1.2.10 (07/12/2026) — motivo claro em CANCELAR e APAGAR
- Kalyl: "quando você mandar cancelar uma proposta preciso do motivo claro… e quando apagar o motivo também (ex.: foi cadastrada mas nem evoluiu)".
- "O que fazer" agora sempre traz **MOTIVO:** com a situação na Hapvida entre aspas:
  - APAGAR (mês anterior): proposta de dd/MM (há N dias), cadastrada por engano em dd/MM; se não evoluiu, "e nem evoluiu: na Hapvida continua ...".
  - APAGAR (7 dias): "foi cadastrada mas não evoluiu — o cliente não assinou: na Hapvida está ... desde dd/MM".
  - CANCELAR: "na Hapvida ela está ..." (+ "o cliente recusou" / "o cliente não pagou"); 7 dias sem assinatura e cancelada informada também com MOTIVO.
- Só texto; regras e contas iguais. VERSAO_CODIGO 332.

## 1.2.11 (07/12/2026) — fila do Vitor Henrique fechada
- Kalyl (autorização explícita): "trava a fila do vitor henrique e distribua os leads novos dele parados para os vendedores da consolação".
- `ORDEM_KALYL` nova (id `2026-12-07-vitor-henrique-fecha`): fecha a fila do Vitor Henrique Souza dos Santos e passa **só os cards abertos dele em Novo lead** para quem é da Consolação com a fila aberta (Samia, Karoline, Gabrielly); recebe primeiro quem tem menos Novo lead. Os outros cards dele (já atendidos) ficam com ele.
- `igualarNovoLeadTodos_` ganhou `paraEquipe` (destino só de uma equipe). Cada card movido ganha nota "Redistribuído" no PipeRun; na planilha só a aba do mês muda a Vendedora.
- Fila reabre só com ordem do Kalyl (menu ▶ abrir fila). VERSAO_CODIGO 333.
- 1.2.12 (334): a redistribuição gravava a Vendedora na `_registros` (coluna 9) — contra a regra "_registros: nunca editar". Tirado antes de rodar; só a aba do mês é atualizada.

## 1.2.13 (07/12/2026) — APAGAR e DUPLICADA conferidos; trava para data vazia
- Kalyl resolveu as 12 APAGAR e as 5 DUPLICADAS e rodou o menu às 10:38: as 12 ficaram "Excluída pelo Kalyl" e as 5 duplicadas OK. Kalyl confirmou: números do MoviMenta e da TV batem.
- Achado: depois dessa rodada, várias linhas da aba ficaram com Data da proposta / Entrou em / Atualizado em VAZIAS (causa não identificada — as datas existiam na hora de ordenar). Risco: sem data, a regra "mês anterior" (1.2.4/1.2.8) não pegaria e proposta antiga poderia subir.
- Correção: (1) `movimentaEnviar_` não sobe proposta sem Data da proposta na aba (exceto DATA_VENDA_FIXA); (2) "mês anterior"/APAGAR usam a data de várias fontes (seed, aba, orçamentos, cadastro), não só a célula; (3) `retrabData_` nunca devolve data inválida. VERSAO_CODIGO 335.

## 1.2.14 (07/12/2026) — redistribuição SEMPRE em partes iguais
- A 1.2.11 passou os 55 Novo lead do Vitor Henrique "para quem tinha menos" → Samia 40 · Karoline 11 · Gabrielly 4. Kalyl: "iguala os cards entre as três · você nunca pode distribuir colocando mais para um ou para outro, sempre deve ser igual e justo, isso é algo que nunca pode acontecer".
- REGRA FIXA: passar os cards de alguém (fila fechada, desligado etc.) = partes IGUAIS entre quem recebe (rodízio, diferença máxima de 1), sem olhar quantos cada um já tinha. `igualarNovoLeadTodos_` com `so` agora sempre faz assim.
- `igualarRedist_` (IGUALAR_REDIST, id `2026-12-07-vitor-igualar`): acha os cards abertos em Novo lead da Samia/Karoline/Gabrielly com a nota "fila do Vitor fechada" e iguala (19/18/18 se continuarem 55). Só troca o dono entre as três; nota no card; Vendedora só na aba do mês (_registros não muda). Linha nova no _status: "Leads do Vitor Henrique igualados". VERSAO_CODIGO 336.

## 1.2.15 (07/12/2026) — Novo lead da Consolação igualado entre as 3
- Kalyl (print: funil OPTAS CONSOLAÇÃO | SAÚDE, Novo lead 176): "faça com que esses 176 fiquem justo entre as 3 que estão trabalhando hoje, e se tiver com ela permanece com ela, só distribua o que não tiver com elas e faça igualar para as 3".
- `consolIgualar_` (CONSOL_IGUALAR, id `2026-12-07-consolacao-176`): cards ABERTOS em Novo lead do funil da Consolação. O que é da Samia/Karoline/Gabrielly fica com ela; só os de outros donos são passados, um a um, para quem das três tem MENOS no momento. Nota no card; Vendedora só na aba do mês (_registros não muda). Linha no _status: "Novo lead da Consolação igualado".
- A igualação da 1.2.14 (mexer nos 55 do Vitor entre as três) foi DESLIGADA antes de rodar (IGUALAR_REDIST = null) — contrariava "se tiver com ela permanece com ela".
- Se os cards de outros donos não bastarem para igualar, fica o mais perto possível e o _status mostra antes/agora. VERSAO_CODIGO 337.

## 1.2.16 (07/12/2026) — valor nos cards volta a rodar + SUPERVISOR
- Kalyl: "o preenchimento de valores não está funcionando nos cards… essas coisas não podem ir parando de funcionar, quero um supervisor de olho se tudo que o sistema precisa fazer está sendo feito".
- Causa: `valoresMinimos_` só rodava no FIM da rodada (`Date.now()-t0 < 240 s`); as rodadas de hoje não chegavam lá (última rodada completa 09:44) → última passada 02:22, 598 cards sem valor. Na passada das 02:22: 24 tentados, 0 gravados, 0 sem preço — os pulados não eram contados.
- Correção: valor mínimo atrasado há 30+ min roda logo no COMEÇO da rodada (45 s). O resumo agora mostra "já tinham valor" e "erro ao gravar no PipeRun".
- SUPERVISOR (`supervisor_`, lista `SUPERVISOR`): a cada rodada confere a última execução de: rodada completa (30 min), foto do funil (3 h), valor nos cards (45 min), aba MoviMenta (30 min), pastas de implantação (90 min), TVs/painel (60 min), autocorreções (8 h), jornada no ASI (4 h). Atrasada → linha "🛡️ Supervisor" no _status. Mais de 2x o limite → e-mail ao Kalyl (EMAIL_ERRO), no máximo 1 por tarefa a cada 6 h, só das 7h às 22h (nunca entre 23h e 6h). VERSAO_CODIGO 338.

## 1.2.17 (07/12/2026) — por que as rodadas não terminam
- Kalyl: "descobre agora por que as rodadas não terminam e corrige e coloca os valores em todos que estão pendentes de forma imediata e prioritária".
- Diagnóstico (pelo _status): a conta PRINCIPAL (automacao@) não roda desde 08:29 (última "rodada" dela no revezamento). Desde então só as contas de reforço rodam (josekalyl 46/75 min; corporativo 0/75). Última rodada completa 09:44; nenhum erro gravado → as rodadas morrem por TEMPO (limite de 6 min do Apps Script): vários passos do fim da rodada não tinham limite de tempo (relatório semanal, duplicados, repetidos, abordagem, vinculados, Kolmeya, WhatsApp, retrabalho, relatório do funil, desempenho do mês) → a rodada era cortada antes de marcar "rodada OK" e antes do valor mínimo/foto do funil/TVs.
- Correção: (1) esses passos só rodam se a rodada tiver menos de 4min45s (`Date.now() - t0 < 285000`) — a rodada chega ao fim; (2) cada rodada grava o passo em que está (RODADA_PASSO); se a anterior não terminou, fica RODADA_MORREU e o supervisor mostra onde parou; (3) supervisor vigia a conta principal (30+ min sem rodar → ⚠ no _status; 60+ min → e-mail, 7h–22h); (4) valor nos cards = PRIORIDADE: enquanto houver card sem valor, roda no começo de TODA rodada (90 s).
- A conta principal parada precisa de olho humano (Apps Script com automacao@ → Execuções/Acionadores): pode ser cota diária de tempo ou acionador apagado. VERSAO_CODIGO 339.

## 1.2.18 (07/12/2026) — Data da proposta nunca muda sozinha
- Conferência das 11h13: depois das rodadas de 10:38/10:49, 27 propostas de 03–05/12 (ex.: 537763, 1074571, 4781098, 4799471, 4844813, 4845030, 1244926, 4785672, 4823542) estavam com Data da proposta = 07/12 (a célula tinha ficado vazia e o código caiu no "hoje"). Com 07/12, as de 03–04/12 contariam em DEZEMBRO na TV.
- Datas restauradas à mão na aba (valores de 09:13: 03/12, 04/12 ou 05/12).
- Código: memória `MM_DATA_PROP` (nº → data). Uma vez conhecida, a data da proposta vem dela antes de qualquer outra fonte e nunca é trocada. VERSAO_CODIGO 340.

## 1.2.19 (341) — 07/12/2026
- Ordem do Kalyl: "por enquanto roda somente nas duas a atualizações de valores apenas".
- As contas de reforço (as 2 Gmail) agora só fazem `valoresMinimos_` (até 200 s por rodada), depois o supervisor e o `_status`, e saem. Respeitam o teto do dia (REFORCO_MAX_MIN) e a cota.
- Todo o resto (fila, TV, MoviMenta, igualar Consolação etc.) fica só com a conta principal.
- Chave: `CFG.REFORCO_SO_VALORES` (true). Para voltar ao normal, basta pôr false.

## 1.2.20 (342) — 07/12/2026
- Kalyl: "posso ligar para rodar em todas e fazer com que toda a automação fique revezando".
- `REFORCO_SO_VALORES` = false: todas as contas voltam a fazer a automação inteira. O valor nos cards continua como prioridade no começo de toda rodada.
- Conta de reforço que já gastou o teto do dia (REFORCO_MAX_MIN 75) nem pega a trava. A conta de e-mail só drena e-mails.
- `vezDeOutraConta_`: entre as contas de reforço, quem rodou 10+ min a mais hoje cede a vez para quem rodou menos (viva nos últimos 12 min e com cota). Assim o tempo é gasto por igual. A principal nunca cede por isso.
- Auditoria: com várias contas, só a 1ª do horário roda. Diária: 1x por dia (AUDITORIA_DIARIA_DIA). Periódica: intervalo de 150 min (ULTIMA_AUDITORIA). Não há mais e-mail repetido.
- Para ligar uma conta nova: ela precisa ser editora da planilha (e das pastas do Drive). Abrir a planilha com ela → menu "Ligar a automação nesta conta (troca de conta)" → autorizar.

## 1.3.1 (343) — 07/12/2026
- Kalyl: "uma função onde eu apenas rodo naquela conta e tudo é liberado e permitido rodar naquela conta de uma vez só".
- Nova função `liberarEstaConta()`, também no menu ⚙️ Leads GNDI → "🔓 LIBERAR e ligar esta conta no revezamento". Roda 1x na conta:
  - O Google pede todas as permissões numa tela só.
  - Liga os agendamentos só dessa conta.
  - Zera o freio de cota dela e a registra no revezamento na hora.
  - Confere e mostra o que falta: editora da planilha, editora da pasta de implantação, e-mail, API do Apps Script.
- Não troca a CONTA_DONA nem mexe em lead, card ou dado. O log não leva e-mail.

## 1.3.2 (344) — 07/12/2026
- `liberarEstaConta`: quem edita pelo link, grupo ou domínio não aparece em getEditors(). Por isso a planilha dava "NÃO é editora" mesmo com a conta rodando o menu. Agora também conta como editora se o compartilhamento do arquivo/pasta é "Editor" por link ou domínio.

## 1.3.3 (345) — 07/12/2026
- O `_status` estava congelado desde 11:14 mesmo com o código sendo atualizado, sinal de que as rodadas começam e morrem antes do fim, onde o status era gravado.
- Agora, se o status tem mais de 10 min (STATUS_GRAVADO_TS), ele é gravado logo no começo da rodada, depois do supervisor. Com isso dá para ver qual conta roda, onde a rodada anterior morreu (RODADA_MORREU) e os valores.

## 1.3.4 (346) — 07/12/2026
- Causa das rodadas que não terminavam: a busca de leads (`sincronizar_`) tinha 240 s fixos e começava perto dos 200 s. Isso passava dos 6 min (360 s), o Google matava a execução e o fim da rodada (status, ULTIMA_RODADA_OK) nunca acontecia.
- Agora `TEMPO_MAX_BUSCA_SEG` = o que sobra até 270 s (mínimo 25 s) e `PIPERUN_TEMPO_MAX_SEG` = o que sobra até 290 s (mínimo 20 s). O valor mínimo "urgente" só roda se a rodada estiver abaixo de 150 s.
- Supervisor vigia mais 5 tarefas: status gravado (20 min), auditoria interna (240), leitura do ASI (180), propostas do Planium (60), outra promotoria (360).

## 1.3.5 (347) — 07/12/2026
- Correção de nomes: pelo `versaoTxt_`, 343–346 são 1.3.1–1.3.4, não 1.2.21–1.2.24. Os rótulos foram corrigidos aqui e nos comentários.
- 12:23: a rodada voltou a terminar (OK 12:07). Valores pendentes caíram de 513 para 205. As 4 contas aparecem no revezamento. Uma rodada da corporativo morreu aos 246 s na fase "relatório do funil / TVs / ASI / implantação / valores".
- Agora `passo()` marca cada tarefa pesada dessa fase e a foto do funil, e o supervisor mostra exatamente onde morreu.
- Tetos de tempo:
  - TV cache: começa só abaixo de 240 s.
  - valoresVinculados: só abaixo de 270 s.
  - Jornada nas contas de reforço: só abaixo de 200 s.

## 1.3.6 (348) — 07/12/2026
- Causa principal das rodadas morrendo hoje: `forcarTudo_` zerava todas as esperas (pastas, Planium, MoviMenta, painéis, TV, fora do projeto…) a cada versão nova. A rodada seguinte fazia tudo pesado de uma vez, passava dos 6 min e morria. Com ~10 versões hoje, viraram rodadas morrendo em série (corporativo e kalyl0709 com 0 min registrados, porque nunca chegavam ao `finally`).
- Agora só força quando FORCAR_TUDO = '1' (pedido explícito).
- `passo()` agora marca cada tarefa do começo da rodada também.
- Tetos no começo da rodada:
  - painéis: < 90 s
  - fora forçado: < 60 s
  - plantão: < 130 s
  - Victor: < 140 s
  - ajuste de cards: < 150 s
  - MoviMenta urgente: < 120 s
- Regra para mim: evitar várias versões seguidas no mesmo dia. Juntar as mudanças.

## 1.3.7 (349) — 07/12/2026
- A foto do funil (`monitorarFunil_`, ~4.700 cards sem limite de tempo) começava no meio da rodada (até 200 s) e matava a rodada aos 6 min. Resultado: foto parada desde 06:31 e o supervisor mostrando "parou em foto do funil".
  - Agora, com a foto atrasada 90+ min, ela é a única tarefa da rodada, logo no começo, com o tempo inteiro.
  - Se falhar, só tenta de novo após 20 min (FUNIL_FOTO_TENT).
  - A chamada normal só começa abaixo de 60 s.
- Bug corrigido: `runtimeHoje_` da principal (suf '') apagava as chaves RUNTIME_<conta>_<data> das contas de reforço. Por isso elas mostravam 0/75 min e o teto delas não valia. Agora só apaga RUNTIME<suf>_<8 dígitos> da própria conta.
- Achado no _status: pastas de implantação com "Acesso negado: DriveApp" na kalylsoarescorporativo, que precisa rodar o 🔓 LIBERAR.

## 1.3.8 (350) — 07/12/2026
- Kalyl: "não precisa ficar pegando a base do MoviMenta, só quando eu precisar".
  - MM_BASE_VALIDADE_H = 10 anos: o arquivo não "vence" mais.
  - Sai a tarefa "📥 exportar as propostas" da aba MoviMenta e o "exporte de novo" do status.
  - A TV segue pela aba MoviMenta (pos), como antes.
- Kalyl: "kolmeya e evolution é coisa futura".
  - CFG.KOLMEYA_LIGADO = false: não chama mais a API (dava 403 a cada rodada). Status: "desligado (coisa futura)".
  - Evolution: fica como está. É passivo: só processa se o webhook mandar mensagem, e não faz chamada nem dá erro sozinho.
- Planium: as leituras principais funcionam (propostas enviadas, datas de implantação, leads). Só a leitura extra "PME em digitação" falha: ela testa nomes de lista adivinhados (andamento, digitacao…) e o portal não devolve lista em nenhum.
  - Agora grava no status os nomes dos campos que o Planium devolveu (sem dado pessoal), para achar o nome certo da lista.

## 1.3.9 (351) — 07/12/2026
- 14:27: nenhuma rodada completa desde 13:24. Última incompleta parou em "pedidos / ordens" aos 193 s (kalyl0709).
- `passo()` agora marca cada tarefa da fase pedidos/ordens: pedidos do menu, igualar Consolação, ordem do Kalyl, dono do PipeRun, motivo dos perdidos, mover perdidos, pastas (nome).
- Tetos novos:
  - dono do PipeRun: < 150 s
  - motivo dos perdidos: < 160 s
  - pastas (nome): < 170 s
- A foto do funil em prioridade (1.3.7) só entrou às 14:24, junto com a 1.3.8.

## 1.3.10 (352) — 07/12/2026
- 14:54: ✅ a foto do funil voltou (14:54, 201 movimentações hoje), por causa da 1.3.7. Valores em 0 pendentes.
- Ainda sem rodada completa desde 13:24. A última morreu em "sincronizar leads", que começou aos 305 s (corporativo).
- Agora `passo()` mede a duração de cada passo (RODADA_TEMPOS). Quando a rodada morre, vai para RODADA_TEMPOS_MORREU e o supervisor mostra os 5 passos mais lentos.
- Rodada atrasada: depois de buscar os leads e enviar ao PipeRun, se já passou de 250 s (e sem erro), ela fecha na hora (passo fim, ULTIMA_RODADA_OK, status). O resto fica para a próxima rodada.
- Planium "em digitação": o diagnóstico da 1.3.8 mostrou que o portal responde só {propostas} sem lista para andamento/emandamento/em_andamento/abertas. Os nomes testados não existem. Fica para quando houver o nome certo da lista; não afeta a venda.

## 1.3.11 (353) — 07/12/2026
- Planium "em digitação": o diagnóstico mostrou que o portal devolve o campo `propostas`, mas não como lista. Se vier como objeto (mapa), passa a usar os valores. O status agora mostra também o tipo do campo (null/string/object), caso ainda não dê.

## 1.3.12 (354) — 07/12/2026
- Proposta 4846513: feita direto no ASI, sem card no PipeRun. O telefone com que o cliente entrou também não está no _registros. O Kalyl informou (via Valdecir) que é cliente da Kevelin.
- Entrou em `MM_VEND_INFORMADA` como Kevelin Diniz. Com isso a equipe vira Mogi, a API do MoviMenta cadastra e conta para ela na TV e nos painéis. Sem dado pessoal no código.

## 1.3.13 (355) — 07/12/2026 — tarefas paradas voltam a rodar
- Status 15:43: rodada morrendo em "sincronizar leads" (aba MoviMenta 102 s no começo); Jornada parada 19 h, outra promotoria 9 h, pastas 2 h ("Acesso negado: DriveApp" na kalyl0709); PME em digitação com `propostas=null`.
- Prioridade no começo da rodada: a mais atrasada entre Jornada (4 h), outra promotoria (6 h) e pastas (90 min) ganha uma rodada só para ela (no máx. 1 a cada 20 min, PARADA_TENT), como a foto do funil.
- Conta que leva "Acesso negado: DriveApp" fica 6 h sem tarefas do Drive (SEM_DRIVE<suf>); as outras contas fazem.
- Aba MoviMenta no começo só até 40 s (antes 70 s); busca de leads com folga até 230 s (antes 270 s).
- Planium "em digitação": `propostas=null` em todas as listas = nenhuma PME em digitação (não é mais erro).

## 1.3.14 (356) — 07/12/2026 — proposta 4846513 ligada ao card
- Kalyl mandou o telefone do cliente ("esse é o cliente certo"): é o lead da Kevelin (Mogi), card 66247377.
- `MM_CARD_INFORMADO` (proposta → card) entra na busca única de card (`cardIdx_`), antes das outras fontes. Nada muda no PipeRun: só liga a proposta ao card que já existe.

## 1.3.15 (357) — 07/12/2026 — pastas de implantação só na conta principal
- Pastas sem atualizar desde 00:48: "Acesso negado: DriveApp" na kalyl0709 e na kalylsoarescorporativo (a pasta é da organização; as Gmail não acessam pelo script). As contas de reforço chegavam primeiro, falhavam e ainda marcavam IMPL_ULTIMA, então a automacao@ esperava mais 30–90 min.
- `semDrive_` = verdadeiro para toda conta que não é a principal. Pastas (urgente, nome/status, rotina e prioridade) só rodam na automacao@.

## 1.3.16 (358) — 07/12/2026 — aba MoviMenta parada ganha rodada própria
- 1.3.15 resolveu as pastas (18:12: 6 atualizadas, sem erro). Mas a aba MoviMenta ficou sem atualizar desde 16:58 (no começo da rodada só roda até 40 s; no fim a rodada não chega).
- Entra na prioridade de tarefas paradas: MM_FILA_TS com mais de 45 min → uma rodada só para `movimentaFila_(props, true)`.

## 1.3.17 (359) — 07/12/2026 — anexar documentação + proposta emitida na pasta
- Kalyl: "todas as propostas que estiverem sem documentos precisam ficar pendente de anexar a documentação" — critério escolhido: **sem anexo no MoviMenta** (coluna "Anexos no MoviMenta" ≠ "Com anexos"); quem faz: **Equipe do Kalyl**.
  - Nova SITUAÇÃO `📎 Pendente anexar documentação` (MM_SIT.anexar): só para proposta que já está no MoviMenta, não cancelada/excluída, que seria ✅ OK. Outras tarefas (cadastrar, mover, cancelar…) vêm antes.
  - Feito ✔ → coluna "Anexos no MoviMenta" = "Com anexos" (fica gravado) e a linha vira ✅ OK. Não muda contas/TV (a TV conta pelo status no MoviMenta).
- Kalyl: "todas as propostas dentro do drive com um print do sistema da proposta emitida" — Apps Script não tira print; escolha do Kalyl: **os dois**.
  - PF: ao montar a pasta, procura no contrato do ASI um PDF da proposta (que não seja documento do cliente) → `00 - Proposta emitida (ASI).pdf`; se não houver → `00 - Proposta emitida (espelho do sistema).pdf` (dados da proposta, sem CPF).
  - PME: o `01 - Contrato (proposta) Planium.pdf` já é o oficial; sem ele → espelho.
  - Pastas que já existem: `propEmitidaPastas_` (passo "pastas (nome)", só conta principal, 20 pastas por vez) cria o espelho onde falta. Memória PROP_EMIT_OK; resumo no _status (linha das pastas).

## 1.3.18 (360) — 07/12/2026 — proposta sem data real (4814684)
- Conferência 19:13: 4814684 (PF, nº de meados de novembro, vendedor Victor — desligado) apareceu como "⏳ Falta cadastrar" com Data da proposta 07/12. Não está no histórico do ASI; a data era a de entrada na aba, memorizada pela 1.2.18 → furava "mês anterior não sobe".
- O nº do ASI é sequencial: sem data real, usa a data do nº anterior mais próximo no `_orc_hist` (até 3.000 nºs). Só substitui a memória quando ela é 7+ dias mais nova que a estimada (não mexe em virada de mês por 1–2 dias). Histórico do ASI vale antes da memória.

## 1.3.19 (361) — 07/12/2026 — caixa "Feito? (✔)" com FALSE
- Kalyl: "tomei um FALSE no ticar". Com as ~90 tarefas novas da 1.3.17, a inserção de caixas por RangeList (célula a célula) falhou e as células ficaram com o texto FALSE (e o resto da formatação não rodou: linhas ficaram verdes).
- Agora: `setDataValidations` com regra de caixa de seleção na coluna inteira (null onde não há tarefa), em try — uma chamada só.

## 1.3.20 (362) — 07/12/2026 — cores da aba MoviMenta + texto do anexar
- Kalyl: "faz as cores ficarem harmônicas, a cor não faz sentido com o que precisa fazer". 4 cores pelo tipo de ação: 🟧 fazer no MoviMenta (cadastrar, mover, completar, anexar, SISWEB) · 🟥 tirar do MoviMenta (cancelar, apagar, excluir, duplicada) · 🟩 ok · ⬜ não sobe. Legenda na linha 1.
- "Pendente anexar": das 82, 42 estão "Sem anexos" (confirmado) e 40 nunca foram conferidas (coluna vazia/—; a API do MoviMenta não informa anexos). O texto da tarefa agora diz qual é o caso; se já tiver anexo, só marcar Feito.

## 1.4.1 (363) — 07/12/2026 — principal não fica 6 h sem Drive
- 19:44: "Acesso negado: DriveApp" na automacao@ (que tinha feito as pastas às 18:12 e 15 espelhos às 19:17). Pela 1.3.13 isso deixaria a principal 6 h sem pastas. `semDrive_` agora = só "não é a conta principal"; a principal tenta de novo na próxima vez.

## 1.4.2 (364) — 07/12/2026 — fichas com COMPROVAÇÃO (para a diretoria)
- Kalyl: "vendemos tanto que a diretoria não está acreditando que o número é real… inclua na ficha do contrato, a ficha deve mostrar tudo e eu anexarei a ficha".
- Ficha PF ("00 - Ficha completa"): faixa "🔎 Comprovação" no topo + seção "COMPROVAÇÃO — DADOS LIDOS DIRETO DO SISTEMA DA HAPVIDA (ASI)": sistema de origem, nº do orçamento, ID do orçamento no ASI, status atual no ASI, criada no ASI em (`_orc_hist`), implantada na Hapvida em (`_impl_datas`), valor e vidas do contrato, status no MoviMenta, link da pasta. Também vai para a planilha "Dados para cadastro".
- Ficha PME ("00 - Ficha da proposta PME"): faixa de comprovação (lido do Planium, status, implantada em, status no MoviMenta, se o contrato oficial do Planium está na pasta, link).
- Todas as fichas refeitas uma vez, aos poucos (PF: IMPL_V3_COMPROV; PME: assinatura 'c1'). Também refaz quando o status no MoviMenta muda.
- O espelho "00 - Proposta emitida (espelho do sistema)" da 1.3.17 continua (não é prova — é gerado pela automação; a prova é a ficha + contrato oficial).

- Correção de rótulo: 363 = 1.4.1 e 364 = 1.4.2 (eu tinha escrito 1.3.21 / 1.3.22; versaoTxt_ vira a casa do meio a cada 20).

## 1.4.3 (365) — 07/12/2026 — proposta emitida com rodada própria
- 21:09: espelhos parados em 15 desde 19:17. O passo "pastas (nome)" (que chama `propEmitidaPastas_`) fica depois de "motivo dos perdidos" (que chegou a levar 211 s) e só roda até 170 s — não era alcançado.
- Entra na prioridade de tarefas paradas: PROP_EMIT_TS com 25+ min e ainda há pasta sem a proposta emitida (PROP_EMIT_PEND) → rodada só para `propEmitidaPastas_(40)` + nome das pastas. Só na conta principal.

## 1.4.4 (366) — 07/12/2026 — fichas/pastas paradas desde 18:12
- 21:56: proposta emitida andou (55 pastas), mas pastas/fichas paradas desde 18:12 e erro "Acesso negado: DriveApp" às 21:33 na kalyl0709.
- Causa 1: `valoresDoOrcamento_` (leitura do ASI, roda em qualquer conta) chamava `implantacoesAsi_` direto → Gmail tentava o Drive. Agora só se `!semDrive_`.
- Causa 2: a vez da "tarefa parada" (PARADA_TENT, 20 min) era uma só para todas as contas — as Gmail gastavam a vez (sem poder fazer pastas) e a principal quase nunca pegava. Agora é por conta (`PARADA_TENT` + sufixo).

## 1.4.5 (367) — 08/12/2026 — diagnóstico das pastas paradas
- Manhã 08/12: proposta emitida em 143 pastas (quase todas). Mas pastas/fichas (com comprovação) paradas desde 23:35 de 07/12 (8 h), com a automacao@ rodando.
- PARADA_RES (só na principal): se a vez da tarefa parada pulou por cota/freio, fez qual tarefa (e o atraso), "nada atrasado" ou erro. Aparece no _status na linha das pastas.

## 1.4.6 (368) — 08/12/2026 — pastas/fichas com preferência na principal
- 08:13: pastas/fichas ainda paradas desde 23:35 de 07/12 (supervisor: 9 h). O diagnóstico da 1.4.5 não apareceu: a principal estava dentro dos 20 min de espera, caso que não era registrado.
- Causa provável: na vez da tarefa parada, a principal escolhia a mais atrasada (Jornada/outra/MoviMenta), que as Gmail também fazem. Pastas e proposta emitida só a principal faz (Drive).
- Agora, na principal, pastas/emitida atrasadas vêm primeiro. O diagnóstico registra também "aguardando a vez (x de 20 min)" e a última tarefa feita. Se uma rodada da principal morrer, o status mostra onde (PARADA_MORREU).

## 1.4.7 (369) — 08/12/2026 — a principal voltou a rodar de verdade
- 09:00: 1.4.6 aplicada (08:19), mas as pastas continuavam paradas. A principal aparecia com "última rodada 08:54", porém com as mesmas 3.903 chamadas desde 08:08 e sem nenhum diagnóstico.
- Causa: o registro da conta acontece antes da trava. A principal disparava e não conseguia a trava (10 s), porque as rodadas das Gmail (até 4 min) ocupavam tudo. Por isso pastas/fichas (só a principal tem Drive) pararam desde 23:35 de 07/12.
- Agora a principal marca que quer a vez (PRINC_QUER) e espera a trava até 30 s. As Gmail não começam rodada enquanto a principal quer e ainda não conseguiu (PRINC_OK), por no máximo 15 min.

## 1.4.8 (370) — 08/12/2026 — fichas com comprovação mais rápido
- 1.4.7 funcionou: a principal voltou a rodar (09:19, "fez pastas") e 4 pastas foram atualizadas às 09:20.
- Porém só 6 fichas por vez, a cada 30 a 90 min. Refazer as ~160 fichas com comprovação levaria o dia.
- Agora, enquanto houver fichas pendentes (IMPL_PEND), a vez da tarefa parada pega as pastas a cada 20 min e faz até 15 por vez. Nas outras rodadas continuam 6.

## 1.4.9 (371) — 08/12/2026 — toda tarefa com MOTIVO
- Conferência das 11:13: 3 tarefas novas, todas propostas deste mês e dentro das regras. São 2 PME "Falta cadastrar" (08/12) e "Falta mover para Implantada" da 4846513 (Processado na Hapvida, Em Análise no MoviMenta). Porém essas tarefas não tinham MOTIVO nem nº no texto (regra do Kalyl: toda tarefa com motivo claro).
- Agora "Falta cadastrar" diz o nº, que é proposta deste mês, a situação na Hapvida e que sem cadastro não conta na TV. "Falta mover" diz o nº e a situação na Hapvida × no MoviMenta.
- TV = MoviMenta continua batendo: Mogi 3 contratos, R$ 962,67; Consolação 2 contratos, R$ 1.233,25. A Consolação era 3 porque a 4836259 virou outra promotoria (EXCLUIR).

## 1.4.10 (372) — 08/12/2026 — fichas também mais rápidas na rodada normal
- 11:26: a principal refez fichas às 10:54, 11:17 e 11:24, sempre 6 por vez. Foram ~22 hoje e faltam ~118.
- O motivo é que a rodada normal pega as pastas a cada 30 min e com isso a "tarefa parada" (15 por vez) nunca fica atrasada.
- Agora a rodada normal também faz até 12 fichas, quando ainda há pendentes e a rodada está com até 2 min gastos. Nos outros casos continuam 6.

## 1.4.11 (373) — 08/12/2026 — duplicados da redistribuição do Victor
- Kalyl 08/12: "Estão com muitas leads duplicadas · a maioria que veio do Victor".
- Conferência (foto do funil × aba _victor_redist): dos 337 redistribuídos em 04/12, o card ANTIGO ("HISTÓRICO · …") continuou no nome do Victor. A planilha marcou "antigo transferido", mas o PipeRun não trocou o dono. Ficaram 173 cards antigos ABERTOS ao lado do card novo da vendedora (128 com os 2 abertos; 45 com o novo já perdido). Só 2 leads tinham outro card aberto fora do Victor (Guilherme).
- Autorizado pelo Kalyl: os cards antigos HISTÓRICO ainda abertos no nome do Victor viram PERDIDOS, com nota apontando o card novo. O card novo não muda.
- Também autorizado: 3 clientes já EM CONTRATO com o Victor ganharam card novo (66242574, 66242577, 66244199), e esses cards novos viram perdidos com nota.
- Uma vez só, até 40 por rodada (VICTOR_LIMPA / VICTOR_LIMPA_FEITOS). Confere antes de fechar: só fecha se estiver aberto, e o antigo só se ainda for do Victor com título HISTÓRICO. Resultado na linha "Leads do Victor" do _status.

## 1.4.12 (374) — 08/12/2026 — lead novo buscado no começo da rodada
- Kalyl ~12:00: "último lead foi 9h55 da manhã". Na aba Dezembro, o último lead é de 09:55. O ritmo normal é 1 a cada 10–20 min.
- A busca de leads (sincronizar_) ficava no meio da rodada. Rodadas que acabavam antes não buscavam (vez da tarefa parada, foto do funil) e rodadas que morriam antes também não. Com as mudanças de hoje (1.4.6–1.4.10 dão a vez à principal e às pastas), isso piorou.
- Agora, se a última busca tem 8+ min (SYNC_TS), a rodada busca leads logo no começo (até 40 s), antes de qualquer prioridade. A busca do meio da rodada continua e também marca SYNC_TS.
- A limpeza dos duplicados do Victor (1.4.11) fica limitada a 40 s por rodada.

## 1.4.13 (375) — 08/12/2026 — card no PipeRun no começo da rodada
- 12:41: os 7 leads (10:37–11:41) entraram na planilha com vendedora, mas o PipeRun mostrava "4320 enviados, 11 aguardando". O envio ao PipeRun (sincronizarPipeRun_) também ficava no meio da rodada, que quase nunca era alcançado.
- Agora, logo depois da busca do começo (1.4.12), a mesma rodada envia ao PipeRun (até 60 s).
- A limpeza dos duplicados do Victor (1.4.11) também ficava no meio da rodada e ainda não rodou.

## 1.4.14 (376) — 08/12/2026 — repetidas resolvidas saem da aba MoviMenta
- Kalyl 08/12 sobre as 9 "✅ Repetida — não vai ao MoviMenta" (4796980, 4800188, 4802868, 4804200, 4808856, 4814380, 4837660, 4845957, 4846473): "não estão mais repetidas". Na pergunta, escolheu "Já foram resolvidas".
- Agora, toda repetida que NÃO está no MoviMenta sai da aba. Continua contando só a proposta que fica.
- Continuam na aba: a "⏸ Segurada" e a repetida que também está no MoviMenta (essa tem tarefa).

## 1.4.15 (377) — 08/12/2026 — limpeza dos duplicados do Victor no começo da rodada
- A limpeza da 1.4.11 nunca rodou: ficava no meio da rodada, só antes de 120 s, e o começo da rodada já levava 182 s.
- Agora roda logo depois dos leads novos, até 40 s por rodada, até terminar (VICTOR_LIMPA = 'fim'). Regras iguais às da 1.4.11.

## 1.4.16 (378) — 08/12/2026 — começo da rodada medido por partes
- O passo "início" levava 182 s e não dava para saber o quê. Agora o começo grava passos separados (atualização GitHub, links das TVs, pedidos do menu, supervisor, status) — o supervisor mostra os mais lentos. Só medição, nada muda no que a rodada faz.
- Achado (não corrigido, depende do Kalyl): existem duas funções `autoImplantar_` (autocorreção "mover p/ Implantado", de v210, e links das TVs, de v216). A segunda substitui a primeira: desde v216 a autocorreção "movidos p/ Implantado" não roda (sempre 0) e chama a API das TVs com "forçar". Corrigir = voltar a mover cards → precisa de autorização.

## 1.4.17 (379) — 08/12/2026 — autocorreção "→ Implantado" volta a rodar
- Kalyl autorizou ("pode corrigir"). A função das autocorreções foi renomeada para `autoImplantarCards_`; a `autoImplantar_` fica só para os links das TVs.
- Volta o comportamento original: card com proposta Processada na Hapvida, em "Em contrato" (ou perdido), vai para IMPLANTADO com nota no card. Até 15 por verificação; outra promotoria fica de fora.

## 1.4.18 (380) — 08/12/2026 — duplicados do Victor: conferência corrigida
- A 1.4.15 fez a limpeza rodar, mas 120 conferidos → 0 fechados, enquanto a foto do funil mostrava 77 desses 120 ABERTOS no nome do Victor. A conferência exigia título "HISTÓRICO · " e owner_id = VICTOR_ID; um dos dois não batia.
- Agora: aberto = status 0; do Victor = owner_id OU responsável "Victor Brito" na foto do funil; título não é exigido. Pulados antes são conferidos de novo (VICTOR_LIMPA_FEITOS2). O resumo mostra quantos estavam fechados e quantos não eram do Victor.
- Pela foto (15:22): dos 337 cards antigos, 142 abertos no nome do Victor, 141 perdidos, 5 ganhos, 49 fora da foto.

## 1.4.19 (381) — 08/12/2026 — fichas: ficha antiga de outra conta não trava mais
- Fichas paradas desde 15:24 com "Acesso negado: DriveApp" (automacao@), mesmo depois do Kalyl liberar a conta (Drive editora ✅). Causa provável: a ficha antiga foi criada por outra conta do revezamento; quem não é dona não pode mandar para a lixeira → a rodada parava sempre no mesmo arquivo.
- `lixoOuAntiga_`: tenta a lixeira; se não der, renomeia para "(antiga) …" e segue. Só nas 2 linhas da ficha completa.
- Victor (1.4.18) funcionando: 17:27 — 52 fechados, 18 já fechados, 0 não eram do Victor.

## 1.4.20 (382) — 08/12/2026 — contas Gmail voltam a rodar
- Kalyl: "liguei a automação na kalyl0709, temos 4 conectadas, como está lento?". Achado: josekalyl parado em 22 min e kalyl0709 em 39 min desde ~16h — as Gmail cediam sempre a vez (PRINC_QUER > PRINC_OK), porque o gatilho da principal dispara no meio da própria rodada (~5 min). Só a principal rodava, e ela usa a vez da tarefa parada nas fichas (só ela tem Drive) → aba MoviMenta 4 h parada, autocorreções 11 h.
- Agora as Gmail só cedem se a principal está há 10+ min sem conseguir a trava (PRINC_OK antigo).
- Victor (1.4.18) terminou: 135 fechados, 178 já fechados, 27 não eram do Victor, 0 na fila.

## 2.1.1 (383) — 08/12/2026 — REGRA DO KALYL: tudo sempre rodando
- Kalyl (08/12): "Isso não pode acontecer, defina como regra, tudo sempre tem que estar rodando."
- **REGRA PERMANENTE:** toda tarefa vigiada pelo supervisor tem que ter vez garantida. Nenhuma tarefa pode depender só do "fim da rodada". Ao criar tarefa nova: pôr no SUPERVISOR **e** na lista da vez da tarefa parada (rodar(), lista `atr`).
- Feito agora: autocorreções, TVs/painel, leitura do ASI e Planium entraram na vez da tarefa parada (antes só jornada, outra promotoria, aba MoviMenta, proposta emitida e pastas).
- Na principal, as tarefas de Drive (pastas/emitida) alternam com as outras (PARADA_K_PRINC): nunca duas vezes seguidas se outra tarefa está atrasada.
- Junto com a 1.4.20 (Gmail não cedem mais sempre), cada uma das 4 contas tem a sua vez a cada 20 min.

## 2.1.2 (384) — 08/12/2026 — busca de leads medida por partes
- Às 20h (2.1.1 rodando): autocorreções voltaram (19:33: 1 → Implantado, 4 vidas), leitura do ASI saiu do atraso, TVs na versão 200. Ainda atrasados: aba MoviMenta (4 h), TVs/painel, jornada, Planium.
- Gargalo novo: "leads novos (começo)" 216–279 s (era 28 s); rodada da josekalyl morreu dentro de "sincronizar leads" (245 s). sincronizar_ agora grava o tempo de cada parte (SYNC_TEMPOS) e o supervisor mostra quando passa de 60 s. Só medição.

## 2.1.3 (385) — 08/12/2026 — base do MoviMenta: 1x por hora com o mesmo arquivo
- 20:36: aba MoviMenta voltou (20:00, ✔ do APAGAR 4814684 e EXCLUIR 4836259 processados); jornada, ASI, Planium e autocorreções em dia. Busca de leads voltou ao normal (< 60 s). Ainda atrasado: TVs/painel (3 h).
- Rodada da principal morreu às 20:12; o passo mais lento foi "base do MoviMenta" 282 s. A base era refeita inteira a cada 10 min com o mesmo arquivo (exportação de 04/12). Agora: mesmo arquivo → no máximo 1x/hora; arquivo novo → na hora.

## 2.1.4 (386) — 09/12/2026 — busca de leads: só as 3 abas de mês mais recentes
- 09/12 08:54: rodada da kalyl0709 morreu; medição da 2.1.2: leads novos 220 s, dos quais "ler abas do mês" 175 s. sincronizar_ lia Telefone e ID de TODAS as abas de mês só para achar a linha do telefone (completar vazios / colunas extras).
- Agora só as 3 abas mais recentes. Duplicado/repetido continua garantido pelo _registros (todos os IDs e telefones, lido inteiro como antes).
- Também visto: principal em 🛑 freio (17.891/20.000 chamadas em 24h) → pulou a vez das pastas (7 h paradas). As Gmail estão com 1–5 mil.

## 2.1.5 (387) — 09/12/2026 — principal guarda a cota para o Drive
- 09/12 09:00: principal em 🛑 freio (17.891/20.000 chamadas em 24h), Gmail com 1.400–5.000. A vez da tarefa parada da principal "pulou (freio de cota)" → pastas/fichas paradas 7 h (só ela tem Drive).
- Regra nova: principal com 50%+ da cota gasta e alguma Gmail rodando nos últimos 20 min → faz só leads (começo) e a vez das tarefas de Drive (pastas/emitida), mesmo com freio (não com cota recusada pelo Google). Pula a foto do funil e o resto da rodada — as Gmail fazem.
- Conferência MoviMenta (09/12 09:13): TV = MoviMenta ✅ (Mogi 4 · R$ 1.495,98 | Consolação 6 · R$ 3.871,11). ✔ do APAGAR 4814684 virou "OK no MoviMenta" (não conta: mês anterior). Tarefas novas: Cancelar 4797775, 4811744, 4826781 (canceladas na Hapvida); mover para Implantada 4831066 (Processado na Hapvida, "Excluída pelo Kalyl" no MoviMenta); 1273536 nova (Mogi, falta plano; nome do cliente aparece como nº do card).

## 2.1.6 (09/12/2026)
- Pedido do Kalyl: "muito lead da kevelin parada em mogi em novo lead, coloca para as outras 3 de mogi esses leads dela".
- ORDEM_KALYL nova (id 2026-12-09-kevelin-novo-lead-mogi): todos os cards abertos da Kevelin em Novo lead vão para quem é da Mogi com a fila aberta (Wanderleia, Elaine, Isabela), em partes iguais (rodízio, diferença máxima de 1). Fila da Kevelin continua aberta.
- igualarNovoLeadTodos_ ganhou `tudo` (passa todos os cards de quem está em `so`) e `motivo` (texto da nota no card).

## 2.1.7 (09/12/2026)
- Pedido do Kalyl: "libera a fila do vitor henrique ele voltou". FILA_ABRIR_UMA (id 2026-12-09-vitor-volta) abre a fila dele uma vez (filaAbrirFechar_), sem mexer em card. Resultado na linha Ordem do Kalyl do _status.

- 2.1.8 (09/12): ordens do Kalyl (abrir fila, dividir Novo lead) rodam antes do revezamento de contas — antes ficavam depois do "cedeu a vez" e não rodavam com a principal no freio.
- 2.1.9 (09/12): RUNTIME de cada conta somado a cada passo da rodada (antes só no finally; rodada morta pelo limite de 6 min ficava 0 min).
- 2.1.10 (09/12): sincronizar leads — tirado o SpreadsheetApp.flush() antes de ler _registros ("ler abas do mês" 270 s com abas pequenas); marca separada "ler _registros".
- 2.1.11 (09/12): ordens do Kalyl (abrir fila, dividir Novo lead) logo após autoImplantar_ no início da rodada, com no máx. ~60 s — antes as rodadas saíam na foto/leads de prioridade sem chegar nelas.
- 2.1.12 (09/12): conta do e-mail (CFG.CONTA_EMAIL) entrava sempre e nunca cedia (souContaEmail_ pulava vezDeOutraConta_) — josekalyl/kalyl0709 ficavam 0 min. Agora cede também; ao ceder só drena a fila de e-mails (trava de 5 s).
- 2.1.13 (09/12): igualarNovoLeadTodos_ junta para "so" os cards da foto do funil (_funil: Novo lead, Aberta) — a API achou 0 da Kevelin às 11:51 com 9 na foto das 11:33; cada card é conferido no PipeRun antes de mover. Ordem da Kevelin reexecutada (id -2).
- 2.1.14 (09/12): rodada da kalyl0709 morreu em "painéis (início)" (12:20); passo separado "painéis (início): TVs" para saber se trava no painelEquipes_ ou no tvAtualizarCache_.
- 2.1.15 (09/12): vez da tarefa parada — principal em economia também faz tvs e movimenta (antes só pastas/emitida); TVs e aba MoviMenta paradas 2 h com as Gmail rodando pouco.
- 2.1.16 (09/12): tryLock das Gmail 10 s → 45 s (josekalyl com 2 min no dia: registrava e saía sem a trava).
- 2.1.17 (09/12): aba MoviMenta — proposta de ciclo anterior com status "Excluída" no MoviMenta não vira tarefa "Falta mover para Implantada" quando implanta na Hapvida (fica ⛔ Não sobe). Caso: 4831066 (26/11, uma das 12 de out/nov que o Kalyl apagou em 07/12).
- 2.1.18 (09/12): aba MoviMenta — par de propostas repetidas (MM_CANCELADA_INFORMADA com `fica`) só gera tarefa CANCELAR quando as duas estão na base exportada do MoviMenta (_mm_base). Se só uma está lá, ela é o registro do cliente (não cancelar) e a outra não vira tarefa.
- 2.1.19 (09/12): migração PipeRun → CRM do MoviMenta (fase de teste). hubEspelhar_ (fim de sincronizarPipeRun_) cria no MoviMenta (POST /leads) cópia de todo lead novo que virou card no PipeRun. Liga só com HUB_URL, HUB_TOKEN, HUB_EQUIPES {"Mogi":"id",...} nas propriedades; só leads depois de HUB_DESDE; controle na aba oculta _hub_espelho (sem nome/telefone); timeout não reenvia. HUB_MODO=desligado desliga. Quando o Kalyl disser "100% MoviMenta": parar o PipeRun e usar só o MoviMenta.
- 2.1.20 (09/12): par repetido em que só uma está no MoviMenta e a outra já implantou na Hapvida → tarefa "mover para IMPLANTADA" no registro que existe (caso Anderson 4785672/4800250; Kalyl autorizou, mexe em novembro). Feito ✔ grava Implantada.
- 2.2.1 (09/12): aba MoviMenta — coluna Cliente usa o nome como está no MoviMenta (base exportada _mm_base), sem números de documento; agrupamento "mesmo cliente" ignora o " / TIT ...".

- 2.2.2 (09/12): sem mudança de código; só gera uma versão nova do Apps Script para as TVs saírem da versão 200 (Kalyl apagou versões antigas).
- 2.2.3 (09/12): 1264886 (PME, Wanderleia) — o MoviMenta nunca confirmou o cadastro de 04/12; Kalyl escolheu cadastrar e contar em dezembro, TV também (DATA_VENDA_FIXA 09/12 + MM_CADASTRO_MAO). Linhas "Já estava no MoviMenta" que não estão na exportação ganham aviso para procurar antes.
- 2.2.4 (09/12): REGRA do Kalyl — proposta de mês anterior que nunca subiu no MoviMenta e implantou na Hapvida entra no mês atual já como IMPLANTADA (a API cadastra e move) e conta no MoviMenta e na TV. Data gravada uma vez em MM_TARDIA (property) e somada ao DATA_VENDA_FIXA. Excluídas pelo Kalyl (subiram) continuam fora.

## 2.2.5 (09/12)
- Aba MoviMenta ficava 45–60 min parada (supervisor cobra 30): na vez da tarefa parada o limite dela era 45 min e cada conta só tentava a cada 20 min. Agora limite 25 min e tentativa a cada 10 min por conta (regra "tudo sempre tem que estar rodando").

## 2.2.6 (09/12)
- Vez da tarefa parada: escolhe pelo atraso proporcional ao prazo (atraso/limite), não pelos minutos. Antes jornada/ASI (prazo de horas) sempre ganhavam e a aba MoviMenta ficava 55 min parada.

- 2.2.7 (10/12): "ler abas do mês" levou 198 s; as abas não têm fórmula nem formatação condicional. Marcas de tempo separadas (lista de abas e cada aba) para achar o que espera.
- 2.2.8 (10/12): importManual_ — aba oculta _import_manual (Telefone, Nome, Cidade, UF; sem CPF). Cria card em Novo lead (origem Projeto Hapvida) para quem não tem card, sempre para quem da fila tem menos (igual). Telefone com card: não cria nem mexe. ~60 s por rodada; linha de status própria.
- 2.2.9 (10/12): importManual_ — um para cada, e no empate vai para quem tem menos leads na fila (resumoFila_), depois a ordem da fila.
- 2.2.10 (10/12): importManual_ fazia 1 escrita na aba por card (planilha lenta → ~17 s por card). Agora guarda cada resultado em IMPORT_BUF (Propriedades) e grava a aba uma vez no fim; rodada que morre é recuperada pelo IMPORT_BUF.
- 2.2.11 (10/12): importManual_ contava os 60 s desde o início; com a planilha lenta a leitura do funil/fila já passava disso e a rodada não criava card. Agora os 60 s contam depois da leitura.
- 2.2.12 (10/12): importManual_ lia o funil inteiro e a fila em toda rodada (~230 s). Agora lê uma vez e guarda em IMPORT_PREP (telefones da lista que já têm card + contagem da fila), válido por 6 h.
- 2.2.13 (10/12): importManual_ 60 s → 180 s por rodada enquanto houver lead pendente (pedido do Kalyl: distribuir de uma vez). Sem pendentes, não gasta tempo.
- 2.2.14 (10/12, Kalyl: "o preenchimento de valores não está funcionando"): valor mínimo parado 6 h — só rodava no meio da rodada, que morria antes. Entrou na vez da tarefa parada (prazo 45 min, 150 s). Cards da _import_manual entram no valor mínimo direto (DDD do telefone), sem esperar a foto do funil; feitos guardados em IMPORT_VALOR_OK.
- 2.2.15 (10/12, Kalyl: "por que o supervisor não me avisou? qualquer coisa parada +1 h, avisar em horário comercial"): o e-mail do supervisor NUNCA saía — layout_ sem stats quebrava (stats.map de undefined) dentro de um try silencioso. layout_ com stats=[] por padrão. REGRA: tarefa parada há mais de max(60 min, prazo) → e-mail seg–sex 8h–18h, no máx. 1 por tarefa a cada 3 h.

- 2.2.16 (10/12): valor mínimo e Planium entram na vez da tarefa parada também na principal em modo economia (as Gmail esgotam os 75 min/dia e essas tarefas ficavam 7 h paradas).

- 2.2.17 (10/12): valor mínimo — cards da importação manual vão na frente da fila; com mais de 50 pendentes a vez da tarefa parada vem a cada 15 min (era 45).

- 2.2.18 (10/12, Kalyl: "toda tarefa parada precisa rodar e ficar em dia"): na principal em economia a vez da tarefa parada vale para todas menos a jornada, e vem a cada rodada (4 min, era 10).

- 2.2.19 (10/12, Kalyl: "não tem como mover para implantado se não está cadastrado"): tarefa da 1264886 em dois passos — cadastrar (Em Análise) e depois mover para Implantada (vigência 09/12). O ✔ marcado antes foi desmarcado na planilha.

- 2.2.20 (10/12, Kalyl: "você tem que cadastrar, não eu; se não tiver informação me pede"): propostas em MM_CADASTRO_MAO (1264886) viram "Falta cadastrar" e a API cadastra e move para Implantada. Memória antiga (postados/status do ✔) apagada uma vez (MM_RECAD_V1). OK só com confirmação da API ou da exportação.

- 2.3.1 (10/12, Kalyl: "você tem acesso ao sistema e não tem o plano? é impossível"): plano da PME passa a vir dos dados brutos do Planium (campos plano/produto com nome de plano), não só do OCR do contrato. Grava em MM_CONTRATO se ainda não houver plano válido.

- 2.3.2 (10/12): na vez da tarefa parada, a que está parada há 1 h+ (max(60, prazo)) passa na frente de tudo (Planium ficou 80 min sem vez porque o valor mínimo, prazo 15 min, sempre ganhava). Obs.: a versão anterior é 2.3.1 (não 2.2.21).

- 2.3.3 (10/12): 1264886 continuava bloqueada pela marca de "já enviada" do envio sem confirmação de 04/12. Para propostas com ordem do Kalyl (MM_CADASTRO_MAO), marca anterior a 10/12 17h não bloqueia mais; limpeza única MM_RECAD_V2.

- 2.3.4 (11/12): Auditoria interna ficou 5 h parada. A diária das 6h marcava o dia e desistia quando a trava estava ocupada (rodada longa), e a periódica pulava 5h–6h. Agora, trava ocupada não gasta a vez (a próxima chamada tenta de novo) e a periódica só pula nesse horário se a auditoria rodou há menos de 4 h.

- 2.3.5 (11/12): 1049910 e 1299153 ficaram com "faltam dados: plano". A leitura do contrato PME (OCR) só rodava nos primeiros 60/190 s da rodada e, com o início levando ~230 s, nunca rodava. Agora movimentaEnviar_ lê o contrato das PMEs sem plano antes de cadastrar, e mmCorpo_ usa o plano do contrato (MM_CONTRATO). Se o PDF não está na pasta, fica marcado semPdf.

- 2.3.6 (11/12): Kalyl conferiu no MoviMenta que a 1264886 não existe lá. Limpeza única (MM_RECAD_V3) apaga a marca de envio dela; a automação cadastra e move para Implantada.

- 2.3.7 (11/12): aba MoviMenta mostra por que a PME está sem plano (contrato ausente na pasta, ou lido sem o nome do plano).

- 2.3.8 (11/12): auditoria interna parada 6 h — entra na vez da tarefa parada da rodada (prazo 4 h), sem pegar/soltar a trava da rodada.

- 2.3.9 (11/12): o status completo no começo da rodada levou 1423 s (09:11–09:35) e travou as 4 contas; agora o começo grava só as 3 primeiras linhas (gravarStatusLeve_). O completo continua no fim da rodada.

- 2.3.10 (11/12): supervisor 12:46 com aba MoviMenta 59 min, Planium 76 min e jornada 4 h. A vez da tarefa parada fazia 1 por rodada; agora faz a 1ª e, até 120 s de rodada, as próximas atrasadas (menos jornada/auditoria). Ordem por rel (atraso÷prazo) agora calculada.

- 2.3.11 (11/12): "leads novos" lia Out/Nov/Dez em toda rodada (Novembro 84 s) e as tarefas paradas ficavam sem tempo (valor 72 min, aba MoviMenta 55 min). Agora lê a aba mais recente sempre e as antigas só se algum lead novo/atualizado foi criado naquele mês.

- 2.3.12 (11/12, Kalyl): férias — fila da Elaine fecha 11/12 18h e a da Wanderleia 17/12 18h (FILA_AGENDADA, entrada em FILA_FECHADOS com "desde" no futuro, sem "ate"). Voltam só quando o Kalyl mandar (menu ▶ ABRIR fila).

- 2.3.13 (11/12): TV das equipes troca sozinha para a tela do DESAFIO de 14/12 00h a 20/12 23h59 — só o geral da equipe: vendido na semana (Projeto Hapvida, Em contrato + Implantado com data de venda na semana) × meta R$ 10.000, prêmio R$ 500. Dia 21 volta à TV normal. Constante TV_DESAFIO.

- 2.3.14 (11/12): 1264886 — o MoviMenta respondeu que o nº já existe (envio de 11/12 entrou sem devolver ID). A aba deixa de dizer "a automação cadastra sozinha" e vira tarefa de MOVER para Implantada (ou colar o link). Não reenvia, para não duplicar.

- 2.3.15 (11/12): Kalyl procurou a 1264886 de novo (Em andamento e Implantadas): não está. Libera 1 nova tentativa (MM_RECAD_V4). "Já existe" não vale mais quando a resposta fala em "não cadastrada / inválido / obrigatório" (era erro de dado). A anotação guarda a resposta exata do MoviMenta.

- 2.3.16 (11/12): 1264886 entra em MM_URGENTE (tenta cadastrar no começo da próxima rodada, sem esperar a aba MoviMenta) e o resultado com a resposta exata do MoviMenta aparece no _status (🧪 último teste).

- 2.3.17 (11/12): 1264886 — o MoviMenta respondeu erro 500 às 08:53 e às 19:00 (só nela). O plano ia com 3 nomes colados e "NÚMERO DO REGISTRO". Agora o cadastro manda só o 1º plano, limpo (até 120 letras). Nova tentativa (MM_RECAD_V5).

- 2.3.18 (11/12): o aviso "já existe no MoviMenta — não cadastra de novo" era a TRAVA DA AUTOMAÇÃO (enviou antes e o MoviMenta deu erro 500), não resposta do MoviMenta. Texto corrigido: "já foi enviada em dd/MM HH:mm e o MoviMenta não confirmou". 1264886: as 3 recusas foram erro 500 (08:53, 19:00) + trava; 2.3.17 limpa o plano e libera nova tentativa.

- 2.3.19 (12/12): a 1264886 foi aceita pelo MoviMenta em 11/12 20:03 (200, Em Análise, sem ID). A rodada seguinte sobrescrevia o status com "já estava/não confirmou". Agora status confirmado (Em Análise/Implantada) não é sobrescrito, e a tarefa diz: mover para Implantada (vigência 09/12).

- 2.3.20 (13/12): aba MoviMenta — situação "Cancelado/Recusado" da Hapvida fica memorizada (MM_CANC_VISTO); leitura alternava com "Aguardando Pagamento" e a tarefa Falta marcar Cancelada aparecia/sumia. Só sai se virar processada/autorizada.

- 2.4.1 (13/12, antes chamada 2.3.21): semente do MM_CANC_VISTO com 4797775, 4811744, 4823887, 4831638 (vistas canceladas antes da 2.3.20).

- 2.4.2 (14/12): mmBaseAtualizar_ (TV × MoviMenta) também roda na vez da aba MoviMenta quando a última tem +2 h (MM_BASE_TS); só rodava no começo da rodada, que hoje passa de 110 s.

- 2.4.3 (14/12): mmbase (MM_BASE_TS, prazo 120 min) entra na vez da tarefa parada; a 2.4.2 só rodava quando a aba MoviMenta estava atrasada.

- 2.4.4 (14/12): importManual_ confere também as linhas da aba _import_manual que já têm card (jaNaLista). Caso: Camilla (66411065→66489550) e João Nery (66416178→66489578) ganharam 2º card na lista de 14/12 — cardsPorTel_ (foto do funil) não achou os cards de 10/12.

- 2.4.5 (14/12): aba MoviMenta — proposta no MoviMenta sem assinatura há mais de 7 dias vira tarefa de CANCELAR (não mais APAGAR); nova coluna "Motivo" logo depois de "O que fazer", com o motivo separado do texto (MM_LAYOUT 216).

- 2.4.6 (14/12): coluna Motivo preenchida também nas tarefas cujo texto não tem "MOTIVO:" (excluir outra promotoria, mover para Implantada, cancelar).

- 2.4.7 (14/12): ordem do Kalyl — todos os cards do Guilherme em Novo lead divididos igualmente entre a Consolação (Samia, Gabrielly, Karoline, Vitor); o card muda de funil.

- 2.4.8 (14/12): fila do Guilherme fechada junto com a divisão do Novo lead dele; só volta com ordem do Kalyl.

- 2.4.9 (14/12): ordem do Kalyl ampliada — Novo lead da Wanderleia também dividido igual entre a Consolação (fila dela segue fechando 17/12 18h).

- 2.4.10 (15/12): fila do Guilherme aberta de novo (ordem do Kalyl).

- 2.4.11 (15/12): coluna "Feito? (✔)" aparecia como texto false (sem caixa). A automação agora tenta de novo bloco a bloco quando a regra única falha; caixas recolocadas à mão via API nas linhas 3–103 e ✔ marcado nas 7 que o Kalyl moveu para Implantada.

- 2.4.12 (15/12): aba MoviMenta — a coluna "Feito? (✔)" estava em formato de texto, então o false era gravado como texto "false" e a caixa de seleção recusava ("Inválido"). Agora a coluna volta ao formato normal antes de gravar.
- 2.4.13 (15/12): 1264886 — o ✔ do Kalyl na tarefa "mover para Implantada" era ignorado pela regra especial de cadastro dela; agora vale (vira Implantada; se faltar anexo, vira "Pendente anexar").
- 2.4.14 (15/12): aba oculta `_cards_fora` (ref, vendedora, cliente, valor, vidas, operadora, proposta, data, card, resultado). Linha sem card → a automação cria o card no funil da equipe da vendedora, dona = ela, etapa EM CONTRATO, GANHO. Conta na meta pela regra das vendas fora do projeto. Primeira: venda da Wanderleia (SulAmérica/Qualicorp, proposta 44472454, R$ 1.484,76, 1 vida, 15/12) — Kalyl 15/12, ela está de férias. Nome do cliente fica só na planilha.
- 2.4.15 (15/12): `_cards_fora` aceita telefone (K) e e-mail (L) opcionais na pessoa do card. Segunda venda: PME SulAmérica da Wanderleia (proposta comercial 8879592-1, 3 vidas, R$ 3.497,48).
- 2.4.16 (15/12): "Vendas fora do projeto" (cards em contrato/implantado fora do Projeto Hapvida, ex.: 2 da Karoline hoje) estava parada desde 13/12 — só rodava com a rodada abaixo de 215 s. Entrou na vez da tarefa parada (k=fora, prazo 60 min; também cria os cards da `_cards_fora`) e no supervisor (120 min). Depois de rodar, força a atualização das TVs.
- 2.4.17 (15/12, Kalyl: "isso nunca pode ocorrer, o supervisor precisa pegar antes"): as 57 etapas da rodada que dependem de sobrar tempo (`Date.now() - t0 < N`) passam por `vez_(nome, ...)`, que anota em VEZ_TS a última vez que cada uma teve tempo. Etapa sem tempo há 45+ min ganha a vez à força (1 por rodada, se a rodada tem menos de 270 s; fora: foto do funil, painel do mês, relatório semanal, conferência PipeRun, importação). Supervisor mostra e avisa por e-mail (1 h+, horário comercial) qualquer etapa sem rodar — etapa nova entra sozinha na vigilância.
- 2.4.18 (15/12): `vez_` só força a etapa atrasada se a rodada está com menos de 120 s (antes 270 s — risco de estourar os 6 min e a rodada morrer sem gravar o _status; o _status ficou parado 13:51→14:05 logo depois da 2.4.17).
- 2.4.19 (15/12): TV do desafio — vendas FORA DO PROJETO (aba `_fora_manual`, card da vendedora em contrato/implantado) que entraram na semana também contam (vidas da `_cards_fora` quando houver). A tela agora ocupa a tela inteira (antes 1920x1080 escalado e centralizado com faixas nas laterais).
- 2.4.20 (15/12): _status parado desde 13:51 depois da 2.4.17. Suspeita: VEZ_TS gravado na memória do script a cada etapa (57 gravações por rodada, memória perto do limite). Agora fica no CacheService (6 h), salvo 1x por rodada (status e finally); apaga VEZ_TS/VEZ_FORCADA das propriedades.
- 3.1.1 (15/12): _status ainda parado às 14:20 com a 2.4.20. vez_() desligada (só devolve a condição de tempo original) até achar a causa.
- 3.1.2 (15/12): com a régua TV = MoviMenta (B.manda), foraPorVendedor zerava os cards feitos à mão no PipeRun (_fora_manual). Agora eles somam por cima da base. TVs refeitas 1x (TV_FORCAR_V2422).

- 3.1.3 (15/12): MM_VEND_INFORMADA ganha 4777837 (Wanderleia) e 4814574 (Samia, venda dela de novembro) — saem do aviso "DEFINIR QUAL É A EQUIPE". 4817998 ainda aguarda o Kalyl.

- 3.1.4 (15/12): DATA_VENDA_FIXA ganha 1093123 (PME Mogi, Wanderleia, R$ 575,28) com dia 15/12 — conta como venda de hoje e entra no desafio da semana (Kalyl).

- 3.1.5 (15/12): IMPL_URGENTE ganha 4858964 e 4858909 (Kalyl: "faz entrar"). Enquanto houver urgente sem pasta, a tarefa das pastas vira parada após 20 min (antes 90) e ganha a vez.

- 3.1.6 (15/12): 4817998 (PF, nov) marcada como outra promotoria pelo Kalyl — linha na aba _outra_promotoria (sem telefone). Propostas de outra promotoria deixam de aparecer em "DEFINIR QUAL É A EQUIPE".

- 3.1.7 (16/12): valormin entra na vaga das paradas com 30 min (antes 45, igual ao prazo do supervisor).

- 3.1.8 (16/12): gravarStatus_ grava topo antes de montar o resto; STATUS_GRAVADO_TS só depois do setValues (o carimbo antecipado travava o _status).

- 3.1.9 (16/12): Kalyl: nenhum relatório por e-mail. enviar_ só deixa passar assunto de problema (⚠️/🛡️/parou/erro/falha/esgot/instável/não aplicada/Teste de entrega) e só para EMAIL_ERRO, sem cc; relatórios (diário, funil, interno, equipes, fechamentos, aviso de leads, Ag. doc +5d, semanal Hapvida) retornam antes de montar.

- 3.1.10 (16/12): limpeza (Kalyl: "tire tudo que não usamos"): removidas 70 declarações inalcançáveis (análise por AST a partir de onOpen/doGet/doPost + gatilhos + menus): relatórios diário/mensal/funil/cobrança/interno/equipes/fechamento, aviso de lead novo por e-mail, Ag. doc +5d, relatório semanal Hapvida, menus de teste, fila Gileade antiga. Auditoria e supervisor continuam (só para o Kalyl).

- 3.1.11 (16/12): segunda limpeza — removidas migrações de 1x já concluídas (DESFAZ_DONO_0611, JORNADA_EST_V1/V2, JORNADA_VEND_V1, IMPL_UNIDADE_V1, IMPL_V2, IMPL_V3_COMPROV, IMPL_SEMEADO_V1/implSemear_, VALOR_AUTO_V1, FICHA_V1 (bloco), VALOR_MIN_RESET_V98, TV_FORCAR_V2422, FUNIL_DESDE_V2, MM_RECAD_V1..V5); IMPL_URGENTE/MM_URGENTE vazias; ORDEM_KALYL e FILA_ABRIR_UMA = null (cumpridas).

- 3.1.12 (16/12): _status completo parado (fim da rodada sem tempo; só o topo atualizava) → se STATUS_GRAVADO_TS > 20 min, gravarStatus_ inteiro no começo da rodada.

- 3.1.13 (16/12): IMPORT_GOTAS — importação manual (_import_manual) em gotas: só seg–sex 8h–18h, até 18/12 17h; ritmo linear por minutos úteis (minUteis_); leva de 1–3 (sorteio) para uma pessoa (quem tem menos; empate = fila do dia; nunca a mesma 2x seguidas; ninguém passa 2 à frente; reta final 1 a 1). Estado em IMPORT_GOTAS_EST, resumo em IMPORT_GOTAS_RES. IMPORT_PREP refeito para a lista nova (validade 48 h).

- 3.1.14 (16/12): IMPORT_GOTAS.porHora = 5 (Kalyl: ~5 leads/h para cada um) — alvo = max(reta até o prazo, minutos úteis × 5 × pessoas na fila / 60).

- 3.1.15 (16/12): vez da tarefa parada — crítica = prazo+20 min (máx 60) para tarefas curtas; extras até 170 s de rodada (era 120; começo já gasta ~120 s). Motivo: aba MoviMenta 50 min parada.

- 3.1.16 (16/12): DESFEITO 3.1.12 — gravarStatus_ inteiro no começo levou 352 s e matou a rodada; volta só gravarStatusLeve_ no começo.

- 3.1.17 (17/12): vez da tarefa parada — entre críticas, ordena por tempo total parada (Planium 80 min perdia para valormin com atraso relativo maior).

- 3.1.18 (17/12): vez da tarefa parada — entre as críticas, ordena pela folga até o alarme (curtas: 50 min; longas: o próprio prazo). Antes, "parada há mais tempo" fazia o ASI (prazo 3 h, 1 min atrasado) ganhar da aba MoviMenta (49 min) e do valor nos cards (57 min).

- 3.1.19 (17/12): foto do funil parada 4 h (cada tentativa morria no limite de 6 min). listarDealsFunil_ busca 6 páginas por vez (fetchAll); cards dos funis das equipes (extras) vêm pela lista de cada funil, 1 a 1 só os que faltarem (máx. 200, lotes de 25; o resto fica como estava). FUNIL_PASSO marca o sub-passo e aparece na linha "Funil (movimentações)" do _status.

- 3.1.20 (17/12): foto do funil seguia parada (5 h) com a 3.1.19 — a principal em economia (10,7 mil chamadas) nunca tentava, e as Gmail quase não rodam. Agora a principal também tira a foto quando ela tem 2 h+. Linha "Funil" do _status mostra a última tentativa e FUNIL_ERRO.

- 3.2.1 (18/12): tarefa "Falta cadastrar" da aba MoviMenta mandava a equipe cadastrar (4862838). Regra do Kalyl 10/12: quem cadastra é a automação (API). Texto e "Quem faz" = Automação.

- 3.2.2 (18/12): Kalyl "precisa subir" — 4862890 em IMPL_URGENTE (pasta) e MM_URGENTE; 4863216 em MM_URGENTE. 4863177 já tinha sido cadastrada 11:27 (200).

- 3.2.3 (18/12): "prioridade total" — enquanto houver número em MM_URGENTE sem status da API (MM_API_ST), movimentaFila_(forçado) roda no começo de toda rodada (máx. 1 a cada 4 min).

- 3.2.4 (18/12): bloco "MoviMenta urgente" do início da rodada chama mmUrgenteEnviar_ direto (antes movimentaFila_ forçado, que refazia a aba e não enviava a 4863216).

- 3.2.5 (18/12): ORDEM_KALYL — todos os cards da Wanderleia em Novo lead → partes iguais entre a fila aberta (7); rodízio soma ORDEM_ACUM entre rodadas.

## 3.2.6 (21/12/2026)
- Fila da Gabrielly fechada (ORDEM_KALYL fechar, sem mexer em cards). Só reabre quando o Kalyl mandar.

## 3.2.7 (21/12/2026)
- Novo lead da Gabrielly dividido em partes iguais entre todos com a fila aberta (pedido do Kalyl). Fila dela continua fechada.

## 3.2.8 (21/12/2026)
- Leads novos: a aba do mês só é lida quando a busca traz lead novo ou atualizado daquele mês (antes a aba mais recente era lida sempre; 21/12 levou 310 s e Pastas/Planium/MoviMenta ficaram paradas).

## 3.2.9 (21/12/2026)
- 2ª passada da divisão do Novo lead da Gabrielly: a 1ª (11:18) achou 33 cards pela API (28 movidos, 5 pulados), mas a foto do funil das 10:49 mostrava 79. Cada card da foto é conferido no PipeRun antes de mover.

## 3.2.10 (21/12/2026)
- Leads novos: a aba do mês era lida em 2 chamadas (Telefone e ID), 82 s por rodada; agora numa leitura só.

## 3.2.11 (21/12/2026)
- Leads novos: índice ID/Telefone da aba do mês no cache do script (6 h, em pedaços de 90 KB); cada rodada só lê as linhas novas (antes relia a aba inteira, 80–310 s). Cache sumiu, aba encolheu ou linha inserida no meio → relê tudo.

## 3.2.12 (21/12/2026)
- TVs (time e gerencial): a projeção agora é sempre o vendido real (o mesmo número da barra/KPI) + o que está em Ag. documentação + Standby. Antes a projeção era somada só pelos vendedores da lista e por números do PipeRun, enquanto o vendido vinha da base do MoviMenta — por isso aparecia menor que o vendido.

## 3.2.13 (21/12/2026)
- CRM MoviMenta (movimentaHUB, POST /leads): preparado conforme o guia do Kalyl, mas DESLIGADO (só liga com HUB_MODO=ligado pelo menu, e só depois do teste dar ✅).
- Menu: salvar endereço e token (lê a validade do JWT), testar conexão (GET /actuator/health + GET /kanban/contexto → grava HUB_EQUIPES por nome Mogi/Consolação/Gileade, ou "*" se só houver 1 equipe), ligar/desligar.
- Envio: LockService entre as 4 contas; não manda 2x o mesmo telefone (guarda só um hash do telefone na _hub_espelho); 403 para e avisa; 409/5xx tenta de novo; timeout não reenvia.
- Bloqueio conhecido: o endereço do guia (192.168.37.3) é de rede interna — os servidores do Google não alcançam. Precisa de endereço público https.

## 3.2.14 (21/12/2026)
- Leitura da aba do mês: marcas de tempo separadas (última linha / colunas / linhas novas) para achar por que ainda leva ~60 s mesmo lendo só as linhas novas.

## 3.2.15 (21/12/2026)
- 14:03: "ler aba Dezembro 2026" 275 s e Aba MoviMenta parada 36 min. A aba do mês só é lida quando há lead novo ou atualizado criado naquele mês (sem nada novo, não há o que gravar; repetido continua garantido pelo _registros).
- Supervisor mostra se o índice veio do cache e quantas linhas foram lidas.

## 3.2.16 (21/12/2026)
- Aba MoviMenta parada 31–41 min várias vezes hoje (prazo 30) com limite de 25 min na vez da tarefa parada: agora entra com 15 min.

## 3.2.17 (22/12/2026)
- 22/12 07:39: "ler aba Dezembro (cache ok, 0 linhas lidas)" ainda 47 s — regravava o cache (~100 KB) toda rodada. Agora só regrava quando leu linha nova ou refez o índice.

## 3.2.18 (22/12/2026)
- 22/12 09:11: "ler aba Dezembro (cache ok, 1 linha lida)" ainda 85 s. Marcas separadas para ler o cache e ler as linhas novas (descobrir se é o cache ou a planilha respondendo devagar).

## 3.2.19 (22/12/2026)
- 22/12 14:01: "ler aba Dezembro (cache ok, 3 linhas lidas)" 144 s — regravar o índice inteiro (~150 KB) a cada linha nova. Agora as linhas novas vão num complemento pequeno (_d) e o índice inteiro só é regravado quando o complemento passa de 300 linhas (ou quando o cache some / a aba muda).

## 3.2.20 (22/12/2026)
- 22/12 16:06: Gmail esgotadas; a principal fez o Planium (66 min) e deixou Pastas (109 min, alarme 90) e Aba MoviMenta (37 min, alarme 30) passarem do alarme. A vez da tarefa parada agora ordena pelo alarme do supervisor de cada tarefa (crítica 5 min antes; ganha a mais além do alarme). Na principal as tarefas paradas extras cabem até 230 s da rodada (era 170 s).

## 3.2.21 (23/12/2026)
- 23/12 12:01: Jornada no ASI parada 4 h (última leva 08:12). O prazo dela na vez das tarefas paradas era 4 h, igual ao alarme do supervisor, então só ganhava a vez depois de já ter estourado. Agora o prazo é 3 h (alarme continua 4 h).

## 3.3.2 (24/12/2026)
- 24/12 12:04: Pastas de implantação paradas 102 min (última 09:47). O prazo delas na vez das tarefas paradas era 90 min, igual ao alarme, então só ganhavam a vez depois de estourar. Agora 60 min (alarme continua 90). (Obs.: a 3.2.21 aparece como 3.3.1 pela fórmula da versão.)

## 3.3.3 (24/12/2026)
- 24/12 17:04: Auditoria interna parada 4 h. O prazo dela na vez das tarefas paradas era 240 min, igual ao alarme. Agora 180 min (alarme continua 240).

## 3.3.4 (24/12/2026)
- Mesma falha da 3.3.2/3.3.3 em outras 5 tarefas (prazo da vez = alarme): planium 60→45, fora 60→45, mmbase 120→90, asi 180→135, outra 360→270. Agora todas entram na vez antes do alarme do supervisor.

## 3.3.5 (25/12/2026)
- Base do MoviMenta (TV = MoviMenta) sem leitura completa de 14:33 a 17:13. A vez das tarefas paradas olhava MM_BASE_TS, que é gravado no COMEÇO de cada tentativa (rodada que morre no meio zera o relógio). Agora olha MM_BASE_FULL_TS (leitura completa) e o supervisor passa a vigiar essa tarefa (alarme 2 h).

## 3.3.6 (28/12/2026) — acompanhamento do MoviMenta
- Kalyl 28/12: "o que você consegue fazer, você faz; o que não consegue, dá ordem na planilha como tarefa; quando a API liberar, fica automático".
- API (movimentaEnviar_): Implantada leva "vigência dd/mm/aaaa · verificada em" na observação (se a API recusar a observação, move sem ela); Cancelada leva o motivo da Hapvida + verificada; Pendência leva o texto da pendência + verificada. Mover para Implantada pela API (com ID) agora é autorizado pelo Kalyl.
- Aba nova "Acompanhamento MoviMenta" (mmAcompanhar_, roda logo depois do envio): 1 tarefa por mudança na Hapvida (pendência, boleto, implantada, cancelada) de proposta que está no MoviMenta, com o que a API ainda não faz: preencher vigência, anexar boleto, registrar pendência, marcar verificada. Caixa ✔ → feita (fica verde no dia e some no dia seguinte).
- Base: na 1ª rodada as situações atuais entram como base, sem tarefa (nada retroativo); tarefas só para mudanças de 28/12 em diante. Estado em MM_ACOMP; resumo em MM_ACOMP_RES (linha Aba MoviMenta do _status).
- Pendente: Kalyl pedir na API campo de vigência, envio de anexo, campo de verificação e busca por nº da proposta — aí as tarefas viram automáticas.

## 3.3.7 (28/12/2026) — PF só Implantada ou Cancelada
- Kalyl 28/12: "todos os contratos PF com CPF só são implantados ou cancelados, quando não, ficam em análise e sempre como já verificado".
- API: PF nunca vai para Pendência; se estiver em Pendência, volta para Em Análise. Pendência pela API só para PME.
- Aba Acompanhamento: PF não tem tarefa de pendência, boleto, cancelada nem "marcar verificada"; PF implantada tem só "preencher a vigência". PME continua com tudo.

## 3.3.8 (28/12/2026) — acompanhamento: só verificar
- Kalyl 28/12: "se um contrato PME está em análise hoje e amanhã, não é tarefa; só vira tarefa quando mudar de status. E se mudar, você muda o status e coloca lá como para eu verificar apenas".
- Aba Acompanhamento MoviMenta: as tarefas dizem "VERIFICAR a proposta X: mudou para …" (a automação já mudou pela API). Só vira tarefa de execução quando a proposta não tem o ID MoviMenta. Status parado não gera tarefa (já era assim: a chave é proposta+evento).

## 3.3.9 (28/12/2026) — mover pela API já verifica
- Kalyl 28/12: "nessa API, quando você move o status ele já dá como verificado".
- Aba Acompanhamento: pendência e cancelada de proposta COM ID MoviMenta não viram tarefa (a API muda e já fica verificada). Implantada com ID: só "preencher a vigência" (a API não tem o campo). Boleto continua (a API não anexa). Sem ID: tarefa de mudar o status à mão.

## 3.3.10 (28/12/2026)
- Cabeçalho da aba Acompanhamento MoviMenta atualizado com a regra da 3.3.9 (status pela API já verificado; só vigência, boleto e proposta sem ID; o que não está lá não mudou). Aba conferida funcionando às 11:20 (base de 28/12 gravada, 0 tarefas).

## 3.3.11 (28/12/2026) — troca manual não verifica
- Dev do MoviMenta (via Kalyl 28/12): troca de status AUTOMÁTICA (API) deixa a proposta verificada; troca MANUAL no painel não verifica. Dev vai tentar liberar o envio de arquivo.
- Tarefas manuais (aba MoviMenta: mover para Implantada / marcar Cancelada; aba Acompanhamento: proposta sem ID) agora dizem "e marcar como VERIFICADA (troca manual não verifica)" e lembram que colando o link na coluna ID MoviMenta a automação troca e já verifica.

## Ordem do Kalyl 28/12 (para quando a API liberar envio de arquivo)
- "quando ele liberar isso você pode anexar todos os docs nos contratos". Quando o MoviMenta liberar o upload: anexar pela API, em cada proposta, todos os documentos da pasta do Drive (documentos do cliente, "00 - Proposta emitida", boleto). Isso substitui as tarefas "📎 Pendente anexar documentação" e a de anexar boleto da aba Acompanhamento. Nunca duplicar anexo; logs sem dados pessoais.

## 3.3.12 (28/12/2026)
- Kalyl 28/12: "tira o Vitor Henrique da fila" → ORDEM_KALYL fecha a fila de Vitor Henrique Souza dos Santos (igualarTodos: false — os cards dele não são mexidos). Só volta quando o Kalyl mandar. Fora da fila agora: Victor Brito Marino, Elaine, Wanderleia, Gabrielly, Vitor Henrique. Ficam: Karoline, Kevelin, Isabela, Samia, Guilherme.

## 3.3.13 (28/12/2026)
- Kalyl 28/12: "sim [dividir o Novo lead do Vitor Henrique entre os 5], abre a fila da Gabrielly e distribui pra ela também". ORDEM_KALYL: abre Gabrielly, mantém fechada a do Vitor Henrique, e divide em partes iguais os cards dele em Novo lead entre a fila aberta (Karoline, Kevelin, Isabela, Samia, Guilherme, Gabrielly). Nota no card com o motivo.

## 3.3.14 (28/12/2026)
- Kalyl 28/12: "gileade com muito lead, nao fecha ele, mas zera ele e distribui para os demais". ORDEM_KALYL: so=[Guilherme Kaique], tudo=true, sem fechar fila: todos os cards dele em Novo lead vão em partes iguais para Karoline, Kevelin, Gabrielly, Isabela e Samia. Nota no card.

## 3.3.15 (28/12/2026)
- Kalyl 28/12: "coloca uma regra pra ele, se ele ficar com 20 leads, a partir do 21 vai para outro vendedor" + "se todos tiverem mais de 20, ai segue a sequencia". LIMITE_NOVO_LEAD = { Guilherme Kaique: 20 }. distribuirFila_ conta os cards abertos em Novo lead pela foto do funil (_funil) e soma os que recebe na própria rodada; com 20+ ele sai do sorteio da fila única e do rodízio PJ (fila dele continua aberta). Se todos do grupo estiverem com 20+, segue a sequência normal.
- 3.3.16: a contagem de Novo lead passa a ser de todos os vendedores (antes só do Guilherme), senão a exceção "todos com 20+" nunca valia.

## 3.3.17 (29/12/2026)
- Kalyl 29/12: "redistribui o novo lead da kevelin". ORDEM_KALYL so=[Kevelin Diniz], tudo=true, sem fechar a fila: todos os cards dela em Novo lead (36 na foto das 13:17) vão em partes iguais para Karoline, Gabrielly, Isabela, Samia e Guilherme. Nota no card.
- 3.3.18: Kalyl corrigiu: "Deixa uma quantidade igual pra todos". Troca a ordem: em vez de zerar a Kevelin, iguala o Novo lead entre todos da fila aberta (Karoline, Kevelin, Gabrielly, Isabela, Samia, Guilherme): quem tem mais passa para quem tem menos.

## 3.3.19 (29/12/2026)
- Kalyl 29/12: 4842954 (Consolação, Vitor Henrique, R$ 453,60) está Processado na Hapvida; o financeiro viu sem cadastro no MoviMenta e a pasta em "corretor não identificado". Kalyl: "Cadastrar e contar dez". Tirada de MM_CANCELADA_INFORMADA (desistência de 04/12), vendedor informado em MM_VEND_INFORMADA, urgente no MM_URGENTE. Por ser de novembro e implantada, a regra tardia (09/12) cadastra como Implantada com data do dia e conta em dezembro.
- 3.3.20: a aba guardava "Cancelada (não foi ao MoviMenta)" na coluna Status no MoviMenta da 4842954 e a linha seguia OK. Agora esse texto só vale se a proposta continuar em MM_CANCELADA_INFORMADA; senão é limpo e a proposta volta a ser cadastrada.

## 3.3.21 (30/12/2026)
- Kalyl 30/12 "pode redistribuir": Novo lead (31 cards: Gabrielly 18, Samia 12, Kevelin 1) igualado entre os 6 da fila aberta. ORDEM_KALYL com id novo 2026-12-30-novo-lead-igual-todos.

## 3.4.2 (01/01/2027)
- Virada do ano: a observação "API MoviMenta dd/mm hh:mm" não tem ano; era montada com o ano atual (2027) e as vendas cadastradas em dezembro saíam do fechamento Dezembro 2026 (Base do MoviMenta mostrou só 1 contrato). Nova função dataDdMm_: se a data cair no futuro, usa o ano anterior.
