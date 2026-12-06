# Passagem para a próxima sessão — Leads GNDI

Atualizado em 06/12/2026. Versão no GitHub: **1.2.3 (325)**. Última versão vista rodando: 1.2.2, aplicada em 05/12 às 16:29; a 1.2.3 entra sozinha.

Leia este arquivo primeiro.
- Histórico de cada mudança, com o porquê: `CONTEXTO.md`.
- Instalação e configuração: `LEIA-ME.md`.

---

## 1. O que é

- **Script:** Apps Script "Automação Leads GNDI" (W3G Consultoria / Optas).
  - Um arquivo só: `Codigo.gs`.
  - Roda sozinho a cada 5 min: `rodar()`, com ScriptLock.
- **Planilha:** **Leads GNDI** (dono: kalylsoarescorporativo@gmail.com).
  - Tudo o que o Kalyl acompanha fica nela: as abas visíveis e a `_status`, que tem uma linha por assunto.
- **Contas no revezamento:** automacao@w3gconsultoria.com (principal), josekalyl@gmail.com e kalylsoarescorporativo@gmail.com.
  - Cada uma tem a sua cota de chamadas. A que estiver mais folgada roda a vez.
  - Em 05/12 as 3 foram testadas pelo Kalyl e estão autorizadas.
- **Atualização automática:**
  - A cada 5 min o script lê este repositório (branch configurado na propriedade `ATUALIZA_BRANCH`).
  - Se `VERSAO_CODIGO` for maior que a versão rodando, aplica o código novo e atualiza a implantação das TVs.
  - Leva de 5 a 30 min para entrar.
- **Branches:** trabalhar em `claude/stoic-volta-a72g2w` e empurrar também para `claude/relaxed-cori-57cnjz`. As duas estão autorizadas.

## 2. Regras firmes do Kalyl (não negociáveis)

1. Nunca colocar em arquivo, resposta, commit ou log:
   - senha, token ou chave de API;
   - a chave da TV (o `k=` do link);
   - CPF ou CNPJ.
2. Não mudar, mover nem trocar o dono de leads ou cards sem autorização explícita.
   - Autorizados até hoje: redistribuição do Victor, redistribuição do plantão, régua (valor e etapa do card pelo contrato).
3. Aba `_registros`: nunca apagar, renomear nem editar.
4. Nada financeiro.
5. MoviMenta: só a API oficial, sem gambiarra.
6. Logs sem dados pessoais.
7. Nenhum e-mail entre 23h e 6h.
8. Mudar só o que foi pedido. Nunca duplicar nada.
9. **Não errar no fechamento.** Erro na TV ou no MoviMenta vira erro no fechamento geral do Kalyl.
   - Na dúvida sobre número de mês, pergunte antes.
   - Nunca faça nada retroativo sem ele pedir.
10. `node --check` antes de cada push. O Apps Script não aceita `.gs`, então copie `Codigo.gs` para um `.js` no scratchpad.
11. Toda mudança leva:
    - entrada no `CONTEXTO.md`;
    - commit com o rodapé de coautoria;
    - push nas duas branches.
12. Respostas ao Kalyl: em português, curtas e numeradas.

## 3. Versão

- `VERSAO_CODIGO` é um inteiro e só cresce, porque a atualização automática compara números. Hoje: **325**.
- O que as pessoas veem sai de `versaoTxt_(n)`, no formato A.B.C:
  - C vai de 1 a 20;
  - depois de x.y.20 vem x.(y+1).1;
  - quando B chegaria a 5, vira (A+1).1.1.
  - Referências: 312 = 1.1.10 · 322 = 1.1.20 · 323 = 1.2.1 · 342 = 1.2.20 · 343 = 1.3.1 · 383 = 2.1.1.
- A cada versão:
  1. Somar 1 a `VERSAO_CODIGO`.
  2. Trocar a linha `* VERSÃO A.B.C (data) — …` do cabeçalho (linha 3).
- O histórico de versões não vai em comentário do código. Vai só no `CONTEXTO.md`.

---

## 4. O que esta sessão mudou (04 e 05/12) — da 304 à 325

| Versão | O quê |
|---|---|
| 304 | "Parada há +7 dias" vale só para **PF**. PME nunca sai das contas por isso. |
| 305 | Outra promotoria no MoviMenta: vira tarefa "🗑️ EXCLUIR do MoviMenta", sai da TV e a pasta vai para "NÃO CADASTRAR". Até 04/12 contava; depois, não. |
| 306 | Base do MoviMenta aceita **Excel**: `mmBaseLerExcel_` converte uma cópia e depois apaga a cópia. |
| 307 | Victor: os leads Implantado e Standby **ficam com ele**. Só de Em contrato para trás é distribuído. Os 11 já movidos foram desfeitos. |
| 308 | `forcarTudo_` também limpa os carimbos da base do MoviMenta, do prefixo das pastas e de "outra perder". |
| 309–311 | TV de novembro = MoviMenta. Detalhes: venda de vendedora de outra equipe vai para o total da carteira; card Implantados = implantadas da carteira; soma o que subiu depois da exportação ou estava na fila. |
| 312 (1.1.10) | Formato novo de versão. Limpeza de 1.086 comentários e de código morto. |
| 313 (1.1.11) | **Travas do MoviMenta**: nunca sobe sem pasta, nunca sobe o mesmo nº 2x, nome completo com 2+ palavras, dedupe da base, tarefa "EXCLUIR a DUPLICADA". |
| 314 (1.1.12) | Plantão do fim de semana em `CFG.ESCALA_GARANTIR`. |
| 315 (1.1.13) | `plantaoNovoLead_`: lead parado em Novo lead com outra vendedora durante o plantão vai para os plantonistas. |
| 316 (1.1.14) | TV de dezembro: "Contrato + Impl." conta no **mês da proposta**, não no dia em que o card andou. Não conta de novo o que já contou em novembro. |
| 317 (1.1.15) | Leitura do ASI, que também cria as pastas, roda **primeiro** na rodada se estiver atrasada mais de 2 h. Pasta que não sai vira "⚠ PENDÊNCIA" na aba MoviMenta. |
| 318 (1.1.16) | PF em "Aguardando confirmação do cliente" (cód. 6) entra na aba MoviMenta. |
| 319 (1.1.17) | Exceção da Kelly: `DATA_VENDA_FIXA`, conta como entrada em 05/12. |
| 320 (1.1.18) | Trava: cód. 6 só entra se o orçamento for **de 05/12 em diante**. As ~25 antigas de novembro ficam fora. |
| 321 (1.1.19) | **7 dias sem aceite do cliente** (PF, de 05/12 em diante): sai das contas e vira tarefa de cancelar no MoviMenta. Se ainda não subiu, não sobe. |
| 322 (1.1.20) | O erro das pastas mostra a conta (`implErroTxt_`) e vira pendência na aba MoviMenta. |
| 323 (1.2.1) | A venda da Kelly é a **4844911**, refeita em 04/12. A 4841963 foi substituída: `MM_SUBSTITUIDA`. "Em digitação pela Concessionária" também entra, de 05/12 em diante. |
| 324 (1.2.2) | Proposta **atrasada** (emitida antes de 05/12) não conta em dezembro, nem se o card andar agora. Isso vale também para card sem proposta na régua (`orcCard`). |
| 325 (1.2.3) | Rodada de pastas que termina bem apaga o erro antigo ("Acesso negado: DriveApp" ficava preso no `_status`). |

---

## 5. O que o sistema faz hoje

### 5.1 Rodada (`rodar`, a cada 5 min) — ordem do começo

1. Registra a conta.
2. `autoAtualizar_`: lê o GitHub.
3. `autoImplantar_`.
4. `forcarTudo_`.
5. Se o ciclo mudou (`TV_CICLO`), limpa os caches da TV e força recálculo.
6. **Se a leitura do ASI tem mais de 2 h** (`ASI_ULTIMA`): `valoresDoOrcamento_()` logo no começo. Ela lê os orçamentos do ASI, grava `_orc_hist` e cria as pastas no Drive (`implantacoesAsi_`).
7. Pastas urgentes (`implantacoesDaJornada_`).
8. Planium (propostas PME).
9. Contrato PME.
10. **Aba MoviMenta** (`movimentaFila_`).
11. MoviMenta urgente.
12. Base do MoviMenta (`mmBaseAtualizar_`).
13. Painel por equipe e TV.
14. Plantão (`plantaoNovoLead_`).
15. Victor.
16. E-mails, revezamento de contas e o resto: funil, perdidos, sincronização PipeRun, ASI (de novo, se der tempo), jornada, valor mínimo etc. Cada passo tem limite de tempo `t0`.

### 5.2 Fila de leads e plantão

- **Fila única** entre Mogi, Consolação e Gileade.
  - A aba "Escala da fila" manda nos períodos programados.
  - Fora deles, a fila normal continua de onde parou.
- **Plantão 04 → 06/12** (`CFG.ESCALA_GARANTIR`, entra sozinho na aba):

  | Período | Consolação | Mogi |
  |---|---|---|
  | Sex 04/12 18h → Sáb 05/12 18h | Vitor Henrique | Kevelin |
  | Sáb 05/12 18h → Dom 06/12 18h | Samia | Elaine |
  | **Dom 06/12 18h em diante** | fila normal | fila normal |

  - Em 05/12 15:18: Vitor 26 e Kevelin 26 leads, 0 movidos (nenhum lead ficou parado com outra vendedora).
- `plantaoNovoLead_`: lead criado durante o plantão, aberto, em Novo lead e com dona que não é plantonista vai para a plantonista com menos leads.
  - Pode trocar de funil se a equipe for outra.
  - Deixa nota "🔁 Plantão" no card.
  - Controle: `PLANTAO_FEITO`.
  - Roda até 1 h depois do fim do plantão.
- **Próximos plantões:** acrescentar em `CFG.ESCALA_GARANTIR` ou a equipe preenche a aba direto. Período: 18h do dia anterior até 18h do dia do plantão.

### 5.3 TV — ciclos (`cicloImpl_`)

**Novembro (até 04/12 23:59) — fechado.** A TV de novembro era igual ao MoviMenta.
- Base: exportação na pasta "MoviMenta — base exportada (TV)", gravada em `_mm_base`.
- Carteiras: Verus = Consolação · Optas Mogi = Mogi · Guilherme = Gileade.
- `CFG.MM_BASE_MANDA` só tem `'2026-11'`.

**Dezembro (05/12 → 04/01)** — a TV conta pelo sistema (ASI, Planium e PipeRun):
- **Contrato + Impl.** (`fat` em `painelDadosCalc_`):
  - Entram os cards em Em contrato ou Implantado.
  - O mês é o da **data da venda**: a menor entre
    - a data em que o card entrou em Em contrato ou Implantado;
    - a data da proposta na régua (cadastro no MoviMenta pela `_mm_base`, ou "Data da proposta" da aba MoviMenta);
    - a data do orçamento no ASI ligado ao card (`orcCard`, via `_orcamentos` + `_orc_hist`).
  - **Proposta emitida antes de 05/12 não conta em dezembro**, mesmo que o card ande agora.
  - **Única exceção:** `DATA_VENDA_FIXA = { '4844911': { card: '66162296', dia: '2026-12-05' } }` — Kelly, vendedor Vitor H., R$ 1.043,15. Decisão do Kalyl: conta como entrada em 05/12 na TV, no Drive e no MoviMenta. Não acrescentar outras sem ele pedir.
- **Implantados no mês:** conta pela data em que a Hapvida implantou (Processado no ASI ou implantada no Planium), não pela vigência.
- **Previsão:** Aguardando documentação.
- **Saem das contas:**
  - proposta cancelada;
  - outra promotoria;
  - **PF** parada há mais de 7 dias;
  - **PF** com 7 dias sem aceite do cliente (ver 5.4).
  - **PME nunca sai por tempo parado.**
- **Fora do projeto** (outras operadoras, carteira ativa, vendas próprias): conta pelo card no PipeRun em Em contrato, Implantado ou ganho, pela data. Pasta e MoviMenta ficam com o administrativo humano.
- **MoviMenta em dezembro é só conferência.** Uma exportação na pasta mostra a diferença por equipe no `_status`.
- O letreiro "Últimas 72h" mostra as movimentações do funil, sem efeito nas contas.

### 5.4 Fluxo da proposta (Projeto Hapvida) — "sem erros"

1. **Entrou no sistema**: proposta no ASI (PF) ou no Planium (PME) → conta na TV em 15 a 30 min, se estiver ligada a um card.
   - Proposta sem card ligado não conta até alguém definir a equipe.
2. **Pasta no Drive** (automação): pasta "Implantações Hapvida — W3G", por unidade.
   - Situações do ASI que geram pasta: `CFG.IMPLANTACAO.statusAsi = [1, 11, 17, 10, 5, 6, 12, 3, 8, 9]`.
3. **MoviMenta** (automação, API oficial): **só depois da pasta**. Cadastra como Em Análise, com `dataAssinatura` = "Data da proposta" da aba.
4. **Se a pasta não sai:** a aba MoviMenta mostra "⚠ PENDÊNCIA: a automação NÃO conseguiu criar a pasta no Drive (motivo · tentativas)" quando:
   - há um motivo em `IMPL_PULOU`;
   - houve 2+ tentativas (`IMPL_AUTO_TENT`);
   - a leitura do ASI está atrasada mais de 2 h;
   - ou existe `IMPL_ERRO`.
5. **Quem entra na aba MoviMenta pelo `_orc_hist`** (antes de ter pasta):
   - Assinado, Aguardando pagamento, Processado e Autorizado;
   - "Aguardando confirmação do cliente" e "Em digitação pela Concessionária" **só se o orçamento for de 05/12 em diante**, ou se estiver em `DATA_VENDA_FIXA`.
6. **7 dias sem aceite** (PF, proposta de 05/12 em diante, `MM_REGRA_ACEITE_DESDE`): se a situação continua "Aguardando confirmação do cliente" há mais de 7 dias, mesmo que o card tenha andado:
   - sai das contas (`reguaIdx_` → `parado`, `R.semAceite`);
   - se já está no MoviMenta, vira "🔁 Falta marcar Cancelada" (a equipe cancela, ou cola o link e a automação cancela);
   - se não subiu, vira "⛔ Não sobe — 7 dias sem aceite do cliente" e não vai à API;
   - se o cliente aceitar (a situação muda), volta sozinha para o fluxo.
   - **Não é retroativo.**
7. **Proposta substituída** (`MM_SUBSTITUIDA = { '4841963': '4844911' }`): fica fora da régua, da aba e do MoviMenta.

### 5.5 Travas do MoviMenta (1.1.11 — "isso não pode acontecer de jeito nenhum")

- Nunca sobe sem pasta no Drive, nem se for urgente (`mmPodeSemPasta_` devolve `''`).
- Nunca sobe o mesmo nº 2x: `MM_POSTADOS` + nº da base exportada (`mmBaseNus_`).
- Nome do cliente: o nome completo da pasta, com 2 palavras ou mais.
- **Duplicada:** vira a tarefa "🗑️ EXCLUIR a DUPLICADA do MoviMenta" (diz qual registro excluir e qual manter) e conta 1x.
- **Outra promotoria:** vira a tarefa "🗑️ EXCLUIR do MoviMenta", sai da TV e a pasta vai para "NÃO CADASTRAR — outra promotoria".

### 5.6 Victor Brito (desligado)

- Os números dele contaram em novembro, na Consolação (`CFG.DESLIGADOS_ATE` até 05/12).
- Leads redistribuídos: **337 de 337**, sem fila.
  - Vitor H. 85, Gabrielly 84, Samia 84, Karoline 84.
  - Os 11 implantados ou em Standby **ficam com o Victor**.

### 5.7 Outros pontos de atenção

- **Kolmeya:** dá erro 403. Falta o suporte do Kolmeya liberar o IP.
- **Modo economia:** com a cota alta, o funil roda a cada 15 min, a jornada a cada 45 min e o PME fica pausado. Também aparece "Serviço chamado muitas vezes: urlfetch".
- **Planium:** "não consegui ler a lista de propostas em digitação". Não trava o resto.
- **Implantação das TVs:** às vezes o PUT dá 403 na conta da vez. Outra conta atualiza o link; conferir em "TVs: … na versão N ✅".

---

## 6. Pendências (o que a próxima sessão segue)

1. **Kelly 4844911:** conferir se subiu no MoviMenta com data de 05/12. Em 05/12 16:40 estava em "Falta cadastrar", já com pasta.
2. **5 duplicadas no MoviMenta, o Kalyl exclui:**
   - 4840424: excluir o registro errado (Em Análise, criado sem pasta) e manter o implantado;
   - 4841210, 4841308, 4841403 e 1199712: excluir o registro de 04/12 09:15.
   - As tarefas estão no topo da aba MoviMenta.
3. **Aba MoviMenta (05/12 16:40):** 5 propostas para mover para Implantada e 3 para marcar Cancelada.
4. **Plantão:** conferir que a fila voltou ao normal no domingo 06/12 às 18h.
5. **Segurança:** a pasta "Implantações Hapvida — W3G" está como "Qualquer pessoa com o link: Editor" e tem documentos de clientes.
   - Recomendado: Restrito.
   - Decisão do Kalyl; não mexer sem ele pedir.
6. **Rotinas antigas: o Kalyl vai decidir.** Recomendação:
   - tirar já: 1–12 e 16;
   - depois de 05/12: 3, 14, 17 e 18;
   - depois: 15 e 19;
   - manter: 13 e 20.

   Os 20 itens:
   1. troca de dono de 06/11 (`repararDuplicados_`)
   2. ordem da fila da Gabrielly de 30/11 (`ordemKalyl_`)
   3. links de dados das 22 propostas (`dadosLinksBate_`)
   4. propostas urgentes (`IMPL_URGENTE`/`MM_URGENTE`)
   5. telefones de outra promotoria de 10/11 (`OUTRA_PROMO_SEED`)
   6. relatório diário desligado
   7. salvar painel do mês desligado
   8. sincronizar dono desligado
   9. aviso de lead novo desligado
   10. menus antigos da fila Gileade
   11. `instalarGatilhoRapido`
   12. `testarRelatorioFunil`
   13. ajuste e criação de cards do Kalyl (manter)
   14. `META_MES_FORCADO`
   15. abas antigas do MoviMenta (seed)
   16. recuperação de 03/12 sem nº
   17. `DESLIGADOS_ATE`
   18. `MM_OUTRA_CONTA_ATE`
   19. redistribuição do Victor
   20. base do MoviMenta (manter)
7. **Perguntas sem resposta do Kalyl:**
   - 2 contratos no mesmo card: 65324930 (917349 + 1187021) e 65900124 (4841403 + 4827410);
   - a equipe da 4777837;
   - 29 propostas sem vendedora na base de novembro.
8. **"Implantados no mês":** hoje uma proposta antiga implantada em dezembro aparece nesse quadro, não no valor de vendas. O Kalyl ainda não disse se quer tirar.

## 7. Como conferir (sem abrir a TV)

- O link da TV (script.google.com) é bloqueado neste ambiente. Confira pela planilha ou por foto do Kalyl.
- Baixe a planilha pelo conector do Drive como xlsx (arquivo "Leads GNDI") e leia com `python3 -I` + openpyxl, em pasta própria no scratchpad.
  - Linhas do `_status` que importam:
    - "Atualização automática" (versão rodando)
    - "Pastas de implantação (Drive)"
    - "Assistente de Vendas (valores)" (última leitura do ASI)
    - "Aba MoviMenta"
    - "Base do MoviMenta"
    - "Plantão"
    - "Régua única"
    - "Contas no revezamento"
    - "Último erro"
  - Abas: MoviMenta (linha 2 = cabeçalho), `_mm_base`, `_orc_hist`, `_orcamentos`, `_funil`, "Movimentações do funil", "Escala da fila", `_registros` (só ler), "Desempenho — Projeto Hapvida".
- Para aplicar uma versão na hora: menu da planilha → "Aplicar atualização", depois "▶ RODADA EXTRA: atualizar tudo agora".
