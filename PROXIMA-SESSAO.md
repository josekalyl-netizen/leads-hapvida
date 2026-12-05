# Passagem para a próxima sessão — Leads GNDI (atualizado em 04/12/2026, versão 1.2.3)

Leia este arquivo primeiro. O histórico completo de cada mudança está no `CONTEXTO.md`; instalação e configuração, no `LEIA-ME.md`.

## 1. O que é
- Apps Script "Leads GNDI" (W3G Consultoria / Optas), arquivo único `Codigo.gs`, roda sozinho a cada 5 min (`rodar()`, com ScriptLock).
- Planilha: **Leads GNDI**. Tudo o que o Kalyl acompanha fica nela: abas visíveis + `_status` (linha por assunto).
- Atualização automática: a cada 5 min o script lê este repositório no GitHub e, se `VERSAO_CODIGO` for maior, aplica o código novo e atualiza a implantação das TVs.
- Branches: trabalhar em `claude/stoic-volta-a72g2w` e também empurrar para `claude/relaxed-cori-57cnjz` (as duas autorizadas).

## 2. Regras firmes do Kalyl (não negociáveis)
1. Nunca colocar senha, token, chave de API, chave da TV (`k=` do link) ou CPF/CNPJ em arquivo, resposta, commit ou log.
2. Não mudar, mover nem trocar dono de leads/cards sem autorização explícita.
3. Aba `_registros`: nunca apagar, renomear nem editar.
4. Nada financeiro. MoviMenta: só a API oficial, sem gambiarra.
5. Logs sem dados pessoais. Nenhum e-mail entre 23h e 6h.
6. Mudar só o que foi pedido; nunca duplicar nada.
7. `node --check` antes de cada push (copiar `Codigo.gs` para um `.js`).
8. Toda mudança: entrada no `CONTEXTO.md` + commit com o rodapé de coautoria + push nas duas branches.
9. Respostas ao Kalyl: português, curtas, numeradas.

## 3. Versão (formato novo, pedido do Kalyl)
- `VERSAO_CODIGO` é inteiro e só cresce (a atualização automática compara números). Hoje: **325 = 1.2.3**.
- O que aparece para as pessoas sai de `versaoTxt_(n)`: A.B.C — C de 1 a 20; depois de x.y.20 vem x.(y+1).1; quando B chegaria a 5 vira (A+1).1.1. (322 = 1.1.20 · 323 = 1.2.1 · 383 = 2.1.1)
- A cada versão: `VERSAO_CODIGO` +1 e trocar a linha `* VERSÃO A.B.C (data) — …` do cabeçalho.
- Não pôr mais histórico "vNNN" nos comentários do código (limpeza de 04/12): o histórico vai só no `CONTEXTO.md`.

## 4. Como funciona hoje

### Fila de leads e plantão
- Fila única entre as unidades (aba "Escala da fila" manda nos períodos programados; fora deles, fila normal de onde parou).
- **Plantão do fim de semana (1.1.12, `CFG.ESCALA_GARANTIR`, entra sozinho na aba "Escala da fila")**:
  - Sex 04/12 18h → Sáb 05/12 18h: **Vitor Henrique** (Consolação) + **Kevelin** (Mogi)
  - Sáb 05/12 18h → Dom 06/12 18h: **Samia** (Consolação) + **Elaine** (Mogi)
  - Dom 06/12 18h em diante: fila normal.
  - 1.1.13 (`plantaoNovoLead_`): lead que chegou durante o plantão e ficou em Novo lead com outra vendedora passa para os plantonistas (rodízio, nota no card; linha "Plantão" no `_status`).
  - Próximos plantões: acrescentar em `CFG.ESCALA_GARANTIR` (ou a equipe preenche a aba direto). Regra: das 18h do dia anterior até 18h do dia do plantão.

### TV (ciclos em `cicloImpl_`)
- **Novembro: até 04/12 23:59.** A TV de novembro = **MoviMenta** (carteira de cada equipe):
  - Base: CSV exportado do MoviMenta na pasta "MoviMenta — base exportada (TV)" (vale o arquivo mais novo; aceita CSV, Planilha Google e Excel). Lida a cada 10 min → aba oculta `_mm_base` (sem CPF).
  - Carteiras: Verus = Consolação · Optas Mogi = Mogi · Guilherme Kaique = Gileade.
  - Cada TV soma só a sua carteira; venda sem vendedora ou de vendedora de outra equipe entra no total da equipe dona da carteira (card Hapvida / Fora do projeto). Card "Implantados" = implantadas da carteira (todas as operadoras).
  - Soma também o que subiu no MoviMenta depois da exportação ou está na fila (aba MoviMenta), sem duplicar (nº e nome).
  - Proposta duplicada no MoviMenta conta 1x só.
  - Outra promotoria cadastrada até 04/12 conta; depois, não.
- **Dezembro: 05/12 00h → 04/01.** Na 1ª rodada depois da 00h a TV vira sozinha (`TV_CICLO`). Fluxo:
  - Projeto Hapvida: proposta no ASI/Planium → conta na TV do vendedor e da equipe → automação cria a pasta no Drive → automação cadastra no MoviMenta.
  - Fora do projeto: card no PipeRun em Em contrato / Implantado / ganho → conta na TV (pela data da etapa ou do ganho). Pasta e MoviMenta ficam com o adm humano.
  - Implantado conta pela data em que foi implantado (Processado no ASI / implantada no Planium), não pela vigência.
  - Proposta PF parada há mais de 7 dias sai das contas; **PME nunca sai por isso**.
  - (1.1.16–1.1.19) PF em "Aguardando confirmação do cliente" entra no fluxo (pasta → MoviMenta) se for de 05/12 em diante; 7 dias sem aceite → sai das contas e tarefa CANCELAR no MoviMenta (se não subiu, não sobe). Antigas de novembro em cód. 6: fora, não sobem. Kelly = proposta 4844911 (substituiu a 4841963), entrada em 05/12 (`DATA_VENDA_FIXA`, `MM_SUBSTITUIDA`).
  - (1.1.14) Contrato + Impl. conta no mês da PROPOSTA (cadastro no MoviMenta / data da proposta), não no dia em que o card andou: o que contou em novembro não conta de novo em dezembro.
  - MoviMenta em dezembro é só conferência (exportação na pasta → diferença por equipe no `_status`).

### MoviMenta (travas da 1.1.11 — "isso não pode acontecer de jeito nenhum")
- Nunca sobe sem pasta no Drive (nem urgente). Pasta que não sai (motivo, 2+ tentativas ou ASI atrasado > 2 h) → "⚠ PENDÊNCIA" na coluna O que fazer da aba MoviMenta (1.1.15). Nunca o mesmo nº 2x (`MM_POSTADOS` + base exportada). Nome = nome completo da pasta (≥ 2 palavras).
- Outra promotoria que entrar → tarefa "🗑️ EXCLUIR do MoviMenta" no topo da aba MoviMenta; sai da TV; pasta vai para "NÃO CADASTRAR — outra promotoria".
- Duplicada → tarefa "🗑️ EXCLUIR a DUPLICADA do MoviMenta" (diz qual registro excluir e qual manter).

### Victor Brito (desligado)
- Números dele contam em novembro (na Consolação) até 05/12 (`CFG.DESLIGADOS_ATE`).
- Leads dele (`_victor_redist`, linha "Leads do Victor" no `_status`): de Em contrato para trás → card novo em Novo lead, dividido igual entre Gabrielly, Samia, Karoline e Vitor Henrique, com nota da etapa onde parou; card antigo passa para quem recebeu (título HISTÓRICO).
- Implantado e Standby **ficam com o Victor** (os 11 que já tinham ido foram desfeitos: antigo voltou, novo ficou perdido com nota).
- 04/12 16:41: 60 distribuídos, 277 na fila, ~11 por rodada.

## 5. Pendências (o que a próxima sessão segue)
1. **Kalyl excluir no MoviMenta as 5 duplicadas** (4840424 — excluir o registro "Mariana"/Em Análise e manter o da Sônia; 4841210, 4841308, 4841403, 1199712 — excluir o de 04/12 09:15). Até isso, MoviMenta fica acima da TV (Verus +R$ 547,72; Mogi +R$ 2.555,55).
2. **Conferir a virada à 00h de 05/12**: TV mostra "Dezembro", zerada, e passa a contar pelo PipeRun/ASI/Planium.
3. **Conferir o plantão**: aba "Escala da fila" com as 2 linhas; leads de sex 18h → dom 18h indo só para os plantonistas.
4. **Victor**: acompanhar até a fila acabar; os 4 cards "EM CONTRATO — GANHA" seguem indo para a Consolação (Kalyl ainda não disse se ficam com ele).
5. **Rotinas antigas — Kalyl vai decidir** (lista de 20 itens dada em 04/12; recomendação: tirar já 1–12 e 16; amanhã 3, 14, 17, 18; depois 15 e 19; manter 13 e 20):
   1 troca de dono de 06/11 (`repararDuplicados_`) · 2 ordem da fila da Gabrielly 30/11 (`ordemKalyl_`) · 3 links de dados das 22 propostas (`dadosLinksBate_`) · 4 propostas urgentes (`IMPL_URGENTE`/`MM_URGENTE`) · 5 telefones de outra promotoria 10/11 (`OUTRA_PROMO_SEED`) · 6 relatório diário desligado · 7 salvar painel do mês desligado · 8 sincronizar dono desligado · 9 aviso de lead novo desligado · 10 menus antigos da fila Gileade · 11 `instalarGatilhoRapido` · 12 `testarRelatorioFunil` · 13 ajuste/criar cards do Kalyl (manter) · 14 `META_MES_FORCADO` · 15 abas antigas do MoviMenta (seed) · 16 recuperação de 03/12 sem nº · 17 `DESLIGADOS_ATE` · 18 `MM_OUTRA_CONTA_ATE` · 19 redistribuição do Victor · 20 base do MoviMenta (manter).
6. **Perguntas sem resposta do Kalyl**: 2 contratos no mesmo card (65324930: 917349 + 1187021; 65900124: 4841403 + 4827410); equipe da 4777837; 29 propostas sem vendedora na base do MoviMenta (somam só no total da equipe).
7. Implantações do MoviMenta: a tela mostra 2 a mais na Mogi do que o CSV (propostas cadastradas antes de 05/11 e implantadas no período). Só bate se exportar período maior.

## 6. Como conferir (sem acessar a TV)
- O link da TV (script.google.com) é bloqueado neste ambiente; conferir pela planilha ou por foto do Kalyl.
- Baixar a planilha pelo conector do Drive como xlsx (arquivo "Leads GNDI") e ler com openpyxl: `_status` (linhas "Atualização automática", "Base do MoviMenta", "Leads do Victor", "Régua única", "Contas no revezamento"), aba MoviMenta, `_mm_base`, `_victor_redist`, "Escala da fila".
- Contas no revezamento: automacao@ costuma ficar no freio; kalylsoarescorporativo@ e josekalyl@ assumem. O link da TV só é atualizado pela conta que o criou.
- Para aplicar uma versão na hora: menu da planilha → "Aplicar atualização"; depois "▶ RODADA EXTRA: atualizar tudo agora".
