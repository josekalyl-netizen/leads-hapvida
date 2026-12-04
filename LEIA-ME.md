# LEIA-ME PARA O CLAUDE CODE — Sistema "Leads GNDI" (W3G / Optas) + MoviMenta

> Documento de passagem de bastão, escrito em 29/11/2026 a partir de toda a conversa e do código (Codigo.gs v210, 9.158 linhas).
> **➡ Estado mais recente (04/12/2026, v272): leia também o `CONTEXTO.md`.**
> Quem lê: o Claude Code. Quem manda: Kalyl Soares.

---

## ⚡ ATUALIZAÇÃO AUTOMÁTICA (desde v212, 29/11/2026)
- O código vive no GitHub `josekalyl-netizen/leads-hapvida`, arquivo `Codigo.gs`, branch **`claude/relaxed-cori-57cnjz`** (configurável na propriedade `ATUALIZA_BRANCH`).
- A automação confere o GitHub a cada 5 min (`autoAtualizar_`, 1ª coisa do `rodar()`): se `const VERSAO_CODIGO` for MAIOR que a que roda, troca o código, cria versão e atualiza todas as implantações de App da Web (TVs, gerencial, webhook WhatsApp). Manda e-mail ao Kalyl.
- **Para publicar uma mudança:** edite, aumente `VERSAO_CODIGO` e a linha `* VERSÃO:` do topo, `node --check`, commit e push nesse branch. Nada de pedir para o Kalyl colar.
- Requisitos (feitos 1x pelo Kalyl): `appsscript.json` com os escopos deste repositório, API do Apps Script ligada (script.google.com/home/usersettings) na conta automacao@, token do GitHub (só leitura) pelo menu 🔄.

## 📋 FILA MOVIMENTA (desde v212)
- Aba `Fila MoviMenta`: toda proposta PF (pasta em `_implantacao`) e PME (`_planium_propostas`) entra sozinha (a cada 30 min, `movimentaFila_`). Coluna 15 "Status no MoviMenta (hoje)" é a fonte (semeada de `Propostas MoviMenta`). `movimentaEnviar_` é onde entra a API do MoviMenta (falta a documentação).
- **v213:** `Fila MoviMenta`, `Propostas MoviMenta` e `Pendências MoviMenta` viraram UMA aba visível **`MoviMenta`** (linha 1 = resumo, linha 2 = cabeçalho). Colunas-chave: SITUAÇÃO · O que fazer · Quem faz · **Feito? (✔)** (marcou → a automação anota o novo status/cadastro e desmarca, em até 15 min) · Status no MoviMenta (hoje) · Cadastro completo?. As 2 abas antigas ficam **ocultas** (não apagadas) e ainda são lidas como histórico. A aba antiga `Fila MoviMenta` foi renomeada para `MoviMenta`.
- **v214/v215:** a aba `MoviMenta` também traz o texto detalhado das Pendências de 28/11 (na Observação), **Data da proposta** (Propostas → `_orc_hist` "Criado em" → Entrou em), **Quando**, **Projeto Hapvida** e a coluna **#**. Ordem = FILA: primeiro tudo que tem tarefa, da proposta **mais antiga para a mais recente**; depois as resolvidas, também por data.
- **v216 (30/11):** o Apps Script foi ligado a um projeto do Google Cloud próprio (nº 1089669166764, "My First Project", Apps Script API ligada, OAuth externo publicado) — sem isso a API recusa trocar o código. O link das TVs (implantação …BFuR3k) foi criado pela conta **kalylsoarescorporativo@gmail.com**: só ela consegue atualizá-lo; `autoImplantar_` tenta a cada 5 min em toda conta e só a dona consegue. Fluxo testado de ponta a ponta: v215→v216 entrou sozinha e a TV foi para a versão 82.

## 0. RECADO DIRETO PARA VOCÊ, CLAUDE CODE (leia primeiro)

1. **Tudo já está construído e funcionando.** Você NÃO precisa construir, refazer, reorganizar nem "melhorar" nada por conta própria. O sistema tem ~9 mil linhas e foi validado em produção ao longo de semanas.
2. **Daqui em diante o Kalyl mexe e altera tudo através de você.** Seu papel é: **entender** o sistema, **responder** o que ele perguntar, **fazer alterações pequenas, cirúrgicas e pedidas** e **explicar** o que mudou. Ele usa você porque economiza muito token.
3. **Não leia o Codigo.gs inteiro** (916 KB). Use `Grep` para achar a função/constante e `Read` só do trecho (offset/limit). O mapa na seção 12 diz onde cada coisa está.
4. **Mexa só no que ele pediu.** Nada de refatorar, renomear, "limpar" ou mudar regra de negócio sem ordem expressa. Várias regras abaixo são "firmes" e não podem ser quebradas.
5. **Ele não programa.** Fluxo dele: você edita o Codigo.gs → ele **cola o arquivo inteiro** no editor do Apps Script → cria **"Nova versão"** → atualiza a **implantação** (deployment). Portanto: entregue sempre o arquivo completo e salvo, diga exatamente o que ele precisa clicar, e **aumente o número de versão no comentário** (vNNN) a cada mudança.
6. **Idioma e estilo:** português do Brasil, direto, estratégico, passos numerados, termos do setor ("vidas", sinistralidade, carteira ativa, churn, reajuste ANS). Sem enrolação, sem pedir confirmação do que é óbvio.
7. **Nunca coloque senha, token, chave de API ou CPF/CNPJ em arquivo, resposta, commit ou log.** Segredos ficam em *Propriedades do script* do Apps Script.
8. **Se algo aqui estiver desatualizado, o código vence.** Confirme com `Grep` antes de afirmar.

---

## 1. QUEM É O USUÁRIO E COMO ELE TRABALHA

- **Kalyl Soares** (José Kalyl dos Santos Soares) — **Supervisor Comercial** da **W3G Consultoria Corporativa** (corretora de planos de saúde, São Paulo), PJ. Responsável pela **Optas** (marca laranja, símbolo de infinito) e pela rede de corretores parceiros. Programa de treinamento "Vendedor Completo".
- **Não programa.** Cola o Codigo.gs inteiro, cria "Nova versão" e atualiza a implantação.
- Quer respostas curtas, objetivas, numeradas. Fala "vidas" (não "beneficiários") ao falar de volume.
- **Contas Google:** `automacao@w3gconsultoria.com` (administradora, onde a automação roda; domínio sem ".br"; Google Workspace Plus pago) e `kalylsoarescorporativo@gmail.com` (reforço e remetente dos e-mails); 3ª conta ligada em 11/11. O domínio `@w3gconsultoria.com.br` **não** tem Workspace.
- Pessoas: **Jhon (Johnatan Cavalcante)** gerente geral; **Valdecir** gestor Mogi; **Joana** gestora OPTAS|Consolação; **Ettore** (Hapvida, recebe relatórios); **Kezia** administrativa (MoviMenta); **Roseli** (promotora no ASI; todos os orçamentos da equipe saem no login dela).

---

## 2. REGRAS FIRMES (NÃO QUEBRAR)

1. **A automação NÃO pode mudar, mover nem trocar o dono de leads/cards sem autorização do Kalyl.**
2. **Valor de referência da venda = sempre o do sistema/boleto (Hapvida/ASI)**, nunca o do CRM. Card da Hapvida nunca fica sem valor (valor mínimo estimado pelo ASI/tabela da cidade quando a vendedora não preenche).
3. **Comando manual (menu) não passa de ~5 min nem pode ser quebrado pela rodada automática**: o que demorar continua sozinho em segundo plano.
4. **Nenhum e-mail entre 23h e 6h** (sai em lote às 6h). Coleta/planilha/PipeRun seguem 24h.
5. **Fila justa e fixa**; quando ele manda travar/fechar a fila de alguém, trava **tudo** para a pessoa (lead novo, retrabalho e troca de equipe). Redistribuição **nunca devolve o lead para a mesma vendedora**.
6. **Só conta como venda da equipe a proposta em que a Roseli é a promotora no ASI.** Venda de outra promotoria sai das contas e o card vai para o funil "VENDAS DE OUTRA PROMOTORIA" **como perdido**.
7. Card que estava em etapa positiva e foi movido para **Perdido** = cliente cancelou; sai dos números do vendedor, da TV e dos painéis.
8. **Retrabalho:** lead com card ainda aberto não vai para retrabalho; troca de equipe da Hapvida só após 40 dias na lista; carteira ativa só libera 4 meses após a perda (6 a partir da 2ª).
9. **TV mostra só primeiros nomes.** Sem dados de saúde de cliente armazenados.
10. **Planilha:** nunca apagar/renomear/editar a aba oculta `_registros` (memória da automação — sem ela, tudo seria reimportado e reenviado).
11. **Nada de pagamentos, trades, ou ações financeiras** feitas por automação/assistente.
12. Preferir "Hapvida" a "GNDI/Hapvida" nos e-mails.

---

## 3. VISÃO GERAL DO SISTEMA

**O que é:** automação em **Google Apps Script** presa à planilha **"Leads GNDI"**.
- Planilha: `https://docs.google.com/spreadsheets/d/1VcAVBC00KTM8xx1S2k6GLDeWZHU_MF3-2REqpFcsGKg`
- Arquivo de código: `Codigo.gs` (v210). No ambiente da Anthropic ele ficou em `/home/claude/leads/automacao/Codigo.gs`; a cópia "de verdade" é a que está no Apps Script do Kalyl — **peça o arquivo atual a ele se não estiver no seu disco**.
- Roda desde **21/10/2026**. Gatilho principal `rodar()` a cada **5 min**; `wppRapido_` a cada **1 min** (WhatsApp); auditoria ~6h; relatórios 7h. Usa `LockService` para evitar rodadas paralelas.
- Menu da planilha: **"⚙️ Leads GNDI"** (`onOpen`, linha ~173) com ~70 itens (ver seção 12).

**O que faz (resumo):**
1. Entra no portal **Planium (GNDI/Hapvida)** automaticamente (login renovado a cada ~2h30) e importa **todo lead novo** para a planilha, **sem duplicar** (ID + telefone). Uma aba por mês ("Novembro 2026"…), mais antigo em cima. A W3G tem autorização formal da operadora para acesso automatizado (o portal não tem API oficial).
2. **Distribui** cada lead verdadeiro (1ª vez do telefone) por **fila única justa** entre as vendedoras e cria **pessoa + oportunidade no PipeRun CRM**, com origem "Projeto Hapvida" e responsável = vendedora.
3. Lê o **ASI ("HapVida — Assistente de Vendas")** — histórico de orçamentos/emissões — para preencher **valor** do card (só quando R$ 0,00) e acompanhar a **jornada** (status Hapvida 0…17).
4. Gera **e-mails**: avisos de lead (lotes), relatório diário 7h (hoje **desligado**: `RELATORIO_DIARIO_LIGADO:false`), movimentações do funil, pendências do gestor, desempenho por equipe, fechamento mensal (dia 1), retorno semanal à Hapvida (segunda).
5. **Painéis de TV** (Mogi e Consolação, identidade OPTAS laranja/branco) e **Painel Gerencial**, **Painel de Implantação** (mês do calendário, por equipe/vendedor, em vidas e valor).
6. **Pastas de implantação no Drive** para toda proposta (PF do ASI, PME do Planium) com "00 - Dados para cadastro" (Google Sheet) + "00 - Ficha completa" (PDF) + PDF do contrato Planium (PME).
7. **Retrabalho / abordagem ativa**, **troca de equipe**, **outra promotoria**, **autocorreções**, **WhatsApp (Evolution API)** e **SMS Kolmeya** viram lead.

**Cota do Google:** conta nova tinha ~20 mil chamadas/24h; Workspace pago = 100 mil. A automação tem "modo economia/freio" e revezamento entre as 3 contas. Veja `UF_*`, `limitesAltos_`, `freio_`, `economia_`.

---

## 4. CONFIGURAÇÃO (CFG) — o que você precisa saber

Tudo em `const CFG` (linha 42). Destaques:
- **Vendedoras / equipes** (nomes idênticos aos usuários do PipeRun; a ORDEM importa):
  - **Mogi** (gestor Valdecir; registro interno "OPTAS Mogi"): Wanderleia Gugel Soares, Elaine Aparecida Martinez, Kevelin Diniz, Isabela Alves.
  - **OPTAS | CONSOLAÇÃO** (gestora Joana; registro interno "Verus"; funil `consolacao.*saude`): Karoline Souza da Silva, Victor Brito Marino, Gabrielly de Jesus Santos, Vitor Henrique Souza dos Santos, Samia Pereira Mesquita. (Andreia saiu.)
  - **Gileade** (responsável Jhon; registro "Guilherme Kaique (Gileade)"; funil GILEADE CORRETORA): Guilherme Kaique.
- `FILA_ORDEM` intercala as equipes (rodízio da fila única desde `FILA_UNICA_DESDE` = 29/10/2026 00h). `FILA_PRIORIDADE`/`ESCALA_*`/`FORA_DA_FILA`: períodos especiais; o Kalyl prefere fechar/abrir filas **pelo menu** (⏹/▶) a usar a aba "Escala da fila".
- `VINCULO_ORCAMENTO`, `PROPOSTA_PME`: correções manuais (card → proposta/valor/vidas).
- `RETRABALHO`, `TROCA_DIAS_MIN:40`, `TROCA_GILEADE`, `RETRABALHO_PRIORIDADE_ORIGENS`.
- `EMAILS_PADRAO`: destinatários (podem ser trocados nas *Propriedades do script* sem mexer no código). Kalyl recebe avisos/relatórios; Valdecir só avisos de lead e cobrança (R$ 0,00 e parados em Novo lead); Jhon só relatórios; Ettore (Hapvida) recebe só o que é da Hapvida (desempenho **interno** NÃO vai para a Hapvida).
- `IMPLANTACAO`: raiz do Drive "Implantações Hapvida — W3G" (`raizId` no código), status ASI considerados `[3,8,9,12]`.
- `ASI_STATUS_CANCELADOS:[2,13,14,15]`; `ASI_ORDEM_STATUS` define o orçamento "válido" do cliente (o mais avançado não cancelado).
- **Propriedades do script (segredos — nunca em código):** `PLANIUM_USUARIO/SENHA`, `PIPERUN_TOKEN`, token Kolmeya, config Evolution, login do portal de vendas Planium (propostas PME), `EMAIL_*`.

---

## 5. ABAS DA PLANILHA (principais)

Visíveis: abas mensais de leads ("Novembro 2026"…), `Escala da fila`, `Movimentações do funil`, `Painel de Implantação`, `Implantações (Drive)`, `Desempenho — Projeto Hapvida`, `Desempenho — Não Hapvida`, `Retrabalho`, `Blacklist`, e (criadas em 28/11) **`Propostas MoviMenta`** e **`Pendências MoviMenta`**. A antiga `Controle MoviMenta` foi **ocultada** (substituída).

Ocultas (memória/estado — **não mexer sem necessidade**): `_registros` (crítica), `_status`, `_funil`, `_orcamentos`, `_orc_hist`, `_cot_hist`, `_jornada`, `_implantacao`, `_impl_datas`, `_planium_propostas` (col. N = link da pasta Drive de cada PME), `_ds`, `_crm_asi`, `_vidas`, `_tabela_pme`, `_ponto_atencao`, `_troca_equipe`, `_retrab_envios`, `_retrab_perdidos`, `_auto_correcoes`, `_fora_manual`, `_outra_promotoria`, `_promotoria_check`, `_perdidos_motivo`, `_ativa_status`.

Colunas dos leads (`COLUNAS`): ID, Recebido em, Nome, Telefone, E-mail, Cidade, UF, …, Vidas, Contratação, Produto, …, Status, Temperatura, Campanha, Resumo da conversa (bot), **Vendedora (col. 25)**, **Observações (col. 26)**.

---

## 6. INTEGRAÇÕES

| Sistema | Papel | Observações |
|---|---|---|
| **Planium (GNDI/Hapvida)** | Origem dos leads; portal de vendas com propostas **PME** | Login automático; `planiumPropostasAtualizar_`, `planiumPastas_` (ficha PDF + contrato PDF; PDF só vale se terminar em `%%EOF`). |
| **PipeRun CRM** (`api.pipe.run/v1`) | Cards, funis, responsáveis | Etapas: Novo lead → … → Reunião proposta → Documentação contrato → Assinatura → Em contrato → Standby (venda fechada, vigência futura) → Implantado; perdas: SEM RETORNO, SEM INTERESSE, FORA DE PREÇO OU REGIÃO (há automação do Kalyl no PipeRun que marca perdido); funis: principal (Mogi), "OPTAS CONSOLAÇÃO | SAÚDE", "GILEADE CORRETORA", "VENDAS DE OUTRA PROMOTORIA", "PONTO DE ATENÇÃO". Card ATIVA: título começa com "ATIVA \| ORIGEM". |
| **ASI** (`ai-plans-assistent-frontend.vercel.app`) | Orçamentos/emissões Hapvida, promotor, status 0…17, data de implantação (Processado) | Só lê; **nunca move etapa**; preenche valor se R$ 0,00. |
| **Google Drive** | Pastas por proposta | Pasta raiz compartilhada com as contas do revezamento. Dentro do projeto há "PF — Pessoa Física", "PME — Empresas" e "NÃO CADASTRAR — outra promotoria". Nome da pasta carrega o status (⏳ EM ANÁLISE / ✅ IMPLANTADO / ❌ CANCELADA). "Assinado pelo cliente" conta como aguardando pagamento. |
| **Evolution API** (WhatsApp, Docker do Kalyl) | Lead que chama no WhatsApp vira lead (origem SMS, 2ª fila fora do Projeto Hapvida, só Mogi + Consolação); resposta automática se identificando como consultoria da Hapvida | `wppRapido_` 1 min; menu liga/desliga resposta. |
| **Kolmeya** (SMS) | Respostas "sim" viram lead | **Exige IP fixo (whitelist)** → "intermediário Cloud Run" (menu). Pendente: o TI do Kalyl montar o relay. Há tarefa agendada diária 18:41 "Conferir retorno do SMS Hapvida (5 primeiros casos)". |
| **MoviMenta** (`movimentahub.com.br`) | Sistema do **financeiro/comissão**: toda proposta é cadastrada lá | Ver seção 9 (grande trabalho de 28/11). |

---

## 7. REGRAS DE NEGÓCIO IMPORTANTES

- **Metas (09/11):** Mogi — Wanderleia e Elaine R$ 10 mil; Kevelin e Isabela R$ 5 mil. Consolação — R$ 6 mil por vendedor (30 mil). Meta 2 = +R$ 5 mil com prêmio surpresa. Conta só **Em contrato + Implantado**, pela data em que o card **entrou na etapa**. **Mês fecha no dia 05** (sábado → sexta; domingo → segunda). O **Painel de Implantação** usa mês do **calendário** (01 → último dia).
- **TV:** valores = só o real (Em contrato + Implantado); projeção (+ Ag. documentação + Standby) só como barra de evolução.
- **Conversão por vendedor** = implantados no mês ÷ leads recebidos no mesmo mês (implantado conta no mês da implantação).
- **Data de implantação** = a da Hapvida (ASI Processado → Planium), nunca a do funil, se existir.
- **Troca de equipe ("torneira", só abre quando ele manda):** lead Hapvida perdido por Mogi vai para Consolação e vice-versa; se perder de novo, entra na fila de retrabalho (4 meses). Gileade: retrabalho próprio (`TROCA_GILEADE`, mais recentes primeiro, sem espera).
- **Retrabalho/abordagem ativa:** fila única, mais antigo → mais novo, nunca volta ao mesmo vendedor; Kalyl define quantos por dia e liga o envio; bases externas só entram quando ele envia. Envio hoje **desligado** até ele mandar.
- **Relatório semanal Hapvida (segunda):** semana anterior (segunda a sexta, sem feriados), Excel anexo com qualificação 1 Sem retorno, 2 Declinado sem interesse, 3 Declinado comercial (valor/abrangência), 4 Em negociação, 5 Implantação, 6 Fechado → Ettore, Jhon, Kalyl.
- **PME sem card no PipeRun** aparece como "PME implantada sem card no PipeRun" (v210) — pendência: definir dono.

---

## 8. HISTÓRICO RESUMIDO DE VERSÕES (do código e da conversa)

Fases entregues e estáveis: captura Planium + planilha mensal + avisos + relatórios (21/10) → fila justa e escalas de plantão (23/10) → PipeRun + vínculo de orçamento + valores ASI (out) → fila única com 3 equipes (29/10) → desempenho por equipe/TV (nov) → outra promotoria e painéis (10/11) → Painel de Implantação e pastas Drive (12/11, v151–v171) → retrabalho, troca de equipe, Gileade (v173–v188) → relatório semanal Hapvida (v185) → WhatsApp/Evolution e Kolmeya (v19x–v20x) → ficha completa PME com todos os campos do Planium (v199), PDFs conferidos (v209), "PME sem card" (v210).
**Atenção:** o Kalyl pode ainda **não ter subido a v210** no Apps Script — **confirme com ele antes de assumir qual versão está em produção.**

---

## 9. PROJETO MOVIMENTA (28–29/11/2026) — O QUE FOI FEITO E O QUE FALTA

### 9.1 Objetivo
Para o "Projeto Hapvida" (109 PF + 29 PME = 138 propostas): **um único registro por cliente, completo, com o selo "Projeto Hapvida"**; todas passam por **Em Análise** e depois **Implantada** (com data de vigência; sem vigência, data do dia). **Regra do MoviMenta: só conta implantação quando a proposta é MOVIDA para Implantada** (cadastrar já como implantada não conta). Só implantar as já implantadas na Hapvida (ASI "Processado"); as demais ficam em Em Análise.

### 9.2 O que foi executado (via navegador, no login do Kalyl)
- **134 duplicatas apagadas** ("Apagar proposta" com motivo; vão para "Propostas apagadas" e **são restauráveis**). Mantido o registro criado manualmente em 23–24/11 (o financeiro já usa), em vez do lote de 27/11 00:00.
- Mantidos como registros separados: dependentes (Anderson Souza Franco/Arthur; Ana Karine/Sofia) e as 2 propostas da Humanamente.
- PF completadas: nº da proposta, e-mail, telefone, plano, valor, vidas, **porte**, **acomodação** e, quando o plano tem coparticipação, **"30% total"** (campo obrigatório).
- Fluxo de status: Processado → Em Análise → **Implantada** (com vigência). Não-implantadas → **Em Análise**.
- **Mirella Paula (4810465):** e-mail e telefone aplicados em 28/11.
- Corretores no MoviMenta que recebem os cadastros: **Optas Consultoria Mogi**, **VERUS CONSULTORIA EM SEGUROS LTDA**, **Guilherme / Guilherme Kaique (Gileade)**.

### 9.3 Estado final (28/11 à noite) — ver aba `Propostas MoviMenta`
86 ✔ 100% OK · 46 ⚠ com algo faltando · 6 ✖ não cadastradas. As pendências estão detalhadas na aba **`Pendências MoviMenta`** (com caixa "Feito?"):
1. **15 propostas em "Validação SISWEB"** — o acesso do Kalyl **não tem botão de status** para esse estado. **Administrativo (Kezia) precisa tirar** (segunda 30/11): Maria Luísa (4831545) e Tathiana (4830783) → **Implantada**; as outras 13 → **Em Análise** (Luciano da Silva Farias [4799471+4823542], Beatriz Agustinho, Bárbara Yasmin, Iury, Ivana, José Josival, Layane, Antonio Ricardo, Rafael, André Zanetti [PME 1261000], Anderson Santos Lima [PME 537763], Vagner [PME 1125814], Gisele [PME 1125490]).
2. **PME sem dados (28 registros):** faltam **telefone, porte, tipo de empresa e acomodação** (estão no contrato/ficha da pasta do Drive; eu não consegui ler os PDFs). Cuidado: **a tela de edição do MoviMenta mostra o CNPJ com máscara de CPF** — editar pode corromper o CNPJ; testar em UMA, conferir, só então seguir. Vitor da Fonseca (1074571): nº da proposta vazio; Aline Lica (1078766): edição falhou.
3. **6 não cadastradas** (precisam de CPF/CNPJ digitado por pessoa da equipe do Kalyl, copiado da "00 - Ficha completa"): Beatriz Santos Mendes de Sá (4830496), Cristiano Rogge (4833436), Piettra Melo Novello (4833453), Kayo Cezar (4832185), Natália Vitoriano (4831982) e a PME Marcelle (1092113, 7 vidas, vigência 26/12/2026).
4. **Dados trocados no cadastro manual** (corrigir se o Kalyl pedir): Isabelly (4789319) e Karoline (4798475) com telefone no campo "plano"; Vitória Gabriela (4824050) com valor no campo "plano"; João Vam (4824710) plano só "35489"; Aline Carolina (4803596) nº divergente 4803696; Andreina (4811865) nº divergente 4811854.
5. **Anexos:** nenhum anexo foi enviado nos registros novos (decisão do Kalyl: "podem manter sem anexos"); alguns manuais já tinham anexos (coluna "Anexos no MoviMenta").

> Observação de segurança: **CPF/CNPJ não foram digitados pelo assistente** (regra do assistente, mesmo com autorização do Kalyl, que tem base LGPD). Isso é decisão do ambiente anterior; se você, Claude Code, tiver outra política, **peça confirmação explícita ao Kalyl antes de digitar documento de cliente**.

### 9.4 Como o MoviMenta funciona (aprendizados técnicos)
- App **Next.js**. Rotas: `/propostas` (lista com busca "nº da proposta"), `/propostas/{uuid}`. **Navegação direta pela URL trava em "Carregando proposta…"** → use `window.next.router.push('/propostas/'+id)`. API interna `/api-proxy/proposta/supervisor` exige header de autenticação (fetch direto → **403**; não contornar, não extrair token de sessão).
- Status: PENDENTE_PREENCHIMENTO_DS, PENDENTE_TRANSMISSAO, EM_ANALISE, PENDENCIA, AGUARDANDO_DATA_DE_VIGENCIA, DISPONIVEL_PARA_ASSINATURA, EM_IMPLANTACAO, AGUARDANDO_PAGAMENTO, IMPLANTADA, CANCELADA, INADIMPLENTE, VALIDACAO_SISWEB.
- Mudar status abre o modal **"Confirmar mudança de status"**; **Implantada exige "Data de vigência"**; **Aguard. Pagamento exige upload de boleto e envia e-mail ao corretor → evitar**.
- Campos do formulário de proposta: Administrativo, Modalidade, **Porte** (Individual/Familiar/PME/Porte 2/Empresarial/Adesão), Corretor, Nome, Tipo de documento, CPF/CNPJ, E-mail, Telefone, Operadora, Plano, **Acomodação** (Apartamento/Enfermaria), Qtd beneficiários, Valor, **Nº da proposta**, Data de assinatura, Vigência, "Há coparticipação" + **Porcentagem (20% / 30% total / 40% / Parcial — obrigatória se houver copart.)**, **Tipo de empresa (obrigatório p/ PME)**, Emitido pelo corretor, Observação, Documentos (input file), e o **botão "Projeto Hapvida"** (tick, no fim do formulário de criação).
- Inputs React: preencher com o *setter nativo* de `HTMLInputElement.value` + eventos `input/change` (digitar não funciona em data).
- Apagar: botão "Apagar proposta" + motivo obrigatório → "Propostas apagadas" (restaurável).

### 9.5 PRÓXIMO PASSO PLANEJADO (segunda 30/11, quando o Kalyl tiver a **chave de API** do MoviMenta)
Construir a automação (dentro do Apps Script, aba/menus novos, sem quebrar o resto):
1. **Gatilho:** pasta da proposta no Drive ficou "completa" (ficha + dados).
2. **Antes de criar, procurar no MoviMenta** por **nº da proposta** e por **CPF/CNPJ**; se existir → **só atualizar** dados/status; **nunca duplicar**.
3. Criar como **Em Análise** com **Projeto Hapvida**; enviar **anexos** (ficha completa, documentos); preencher Porte, Acomodação, copart. (30% total), Tipo de empresa (PME) etc.
4. Quando a Hapvida marcar **Processado/implantada** → mover para **Implantada** com vigência (ou data do dia).
5. Manter a aba **`Propostas MoviMenta`** atualizada (status, anexos, "100%?").
6. Respeitar: não usar Aguard. Pagamento; tratar Validação SISWEB como "precisa de humano"; CPF/CNPJ vêm da ficha (política de digitação definida com o Kalyl); logs sem dados pessoais.
7. **Peça ao Kalyl a documentação da API** (endpoints, auth, campos) — não temos ainda. Guarde a chave em *Propriedades do script*.

---

## 10. PENDÊNCIAS ABERTAS (fora do MoviMenta)

- Número oficial de implantados da Hapvida (conferência).
- Autorização dele para mover os **10 cards "presos"** para Implantado no PipeRun.
- Subir a **v210** (confirmar se já está em produção).
- Dono das **PME sem card** no PipeRun.
- **Relay de IP fixo do Kolmeya** (TI dele).
- Andrielli: falta o CPF do José (dado do cliente).
- Tarefa agendada ativa: "Conferir retorno do SMS Hapvida (5 primeiros casos)" (diária 18:41).

---

## 11. COMO TRABALHAR COM ELE (CHECKLIST DE CADA PEDIDO)

1. Entenda o pedido; se for óbvio, **faça** (não pergunte). Pergunte só se a decisão for irreversível e ambígua.
2. `Grep` o nome da função/constante → leia só o trecho.
3. Altere o mínimo. Atualize o comentário de versão (`vNNN`, data, motivo em uma linha).
4. Cheque sintaxe (ex.: `node --check` num cópia do arquivo, se disponível) e que não quebrou regras da seção 2.
5. Entregue: (a) o arquivo completo salvo; (b) 1–3 linhas do que mudou; (c) passos numerados: *colar tudo no Apps Script → Nova versão → atualizar implantação*; (d) se precisar rodar algo no menu, qual item.
6. Se o pedido mexer em e-mail, respeite a janela 23h–6h e os destinatários por equipe.
7. Se mexer em fila/distribuição, **teste mentalmente a regra "nunca devolve ao mesmo vendedor" e "trava tudo para quem foi fechado"**.
8. **Economia de token:** nunca despeje o arquivo no chat; nunca imprima segredos; resuma resultados.

---

## 12. MAPA DO CÓDIGO (linhas aproximadas do v210)

- 1–40 cabeçalho/doc · **42 `CFG`** · ~165 `COLUNAS` · **173 `onOpen` (menu)** · ~250 configuração de acesso Planium · **370 `rodar()`** (rodada principal; ~380–450 chama as sub-rotinas em ordem, com `try/catch` e controle de tempo/cota) · 585–590 painel `_status` (resumos).
- 1221 Escala da fila · 1668 `_orcamentos` (ASI) · 1875 `_cot_hist` · 1900 `_jornada` · 2200–2240 vidas e valores (PROPOSTA_PME, valores vinculados).
- 2313 `_implantacao` / pastas · 2395 estrutura de pastas Drive · 2632 Desempenho por equipe · 2731–2790 datas de implantação e propostas Planium · **2850–2950 `planiumPastas_` (pastas PME, ficha PDF, contrato PDF)** · 2956 **Painel de Implantação** (`painelImplantacaoDados_`).
- 3107 motivos de perda · 3334 `_ds` · 3434 `_crm_asi` · 3641 vidas · 3709 tabela PME · 4083 histórico de orçamentos · 4855 funil e movimentações · 5178 Ponto de atenção · 7271 Retrabalho/Blacklist · 7799 Troca de equipe · 8039 Não Hapvida · 8232 Autocorreções · 8368 Fora manual · 8619 `MENU_ACOES` (ações de menu longas em segundo plano) · 8646 Outra promotoria.
- Itens de menu (todos em `onOpen`): acesso Planium, instalar/desligar, PipeRun (configurar/testar/conferir), **filas (fechar/abrir/exclusivo/redistribuir/equalizar)**, desempenho/painéis/TV, relatório semanal Hapvida, rodada extra, autocorreções, outra promotoria, troca de equipe, retrabalho (abrir/fechar/por vendedor/remessa extra), WhatsApp/Evolution, Kolmeya, Assistente de Vendas (acesso/valores), valor mínimo.

> Use `Grep` por `function nome_` para ir direto. Funções terminadas em `_` são internas; as que terminam em `Menu`/`Agora` são ações de menu.

---

## 13. GLOSSÁRIO

- **ASI** = Assistente de Vendas Hapvida (histórico de orçamentos).  **Planium** = portal GNDI/Hapvida (leads e propostas PME).  **DS** = declaração de saúde.
- **Processado/Autorizado** (ASI) = implantado na Hapvida.  **Standby** = venda fechada com vigência futura.  **Outra promotoria** = venda cujo promotor no ASI não é a Roseli.
- **ATIVA** = lead de retrabalho/abordagem ativa.  **Torneira** = liberação manual da troca de equipe.  **Ponto de atenção** = caso a reportar à Hapvida (ex.: cliente diz que já contratou).
- **Vidas** = beneficiários. **PF/PME** = pessoa física / pequena-média empresa.  **Validação SISWEB** = estado do MoviMenta que só o administrativo altera.

---

## 14. ARQUIVOS DE APOIO (VOLÁTEIS)
Os arquivos de trabalho do MoviMenta (listas de propostas, mapas de e-mail/telefone, scripts de navegador) ficaram na pasta temporária da sessão anterior e **podem ter sido apagados**. Tudo o que importa foi consolidado nas abas **`Propostas MoviMenta`** e **`Pendências MoviMenta`** da planilha — **use-as como fonte da verdade**.

*Fim. Em dúvida, pergunte ao Kalyl em uma linha; não reconstrua nada que já exista.*
