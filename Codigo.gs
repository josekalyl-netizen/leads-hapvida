/**
 * AUTOMAÇÃO DE LEADS — GNDI/Hapvida (Planium) → Google Sheets + e-mails
 * W3G Consultoria — roda sozinho no Google Apps Script, a cada 5 minutos.
 * VERSÃO: v236 (30/11/2026) — Respostas do Kalyl: Marcelo Wesley → IMPLANTADO; valores do MoviMenta nos cards de Breno, Talita e Andreina; 3 PME sem card (Stefany, Revivity, Lucas Sousa) ganham card IMPLANTADO no usuário Kalyl Soares, contando no total da equipe (Consolação/Mogi) na TV e no Desempenho — Não Hapvida.
 * v235 (30/11/2026) — Pedido do Kalyl: cria o card IMPLANTADO (ganho) da venda da própria Samia (proposta 4814574, R$ 353,60) no funil da Consolação, com ela como dona.
 * v234 (30/11/2026) — Vendas de outubro que estão EM CONTRATO (Jairo, Rafael, Julia, Maria, Daniele, Marcela) também contam na meta de novembro.
 * v233 (30/11/2026) — Pedido do Kalyl: 8 cards voltam para EM CONTRATO (ganho) com o valor da proposta (venda viva na Hapvida); vendas de outubro não pagas contam na meta de NOVEMBRO; essas propostas ficam EM ANÁLISE no MoviMenta (a automação não cancela).
 * v232 (30/11/2026) — Ajuste pedido pelo Kalyl: 2 PME implantadas ligadas aos cards certos (JL Elétrica → card Luciana 65583835 · Victor Souza Rossini → card Jaqueline 65907443) vão para IMPLANTADO (ganho); Anderson Santos Lima (Gileade) ligado ao card 65462001 (Em contrato). Contam na meta.
 * v231 (30/11/2026) — MoviMenta: quando a API cai (erro 502/5xx) a proposta é tentada de novo na rodada seguinte (antes só no dia seguinte).
 * v230 (30/11/2026) — Aba MoviMenta: linhas ✅ OK com verde mais forte (linha inteira), sempre no fim da aba.
 * v229 (30/11/2026) — MoviMenta: teste de tirar de Validação SISWEB pela API (→ Em Análise), autorizado pelo Kalyl; no automático só depois do teste.
 * v228 (30/11/2026) — MoviMenta: status acompanha a Hapvida (pendência → PENDÊNCIA, resolvida → EM ANÁLISE) e o "ID MoviMenta" aceita o link inteiro do painel.
 * v227 (30/11/2026) — MoviMenta: o teste do menu roda logo no início da rodada (não fica mais sem tempo).
 * v226 (30/11/2026) — MoviMenta: o teste do menu roda na rodada da automação (a conta de quem clica no menu não tem a API do Drive liberada).
 * v225 (30/11/2026) — MoviMenta: teste mostra por que o CPF não foi achado (pasta/ficha/leitura do PDF).
 * v224 (30/11/2026) — MoviMenta: sem a planilha de dados, o CPF do titular é lido do PDF "00 - Ficha completa" da pasta (cópia temporária apagada na hora).
 * v223 (30/11/2026) — MoviMenta: CPF/CNPJ lido da planilha "00 - Dados para cadastro" direto na pasta do Drive; sem documento a proposta NÃO é enviada.
 * v222 (30/11/2026) — MoviMenta: idAdm da Kezia já configurado (não precisa colar no menu).
 * v221 (30/11/2026) — MoviMenta pela API: cadastra as "Falta cadastrar" (operadora HAPVIDA, Em Análise, Projeto Hapvida) e, com o ID MoviMenta colado, move para Implantada/Cancelada. Liga pelo menu, depois de 1 teste.
 * v220 (30/11/2026) — menu "🔑 MoviMenta: salvar a chave da API" (o editor não deixa adicionar propriedade com mais de 50).
 * v219 (30/11/2026) — pedido do Kalyl: fecha a fila da Gabrielly e divide os Novo lead dela entre quem está com a fila aberta (quem tem menos recebe primeiro).
 * v218 (30/11/2026) — pedido do Kalyl: abre a fila da Wanderleia, fecha a do Victor e divide todos os Novo lead parados igualmente entre a fila aberta.
 * v217 (30/11/2026) — aba MoviMenta não mostra mais as propostas de outra promotoria.
 * v216 (30/11/2026) — TVs: cada conta do revezamento tenta atualizar os links (só a conta que criou consegue) a cada 5 min; mensagens de erro da atualização mais claras.
 * v215 (30/11/2026) — aba MoviMenta vira FILA da proposta mais antiga para a mais recente (coluna #) e traz também Data da proposta, Quando e Projeto Hapvida.
 * v214 (30/11/2026) — aba MoviMenta traz também o detalhe escrito nas Pendências de 28/11 (na Observação).
 * v213 (30/11/2026) — as 3 abas do MoviMenta (Fila, Propostas, Pendências) viram UMA aba "MoviMenta": situação, o que fazer, quem faz, caixa Feito? (✔) que se atualiza sozinha.
 * v212 (29/11/2026) — atualização automática pelo GitHub (código + implantação das TVs) e aba "Fila MoviMenta" (toda proposta → Falta cadastrar).
 * v211 (29/11/2026) — login do portal de vendas Planium volta a avisar "Login recusado" quando a senha falha.
 *
 * 0. Instalação: importa TUDO o que já existe no portal (todas as etapas, inclusive arquivados),
 *    sem enviar e-mail. Histórico grande é importado em etapas (limite de 6 min do Google).
 * 1. Login automático no Planium (renova a cada ~2h30 ou quando expira).
 * 2. Grava SOMENTE leads novos, sem duplicar (ID + telefone), sempre na última linha
 *    (mais antigo em cima, mais recente embaixo). Uma aba por mês: "Outubro 2026", "Novembro 2026"...
 *    Virou o mês, a aba nova é criada sozinha.
 *    Lead repetido pelo bot só completa campos vazios da linha original, com dado real.
 * 3. Aviso por e-mail a cada 10 min, SÓ se caiu lead   → destinatários de EMAIL_AVISO
 *    ("Nos últimos 10 minutos caíram X leads"). Sem lead novo, nenhum e-mail.
 * 4. Relatório às 7h com o dia anterior (diário/semanal/mensal) → destinatários de EMAIL_RELATORIO
 *    Dia: 00h00–23h59 | Semana: domingo 00h00 – sábado 23h59 | Mês: dia 1 00h00 – último dia 23h59
 *    Total = todos os registros que caíram | Verdadeiros = 1ª vez daquele telefone | Repetidos = total − verdadeiros
 * 5. Fechamento do mês: no dia 1, às 7h, e-mail SEPARADO com o mês anterior completo
 *    (totais, semana a semana e dia com mais leads) → destinatários de EMAIL_RELATORIO
 * 8. Fila de distribuição automática: todo lead verdadeiro ainda sem vendedora recebe a próxima da fila
 *    fixa (Wanderleia Gugel Soares → Elaine Aparecida Martinez → Kevelin Diniz → Isabela Alves → recomeça), do mais antigo ao mais recente.
 *    A posição da fila é calculada pelo histórico em _registros (não por um contador solto): não se
 *    perde, não pula e não pode ser "furada". Lead já com vendedora preenchida não consome a fila.
 * 7. PipeRun CRM (opcional): cada lead verdadeiro vira pessoa + oportunidade no PipeRun assim que cai
 *    (inclusive os que já estavam na planilha). Vendedora escolhida na planilha → responsável no PipeRun.
 *    Configuração pelo menu: ⚙️ Leads GNDI → PipeRun: configurar.
 * 6. Auditoria diária ~6h: confere tudo, corrige sozinha o que é seguro e, se achar problema,
 *    avisa EMAIL_ERRO (Kalyl) dizendo o que foi corrigido e o que precisa de atenção.
 *
 * PROPRIEDADES DO SCRIPT (Configurações do projeto → Propriedades do script):
 *   PLANIUM_USUARIO   login do Planium
 *   PLANIUM_SENHA     senha do Planium
 *   (opcionais — se não preencher, valem os padrões abaixo, em CFG.EMAILS_PADRAO)
 *   EMAIL_AVISO       aviso de leads novos   → Kalyl, Valdecir
 *   EMAIL_RELATORIO   relatório diário + fechamento mensal → Kalyl, Johnatan, Ettore
 *   EMAIL_ERRO        alerta se a automação parar → Kalyl
 *
 * NÃO apague, renomeie nem edite a aba oculta "_registros": ela é a memória da automação
 * (sem ela, todos os leads seriam reimportados e reenviados).
 */

// ===================== CONFIG =====================
const CFG = {
  LOGIN_URL:  'https://v25-svc.planium.io/prod2/svc/admin/login.api',
  OAUTH_URL:  'https://v25-svc.planium.io/prod2/oauth/s1/accesstoken.api',
  LEADS_AUTH: 'https://apps-api.planium.io/prod/api/leads/v1/auth',
  LEADS_API:  'https://apps-api.planium.io/prod/api/leads/v1/v1/lead',
  ORIGIN:     'https://gndi.planium.io',
  FQDN:       'gndi.planium.io',       // identifica a instância Hapvida/GNDI no servidor do Planium (header planium-dnv-fqdn)
  TZ:         'America/Sao_Paulo',
  // v188 (Kalyl 17/11): retrabalho da Hapvida também para a GILEADE — perdidos do projeto (das outras vendedoras), do MAIS RECENTE para o mais antigo,
  // sem esperar os 40 dias, porDia por dia útil. Se o Guilherme perder de novo, o lead vai para a fila de retrabalho (abordagem ativa), regra padrão.
  // v194 (Kalyl 18/11): retrabalho carteira ativa — estas origens são enviadas PRIMEIRO (nessa ordem). Vazio = só do mais antigo para o mais novo.
  RETRABALHO_PRIORIDADE_ORIGENS: ['Anúncio Meta (ADS)', 'Plantão Super Med', 'Instagram/Facebook'],
  TROCA_GILEADE: { ligado: true, vendedores: ['Guilherme Kaique'], porDia: 25, maisRecentes: true, semEspera: true },   // padrão; o menu (abrir/fechar/quantidade) manda
  RELATORIO_DIARIO_LIGADO: false,   // v180: e-mail diário "📊 Relatório de leads" desligado a pedido do Kalyl (16/11). true = volta a enviar
  ABA_REG:    '_registros',          // aba oculta: todo registro que caiu (base do relatório)
  ABA_STATUS: '_status',             // aba oculta: painel de saúde (lido pela auditoria externa)
  // nomes idênticos aos usuários do PipeRun; a ORDEM é a ordem da fila de distribuição
  // equipe de Mogi (fila antiga, até 28/10 23h59) + OPTAS | CONSOLAÇÃO (entram na fila única a partir de 29/10 00h00)
  VENDEDORAS_MOGI: ['Wanderleia Gugel Soares', 'Elaine Aparecida Martinez', 'Kevelin Diniz', 'Isabela Alves'],
  VENDEDORAS_CONSOLACAO: ['Karoline Souza da Silva', 'Victor Brito Marino', 'Gabrielly de Jesus Santos', 'Vitor Henrique Souza dos Santos', 'Samia Pereira Mesquita'],
  VENDEDORAS_GILEADE: ['Guilherme Kaique'],
  get VENDEDORAS() { return this.VENDEDORAS_MOGI.concat(this.VENDEDORAS_CONSOLACAO, this.VENDEDORAS_GILEADE); },
  FILA_UNICA_DESDE: '2026-10-29T00:00:00-03:00',   // lead que chegar a partir daqui: fila única das 9 (PF e PJ)
  // ordem do rodízio da fila única (intercala as duas equipes)
  FILA_ORDEM: ['Wanderleia Gugel Soares', 'Karoline Souza da Silva', 'Elaine Aparecida Martinez', 'Victor Brito Marino', 'Kevelin Diniz',
    'Gabrielly de Jesus Santos', 'Isabela Alves', 'Vitor Henrique Souza dos Santos', 'Samia Pereira Mesquita', 'Guilherme Kaique'],
  // períodos especiais da fila (viram às 00h00): fora deles vale a fila única justa, um para cada
  FILA_PRIORIDADE: [
    // exemplo: { ini: '2026-11-13T18:00:00-03:00', fim: '2026-11-14T18:00:00-03:00', so: ['Nome 1', 'Nome 2'] },   // plantão: lead novo só para eles
    // (v183: períodos que já passaram foram removidos — 28/10 a 15/11; a contagem antiga continua nos registros)
  ],
  // fora da fila única até a data (volta sozinho; a contagem recomeça do zero para todos, sem enxurrada para quem volta)
  // v101: card cujo cliente fez o orçamento no ASI com OUTRO telefone → nº do orçamento Hapvida (o valor do card vem dele)
  VINCULO_ORCAMENTO: { '65274261': '4787219', '65505697': '4799871', '65456501': '4803269' },   // v106: Pamela (11) 95559-1172 → proposta 4799871 R$ 359,12 · Andreza (61) 99931-8714 → proposta 4803269 R$ 396,87
  // v103: vendas PME emitidas no Planium (valor e vidas lidos da proposta). Valem sobre qualquer outro valor (ASI, estimativa, vendedora).
  PROPOSTA_PME: {
    '65295755': { proposta: '627259', valor: 872.66, vidas: 4, plano: 'NOSSO MÉDICO FRANCA (Hapvida)', status: 'Implantada' },                 // Marina (16) 99388-0588
    '65324930': { proposta: '917349', valor: 725.66, vidas: 4, plano: 'NOSSO MÉDICO LIMEIRA + Odonto (Hapvida)', status: 'Em análise' },     // Mayara · Humanamente (19) 97421-6421
    '65245825': { proposta: '678291', valor: 448.74, vidas: 2, plano: 'NOSSO MÉDICO BH + Odonto (Hapvida)', status: 'Em análise' },           // Jessica · Kennedy (31) 99181-9815
    '65392651': { proposta: '885899', valor: 300.84, vidas: 1, plano: 'SMART FLEX SP (NotreDame Intermédica)', status: 'Em análise' },     // Raquel (11) 98580-5492
  },   // Joselita (card (83) 99936-3775 · orçamento no ASI com (83) 98180-5890)
  FORA_DA_FILA: [],   // fechar/abrir a fila de alguém: pelo menu (⏹ / ▶ Fila). v183: entradas antigas (30/10 e 03/11) removidas
  // unidades: gestor(a) recebe avisos de lead novo, pendências e DS SÓ do próprio time; funil = onde o card é criado no PipeRun
  UNIDADES: [
    { nome: 'Mogi', chave: 'VENDEDORAS_MOGI', email: 'EMAIL_COBRANCA', funil: '', registro: 'OPTAS Mogi', gestor: 'Valdecir' },                 // Valdecir · funil principal
    { nome: 'Consolação', chave: 'VENDEDORAS_CONSOLACAO', email: 'EMAIL_GESTOR_CONSOLACAO', funil: 'consolacao.*saude', registro: 'Verus', gestor: 'Joana' },   // cadastrados internamente como Verus
    { nome: 'Gileade', chave: 'VENDEDORAS_GILEADE', email: 'EMAIL_GESTOR_GILEADE', funil: 'gileade', registro: 'Guilherme Kaique (Gileade)', gestor: 'Jhon' },             // Jhon · funil GILEADE CORRETORA   // Joana · funil da Consolação
  ],
  TOKEN_VALIDADE_MIN: 150,
  INTERVALO_MIN: 5,                  // captura dos leads (planilha)
  JANELA_AVISO_MIN: 10,              // e-mail de aviso: 1 por janela de 10 min, só se caiu lead (conta Workspace)
  JANELA_AVISO_ECONOMICA_MIN: 30,    // conta Gmail comum (100 e-mails/dia): agrupa a cada 30 min p/ não estourar
  HORA_RELATORIO: '07:00',           // relatório do dia anterior (e fechamento mensal no dia 1)
  TIPOS: ['mql', 'sal', 'sql', 'sale'], // todas as etapas: lead movido rápido no portal não se perde
  ARQUIVADOS: ['0', '1'],            // inclui leads arquivados (marcados como perdidos)
  TEMPO_MAX_BUSCA_SEG: 240,          // margem p/ o limite de 6 min do Google; o restante continua na próxima rodada
  HORAS_REVISAO: 3,                  // leads das últimas 3h são relidos (o bot completa dados depois)
  AVISO_ERRO_HORAS: 6,
  HORA_AUDITORIA: 6,                 // auditoria diária (Google executa entre 6h e ~6h15)
  AUDITORIA_AVISAR_SEMPRE: true,     // auditoria das 6h: sempre manda e-mail (mesmo sem problema)
  AUDITORIA_INTERVALO_H: 3,
  SALVAR_PAINEL_MES: false,   // v117: pedido do Kalyl — sem aba fixa por mês; o histórico fica no quadro "Positivos e implantados por mês" da aba Desempenho por equipe
  CONTA_PRINCIPAL: 'automacao@w3gconsultoria.com',
  TROCA_DIAS_MIN: 40,   // v173: retrabalho da Hapvida (troca de equipe) só depois de 40 dias na lista de retrabalho
  // v144: telefones com venda CONFIRMADA por outra promotoria (levantamento de 10/11) — conferidos primeiro e movidos para VENDAS DE OUTRA PROMOTORIA
  OUTRA_PROMO_SEED: ['11990112622', '11991708638', '14997585350', '14998606601', '15988039282', '15991153662', '16991623548', '16993360393', '21974457224', '21997837550', '31985809071', '31989344054', '47992149408', '47997682642', '55999448989', '61983396287', '61995450785', '62984150502', '62991764322', '62993193790', '71987926625', '71992112271', '81986990647', '81999379404', '82991047762', '85992102422'],
  CONTA_EMAIL: 'kalylsoarescorporativo@gmail.com',   // v112: todo e-mail sai por esta conta (a outra põe na fila); se ela ficar parada > EMAIL_RESERVA_MIN, a outra envia
  EMAIL_RESERVA_MIN: 90,
  REFORCO_MAX_MIN: 75,                                // v112: conta de reforço (Gmail pessoal tem ~90 min/dia de execução automática): passou disso no dia, só envia e-mails   // v110: dona do Drive das implantações; outra conta só roda o resto
  SINCRONIZAR_DONO: false,
  // v127: FILA DE RETRABALHO / ABORDAGEM ATIVA — estrutura ligada (perdidos entram sozinhos na fila), ENVIO DESLIGADO até o Kalyl mandar
  RETRABALHO: { trocaLigada: false, envioLigado: false, esperaMeses1: 4, esperaMesesDepois: 6, perdidosDesde: '2026-11-04', horaEnvio: 9, origemPipeRun: 'Abordagem ativa' },
  // escala programada (aba visível "Escala da fila"): no período, o lead novo vai só para as vendedoras da linha, em rodízio
  ESCALA_INICIAL: [
    ['2026-10-23T18:00:00-03:00', '2026-10-24T18:00:00-03:00', 'Elaine Aparecida Martinez, Kevelin Diniz'],
    ['2026-10-24T18:00:00-03:00', '2026-10-25T18:00:00-03:00', 'Wanderleia Gugel Soares, Isabela Alves'],
  ],   // 23/10: todo lead novo vai para ela (fila pausada, sem perder a vez de ninguém)
  SILENCIO_INICIO: 23, SILENCIO_FIM: 6,   // nenhum e-mail entre 23h e 6h; o que chegar nesse horário sai no lote das 6h (coleta/planilha/PipeRun seguem 24h)          // auditoria extra a cada 3h: só avisa se encontrar problema
  // destinatários (podem ser trocados nas Propriedades do script sem mexer no código)
  EMAILS_PADRAO: {
    EMAIL_AVISO: 'kalyl.soares@w3gconsultoria.com.br, valdecir@optasconsultoria.com.br',
    EMAIL_RELATORIO: 'kalyl.soares@w3gconsultoria.com.br, johnatan.cavalcante@w3gconsultoria.com.br, ettore.christiano@hapvida.com.br',
    EMAIL_ERRO: 'kalyl.soares@w3gconsultoria.com.br',
    EMAIL_SEMANAL_HAPVIDA: 'kalyl.soares@w3gconsultoria.com.br, johnatan.cavalcante@w3gconsultoria.com.br, ettore.christiano@hapvida.com.br',   // v185: retorno semanal dos leads (toda segunda)
    EMAIL_FUNIL: 'kalyl.soares@w3gconsultoria.com.br, johnatan.cavalcante@w3gconsultoria.com.br, ettore.christiano@hapvida.com.br',   // relatório de movimentações do funil
    EMAIL_COBRANCA: 'valdecir@optasconsultoria.com.br',   // só valor R$ 0,00 + parados em Novo lead (7h, quando houver)
    EMAIL_COBRANCA_CC: 'kalyl.soares@w3gconsultoria.com.br',   // em cópia no e-mail de pendências
    EMAIL_GESTOR_CONSOLACAO: 'joana@verusconsultoria.com.br',   // Joana (gestora OPTAS | CONSOLAÇÃO)
    EMAIL_EQUIPES: 'johnatan.cavalcante@w3gconsultoria.com.br, kalyl.soares@w3gconsultoria.com.br',   // desempenho por equipe e vendedora (7h, dia anterior)
    EMAIL_GESTOR_GILEADE: 'johnatan.cavalcante@w3gconsultoria.com.br',   // Jhon (gestor da equipe Gileade)
    EMAIL_INTERNO: 'kalyl.soares@w3gconsultoria.com.br, johnatan.cavalcante@w3gconsultoria.com.br',   // desempenho da equipe — só W3G (a Hapvida NÃO recebe)
  },
  PIPERUN_API: 'https://api.pipe.run/v1',
  PIPERUN_PROJETO: 'Hapvida',         // nome do projeto: vai no título e no campo "Projeto" da oportunidade (se existir)
  PIPERUN_MAX_POR_RODADA: 40,        // leads enviados por rodada (o retroativo sobe em poucas rodadas)
  PIPERUN_TEMPO_MAX_SEG: 120,
  // Assistente de Vendas Hapvida (histórico de orçamentos): só preenche o VALOR do card quando ele está R$ 0,00 — nunca move etapa
  ASI_URL: 'https://ai-plans-assistent-frontend.vercel.app',
  ASI_INTERVALO_MIN: 30,
  AVISO_LEAD_NOVO: false,
  UF_ECONOMIA: 14000,          // v96: a conta ainda está com os limites de conta nova (~20 mil chamadas/24h): acima disso, modo economia
  UF_ALERTA: 80000,            // chamadas no dia: acima disso manda 1 e-mail (hora de trocar de conta). Não pausa nada.
  FUNIL_INTERVALO_MIN: 5,      // foto do funil do PipeRun (Workspace pago: 100 mil chamadas/dia)
  FUNIL_EXTRA_INTERVALO_MIN: 30,   // cards nos funis das equipes (Consolação/Gileade) são conferidos um a um: a cada 30 min
  JORNADA_INTERVALO_MIN: 15,   // jornada no ASI → abordagem no card: um lote a cada 15 min
  JORNADA_LOTE: 60,
  JORNADA_RECHECA_H: 3,         // revisão de cada cliente (quem está em contratação: a cada 30 min)
  JORNADA_FETCH_MAX: 50000,     // teto diário de chamadas da jornada (protege a entrada de leads; Workspace = 100 mil/dia no total)
  VALOR_MINIMO_TODOS: true,     // todo card aberto sem valor (inclusive PME) recebe 1x o menor preço da tabela da cidade (estimativa)
  VALOR_MIN_PADRAO: { uf: 'SP', city: 'SAO PAULO' },
  VALOR_TABELA_CIDADE: true,   // true = card sem preço no ASI recebe o menor preço da tabela da cidade (estimativa nossa). Ligado em 28/10 a pedido (só PF; PME não tem tabela).         // cada cliente é consultado de novo a cada 3 h
  // pasta de implantação no Google Drive (conta que roda a automação): dados + documentos do cliente para cadastro em outro sistema
  IMPLANTACAO: { ativo: true, statusAsi: [3, 8, 9, 12], raiz: 'Implantações Hapvida — W3G', raizId: '1QDbejDbUoACygytZ0hEfwIklLxrWhvbn', porRodada: 6,
    compartilhar: ['kalyl.soares@w3gconsultoria.com.br', 'automacao@w3gconsultoria.com', 'kalylsoarescorporativo@gmail.com', 'josekalyl@gmail.com'] },   // v167: + as contas do revezamento   // 3 Aguardando pagamento · 8 Autorizado · 9 Processado · 12 Assinado
  ASI_STATUS_CANCELADOS: [2, 13, 14, 15],          // Cancelado, Recusado(13), Cancelado falta pag., Cancelado decurso
  // ordem de avanço do status Hapvida (o orçamento válido do cliente é o mais avançado não cancelado)
  ASI_ORDEM_STATUS: [0, 1, 11, 17, 5, 10, 6, 12, 3, 8, 9],
  // identidade visual (padrão W3G)
  AZUL: '#2563EB', AZUL_CLARO: '#F1F5FF', FUNDO: '#EBF2FF', AZUL_ESCURO: '#1E40AF',
};

const COLUNAS = ['ID', 'Recebido em', 'Nome', 'Telefone', 'E-mail', 'Cidade', 'UF',
  'Cidade informada pelo lead', 'UF informada', 'Vidas', 'Dependentes informados',
  'Contratação', 'Produto', 'Segmentação', 'Acomodação', 'Abrangência', 'Coparticipação',
  'Copart. parcial', 'Status', 'Prioridade', 'Temperatura', 'Região', 'Campanha',
  'Resumo da conversa (bot)', 'Vendedora', 'Observações'];
const COL_VENDEDORA = 25, COL_OBS = 26, COLS_DADOS = 24;

// ===================== MENU NA PLANILHA =====================

/** Cria o menu "⚙️ Leads GNDI" ao abrir a planilha. */
function onOpen() {
  SpreadsheetApp.getUi().createMenu('⚙️ Leads GNDI')
    .addItem('1. Configurar acesso ao Planium', 'configurarAcesso')
    .addItem('🔑 MoviMenta: salvar a chave da API', 'movimentaChaveMenu')
    .addItem('🔑 MoviMenta: configurar a API (idAdm e operadora)', 'movimentaConfigMenu')
    .addItem('🧪 MoviMenta: cadastrar 1 proposta de TESTE pela API', 'movimentaTesteMenu')
    .addItem('▶ MoviMenta: LIGAR / desligar o cadastro automático pela API', 'movimentaAutoMenu')
    .addItem('2. Testar conexão', 'testarConexaoMenu')
    .addItem('3. Instalar automação', 'instalarMenu')
    .addItem('Ligar a automação nesta conta (troca de conta)', 'ativarNestaConta')
    .addItem('Qual conta está rodando a automação?', 'contaRodandoMenu')
    .addSeparator()
    .addItem('E-mail: teste de entrega (só para mim)', 'testeEntregaMenu')
    .addItem('Enviar e-mails de teste', 'enviarTestesMenu')
    .addItem('Rodar auditoria agora', 'auditoriaMenu')
    .addSeparator()
    .addItem('PipeRun: configurar', 'configurarPipeRun')
    .addItem('PipeRun: testar e ver status', 'testarPipeRunMenu')
    .addItem('PipeRun: conferir origem e responsáveis', 'conferirPipeRunMenu')
    .addItem('CRM: ganhas (Em contrato/Implantado) e perdidas (Perdido/Ponto de atenção) agora', 'fecharPerdidosMenu')
    .addSeparator()
    .addItem('⏹ Fila: FECHAR a fila de um(a) vendedor(a) (para de receber lead novo)', 'filaFecharVendedorMenu')
    .addItem('▶ Fila: ABRIR a fila de um(a) vendedor(a) (volta a receber)', 'filaAbrirVendedorMenu')
    .addItem('Fila: mandar todo lead novo para uma vendedora / voltar ao normal', 'modoExclusivoMenu')
    .addItem('🔁 Fila: REDISTRIBUIR os Novo lead parados de um(a) vendedor(a) para quem eu escolher', 'redistribuirMenu')
    .addItem('🔄 Planilha: puxar o responsável que eu troquei à mão no PipeRun', 'donoDoPipeRunMenu')
    .addItem('Fila: igualar os Novo lead (sem contato) dentro de cada time', 'equalizarMenu')
    .addItem('Equipes: atualizar os desempenhos (Projeto Hapvida e Não Hapvida) agora', 'painelEquipesMenu')
    .addItem('Painel de Implantação: atualizar agora', 'painelImplantacaoMenu')
    .addItem('Painel de Implantação: buscar no ASI e no Planium a data de implantação (Hapvida) agora', 'implDatasAgora')
    .addItem('Planium (propostas): configurar login do portal de vendas', 'planiumPropLoginMenu')
    .addItem('TV: links dos painéis de vendas (Mogi e Consolação)', 'tvLinksMenu')
    .addItem('TV: links de APP para o iPhone (ícone OPTAS, abre sem navegador)', 'tvLinksAppMenu')
    .addItem('Equipes: enviar teste do e-mail de desempenho para mim', 'testarPainelEquipesMenu')
    .addItem('Hapvida: relatório semanal de retorno dos leads — teste (só para mim)', 'relSemanalTesteMenu')
    .addItem('Hapvida: relatório semanal de retorno dos leads — enviar agora (semana passada)', 'relSemanalAgoraMenu')
    .addItem('Equipes: salvar o desempenho de um mês (aba fixa)', 'salvarPainelMesMenu')
    .addItem('Equipes: e-mail do(a) gestor(a)', 'gestoraConsolacaoMenu')
    .addItem('Gestores: enviar teste do aviso "+5 dias em Aguardando documentação" para mim', 'avisoAgDoc5Menu')
    .addItem('▶ RODADA EXTRA: atualizar tudo agora (funil, TV, desempenho e correções)', 'rodadaExtraAgora')
    .addItem('Autocorreções: verificar e corrigir agora', 'autoCorrecoesAgora')
    .addItem('Outra promotoria: conferir no ASI e mover agora', 'outraAgora')
    .addItem('Troca de equipe: renomear cards para "ATIVA HAPVIDA" agora', 'trocaRenomearAgora')
    .addItem('Troca de equipe: desfazer agora as trocas de leads já fechados na Hapvida', 'trocaDesfazerAgora')
    .addItem('Fora do projeto: buscar agora os cards fechados que não são Hapvida', 'foraManualAgora')
    .addItem('Equipes: escolher o funil no PipeRun', 'funilConsolacaoMenu')
    .addItem('Drive: autorizar e criar a pasta de implantações', 'autorizarDrive')
    .addItem('PipeRun: enviar teste do relatório do funil', 'testarRelatorioFunilMenu')
    .addItem('PipeRun: colocar a ficha do lead nos cards antigos', 'fichasAntigasMenu')
    .addItem('Desempenho da equipe (interno): enviar teste para mim', 'testarRelatorioInternoMenu')
    .addSeparator()
    .addItem('▶ ABRIR fila para retrabalho Hapvida', 'abrirFilaHapvidaMenu')
    .addItem('⏹ FECHAR fila para retrabalho Hapvida', 'fecharFilaHapvidaMenu')
    .addItem('👥 Retrabalho POR VENDEDOR — abrir/fechar e quantidade de cada um', 'retrabPorVendedorMenu')
    .addItem('📤 Retrabalho Hapvida — enviar agora (todos que estão abertos)', 'trocaEnviarAgoraMenu')
    .addItem('➕ Retrabalho: mandar REMESSA EXTRA agora para um vendedor', 'retrabRemessaMenu')
    .addSeparator()
    .addItem('📲 WhatsApp (Evolution): configurar e pegar o link do webhook', 'wppConfigMenu')
    .addItem('📩 Kolmeya: configurar o token (respostas de SMS viram lead)', 'kolmeyaConfigMenu')
    .addItem('📩 Kolmeya: buscar as respostas agora', 'kolmeyaAgoraMenu')
    .addItem('📩 Kolmeya: configurar o intermediário de IP fixo (Cloud Run)', 'kolmeyaIntermediarioMenu')
    .addItem('📲 WhatsApp: processar mensagens agora', 'wppProcessarAgoraMenu')
    .addItem('📲 WhatsApp: ligar/desligar resposta automática', 'wppResponderMenu')
    .addItem('▶ ABRIR fila para retrabalho carteira ativa', 'abrirFilaCarteiraMenu')
    .addItem('⏹ FECHAR fila para retrabalho carteira ativa', 'fecharFilaCarteiraMenu')
    .addItem('Abordagem ativa (retrabalho): criar abas Retrabalho e Blacklist', 'retrabAbasMenu')
    .addItem('Abordagem ativa (retrabalho): importar base (CSV do Drive)', 'retrabImportarMenu')
    .addItem('Retrabalho carteira ativa: enviar agora (só se a fila estiver aberta)', 'retrabEnviarAgoraMenu')
    .addItem('Retrabalho Hapvida: enviar agora (só se a fila estiver aberta)', 'trocaEnviarAgoraMenu')
    .addSeparator()
    .addItem('Assistente de Vendas: configurar acesso', 'configurarAssistenteMenu')
    .addItem('Assistente de Vendas: preencher valores agora', 'valoresOrcamentoMenu')
    .addItem('Valor mínimo: preencher AGORA os cards sem valor (positivos primeiro)', 'valorMinimoAgora')
    .addSeparator()
    .addItem('📋 MoviMenta: atualizar a aba agora', 'movimentaFilaMenu')
    .addItem('🔄 Atualização automática: configurar (token do GitHub)', 'autoAtualizarConfigMenu')
    .addItem('🔄 Atualização automática: atualizar agora', 'autoAtualizarAgoraMenu')
    .addItem('Desligar automação', 'desinstalar')
    .addToUi();
}

/** Pede login e senha numa janela e guarda nas Propriedades do script (não ficam no código). */
function configurarAcesso() {
  const ui = SpreadsheetApp.getUi();
  const r1 = ui.prompt('Acesso ao Planium (1/2)', 'Login do portal Planium:', ui.ButtonSet.OK_CANCEL);
  if (r1.getSelectedButton() !== ui.Button.OK || !r1.getResponseText().trim()) return;
  const r2 = ui.prompt('Acesso ao Planium (2/2)', 'Senha do portal Planium:', ui.ButtonSet.OK_CANCEL);
  if (r2.getSelectedButton() !== ui.Button.OK || !r2.getResponseText()) return;
  const props = PropertiesService.getScriptProperties();
  props.setProperty('PLANIUM_USUARIO', r1.getResponseText().trim());
  props.setProperty('PLANIUM_SENHA', r2.getResponseText());
  props.deleteProperty('LEADS_TOKEN');
  ui.alert('✅ Acesso salvo. Agora clique em "2. Testar conexão".');
}
function testarConexaoMenu() {
  const ui = SpreadsheetApp.getUi();
  try {
    const n = testarConexao();
    const cota = MailApp.getRemainingDailyQuota();
    const alerta = cota < 500 ? `\n\nℹ️ Conta Gmail comum (limite de ~100 e-mails/dia). Sem problema: a automação vai agrupar os avisos de leads a cada ${CFG.JANELA_AVISO_ECONOMICA_MIN} minutos para caber no limite. Numa conta Google Workspace os avisos saem a cada ${CFG.JANELA_AVISO_MIN} minutos.` : '';
    ui.alert('✅ Conexão OK!\n\nLeads em "Leads recebidos" no portal: ' + n + '\n(confira se bate com o número que aparece no portal)' + alerta + '\n\nAgora clique em "3. Instalar automação".');
  }
  catch (e) { ui.alert('❌ Não conectou:\n\n' + e.message); }
}
function instalarMenu() {
  const ui = SpreadsheetApp.getUi();
  try {
    instalar();
    const est = JSON.parse(PropertiesService.getScriptProperties().getProperty('BUSCA_ESTADO') || '{}');
    const parcial = Object.keys(est).some(k => !est[k].completa);
    ui.alert('✅ Automação ligada!\n\n' + (parcial
      ? 'O histórico é grande: parte já foi importada e o restante entra sozinho nas próximas rodadas (a cada 5 min).'
      : 'Todos os leads que já existiam no portal foram importados.') +
      '\n\nA partir de agora a planilha se atualiza sozinha a cada 5 minutos.');
  }
  catch (e) { ui.alert('❌ Erro na instalação:\n\n' + e.message); }
}
function auditoriaMenu() {
  const r = auditoriaDiaria(true);
  SpreadsheetApp.getUi().alert(r.problemas.length
    ? `🛡️ Auditoria: ${r.problemas.length} ponto(s) encontrado(s) — ${r.corrigidos} corrigido(s), ${r.problemas.length - r.corrigidos} precisa(m) de atenção.\nDetalhes enviados para ${destinatarios_('EMAIL_ERRO')}.`
    : '✅ Auditoria: tudo funcionando, nenhum problema encontrado.');
}

/** Menu: 1 e-mail de teste de entrega, só para o Kalyl, saindo da conta da automação. */
function testeEntregaMenu() {
  const conta = Session.getEffectiveUser().getEmail() || '';
  const ok = enviar_(destinatarios_('EMAIL_ERRO'), '✅ Teste de entrega — automação de leads (' + Utilities.formatDate(new Date(), CFG.TZ, 'dd/MM HH:mm') + ')',
    layout_({ rotulo: 'W3G CONSULTORIA · AUTOMAÇÃO', titulo: 'Teste de entrega', subtitulo: 'Enviado por ' + conta, stats: [['OK', 'ENVIO']], corpo: '<p style="font-size:14px;color:#444;">Se este e-mail chegou na sua caixa de entrada (não no spam), os relatórios automáticos voltaram a ser entregues.</p>', rodape: 'Teste manual.' }));
  try { SpreadsheetApp.getUi().alert(ok ? '📧 Teste enviado de ' + conta + ' para ' + destinatarios_('EMAIL_ERRO') + '. Confira a caixa de entrada e o spam.' : '❌ Não consegui enviar (veja a aba _emails).'); } catch (e) {}
}
function enviarTestesMenu() {
  const ui = SpreadsheetApp.getUi();
  try {
    testarEmailAviso(); testarRelatorio(); testarRelatorioMensal();
    ui.alert('📧 3 e-mails de teste enviados para ' + destinatarios_('EMAIL_ERRO') + ' (só para você; a equipe não recebe testes).');
  } catch (e) { ui.alert('❌ ' + e.message + '\n\nInstale a automação primeiro (opção 3) para ter leads de exemplo.'); }
}

// ===================== FUNÇÕES QUE VOCÊ RODA =====================

/** PASSO 1 — testa login e leitura. Não grava nada nem envia e-mail. */
function testarConexao() {
  const r = ufFetch_(`${CFG.LEADS_API}?type=mql&archived=0&page=1&take=1`, {
    headers: { Authorization: 'Bearer ' + obterToken_(true) }, muteHttpExceptions: true,
  });
  const j = parseJson_(r, 'leads');
  const n = j.data && j.data.meta ? j.data.meta.itemCount : 0;
  Logger.log('✅ Conexão OK. Leads recebidos no portal agora: ' + n);
  return n;
}

/** PASSO 2 — monta a planilha, importa o que já existe (sem e-mail) e liga o gatilho. Rodar 1 vez. */
/** Liga a automação NESTA conta sem esperar a rodada em andamento (só troca os agendamentos; os dados ficam como estão). */
function ativarNestaConta() {
  const props = PropertiesService.getScriptProperties();
  ScriptApp.getProjectTriggers().forEach(t => ScriptApp.deleteTrigger(t));
  criarGatilhos_();
  props.deleteProperty('COTA_ESGOTADA_DIA' + sufConta_()); props.deleteProperty('COTA_ESGOTADA_TS' + sufConta_()); props.deleteProperty('JORNADA_FETCH_DIA');
  props.setProperty('CONTA_DONA', Session.getEffectiveUser().getEmail() || '');
  try { SpreadsheetApp.getUi().alert('✅ Automação ligada nesta conta (' + (props.getProperty('CONTA_DONA') || '?') + ').\n\nA próxima rodada sai em até 5 minutos e traz os leads que ficaram parados.'); } catch (e) {}
}
function instalar() {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(30000)) throw new Error('A automação está rodando agora. Tente de novo em 1 minuto.');
  try {
    instalarSemTrava_();
  } finally {
    lock.releaseLock();
  }
}
function instalarSemTrava_() {
  prepararPlanilha_();
  sincronizar_(false);
  // 1º relatório sai no próximo dia às 7h (não envia o de ontem agora)
  const props = PropertiesService.getScriptProperties();
  props.setProperty('RELATORIO_ULTIMO_DIA', diaStr_(addDias_(hojeStr_(), -1)));
  // marca o mês ANTERIOR ao atual como já fechado: o 1º fechamento será o deste mês, no dia 1 do próximo
  const iniMes = meioDia_(Utilities.formatDate(new Date(), CFG.TZ, 'yyyy-MM-01'));
  props.setProperty('RELATORIO_ULTIMO_MES', diaStr_(addDias_(iniMes, -1)).slice(0, 7));
  props.setProperty('ULTIMO_AVISO_TS', String(Date.now()));
  props.setProperty('INSTALADO_EM', String(Date.now()));
  props.setProperty('ULTIMA_RODADA_OK', String(Date.now()));
  // detecta o tipo de conta pelo limite diário (Gmail comum = 100; Workspace = 1.500)
  try { props.setProperty('CONTA_LIMITADA', MailApp.getRemainingDailyQuota() <= 150 ? 'S' : 'N'); } catch (e) {}
  props.deleteProperty('COTA_ESGOTADA_DIA' + sufConta_()); props.deleteProperty('COTA_ESGOTADA_TS' + sufConta_()); props.deleteProperty('JORNADA_FETCH_DIA');   // conta nova = cota nova
  props.setProperty('CONTA_DONA', Session.getEffectiveUser().getEmail() || '');
  ScriptApp.getProjectTriggers().forEach(t => ScriptApp.deleteTrigger(t));
  criarGatilhos_();
  try { gravarStatus_(); } catch (e) {}
  Logger.log('✅ Instalado. Leads a cada ' + CFG.INTERVALO_MIN + ' min; aviso a cada ' + janelaAviso_() + ' min; relatório às ' + CFG.HORA_RELATORIO + '.');
}

/** Testes manuais de layout — vão SÓ para EMAIL_ERRO (Kalyl), nunca para a equipe. */
function testarEmailAviso() {
  const aba = abasMes_().pop();
  const ult = aba ? aba.getLastRow() : 0;
  if (ult < 2) throw new Error('Planilha sem leads para usar no teste.');
  const d = lerCanonica_(aba, ult, mapaColunas_(aba));
  enviarAviso_([{ dados: d }], SpreadsheetApp.getActive().getUrl(), true);
}
function testarRelatorio() { enviarRelatorio_(addDias_(hojeStr_(), -1), true); }
function testarRelatorioMensal() { enviarRelatorioMensal_(addDias_(hojeStr_(), -1), true); }

/** Executada pelo gatilho a cada 5 min. */
function rodar() {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) return;
  let erro = null; const t0 = Date.now();
  const props0 = PropertiesService.getScriptProperties();
  try {
    contaRegistrar_(props0);   // v162
    try { autoAtualizar_(props0); } catch (e) { Logger.log('Atualização automática: ' + e); }
    try { autoImplantar_(props0); } catch (e) { Logger.log('Implantação automática: ' + e); }   // v216: TVs — só a conta que criou o link consegue atualizar
    try { if (props0.getProperty('MM_TESTE')) movimentaTeste_(props0); } catch (e) { Logger.log('Teste MoviMenta: ' + e); }
    try { ajusteCardsKalyl_(props0); } catch (e) { Logger.log('Ajuste de cards (Kalyl): ' + e); }   // v232   // v227: o teste roda logo no início (antes ficava sem tempo no fim da rodada)
    // v212: primeiro de tudo (se o código novo tiver problema, a correção também chega)
    try { drenarEmails_(!souContaEmail_()); } catch (e) { Logger.log('Fila de e-mails: ' + e); }   // v112: conta de e-mail manda tudo; a outra só o que está parado há muito
    if (economia_(props0) && outraContaMelhor_(props0)) { Logger.log('Revezamento: esta conta está em economia — a vez fica com a conta folgada.'); return; }   // v162: reveza entre as 3 contas
    if (!contaPrincipal_() && runtimeHoje_(props0) >= (CFG.REFORCO_MAX_MIN || 75)) { Logger.log('Reforço: teto de execução do dia atingido — só e-mails.'); return; }
    try { menuPedidosProcessar_(props0, t0); } catch (e) { Logger.log('Pedidos do menu: ' + e); }   // v164
    try { ordemKalyl_(props0, t0); } catch (e) { Logger.log('Ordem do Kalyl: ' + e); props0.setProperty('ORDEM_RES', String(props0.getProperty('ORDEM_RES') || '') + ' · ⚠️ ' + String(e.message || e).slice(0, 120)); }   // v218
    try { if (Date.now() - Number(props0.getProperty('DONO_PR_TS') || 0) > 10 * 60000) { props0.setProperty('DONO_PR_TS', String(Date.now())); donoDoPipeRun_(props0, false, 40); } } catch (e) { Logger.log('Dono do PipeRun → planilha: ' + e); }   // v207
    // v184: leitura dos perdidos e mudança de etapa em fatias curtas (40s cada) para a rodada não estourar os 6 min
    try { if (props0.getProperty('FUNIL_ULTIMA_FOTO')) perdidosMotivos_(props0, t0, 40); } catch (e) { Logger.log('Motivo dos perdidos: ' + e); }   // v181
    try { if (Date.now() - t0 < 90000) perdidosMover_(props0, t0, 40); } catch (e) { Logger.log('Mover perdidos: ' + e); }   // v182
    try { if (CFG.IMPLANTACAO && CFG.IMPLANTACAO.ativo && Date.now() - Number(props0.getProperty('IMPL_PREFIXO_TS') || 0) > 20 * 60000) { props0.setProperty('IMPL_PREFIXO_TS', String(Date.now())); implRenomearStatus_(props0, 80); try { planiumPastas_(props0); } catch (e) { Logger.log('Pastas PME: ' + e); } } } catch (e) { Logger.log('Pastas (status no nome): ' + e); }   // v166: só Drive (não gasta a cota de chamadas)
    try { if (props0.getProperty('VALOR_MIN_URGENTE') === '1' && props0.getProperty('ASI_EMAIL') && !cotaRecusada_(props0)) { valoresMinimos_(props0, 90); props0.setProperty('VALOR_MIN_ULTIMA', String(Date.now())); if (Number(props0.getProperty('VALOR_MIN_PEND') || 0) === 0) props0.deleteProperty('VALOR_MIN_URGENTE'); } } catch (e) { Logger.log('Valor mínimo (urgente): ' + e); }   // v163: pedido pelo menu → continua sozinho até zerar
    try { sincronizar_(true); } catch (e) { erro = e; }   // mesmo com o portal fora, o relatório das 7h sai
    if (!erro) try { recuperarForaDoFluxo_(); } catch (e) { Logger.log('Recuperar leads fora do fluxo: ' + e); }
    try { verificarRelatorio_(); } catch (e) { erro = erro || e; }
    try { relSemanalVerificar_(); } catch (e) { Logger.log('Relatório semanal Hapvida: ' + e); }   // v185
    const props = PropertiesService.getScriptProperties();
    let criados = 0;
    try { criados = sincronizarPipeRun_() || 0; props.deleteProperty('PIPERUN_ERRO'); }
    catch (e) { props.setProperty('PIPERUN_ERRO', String(e.message || e).slice(0, 400)); props.setProperty('PIPERUN_ERRO_TS', String(Date.now())); }
    // v114: PRIMEIRA coisa depois de criar o card (antes de foto, valores, etc.) — card que acabou de nascer: abordagem, checklist e valor já nesta rodada (sem esperar a leva de 15 min)
    try { if (criados && CFG.JORNADA_IMEDIATA !== false && props.getProperty('JORNADA_PAUSADA') !== '1' && !cotaRecusada_(props) && jornadaGasto_(props) < CFG.JORNADA_FETCH_MAX && Date.now() - t0 < 240000) {
        const ult = props.getProperty('JORNADA_ULTIMA'); jornadaClientes_(criados + 1, 40); if (ult) props.setProperty('JORNADA_ULTIMA', ult); else props.deleteProperty('JORNADA_ULTIMA'); } }
    catch (e) { Logger.log('Jornada imediata: ' + e); marcarCota_(props, e); }
    try { if (props.getProperty('PIPERUN_TOKEN')) repararDuplicados_(props); } catch (e) { Logger.log('Reparar duplicados: ' + e); }
    try { if (props.getProperty('PIPERUN_TOKEN')) notaRepetidos_(props); } catch (e) { Logger.log('Repetidos: ' + e); }
    try { if (props.getProperty('PIPERUN_TOKEN') && props.getProperty('FUNIL_ULTIMA_FOTO')) abordagemNovoLeadAgora_(props); } catch (e) { Logger.log('Abordagem inicial (retro): ' + e); }
    // v90: PERDIDO → oportunidade perdida; PONTO DE ATENÇÃO → registra p/ relatório, move p/ PERDIDO e perde
    try { if (!cotaEsgotada_(props) && props.getProperty('FUNIL_ULTIMA_FOTO') && Date.now() - t0 < 240000) fecharPerdidos_(props, 60); } catch (e) { Logger.log('Fechar perdidos: ' + e); marcarCota_(props, e); }
    try { if (props.getProperty('PIPERUN_TOKEN') && !cotaEsgotada_(props)) valoresVinculados_(props); } catch (e) { Logger.log('Vinculados: ' + e); }   // v118: valor da proposta (vinculado/PME) toda rodada, sem esperar a leva de 30 min
    try { if (!cotaEsgotada_(props) && Date.now() - t0 < 200000 && Date.now() - Number(props.getProperty('FUNIL_ULTIMA_FOTO') || 0) >= (economia_(props) ? 15 : CFG.FUNIL_INTERVALO_MIN) * 60000 - 60000) monitorarFunil_(); } catch (e) { props.setProperty('FUNIL_ERRO', String(e.message || e).slice(0, 300)); props.setProperty('FUNIL_ERRO_TS', String(Date.now())); marcarCota_(props, e); }
    try { if (Date.now() - t0 < 200000) outraVarredura_(props, t0); } catch (e) { Logger.log('Outra promotoria: ' + e); }   // v144: antes das autocorreções (venda de outra promotoria não vira Implantado nosso)
    try { if (Date.now() - t0 < 220000) standbyReabrir_(props, 40); } catch (e) { Logger.log('Standby reabrir: ' + e); }   // v170
    try { if (Date.now() - t0 < 225000) outraPerder_(props, 40); } catch (e) { Logger.log('Outra promotoria → perdido: ' + e); }   // v183
    try { if (Date.now() - t0 < 210000) implDatasAtualizar_(props, t0); } catch (e) { Logger.log('Datas de implantação: ' + e); }   // v155
    try { if (Date.now() - t0 < 230000) autoCorrecoes_(props, t0); } catch (e) { Logger.log('Autocorreções: ' + e); }   // v136: Processado→Implantado, card excluído, vidas, duplicados
    if (!props.getProperty('PJ_DESDE')) props.setProperty('PJ_DESDE', String(Date.now()));
    // v127: gestão de leads — origem Hapvida nas abas, perdidos → fila de retrabalho, importação de base, envio da abordagem ativa (só se ligado)
    try { if (Date.now() - t0 < 200000) trocaRenomear_(props, t0); } catch (e) { Logger.log('Renomear troca: ' + e); }   // v140
    try { if (Date.now() - t0 < 200000 && Date.now() - Number(props.getProperty('TROCA_DESFAZ_TS') || 0) > 10 * 60000) { props.setProperty('TROCA_DESFAZ_TS', String(Date.now())); trocaDesfazerFechados_(props, t0); } } catch (e) { Logger.log('Desfazer troca de lead fechado: ' + e); }   // v140
    try { kolmeyaColher_(props); } catch (e) { Logger.log('Kolmeya: ' + e); }   // v207
    try { if (Date.now() - t0 < 230000) movimentaFila_(props); } catch (e) { Logger.log('Fila MoviMenta: ' + e); }   // v212
    try { wppProcessar_(props, t0); } catch (e) { Logger.log('WhatsApp (Evolution): ' + e); }
    try { wppReenviarFalhas_(props, t0); } catch (e) { Logger.log('WhatsApp reenvio: ' + e); }   // v201
    try { retrabRodada_(props, t0); } catch (e) { Logger.log('Retrabalho: ' + e); }
    try { verificarRelatorioFunil_(); } catch (e) { Logger.log('Relatório do funil: ' + e); }
    try { if (props.getProperty('FUNIL_ULTIMA_FOTO') && Date.now() - Number(props.getProperty('TV_CACHE_TS') || 0) >= 4 * 60000 && Date.now() - t0 < 260000) tvAtualizarCache_(); } catch (e) { Logger.log('Painel TV: ' + e); }   // v121
    try { if (props.getProperty('FUNIL_ULTIMA_FOTO') && Date.now() - Number(props.getProperty('PAINEL_EQ_TS') || 0) >= 60 * 60000 && Date.now() - t0 < 200000) painelEquipes_(); } catch (e) { Logger.log('Painel por equipe: ' + e); }
    try { if (Date.now() - t0 < 215000) foraManualAtualizar_(props); } catch (e) { Logger.log('Fora do projeto (manual): ' + e); }   // v138
    try { if (!cotaEsgotada_(props) && Date.now() - t0 < 210000) ativaAtualizar_(props, 40); if (props.getProperty('RETRAB_PLANILHA') && Date.now() - Number(props.getProperty('PAINEL_NAOHAP_TS') || 0) >= 60 * 60000) { painelNaoHapvida_(); props.setProperty('PAINEL_NAOHAP_TS', String(Date.now())); } } catch (e) { Logger.log('Desempenho Não Hapvida: ' + e); }
    // v97: virou o mês → salva o desempenho do mês que fechou numa aba fixa (1x)
    try { const mesPassado = Utilities.formatDate(addDias_(meioDia_(Utilities.formatDate(new Date(), CFG.TZ, 'yyyy-MM-01')), -1), CFG.TZ, 'yyyy-MM');
      if (CFG.SALVAR_PAINEL_MES === true && props.getProperty('FUNIL_ULTIMA_FOTO') && props.getProperty('PAINEL_MES_SALVO') !== mesPassado && Date.now() - t0 < 220000) { salvarPainelMes_(mesPassado); props.setProperty('PAINEL_MES_SALVO', mesPassado); } }
    catch (e) { Logger.log('Desempenho do mês: ' + e); }
    // conferência do PipeRun que não terminou às 6h: continua em lotes até ler 100% dos cards
    try { if (contaLivre_(props) && props.getProperty('PIPERUN_CONF_CURSOR') && Date.now() - t0 < 150000) conferirPipeRun_(true, 60, true); } catch (e) { Logger.log('Conferência PipeRun (continuação): ' + e); }
    try { if (!cotaEsgotada_(props) && Date.now() - t0 < 180000 && Date.now() - Number(props.getProperty('ASI_ULTIMA') || 0) >= CFG.ASI_INTERVALO_MIN * 60000 - 60000) valoresDoOrcamento_(); }
    catch (e) { props.setProperty('ASI_ERRO', String(e.message || e).slice(0, 300)); props.setProperty('ASI_ERRO_TS', String(Date.now())); marcarCota_(props, e); }
    try { if (props.getProperty('JORNADA_PAUSADA') !== '1' && !cotaEsgotada_(props) && jornadaGasto_(props) < CFG.JORNADA_FETCH_MAX && Date.now() - t0 < (contaPrincipal_() ? 180000 : 230000) && Date.now() - Number(props.getProperty('JORNADA_ULTIMA') || 0) >= (economia_(props) ? 45 : jornadaAtrasada_(props) ? (contaPrincipal_() ? 5 : 1) : CFG.JORNADA_INTERVALO_MIN) * 60000 - 60000) jornadaClientes_(jornadaAtrasada_(props) ? (contaPrincipal_() ? 120 : 250) : CFG.JORNADA_LOTE, jornadaAtrasada_(props) ? (contaPrincipal_() ? 100 : Math.max(60, Math.floor((300000 - (Date.now() - t0)) / 1000))) : 60); }   // v111: conta de reforço (pessoal) usa o resto da rodada inteira na fila atrasada
    catch (e) { props.setProperty('JORNADA_ERRO', String(e.message || e).slice(0, 200)); Logger.log('Jornada ASI: ' + e); marcarCota_(props, e); }
    try { if (CFG.IMPLANTACAO && CFG.IMPLANTACAO.ativo && contaPrincipal_() && !cotaEsgotada_(props) && Date.now() - t0 < 200000 && Date.now() - Number(props.getProperty('IMPL_ULTIMA') || 0) >= 30 * 60000 - 60000) { implantacoesDaJornada_(props); props.deleteProperty('IMPL_ERRO'); } }
    catch (e) { props.setProperty('IMPL_ERRO', String(e.message || e).slice(0, 200)); Logger.log('Implantação (Drive): ' + e); marcarCota_(props, e); }
    try { if (CFG.VALOR_MINIMO_TODOS && props.getProperty('ASI_EMAIL') && props.getProperty('PIPERUN_TOKEN') && props.getProperty('FUNIL_ULTIMA_FOTO') && !cotaEsgotada_(props) && Date.now() - t0 < 240000 && Date.now() - Number(props.getProperty('VALOR_MIN_ULTIMA') || 0) >= (Number(props.getProperty('VALOR_MIN_PEND') || 0) > 0 ? 5 : 30) * 60000 - 60000) { props.setProperty('VALOR_MIN_ULTIMA', String(Date.now())); valoresMinimos_(props, Math.max(20, Math.min(60, Math.floor((280000 - (Date.now() - t0)) / 1000)))); try { valoresVinculados_(props); } catch (e) { Logger.log('Vinculados: ' + e); } } }
    catch (e) { Logger.log('Valor mínimo: ' + e); marcarCota_(props, e); }
    try { if (props.getProperty('FUNIL_ULTIMA_FOTO') && !cotaEsgotada_(props) && Date.now() - t0 < 210000 && !economia_(props) && Date.now() - Number(props.getProperty('PME_IDADES_ULTIMA') || 0) >= 120 * 60000 - 60000) { props.setProperty('PME_IDADES_ULTIMA', String(Date.now())); valoresPMEIdades_(props, 45); } }
    catch (e) { Logger.log('PME por idades: ' + e); marcarCota_(props, e); }
    if (!erro) {
      props.setProperty('ULTIMA_RODADA_OK', String(Date.now()));
      props.deleteProperty('FALHAS_SEGUIDAS');
    } else {
      props.setProperty('ULTIMO_ERRO_MSG', String((erro && erro.message) || erro).slice(0, 500));
      props.setProperty('ULTIMO_ERRO_TS', String(Date.now()));
      props.setProperty('FALHAS_SEGUIDAS', String(Number(props.getProperty('FALHAS_SEGUIDAS') || 0) + 1));
    }
    // vigia: recria o agendamento da auditoria se alguém apagou (1x por hora)
    if (Date.now() - Number(props.getProperty('CHECAGEM_GATILHOS') || 0) > 3600000) {
      try { criarGatilhos_(); props.setProperty('CHECAGEM_GATILHOS', String(Date.now())); } catch (e) {}
    }
    try { gravarStatus_(); } catch (e) {}
    if (erro) {
      avisarErro_(erro);
      if (erro.transitorio && Number(props.getProperty('FALHAS_SEGUIDAS') || 0) < 3) { Logger.log('Oscilação do Planium; tenta de novo em 5 min.'); return; }
      throw erro;
    }
  } finally {
    try { if (souContaEmail_()) drenarEmails_(false); } catch (e) {}   // v112: o que a própria rodada gerou sai já
    try { runtimeHoje_(props0, Date.now() - t0); } catch (e) {}
    try { SpreadsheetApp.flush(); } catch (e) {}          // v104: grava tudo antes de liberar a vez para a próxima execução
    lock.releaseLock();
  }
}

/**
 * v104: lead que entrou 2x (mesmo ID do Planium em 2 linhas do _registros).
 * NÃO move card, NÃO troca dono, NÃO apaga linha: só marca a linha repetida da memória como 'Repetido'
 * (sai das contas e da sincronização) e guarda a lista em DUPLICADOS_LOG para o Kalyl decidir.
 * Única correção automática: desfaz a troca de dono de 06/11 nos 2 cards originais (1x).
 */
function repararDuplicados_(props) {
  const ss = SpreadsheetApp.getActive(), reg = ss.getSheetByName(CFG.ABA_REG); if (!reg) return 0;
  const regs = lerRegistros_(reg), grupos = {};
  regs.forEach((r, i) => { if (r[3] === 'Verdadeiro') (grupos[String(r[0])] = grupos[String(r[0])] || []).push(i); });
  const log = asiJson_(props.getProperty('DUPLICADOS_LOG') || '[]') || [];
  const ids = Object.keys(grupos).filter(k => grupos[k].length > 1);
  ids.forEach(id => {
    const [i0, ...resto] = grupos[id], o = regs[i0];
    resto.forEach(i => reg.getRange(i + 2, 4, 1, 2).setValues([['Repetido', 'duplicado']]));
    log.push({ ts: Date.now(), id, cardOriginal: String(o[7] || ''), cardsRepetidos: resto.map(i => String(regs[i][7] || '')).filter(c => c && c !== String(o[7])), filaEscolheu: String(o[9] || '') });
  });
  if (ids.length) props.setProperty('DUPLICADOS_LOG', JSON.stringify(log.slice(-50)));
  // 1x: volta o dono que a fila tinha escolhido nos 2 cards trocados sem autorização em 06/11
  if (props.getProperty('DESFAZ_DONO_0611') !== '1') {
    let mapaV = {}; try { mapaV = JSON.parse(props.getProperty('PIPERUN_VENDEDORAS') || '{}'); } catch (e) {}
    const volta = [['65570814', 'Victor Brito Marino'], ['65570815', 'Isabela Alves']];
    if (volta.every(([, v]) => mapaV[v])) {
      volta.forEach(([deal, v]) => {
        pr_('put', '/deals/' + deal, { owner_id: Number(mapaV[v].id) });
        regs.forEach((r, i) => { if (String(r[7]) === deal) reg.getRange(i + 2, 9).setValue(v); });
      });
      props.setProperty('DESFAZ_DONO_0611', '1');
    }
  }
  return ids.length;
}

/** v115: cenário 7 — o mesmo telefone pediu cotação de novo: nota com a mensagem de "voltou" no card ORIGINAL (1x por pedido repetido, últimos 3 dias). */
function notaRepetidos_(props) {
  const reg = SpreadsheetApp.getActive().getSheetByName(CFG.ABA_REG); if (!reg) return 0;
  const regs = lerRegistros_(reg), dealDe = {}, feitos = asiJson_(props.getProperty('REPETIDO_NOTA') || '{}') || {};
  regs.forEach(r => { if (r[3] === 'Verdadeiro' && r[7]) dealDe[String(r[0])] = { deal: String(r[7]), vend: String(r[8] || '') }; });
  const pl = leadsDaPlanilha_(), corte = Date.now() - 3 * 86400000; let n = 0;
  regs.forEach(r => {
    if (n >= 20 || r[3] !== 'Repetido' || !r[4] || feitos[String(r[0])]) return;
    const t = new Date(r[1]).getTime(); if (!(t >= corte)) return;
    const o = dealDe[String(r[4])], L = pl[String(r[4])]; if (!o || !L) { feitos[String(r[0])] = 'sem card'; return; }
    const m = msgPlanium_(L, { vend: o.vend, repetido: true });
    try { pr_('post', '/notes', { deal_id: Number(o.deal), text: `<b>🔁 Cliente pediu cotação DE NOVO (mesmo telefone)</b><br><b>Cenário:</b> 7 — ${CENARIO_NOME[7]}<br><br><b>Mensagem para enviar:</b><br>${esc_(m.msg).replace(/\n/g, '<br>')}` }); feitos[String(r[0])] = 1; n++; } catch (e) { Logger.log('Nota repetido: ' + e); }
  });
  const ks = Object.keys(feitos); if (ks.length > 2000) ks.slice(0, ks.length - 2000).forEach(k => delete feitos[k]);
  props.setProperty('REPETIDO_NOTA', JSON.stringify(feitos));
  return n;
}

/** v113: cards ABERTOS em Novo lead que chegaram antes da abordagem inicial existir: recebem a nota já (até 40 por rodada, 1x cada). */
function abordagemNovoLeadAgora_(props) {
  const feitos = asiJson_(props.getProperty('ABORD_INI_FEITOS') || '{}') || {};
  const reg = SpreadsheetApp.getActive().getSheetByName(CFG.ABA_REG); if (!reg) return 0;
  const pl = leadsDaPlanilha_(), leadDoDeal = {}; lerRegistros_(reg).forEach(r => { if (r[7] && r[3] === 'Verdadeiro') leadDoDeal[String(r[7])] = String(r[0]); });
  let mapaV = {}; try { mapaV = JSON.parse(props.getProperty('PIPERUN_VENDEDORAS') || '{}'); } catch (e) {}
  const nomeV = n => (Object.keys(mapaV).find(v => semAcento_(mapaV[v].nome) === semAcento_(n))) || n;
  const notaJor = {}; try { const aj = SpreadsheetApp.getActive().getSheetByName(ABA_JORNADA); if (aj && aj.getLastRow() > 1) aj.getRange(2, 1, aj.getLastRow() - 1, 9).getValues().forEach(r => { if (r[0] && r[8]) notaJor[String(r[0])] = 1; }); } catch (e) {}
  let n = 0;
  lerFotoFunil_().forEach(f => {
    const id = String(f[0]); if (n >= 40 || feitos[id] || String(f[6]) !== 'Aberta' || !ehNovoLead_(f[3])) return;
    if (notaJor[id]) { feitos[id] = 'asi'; return; }                                   // já tem a abordagem do ASI: não precisa da reserva
    const L0 = pl[leadDoDeal[id]]; if (!L0 || !(L0.recebido instanceof Date)) return;
    const idade = Date.now() - L0.recebido.getTime(); if (idade < 15 * 60000 || idade > 7 * 86400000) return;   // dá 15 min p/ a do ASI chegar; só leads da última semana
    const L = pl[leadDoDeal[id]]; if (!L) { feitos[id] = 'sem lead'; return; }
    try { pr_('post', '/notes', { deal_id: Number(id), text: abordagemInicial_(L, nomeV(String(f[4] || ''))) }); feitos[id] = 1; n++; } catch (e) { Logger.log('Abordagem inicial ' + id + ': ' + e); }
  });
  const ks = Object.keys(feitos); if (ks.length > 3000) ks.slice(0, ks.length - 3000).forEach(k => delete feitos[k]);
  props.setProperty('ABORD_INI_FEITOS', JSON.stringify(feitos));
  return n;
}



/** Painel de saúde numa aba oculta — permite auditar de fora só lendo a planilha. */
function gravarStatus_() {
  const ss = SpreadsheetApp.getActive();
  const props = PropertiesService.getScriptProperties();
  try { ufFechar_(props); } catch (e) {}
  let st = ss.getSheetByName(CFG.ABA_STATUS);
  if (!st) { st = ss.insertSheet(CFG.ABA_STATUS, ss.getSheets().length); st.hideSheet(); }
  const iso = k => { const v = Number(props.getProperty(k) || 0); return v ? new Date(v).toISOString() : ''; };
  const gat = ScriptApp.getProjectTriggers().map(t => t.getHandlerFunction()).sort().join(', ');
  const est = props.getProperty('BUSCA_ESTADO') || '{}';
  const __L = [
    ['Atualizado em', new Date().toISOString()],
    ['Última rodada OK', iso('ULTIMA_RODADA_OK')],
    ['Último erro em', iso('ULTIMO_ERRO_TS')],
    ['Último erro', props.getProperty('ULTIMO_ERRO_MSG') || ''],
    ['Última auditoria interna', iso('ULTIMA_AUDITORIA')],
    ['Último relatório diário (dia)', props.getProperty('RELATORIO_ULTIMO_DIA') || ''],
    ['Último fechamento mensal', props.getProperty('RELATORIO_ULTIMO_MES') || ''],
    ['Último aviso de leads', iso('ULTIMO_AVISO_TS')],
    ['Avisos na fila', String(lerPendentes_().length)],
    ['Agendamentos ativos', gat],
    ['Importação do histórico', /"pagina"/.test(est) ? 'em andamento' : 'completa'],
    ['Intervalo dos avisos (min)', String(janelaAviso_())],
    ['PipeRun', pipeRunResumo_()],
    ['Fila de distribuição', (props.getProperty('FILA_VAZIA') ? '⚠️ ' + props.getProperty('FILA_VAZIA') + ' · ' : '') + (() => { const f = resumoFila_(); const fd = d => Utilities.formatDate(d, CFG.TZ, 'dd/MM HH:mm');
      const esc = f.escala && f.escala.atual ? `ESCALA até ${fd(f.escala.atual.fim)}: lead novo → ${f.escala.atual.vendedoras.map(v => v.split(' ')[0]).join(' e ')} · fila pausada, ` : '';
      const escP = f.escala && f.escala.proxima ? ` · próxima escala ${fd(f.escala.proxima.ini)}: ${f.escala.proxima.vendedoras.map(v => v.split(' ')[0]).join(' e ')}` : '';
      return esc + (escP ? escP.slice(3) + ' · ' : '') + (!esc && f.exclusiva ? `MODO EXCLUSIVO: todo lead novo → ${f.exclusiva} (${f.exclusivos} até agora) · fila pausada, ` : '') + (() => { try { return prioridadeResumo_(); } catch (e) { return ''; } })() + (f.unica ? 'FILA ÚNICA (Mogi + Consolação + Gileade) · ' : `fila única começa ${Utilities.formatDate(new Date(filaUnicaDesde_()), CFG.TZ, 'dd/MM HH:mm')} · `) + unidadesResumo_() + (foraDaFila_().length ? ` · fora da fila: ${foraDaFila_().map(n => { const x = foraDaFilaLista_().filter(y => (y.nome || y) === n && (!y.ate || new Date(y.ate).getTime() > Date.now())).pop() || {}; return n + (x.ate ? ' (volta ' + Utilities.formatDate(new Date(x.ate), CFG.TZ, 'dd/MM HH:mm') + ')' : x.desde ? ' (fechada desde ' + Utilities.formatDate(new Date(x.desde), CFG.TZ, 'dd/MM HH:mm') + ')' : ''); }).join(', ')}` : '') + ` · próxima da fila: ${f.proxima} · ` + (f.unica ? filaAtiva_().grupo : CFG.VENDEDORAS_MOGI).map(v => `${v} ${f.porVendedora[v]}`).join(', ') + (f.pjs ? ` · rodízio PJ: ` + CFG.VENDEDORAS.map(v => `${v.split(' ')[0]} ${f.pjPor[v]}`).join(', ') : '') +
      (() => { try { const r = JSON.parse(props.getProperty('REDISTRIBUICAO_ULTIMA') || 'null'); return r ? ` · ${r.de === 'igualados' ? 'Novo lead igualado' : 'redistribuídos de ' + r.de.split(' ')[0]} em ${Utilities.formatDate(new Date(r.ts), CFG.TZ, 'dd/MM HH:mm')}: ${r.total} (` + Object.keys(r.por).map(k => k.split(' ')[0] + ' ' + r.por[k]).join(', ') + ')' : ''; } catch (e) { return ''; } })(); })()],
    ['Funil (movimentações)', (() => { try { return funilResumo_(); } catch (e) { return 'erro: ' + e.message; } })()],
    ['Assistente de Vendas (valores)', (() => { try { return asiResumo_(); } catch (e) { return 'erro: ' + e.message; } })()],
    ['Jornada no ASI (abordagem no card)', (() => { try { return jornadaResumo_(); } catch (e) { return 'erro: ' + e.message; } })()],
    ['Conta que roda a automação', props.getProperty('CONTA_DONA') || '(definida na próxima instalação)'],
    ['Contas no revezamento (cota de cada uma)', contasResumo_(props)],   // v162
    ['Relatório semanal Hapvida (segunda, semana anterior)', props.getProperty('REL_SEMANAL_RESUMO') || 'primeiro envio: segunda que vem, a partir das 8h'],   // v185
    ['WhatsApp (Evolution) → leads SMS na fila 2', props.getProperty('WPP_TOKEN') ? (props.getProperty('WPP_RES') || 'configurado · aguardando a 1ª mensagem') + (props.getProperty('WPP_RESPONDER') === '0' ? ' · resposta automática DESLIGADA' : '') : 'não configurado (menu 📲 WhatsApp)'],   // v201
    ['Kolmeya (respostas de SMS) → mesma regra do WhatsApp', props.getProperty('KOLMEYA_TOKEN') ? (props.getProperty('KOLMEYA_RES') || 'configurado · aguardando a 1ª busca') : 'não configurado (menu 📩 Kolmeya)'],   // v207
    ['Retrabalho Hapvida → Gileade (mais recentes, sem esperar 40 dias)', (() => { const G = trocaGileadeCfg_(); if (G.ligado !== true) return 'fechada (menu: ▶ ABRIR retrabalho Hapvida do GUILHERME)'; let h = null; try { h = JSON.parse(props.getProperty('TROCA_HOJE_GIL') || 'null'); } catch (e) {} const hoje = Utilities.formatDate(new Date(), CFG.TZ, 'yyyy-MM-dd'); return `aberta · ${G.porDia}/dia útil para ${(G.vendedores || []).join(', ')} · hoje: ` + (h && h.dia === hoje ? (Object.keys(h.por).map(v => v.split(' ')[0] + ' ' + h.por[v]).join(', ') || '0') + (h.pulados ? ` · ${h.pulados} pulado(s)` : '') + (h.erros ? ` · ${h.erros} erro(s)` : '') : 'ainda não enviou (a partir das 9h)'); })()],   // v188
    ['Outra promotoria (fica perdido)', props.getProperty('OUTRA_PERDER_RESUMO') || 'aguardando a próxima rodada'],   // v183
    ['Standby (fica em aberto)', props.getProperty('STANDBY_REABRIR_RES') || 'ainda não rodou'],   // v170
    ['Perdidos → etapa do motivo (Sem retorno / Sem interesse / Fora de preço)', props.getProperty('PERD_MOVER_RESUMO') || 'aguardando a classificação'],   // v182
    ['Motivo dos perdidos (relatório Hapvida)', props.getProperty('PERD_MOT_RESUMO') || 'aguardando a próxima rodada'],   // v181
    ['Pedidos do menu', ((asiJson_(props.getProperty('PEDIDOS_MENU') || '[]') || []).length ? `${(asiJson_(props.getProperty('PEDIDOS_MENU') || '[]') || []).length} aguardando a próxima rodada · ` : '') + ((asiJson_(props.getProperty('PEDIDOS_RES') || '[]') || []).slice().reverse().join(' | ') || 'nenhum')],   // v164
    ['Responsável trocado no PipeRun → planilha', props.getProperty('DONO_PR_RES') || 'nenhuma diferença encontrada ainda (confere os Novo lead a cada 10 min; menu 🔄 confere todos os abertos)'],   // v207
    ['Valor mínimo (cards sem valor)', (props.getProperty('VALOR_MIN_RESUMO') || 'aguardando a 1ª passada') + (() => { const d = asiJson_(props.getProperty('VALOR_MIN_DIAG') || 'null'); return d ? ` · ${d.positivosSemValor} positivo(s) sem valor · tentados ${d.tentados || 0} · sem preço no ASI: ${d.semPreco} · preparo ${d.preparo || 0}s` + (d.erro ? ' · último erro: ' + d.erro : '') : ''; })() + (props.getProperty('PME_IDADES_RESUMO') ? ' · PME por idades: ' + props.getProperty('PME_IDADES_RESUMO') : '')],
    ['Datas de implantação (Hapvida)', 'ASI: ' + (props.getProperty('IMPL_DATAS_RES') || 'ainda não rodou') + ' · Planium: ' + (props.getProperty('PLANIUM_PROP_ERRO') ? 'ERRO: ' + props.getProperty('PLANIUM_PROP_ERRO') + ' (menu → Planium (propostas): configurar login)' : (props.getProperty('PLANIUM_PROP_RES') || 'ainda não rodou'))],   // v156
    ['Pastas de implantação (Drive)', (props.getProperty('IMPL_RESUMO') || 'aguardando o 1º cliente em Aguardando pagamento/Processado') + (props.getProperty('IMPL_ERRO') ? ' · ERRO: ' + props.getProperty('IMPL_ERRO') : '') + (props.getProperty('IMPL_RAIZ') ? ' · https://drive.google.com/drive/folders/' + props.getProperty('IMPL_RAIZ') : '') + (props.getProperty('PLANIUM_PDF_RES') ? ' · PDFs PME: ' + props.getProperty('PLANIUM_PDF_RES') : '')],
    ['E-mails (cota de envio)', (() => { try { return `restam ${MailApp.getRemainingDailyQuota()} destinatários hoje nesta conta · log de cada envio na aba oculta "_emails"`; } catch (e) { return 'erro: ' + e.message; } })()],
    ['Chamadas externas hoje (cota)', `${uf24_(props)} nas últimas 24h de ${ufLimite_(props)} (${ufHoje_(props)} desde 00h) · ${limitesAltos_(props) ? '✅ LIMITES DO WORKSPACE PAGO LIBERADOS desde ' + props.getProperty('LIMITES_ALTOS_DESDE') : 'conta ainda com limite de conta nova'}${freio_(props) ? ' · 🛑 FREIO (80%): só entrada de leads, fila e criação de card' : economia_(props) ? ' · 🐢 MODO ECONOMIA (funil 15 min, jornada 45 min, PME pausado)' : ' · velocidade normal'}` + (cotaRecusada_(props) ? ' · Google recusando chamadas agora: jornada/funil/ASI/Drive tentam de novo a cada 1h, entrada de leads segue' : '')],
    ['Abordagem ativa (retrabalho)', (retrabCfg_().envioLigado === true ? 'FILA ABERTA (carteira ativa)' : 'FILA FECHADA (carteira ativa)') + ' · ' + retrabResumo_()],
    ['Troca de equipe (perdidos Hapvida)', trocaResumo_()],
    ['Autocorreções (sem ação humana)', autoResumo_()],
    ['Vendas fora do projeto (outros cards)', foraManualResumo_()],
    ['Vendas de outra promotoria (fora das contas)', outraResumo_()],
    ['Aba MoviMenta (toda proposta → cadastro)', movimentaResumo_()],
    ['Ordem do Kalyl (fila + Novo lead igual)', props.getProperty('ORDEM_RES') || '—'],   // v218   // v212/v213
    ['Atualização automática (GitHub → Apps Script → TVs)', autoAtualizarResumo_()],   // v212
  ];
  st.getRange(1, 1, __L.length, 2).setNumberFormat('@').setValues(__L);   // v156: tamanho automático
}

/** Entre 23h e 6h (Brasília) nenhum e-mail sai; o fluxo de leads continua normalmente. */
// ===================== v185: RELATÓRIO SEMANAL DE RETORNO DOS LEADS (Ettore / Hapvida) =====================
// Toda segunda (a partir das 8h): leads que chegaram na semana anterior, de SEGUNDA a SEXTA, sem feriados, com a qualificação de AGORA:
// 1 Sem retorno · 2 Declinado (sem interesse) · 3 Declinado comercial (valor/abrangência) · 4 Em negociação · 5 Implantação · 6 Fechado
// (+ "Fechado com outra promotoria" à parte). Vai para Ettore, Jhon e Kalyl, com a planilha (.xlsx) anexa e a explicação de cada status.
const REL_SEM_DESC = { '1': 'Sem retorno', '2': 'Declinado (sem interesse)', '3': 'Declinado Comercial (valor/abrangência)', '4': 'Em negociação', '5': 'Implantação', '6': 'Fechado', 'OP': 'Fechado com outra promotoria' };
const REL_SEM_EXPL = {
  '1': 'Ainda sem conversa com o cliente: lead novo, tentativa de contato em andamento ou perdido porque o cliente não respondeu (telefone inválido, não atende, não retorna).',
  '2': 'O cliente foi atendido e não quis seguir: desistiu, já tinha plano, fechou com outra operadora/corretor ou só queria tirar dúvidas.',
  '3': 'O cliente não seguiu por condição comercial: valor acima do orçamento, cidade/região fora da área de comercialização, rede, carência ou cobertura.',
  '4': 'Em atendimento ativo: cliente qualificado, com estudo/cotação apresentada, em follow-up ou enviando documentação.',
  '5': 'Venda fechada em processo de implantação: proposta em contrato, aguardando pagamento ou com vigência futura (standby).',
  '6': 'Contrato implantado na Hapvida.',
  'OP': 'O cliente fechou na Hapvida, mas com outro corretor/promotoria (não entra no resultado da Optas).' };
/** Feriados nacionais (fixos + Carnaval, Sexta-feira Santa e Corpus Christi) + CFG.FERIADOS_EXTRA ('yyyy-MM-dd'). */
function feriadosBR_(ano) {
  const pad = n => String(n).padStart(2, '0'), f = ['01-01', '04-21', '05-01', '09-07', '10-12', '11-02', '11-15', '11-20', '12-25'].map(x => ano + '-' + x);
  const a = ano % 19, b = Math.floor(ano / 100), c = ano % 100, d = Math.floor(b / 4), e = b % 4, g = Math.floor((8 * b + 13) / 25), h = (19 * a + b - d - g + 15) % 30,
    i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 19 * l) / 433), mes = Math.floor((h + l - 7 * m + 90) / 25), dia = (h + l - 7 * m + 33 * mes + 19) % 32;
  const pascoa = new Date(Date.UTC(ano, mes - 1, dia)), desl = n => { const x = new Date(pascoa.getTime() + n * 86400000); return x.getUTCFullYear() + '-' + pad(x.getUTCMonth() + 1) + '-' + pad(x.getUTCDate()); };
  [-48, -47, -2, 60].forEach(n => f.push(desl(n)));   // Carnaval (seg e ter), Sexta-feira Santa, Corpus Christi
  return f.concat(CFG.FERIADOS_EXTRA || []);
}
function relSemDiaUtil_(ymd) { const d = new Date(ymd + 'T12:00:00-03:00'), w = Number(Utilities.formatDate(d, CFG.TZ, 'u')); return w >= 1 && w <= 5 && feriadosBR_(Number(ymd.slice(0, 4))).indexOf(ymd) < 0; }
/** Semana anterior a "ref": segunda a domingo (yyyy-MM-dd). */
function relSemPeriodo_(ref) {
  const r = ref || new Date(), w = Number(Utilities.formatDate(r, CFG.TZ, 'u'));
  const seg = new Date(r.getTime() - (w - 1 + 7) * 86400000), dom = new Date(seg.getTime() + 6 * 86400000);
  return { ini: Utilities.formatDate(seg, CFG.TZ, 'yyyy-MM-dd'), fim: Utilities.formatDate(dom, CFG.TZ, 'yyyy-MM-dd') };
}
function relSemDados_(ini, fim) {
  const ss = SpreadsheetApp.getActive(), reg = ss.getSheetByName(CFG.ABA_REG), pl = leadsDaPlanilha_();
  const dt = x => x instanceof Date ? Utilities.formatDate(x, CFG.TZ, 'yyyy-MM-dd') : (() => { const m = String(x || '').match(/^(\d{2})\/(\d{2})\/(\d{4})/); return m ? `${m[3]}-${m[2]}-${m[1]}` : String(x || '').slice(0, 10); })();
  const fa = ss.getSheetByName(ABA_FUNIL), fn = fa ? fa.getLastRow() : 0, foto = fn > 1 ? fa.getRange(2, 1, fn - 1, 9).getValues().filter(r => r[0]) : [];
  const F = {}, porTel = {}; foto.forEach(f => { F[String(f[0])] = f; const m = String(f[1] || '').match(/\(\d{2}\)\s*[\d-]{8,10}/); const k = m ? telChave_(m[0]) : ''; if (k) (porTel[k] = porTel[k] || []).push(f); });
  const cls = {}, pm = ss.getSheetByName(ABA_PERD_MOT); if (pm && pm.getLastRow() > 1) pm.getRange(2, 1, pm.getLastRow() - 1, 8).getValues().forEach(r => { cls[String(r[0])] = String(r[7] || '').trim().charAt(0); });
  const st = f => { const e = semAcento_(String(f[3] || '')), sit = String(f[6] || '');
    if (/outra\s*promotoria/.test(e)) return 'OP';
    if (/implant|pos.?venda/.test(e)) return '6';
    if (/perdid/i.test(sit)) { if (/sem\s*retorno/.test(e)) return '1'; if (/sem\s*interesse/.test(e)) return '2'; if (/fora\s*de\s*preco|preco\s*ou\s*regiao/.test(e)) return '3'; const c = cls[String(f[0])]; return /[123]/.test(c) ? c : '1'; }
    if (/em\s*contrato|stand\s*-?\s*by/.test(e) || /ganh/i.test(sit)) return '5';
    if (/qualific|negocia|follow|aguardando\s*doc/.test(e)) return '4';
    return '1'; };
  const rank = { '1': 1, '2': 2, '3': 3, '4': 4, '5': 5, '6': 6, 'OP': 7 }, linhas = [], vistos = {};
  lerRegistros_(reg).forEach(r => {
    if (r[3] !== 'Verdadeiro') return; const d = dt(r[1]); if (!d || d < ini || d > fim || !relSemDiaUtil_(d)) return;
    const id = String(r[0]); if (vistos[id]) return; vistos[id] = 1;
    const L = pl[id] || {}, k = telChave_(L.tel || L.telFmt || r[2]), cards = (porTel[k] || []).slice(); if (F[String(r[7])] && cards.indexOf(F[String(r[7])]) < 0) cards.push(F[String(r[7])]);
    let best = null; cards.forEach(c => { const s = st(c); if (!best || rank[s] > rank[best.s]) best = { s, c }; });
    const s = best ? best.s : '1', vid = (L.ficha || []).find(x => x[0] === 'Vidas');
    linhas.push([id, L.recebido instanceof Date ? Utilities.formatDate(L.recebido, CFG.TZ, 'dd/MM/yyyy HH:mm') : String(L.recebido || d.split('-').reverse().join('/')), String(L.nome || ''), String(L.telFmt || r[2] || ''),
      String(L.cidade || ''), L.pj ? 'PJ' : 'PF', vid ? vid[1] : '', best ? (nomeVendedora_(String(best.c[4] || '')) || String(best.c[4] || '')) : String(r[8] || ''), s === 'OP' ? '—' : s, REL_SEM_DESC[s], s]);
  });
  linhas.sort((a, b) => String(a[0]).localeCompare(String(b[0])));
  return linhas;
}
function relSemXlsx_(linhas, ini, fim, nome) {
  const ssT = SpreadsheetApp.create(nome), cont = {}; linhas.forEach(l => { cont[l[10]] = (cont[l[10]] || 0) + 1; });
  const r = ssT.getSheets()[0]; r.setName('Resumo');
  const fd = x => x.split('-').reverse().join('/');
  const res = [['Retorno dos leads com a qualificação — leads recebidos de ' + fd(ini) + ' a ' + fd(fim) + ' (segunda a sexta, sem feriados)', '', ''], ['Status na data do envio: ' + Utilities.formatDate(new Date(), CFG.TZ, 'dd/MM/yyyy'), '', ''], ['', '', ''], ['Nº', 'Status', 'Leads']];
  ['1', '2', '3', '4', '5', '6', 'OP'].forEach(k => res.push([k === 'OP' ? '—' : k, REL_SEM_DESC[k], cont[k] || 0])); res.push(['', 'TOTAL', linhas.length]);
  r.getRange(1, 1, res.length, 3).setValues(res); r.getRange(1, 1).setFontWeight('bold').setFontSize(12); r.getRange(4, 1, 1, 3).setBackground('#1F3864').setFontColor('#FFFFFF').setFontWeight('bold'); r.getRange(res.length, 1, 1, 3).setFontWeight('bold');
  r.setColumnWidth(1, 50); r.setColumnWidth(2, 300); r.setColumnWidth(3, 80);
  const l = ssT.insertSheet('Leads'), cab = ['ID do lead', 'Recebido em', 'Nome', 'Telefone', 'Cidade/UF', 'PF/PJ', 'Vidas', 'Vendedor(a)', 'Status (nº)', 'Status'];
  l.getRange(1, 1, 1, cab.length).setValues([cab]).setBackground('#1F3864').setFontColor('#FFFFFF').setFontWeight('bold'); l.setFrozenRows(1);
  if (linhas.length) { l.getRange(2, 4, linhas.length, 1).setNumberFormat('@'); l.getRange(2, 1, linhas.length, cab.length).setValues(linhas.map(x => x.slice(0, 10))); }
  [90, 120, 220, 130, 170, 60, 60, 200, 80, 260].forEach((w, i) => l.setColumnWidth(i + 1, w));
  SpreadsheetApp.flush();
  const blob = UrlFetchApp.fetch('https://docs.google.com/spreadsheets/d/' + ssT.getId() + '/export?format=xlsx', { headers: { Authorization: 'Bearer ' + ScriptApp.getOAuthToken() }, muteHttpExceptions: true }).getBlob().setName(nome + '.xlsx');
  try { DriveApp.getFileById(ssT.getId()).setTrashed(true); } catch (e) {}
  return { blob, cont };
}
function relSemEnviar_(teste, ref) {
  const P = relSemPeriodo_(ref), linhas = relSemDados_(P.ini, P.fim), fd = x => x.split('-').reverse().join('/');
  const nome = 'Retorno dos leads Hapvida ' + fd(P.ini).slice(0, 5).replace('/', '-') + ' a ' + fd(P.fim).slice(0, 5).replace('/', '-');
  const { blob, cont } = relSemXlsx_(linhas, P.ini, P.fim, nome);
  const dias = []; for (let t = new Date(P.ini + 'T12:00:00-03:00').getTime(); t <= new Date(P.fim + 'T12:00:00-03:00').getTime(); t += 86400000) { const y = Utilities.formatDate(new Date(t), CFG.TZ, 'yyyy-MM-dd'); if (relSemDiaUtil_(y)) dias.push(y); }
  const fer = feriadosBR_(Number(P.ini.slice(0, 4))).concat(feriadosBR_(Number(P.fim.slice(0, 4)))).filter(y => y >= P.ini && y <= P.fim && Number(Utilities.formatDate(new Date(y + 'T12:00:00-03:00'), CFG.TZ, 'u')) <= 5);
  const linhaSt = k => `<tr><td style="padding:6px 8px;border-bottom:1px solid #eee;text-align:center;font-weight:bold;">${k === 'OP' ? '—' : k}</td><td style="padding:6px 8px;border-bottom:1px solid #eee;"><b>${REL_SEM_DESC[k]}</b><br><span style="color:#555;font-size:12px;">${REL_SEM_EXPL[k]}</span></td><td style="padding:6px 8px;border-bottom:1px solid #eee;text-align:right;font-weight:bold;">${cont[k] || 0}</td><td style="padding:6px 8px;border-bottom:1px solid #eee;text-align:right;color:#555;">${linhas.length ? Math.round((cont[k] || 0) / linhas.length * 1000) / 10 : 0}%</td></tr>`;
  const html = `<!DOCTYPE html><html><body style="margin:0;background:#F3F4F6;font-family:Arial,sans-serif;"><div style="max-width:680px;margin:0 auto;padding:20px 12px;"><div style="background:#fff;border-radius:10px;padding:22px;">
    <div style="font-size:11px;letter-spacing:2px;color:#6B7280;">W3G · OPTAS · LEADS HAPVIDA</div>
    <h2 style="margin:6px 0 4px 0;color:#111;">Retorno semanal dos leads</h2>
    <p style="font-size:13px;color:#333;line-height:1.6;margin:0 0 12px 0;">Olá! Segue o retorno dos <b>${linhas.length} leads</b> recebidos de <b>${fd(P.ini)} a ${fd(P.fim)}</b>, considerando apenas os dias úteis (segunda a sexta${fer.length ? ', sem o(s) feriado(s) ' + fer.map(y => fd(y).slice(0, 5)).join(', ') : ''}), com a qualificação de cada um na data deste envio. A planilha completa, lead a lead, vai em anexo.</p>
    <table style="width:100%;border-collapse:collapse;font-size:13px;"><tr style="background:#1F3864;color:#fff;"><th style="padding:6px 8px;">Nº</th><th style="padding:6px 8px;text-align:left;">Status — o que significa</th><th style="padding:6px 8px;text-align:right;">Leads</th><th style="padding:6px 8px;text-align:right;">%</th></tr>
    ${['1', '2', '3', '4', '5', '6', 'OP'].map(linhaSt).join('')}<tr><td></td><td style="padding:6px 8px;font-weight:bold;">TOTAL</td><td style="padding:6px 8px;text-align:right;font-weight:bold;">${linhas.length}</td><td></td></tr></table>
    <p style="font-size:12px;color:#555;line-height:1.6;margin:14px 0 0 0;"><b>Como ler a planilha:</b> aba <b>Resumo</b> com o total por status e aba <b>Leads</b> com cada lead (ID, data de recebimento, nome, telefone, cidade/UF, PF/PJ, vidas, vendedor(a) e status). Quando o mesmo cliente tem mais de um atendimento, vale o status mais avançado. Dias úteis da semana: ${dias.map(y => fd(y).slice(0, 5)).join(', ') || '—'}.</p>
    </div></div></body></html>`;
  const para = teste ? destinatarios_('EMAIL_ERRO') : destinatarios_('EMAIL_SEMANAL_HAPVIDA');
  const msg = { to: para, subject: `${teste ? '[TESTE] ' : ''}📋 Retorno semanal dos leads — ${fd(P.ini).slice(0, 5)} a ${fd(P.fim).slice(0, 5)}`, htmlBody: html, name: 'W3G · Leads Hapvida', attachments: [blob] };
  MailApp.sendEmail(msg);
  try { logEmail_(para, '', msg.subject, '✅ enviado (com a planilha anexa)', MailApp.getRemainingDailyQuota()); } catch (e) {}
  return { leads: linhas.length, cont, periodo: P };
}
/** Toda segunda a partir das 8h, 1x por semana, só pela conta que envia os e-mails. */
function relSemanalVerificar_() {
  if (CFG.RELATORIO_SEMANAL_LIGADO === false) return;
  const agora = new Date(); if (Utilities.formatDate(agora, CFG.TZ, 'u') !== '1' || Utilities.formatDate(agora, CFG.TZ, 'HH') < '08') return;
  if (CFG.CONTA_EMAIL && contaAtual_() !== String(CFG.CONTA_EMAIL).toLowerCase()) return;
  const props = PropertiesService.getScriptProperties(), chave = relSemPeriodo_(agora).ini;
  if (props.getProperty('REL_SEMANAL_ULTIMO') === chave) return;
  props.setProperty('REL_SEMANAL_ULTIMO', chave);   // marca antes: se a rodada cortar, não manda 2x
  try { const r = relSemEnviar_(false, agora); props.setProperty('REL_SEMANAL_RESUMO', `${Utilities.formatDate(new Date(), CFG.TZ, 'dd/MM HH:mm')}: enviado (${r.leads} leads de ${r.periodo.ini.split('-').reverse().join('/')} a ${r.periodo.fim.split('-').reverse().join('/')})`); }
  catch (e) { props.deleteProperty('REL_SEMANAL_ULTIMO'); props.setProperty('REL_SEMANAL_RESUMO', 'erro: ' + String(e.message || e).slice(0, 150) + ' — tenta de novo na próxima rodada'); throw e; }
}
function relSemanalTesteMenu() { const ui = SpreadsheetApp.getUi(); try { const r = relSemEnviar_(true); ui.alert(`✅ Teste enviado só para você: ${r.leads} leads de ${r.periodo.ini.split('-').reverse().join('/')} a ${r.periodo.fim.split('-').reverse().join('/')}.`); } catch (e) { ui.alert('❌ ' + e.message); } }
function relSemanalAgoraMenu() { const ui = SpreadsheetApp.getUi(); if (ui.alert('Enviar agora para Ettore, Jhon e Kalyl o retorno dos leads da semana passada?', ui.ButtonSet.YES_NO) !== ui.Button.YES) return;
  try { const r = relSemEnviar_(false); PropertiesService.getScriptProperties().setProperty('REL_SEMANAL_ULTIMO', r.periodo.ini); ui.alert(`✅ Enviado: ${r.leads} leads.`); } catch (e) { ui.alert('❌ ' + e.message); } }

function silencio_(d) {
  const h = Number(Utilities.formatDate(d || new Date(), CFG.TZ, 'HH'));
  return CFG.SILENCIO_INICIO > CFG.SILENCIO_FIM ? (h >= CFG.SILENCIO_INICIO || h < CFG.SILENCIO_FIM) : (h >= CFG.SILENCIO_INICIO && h < CFG.SILENCIO_FIM);
}

/** Janela do aviso: 10 min em conta Workspace; 30 min em conta com limite de ~100 e-mails/dia. */
function janelaAviso_() {
  return PropertiesService.getScriptProperties().getProperty('CONTA_LIMITADA') === 'S' ? CFG.JANELA_AVISO_ECONOMICA_MIN : CFG.JANELA_AVISO_MIN;
}

function criarGatilhos_() {
  const existentes = ScriptApp.getProjectTriggers().map(t => t.getHandlerFunction());
  if (!existentes.includes('rodar')) ScriptApp.newTrigger('rodar').timeBased().everyMinutes(CFG.INTERVALO_MIN).create();
  // v207: o gatilho rápido do WhatsApp era criado de novo a cada hora (chegou a 8). Agora: cria só se faltar e apaga os repetidos (fica 1).
  let wr = 0; ScriptApp.getProjectTriggers().forEach(t => { if (t.getHandlerFunction() === 'wppRapido_') { wr++; if (wr > 1) try { ScriptApp.deleteTrigger(t); } catch (e) {} } });
  if (!wr) ScriptApp.newTrigger('wppRapido_').timeBased().everyMinutes(1).create();
  if (!existentes.includes('auditoriaDiaria')) ScriptApp.newTrigger('auditoriaDiaria').timeBased().atHour(CFG.HORA_AUDITORIA).nearMinute(0).everyDays(1).inTimezone(CFG.TZ).create();
  if (!existentes.includes('auditoriaPeriodica')) ScriptApp.newTrigger('auditoriaPeriodica').timeBased().everyHours(CFG.AUDITORIA_INTERVALO_H).create();
}

/** A cada 3h: mesma auditoria (sem a conferência pesada do PipeRun). Só manda e-mail se achar problema. */
function auditoriaPeriodica() {
  const h = Number(Utilities.formatDate(new Date(), CFG.TZ, 'HH'));
  if (h === CFG.HORA_AUDITORIA || h === CFG.HORA_AUDITORIA - 1) return;   // perto das 6h quem roda é a auditoria diária
  return auditoriaDiaria('periodica');
}

function desinstalar() {
  ScriptApp.getProjectTriggers().forEach(t => ScriptApp.deleteTrigger(t));
  Logger.log('Automação desligada.');
}

// ===================== AUDITORIA DIÁRIA =====================

/**
 * Roda todo dia ~6h (gatilho próprio, independente da rodada de 5 min).
 * Cada ponto encontrado vira { titulo, detalhe, corrigido, acao }.
 * Corrige sozinha só o que é seguro; nunca apaga linha da equipe.
 */
function auditoriaDiaria(modo) {
  const manual = modo === true;                       // menu "Rodar auditoria agora"
  const periodica = modo === 'periodica';             // a cada 3h (o gatilho das 6h passa um objeto de evento)
  const props = PropertiesService.getScriptProperties();
  const problemas = [];
  const add = (titulo, detalhe, corrigido, acao) => problemas.push({ titulo, detalhe, corrigido: !!corrigido, acao: acao || '' });
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(120000)) {
    add('Auditoria não conseguiu rodar', 'A automação ficou ocupada por mais de 2 minutos.', false, 'Normalmente se resolve sozinho; se repetir amanhã, me avise.');
    return finalizarAuditoria_(problemas, manual, periodica);
  }
  CFG.TEMPO_MAX_BUSCA_SEG = 90;     // auditoria faz várias etapas: busca mais curta p/ caber nos 6 min do Google
  try {
    const ss = SpreadsheetApp.getActive();
    const agora = Date.now();

    // 1. Credenciais
    if (!props.getProperty('PLANIUM_USUARIO') || !props.getProperty('PLANIUM_SENHA')) {
      add('Login do Planium não configurado', 'Sem login/senha a automação não consegue buscar leads.', false, 'Menu ⚙️ Leads GNDI → 1. Configurar acesso.');
      return finalizarAuditoria_(problemas, manual, periodica);
    }

    // 2. Gatilhos (rodada de 5 min e a própria auditoria)
    const gat = ScriptApp.getProjectTriggers().map(t => t.getHandlerFunction());
    const faltando = ['rodar', 'auditoriaDiaria', 'auditoriaPeriodica'].filter(g => !gat.includes(g));
    if (faltando.length) {
      try { criarGatilhos_(); add('Agendamento desligado', 'Gatilho(s) ausente(s): ' + faltando.join(', ') + '.', true, 'Recriado automaticamente.'); }
      catch (e) { add('Agendamento desligado', 'Gatilho(s) ausente(s): ' + faltando.join(', ') + '. Erro ao recriar: ' + e.message, false, 'Menu ⚙️ Leads GNDI → 3. Instalar automação.'); }
    }

    // 3. Login no portal
    try { obterToken_(true); }
    catch (e) {
      add('Login no Planium falhou', e.message, false,
        /recusado/i.test(e.message) ? 'A senha pode ter mudado: Menu ⚙️ Leads GNDI → 1. Configurar acesso.' : 'Portal pode estar fora do ar; a automação tenta de novo a cada 5 min.');
      return finalizarAuditoria_(problemas, manual, periodica);
    }

    // 4. Rodadas de 5 min funcionando?
    const ultOk = Number(props.getProperty('ULTIMA_RODADA_OK') || 0);
    if (agora - ultOk > 30 * 60000) {
      const quando = ultOk ? Utilities.formatDate(new Date(ultOk), CFG.TZ, "dd/MM 'às' HH:mm") : 'nunca';
      const msg = props.getProperty('ULTIMO_ERRO_MSG') || 'sem detalhe';
      try { sincronizar_(true); props.setProperty('ULTIMA_RODADA_OK', String(Date.now()));
        add('Atualização da planilha estava parada', `Última rodada OK: ${quando}. Último erro: ${msg}`, true, 'Sincronização refeita agora com sucesso.'); }
      catch (e) { add('Atualização da planilha está parada', `Última rodada OK: ${quando}. Erro atual: ${e.message}`, false, 'Me envie esta mensagem para eu ajustar.'); }
    }

    // 5. Aba de memória
    const reg = ss.getSheetByName(CFG.ABA_REG);
    if (!reg) {
      add('Aba "_registros" foi apagada', 'É a memória da automação. Sem ela, os leads seriam reimportados em duplicidade.', false,
        'Restaure pelo histórico de versões (Arquivo → Histórico de versões) e me avise. A automação NÃO foi alterada para não duplicar leads.');
      return finalizarAuditoria_(problemas, manual, periodica);
    }
    if (!reg.isSheetHidden()) { reg.hideSheet(); add('Aba "_registros" estava visível', 'Alguém reexibiu a aba de memória.', true, 'Ocultada de novo.'); }

    // 6. Portal × planilha: todo lead das últimas 48h do portal precisa estar registrado
    const regIds = {}; lerRegistros_(reg).forEach(r => { regIds[String(r[0])] = 1; });
    const portal48 = buscarRecentes_(obterToken_(false), agora - 48 * 3600000);
    const ausentes = portal48.filter(l => !regIds[String(l.id)]);
    if (ausentes.length) {
      try {
        sincronizar_(true, ausentes);              // os de até 12h também geram aviso para a equipe
        const regIds2 = {}; lerRegistros_(ss.getSheetByName(CFG.ABA_REG)).forEach(r => { regIds2[String(r[0])] = 1; });
        const aindaFaltam = ausentes.filter(l => !regIds2[String(l.id)]);
        // lead criado nos últimos 20 min ainda não passou por uma rodada (a cada 5 min): é captura normal, não falha
        const atrasados = ausentes.filter(l => agora - new Date(l.createdAt).getTime() > 20 * 60000);
        if (atrasados.length || aindaFaltam.length)
          add('Leads do portal que não estavam na planilha', `${atrasados.length || ausentes.length} lead(s) das últimas 48h não tinham sido capturados (IDs: ${(atrasados.length ? atrasados : ausentes).slice(0, 10).map(l => l.id).join(', ')}).`,
            !aindaFaltam.length, aindaFaltam.length ? `${aindaFaltam.length} ainda faltando — me avise.` : 'Importados agora para a planilha (os das últimas 12h também foram avisados à equipe).');
      } catch (e) { add('Leads do portal que não estavam na planilha', `${ausentes.length} lead(s) ausentes. Erro ao importar: ${e.message}`, false, 'Me envie esta mensagem.'); }
    }

    // 7. Abas de mês: cabeçalho, duplicados e linhas apagadas
    const telsPlanilha = {};
    abasMes_().forEach(aba => {
      const mapa = mapaColunas_(aba);
      const faltam = COLUNAS.filter(n => !mapa[n]);
      if (faltam.length) add(`Colunas renomeadas/apagadas em "${aba.getName()}"`, 'Não encontrei: ' + faltam.join(', ') + '. Esses dados deixam de ser preenchidos.', false, 'Volte o nome original da coluna no cabeçalho (linha 1).');
      const col = mapa['Telefone']; const ult = aba.getLastRow();
      if (!col || ult < 2) return;
      const vistosAba = {};
      const dups = [];
      aba.getRange(2, col, ult - 1, 1).getValues().forEach((r, i) => {
        const t = soNumeros_(r[0]); if (!t) return;
        if (vistosAba[t] || telsPlanilha[t]) dups.push(i + 2);
        vistosAba[t] = 1; telsPlanilha[t] = aba.getName();
      });
      if (dups.length) add(`Telefone duplicado em "${aba.getName()}"`, `Linhas: ${dups.slice(0, 15).join(', ')}${dups.length > 15 ? '…' : ''}.`, false,
        'Não apaguei para não perder anotações da equipe. Confira e apague a linha repetida manualmente.');
    });
    const seteDias = agora - 7 * 86400000;
    const apagadas = lerRegistros_(reg).filter(r => r[3] === 'Verdadeiro' && new Date(r[1]).getTime() >= seteDias && r[2] && !telsPlanilha[soNumeros_(r[2])]);
    if (apagadas.length) add('Leads apagados da planilha', `${apagadas.length} lead(s) dos últimos 7 dias estão registrados mas não aparecem em nenhuma aba (IDs: ${apagadas.slice(0, 10).map(r => r[0]).join(', ')}${apagadas.length > 10 ? '…' : ''}).`, false,
      'Se foi intencional, ignore. Se não, restaure pelo histórico de versões da planilha.');

    // 8. Avisos de lead novo travados na fila
    const pend = lerPendentes_();
    const ultAviso = Number(props.getProperty('ULTIMO_AVISO_TS') || 0);
    const loteMadrugada = Number(Utilities.formatDate(new Date(), CFG.TZ, 'HHmm')) < CFG.SILENCIO_FIM * 100 + 40;   // até 6h40: fila da madrugada é normal
    if (pend.length && !silencio_() && loteMadrugada) {
      const ok = enviarAviso_(pend.map(d => ({ dados: d })), ss.getUrl(), false, null, new Date());   // lote das 6h (esperado, não é problema)
      if (ok) { salvarPendentes_([]); props.setProperty('ULTIMO_AVISO_TS', String(Date.now())); }
    } else if (pend.length && !silencio_() && agora - ultAviso > 30 * 60000) {
      const ok = enviarAviso_(pend.map(d => ({ dados: d })), ss.getUrl(), false, null, new Date());
      if (ok) { salvarPendentes_([]); props.setProperty('ULTIMO_AVISO_TS', String(Date.now())); }
      add('Avisos de lead novo não enviados', `${pend.length} lead(s) aguardavam na fila há mais de 30 min.`, ok, ok ? 'Aviso enviado agora.' : 'Cota de e-mail do Google esgotada; sai assim que a cota renovar.');
    }

    // 9. Relatórios atrasados
    const anteontem = diaStr_(addDias_(hojeStr_(), -2));
    const ultRel = props.getProperty('RELATORIO_ULTIMO_DIA') || '';
    if (ultRel && ultRel < anteontem) {
      const ok = enviarRelatorio_(addDias_(hojeStr_(), -2), false);
      if (ok) props.setProperty('RELATORIO_ULTIMO_DIA', anteontem);
      add('Relatório diário atrasado', `Último relatório enviado: ${ultRel.split('-').reverse().join('/')}.`, ok, ok ? `Relatório de ${anteontem.split('-').reverse().join('/')} enviado agora; o de ontem sai às 7h.` : 'Não consegui enviar (cota de e-mail).');
    }
    // 9a. e-mails das 7h do funil (completo, pendências do Valdecir e desempenho interno): depois das 8h já deveriam ter saído
    if (props.getProperty('FUNIL_INICIO') && Utilities.formatDate(new Date(), CFG.TZ, 'HH:mm') >= '08:00') {
      const ontemF = diaStr_(addDias_(hojeStr_(), -1));
      const falta = [['RELATORIO_FUNIL_ULTIMO_DIA', 'Movimentações do funil'], ['RELATORIO_COBRANCA_ULTIMO_DIA', 'Pendências da equipe (Valdecir)'], ['RELATORIO_INTERNO_ULTIMO_DIA', 'Desempenho da equipe (interno)']]
        .filter(([k]) => props.getProperty(k) !== ontemF).map(([, n]) => n);
      if (falta.length && Number(props.getProperty('FUNIL_INICIO')) < new Date(ontemF + 'T23:59:59-03:00').getTime()) {
        let ok = true; try { verificarRelatorioFunil_(); } catch (e) { ok = false; }
        const ainda = [['RELATORIO_FUNIL_ULTIMO_DIA', 'Movimentações do funil'], ['RELATORIO_COBRANCA_ULTIMO_DIA', 'Pendências da equipe (Valdecir)'], ['RELATORIO_INTERNO_ULTIMO_DIA', 'Desempenho da equipe (interno)']]
          .filter(([k]) => props.getProperty(k) !== ontemF).map(([, n]) => n);
        add('E-mail das 7h não saiu', `Não tinham saído: ${falta.join(', ')}.`, ok && !ainda.length, ainda.length ? `Ainda não saiu: ${ainda.join(', ')} — provavelmente cota de e-mail; tenta de novo na próxima rodada.` : 'Enviado agora.');
      }
    }
    const iniMes = meioDia_(Utilities.formatDate(new Date(), CFG.TZ, 'yyyy-MM-01'));
    const mesAnterior = diaStr_(addDias_(iniMes, -1)).slice(0, 7);
    const ultMes = props.getProperty('RELATORIO_ULTIMO_MES') || '';
    if (ultMes && ultMes < mesAnterior && diaStr_(hojeStr_()).slice(8) !== '01') {
      const ok = enviarRelatorioMensal_(addDias_(iniMes, -1), false);
      if (ok) props.setProperty('RELATORIO_ULTIMO_MES', mesAnterior);
      add('Fechamento mensal não enviado', `Fechamento de ${nomeAbaMes_(addDias_(iniMes, -1))} estava pendente.`, ok, ok ? 'Enviado agora.' : 'Não consegui enviar (cota de e-mail).');
    }

    // 9a. Fila de distribuição
    const fila = resumoFila_();
    if (fila.diferenca > 1) add('Fila de distribuição desequilibrada', 'Leads distribuídos pela fila: ' + CFG.VENDEDORAS.map(v => `${v} ${fila.porVendedora[v]}`).join(', ') + '.', false, 'Não deveria acontecer; me envie esta mensagem.');
    if (fila.apagadas.length) add('Vendedora apagada na planilha', `${fila.apagadas.length} lead(s) já distribuídos pela fila estão com a coluna Vendedora vazia: ` +
      fila.apagadas.slice(0, 8).map(a => `${a.nome || 'ID ' + a.id} (fila indicou ${a.fila})`).join('; ') + (fila.apagadas.length > 8 ? '…' : '') + '.', false,
      'A fila não redistribui (seria injusto com as outras). Preencha a vendedora de novo na planilha.');
    if (fila.semVendedora > 0) {
      try { distribuirFila_(); const f2 = resumoFila_();
        add('Leads sem vendedora', `${fila.semVendedora} lead(s) estavam sem vendedora.`, f2.semVendedora === 0, f2.semVendedora ? `${f2.semVendedora} ainda sem vendedora — me avise.` : 'Distribuídos agora pela fila.'); }
      catch (e) { add('Leads sem vendedora', `${fila.semVendedora} lead(s) sem vendedora. Erro: ${e.message}`, false, 'Me envie esta mensagem.'); }
    }

    // 9b. PipeRun
    if (props.getProperty('PIPERUN_TOKEN')) {
      const errTs = Number(props.getProperty('PIPERUN_ERRO_TS') || 0);
      const err = props.getProperty('PIPERUN_ERRO');
      const pend = pipeRunPendentes_();
      if (err && agora - errTs < 3 * 3600000)
        add('Envio ao PipeRun com erro', err, false, /401|403|token/i.test(err) ? 'O token do PipeRun pode ter mudado: ⚙️ Leads GNDI → PipeRun: configurar.' : 'Tenta de novo a cada 5 min; se persistir, me envie esta mensagem.');
      else if (pend.leads > 0 && pend.maisAntigoMin > 60)
        add('Leads aguardando envio ao PipeRun', `${pend.leads} lead(s) ainda não estão no PipeRun (o mais antigo há ${Math.round(pend.maisAntigoMin / 60)}h).`, false, 'Normalmente sobem sozinhos nas próximas rodadas; se persistir, me avise.');
      if (pend.semVendedoraMapeada.length)
        add('Vendedora sem usuário no PipeRun', 'Não encontrei no PipeRun: ' + pend.semVendedoraMapeada.join(', ') + '.', false, 'Confira se a vendedora tem usuário ativo no PipeRun com esse nome e rode ⚙️ Leads GNDI → PipeRun: configurar.');
      (CFG.UNIDADES || []).forEach(u => { const k = chaveFunil_(u); if (!k) return;
        let fu = null; try { fu = funilUnidade_(props, u); } catch (e) {}
        if (fu && !fu.proprio) add(`Funil da ${u.nome} não encontrado no PipeRun`, `Os cards do time ${u.nome} estão nascendo no funil principal.`, false, `Escolha o funil: ⚙️ Leads GNDI → Equipes: escolher o funil no PipeRun.`);
        if (!emailGestor_(u)) add(`Gestor(a) da ${u.nome} sem e-mail`, `Avisos, pendências e DS do time ${u.nome} não estão indo para ninguém do time (a DS vai para você).`, false, '⚙️ Leads GNDI → Equipes: e-mail do(a) gestor(a).');
      });
      let orig = 0; try { orig = garantirOrigemHapvida_(props); } catch (e) {}
      const fotoTs = Number(props.getProperty('FUNIL_ULTIMA_FOTO') || 0);
      if (props.getProperty('PIPERUN_PIPELINE') && agora - fotoTs > 30 * 60000)
        add('Monitor do funil parado', fotoTs ? `Última foto do funil em ${Utilities.formatDate(new Date(fotoTs), CFG.TZ, 'dd/MM HH:mm')}.` + (props.getProperty('FUNIL_ERRO') ? ' Erro: ' + props.getProperty('FUNIL_ERRO') : '') : 'O funil ainda não foi lido nenhuma vez.' + (props.getProperty('FUNIL_ERRO') ? ' Erro: ' + props.getProperty('FUNIL_ERRO') : ''), false, 'As movimentações do relatório das 7h podem ficar incompletas. Me envie esta mensagem.');
      if (orig && !periodica) {
        try {
          const c = conferirPipeRun_(true, 120);
          const faltam = c.semOrigem.length - c.corrigidas;
          if (c.semOrigem.length) add('Oportunidades sem a origem ' + (props.getProperty('PIPERUN_ORIGEM_NOME') || CFG.PIPERUN_PROJETO), `${c.semOrigem.length} estavam sem a origem no PipeRun.`, faltam === 0, faltam === 0 ? 'Corrigido automaticamente.' : `${faltam} não puderam ser corrigidas; tenta de novo amanhã.`);
          if (c.naoEncontradas.length) add('Oportunidades não encontradas no PipeRun', `${c.naoEncontradas.length} oportunidade(s) criadas pela automação não existem mais no PipeRun (IDs ${c.naoEncontradas.slice(0, 10).join(', ')}).`, false, 'Provavelmente foram apagadas no PipeRun. Se foi engano, me avise.');
          if (c.donoDiferente.length) add('Responsável diferente entre planilha e PipeRun', c.donoDiferente.slice(0, 10).join('; ') + (c.donoDiferente.length > 10 ? ` … e mais ${c.donoDiferente.length - 10}` : ''), false, 'Alguém trocou a responsável direto no PipeRun. A planilha manda: troque lá ou na coluna Vendedora.');
        } catch (e) { add('Conferência do PipeRun falhou', e.message, false, 'Tenta de novo amanhã; se persistir, me envie esta mensagem.'); }
      }
      if (orig && periodica) {   // a conferência terminou depois das 6h: avisa o que achou no resto dos cards
        try { const c = JSON.parse(props.getProperty('PIPERUN_CONFERENCIA') || 'null');
          if (c && !c.incompleta && agora - c.ts < 4 * 3600000) {
            if (c.naoEncontradas) add('Oportunidades não encontradas no PipeRun', `${c.naoEncontradas} oportunidade(s) criadas pela automação não existem mais no PipeRun (ex.: ${(c.exNaoEnc || []).join(', ')}).`, false, 'Provavelmente foram apagadas no PipeRun. Se foi engano, me avise.');
            if (c.dono) add('Responsável diferente entre planilha e PipeRun', `${c.dono} oportunidade(s) com responsável diferente da coluna Vendedora.`, false, 'Alguém trocou a responsável direto no PipeRun. A planilha manda: troque lá ou na coluna Vendedora.');
          } } catch (e) {}
      }
      if (!orig)
        add('Origem "' + CFG.PIPERUN_PROJETO + '" não existe no PipeRun', 'As oportunidades estão entrando sem origem (o título continua com "' + CFG.PIPERUN_PROJETO + '").', false, 'Crie a origem "' + CFG.PIPERUN_PROJETO + '" no PipeRun (Configurações → Origens). A automação aplica sozinha nos novos e nos antigos.');
    }

    // 9c. Assistente de Vendas (valores dos orçamentos)
    if (props.getProperty('ASI_EMAIL')) {
      const okTs = Number(props.getProperty('ASI_OK_TS') || 0), aErr = props.getProperty('ASI_ERRO');
      if (aErr && Number(props.getProperty('ASI_ERRO_TS') || 0) > okTs && agora - okTs > 3 * 3600000)
        add('Assistente de Vendas fora', `Não consegui ler os orçamentos${okTs ? ' desde ' + Utilities.formatDate(new Date(okTs), CFG.TZ, 'dd/MM HH:mm') : ''}. Erro: ${aErr}`, false,
          /senha|login|credenciais/i.test(aErr) ? 'A senha do Assistente pode ter mudado: ⚙️ Leads GNDI → Assistente de Vendas: configurar acesso.' : 'Os valores dos cards ficam para depois; tenta de novo a cada 30 min. Se persistir, me envie esta mensagem.');
      else if (!aErr && okTs && agora - okTs > 3 * 3600000)
        add('Assistente de Vendas sem leitura', `A última leitura dos orçamentos foi em ${Utilities.formatDate(new Date(okTs), CFG.TZ, 'dd/MM HH:mm')} (deveria ser a cada 30 min).`, false, 'Valores dos cards e orçamentos do relatório podem estar desatualizados. Rode ⚙️ Leads GNDI → Assistente de Vendas: preencher valores agora; se der erro, me envie a mensagem.');
      if (okTs && !SpreadsheetApp.getActive().getSheetByName(ABA_ORC_HIST))
        add('Histórico de orçamentos ausente', `A aba oculta "${ABA_ORC_HIST}" não existe — o relatório das 7h sai sem orçamentos.`, false, 'Ela é recriada na próxima leitura (30 min). Se não voltar, me envie esta mensagem.');
    }

    // 9d. Escala programada (aba "Escala da fila")
    try {
      const abaE = SpreadsheetApp.getActive().getSheetByName(ABA_ESCALA);
      if (abaE && abaE.getLastRow() > 1) {
        const esc = lerEscala_(), validas = {}; esc.forEach(e => { validas[e.linha] = 1; });
        const brutas = abaE.getRange(2, 1, abaE.getLastRow() - 1, 3).getValues();
        const ruins = []; brutas.forEach((r, i) => { if ((r[0] !== '' || r[1] !== '' || String(r[2]).trim()) && !validas[i + 2]) ruins.push(i + 2); });
        if (ruins.length) add('Escala da fila com linha que não vale', `Linha(s) ${ruins.join(', ')} da aba "${ABA_ESCALA}" estão preenchidas mas não são aplicadas (data/hora inválida, fim antes do início ou vendedora com nome desconhecido).`, false,
          'Corrija a linha: Início e Fim no formato dd/mm/aaaa hh:mm e as vendedoras separadas por vírgula (ex.: Elaine, Kevelin).');
        const ord = esc.slice().sort((x, y) => x.ini - y.ini), sobre = [];
        for (let i = 1; i < ord.length; i++) if (ord[i].ini < ord[i - 1].fim) sobre.push(`linhas ${ord[i - 1].linha} e ${ord[i].linha}`);
        if (sobre.length) add('Escalas sobrepostas', `Períodos que se cruzam na aba "${ABA_ESCALA}": ${sobre.join('; ')}. No trecho em comum vale a linha de cima.`, false, 'Ajuste o Fim de uma ou o Início da outra para não se cruzarem.');
        const fora = [], recup = {}; (asiJson_(props.getProperty('RECUP_IDS') || '[]') || []).forEach(x => { recup[String(x)] = 1; });
        lerRegistros_(SpreadsheetApp.getActive().getSheetByName(CFG.ABA_REG)).forEach(r => {
          if (r[3] !== 'Verdadeiro' || !r[9] || recup[String(r[0])]) return;   // recuperado: foi para quem estava de plantão na hora da inclusão
          const e = escalaDe_(esc, r[1]); if (!e) return;
          if (String(r[10]) !== e.chave && String(r[10]) !== 'pj:' + e.chave) fora.push(`${r[0]} → ${String(r[9]).split(' ')[0]}`);
        });
        if (fora.length) add('Lead fora da escala programada', `${fora.length} lead(s) chegaram durante uma escala mas foram distribuídos por outra regra: ${fora.slice(0, 10).join('; ')}${fora.length > 10 ? ' …' : ''}.`, false,
          'Se não foi troca manual de propósito, ajuste a coluna Vendedora na aba do mês (o PipeRun acompanha) e me envie esta mensagem.');
      }
    } catch (e) { add('Conferência da escala falhou', e.message, false, 'Me envie esta mensagem.'); }

    // 9e. Ficha do lead nos cards novos
    try {
      const regA = SpreadsheetApp.getActive().getSheetByName(CFG.ABA_REG);
      if (props.getProperty('FICHA_V1') === '1' && regA && regA.getLastRow() > 1 && props.getProperty('PIPERUN_TOKEN')) {
        const rr = lerRegistros_(regA), ll = regA.getRange(2, 12, rr.length, 1).getValues();
        const sem = rr.filter((r, i) => r[3] === 'Verdadeiro' && r[7] && !String(ll[i][0] || '') && agora - new Date(r[1]).getTime() > 3600000);
        if (sem.length) add('Card sem a ficha do lead', `${sem.length} card(s) criados há mais de 1h ainda sem a nota "Ficha do lead" no PipeRun (oportunidades ${sem.slice(0, 8).map(r => r[7]).join(', ')}).`, false,
          'A automação tenta de novo a cada 5 min; se persistir, o PipeRun pode estar recusando notas — me envie esta mensagem.');
      }
    } catch (e) {}

    // 10. Cota de e-mail
    const cota = MailApp.getRemainingDailyQuota();
    if (cota < (props.getProperty('CONTA_LIMITADA') === 'S' ? 15 : 200)) add('Cota de e-mail do Google baixa', `Restam ${cota} envios hoje.`, false, 'Se acontecer todo dia, instale a automação numa conta Google Workspace (1.500/dia).');

    // 11. Histórico ainda importando há mais de 1 dia
    let est = {}; try { est = JSON.parse(props.getProperty('BUSCA_ESTADO') || '{}'); } catch (e) {}
    const incompletas = Object.keys(est).filter(k => !est[k].completa);
    const instalado = Number(props.getProperty('INSTALADO_EM') || 0);
    if (incompletas.length && instalado && agora - instalado > 86400000)
      add('Importação do histórico ainda não terminou', 'Listas pendentes: ' + incompletas.join(', ') + '.', false, 'Segue tentando sozinha a cada 5 min; se persistir amanhã, me avise.');

    props.setProperty('ULTIMA_AUDITORIA', String(Date.now()));
    try { gravarStatus_(); } catch (e) {}
  } catch (e) {
    add('Erro inesperado na auditoria', e.message, false, 'Me envie esta mensagem.');
  } finally {
    lock.releaseLock();
  }
  return finalizarAuditoria_(problemas, manual, periodica);
}

/** Busca no portal todos os leads criados a partir de "desde" (todas as listas). */
function buscarRecentes_(token, desde) {
  const out = [], vistos = {};
  CFG.ARQUIVADOS.forEach(arq => CFG.TIPOS.forEach(tipo => {
    for (let p = 1; p <= 60; p++) {
      let j;
      try { j = paginaLeads_(token, tipo, arq, p); } catch (e) { if (tipo === 'mql' && arq === '0') throw e; return; }
      if (j.instavel) { if (tipo === 'mql' && arq === '0') throw new Error('Planium instável durante a auditoria: ' + j.msg); return; }
      const lista = (j.data && j.data.data) || [];
      lista.forEach(l => { if (!vistos[l.id] && new Date(l.createdAt).getTime() >= desde) { vistos[l.id] = 1; out.push(l); } });
      if (!lista.length || !j.data.meta.hasNextPage || lista.every(l => new Date(l.createdAt).getTime() < desde)) return;
    }
  }));
  return out;
}

function finalizarAuditoria_(problemas, manual, periodica) {
  const corrigidos = problemas.filter(p => p.corrigido).length;
  const pendentes = problemas.length - corrigidos;
  let enviar = manual || (!periodica && (problemas.length || CFG.AUDITORIA_AVISAR_SEMPRE));
  if (periodica && silencio_()) { return { problemas, corrigidos }; }   // 23h–6h: corrige o que der, sem e-mail (a auditoria das 6h relata)
  if (periodica && problemas.length) {
    // não repete o mesmo aviso a cada 3h: mesmo(s) problema(s) pendente(s) já avisado(s) nas últimas 12h → silêncio
    const props = PropertiesService.getScriptProperties();
    const assinatura = problemas.filter(p => !p.corrigido).map(p => p.titulo).sort().join('|');
    let ult = {}; try { ult = JSON.parse(props.getProperty('AUDITORIA_3H_ULTIMO') || '{}'); } catch (e) {}
    enviar = !(assinatura && ult.sig === assinatura && Date.now() - Number(ult.ts || 0) < 12 * 3600000);
    if (enviar && assinatura) props.setProperty('AUDITORIA_3H_ULTIMO', JSON.stringify({ sig: assinatura, ts: Date.now() }));
  }
  if (enviar) {
    const linhas = problemas.map(p => `
      <table width="100%" cellpadding="0" cellspacing="0" bgcolor="${p.corrigido ? '#F0FDF4' : '#FEF2F2'}" style="border:1px solid ${p.corrigido ? '#BBF7D0' : '#FECACA'};border-radius:8px;margin:0 0 12px 0;background-color:${p.corrigido ? '#F0FDF4' : '#FEF2F2'};">
        <tr><td style="padding:14px 16px;">
          <div style="font-size:12px;font-weight:bold;color:${p.corrigido ? '#059669' : '#DC2626'};letter-spacing:1px;">${p.corrigido ? '✅ CORRIGIDO AUTOMATICAMENTE' : '❌ NÃO CORRIGIDO — PRECISA DE ATENÇÃO'}</div>
          <div style="font-size:15px;font-weight:bold;color:#111;margin:6px 0 4px 0;">${esc_(p.titulo)}</div>
          <div style="font-size:13px;color:#444;line-height:1.5;">${esc_(p.detalhe)}</div>
          ${p.acao ? `<div style="font-size:13px;color:#111;margin-top:8px;"><b>${p.corrigido ? 'O que foi feito:' : 'O que fazer:'}</b> ${esc_(p.acao)}</div>` : ''}
        </td></tr>
      </table>`).join('');
    const titulo = !problemas.length ? 'Tudo funcionando' : pendentes ? 'Atenção necessária' : 'Problemas corrigidos';
    const html = layout_({
      rotulo: periodica ? 'W3G CONSULTORIA · AUDITORIA A CADA 3H' : 'W3G CONSULTORIA · AUDITORIA DIÁRIA',
      titulo: (!problemas.length ? '✅ ' : pendentes ? '⚠️ ' : '🛠️ ') + titulo,
      subtitulo: `Automação de leads Hapvida · ${Utilities.formatDate(new Date(), CFG.TZ, "dd/MM/yyyy 'às' HH:mm")}`,
      stats: [[problemas.length, 'ENCONTRADOS'], [corrigidos, 'CORRIGIDOS'], [pendentes, 'PENDENTES']],
      corpo: `<p style="font-size:15px;color:#444;line-height:1.6;margin-top:0;">Olá, Kalyl 👋<br><br>${!problemas.length
        ? 'A auditoria conferiu login, agendamentos, captura dos leads, planilha, avisos e relatórios. Nenhum problema encontrado.'
        : `A auditoria encontrou <b>${problemas.length}</b> ponto(s): <b>${corrigidos}</b> corrigido(s) automaticamente e <b>${pendentes}</b> que precisa(m) de atenção.`}</p>${linhas}`,
      botao: ['Abrir planilha de leads →', SpreadsheetApp.getActive().getUrl()],
      rodape: periodica ? 'Auditoria automática a cada 3h. Você só recebe este e-mail quando algo é encontrado.' : 'Auditoria automática diária (~6h), enviada todo dia. Nas auditorias a cada 3h você só recebe e-mail se algo for encontrado.',
    });
    const assunto = (manual ? '[MANUAL] ' : periodica ? '[3h] ' : '') + (!problemas.length ? '✅ Auditoria de leads: tudo OK'
      : pendentes ? `⚠️ Auditoria de leads: ${pendentes} problema(s) precisa(m) de atenção${corrigidos ? ` · ${corrigidos} corrigido(s)` : ''}`
      : `🛠️ Auditoria de leads: ${corrigidos} problema(s) encontrado(s) e corrigido(s)`);
    enviar_(destinatarios_('EMAIL_ERRO') || Session.getEffectiveUser().getEmail(), assunto, html);
  }
  return { problemas, corrigidos };
}


// ===================== CONTADOR DE CHAMADAS (cota UrlFetch do Google: 100 mil/dia no Workspace) =====================
// Só conta e avisa — não pausa nada. Ao passar de UF_ALERTA no dia, manda 1 e-mail para o Kalyl (hora de trocar de conta).
// v110: cada conta que roda a automação tem a SUA cota no Google → contador e freio separados por conta
// (a principal mantém as chaves antigas; outra conta, ex. a pessoal, usa chaves com sufixo próprio)
var __SUF = null;
function sufConta_() {
  if (__SUF !== null) return __SUF;
  let e = ''; try { e = String(Session.getEffectiveUser().getEmail() || '').toLowerCase(); } catch (x) {}
  return (__SUF = (!e || e === String(CFG.CONTA_PRINCIPAL || '').toLowerCase()) ? '' : '_' + e.replace(/[^a-z0-9]/g, '').slice(0, 24));
}
function contaPrincipal_() { return sufConta_() === ''; }
/** v162: revezamento entre as contas — qualquer conta com cota sobrando (sem freio/recusa e, se for de reforço, abaixo do teto de execução do dia)
 *  pode fazer as tarefas pesadas. Elas têm horário compartilhado (a próxima conta não repete) e a trava impede rodar duas ao mesmo tempo. */
function contaLivre_(props) { return !cotaEsgotada_(props) && (contaPrincipal_() || runtimeHoje_(props) < (CFG.REFORCO_MAX_MIN || 75) - 5); }
/** v162: registra as contas que rodam a automação (para o painel de Status). */
function contaRegistrar_(props) {
  try { const e = contaAtual_(); if (!e) return; const m = asiJson_(props.getProperty('CONTAS_AUTOMACAO') || '{}') || {};
    if (!m[e] || Date.now() - (m[e].ts || 0) > 10 * 60000) { m[e] = { ts: Date.now(), suf: sufConta_() }; props.setProperty('CONTAS_AUTOMACAO', JSON.stringify(m)); } } catch (e) {}
}
/** v162: esta conta está em economia/freio e outra conta (vista nos últimos 12 min) está folgada → cede a vez para ela. */
function outraContaMelhor_(props) {
  const m = asiJson_(props.getProperty('CONTAS_AUTOMACAO') || '{}') || {}, eu = contaAtual_(), corte = Utilities.formatDate(new Date(Date.now() - 24 * 3600000), CFG.TZ, 'yyyy-MM-dd HH'), lim = ufLimite_(props), dia = Utilities.formatDate(new Date(), CFG.TZ, 'yyyyMMdd');
  return Object.keys(m).some(e => { if (e === eu || Date.now() - (m[e].ts || 0) > 12 * 60000) return false;
    let h = {}; try { h = JSON.parse(props.getProperty('UF_HORAS' + m[e].suf) || '{}'); } catch (x) {}
    const n = Object.keys(h).filter(k => k > corte).reduce((a, k) => a + (Number(h[k]) || 0), 0), rt = Number(props.getProperty('RUNTIME' + m[e].suf + '_' + dia) || 0) / 60000;
    const cr = Number(props.getProperty('COTA_ESGOTADA_TS' + m[e].suf) || 0);
    return n < lim * 0.55 && (m[e].suf === '' || rt < (CFG.REFORCO_MAX_MIN || 75) - 5) && !(cr && Date.now() - cr < 24 * 3600000); });
}
function contasResumo_(props) {
  const m = asiJson_(props.getProperty('CONTAS_AUTOMACAO') || '{}') || {}, corte = Utilities.formatDate(new Date(Date.now() - 24 * 3600000), CFG.TZ, 'yyyy-MM-dd HH');
  return Object.keys(m).map(e => { let h = {}; try { h = JSON.parse(props.getProperty('UF_HORAS' + m[e].suf) || '{}'); } catch (x) {}
    const n = Object.keys(h).filter(k => k > corte).reduce((a, k) => a + (Number(h[k]) || 0), 0), lim = ufLimite_(props), rt = Number(props.getProperty('RUNTIME' + m[e].suf + '_' + Utilities.formatDate(new Date(), CFG.TZ, 'yyyyMMdd')) || 0) / 60000;
    return `${e}${m[e].suf === '' ? ' (principal)' : ''}: ${n.toLocaleString('pt-BR')}/${lim.toLocaleString('pt-BR')} chamadas em 24h${n >= lim * 0.8 ? ' 🛑 freio' : n >= lim * 0.55 ? ' 🐢 economia' : ' ✅'}${m[e].suf === '' ? '' : ` · ${Math.round(rt)}/${CFG.REFORCO_MAX_MIN || 75} min hoje`} · última rodada ${Utilities.formatDate(new Date(m[e].ts), CFG.TZ, 'dd/MM HH:mm')}`; }).join(' | ') || 'ainda não registrado';
}
var __UF = 0;
function ufFetch_(url, opt) { __UF++; return UrlFetchApp.fetch(url, opt); }
function ufFetchAll_(reqs) { __UF += (reqs || []).length; return UrlFetchApp.fetchAll(reqs); }
var __UF24 = null;
/** Chamadas externas nas últimas 24h (janela móvel, como o Google conta). */
function uf24_(props) {
  if (__UF24 !== null) return __UF24 + __UF;
  let h = {}; try { h = JSON.parse(props.getProperty('UF_HORAS' + sufConta_()) || '{}'); } catch (e) {}
  const corte = Utilities.formatDate(new Date(Date.now() - 24 * 3600000), CFG.TZ, 'yyyy-MM-dd HH');
  __UF24 = Object.keys(h).filter(k => k > corte).reduce((a, k) => a + (Number(h[k]) || 0), 0);
  return __UF24 + __UF;
}
/** v98: limite real da conta nas últimas 24h (conta nova ~20 mil; pago liberado 100 mil). */
function ufLimite_(props) { return limitesAltos_(props) ? 100000 : (CFG.UF_LIMITE_NOVA || 20000); }
/** Freio: perto do limite das últimas 24h → só entrada de leads, fila e criação do card (o resto espera). */
function freio_(props) { return uf24_(props) >= ufLimite_(props) * 0.8; }
function ufFechar_(props) {
  const hoje = Utilities.formatDate(new Date(), CFG.TZ, 'yyyy-MM-dd');
  let g = {}; try { g = JSON.parse(props.getProperty('UF_DIA' + sufConta_()) || '{}'); } catch (e) {}
  if (g.dia !== hoje) g = { dia: hoje, n: 0, conta: Session.getEffectiveUser().getEmail() || '' };
  // v98: contagem das ÚLTIMAS 24h (é assim que o Google conta), em blocos de 1h
  let h = {}; try { h = JSON.parse(props.getProperty('UF_HORAS' + sufConta_()) || '{}'); } catch (e) {}
  if (!props.getProperty('UF_HORAS' + sufConta_()) && g.dia === hoje) h[Utilities.formatDate(new Date(), CFG.TZ, 'yyyy-MM-dd') + ' 00'] = Number(g.n) || 0;   // 1ª vez: o que já foi gasto hoje
  const hk = Utilities.formatDate(new Date(), CFG.TZ, 'yyyy-MM-dd HH'); h[hk] = (Number(h[hk]) || 0) + __UF;
  const corte = Utilities.formatDate(new Date(Date.now() - 24 * 3600000), CFG.TZ, 'yyyy-MM-dd HH');
  Object.keys(h).forEach(k => { if (k < corte) delete h[k]; });
  props.setProperty('UF_HORAS' + sufConta_(), JSON.stringify(h)); __UF24 = null;
  g.n = (Number(g.n) || 0) + __UF; __UF = 0;
  if (g.n >= (CFG.UF_ALERTA || 80000) && !g.alertou) {
    g.alertou = 1;
    try { enviar_(destinatarios_('EMAIL_ERRO'), `⚠️ Automação de leads: ${g.n.toLocaleString('pt-BR')} chamadas hoje (limite do Google: 100.000)`,
      layout_({ rotulo: 'W3G CONSULTORIA · AUTOMAÇÃO', titulo: 'Cota perto do limite', subtitulo: `Conta: ${g.conta || '—'}`, stats: [[g.n, 'CHAMADAS HOJE'], [100000, 'LIMITE']],
        corpo: '<p style="font-size:14px;color:#444;line-height:1.6;">A automação passou de ' + (CFG.UF_ALERTA || 80000).toLocaleString('pt-BR') + ' chamadas hoje. Se chegar a 100 mil, o Google bloqueia as chamadas até a cota renovar.<br><br><b>Para não parar:</b> abra a planilha com a outra conta do Workspace → ⚙️ Leads GNDI → <b>Ligar a automação nesta conta</b>; depois, na conta atual, <b>Desligar automação</b>.</p>',
        rodape: 'Aviso automático, no máximo 1 por dia.' })); } catch (e) {}
  }
  props.setProperty('UF_DIA' + sufConta_(), JSON.stringify(g));
  return g.n;
}
/** v96: modo economia — passou de UF_ECONOMIA chamadas hoje, ou o Google recusou chamadas nas últimas 24h. */
let __LIM_ALTO = null;
/** O Google já liberou os limites do Workspace pago? (cota de e-mail do dia acima de 150 = sim). Grava a data em que percebeu. */
function limitesAltos_(props) {
  if (__LIM_ALTO !== null) return __LIM_ALTO;
  if (props.getProperty('LIMITES_ALTOS_DESDE')) return (__LIM_ALTO = true);
  let q = 0; try { q = MailApp.getRemainingDailyQuota(); } catch (e) {}
  __LIM_ALTO = q > 150;
  if (__LIM_ALTO) props.setProperty('LIMITES_ALTOS_DESDE', Utilities.formatDate(new Date(), CFG.TZ, 'dd/MM/yyyy HH:mm'));
  return __LIM_ALTO;
}
function economia_(props) {   // v98: pela janela de 24h (não mais pelo dia do calendário)
  return uf24_(props) >= ufLimite_(props) * 0.55 || Date.now() - Number(props.getProperty('COTA_ESGOTADA_TS' + sufConta_()) || 0) < 24 * 3600000;
}
function ufHoje_(props) { try { const g = JSON.parse(props.getProperty('UF_DIA' + sufConta_()) || '{}'); return g.dia === Utilities.formatDate(new Date(), CFG.TZ, 'yyyy-MM-dd') ? Number(g.n) || 0 : 0; } catch (e) { return 0; } }

// ===================== FILA DE DISTRIBUIÇÃO =====================

/**
 * Distribui, em ordem cronológica, os leads verdadeiros que estão SEM vendedora e que ainda não passaram pela fila.
 * Fila fixa: CFG.VENDEDORAS, um lead para cada, recomeçando após a última.
 * A próxima da fila = (total já distribuído pela fila) mod 4 — vem do histórico gravado, então nunca pula nem repete.
 * Vendedora escolhida à mão não é sobrescrita e não consome a fila.
 */
/** Nome oficial (igual ao PipeRun) a partir do nome completo ou só do primeiro nome; senão devolve o texto como está. */
/** Lead pessoa jurídica (coluna Contratação). */
function ehPJ_(contratacao) { return /jur[ií]dic|^\s*pj\s*$|empresarial|cnpj/i.test(String(contratacao || '')); }

// ===================== UNIDADES (Mogi · Consolação) =====================
/** Hora de corte da fila única (ms). */
function filaUnicaDesde_() { const t = new Date(CFG.FILA_UNICA_DESDE || '').getTime(); return isNaN(t) ? Infinity : t; }
/** Vendedoras de uma unidade. */
function vendUnidade_(u) { return (u && CFG[u.chave]) || []; }
/** Unidade de uma vendedora (nome da planilha OU nome do usuário no PipeRun). Sem dono / desconhecida → 1ª unidade (Mogi). */
function unidadeDe_(nome) {
  const t = semAcento_(nome), us = CFG.UNIDADES || [];
  if (!t) return us[0] || null;
  const tok = t.split(/\s+/);
  for (const u of us) {
    const vs = vendUnidade_(u).map(semAcento_);
    if (vs.indexOf(t) >= 0) return u;
    if (vs.some(v => { const w = v.split(/\s+/); return w[0] === tok[0] && (tok.length === 1 || w.slice(1).some(x => tok.slice(1).indexOf(x) >= 0)); })) return u;
  }
  try {   // nome do PipeRun diferente do da planilha: usa o mapeamento vendedora → usuário
    const m = JSON.parse(PropertiesService.getScriptProperties().getProperty('PIPERUN_VENDEDORAS') || '{}');
    const v = Object.keys(m).find(k => semAcento_(m[k].nome) === t);
    if (v) return us.find(u => vendUnidade_(u).indexOf(v) >= 0) || us[0] || null;
  } catch (e) {}
  return us[0] || null;
}
/** Situação das unidades para o painel: funil do PipeRun, usuários encontrados e e-mail do(a) gestor(a). */
function unidadesResumo_() {
  const props = PropertiesService.getScriptProperties();
  let m = {}; try { m = JSON.parse(props.getProperty('PIPERUN_VENDEDORAS') || '{}'); } catch (e) {}
  return (CFG.UNIDADES || []).map(u => {
    const k = chaveFunil_(u), faltam = vendUnidade_(u).filter(v => !m[v]).map(v => v.split(' ')[0]);
    const funil = !k ? 'funil principal' : props.getProperty('PIPERUN_PIPELINE_' + k) ? `funil "${props.getProperty('PIPERUN_PIPELINE_NOME_' + k)}"` : '⚠️ funil próprio não encontrado (usa o principal)';
    return `${u.nome}: ${funil}${faltam.length ? ` · ⚠️ sem usuário no PipeRun: ${faltam.join(', ')}` : ''} · gestor(a): ${emailGestor_(u) || '⚠️ sem e-mail'}`;
  }).join(' | ');
}
/** E-mail do(a) gestor(a) da unidade ('' = não configurado). */
function emailGestor_(u) { return u ? destinatarios_(u.email) : ''; }

function nomeVendedora_(txt) {
  const t = semAcento_(txt);
  if (!t) return '';
  const v = CFG.VENDEDORAS.find(n => semAcento_(n) === t) || CFG.VENDEDORAS.find(n => semAcento_(n).split(/\s+/)[0] === t.split(/\s+/)[0]);
  return v || String(txt).trim();
}

/** Reaplica a lista suspensa da coluna Vendedora em todas as abas quando a lista de vendedoras muda. */
function atualizarValidacaoVendedoras_() {
  const props = PropertiesService.getScriptProperties();
  const chave = JSON.stringify(CFG.VENDEDORAS);
  if (props.getProperty('VENDEDORAS_LISTA') === chave) return;
  const regra = SpreadsheetApp.newDataValidation().requireValueInList(CFG.VENDEDORAS, true)
    .setAllowInvalid(false).setHelpText('Selecione a vendedora responsável').build();
  abasMes_().forEach(aba => {
    const col = mapaColunas_(aba)['Vendedora'];
    if (col && aba.getMaxRows() > 1) aba.getRange(2, col, aba.getMaxRows() - 1, 1).setDataValidation(regra);
  });
  props.setProperty('VENDEDORAS_LISTA', chave);
}

const ABA_ESCALA = 'Escala da fila';
/** Aba visível com a escala programada. Criada uma vez com CFG.ESCALA_INICIAL; depois a equipe edita à vontade. */
function abaEscala_() {
  const ss = SpreadsheetApp.getActive();
  let aba = ss.getSheetByName(ABA_ESCALA);
  if (aba) return aba;
  const props = PropertiesService.getScriptProperties();
  if (props.getProperty('ESCALA_CRIADA') === '1' || !(CFG.ESCALA_INICIAL || []).length) return null;   // apagada pela equipe / nada programado: sem escala
  aba = ss.insertSheet(ABA_ESCALA, ss.getSheets().length);
  aba.getRange(1, 1, 1, 5).setValues([['Início', 'Fim', 'Vendedoras (separe por vírgula)', 'Situação (automática)', 'Leads distribuídos']])
    .setFontWeight('bold').setBackground('#1F3864').setFontColor('#FFFFFF');
  aba.setFrozenRows(1);
  [140, 140, 360, 200, 300].forEach((w, i) => aba.setColumnWidth(i + 1, w));
  const ini = (CFG.ESCALA_INICIAL || []).map(e => [new Date(e[0]), new Date(e[1]), e[2], '', '']);
  if (ini.length) aba.getRange(2, 1, ini.length, 5).setValues(ini);
  aba.getRange('A:B').setNumberFormat('dd/MM/yyyy HH:mm');
  aba.getRange(1, 1).setNote('Durante cada período, todo lead NOVO vai só para as vendedoras da linha, em rodízio entre elas.\nFora dos períodos vale a fila normal (de onde parou).\nA hora que vale é a de chegada do lead.\nPara uma nova escala, preencha uma linha nova (Início, Fim, Vendedoras).');
  props.setProperty('ESCALA_CRIADA', '1');
  return aba;
}
/** Linhas válidas da escala: [{linha, ini, fim, vendedoras, chave}] */
function lerEscala_() {
  const aba = abaEscala_(); if (!aba || aba.getLastRow() < 2) return [];
  return aba.getRange(2, 1, aba.getLastRow() - 1, 3).getValues().map((r, i) => {
    const ehData = x => Object.prototype.toString.call(x) === '[object Date]' && !isNaN(x.getTime());
    const ini = ehData(r[0]) ? new Date(r[0].getTime()) : null, fim = ehData(r[1]) ? new Date(r[1].getTime()) : null;
    const vendedoras = String(r[2] || '').split(/[,;\/]| e /).map(x => nomeVendedora_(x)).filter(v => CFG.VENDEDORAS.indexOf(v) >= 0);
    return { linha: i + 2, ini, fim, vendedoras, chave: ini ? 'escala:' + ini.getTime() : '' };
  }).filter(e => e.ini && e.fim && e.fim > e.ini && e.vendedoras.length);
}
function escalaDe_(escala, quando) {
  let t = quando instanceof Date ? quando.getTime() : new Date(quando).getTime();
  const m = !(quando instanceof Date) && String(quando || '').match(/^(\d{2})\/(\d{2})\/(\d{4})\s+(\d{2}):(\d{2})/);   // texto dd/MM/yyyy HH:mm
  if (m) t = new Date(`${m[3]}-${m[2]}-${m[1]}T${m[4]}:${m[5]}:00-03:00`).getTime();
  if (isNaN(t)) return null;
  return escala.find(e => e.ini.getTime() <= t && t < e.fim.getTime()) || null;
}
/** Atualiza a coluna "Situação" e, quando um período começa, encerra o modo exclusivo (a escala manda). */
function atualizarSituacaoEscala_(escala, regs) {
  const aba = SpreadsheetApp.getActive().getSheetByName(ABA_ESCALA); if (!aba || !escala.length) return;
  const props = PropertiesService.getScriptProperties(), agora = Date.now();
  const fmt = d => Utilities.formatDate(d, CFG.TZ, 'dd/MM HH:mm');
  escala.forEach(e => {
    const cont = {}; e.vendedoras.forEach(v => { cont[v] = 0; });
    regs.forEach(r => { if (String(r[10]) === e.chave && r[9] in cont) cont[r[9]]++; });
    const sit = agora < e.ini.getTime() ? `⏰ agendada (começa ${fmt(e.ini)})` : agora < e.fim.getTime() ? `▶️ em andamento (até ${fmt(e.fim)})` : '✅ concluída';
    aba.getRange(e.linha, 4, 1, 2).setValues([[sit, e.vendedoras.map(v => `${v.split(' ')[0]} ${cont[v]}`).join(' · ')]]);
    if (agora >= e.ini.getTime() && props.getProperty('ESCALA_INICIOU_' + e.chave) !== '1') {
      // escala começou: o modo exclusivo vale só para lead que chegou antes do início
      if (props.getProperty('VENDEDORA_EXCLUSIVA') && !props.getProperty('EXCLUSIVA_FIM')) props.setProperty('EXCLUSIVA_FIM', String(e.ini.getTime()));
      props.setProperty('ESCALA_INICIOU_' + e.chave, '1');
    }
  });
}

/** Período especial da fila que vale para a hora de chegada do lead (ou null). */
function prioridadeDe_(t) {
  const p = (CFG.FILA_PRIORIDADE || []).find(x => new Date(x.ini).getTime() <= t && t < new Date(x.fim).getTime());
  return p ? Object.assign({ chave: 'prio:' + new Date(p.ini).getTime() }, p, p.soChave ? { so: CFG[p.soChave] || [] } : {}) : null;
}
/**
 * Quem recebe no período especial.
 * so: [nomes] → rodízio só entre eles.
 * times: [{chave, limite}] → alterna os times (quem recebeu menos no total vai primeiro); dentro do time, quem recebeu menos;
 *   quem bateu o limite sai; time sem ninguém disponível sai.
 */
function escolherPrioridade_(p, c, fora) {
  fora = fora || [];   // v149: período especial "só para X" vale mesmo com a fila de X fechada (é escolha explícita); nos times, quem está com a fila fechada não recebe
  const menor = g => g.slice().sort((a, b) => (c[a] || 0) - (c[b] || 0) || CFG.FILA_ORDEM.indexOf(a) - CFG.FILA_ORDEM.indexOf(b))[0] || '';
  if (p.so) { const fech = filaFechadosAtivos_(); return menor(p.so.filter(v => fech.indexOf(v) < 0)); }   // v178: fila fechada PELO MENU trava tudo, até no plantão (todas fechadas → fila normal)
  const times = (p.times || []).map(t => {
    const membros = CFG[t.chave] || [];
    return { membros, livres: membros.filter(v => fora.indexOf(v) < 0).filter(v => t.limite == null || (c[v] || 0) < t.limite), total: membros.reduce((s, v) => s + (c[v] || 0), 0) };
  }).filter(t => t.livres.length);
  if (!times.length) return '';
  times.sort((a, b) => a.total - b.total);
  return menor(times[0].livres);
}
/** Situação do período especial para o painel. */
function prioridadeResumo_() {
  const p = prioridadeDe_(Date.now()); if (!p) return '';
  const reg = SpreadsheetApp.getActive().getSheetByName(CFG.ABA_REG), c = {};
  if (reg) lerRegistros_(reg).forEach(r => { if (String(r[10]) === p.chave) c[r[9]] = (c[r[9]] || 0) + 1; });
  const ate = Utilities.formatDate(new Date(p.fim), CFG.TZ, 'dd/MM HH:mm');
  if (p.so) return `PERÍODO ESPECIAL até ${ate}: todo lead novo → ${p.so.join(', ')} (${p.so.map(v => c[v] || 0).join(', ')} até agora) · `;
  return `PERÍODO ESPECIAL até ${ate} (alternando times; ` + p.times.map(t => (CFG[t.chave] || []).map(v => `${v.split(' ')[0]} ${c[v] || 0}${t.limite != null ? '/' + t.limite : ''}`).join(', ')).join(' | ') + ') · ';
}
/** Fila única de agora (sem quem está fora) e a chave dela no _registros: mudou a composição → contagem recomeça do zero. */
// v149: ABRIR / FECHAR a fila de um(a) vendedor(a) pelo menu (sem precisar mexer no código). Fica guardado em FILA_FECHADOS
// com o período (desde/até), igual ao CFG.FORA_DA_FILA: quem está com a fila fechada não recebe lead novo (PF nem PJ).
function filaFechadosLer_() { try { const x = JSON.parse(PropertiesService.getScriptProperties().getProperty('FILA_FECHADOS') || '[]'); return Array.isArray(x) ? x : []; } catch (e) { return []; } }
function filaFechadosAtivos_(t) { t = t || Date.now(); return filaFechadosLer_().filter(x => (!x.ate || t < new Date(x.ate).getTime()) && (!x.desde || t >= new Date(x.desde).getTime())).map(x => x.nome); }   // v178
function foraDaFilaLista_() { return (CFG.FORA_DA_FILA || []).map(x => typeof x === 'string' ? { nome: x } : x).concat(filaFechadosLer_()); }
function foraDaFila_(t) {
  t = t || Date.now(); const vistos = {};
  return foraDaFilaLista_().filter(x => (!x.ate || t < new Date(x.ate).getTime()) && (!x.desde || t >= new Date(x.desde).getTime())).map(x => x.nome).filter(n => vistos[n] ? false : (vistos[n] = 1));
}
function filaAtiva_(t) {
  const fora = foraDaFila_(t).slice().sort((a, b) => CFG.FILA_ORDEM.indexOf(a) - CFG.FILA_ORDEM.indexOf(b));
  const grupo = CFG.FILA_ORDEM.filter(v => fora.indexOf(v) < 0);
  return { grupo, chave: 'fila2' + (fora.length ? '~sem ' + fora.map(v => v.split(' ')[0]).join(',') : '') };
}
function filaGravarFechados_(lista) {
  const lim = Date.now() - 3 * 86400000;   // período encerrado há mais de 3 dias não precisa mais ficar guardado
  PropertiesService.getScriptProperties().setProperty('FILA_FECHADOS', JSON.stringify(lista.filter(x => !x.ate || new Date(x.ate).getTime() > lim)));
}
/** Fecha (abrir=false) ou abre (abrir=true) a fila de cada nome. Retorna { feitos: [...], ignorados: [...] }. */
function filaAbrirFechar_(nomes, abrir, forcar) {
  const lock = { releaseLock() {} };   // v164: abrir/fechar fila NÃO espera a rodada (só grava a regra; vale na hora)
  try {
    const lista = filaFechadosLer_(), agora = new Date().toISOString(), feitos = [], ignorados = [];
    nomes.forEach(n => {
      const fechado = foraDaFila_().indexOf(n) >= 0;
      if (!abrir) {
        if (fechado) { ignorados.push(n + ' (já estava fechada)'); return; }
        if (!forcar && CFG.FILA_ORDEM.filter(v => foraDaFila_().indexOf(v) < 0 && v !== n && feitos.indexOf(v) < 0).length < 1) { ignorados.push(n + ' (é a única com a fila aberta — alguém precisa receber)'); (filaAbrirFechar_.__ultimas = filaAbrirFechar_.__ultimas || []).push(n); return; }
        lista.push({ nome: n, desde: agora }); filaGravarFechados_(lista); feitos.push(n);
      } else {
        if (!fechado) { ignorados.push(n + ' (já estava aberta)'); return; }
        let achou = false;
        lista.forEach(x => { if (x.nome === n && (!x.ate || new Date(x.ate).getTime() > Date.now())) { x.ate = agora; achou = true; } });
        if (!achou) { ignorados.push(n + ' (está fora da fila por regra fixa no código; volta sozinha na data marcada)'); return; }
        filaGravarFechados_(lista); feitos.push(n);
      }
    });
    return { feitos, ignorados };
  } finally { lock.releaseLock(); }
}
function filaVendedorMenu_(abrir) {
  const ui = SpreadsheetApp.getUi(), fora = foraDaFila_();
  const lista = CFG.FILA_ORDEM.map((v, i) => `${i + 1}. ${v} — ${fora.indexOf(v) >= 0 ? '⏹ FECHADA' : '▶ aberta'}`).join('\n');
  const r = ui.prompt(abrir ? '▶ ABRIR fila de vendedor(a)' : '⏹ FECHAR fila de vendedor(a)',
    (abrir ? 'Quem volta a receber lead novo?' : 'Quem para de receber lead novo? (os leads que ela já tem continuam com ela)') + '\nDigite o número (vários: 1,4,7).\n\n' + lista, ui.ButtonSet.OK_CANCEL);
  if (r.getSelectedButton() !== ui.Button.OK) return;
  const nomes = String(r.getResponseText() || '').split(/[^0-9]+/).filter(Boolean).map(n => CFG.FILA_ORDEM[Number(n) - 1]).filter(Boolean);
  if (!nomes.length) return ui.alert('Nenhum número válido.');
  filaAbrirFechar_.__ultimas = [];
  let res; try { res = filaAbrirFechar_(nomes, abrir); } catch (e) { return ui.alert('❌ ' + e.message); }
  // v207 (Kalyl 21/11): fechar TODO MUNDO agora é possível, com confirmação (fim de semana só com a Escala da fila)
  const ult = (filaAbrirFechar_.__ultimas || []).slice();
  if (!abrir && ult.length) {
    let esc = null; try { esc = escalaDe_(lerEscala_(), new Date()); } catch (e) {}
    if (ui.alert('Fechar a fila de todo mundo?', `${ult.map(v => v.split(' ')[0]).join(', ')} ${ult.length > 1 ? 'são as últimas' : 'é a última'} com a fila aberta.\n\n` +
      (esc ? `Agora vale a Escala da fila (${esc.vendedoras.map(v => v.split(' ')[0]).join(', ')}): os leads novos vão para a escala normalmente.` : '⚠️ NÃO há Escala da fila valendo agora: lead novo vai ficar ESPERANDO (sem vendedora e sem card) até você abrir a fila de alguém ou preencher a aba "Escala da fila".') +
      '\n\nFechar mesmo assim?', ui.ButtonSet.YES_NO) === ui.Button.YES) {
      const r2 = filaAbrirFechar_(ult, false, true); res.feitos = res.feitos.concat(r2.feitos); res.ignorados = res.ignorados.filter(x => !ult.some(n => x.indexOf(n + ' (é a única') === 0)).concat(r2.ignorados);
    }
  }
  try { gravarStatus_(); } catch (e) {}
  const f2 = foraDaFila_();
  ui.alert((res.feitos.length ? (abrir ? '▶ Fila ABERTA para: ' : '⏹ Fila FECHADA para: ') + res.feitos.join(', ') + (abrir ? '\nVolta a receber lead novo a partir de agora.' : '\nNão recebe lead novo (PF nem PJ) até você abrir de novo.') + '\n\n' : '') +
    (res.ignorados.length ? 'Sem mudança: ' + res.ignorados.join('; ') + '\n\n' : '') +
    'Fila agora: ' + CFG.FILA_ORDEM.filter(v => f2.indexOf(v) < 0).map(v => v.split(' ')[0]).join(', ') + (f2.length ? '\nFechadas: ' + f2.map(v => v.split(' ')[0]).join(', ') : ''));
}
function filaVaziaEspera_() { filaVaziaEspera_.n = (filaVaziaEspera_.n || 0) + 1; try { PropertiesService.getScriptProperties().setProperty('FILA_VAZIA', `${Utilities.formatDate(new Date(), CFG.TZ, 'dd/MM HH:mm')}: ${filaVaziaEspera_.n} lead(s) ESPERANDO — fila fechada para todos e sem Escala valendo`); } catch (e) {} }
function filaFecharVendedorMenu() { filaVendedorMenu_(false); }
function filaAbrirVendedorMenu() { filaVendedorMenu_(true); }

function distribuirFila_() {
  filaVaziaEspera_.n = 0; try { PropertiesService.getScriptProperties().deleteProperty('FILA_VAZIA'); } catch (e) {}   // v207
  const ss = SpreadsheetApp.getActive();
  const reg = ss.getSheetByName(CFG.ABA_REG);
  if (!reg) return 0;
  const regs = lerRegistros_(reg);
  const linhaReg = {}; let atribuidos = 0;
  let escala = []; try { escala = lerEscala_(); atualizarSituacaoEscala_(escala, regs); } catch (e) { Logger.log('Escala: ' + e); }
  const contEscala = {};   // chave do período → {vendedora: qtd}
  regs.forEach(r => { if (r[3] === 'Verdadeiro' && /^(escala:|pj:|fila2|prio:)/.test(String(r[10]))) { const c = contEscala[r[10]] = contEscala[r[10]] || {}; c[r[9]] = (c[r[9]] || 0) + 1; } });
  const desdeUnica = filaUnicaDesde_();
  const menorContagem = (grupo, c) => grupo.slice().sort((a, b) => (c[a] || 0) - (c[b] || 0) || grupo.indexOf(a) - grupo.indexOf(b))[0];
  regs.forEach((r, i) => {
    if (r[3] !== 'Verdadeiro') return;
    linhaReg[String(r[0])] = { linha: i + 2, naFila: !!r[9] };
    if (r[9] && !isNaN(Number(r[10])) && String(r[10]) !== '') atribuidos++;   // só a fila normal conta a vez
  });
  let feitos = 0;
  abasMes_().forEach(aba => {                         // abas em ordem cronológica, linhas de cima para baixo
    const mapa = mapaColunas_(aba); const ult = aba.getLastRow();
    if (ult < 2 || !mapa['ID'] || !mapa['Vendedora']) return;
    const ids = aba.getRange(2, mapa['ID'], ult - 1, 1).getValues();
    const vends = aba.getRange(2, mapa['Vendedora'], ult - 1, 1).getValues();
    const receb = mapa['Recebido em'] ? aba.getRange(2, mapa['Recebido em'], ult - 1, 1).getValues() : [];
    const contrat = mapa['Contratação'] ? aba.getRange(2, mapa['Contratação'], ult - 1, 1).getValues() : [];
    ids.forEach((r, i) => {
      // padroniza para o nome completo do PipeRun (ex.: "Elaine" → "Elaine Aparecida Martinez")
      const atual = String(vends[i][0] || '').trim();
      const oficial = nomeVendedora_(atual);
      if (atual && oficial !== atual && CFG.VENDEDORAS.includes(oficial)) { aba.getRange(i + 2, mapa['Vendedora']).setValue(oficial); vends[i][0] = oficial; }
      const id = String(r[0] || ''); const info = linhaReg[id];
      if (!info || info.naFila || String(vends[i][0] || '').trim()) return;
      // lead antigo que só agora entrou no fluxo (ex.: recuperado): vale a regra de AGORA (vendedoras de plantão)
      const rec0 = receb[i] && receb[i][0] instanceof Date ? receb[i][0] : null;
      const quando = rec0 && Date.now() - rec0.getTime() > 6 * 3600000 ? new Date() : rec0;
      const per = escala.length && (quando || receb[i]) ? escalaDe_(escala, quando || receb[i][0]) : null;
      const exclusivaPJ = vendedoraExclusiva_(quando);
      const pjDesde = Number(PropertiesService.getScriptProperties().getProperty('PJ_DESDE') || 0);
      const recebT = quando ? quando.getTime() : Date.now();
      const unica = recebT >= desdeUnica;              // a partir de 29/10 00h: fila única Mogi + Consolação
      const fAtiva = filaAtiva_(recebT);
      const prio = !per && !exclusivaPJ ? prioridadeDe_(recebT) : null;
      if (prio) {                                      // dia de prioridade: PF e PJ juntos, com peso e limite
        const c = contEscala[prio.chave] = contEscala[prio.chave] || {};
        const v = escolherPrioridade_(prio, c, foraDaFila_(recebT));
        if (v) {
          c[v] = (c[v] || 0) + 1;
          aba.getRange(i + 2, mapa['Vendedora']).setValue(v);
          reg.getRange(info.linha, 10, 1, 2).setValues([[v, prio.chave]]);
          info.naFila = true; feitos++; return;
        }
      }
      if (contrat[i] && ehPJ_(contrat[i][0]) && !(exclusivaPJ && !per) && (!pjDesde || recebT >= pjDesde)) {
        // PJ: rodízio próprio (entre as vendedoras da escala, se houver; senão a fila do período) — não consome a vez da fila PF
        const grupo = per ? per.vendedoras : unica ? fAtiva.grupo : CFG.VENDEDORAS_MOGI, chave = 'pj:' + (per ? per.chave : unica ? fAtiva.chave : 'fila');
        if (!grupo.length) { filaVaziaEspera_(); return; }   // v207: fila fechada para todos e sem escala → espera
        const c = contEscala[chave] = contEscala[chave] || {};
        const v = grupo.slice().sort((a, b) => (c[a] || 0) - (c[b] || 0) || grupo.indexOf(a) - grupo.indexOf(b))[0];
        c[v] = (c[v] || 0) + 1;
        aba.getRange(i + 2, mapa['Vendedora']).setValue(v);
        reg.getRange(info.linha, 10, 1, 2).setValues([[v, chave]]);
        info.naFila = true; feitos++; return;
      }
      if (per) {                                       // escala programada: rodízio só entre as vendedoras do período (não consome a vez da fila)
        const c = contEscala[per.chave] = contEscala[per.chave] || {};
        const v = per.vendedoras.slice().sort((a, b) => (c[a] || 0) - (c[b] || 0) || per.vendedoras.indexOf(a) - per.vendedoras.indexOf(b))[0];
        c[v] = (c[v] || 0) + 1;
        aba.getRange(i + 2, mapa['Vendedora']).setValue(v);
        reg.getRange(info.linha, 10, 1, 2).setValues([[v, per.chave]]);
        info.naFila = true; feitos++; return;
      }
      const exclusiva = vendedoraExclusiva_(quando);
      if (exclusiva) {                                 // modo exclusivo: tudo para ela, sem consumir a vez da fila
        aba.getRange(i + 2, mapa['Vendedora']).setValue(exclusiva);
        reg.getRange(info.linha, 10, 1, 2).setValues([[exclusiva, 'exclusiva']]);
        info.naFila = true; feitos++; return;
      }
      if (unica) {                                     // fila única (9): um para cada, na ordem de CFG.FILA_ORDEM, começando do zero para todas
        if (!fAtiva.grupo.length) { filaVaziaEspera_(); return; }   // v207: fila fechada para todos e sem escala → espera (abre alguém e ele(a) recebe)
        const c = contEscala[fAtiva.chave] = contEscala[fAtiva.chave] || {};
        const v = menorContagem(fAtiva.grupo, c); c[v] = (c[v] || 0) + 1;
        aba.getRange(i + 2, mapa['Vendedora']).setValue(v);
        reg.getRange(info.linha, 10, 1, 2).setValues([[v, fAtiva.chave]]);
        info.naFila = true; feitos++; return;
      }
      const vendedora = CFG.VENDEDORAS_MOGI[atribuidos % CFG.VENDEDORAS_MOGI.length];
      atribuidos++;
      aba.getRange(i + 2, mapa['Vendedora']).setValue(vendedora);
      reg.getRange(info.linha, 10, 1, 2).setValues([[vendedora, atribuidos]]);
      info.naFila = true; feitos++;
    });
  });
  if (feitos) { Logger.log('Fila: ' + feitos + ' lead(s) distribuídos.'); PropertiesService.getScriptProperties().deleteProperty('FILA_ERRO'); }
  return feitos;
}

function resumoFila_() {
  const reg = SpreadsheetApp.getActive().getSheetByName(CFG.ABA_REG);
  const unica = Date.now() >= filaUnicaDesde_();
  const porAntiga = {}, porUnica = {}; CFG.VENDEDORAS.forEach(v => { porAntiga[v] = 0; porUnica[v] = 0; });
  let total = 0, totalUnica = 0;
  let exclusivos = 0, escalados = 0, pjs = 0; const pjPor = {}; CFG.VENDEDORAS.forEach(v => { pjPor[v] = 0; });
  if (reg) lerRegistros_(reg).forEach(r => {
    if (r[3] !== 'Verdadeiro' || !r[9]) return;
    if (String(r[10]) === 'exclusiva') { exclusivos++; return; }
    if (String(r[10]).indexOf('escala:') === 0) { escalados++; return; }
    if (String(r[10]).indexOf('pj:') === 0) { pjs++; if (r[9] in pjPor) pjPor[r[9]]++; return; }
    if (String(r[10]) === filaAtiva_().chave) { totalUnica++; if (r[9] in porUnica) porUnica[r[9]]++; return; }
    if (/^(fila2|prio:)/.test(String(r[10]))) { escalados++; return; }   // período especial / fila com outra composição: não entra no equilíbrio
    total++; if (r[9] in porAntiga) porAntiga[r[9]]++; });
  // vale a fila do período atual: até 28/10 as 4 de Mogi; a partir de 29/10 00h a fila única (contagem começa do zero)
  const grupoAtual = unica ? filaAtiva_().grupo : CFG.VENDEDORAS_MOGI, porVendedora = unica ? porUnica : porAntiga;
  const vals = grupoAtual.map(v => porVendedora[v]);
  let semVendedora = 0; const apagadas = [];
  try {
    const pl = leadsDaPlanilha_(); const ver = {};
    if (reg) lerRegistros_(reg).forEach(r => { if (r[3] === 'Verdadeiro') ver[String(r[0])] = r[9] || ''; });
    Object.keys(pl).forEach(id => {
      if (!(id in ver) || pl[id].vendedora) return;
      if (ver[id]) apagadas.push({ id, nome: pl[id].nome, fila: ver[id] }); else semVendedora++;
    });
  } catch (e) {}
  return { total, porVendedora, diferenca: Math.max.apply(null, vals) - Math.min.apply(null, vals), proxima: unica ? grupoAtual.slice().sort((a, b) => porUnica[a] - porUnica[b] || grupoAtual.indexOf(a) - grupoAtual.indexOf(b))[0] : CFG.VENDEDORAS_MOGI[total % CFG.VENDEDORAS_MOGI.length], unica, totalUnica, porAntiga, porUnica, semVendedora, apagadas, exclusiva: vendedoraExclusiva_(), exclusivos, escalados, pjs, pjPor,
    escala: (() => { try { const e = lerEscala_(), agora = new Date(); const at = escalaDe_(e, agora); const prox = e.filter(x => x.ini > agora).sort((a, b) => a.ini - b.ini)[0];
      return { atual: at, proxima: prox }; } catch (x) { return {}; } })() };
}

/** Vendedora que recebe todos os leads novos (modo exclusivo); '' = fila normal. */
function vendedoraExclusiva_(quando) {
  const props = PropertiesService.getScriptProperties();
  const p = props.getProperty('VENDEDORA_EXCLUSIVA');
  const fim = Number(props.getProperty('EXCLUSIVA_FIM') || 0);   // encerrado por uma escala programada
  const t = quando ? new Date(quando).getTime() : Date.now();
  if (fim && !(t < fim)) return '';
  return p === null ? '' : p;
}

/**
 * Tira de uma vendedora os leads que estão em NOVO LEAD no PipeRun (contato não iniciado) e distribui
 * entre as outras, do mais antigo ao mais novo, em rodízio. Muda a coluna Vendedora da planilha;
 * a rodada seguinte atualiza o responsável no PipeRun.
 */
function redistribuirNovoLead_(origem, destinos) {
  const foto = lerFotoFunil_();
  if (!foto.length) throw new Error('O funil ainda não foi lido (aguarde 5 min e tente de novo).');
  const props = PropertiesService.getScriptProperties();
  let etapas = {}; try { etapas = (JSON.parse(props.getProperty('FUNIL_ETAPAS') || '{}').etapas) || {}; } catch (e) {}
  const ids = Object.keys(etapas);
  const ordemMin = Math.min.apply(null, ids.map(k => etapas[k].ordem).concat([Infinity]));
  const primeira = String(ids.find(k => etapas[k].ordem === ordemMin) || props.getProperty('PIPERUN_STAGE'));
  const emNovoLead = {}; foto.forEach(r => { if (String(r[2]) === primeira && String(r[6]) === 'Aberta') emNovoLead[String(r[0])] = 1; });
  const reg = SpreadsheetApp.getActive().getSheetByName(CFG.ABA_REG);
  const leadDoDeal = {}; lerRegistros_(reg).forEach(r => { if (r[7]) leadDoDeal[String(r[0])] = String(r[7]); });
  const alvo = [];
  abasMes_().forEach(aba => {
    const mapa = mapaColunas_(aba); const ult = aba.getLastRow();
    if (ult < 2 || !mapa['ID'] || !mapa['Vendedora']) return;
    const vals = aba.getRange(2, 1, ult - 1, mapa._larg).getValues();
    vals.forEach((r, i) => {
      const id = String(r[mapa['ID'] - 1] || '');
      if (nomeVendedora_(r[mapa['Vendedora'] - 1]) !== origem) return;
      if (!emNovoLead[leadDoDeal[id]]) return;
      alvo.push({ aba, linha: i + 2, col: mapa['Vendedora'], quando: r[mapa['Recebido em'] - 1] });
    });
  });
  alvo.sort((a, b) => new Date(a.quando) - new Date(b.quando));
  const cont = {}; destinos.forEach(d => { cont[d] = 0; });
  alvo.forEach((a, k) => { const d = destinos[k % destinos.length]; a.aba.getRange(a.linha, a.col).setValue(d); cont[d]++; });
  return { total: alvo.length, porVendedora: cont };
}

/**
 * Iguala os leads parados em NOVO LEAD (sem contato) entre as vendedoras: quem tem acima da média passa os MAIS ANTIGOS
 * para quem tem menos. Só mexe em Novo lead aberto; o que já teve contato fica com a dona. Muda a coluna Vendedora;
 * o responsável no PipeRun acompanha na rodada seguinte.
 */
function equalizarNovoLead_(vendedoras) {
  vendedoras = vendedoras || CFG.VENDEDORAS;
  const foto = lerFotoFunil_();
  if (!foto.length) throw new Error('O funil ainda não foi lido (aguarde 5 min e tente de novo).');
  const props = PropertiesService.getScriptProperties();
  let etapas = {}; try { etapas = (JSON.parse(props.getProperty('FUNIL_ETAPAS') || '{}').etapas) || {}; } catch (e) {}
  const ids = Object.keys(etapas), ordemMin = Math.min.apply(null, ids.map(k => etapas[k].ordem).concat([Infinity]));
  const primeira = String(ids.find(k => etapas[k].ordem === ordemMin) || props.getProperty('PIPERUN_STAGE'));
  const emNovoLead = {}; foto.forEach(r => { if (String(r[2]) === primeira && String(r[6]) === 'Aberta') emNovoLead[String(r[0])] = 1; });
  const dealDe = {}; lerRegistros_(SpreadsheetApp.getActive().getSheetByName(CFG.ABA_REG)).forEach(r => { if (r[7]) dealDe[String(r[0])] = String(r[7]); });
  const por = {}; vendedoras.forEach(v => { por[v] = []; });
  abasMes_().forEach(aba => {
    const mapa = mapaColunas_(aba), ult = aba.getLastRow();
    if (ult < 2 || !mapa['ID'] || !mapa['Vendedora']) return;
    aba.getRange(2, 1, ult - 1, mapa._larg).getValues().forEach((r, i) => {
      const v = nomeVendedora_(r[mapa['Vendedora'] - 1]), id = String(r[mapa['ID'] - 1] || '');
      if (!por[v] || !emNovoLead[dealDe[id]]) return;
      por[v].push({ aba, linha: i + 2, col: mapa['Vendedora'], quando: r[mapa['Recebido em'] - 1] });
    });
  });
  const antes = {}; vendedoras.forEach(v => { antes[v] = por[v].length; });
  const total = vendedoras.reduce((t, v) => t + por[v].length, 0), base = Math.floor(total / vendedoras.length);
  let sobra = total - base * vendedoras.length;
  // quem fica com 1 a mais (quando não divide exato): quem já tem mais, para mexer o mínimo
  const meta = {}; vendedoras.slice().sort((a, b) => por[b].length - por[a].length).forEach(v => { meta[v] = base + (sobra > 0 ? 1 : 0); if (sobra > 0) sobra--; });
  const passar = [];
  vendedoras.forEach(v => { por[v].sort((a, b) => new Date(a.quando) - new Date(b.quando)); const n = por[v].length - meta[v]; if (n > 0) passar.push.apply(passar, por[v].slice(0, n)); });
  passar.sort((a, b) => new Date(a.quando) - new Date(b.quando));
  const recebe = {}; vendedoras.forEach(v => { recebe[v] = Math.max(0, meta[v] - por[v].length); });
  const movidos = {};
  passar.forEach(a => {
    const v = vendedoras.filter(x => recebe[x] > 0).sort((x, y) => recebe[y] - recebe[x])[0]; if (!v) return;
    a.aba.getRange(a.linha, a.col).setValue(v); recebe[v]--; movidos[v] = (movidos[v] || 0) + 1;
  });
  const depois = {}; vendedoras.forEach(v => { depois[v] = meta[v]; });
  return { total, movidos: passar.length, antes, depois, recebeu: movidos };
}


/** Menu: mostra a conta que roda a automação e se a conta aberta agora tem os agendamentos (para não ficar ligada em duas). */
function contaRodandoMenu() {
  const props = PropertiesService.getScriptProperties(), ui = SpreadsheetApp.getUi();
  const eu = Session.getEffectiveUser().getEmail() || '(não identificado)';
  const meus = ScriptApp.getProjectTriggers().map(t => t.getHandlerFunction());
  const dona = props.getProperty('CONTA_DONA') || '(não registrada)';
  const ult = Number(props.getProperty('ULTIMA_RODADA_OK') || 0);
  const ligadaAqui = meus.indexOf('rodar') >= 0;
  ui.alert('Conta da automação',
    `Conta registrada como dona da automação: ${dona}\n` +
    `Última rodada OK: ${ult ? Utilities.formatDate(new Date(ult), CFG.TZ, "dd/MM 'às' HH:mm") : '—'}\n` +
    `Chamadas externas hoje: ${typeof ufHoje_ === 'function' ? ufHoje_(props) : '—'} de 100000\n\n` +
    `Você está logado como: ${eu}\n` +
    (ligadaAqui ? `✅ Esta conta TEM os agendamentos (${meus.join(', ')}): é ela que está rodando.` + (dona !== eu ? `\n⚠️ A conta registrada é outra (${dona}). Se ela também estiver ligada, entre nela e use "Desligar automação".` : '')
      : `⛔ Esta conta NÃO roda a automação (sem agendamentos).` + (dona === eu ? '\n⚠️ Ela está registrada como dona mas não tem agendamentos: use "Ligar a automação nesta conta".' : '')),
    ui.ButtonSet.OK);
}
/** Menu: escolhe a equipe (unidade) — usado pelos menus de gestor(a) e de funil. */
function escolherUnidade_(ui, titulo, soComFunil) {
  const us = (CFG.UNIDADES || []).filter(u => !soComFunil || chaveFunil_(u));
  if (us.length === 1) return us[0];
  const r = ui.prompt(titulo, 'Digite o NÚMERO da equipe:\n\n' + us.map((u, i) => `${i + 1}. ${u.nome}`).join('\n'), ui.ButtonSet.OK_CANCEL);
  return r.getSelectedButton() === ui.Button.OK ? us[Number(r.getResponseText()) - 1] || null : null;
}
/** Menu: e-mail do(a) gestor(a) de uma equipe (recebe avisos, pendências e DS só do próprio time). */
function gestoraConsolacaoMenu() {
  const ui = SpreadsheetApp.getUi(), props = PropertiesService.getScriptProperties();
  const u = escolherUnidade_(ui, 'Gestor(a) da equipe', false); if (!u) return;
  const atual = emailGestor_(u);
  const r = ui.prompt('Gestor(a) — ' + u.nome, `E-mail (pode pôr mais de um, separados por vírgula).\nAtual: ${atual || '(nenhum)'}\n\nRecebe: aviso de lead novo, pendências das 7h e declaração de saúde — só do time ${u.nome}.`, ui.ButtonSet.OK_CANCEL);
  if (r.getSelectedButton() !== ui.Button.OK) return;
  const v = r.getResponseText().split(/[,;\s]+/).map(x => x.trim()).filter(x => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(x));
  if (!v.length) return ui.alert('Nenhum e-mail válido digitado.');
  props.setProperty(u.email, v.join(', '));
  ui.alert(`✅ Gestor(a) da ${u.nome}: ` + v.join(', '));
}
/** Menu: escolhe (ou confere) o funil de uma equipe no PipeRun. */
function funilConsolacaoMenu() {
  const ui = SpreadsheetApp.getUi(), props = PropertiesService.getScriptProperties();
  const u = escolherUnidade_(ui, 'Funil da equipe', true); if (!u) return;
  const k = chaveFunil_(u);
  try {
    const funis = prLista_(pr_('get', '/pipelines?show=200'));
    const r = ui.prompt('Funil da ' + u.nome, `Atual: ${props.getProperty('PIPERUN_PIPELINE_NOME_' + k) || '(não encontrado)'}\n\nDigite o NÚMERO do funil onde os cards do time ${u.nome} devem nascer:\n\n` + funis.map((f, i) => `${i + 1}. ${f.name}`).join('\n'), ui.ButtonSet.OK_CANCEL);
    const f = funis[Number(r.getResponseText()) - 1];
    if (r.getSelectedButton() !== ui.Button.OK || !f) return;
    props.setProperty('PIPERUN_PIPELINE_' + k, String(f.id)); props.deleteProperty('PIPERUN_STAGE_' + k); props.deleteProperty('PIPERUN_FUNIL_TS_' + k);
    const fu = funilUnidade_(props, u);
    ui.alert(fu.proprio ? `✅ ${u.nome}: funil "${props.getProperty('PIPERUN_PIPELINE_NOME_' + k)}", etapa de entrada "${props.getProperty('PIPERUN_STAGE_NOME_' + k)}".` : '❌ Não consegui ler as etapas desse funil.');
  } catch (e) { ui.alert('❌ ' + e.message); }
}

function equalizarExec_() {
  // iguala dentro de cada time (Mogi entre si, Consolação entre si): o card não muda de funil
  const r = { total: 0, movidos: 0, recebeu: {}, antes: {}, depois: {} };
  (CFG.UNIDADES || [{ chave: 'VENDEDORAS' }]).forEach(u => { const x = equalizarNovoLead_(vendUnidade_(u));
    r.total += x.total; r.movidos += x.movidos; ['recebeu', 'antes', 'depois'].forEach(k => Object.assign(r[k], x[k] || {})); });
  PropertiesService.getScriptProperties().setProperty('REDISTRIBUICAO_ULTIMA', JSON.stringify({ ts: Date.now(), de: 'igualados', total: r.movidos, por: r.recebeu }));
  return r;
}
function equalizarMenu() {
  const ui = SpreadsheetApp.getUi();
  const lock = menuTrava_('equalizar', [], 'Igualar Novo lead'); if (!lock) return;
  try {
    const r = equalizarExec_();
    ui.alert(`✅ Novo lead igualado: ${r.total} lead(s) parados, ${r.movidos} mudaram de vendedora.\n\n` + Object.keys(r.antes).map(v => `• ${v}: ${r.antes[v]} → ${r.depois[v]}`).join('\n') + '\n\nO responsável no PipeRun é atualizado na próxima rodada (até 5 min).');
  } catch (e) { ui.alert('❌ ' + e.message); } finally { lock.releaseLock(); }
}

// ===================== ASSISTENTE DE VENDAS (orçamentos Hapvida → valor no PipeRun) =====================
// Lê o histórico de orçamentos do Assistente de Vendas (login da Roseli), escolhe o orçamento válido de
// cada cliente (o mais avançado que não foi cancelado) e coloca o valor mensal no card do PipeRun
// SOMENTE quando o card está com R$ 0,00. Não move etapa e nunca sobrescreve valor preenchido.

const ABA_ORC = '_orcamentos';

/** Menu: guarda e-mail e senha do Assistente de Vendas (Propriedades do script) e testa o login. */
function configurarAssistenteMenu() {
  const ui = SpreadsheetApp.getUi();
  const props = PropertiesService.getScriptProperties();
  const r1 = ui.prompt('Assistente de Vendas (1/2)', 'E-mail de login do Assistente de Vendas Hapvida:', ui.ButtonSet.OK_CANCEL);
  if (r1.getSelectedButton() !== ui.Button.OK || !r1.getResponseText().trim()) return;
  const r2 = ui.prompt('Assistente de Vendas (2/2)', 'Senha desse login:', ui.ButtonSet.OK_CANCEL);
  if (r2.getSelectedButton() !== ui.Button.OK || !r2.getResponseText()) return;
  props.setProperties({ ASI_EMAIL: r1.getResponseText().trim(), ASI_SENHA: r2.getResponseText() });
  ['ASI_COOKIE', 'ASI_COOKIE_TS', 'ASI_PROMOTER', 'ASI_ACAO'].forEach(k => props.deleteProperty(k));
  try {
    const lista = asiContratos_(props);
    ui.alert('✅ Assistente de Vendas conectado!\n\n' + `${lista.length} orçamento(s) encontrados.\n\n` +
      'A cada 30 min a automação confere os orçamentos e preenche o valor dos cards do PipeRun que estão com R$ 0,00 (sem mover etapa).');
  } catch (e) { ui.alert('❌ Não consegui entrar no Assistente de Vendas:\n\n' + e.message); }
}

/** Menu: roda a conferência dos valores na hora. */
function valoresOrcamentoMenu() {
  const ui = SpreadsheetApp.getUi();
  if (!PropertiesService.getScriptProperties().getProperty('ASI_EMAIL')) return ui.alert('Configure antes: ⚙️ Leads GNDI → Assistente de Vendas: configurar acesso.');
  const lock = menuTrava_('valoresOrcamento', [], 'Assistente de Vendas: preencher valores'); if (!lock) return;
  try {
    const r = valoresDoOrcamento_();
    ui.alert(`✅ Conferência feita.\n\nOrçamentos lidos: ${r.orcamentos} (${r.clientes} clientes)\nCom lead na planilha: ${r.comLead}\nValores preenchidos agora: ${r.preenchidos}\n\nDetalhes na aba oculta "${ABA_ORC}".`);
  } catch (e) { ui.alert('❌ ' + e.message); }
  finally { lock.releaseLock(); }
}

/** Chave do telefone: DDD + 8 últimos dígitos (casa com e sem o 9 e com/sem +55). */
function telChave_(v) {
  let d = String(v || '').replace(/\D/g, '');
  if (d.length >= 12 && d.startsWith('55')) d = d.slice(2);
  d = d.replace(/^0+/, '');
  return d.length >= 10 ? d.slice(0, 2) + d.slice(-8) : '';
}

/** Telefones citados num texto (ex.: resumo do bot): só celular/fixo brasileiro válido. */
function telefonesNoTexto_(t) {
  const out = [];
  (String(t || '').match(/(?:\+?55[\s.-]*)?\(?\d{2}\)?[\s.-]*\d{4,5}[\s.-]?\d{4}/g) || []).forEach(m => {
    let d = m.replace(/\D/g, ''); if (d.length >= 12 && d.startsWith('55')) d = d.slice(2);
    if ((d.length === 11 && d[2] === '9') || (d.length === 10 && /[2-5]/.test(d[2]))) out.push(telChave_(d));
  });
  return out;
}
/** Telefone → oportunidade do projeto Hapvida: telefone principal do lead e, se não bater, celular/WhatsApp ou número citado no resumo do bot. */
function mapaTelDeal_() {
  const reg = SpreadsheetApp.getActive().getSheetByName(CFG.ABA_REG);
  const regs = reg ? lerRegistros_(reg) : [];
  const porId = {}, mapa = {};
  regs.forEach(r => { if (r[7]) porId[String(r[0])] = { deal: String(r[7]), vend: String(r[8] || r[9] || '') }; });
  regs.forEach(r => { const t = telChave_(r[2]); if (t && r[7] && !mapa[t]) mapa[t] = porId[String(r[0])]; });
  try {
    const pl = leadsDaPlanilha_();
    Object.keys(pl).forEach(id => {
      const alvo = porId[id]; if (!alvo) return;
      (pl[id].ficha || []).forEach(([k, v]) => {
        if (!/telefone|celular|whats|contato|resumo/i.test(k)) return;
        telefonesNoTexto_(v).forEach(t => { if (t && !mapa[t]) mapa[t] = alvo; });
      });
    });
  } catch (e) { Logger.log('Telefones extras: ' + e); }
  return mapa;
}

/**
 * v98: lê uma linha do retorno do ASI (formato RSC do Next.js). Desde 03/11 o ASI manda blocos de texto ("2:T40c,Especialidades…")
 * sem quebra de linha antes da linha de dados — então "1:{…}" não fica mais no começo da linha. Procura cada "<id>:{" / "<id>:["
 * e fica com o primeiro trecho que for JSON válido (até a próxima quebra de linha). `filtro` (opcional) = texto que precisa existir no trecho.
 */
function rscLinha_(txt, id, filtro) {
  txt = String(txt || '');
  if (id == null) { for (let k = 1; k < 16; k++) { const x = rscLinha_(txt, k.toString(16), filtro); if (x) return x; } return rscLinha_(txt, 0, filtro); }
  const alvo = [String(id) + ':{', String(id) + ':['];
  for (const a of alvo) {
    let i = txt.indexOf(a);
    while (i >= 0) {
      const ini = i + String(id).length + 1, fim = txt.indexOf('\n', ini);
      const trecho = txt.slice(ini, fim < 0 ? txt.length : fim);
      if (!filtro || trecho.indexOf(filtro) >= 0) { try { return JSON.parse(trecho); } catch (e) {} }
      i = txt.indexOf(a, i + 1);
    }
  }
  return null;
}
function asiJson_(v) { if (typeof v !== 'string') return v; try { return JSON.parse(v); } catch (e) { return null; } }
function asiStatus_(c) {
  const o = asiJson_(c.hapvida_budget_status);
  if (!o || o['codigo-status-orcamento'] == null) return { codigo: 0, nome: 'Sem status' };
  return { codigo: Number(o['codigo-status-orcamento']), nome: String(o['descricao-status-orcamento'] || '') };
}
function asiValor_(c) { const b = asiJson_(c.current_budget) || {}; return Math.round((Number(b.total) || 0) * 100) / 100; }

/** Orçamento válido do cliente: o de status mais avançado que não foi cancelado; empate → o mais recente. */
function orcamentoValido_(lista) {
  const rank = c => { const i = CFG.ASI_ORDEM_STATUS.indexOf(asiStatus_(c).codigo); return i < 0 ? 1 : i; };
  const validos = lista.filter(c => CFG.ASI_STATUS_CANCELADOS.indexOf(asiStatus_(c).codigo) < 0);
  validos.sort((a, b) => rank(b) - rank(a) || String(b.updated_at || b.created_at).localeCompare(String(a.updated_at || a.created_at)));
  return validos[0] || null;
}

function asiCookies_(jar, resp) {
  const h = resp.getAllHeaders ? resp.getAllHeaders() : {};
  let sc = h['Set-Cookie'] || h['set-cookie'] || [];
  if (!Array.isArray(sc)) sc = [sc];
  sc.forEach(c => { const p = String(c).split(';')[0], i = p.indexOf('='); if (i > 0) jar[p.slice(0, i).trim()] = p.slice(i + 1).trim(); });
  return jar;
}
function asiCookieTxt_(jar) { return Object.keys(jar).map(k => k + '=' + jar[k]).join('; '); }

/** Login NextAuth (credenciais) → cookie de sessão + id do promotor. */
function asiLogin_(props) {
  const email = props.getProperty('ASI_EMAIL'), senha = props.getProperty('ASI_SENHA');
  if (!email || !senha) throw new Error('Acesso ao Assistente de Vendas não configurado.');
  const jar = {};
  const r1 = ufFetch_(CFG.ASI_URL + '/api/auth/csrf', { muteHttpExceptions: true, followRedirects: false });
  asiCookies_(jar, r1);
  const csrf = (asiJson_(r1.getContentText()) || {}).csrfToken;
  if (!csrf) throw new Error(`Assistente de Vendas fora do ar (HTTP ${r1.getResponseCode()}).`);
  const r2 = ufFetch_(CFG.ASI_URL + '/api/auth/callback/credentials', {
    method: 'post', muteHttpExceptions: true, followRedirects: false, headers: { Cookie: asiCookieTxt_(jar) },
    payload: { csrfToken: csrf, email, password: senha, callbackUrl: CFG.ASI_URL + '/minha-area', json: 'true', redirect: 'false' } });
  asiCookies_(jar, r2);
  const r3 = ufFetch_(CFG.ASI_URL + '/api/auth/session', { muteHttpExceptions: true, followRedirects: false, headers: { Cookie: asiCookieTxt_(jar) } });
  const user = ((asiJson_(r3.getContentText()) || {}).user) || null;
  if (!user || !user.id) throw new Error('Login do Assistente de Vendas recusado (e-mail ou senha).');
  props.setProperties({ ASI_COOKIE: JSON.stringify(jar), ASI_COOKIE_TS: String(Date.now()), ASI_PROMOTER: String(user.id) });
  return jar;
}

/** Código interno da busca de orçamentos (muda a cada atualização do sistema): acha nos arquivos da página. */
function asiAcharAcao_(props, jar, pagina, nome, chave) {
  pagina = pagina || '/asi/historico-orcamentos'; nome = nome || 'getAllContracts'; chave = chave || 'ASI_ACAO';
  const r = ufFetch_(CFG.ASI_URL + pagina, { muteHttpExceptions: true, headers: { Cookie: asiCookieTxt_(jar) } });
  const html = r.getContentText();
  const urls = (html.match(/\/_next\/static\/chunks\/[^"'\\\s]+?\.js(?:\?[^"'\\\s]*)?/g) || []).filter((u, i, a) => a.indexOf(u) === i);
  const re = new RegExp('createServerReference\\)\\(\\s*"([0-9a-f]{20,})"[^)]*?"' + nome + '"\\s*\\)');
  for (let i = 0; i < urls.length; i += 15) {
    const rs = ufFetchAll_(urls.slice(i, i + 15).map(u => ({ url: CFG.ASI_URL + u, muteHttpExceptions: true })));
    for (const x of rs) { const m = x.getContentText().match(re); if (m) { props.setProperty(chave, m[1]); return m[1]; } }
  }
  throw new Error(`Não achei a busca de ${nome === 'getAllBudgets' ? 'cotações' : nome === 'getAllContracts' ? 'orçamentos' : 'jornada do cliente'} no Assistente de Vendas (o sistema mudou). Me envie esta mensagem.`);
}

/** Uma página do histórico (até 100). Devolve {contracts, next_cursor} ou null se a sessão/código não valerem. */
function asiPagina_(acao, jar, promoter, cursor) {
  const u = '$undefined';
  const corpo = [{ promoter_id: promoter, limit: 100, cursor_created_at: cursor ? cursor.created_at : u, cursor_contract_id: cursor ? cursor.contract_id : u,
    start_date: u, end_date: u, status: u, phone: u, cpf: u, person_name: u, nu_orcamento: u }];
  const r = ufFetch_(CFG.ASI_URL + '/asi/historico-orcamentos', { method: 'post', muteHttpExceptions: true, followRedirects: false,
    contentType: 'text/plain;charset=UTF-8', payload: JSON.stringify(corpo),
    headers: { 'Next-Action': acao, Accept: 'text/x-component', Origin: CFG.ASI_URL, Cookie: asiCookieTxt_(jar) } });
  if (r.getResponseCode() >= 500) throw new Error(`Assistente de Vendas fora do ar (HTTP ${r.getResponseCode()}).`);
  const j = rscLinha_(r.getContentText(), null, '"contracts"');
  return j && Array.isArray(j.contracts) ? j : null;
}

/** Todos os orçamentos (refaz login e reencontra o código interno sozinho quando precisar). */
function asiContratos_(props) {
  let jar = asiJson_(props.getProperty('ASI_COOKIE') || 'null');
  if (!jar || Date.now() - Number(props.getProperty('ASI_COOKIE_TS') || 0) > 12 * 3600000) jar = asiLogin_(props);
  let acao = props.getProperty('ASI_ACAO') || asiAcharAcao_(props, jar);
  const todos = []; let cursor = null;
  for (let pag = 0; pag < 30; pag++) {
    let p = asiPagina_(acao, jar, props.getProperty('ASI_PROMOTER'), cursor);
    if (!p) { jar = asiLogin_(props); p = asiPagina_(acao, jar, props.getProperty('ASI_PROMOTER'), cursor); }       // sessão vencida
    if (!p) { acao = asiAcharAcao_(props, jar); p = asiPagina_(acao, jar, props.getProperty('ASI_PROMOTER'), cursor); }   // sistema atualizado
    if (!p) throw new Error('O Assistente de Vendas não devolveu os orçamentos. Me envie esta mensagem.');
    todos.push.apply(todos, p.contracts);
    if (!p.next_cursor || !p.contracts.length) break;
    cursor = p.next_cursor;
  }
  return todos;
}

/** Uma página do histórico de COTAÇÕES (estudos). Devolve {items, next_cursor} ou null. */
function asiPaginaCot_(acao, jar, promoter, cursor) {
  const u = '$undefined';
  const corpo = [{ promoter_id: promoter, limit: 100, cursor_created_at: cursor ? cursor.created_at : u, cursor_budget_id: cursor ? (cursor.budget_id || cursor.id) : u, start_date: u, end_date: u, phone: u }];
  const r = ufFetch_(CFG.ASI_URL + '/asi/historico-cotacoes', { method: 'post', muteHttpExceptions: true, followRedirects: false,
    contentType: 'text/plain;charset=UTF-8', payload: JSON.stringify(corpo),
    headers: { 'Next-Action': acao, Accept: 'text/x-component', Origin: CFG.ASI_URL, Cookie: asiCookieTxt_(jar) } });
  if (r.getResponseCode() >= 500) throw new Error(`Assistente de Vendas fora do ar (HTTP ${r.getResponseCode()}).`);
  const j = rscLinha_(r.getContentText(), null, '"items"');
  return j && Array.isArray(j.items) ? j : null;
}
/** Todas as cotações (estudos) do Assistente de Vendas. */
function asiCotacoes_(props) {
  let jar = asiJson_(props.getProperty('ASI_COOKIE') || 'null');
  if (!jar || Date.now() - Number(props.getProperty('ASI_COOKIE_TS') || 0) > 12 * 3600000) jar = asiLogin_(props);
  let acao = props.getProperty('ASI_ACAO_COT') || asiAcharAcao_(props, jar, '/asi/historico-cotacoes', 'getAllBudgets', 'ASI_ACAO_COT');
  const todos = [], vistos = {}; let cursor = null;
  for (let pag = 0; pag < 30; pag++) {
    let p = asiPaginaCot_(acao, jar, props.getProperty('ASI_PROMOTER'), cursor);
    if (!p) { jar = asiLogin_(props); p = asiPaginaCot_(acao, jar, props.getProperty('ASI_PROMOTER'), cursor); }
    if (!p) { acao = asiAcharAcao_(props, jar, '/asi/historico-cotacoes', 'getAllBudgets', 'ASI_ACAO_COT'); p = asiPaginaCot_(acao, jar, props.getProperty('ASI_PROMOTER'), cursor); }
    if (!p) throw new Error('O Assistente de Vendas não devolveu as cotações. Me envie esta mensagem.');
    const novos = p.items.filter(it => { const b = asiJson_(it.budget) || {}; const k = b.id || JSON.stringify(b).slice(0, 80); if (vistos[k]) return false; vistos[k] = 1; return true; });
    todos.push.apply(todos, novos);
    if (!p.next_cursor || !novos.length) break;
    cursor = p.next_cursor;
  }
  return todos;
}
const ABA_COT_HIST = '_cot_hist';
/** Um registro por cotação (estudo): base da separação estudo × orçamento nos relatórios. */
function gravarHistoricoCot_(itens) {
  const aba = abaOculta_(ABA_COT_HIST, ['ID cotação', 'Criado em', 'Chave tel.', 'Telefone', 'Cliente', 'Concluída']);
  const n = aba.getLastRow(), atual = {}, ordem = [];
  (n > 1 ? aba.getRange(2, 1, n - 1, 6).getValues() : []).forEach(r => { if (r[0]) { atual[String(r[0])] = r.map(String); ordem.push(String(r[0])); } });
  itens.forEach(it => {
    const b = asiJson_(it.budget) || {}, l = asiJson_(it.lead) || {}; const d = asiData_(b.created_at); if (!b.id || !d) return;
    const id = String(b.id); if (!atual[id]) ordem.push(id);
    atual[id] = [id, Utilities.formatDate(d, CFG.TZ, 'yyyy-MM-dd HH:mm'), telChave_(l.phone), String(l.phone || ''), String(l.name || ''), b.completed === false ? 'não' : 'sim'];
  });
  ordem.sort((a, b) => atual[a][1].localeCompare(atual[b][1]));
  if (ordem.length) aba.getRange(2, 1, ordem.length, 6).setNumberFormat('@').setValues(ordem.map(k => atual[k]));
  return ordem.length;
}
function linhasCotHist_() {
  const aba = SpreadsheetApp.getActive().getSheetByName(ABA_COT_HIST);
  if (!aba) return null;
  return aba.getLastRow() > 1 ? aba.getRange(2, 1, aba.getLastRow() - 1, 6).getValues() : [];
}

// ===================== JORNADA NO ASI → ABORDAGEM NO CARD =====================
// Para cada lead PF, consulta no Assistente de Vendas onde o cliente parou (cotação / contratação)
// e coloca no card do PipeRun uma nota com a abordagem pronta, no nome da vendedora e do cliente.
// Só grava de novo quando a etapa muda. Na aba oculta ficam só a etapa e os NOMES dos campos (sem CPF, documentos ou saúde).
const ABA_JORNADA = '_jornada';
const JORNADA_CAB = ['Oportunidade', 'Chave tel.', 'Etapa ASI', 'Onde parou', 'Já preenchido', 'Falta', 'Assinatura', 'Consultado em', 'Nota em', 'Checklist', 'Vendedora da nota'];
const JORNADA_MARCA = '💬 Abordagem sugerida (jornada no ASI)';
const JORNADA_CAMPOS = [   // ordem das perguntas da cotação
  ['tipo', 'para quem é o plano', ['Q004_PLAN_TYPE_LEVEL']],
  ['idade', 'idade', ['Q005_AGE']],
  ['cidade', 'cidade', ['Q006_UF_CITY', 'INTERNAL_ESTADO_CIDADE']],
  ['ocupacao', 'ocupação', ['Q008_PERSON_TYPE_OCCUPATION']],
  ['planoAtivo', 'se já tem plano de saúde', ['Q013_ACTIVE_HEALTH_PLAN']],
  ['email', 'e-mail', ['Q014_EMAIL_ADDRESS']],
  ['cobertura', 'cobertura e acomodação', ['Q010_COVERAGE_ACCOMMODATION_TYPE']],
  ['copart', 'coparticipação', ['Q011_COPARTICIPATION_TYPE']],
  ['odonto', 'odonto', ['Q012_DENTAL_COVERAGE_INTEREST']],
  ['planos', 'escolha do plano', ['Q018_PLANS_SELECTED']],
];
const JORNADA_ETAPAS = ['Sem cotação no ASI', 'Cotação incompleta', 'Só falta escolher o plano', 'Cotação concluída', 'Contratação iniciada', 'Pronto para finalizar', 'Orçamento emitido'];

/** Data da planilha (Date ou 'dd/MM/yyyy HH:mm') → ms; 0 se não der para ler. */
function tsData_(v) {
  if (Object.prototype.toString.call(v) === '[object Date]') return isNaN(v.getTime()) ? 0 : v.getTime();
  const m = String(v || '').match(/(\d{2})\/(\d{2})\/(\d{4})(?:\s+(\d{1,2}):(\d{2}))?/);
  return m ? new Date(Date.UTC(+m[3], +m[2] - 1, +m[1], (+m[4] || 0) + 3, +m[5] || 0)).getTime() : 0;
}
/** Cota diária do Google (urlfetch) esgotada hoje? Enquanto estiver, só a entrada de leads tenta rodar. */
// cota de chamadas esgotada: pausa as partes não essenciais por 1h e tenta de novo (a cota do Google renova ao longo do dia;
// se ainda estiver esgotada, pausa mais 1h). A entrada de leads nunca pausa.
function cotaRecusada_(props) {
  const ts = Number(props.getProperty('COTA_ESGOTADA_TS' + sufConta_()) || 0);
  return !!ts && Date.now() - ts < 60 * 60000;
}
/** Google recusou na última hora OU (v98) estamos perto do limite das últimas 24h: só o essencial roda. */
function cotaEsgotada_(props) { return cotaRecusada_(props) || freio_(props); }
function marcarCota_(props, e) {
  if (!/muitas vezes|too many times/i.test(String((e && e.message) || e))) return;
  props.setProperty('COTA_ESGOTADA_DIA' + sufConta_(), Utilities.formatDate(new Date(), CFG.TZ, 'yyyy-MM-dd')); props.setProperty('COTA_ESGOTADA_TS' + sufConta_(), String(Date.now()));
}
/** Chamadas da jornada hoje (teto diário). */
function jornadaGasto_(props, n) {
  const hoje = Utilities.formatDate(new Date(), CFG.TZ, 'yyyy-MM-dd'); const g = asiJson_(props.getProperty('JORNADA_FETCH_DIA') || 'null') || {};
  const atual = g.dia === hoje ? Number(g.n) || 0 : 0;
  if (n) props.setProperty('JORNADA_FETCH_DIA', JSON.stringify({ dia: hoje, n: atual + n }));
  return atual + (n || 0);
}
/** Fila grande da jornada (ex.: 1ª passada): roda a cada rodada (5 min) com mais tempo, até zerar. */
function jornadaAtrasada_(props) { const p = asiJson_(props.getProperty('JORNADA_RESUMO') || 'null'); return !p || Number(p.pendentes) > 30; }
function listaPt_(a) { a = a.filter(Boolean); return a.length <= 1 ? (a[0] || '') : a.slice(0, -1).join(', ') + ' e ' + a[a.length - 1]; }

/** Classifica a jornada (função pura). budget/structured: resposta de /api/user-by-phone; contrato: data de getFullContractByBudgetId (ou null). */
function jornadaEtapa_(budget, structured, contrato) {
  const out = { etapa: 'Sem cotação no ASI', onde: 'não iniciou a cotação no assistente', tem: [], falta: [], plano: null };
  if (!budget) return out;
  const resp = {};
  (budget.answer || []).forEach(a => { if (a && a.question && (a.answers || []).join('').trim()) resp[a.question] = a.answers; });
  JORNADA_CAMPOS.forEach(([k, rot, qs]) => { if (qs.some(q => resp[q])) out.tem.push(rot); });
  if (resp.Q009_DEPENDENTS_COUNT_AGE) out.tem.splice(2, 0, 'idade dos dependentes');
  // plano mais barato entre os que ele viu/escolheu
  // plano: só os que o cliente escolheu/viu na cotação (os mesmos da tela "Planos de interesse"), o mais em conta
  const ok = p => p.nome && p.total > 0, ord = (a, b) => a.total - b.total;
  let pl = ((asiJson_(structured) || {}).plans || []).map(p => ({ nome: String(p.name || '').replace(/\s+/g, ' ').trim(), total: Number((p.pricing || {}).total) || 0 })).filter(ok).sort(ord);
  if (!pl.length) pl = (budget.plans || []).map(p => ({ nome: String(p.name || p.plan_name || '').replace(/\s+/g, ' ').trim(), total: Number(((p.budget || {}).total)) || 0 })).filter(ok).sort(ord);
  out.plano = pl[0] || null;
  if (contrato) {
    // v92: contratação iniciada = plano ESCOLHIDO; o valor é o do orçamento do contrato (o mesmo do boleto), não o mais barato visto
    const cb = Number((contrato.currentBudget || {}).total) || 0;
    if (cb > 0) {
      const sp = contrato.selectedPlan || {}, todos = ((asiJson_(structured) || {}).plans || []);
      const igual = todos.find(p => Math.abs((Number((p.pricing || {}).total) || 0) - cb) < 0.02);
      out.plano = { nome: String(sp.Name || sp.name || sp.PlanName || (igual && igual.name) || (out.plano && out.plano.nome) || 'Plano escolhido').replace(/\s+/g, ' ').trim(), total: Math.round(cb * 100) / 100, real: true };
    }
    if (contrato.hapvidaNuOrcamento) { out.etapa = 'Orçamento emitido'; out.onde = 'proposta já enviada para a Hapvida'; return out; }
    const ps = contrato.persons || [];
    const itens = [
      ['dados pessoais e CPF de cada pessoa', ps.length > 0 && ps.every(p => p.name && p.dateOfBirth && p.cpf)],
      ['documento com foto', ps.length > 0 && ps.every(p => p.frontDocumentFile)],
      ['declaração de saúde', ps.length > 0 && ps.every(p => p.healthDeclaration)],
      ['endereço', !!contrato.cep],
      ['comprovante de residência', !!contrato.proofOfResidenceFile],
    ];
    const feitos = itens.filter(i => i[1]).map(i => i[0]);
    out.falta = itens.filter(i => !i[1]).map(i => i[0]);
    out.tem = ['cotação completa', 'plano escolhido'].concat(feitos);
    if (!out.falta.length) { out.etapa = 'Pronto para finalizar'; out.onde = 'tudo preenchido e anexado — só finalizar e enviar para a Hapvida'; }
    else { out.etapa = 'Contratação iniciada'; out.onde = 'parou na contratação: ' + out.falta[0]; }
    return out;
  }
  if (budget.completed) { out.etapa = 'Cotação concluída'; out.onde = 'cotação pronta, não clicou em continuar a contratação'; out.falta = ['iniciar a contratação']; return out; }
  const faltam = JORNADA_CAMPOS.filter(([k, rot, qs]) => !qs.some(q => resp[q])).map(c => c[1]);
  out.falta = faltam;
  if (faltam.length === 1 && faltam[0] === 'escolha do plano') { out.etapa = 'Só falta escolher o plano'; out.onde = 'viu os valores e não escolheu o plano'; }
  else { out.etapa = 'Cotação incompleta'; out.onde = 'parou na pergunta: ' + (faltam[0] || '—'); }
  return out;
}

/** Saudação pelo horário de Brasília: Boa tarde das 12h às 19h; Bom dia no resto (à noite vale para a manhã seguinte). */
function saudacao_(d) {
  const h = Number(Utilities.formatDate(d || new Date(), CFG.TZ, 'HH'));
  // das 19h às 12h é "Bom dia": o que é gerado à noite a vendedora manda na manhã seguinte
  return h >= 12 && h < 19 ? 'Boa tarde' : 'Bom dia';
}
const JORNADA_PEDE = { 'para quem é o plano': 'para quem é o plano', 'idade': 'sua idade', 'cidade': 'sua cidade', 'ocupação': 'sua ocupação',
  'se já tem plano de saúde': 'se já tem plano hoje', 'e-mail': 'seu e-mail', 'cobertura e acomodação': 'o tipo de cobertura e acomodação que prefere',
  'coparticipação': 'se prefere com ou sem coparticipação', 'odonto': 'se quer incluir odonto', 'escolha do plano': 'qual plano prefere' };
const JORNADA_JA = { 'para quem é o plano': 'para quem é o plano', 'idade': 'a idade', 'idade dos dependentes': 'a idade dos dependentes', 'cidade': 'a cidade' };
const JORNADA_DOC = { 'dados pessoais e CPF de cada pessoa': ['seus dados pessoais e CPF', 'os dados pessoais e o CPF de cada pessoa'], 'documento com foto': ['documento com foto', 'o documento com foto'],
  'declaração de saúde': ['declaração de saúde', 'a declaração de saúde'], 'endereço': ['endereço', 'o endereço'], 'comprovante de residência': ['comprovante de residência', 'o comprovante de residência'] };

/**
 * v115: mensagens de abordagem do Kalyl (07/11), personalizadas com o que o cliente fez no ASI.
 * B (jornada no ASI): 8 a 14 · C (status da proposta na Hapvida): 15 a 19 · D: 20 (processado).
 * A (dados do Planium: PF/PJ, temperatura, vidas, sem cidade, madrugada, repetido) = msgPlanium_ (reserva quando o ASI não responde).
 */
const HAP_CENARIO = { 6: 15, 12: 14, 1: 14, 0: 14, 3: 16, 5: 17, 10: 17, 11: 18, 17: 18, 2: 19, 13: 19, 14: 19, 15: 19, 8: 20, 9: 20 };
const CENARIO_NOME = { 1: 'PF', 2: 'PJ', 3: 'Temperatura do lead', 4: 'Vidas informadas', 5: 'Sem cidade informada', 6: 'Lead de madrugada', 7: 'Lead repetido',
  8: 'Sem cotação no ASI', 9: 'Cotação incompleta', 10: 'Só falta escolher o plano', 11: 'Cotação concluída', 12: 'Contratação iniciada', 13: 'Pronto para finalizar',
  14: 'Proposta enviada para a Hapvida', 15: 'Aguardando confirmação/assinatura', 16: 'Aguardando pagamento', 17: 'Auditoria médica', 18: 'Proposta com pendência', 19: 'Cancelada/recusada', 20: 'Processado — boas-vindas' };
function primeiroNome_(n) { const x = String(n || '').replace(/\s+/g, ' ').trim().split(' ')[0] || ''; return x ? x.charAt(0).toUpperCase() + x.slice(1).toLowerCase() : ''; }
/** Cenário da jornada (8–20). */
function cenarioJornada_(j) {
  switch (j.etapa) {
    case 'Sem cotação no ASI': return 8; case 'Cotação incompleta': return 9; case 'Só falta escolher o plano': return 10;
    case 'Cotação concluída': return 11; case 'Contratação iniciada': return 12; case 'Pronto para finalizar': return 13;
    default: return j.hap && HAP_CENARIO[j.hap.cod] ? HAP_CENARIO[j.hap.cod] : 14;
  }
}
function jornadaMensagem_(j, vend, cli, cidade, quando) {
  const nome = primeiroNome_(cli), oi = nome ? `Oi, ${nome}!` : 'Oi!';
  const pl = j.plano && j.plano.nome ? j.plano : null;
  const valor = pl && pl.total > 0 ? brl_(pl.total) + '/mês' : '';
  switch (cenarioJornada_(j)) {
    case 8:
      return `${oi} Tudo bem? 😊\n\nRecebi sua solicitação e vi que ainda não avançamos para a etapa de cotação.\n\nQuero facilitar esse processo para você. Podemos preencher as informações juntos e encontrar as opções disponíveis para o seu perfil.\n\nPosso te acompanhar agora nessa etapa?`;
    case 9: {
      const pend = listaPt_(j.falta.slice(0, 3).map(f => JORNADA_PEDE[f] || f)) || 'uma informação';
      return `${oi} Estamos quase lá! 😃\n\nSua cotação já começou, mas ficou faltando apenas ${pend} para conseguirmos concluir a análise e liberar os valores.\n\nMe envia essa informação por aqui mesmo que eu te ajudo a finalizar.\n\nVamos concluir isso?`;
    }
    case 10:
      return `${oi} Tudo bem? 😃\n\nVi que você já chegou até a etapa de visualizar os valores dos planos. Agora estamos na parte mais importante: escolher a opção que realmente atende ao que você procura.\n\n` +
        (pl ? `Analisando seu perfil, minha indicação é o ${pl.nome}, principalmente por ser a opção com a melhor mensalidade entre os planos que você viu${valor ? ' (' + valor + ')' : ''}.\n\n` : '') +
        `Quero te ajudar a resolver isso sem complicação. Podemos seguir com essa opção e iniciar sua contratação?`;
    case 11:
      return `${oi} Excelente! 😃\n\nVi que você concluiu sua cotação e já escolheu o ${pl ? pl.nome + (valor ? ' (' + valor + ')' : '') : 'seu plano'}.\n\nAgora falta apenas avançarmos com a contratação para dar andamento à sua proposta.\n\nVou te acompanhar pessoalmente nessa etapa para facilitar tudo. Podemos começar?`;
    case 12: {
      const feitos = j.tem.filter(t => JORNADA_DOC[t]).map(t => JORNADA_DOC[t][1]), falta = j.falta.map(f => (JORNADA_DOC[f] || [f, f])[1]);
      return `${oi} Estamos bem perto de concluir sua contratação! 🙌\n\n${feitos.length ? 'Já recebemos ' + listaPt_(feitos) + ' e falta apenas ' : 'Falta apenas '}${listaPt_(falta)} para conseguirmos finalizar sua documentação.\n\nPode me enviar ${listaPt_(falta)} por aqui mesmo?\n\nAssim que receber, sigo com a próxima etapa para você!`;
    }
    case 13:
      return `${nome || 'Olá'}, ótima notícia! 😃\n\nSua documentação está completa e já podemos seguir para o envio da proposta à Hapvida.\n\nSó quero confirmar os dados finais:\n\n` +
        (pl ? `Plano: ${pl.nome}\n` : '') + `Titular: ${String(cli || nome || '').trim()}\n` + (valor ? `Valor: ${valor}\n` : '') + `Vigência prevista: te confirmo no envio\n\nEstá tudo correto? Posso encaminhar sua proposta?`;
    case 15:
      return `${oi} Tenho uma atualização para você! 😃\n\nSua proposta está aguardando apenas sua confirmação/assinatura para continuar o processo de contratação.\n\nJá estamos na reta final!\n\nVou te encaminhar o acesso para assinatura por aqui.\n\nConsegue concluir essa etapa agora? Se tiver qualquer dificuldade, me chama que te ajudo!`;
    case 16:
      return `${oi} Tudo bem? 😊\n\nSeu boleto da contratação Hapvida já foi emitido e estamos aguardando a confirmação do pagamento para dar sequência ao processo.\n\nQuero evitar qualquer atraso na sua contratação.\n\nVocê conseguiu realizar o pagamento ou precisa que eu te encaminhe o boleto novamente?`;
    case 17:
      return `${oi} Tudo bem?\n\nPassando para te atualizar: sua proposta está na etapa de auditoria médica da Hapvida.\n\nEssa etapa faz parte da análise da operadora. Estou acompanhando o andamento e, caso seja necessária alguma informação ou ação da sua parte, vou te orientar.\n\nPor enquanto, pode ficar tranquilo. Seguimos acompanhando sua proposta!`;
    case 18:
      return `${oi} Tudo bem? 😊\n\nTivemos uma solicitação de ajuste na sua proposta pela Hapvida.\n\nA pendência identificada foi: ${(j.hap && j.hap.critica) || '[descreva aqui a pendência]'}.\n\nÉ um ponto que precisamos corrigir para que o processo possa continuar.\n\nPreciso que você me confirme a informação correta ou me encaminhe o documento necessário.\n\nConseguimos resolver isso agora?`;
    case 19:
      return `${oi} Tudo bem?\n\nVi que nossa proposta não avançou e gostaria de entender melhor o que aconteceu.\n\nMinha intenção não é insistir em algo que não faça sentido para você, mas verificar se existe uma alternativa que resolva o que te impediu de seguir.\n\nFoi principalmente pelo valor, pela rede de atendimento ou aconteceu alguma mudança nos seus planos?\n\nDependendo do motivo, podemos avaliar uma nova possibilidade!`;
    case 20:
      return `${nome || 'Olá'}, tenho uma ótima notícia! 🎉\n\nSua contratação com a Hapvida foi processada!\n\nQuero agradecer pela confiança e pela oportunidade de cuidar dessa contratação com você.\n\nA partir de agora, sigo acompanhando os próximos passos para que você tenha uma ótima experiência com seu plano.\n\nVou te orientar sobre a vigência, acesso aos canais de atendimento e demais informações importantes para começar a utilizar seu benefício corretamente.\n\nSeja muito bem-vindo(a) à Hapvida! Conte comigo! 💙`;
    default:
      return `${oi} Passando com uma atualização importante! 😊\n\nSua proposta já foi encaminhada para a Hapvida e agora estamos acompanhando o andamento da análise.\n\nEstou monitorando seu processo e, assim que tivermos uma atualização, entro em contato com você.\n\nPode ficar tranquilo, vou te acompanhar até a conclusão!`;
  }
}
/** v115: cenário A (dados do Planium) — usado quando o ASI ainda não respondeu. Ordem: PJ, repetido, sem cidade, madrugada, temperatura, vidas, PF. */
function msgPlanium_(L, ctx) {
  ctx = ctx || {};
  const nome = primeiroNome_(L.nome), oi = nome ? `Oi, ${nome}!` : 'Oi!', vend = primeiroNome_(ctx.vend || L.vendedora);
  const campo = k => { const f = (L.ficha || []).find(x => semAcento_(x[0]) === semAcento_(k)); return f ? f[1] : ''; };
  const vidas = Number(String(campo('Vidas')).replace(/\D/g, '')) || 0, empresa = String(campo('Empresa') || campo('Razão social') || '').trim();
  const h = L.recebido instanceof Date ? Number(Utilities.formatDate(L.recebido, CFG.TZ, 'HH')) : 12;
  const temp = semAcento_(L.temperatura || '');
  if (L.pj) return { c: 2, msg: `Olá, ${nome || 'tudo bem'}! Tudo bem? 😊\n\nRecebi sua solicitação de cotação para a ${empresa || 'sua empresa'}. Vou te ajudar a encontrar uma condição interessante para sua empresa, considerando o perfil dos beneficiários e a rede de atendimento.\n\nJá estou com seu atendimento em mãos! Só quero confirmar: a contratação seria para você e seus colaboradores ou também incluiria dependentes?` };
  if (ctx.repetido) return { c: 7, msg: `${oi} Tudo bem? 😃\n\nVi que você voltou a solicitar uma cotação com a Hapvida. Que bom ter você por aqui novamente!\n\nQuero aproveitar seu atendimento anterior para agilizar tudo. Me conta: você está buscando uma condição melhor do que a anterior ou mudou alguma coisa na sua necessidade?\n\nAssim consigo direcionar a melhor opção sem fazer você perder tempo.` };
  if (!L.cidade) return { c: 5, msg: `${oi} Tudo bem? 😊\n\nEstou com sua solicitação de plano Hapvida e só preciso confirmar uma informação para direcionar sua cotação corretamente.\n\nEm qual cidade você pretende utilizar o plano?\n\nEssa informação é importante para verificarmos as opções de atendimento disponíveis na sua região. Me passa a cidade que já dou sequência!` };
  if (h >= 23 || h < 6) return { c: 6, msg: `Bom dia, ${nome || 'tudo bem'}! Tudo bem? 😊\n\nVi sua solicitação de cotação do plano Hapvida e já estou por aqui para te ajudar!\n\nQuero entender o que você procura para encontrar uma opção que faça sentido para sua necessidade.\n\nVocê está buscando um plano para você ou para mais pessoas da família?` };
  if (/quente/.test(temp)) return { c: 3, msg: `${oi} Tudo bem? 😃\n\nVi seu interesse na contratação do plano Hapvida e quero te ajudar a aproveitar esse momento para avançarmos.\n\nJá temos o caminho para sua cotação. Me confirma uma coisa: podemos dar sequência na escolha do plano e iniciar sua contratação?` };
  if (/morno/.test(temp)) return { c: 3, msg: `${oi} Tudo bem?\n\nVi que você demonstrou interesse no plano Hapvida e gostaria de entender se conseguiu avaliar as opções.\n\nQuero te ajudar a encontrar o melhor equilíbrio entre mensalidade e atendimento. O que é mais importante para você nessa escolha: economizar ou ter uma rede que atenda melhor sua necessidade?` };
  if (/frio/.test(temp)) return { c: 3, msg: `Olá, ${nome || 'tudo bem'}! Tudo bem? 😊\n\nSou ${vend || 'a responsável'}, responsável pelo seu atendimento na Hapvida.\n\nVi que você solicitou informações sobre planos de saúde e passei para entender se ainda faz sentido buscar uma opção para você.\n\nPosso te apresentar algumas possibilidades de acordo com o que procura. Ainda está considerando contratar um plano?` };
  if (vidas === 1) return { c: 4, msg: `${oi} Tudo bem? 😊\n\nVi que sua cotação é para uma vida, somente para você.\n\nVamos buscar uma opção que ofereça um bom atendimento sem pesar desnecessariamente no seu orçamento.\n\nVocê já tem alguma preferência de mensalidade ou quer que eu te oriente pela melhor relação entre custo e benefício?` };
  if (vidas > 1) return { c: 4, msg: `${oi} Tudo bem? 😃\n\nVi que você está buscando um plano para você e sua família. Excelente!\n\nNesse caso, quero olhar o conjunto das vidas para encontrar uma opção que atenda todos adequadamente e tenha uma mensalidade interessante.\n\nJá estamos com ${vidas} pessoas na cotação. Posso te ajudar a avançar com a melhor opção para vocês?` };
  return { c: 1, msg: `${oi} Tudo bem? 😊\n\nVi que você demonstrou interesse em um plano de saúde pela Hapvida. Meu objetivo é encontrar uma opção que faça sentido para você, tanto em atendimento quanto em investimento mensal.\n\nMe conta uma coisa: você está buscando algo mais econômico ou prefere priorizar uma rede de atendimento mais completa?` };
}

/** v115: status Hapvida por nº de orçamento (aba _orc_hist), cacheado na execução. */
var __HAP = null;
function hapStatus_() {
  if (__HAP) return __HAP; __HAP = {};
  try { const a = SpreadsheetApp.getActive().getSheetByName(ABA_ORC_HIST); if (a && a.getLastRow() > 1) a.getRange(2, 1, a.getLastRow() - 1, 8).getValues().forEach(r => { if (r[7]) __HAP[String(r[7]).trim()] = { cod: Number(r[4]) || 0, nome: String(r[5] || '') }; }); } catch (e) {}
  return __HAP;
}
function jornadaNota_(j, msg, extra) {
  const linha = (r, v) => v ? `<b>${r}:</b> ${esc_(v)}<br>` : '';
  extra = extra || {};
  return `<b>${JORNADA_MARCA}</b><br>` + (j.etapa === 'Contratação iniciada' || j.etapa === 'Pronto para finalizar' ? '<b>🔥🔥 CLIENTE EM CONTRATAÇÃO NO ASI — CHAMAR AGORA 🔥🔥</b><br>' : '') + (j.etapa === 'Pronto para finalizar' ? '<b>⚠️ TUDO PREENCHIDO NO ASI — SÓ FINALIZAR</b><br>' : '') +
    (extra.nomeAsi ? `<b>⚠️ No ASI o nome está como "${esc_(extra.nomeAsi)}" — confira se é o mesmo cliente antes de enviar</b><br>` : '') +
    linha('Consultado no ASI em', extra.quando) +
    linha('Etapa no ASI', j.etapa) + linha('Onde parou', j.onde) + linha('Já preencheu', listaPt_(j.tem)) + linha('Falta', listaPt_(j.falta)) +
    (j.plano ? linha('Plano mais em conta na cotação', `${j.plano.nome} — ${brl_(j.plano.total)}/mês`) : '') +
    (j.hap ? linha('Status na Hapvida', j.hap.nome) : '') +
    linha('Cenário', cenarioJornada_(j) + ' — ' + CENARIO_NOME[cenarioJornada_(j)]) +
    `<br><b>Mensagem para enviar:</b><br>${esc_(msg).replace(/\n/g, '<br>')}` +
    (cenarioJornada_(j) === 10 ? '<br><br><b>Regra:</b> nunca indique um plano sem motivo (rede, hospitais, abrangência, acomodação, mensalidade da cotação real).<br><b>Se ficar indeciso:</b> ' + esc_(`Entendo, ${primeiroNome_(extra.cli) || ''}! Só quero entender um ponto para te orientar melhor: o que está te impedindo de escolher hoje? É o valor, a rede de atendimento ou ainda ficou alguma dúvida sobre o plano?`) : '') +
    (cenarioJornada_(j) === 18 ? '<br><br><i>Complete a pendência exata antes de enviar.</i>' : '');
}

/** Consulta um lote de clientes no ASI e atualiza o card quando a etapa muda. Devolve {consultados, notas, porEtapa}. */
function jornadaClientes_(lote, segMax) {
  const props = PropertiesService.getScriptProperties();
  if (!props.getProperty('ASI_EMAIL') || !props.getProperty('PIPERUN_TOKEN')) return null;
  props.setProperty('JORNADA_ULTIMA', String(Date.now()));
  lote = lote || CFG.JORNADA_LOTE; const t0 = Date.now(), lim = (segMax || 60) * 1000;
  const reg = SpreadsheetApp.getActive().getSheetByName(CFG.ABA_REG); if (!reg) return null;
  const regs = lerRegistros_(reg);
  const pl = leadsDaPlanilha_();
  const foto = {}; lerFotoFunil_().forEach(f => { foto[String(f[0])] = f; });
  const aba = abaOculta_(ABA_JORNADA, JORNADA_CAB);
  if (String(aba.getRange(1, 11).getValue()) !== 'Vendedora da nota') { if (aba.getMaxColumns() < 11) aba.insertColumnsAfter(aba.getMaxColumns(), 11 - aba.getMaxColumns()); aba.getRange(1, 1, 1, JORNADA_CAB.length).setValues([JORNADA_CAB]); }
  const n = aba.getLastRow(), est = {};
  const ordem = [];
  (n > 1 ? aba.getRange(2, 1, n - 1, JORNADA_CAB.length).getValues() : []).forEach(r => { if (r[0]) { est[String(r[0])] = r.map(String); ordem.push(String(r[0])); } });
  if (props.getProperty('JORNADA_EST_V1') !== '1') {   // 1x: quem já tem preço calculado no ASI volta para a fila agora, para receber o valor estimado
    Object.keys(est).forEach(k => { if (/Só falta escolher o plano|Cotação incompleta/.test(est[k][2]) && / # \d/.test(est[k][6])) est[k][7] = ''; });
    props.setProperty('JORNADA_EST_V1', '1');
  }
  if (props.getProperty('JORNADA_VEND_V1') !== '1') {   // 1x: cards passados para o Guilherme em 28/10 ganharam a nota com o nome antigo → refaz
    let mv = null; try { mv = JSON.parse(props.getProperty('MOVER_2810_GUILHERME_ESTADO') || 'null'); } catch (e) {}
    ((mv && mv.feitos) || []).forEach(id => { if (est[id]) { est[id][10] = 'nome antigo'; est[id][7] = ''; } });
    props.setProperty('JORNADA_VEND_V1', '1');
  }
  if (CFG.VALOR_TABELA_CIDADE && props.getProperty('JORNADA_EST_V2') !== '1') {   // 1x: quem não tem preço no ASI volta para a fila para receber o preço pela tabela da cidade
    Object.keys(est).forEach(k => { if (/Só falta escolher o plano|Cotação incompleta|Sem cotação/.test(est[k][2]) && !/ # \d/.test(est[k][6])) est[k][7] = ''; });
    props.setProperty('JORNADA_EST_V2', '1');
  }
  const vistos = {}, cand = [];
  regs.forEach(r => {
    const deal = String(r[7] || ''); if (!deal || r[3] !== 'Verdadeiro' || vistos[deal]) return; vistos[deal] = 1;
    const L = pl[String(r[0])] || {}; if (L.pj) return;
    const f = foto[deal]; if (f && /perdid/i.test(String(f[6]))) return;
    let tel = soNumeros_(r[2] || L.tel); if (tel.length >= 12 && tel.startsWith('55')) tel = tel.slice(2); if (tel.length < 10) return;
    const e = est[deal];
    // responsável de AGORA: planilha (muda na hora da troca) → foto do funil → registro; mudou → refaz já (fura a espera)
    const vendAgora = String(L.vendedora || (f && f[4]) || r[8] || r[9] || '').split(' ')[0];
    const trocou = !!(e && e[10] && vendAgora && semAcento_(e[10]) !== semAcento_(vendAgora));
    const ult = trocou ? 0 : (e && e[7] ? new Date(e[7]).getTime() : 0);
    const emContrato = e && (/Contratação iniciada|Pronto para finalizar/.test(String(e[2])) || /em contrato/i.test(semAcento_(String((f && f[3]) || ''))));   // DS sai rápido: quem está na contratação é olhado a cada 30 min
    if (ult && Date.now() - ult < (emContrato ? 0.5 : CFG.JORNADA_RECHECA_H) * 3600000) return;
    const etapaPR = String((f && f[3]) || ''), fechado = /implantad/i.test(semAcento_(etapaPR));   // v90: Em contrato agora fica GANHA mas a jornada continua (DS, boleto, Drive)
    if (fechado && e && Date.now() - ult < 24 * 3600000) return;   // implantado: só DS/cadastro, 1x por dia
    cand.push({ deal, tel, ult, L, criado: r[1], pessoa: String(r[6] || ''), etapaPR, fechado, vend: vendAgora });
  });
  // prioridade: lead que nunca foi consultado, do MAIS NOVO para o mais antigo (contato novo já entra com tudo); depois as revisões, a mais antiga primeiro
  cand.forEach(c => { c.ts = tsData_(c.L.recebido) || tsData_(c.criado) || 0; });
  cand.sort((a, b) => (a.ult ? 1 : 0) - (b.ult ? 1 : 0) || (!a.ult ? b.ts - a.ts : a.ult - b.ult));
  const fila = cand.slice(0, lote);
  let jar = asiJson_(props.getProperty('ASI_COOKIE') || 'null');
  if (!jar || Date.now() - Number(props.getProperty('ASI_COOKIE_TS') || 0) > 12 * 3600000) jar = asiLogin_(props);
  let acao = props.getProperty('ASI_ACAO_CONTRATO') || asiAcharAcao_(props, jar, '/asi/painel', 'getFullContractByBudgetId', 'ASI_ACAO_CONTRATO');
  const res = { consultados: 0, notas: 0, porEtapa: {} }; let pararPR = ''; const fetch0 = __FETCHS;
  // VALOR: cotação concluída (ou além) → grava 1x o plano mais barato escolhido, se o card estiver R$ 0,00 e a automação ainda não gravou
  let autoVal = {}; try { autoVal = valoresAutomaticos_(asiJson_(props.getProperty('ASI_PREENCHIDOS') || '{}') || {}); } catch (e) { Logger.log('Valores automáticos: ' + e); }
  const etapasComValor = ['Cotação concluída', 'Contratação iniciada', 'Pronto para finalizar', 'Orçamento emitido'];
  const etapasEstimativa = ['Só falta escolher o plano', 'Cotação incompleta'];   // ainda sem plano escolhido: grava o mais barato que o ASI já calculou (estimativa)
  const agoraTxt = () => Utilities.formatDate(new Date(), CFG.TZ, 'yyyy-MM-dd HH:mm');
  const salvar = () => { if (ordem.length) aba.getRange(2, 1, ordem.length, JORNADA_CAB.length).setNumberFormat('@').setValues(ordem.map(k => est[k])); };
  try {
  for (let i = 0; i < fila.length && Date.now() - t0 < lim && !pararPR; i += 5) {
    const grupo = fila.slice(i, i + 5);
    const buscar = () => ufFetchAll_(grupo.map(c => ({ url: CFG.ASI_URL + '/api/user-by-phone?phone=' + c.tel + '&productType=PF', muteHttpExceptions: true, followRedirects: false, headers: { Cookie: asiCookieTxt_(jar), Accept: 'application/json' } })));
    let rs = buscar(); __FETCHS += grupo.length;
    const ruim = x => [401, 403, 302, 307].indexOf(x.getResponseCode()) >= 0 || (x.getResponseCode() === 200 && !asiJson_(x.getContentText()));
    if (rs.some(ruim)) { jar = asiLogin_(props); rs = buscar(); }
    if (rs.some(ruim)) throw new Error('O Assistente recusou a consulta da jornada (HTTP ' + rs.find(ruim).getResponseCode() + '). Nada foi postado.');
    if (rs.some(x => [200, 404].indexOf(x.getResponseCode()) < 0 && x.getResponseCode() < 500)) throw new Error('Resposta inesperada do Assistente na jornada (HTTP ' + rs.find(x => [200, 404].indexOf(x.getResponseCode()) < 0).getResponseCode() + '). Nada foi postado.');
    // erro 5xx num cliente: tenta de novo só esse, uma vez; se continuar, ele fica para a próxima leva (não grava nada dele)
    const r5 = rs.map((x, k) => x.getResponseCode() >= 500 ? k : -1).filter(k => k >= 0);
    if (r5.length) { Utilities.sleep(1500); const de = ufFetchAll_(r5.map(k => ({ url: CFG.ASI_URL + '/api/user-by-phone?phone=' + grupo[k].tel + '&productType=PF', muteHttpExceptions: true, followRedirects: false, headers: { Cookie: asiCookieTxt_(jar), Accept: 'application/json' } }))); r5.forEach((k, m) => { rs[k] = de[m]; }); }
    const falhou = {}; rs.forEach((x, k) => { if (x.getResponseCode() >= 500) falhou[k] = x.getResponseCode(); });
    if (Object.keys(falhou).length === rs.length) throw new Error('Assistente de Vendas fora do ar ao consultar a jornada (HTTP ' + rs[0].getResponseCode() + ': ' + String(rs[0].getContentText()).slice(0, 80) + ').');
    if (Object.keys(falhou).length) props.setProperty('JORNADA_ULT_5XX', String(Object.keys(falhou).length) + ' cliente(s) com HTTP ' + Object.values(falhou)[0] + ' em ' + Utilities.formatDate(new Date(), CFG.TZ, 'dd/MM HH:mm'));
    const dados = rs.map(x => x.getResponseCode() === 200 ? (asiJson_(x.getContentText()) || {}) : {});
    const comBudget = dados.map((d, k) => d.budget && d.budget.id ? k : -1).filter(k => k >= 0);
    const contratar = () => ufFetchAll_(comBudget.map(k => ({ url: CFG.ASI_URL + '/asi/painel', method: 'post', muteHttpExceptions: true, followRedirects: false,
      contentType: 'text/plain;charset=UTF-8', payload: JSON.stringify([dados[k].budget.id]),
      headers: { 'Next-Action': acao, Accept: 'text/x-component', Origin: CFG.ASI_URL, Cookie: asiCookieTxt_(jar) } })));
    const lerC = x => rscLinha_(x.getContentText(), 1);
    let cs = comBudget.length ? contratar().map(lerC) : []; __FETCHS += comBudget.length;
    if (cs.length && cs.every(c => !c || (c.ok === undefined && !c.notFound))) {   // código da busca mudou
      acao = asiAcharAcao_(props, jar, '/asi/painel', 'getFullContractByBudgetId', 'ASI_ACAO_CONTRATO'); cs = contratar().map(lerC);
    }
    const contratoDe = {}; comBudget.forEach((k, m) => { const c = cs[m]; if (c && c.ok && c.data) contratoDe[k] = c.data; });
    try { implGuardar_(props, Object.keys(contratoDe).map(k => ({ c: contratoDe[k], tel: grupo[k].tel, budgetId: dados[k].budget.id }))); } catch (e) { Logger.log('Implantação (fila): ' + e); }
    grupo.forEach((c, k) => {
      if (falhou[k]) return;   // fica para a próxima leva
      const d = dados[k] || {};
      // cotação muito anterior ao lead (telefone reaproveitado / outra pessoa): não usa
      const recebido = tsData_(c.L.recebido) || tsData_(c.criado), bAt = d.budget ? (asiData_(d.budget.updated_at || d.budget.created_at) || new Date(0)).getTime() : 0;
      if (d.budget && recebido && bAt && bAt < recebido - 30 * 86400000) { d.budget = null; d.structured = null; delete contratoDe[k]; }
      const j = jornadaEtapa_(d.budget || null, d.structured, contratoDe[k] || null);
      if (j.etapa === 'Orçamento emitido' && contratoDe[k] && contratoDe[k].hapvidaNuOrcamento) { const hs = hapStatus_()[String(contratoDe[k].hapvidaNuOrcamento).trim()]; if (hs) { j.hap = hs; j.onde = 'proposta na Hapvida: ' + hs.nome; } }   // v115: cenários 15–20
      try { if (!(CFG.PROPOSTA_PME || {})[c.deal]) guardarVidas_(c.deal, vidasDoAsi_(contratoDe[k] || null, d.budget || null)); } catch (e) {}
      const cli = String(c.L.nome || ((d.lead || {}).name) || '').replace(/\s+/g, ' ').trim();
      const msg = jornadaMensagem_(j, c.vend, cli, c.L.cidade, new Date());
      const nomeAsi = String(((d.lead || {}).name) || '').trim();
      const prim = x => semAcento_(x).split(/\s+/)[0] || '';
      const extra = { cli, quando: Utilities.formatDate(new Date(), CFG.TZ, 'dd/MM HH:mm'), nomeAsi: d.budget && nomeAsi && cli && prim(nomeAsi) !== prim(cli) ? nomeAsi : '' };
      const podeValor = etapasComValor.indexOf(j.etapa) >= 0, estimado = etapasEstimativa.indexOf(j.etapa) >= 0;
      // ainda sem preço no ASI: pede a tabela da cidade e fica com o menor dentro do que o card pede (estimativa)
      let precoEst = null;
      if (CFG.VALOR_TABELA_CIDADE && !pararPR && !c.fechado && !podeValor && !(j.plano && j.plano.total > 0) && !autoVal[c.deal] && !(foto[c.deal] && Number(foto[c.deal][5]) > 0)) {
        try { precoEst = precoEstimado_(props, jar, d.budget || null, c.L); } catch (err) { Logger.log('Preço estimado ' + c.deal + ': ' + err); }
      }
      const planoValor = (j.plano && j.plano.total > 0) ? j.plano : precoEst;
      if (!pararPR && !c.fechado && planoValor && planoValor.total > 0 && (podeValor || estimado || precoEst) && !autoVal[c.deal]) {
        const f = foto[c.deal];
        if (!(f && Number(f[5]) > 0)) {
          try {
            const dj = pr_('get', '/deals/' + c.deal), dd = (dj && dj.data) || dj || {};
            const quando = Utilities.formatDate(new Date(), CFG.TZ, 'dd/MM HH:mm');
            if (valorDeal_(dd) > 0) autoVal[c.deal] = { v: valorDeal_(dd), quando: 'digitado' };   // a vendedora já digitou: não mexe
            else if (!/perdid/i.test(situacaoDeal_(dd))) {
              const est = estimado || !!precoEst;
              pr_('put', '/deals/' + c.deal, { value: planoValor.total }); marcarValorAuto_(c.deal, planoValor.total, quando + (est ? '|est' : ''));
              autoVal[c.deal] = { v: planoValor.total, quando, est }; res.valores = (res.valores || 0) + 1; if (precoEst) res.estimados = (res.estimados || 0) + 1;
            }
          } catch (err) { Logger.log('Valor da cotação ' + c.deal + ': ' + err); if (/429|token/.test(String(err))) pararPR = String(err.message || err); }
        }
      } else if (!pararPR && !c.fechado && podeValor && j.plano && j.plano.total > 0 && autoVal[c.deal] && autoVal[c.deal].est) {
        // a estimativa vira o valor do plano escolhido (1x) — só se a vendedora não mexeu no valor
        try {
          const a = autoVal[c.deal], dj = pr_('get', '/deals/' + c.deal), dd = (dj && dj.data) || dj || {};
          const quando = Utilities.formatDate(new Date(), CFG.TZ, 'dd/MM HH:mm');
          if (Math.abs(valorDeal_(dd) - a.v) < 0.01 && Math.abs(a.v - j.plano.total) >= 0.01 && !/perdid/i.test(situacaoDeal_(dd))) { pr_('put', '/deals/' + c.deal, { value: j.plano.total }); res.valores = (res.valores || 0) + 1; marcarValorAuto_(c.deal, j.plano.total, quando); }
          else marcarValorAuto_(c.deal, Math.abs(valorDeal_(dd) - a.v) < 0.01 ? a.v : valorDeal_(dd), quando);   // vendedora mudou (ou já era esse): fica o que está
          autoVal[c.deal] = { v: j.plano.total, quando, est: false };
        } catch (err) { Logger.log('Valor escolhido ' + c.deal + ': ' + err); if (/429|token/.test(String(err))) pararPR = String(err.message || err); }
      }
      // v92: plano escolhido no contrato / boleto emitido → o card fica com ESSE valor.
      // Orçamento emitido (boleto) vale sobre qualquer valor; contratação iniciada troca só o que a automação colocou (ou R$ 0,00).
      if (!pararPR && j.plano && j.plano.real && !(CFG.PROPOSTA_PME || {})[c.deal] && !(foto[c.deal] && Math.abs((Number(foto[c.deal][5]) || 0) - j.plano.total) < 0.01)) {
        try {
          const dj = pr_('get', '/deals/' + c.deal), dd = (dj && dj.data && (dj.data.data || dj.data)) || dj || {};
          const atual = valorDeal_(dd), a = autoVal[c.deal], boleto = j.etapa === 'Orçamento emitido';
          const daAutomacao = !!(a && Math.abs(atual - a.v) < 0.01);
          const fP = foto[c.deal], positivo = !!(fP && (PAINEL_POSITIVAS.indexOf(painelEtapa_(fP[3])) >= 0 || /ganh/i.test(String(fP[6]))));   // v101: venda (Ag. doc / Em contrato / Implantado / Ganha) → valor do sistema sempre
          if (Math.abs(atual - j.plano.total) >= 0.01 && (atual === 0 || daAutomacao || boleto || positivo)) {
            pr_('put', '/deals/' + c.deal, { value: j.plano.total });
            const quando = Utilities.formatDate(new Date(), CFG.TZ, 'dd/MM HH:mm');
            marcarValorAuto_(c.deal, j.plano.total, quando); autoVal[c.deal] = { v: j.plano.total, quando, est: false };
            res.valores = (res.valores || 0) + 1; res.reais = (res.reais || 0) + 1;
            if (foto[c.deal]) foto[c.deal][5] = j.plano.total;
          }
        } catch (err) { Logger.log('Valor do plano escolhido ' + c.deal + ': ' + err); if (/429|token/.test(String(err))) pararPR = String(err.message || err); }
      }
      if (!pararPR && d.budget) { try { if (crmSincronizar_(c, d.budget, contratoDe[k] || null, j.plano, d.structured)) res.crm = (res.crm || 0) + 1; } catch (err) { Logger.log('CRM ' + c.deal + ': ' + err); if (/429|token/.test(String(err))) pararPR = String(err.message || err); } }
      if (contratoDe[k]) { try { if (dsVerificar_(c, contratoDe[k], cli, j.plano)) res.ds = (res.ds || 0) + 1; } catch (err) { Logger.log('DS ' + c.deal + ': ' + err); } }
      const assin = [j.etapa, j.onde, j.falta.join('|'), j.plano ? j.plano.total : ''].join(' # ');
      const e = est[c.deal]; let notaEm = e ? e[8] : '';
      if (pararPR) return;   // PipeRun pediu pausa: este cliente fica para a próxima leva
      const trocouVend = !!(e && e[10] && c.vend && semAcento_(e[10]) !== semAcento_(c.vend));   // responsável mudou: abordagem e checklist com o nome novo
      let vendNota = e ? String(e[10] || '') : '';
      if (!c.fechado && (!e || String(e[6]) !== assin || trocouVend)) {
        const entrou = (j.etapa === 'Contratação iniciada' || j.etapa === 'Pronto para finalizar') && (!e || String(e[2]) !== j.etapa);
        if (entrou) { try { if (atividadeContratacao_(props, c, j)) res.atividades = (res.atividades || 0) + 1; } catch (err) { Logger.log('Atividade ' + c.deal + ': ' + err); if (/429|token/.test(String(err))) { pararPR = String(err.message || err); return; } } }
        try { pr_('post', '/notes', { deal_id: Number(c.deal), text: jornadaNota_(j, msg, extra) }); notaEm = agoraTxt(); res.notas++; vendNota = c.vend; }
        catch (err) { Logger.log('Nota da jornada ' + c.deal + ': ' + err); if (/429|token/.test(String(err))) { pararPR = String(err.message || err); } }
      }
      // checklist de solicitação: em todo card; nota nova só quando a lista do que falta muda
      let ckAssin = e ? String(e[9] || '') : '';
      if (!pararPR && !c.fechado) {
        try {
          const x = crmDadosAsi_(d.budget || null, contratoDe[k] || null, j.plano);
          const vidas = Number((c.L.ficha || []).filter(([kk]) => /^vidas$/i.test(kk)).map(([, v]) => v)[0]) || (((contratoDe[k] || {}).persons || []).length) || 1;
          const itens = checklistItens_(j, x, contratoDe[k] || null, vidas);
          const nova = itens.map(i => (i[1] ? '1' : '0')).join('') + '|' + vidas;
          if (nova !== ckAssin || trocouVend) {
            pr_('post', '/notes', { deal_id: Number(c.deal), text: checklistNota_(checklistMensagem_(j, x, contratoDe[k] || null, c.vend, cli, vidas, new Date()), itens) });
            ckAssin = nova; res.checklists = (res.checklists || 0) + 1;
          }
        } catch (err) { Logger.log('Checklist ' + c.deal + ': ' + err); if (/429|token/.test(String(err))) pararPR = String(err.message || err); }
      }
      if (!vendNota && notaEm) vendNota = c.vend;          // linhas antigas: passa a lembrar quem estava no card
      const linha = [c.deal, telChave_(c.tel), j.etapa, j.onde, listaPt_(j.tem), listaPt_(j.falta), notaEm ? assin : (e ? e[6] : ''), agoraTxt(), notaEm, ckAssin, vendNota];
      if (!est[c.deal]) ordem.push(c.deal);
      est[c.deal] = linha; res.consultados++; res.porEtapa[j.etapa] = (res.porEtapa[j.etapa] || 0) + 1;
    });
    salvar();
  }
  } finally { try { salvar(); } catch (e) {} try { salvarVidas_(); } catch (e) { Logger.log('Vidas: ' + e); } }
  props.setProperty('JORNADA_RESUMO', JSON.stringify({ ts: Date.now(), consultados: res.consultados, notas: res.notas, ds: res.ds || 0, valores: res.valores || 0, crm: res.crm || 0, atividades: res.atividades || 0, checklists: res.checklists || 0, estimados: res.estimados || 0, pendentes: Math.max(0, cand.length - res.consultados) }));
  try { jornadaGasto_(props, __FETCHS - fetch0); } catch (e) {}
  if (pararPR) props.setProperty('JORNADA_ERRO', 'PipeRun pediu pausa; continua na próxima leva (' + pararPR.slice(0, 80) + ')'); else props.deleteProperty('JORNADA_ERRO');
  return res;
}

/** Linha do _status: clientes por etapa na última consulta de cada um. */
function jornadaResumo_() {
  const aba = SpreadsheetApp.getActive().getSheetByName(ABA_JORNADA);
  const errJ = PropertiesService.getScriptProperties().getProperty('JORNADA_ERRO');
  if (!aba || aba.getLastRow() < 2) return (PropertiesService.getScriptProperties().getProperty('ASI_EMAIL') ? 'aguardando a 1ª consulta' : 'Assistente não configurado') + (errJ ? ' · ERRO: ' + errJ : '');
  const c = {}; aba.getRange(2, 3, aba.getLastRow() - 1, 1).getValues().forEach(r => { if (r[0]) c[r[0]] = (c[r[0]] || 0) + 1; });
  const p = asiJson_(PropertiesService.getScriptProperties().getProperty('JORNADA_RESUMO') || 'null');
  const erro = PropertiesService.getScriptProperties().getProperty('JORNADA_ERRO');
  const u5 = PropertiesService.getScriptProperties().getProperty('JORNADA_ULT_5XX');
  let gasto = 0; try { gasto = jornadaGasto_(PropertiesService.getScriptProperties()); } catch (e) {}
  return JORNADA_ETAPAS.filter(e => c[e]).map(e => `${e} ${c[e]}`).join(' · ') + (u5 ? ` · instabilidade do ASI: ${u5}` : '') + ` · chamadas hoje: ${gasto}/${CFG.JORNADA_FETCH_MAX}` + (cotaEsgotada_(PropertiesService.getScriptProperties()) ? ' · COTA DO GOOGLE ESGOTADA HOJE (só entrada de leads)' : '') + (p ? ` · última leva ${Utilities.formatDate(new Date(p.ts), CFG.TZ, 'dd/MM HH:mm')}: ${p.consultados} consultados, ${p.notas} nota(s)${p.valores ? ', ' + p.valores + ' valor(es) gravado(s)' + (p.estimados ? ' (' + p.estimados + ' pela tabela da cidade)' : '') : ''}${p.crm ? ', ' + p.crm + ' cadastro(s) atualizado(s)' : ''}${p.atividades ? ', ' + p.atividades + ' atividade(s)' : ''}${p.ds ? ', ' + p.ds + ' DS' : ''}, ${p.pendentes} na fila` : '') + (erro ? ` · ERRO: ${erro}` : '');
}


// ===================== PASTA DE IMPLANTAÇÃO NO DRIVE (PF: ASI em Aguardando pagamento / Processado) =====================
// Para cada orçamento que chega em 3 (Aguardando pagamento), 8, 9 (Processado) ou 12: cria no Drive uma pasta com o nome do
// cliente e coloca TUDO para cadastro em outro sistema: ficha completa (PDF), planilha "Dados para cadastro" (campo | valor)
// e todos os documentos anexados no ASI, renomeados. Documento que faltar entra depois, sozinho. Link da pasta vai no card.
const ABA_IMPL = '_implantacao';
const IMPL_CAB = ['Nº orçamento', 'Cliente', 'Pasta (ID)', 'Status ASI', 'Arquivos salvos', 'Impressão digital', 'Atualizado em', 'Oportunidade', 'Pendências', 'Nota no card', 'Correção aplicada'];
// aba VISÍVEL de controle: uma linha por cliente; as colunas "corrigir aqui" mandam na unidade e no card (a automação refaz a pasta)
const ABA_IMPL_CTRL = 'Implantações (Drive)';
const IMPL_CTRL_CAB = ['Cliente', 'Nº orçamento', 'Status ASI', 'Vendedora (card)', 'Unidade (automática)', 'Unidade — corrigir aqui', 'Nº do card PipeRun — corrigir aqui', 'Documentos', 'Pendências', 'Pasta no Drive', 'Atualizado em'];
function implCtrlAba_() {
  const ss = SpreadsheetApp.getActive(); let a = ss.getSheetByName(ABA_IMPL_CTRL);
  if (!a) {
    a = ss.insertSheet(ABA_IMPL_CTRL, ss.getSheets().length);
    a.getRange(1, 1, 1, IMPL_CTRL_CAB.length).setValues([IMPL_CTRL_CAB]).setFontWeight('bold').setBackground('#1F3864').setFontColor('#FFFFFF');
    a.getRange(1, 6, 1, 2).setBackground('#B45309');
    a.setFrozenRows(1); [260, 110, 150, 170, 190, 190, 200, 100, 260, 300, 130].forEach((w, i) => a.setColumnWidth(i + 1, w));
    a.getRange(1, 6).setNote('Se a unidade estiver errada, escolha aqui a certa. Na próxima leitura (até 30 min) a automação move a pasta, refaz a ficha e a planilha e corrige a nota no card.');
    a.getRange(1, 7).setNote('Se o orçamento não achou o card certo (telefone diferente), cole aqui o nº do card no PipeRun. A unidade passa a ser a da dona desse card.');
  }
  const opcoes = (CFG.UNIDADES || []).map(u => u.registro || u.nome);
  try { if (a.getMaxRows() > 1) a.getRange(2, 6, a.getMaxRows() - 1, 1).setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(opcoes, true).setAllowInvalid(false).build()); } catch (e) {}
  return a;
}
function implCtrlLer_() {
  const a = SpreadsheetApp.getActive().getSheetByName(ABA_IMPL_CTRL), out = {};
  if (!a || a.getLastRow() < 2) return out;
  a.getRange(2, 1, a.getLastRow() - 1, IMPL_CTRL_CAB.length).getValues().forEach((r, i) => { const nu = String(r[1] || '').trim(); if (nu) out[nu] = { linha: i + 2, uni: String(r[5] || '').trim(), card: soNumeros_(r[6]) }; });
  return out;
}
const IMPL_ESTADO_CIVIL = { 1: 'CASADO', 2: 'SOLTEIRO', 3: 'VIÚVO', 4: 'DESQUITADO', 5: 'SEPARADO', 6: 'OUTROS' };
const IMPL_PAPEL = { R: 'Responsável financeiro', T: 'Titular', D: 'Dependente' };
// v166: status no NOME da pasta do cliente (pedido do Kalyl 12/11): Processado/Autorizado = IMPLANTADO; Aguardando pagamento,
// Assinado pelo cliente e Auditoria = AGUARDANDO PAGAMENTO; venda de outra promotoria = OUTRA PROMOTORIA (fora das contas).
const IMPL_PREFIXOS = ['✅ IMPLANTADO', '⏳ AGUARDANDO PAGAMENTO', '📝 EM ANDAMENTO', '⛔ OUTRA PROMOTORIA'];
function implPrefixo_(cod, outra) { return outra ? IMPL_PREFIXOS[3] : (cod === 9 || cod === 8) ? IMPL_PREFIXOS[0] : (cod === 3 || cod === 12 || cod === 5) ? IMPL_PREFIXOS[1] : IMPL_PREFIXOS[2]; }
function implSemPrefixo_(nome) { let n = String(nome || ''); IMPL_PREFIXOS.forEach(p => { if (n.indexOf(p + ' — ') === 0) n = n.slice((p + ' — ').length); }); return n; }
function implOutraNus_() { const o = {}; try { const a = SpreadsheetApp.getActive().getSheetByName(ABA_OUTRA); if (a && a.getLastRow() > 1) a.getRange(2, 6, a.getLastRow() - 1, 1).getValues().forEach(r => { if (r[0] !== '') o[String(r[0]).trim()] = 1; }); } catch (e) {} return o; }
/** Renomeia as pastas que ainda não têm o status certo no nome (só mexe nas que mudaram). */
function implRenomearStatus_(props, max) {
  const a = SpreadsheetApp.getActive().getSheetByName(ABA_IMPL); if (!a || a.getLastRow() < 2) return 0;
  const feito = asiJson_(props.getProperty('IMPL_PREFIXO') || '{}') || {}, outra = implOutraNus_(); let n = 0, pastas = null;
  a.getRange(2, 1, a.getLastRow() - 1, 4).getValues().forEach(r => {
    const nu = String(r[0] || '').trim(), id = String(r[2] || ''); if (!nu || !id || n >= (max || 80)) return;
    const pre = implPrefixo_(hapCod_(r[3]), !!outra[nu]), marca = pre + (outra[nu] ? '|nao-cadastrar' : ''); if (feito[nu] === marca) return;
    try { const f = DriveApp.getFolderById(id); const novo = implNome_(pre + ' — ' + implSemPrefixo_(f.getName())).slice(0, 120); if (f.getName() !== novo) f.setName(novo);
      if (outra[nu]) { if (!pastas) pastas = implRaiz_(props); if (!pastas) return; f.moveTo(pastas.naoCad); }   // v167: outra promotoria → pasta "NÃO CADASTRAR" dentro do projeto
      feito[nu] = marca; n++; } catch (e) { Logger.log('Renomear pasta ' + nu + ': ' + e); }
  });
  props.setProperty('IMPL_PREFIXO', JSON.stringify(feito));
  return n;
}
function implNome_(t) { return String(t || '').replace(/[\\/:*?"<>|#\[\]]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 120); }
function implData_(d) { return Array.isArray(d) && d[0] ? `${String(d[2]).padStart(2, '0')}/${String(d[1]).padStart(2, '0')}/${d[0]}` : ''; }
function implIdade_(d) { if (!Array.isArray(d) || !d[0]) return ''; const n = new Date(d[0], (d[1] || 1) - 1, d[2] || 1), h = new Date(); let a = h.getFullYear() - n.getFullYear(); if (h.getMonth() < n.getMonth() || (h.getMonth() === n.getMonth() && h.getDate() < n.getDate())) a--; return a + (a === 1 ? ' ano' : ' anos'); }
function implCpf_(c) { const d = soNumeros_(c); return d.length === 11 ? d.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4') : String(c || ''); }
function implCep_(c) { const d = soNumeros_(c); return d.length === 8 ? d.replace(/(\d{5})(\d{3})/, '$1-$2') : String(c || ''); }
function implSigla_(tipo) { const t = semAcento_(tipo); return /habilita/.test(t) ? 'CNH' : /passaporte/.test(t) ? 'Passaporte' : /trabalho/.test(t) ? 'CTPS' : /nascimento/.test(t) ? 'Certidão de nascimento' : /registro geral|^rg/.test(t) ? 'RG' : (tipo || 'Documento'); }
/** Pessoas na ordem do cadastro: responsável/titular primeiro, depois dependentes. */
function implPessoas_(contrato) {
  const ord = { R: 0, T: 1, D: 2 };
  return (contrato.persons || []).slice().sort((a, b) => (ord[a.type] ?? 3) - (ord[b.type] ?? 3));
}
/** Pasta raiz (criada 1x e compartilhada com o Kalyl) e subpasta PF. */
function implRaiz_(props) {
  let raiz = null; let id = props.getProperty('IMPL_RAIZ');
  // v116: a pasta oficial é fixa (a conta de reforço chegou a criar outra em 07/11) — volta sempre para ela
  if (CFG.IMPLANTACAO.raizId && id !== CFG.IMPLANTACAO.raizId) {
    try { const ofi = DriveApp.getFolderById(CFG.IMPLANTACAO.raizId); if (!ofi.isTrashed()) { props.setProperty('IMPL_RAIZ', CFG.IMPLANTACAO.raizId); id = CFG.IMPLANTACAO.raizId; } } catch (e) { Logger.log('Pasta oficial de implantação: ' + e); }
  }
  if (id) try { raiz = DriveApp.getFolderById(id); if (raiz.isTrashed()) raiz = null; } catch (e) { raiz = null; }
  if (!raiz && CFG.IMPLANTACAO.raizId) { Logger.log('Pasta oficial de implantação inacessível nesta conta — não crio outra.'); return null; }
  if (!raiz) {
    raiz = DriveApp.createFolder(CFG.IMPLANTACAO.raiz);
    raiz.setDescription('Criada pela automação Leads GNDI. Uma pasta por cliente com ficha, dados para cadastro e documentos. Dados pessoais e de saúde: uso restrito.');
    props.setProperty('IMPL_RAIZ', raiz.getId());
    const kalyl = (destinatarios_('EMAIL_ERRO') || '').split(',')[0];
    if (kalyl) try { raiz.addEditor(kalyl); } catch (e) { Logger.log('Compartilhar pasta: ' + e); }
  }
  // compartilhada com todas as contas que podem rodar a automação (troca de conta não perde a pasta) — confere 1x por dia
  const hoje = Utilities.formatDate(new Date(), CFG.TZ, 'yyyy-MM-dd');
  if (props.getProperty('IMPL_SHARE_DIA') !== hoje) {
    try { const ja = {}; raiz.getEditors().forEach(u => { ja[String(u.getEmail()).toLowerCase()] = 1; }); try { ja[String(raiz.getOwner().getEmail()).toLowerCase()] = 1; } catch (e) {}
      (CFG.IMPLANTACAO.compartilhar || []).forEach(em => { if (!ja[em.toLowerCase()]) try { raiz.addEditor(em); } catch (e) { Logger.log('Compartilhar com ' + em + ': ' + e); } }); } catch (e) { Logger.log('Compartilhar pasta: ' + e); }
    props.setProperty('IMPL_SHARE_DIA', hoje);
  }
  const sub = nome => { const it = raiz.getFoldersByName(nome); return it.hasNext() ? it.next() : raiz.createFolder(nome); };
  return { raiz, pf: sub('PF — Pessoa Física'), pme: sub('PME — Empresas'), naoCad: sub('NÃO CADASTRAR — outra promotoria') };   // v167
}
/** Linhas "campo | valor" para copiar no outro sistema. */
function implLinhas_(x) {
  const L = [], add = (a, b) => L.push([a, b == null ? '' : String(b)]), sec = t => L.push(['', '']) && L.push(['■ ' + t, '']);
  sec('ORÇAMENTO');
  add('Venda registrada como', x.registro); add('Nº do orçamento Hapvida', x.c.hapvidaNuOrcamento); add('Status no ASI', x.status); add('Plano contratado', x.plano); add('Código do plano', (x.c.selectedPlan || {}).PlanCode);
  add('Código ANS (saúde)', (x.c.selectedPlan || {}).ANSCode); add('Código ANS (odonto)', ((x.c.selectedPlan || {}).Odontology || {}).ANSCode);
  const b = x.c.currentBudget || {};
  add('Valor mensal total', brl_(b.total)); add('Saúde', brl_(b.total_health)); add('Odontológico', brl_(b.total_odonto)); if (Number(b.total_discount)) add('Desconto', brl_(b.total_discount));
  add('Vendedora', x.vend); add('Oportunidade no PipeRun (nº)', x.deal);
  sec('CONTATO E ENDEREÇO');
  add('E-mail', x.c.email); add('Telefone', x.c.phone); add('CEP', implCep_(x.c.cep)); add('Logradouro', x.c.street); add('Número', x.c.streetNumber); add('Complemento', x.c.complement);
  add('Bairro', x.c.neighborhood); add('Cidade', x.c.city); add('UF', x.c.uf);
  implPessoas_(x.c).forEach((p, i) => {
    const idadeN = parseInt(implIdade_(p.dateOfBirth), 10);
    const preco = (b.beneficiary_prices || []).find(q => q.ben_type === p.type && (isNaN(idadeN) || Math.abs(Number(q.age) - idadeN) <= 1)) || (b.beneficiary_prices || []).find(q => q.ben_type === p.type) || null;
    sec(`PESSOA ${i + 1} — ${IMPL_PAPEL[p.type] || p.type}${p.kinship ? ' (' + p.kinship + ')' : ''}`);
    add('Nome completo', p.name); add('Tipo', IMPL_PAPEL[p.type] || p.type); if (p.type === 'D') add('Parentesco com o titular', p.kinship);
    add('Data de nascimento', implData_(p.dateOfBirth)); add('Idade', implIdade_(p.dateOfBirth)); add('CPF', implCpf_(p.cpf)); add('Sexo', p.sex);
    add('Estado civil', IMPL_ESTADO_CIVIL[Number(p.civilStatus)] || p.civilStatus); add('Nome da mãe', p.mothersName);
    add('Documento', p.documentType); add('Nº do documento', p.documentNumber); add('Órgão emissor', p.documentIssuer); add('UF do documento', p.documentState);
    add('Peso (kg)', p.weight); add('Altura (m)', p.height); add('Nº controle Hapvida', p.hapvidaNuControle);
    if (preco) add('Valor mensal desta pessoa', brl_(preco.total_price));
  });
  return L;
}
/** Ficha completa em HTML (vira PDF). */
function implFichaHtml_(x, linhas, pessoasDS, arquivos, faltam) {
  const td = 'padding:5px 8px;border-bottom:1px solid #E5E7EB;font-size:11px;vertical-align:top;';
  const corpo = linhas.map(([a, b]) => !a && !b ? '' : /^■ /.test(a) ? `</table><h3 style="font-size:13px;color:#1F3864;margin:16px 0 4px 0;">${esc_(a.slice(2))}</h3><table width="100%" cellspacing="0" cellpadding="0">`
    : `<tr><td style="${td}width:38%;color:#6B7280;">${esc_(a)}</td><td style="${td}color:#111;font-weight:bold;">${esc_(b) || '—'}</td></tr>`).join('');
  const ds = pessoasDS.length ? `<h3 style="font-size:13px;color:#1F3864;margin:16px 0 4px 0;">DECLARAÇÃO DE SAÚDE</h3>` + dsHtmlPessoas_(pessoasDS) : '';
  return `<html><head><meta charset="utf-8"></head><body style="font-family:Arial,Helvetica,sans-serif;color:#111;margin:24px;">
    <div style="background:#1F3864;color:#fff;padding:14px 18px;border-radius:6px;"><div style="font-size:10px;letter-spacing:2px;">W3G CONSULTORIA · IMPLANTAÇÃO HAPVIDA</div>
    <div style="font-size:18px;font-weight:bold;margin-top:4px;">${esc_(x.cli)}</div><div style="display:inline-block;margin-top:6px;background:#fff;color:#1F3864;font-size:12px;font-weight:bold;padding:3px 10px;border-radius:10px;">VENDA: ${esc_(x.registro)}</div><div style="font-size:11px;margin-top:2px;">Orçamento ${esc_(x.c.hapvidaNuOrcamento || '—')} · ${esc_(x.status)} · gerada em ${Utilities.formatDate(new Date(), CFG.TZ, "dd/MM/yyyy 'às' HH:mm")}</div></div>
    ${faltam.length ? `<div style="margin-top:12px;padding:8px 10px;border:1px solid #F59E0B;background:#FFFBEB;font-size:11px;"><b>⚠️ Documento pendente no ASI:</b> ${esc_(faltam.join('; '))}</div>` : `<div style="margin-top:12px;padding:8px 10px;border:1px solid #10B981;background:#ECFDF5;font-size:11px;"><b>✅ Todos os documentos anexados no ASI estão nesta pasta.</b></div>`}
    <table width="100%" cellspacing="0" cellpadding="0">${corpo}</table>${ds}
    <h3 style="font-size:13px;color:#1F3864;margin:16px 0 4px 0;">ARQUIVOS NESTA PASTA</h3><div style="font-size:11px;">${arquivos.map(a => '• ' + esc_(a)).join('<br>') || '—'}</div>
    <div style="margin-top:18px;font-size:9px;color:#6B7280;">Dados pessoais e de saúde — uso restrito à implantação do plano. Não encaminhe.</div></body></html>`;
}
/** Documentos esperados do contrato: [{nome do arquivo, url, quem}] (null = não anexado). */
function implDocs_(c, cli) {
  const out = [], ext = u => ((String(u).split('?')[0].match(/\.([a-z0-9]{2,5})$/i) || [])[1] || 'jpg').toLowerCase();
  implPessoas_(c).forEach((p, i) => {
    const n = String(i + 1).padStart(2, '0'), quem = `${n} - ${IMPL_PAPEL[p.type] || 'Pessoa'} - ${implNome_(p.name)}`, sig = implSigla_(p.documentType);
    [['frontDocumentFile', sig + ' frente'], ['backDocumentFile', sig + ' verso'], ['cpfDocumentFile', 'CPF']].forEach(([k, rot]) => {
      if (k === 'cpfDocumentFile' && !p[k] && /cpf/i.test(String(p.documentType || ''))) return;   // documento já tem o CPF
      out.push({ arquivo: p[k] ? `${quem} - ${rot}.${ext(p[k])}` : '', url: p[k] || '', falta: `${rot} de ${String(p.name || '').split(' ')[0]}` });
    });
  });
  out.push({ arquivo: c.proofOfResidenceFile ? `${String(implPessoas_(c).length + 1).padStart(2, '0')} - Comprovante de residência - ${implNome_(cli)}.${ext(c.proofOfResidenceFile)}` : '', url: c.proofOfResidenceFile || '', falta: 'comprovante de residência' });
  return out;
}
function implBaixar_(jar, url) {
  const nome = String(url).split('?')[0].split('/').pop();
  const r = ufFetch_(CFG.ASI_URL + '/api/download-file?filename=' + encodeURIComponent(nome), { muteHttpExceptions: true, followRedirects: false, headers: { Cookie: asiCookieTxt_(jar) } });
  if (r.getResponseCode() !== 200) throw new Error('HTTP ' + r.getResponseCode());
  const b = r.getBlob(); if (b.getBytes().length < 200) throw new Error('arquivo vazio');
  const e = (nome.match(/\.([a-z0-9]+)$/i) || [])[1] || '';
  b.setContentType({ pdf: 'application/pdf', jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', webp: 'image/webp', heic: 'image/heic', tif: 'image/tiff', tiff: 'image/tiff' }[e.toLowerCase()] || b.getContentType());
  return b;
}
function implantacoesAsi_(props, contratos, dealDoTel) {
  const C = CFG.IMPLANTACAO, alvo = {};
  contratos.forEach(c => { const st = asiStatus_(c), nu = String(c.hapvida_nu_orcamento || ''); if (nu && C.statusAsi.indexOf(st.codigo) >= 0) alvo[nu] = { c, st }; });
  const nus = Object.keys(alvo); if (!nus.length) return 0;
  const aba = abaOculta_(ABA_IMPL, IMPL_CAB);
  if (aba.getMaxColumns() < IMPL_CAB.length) aba.insertColumnsAfter(aba.getMaxColumns(), IMPL_CAB.length - aba.getMaxColumns());
  if (String(aba.getRange(1, IMPL_CAB.length).getValue()) !== IMPL_CAB[IMPL_CAB.length - 1]) aba.getRange(1, 1, 1, IMPL_CAB.length).setValues([IMPL_CAB]);
  const ctrl = implCtrlLer_(), corr = nu => ctrl[nu] ? (ctrl[nu].uni || '') + '|' + (ctrl[nu].card || '') : '|';
  const n = aba.getLastRow(), est = {};
  (n > 1 ? aba.getRange(2, 1, n - 1, IMPL_CAB.length).getValues() : []).forEach((r, i) => { if (r[0]) est[String(r[0])] = { linha: i + 2, r: r.map(String) }; });
  // pendentes: nunca feitos, ou com documento faltando (olha de novo a cada 2h), ou status mudou
  if (props.getProperty('IMPL_UNIDADE_V1') !== '1') {   // 1x: pastas já criadas ganham a unidade (pasta, ficha e planilha)
    Object.keys(est).forEach(k => { const e = est[k]; e.r[5] = ''; e.r[6] = '2000-01-01 00:00'; e.r[8] = e.r[8] || 'refazer';
      aba.getRange(e.linha, 6, 1, 4).setNumberFormat('@').setValues([[e.r[5], e.r[6], e.r[7], e.r[8]]]); });
    props.setProperty('IMPL_UNIDADE_V1', '1');
  }
  if (props.getProperty('IMPL_V2') !== '1') {   // 1x: todas na pasta da conta atual (compartilhada com as 3 contas) + aba de controle
    Object.keys(est).forEach(k => { const e = est[k]; e.r[5] = ''; e.r[6] = '2000-01-01 00:00'; e.r[8] = e.r[8] || 'refazer';
      aba.getRange(e.linha, 6, 1, 4).setNumberFormat('@').setValues([[e.r[5], e.r[6], e.r[7], e.r[8]]]); });
    props.setProperty('IMPL_V2', '1');
  }
  const fila = nus.filter(nu => { const e = est[nu]; if (!e) return true; if (e.r[3] !== alvo[nu].st.nome) return true;
    if ((e.r[10] || '|') !== corr(nu)) return true;   // correção feita na aba de controle
    return e.r[8] && Date.now() - new Date(e.r[6]).getTime() > 2 * 3600000; }).slice(0, C.porRodada);
  if (!fila.length) return 0;
  let jar = asiJson_(props.getProperty('ASI_COOKIE') || 'null');
  if (!jar || Date.now() - Number(props.getProperty('ASI_COOKIE_TS') || 0) > 12 * 3600000) jar = asiLogin_(props);
  let acao = props.getProperty('ASI_ACAO_CONTRATO') || asiAcharAcao_(props, jar, '/asi/painel', 'getFullContractByBudgetId', 'ASI_ACAO_CONTRATO');
  const pastas = implRaiz_(props);
  if (!pastas) { props.setProperty('IMPL_ERRO', 'pasta oficial de implantação inacessível nesta conta'); return 0; }
  const foto = {}; lerFotoFunil_().forEach(f => { foto[String(f[0])] = f; });
  const t0 = Date.now(); let feitos = 0;
  fila.forEach(nu => {
    if (Date.now() - t0 > 60000) return;
    const { c: item, st } = alvo[nu];
    const tel = (() => { let t = soNumeros_(item.phone); if (t.length >= 12 && t.startsWith('55')) t = t.slice(2); return t; })();
    // budget + contrato completo (por telefone; confere o nº do orçamento)
    const r1 = ufFetch_(CFG.ASI_URL + '/api/user-by-phone?phone=' + tel + '&productType=PF', { muteHttpExceptions: true, followRedirects: false, headers: { Cookie: asiCookieTxt_(jar), Accept: 'application/json' } });
    const d = r1.getResponseCode() === 200 ? (asiJson_(r1.getContentText()) || {}) : {};
    const budgetId = item.budget_id || (d.budget && d.budget.id);
    if (!budgetId) return;
    const pedir = () => ufFetch_(CFG.ASI_URL + '/asi/painel', { method: 'post', muteHttpExceptions: true, followRedirects: false, contentType: 'text/plain;charset=UTF-8', payload: JSON.stringify([budgetId]),
      headers: { 'Next-Action': acao, Accept: 'text/x-component', Origin: CFG.ASI_URL, Cookie: asiCookieTxt_(jar) } });
    const lerC = x => rscLinha_(x.getContentText(), 1);
    let cj = lerC(pedir());
    if (!cj || (cj.ok === undefined && !cj.notFound)) { acao = asiAcharAcao_(props, jar, '/asi/painel', 'getFullContractByBudgetId', 'ASI_ACAO_CONTRATO'); cj = lerC(pedir()); }
    const c = cj && cj.ok && cj.data; if (!c) return;
    if (c.hapvidaNuOrcamento && String(c.hapvidaNuOrcamento) !== nu) return;   // telefone com outro orçamento mais novo: não mistura
    const pes = implPessoas_(c), tit = pes[0] || {};
    const cli = String(tit.name || item.holder_name || 'Cliente').trim();
    const cx = ctrl[nu] || {};
    let deal = cx.card || dealDoTel[telChave_(item.phone)] || '';
    if (!deal) {   // telefone diferente do lead: procura o card pelo nome do titular (nome + sobrenome iguais)
      const alvoN = semAcento_(tit.name || item.holder_name).split(/\s+/).filter(w => w.length > 2);
      const achados = Object.keys(foto).filter(id => { const n = semAcento_(String(foto[id][1]).split(' | ')[0]).split(/\s+/); return alvoN.length >= 2 && n[0] === alvoN[0] && n.slice(1).some(w => alvoN.slice(1).indexOf(w) >= 0); });
      if (achados.length === 1) deal = achados[0];
    }
    const vend = deal && foto[deal] ? String(foto[deal][4] || '') : '';
    const uni = vend ? unidadeDe_(vend) : null;
    const registroAuto = uni ? (uni.registro || uni.nome) : 'Unidade não identificada';
    const registro = cx.uni || registroAuto;
    let plano = ''; try { const pls = (asiJson_(d.structured) || {}).plans || []; const t = Number((c.currentBudget || {}).total) || 0;
      const pl = pls.find(p => Math.abs((Number((p.pricing || {}).total) || 0) - t) < 0.02); plano = pl ? String(pl.name).replace(/\s+/g, ' ').trim() : ''; } catch (e) {}
    if (!plano) plano = 'Plano ' + ((c.selectedPlan || {}).PlanCode || '');
    // pasta do cliente
    const e = est[nu]; let pasta = null;
    if (e && e.r[2]) try { pasta = DriveApp.getFolderById(e.r[2]); if (pasta.isTrashed()) pasta = null; } catch (x) { pasta = null; }
    const pastaUni = implOutraNus_()[nu] ? pastas.naoCad : (() => { const nomeU = implNome_(registro); const itU = pastas.pf.getFoldersByName(nomeU); return itU.hasNext() ? itU.next() : pastas.pf.createFolder(nomeU); })();
    const nomePasta = implNome_(`${implPrefixo_(hapCod_(st && (st.codigo != null ? st.codigo : st.nome)), !!implOutraNus_()[nu])} — ${cli} — Orç ${nu} — ${registro}`).slice(0, 120);   // v166: status no nome
    if (!pasta) pasta = pastaUni.createFolder(nomePasta);
    else { try { if (pasta.getName() !== nomePasta) pasta.setName(nomePasta); pasta.moveTo(pastaUni); } catch (x) { Logger.log('Mover pasta ' + nu + ': ' + x); } }
    const ja = {}; const it = pasta.getFiles(); while (it.hasNext()) { const f = it.next(); ja[f.getName()] = f; }
    // documentos
    const docs = implDocs_(c, cli), faltam = [], erros = [];
    docs.forEach(x => {
      if (!x.url) { faltam.push(x.falta); return; }
      if (ja[x.arquivo]) return;
      try { const b = implBaixar_(jar, x.url).setName(x.arquivo); ja[x.arquivo] = pasta.createFile(b); }
      catch (err) { faltam.push(x.falta + ' (não baixou: ' + String(err.message || err).slice(0, 40) + ')'); erros.push(x.arquivo); }
    });
    // dados (planilha) + ficha (PDF): refaz só quando algo mudou
    const x = { c, cli, status: `${st.codigo} – ${st.nome}`, plano, vend, deal, registro };
    const linhas = implLinhas_(x), pessoasDS = dsResumo_(c);
    const assin = sha256_(JSON.stringify([linhas, pessoasDS.map(p => p.itens), faltam])).slice(0, 24);
    const nFicha = `00 - Ficha completa - ${implNome_(cli)} - ${implNome_(registro)}.pdf`, nDados = `00 - Dados para cadastro - ${implNome_(cli)} - ${implNome_(registro)}`;
    Object.keys(ja).forEach(nm => {   // nome antigo (antes da unidade / unidade mudou): ficha vai para a lixeira (refeita), planilha é renomeada
      if (/^00 - Ficha completa - /.test(nm) && nm !== nFicha) { ja[nm].setTrashed(true); delete ja[nm]; }
      else if (/^00 - Dados para cadastro - /.test(nm) && nm !== nDados && !ja[nDados]) { try { ja[nm].setName(nDados); } catch (z) {} ja[nDados] = ja[nm]; delete ja[nm]; }
    });
    if (!e || e.r[5] !== assin || !ja[nFicha] || !ja[nDados]) {
      const arquivos = docs.filter(d => d.url && ja[d.arquivo]).map(d => d.arquivo);
      if (ja[nFicha]) ja[nFicha].setTrashed(true);
      ja[nFicha] = pasta.createFile(Utilities.newBlob(implFichaHtml_(x, linhas, pessoasDS, [nDados + ' (planilha)'].concat(arquivos), faltam), 'text/html', 'ficha.html').getAs('application/pdf').setName(nFicha));
      let ss = null;
      if (ja[nDados]) try { ss = SpreadsheetApp.openById(ja[nDados].getId()); } catch (err) { ss = null; }
      if (!ss) { ss = SpreadsheetApp.create(nDados); const f = DriveApp.getFileById(ss.getId()); f.moveTo(pasta); ja[nDados] = f; }
      const sh = ss.getSheets()[0]; sh.setName('Dados'); sh.clear();
      const vals = [['CAMPO', 'VALOR']].concat(linhas);
      sh.getRange(1, 1, vals.length, 2).setNumberFormat('@').setValues(vals);
      sh.getRange(1, 1, 1, 2).setFontWeight('bold').setBackground('#1F3864').setFontColor('#FFFFFF');
      vals.forEach((v, k) => { if (/^■ /.test(v[0])) sh.getRange(k + 1, 1, 1, 2).setFontWeight('bold').setBackground('#DBE4FF'); });
      sh.setColumnWidth(1, 240); sh.setColumnWidth(2, 420); sh.setFrozenRows(1);
    }
    // nota no card (1x; e de novo quando os documentos completarem)
    let nota = e ? e.r[9] : '';
    const situ = faltam.length ? 'pendente' : 'completa';
    if (deal && nota !== situ) {
      try { pr_('post', '/notes', { deal_id: Number(deal), text: `<b>📁 Pasta de implantação no Drive (${faltam.length ? 'falta documento' : 'completa'})</b><br>${esc_(cli)} · orçamento ${esc_(nu)} · ${esc_(x.status)}<br>Venda registrada como: <b>${esc_(registro)}</b><br>` +
        `<a href="${pasta.getUrl()}">${pasta.getUrl()}</a><br>Ficha completa (PDF), dados para cadastro (planilha) e todos os documentos anexados no ASI, renomeados.` +
        (faltam.length ? `<br><b>⚠️ Falta no ASI:</b> ${esc_(faltam.join('; '))} — assim que anexar, entra na pasta sozinho.` : '') }); nota = situ; }
      catch (err) { Logger.log('Nota da pasta ' + deal + ': ' + err); }
    }
    try { movimentaDadosPF_(nu, { plano, valor: (c.currentBudget || {}).total, vidas: pes.filter(p => p.type !== 'R').length || pes.length, dados: ja[nDados] ? ja[nDados].getUrl() : '' }); } catch (e) { Logger.log('MoviMenta dados ' + nu + ': ' + e); }   // v212
    const linha = [nu, cli, pasta.getId(), st.nome, docs.filter(d => d.url && ja[d.arquivo]).length + ' de ' + docs.length, assin, Utilities.formatDate(new Date(), CFG.TZ, 'yyyy-MM-dd HH:mm'), deal, faltam.join('; '), nota, corr(nu)];
    try {   // aba visível de controle
      const ca = implCtrlAba_(), lc = ctrl[nu] ? ctrl[nu].linha : Math.max(ca.getLastRow() + 1, 2);
      garantirLinhas_(ca, lc);
      ca.getRange(lc, 1, 1, 5).setNumberFormat('@').setValues([[cli, nu, `${st.codigo} – ${st.nome}`, vend || '(sem card)', registroAuto]]);
      ca.getRange(lc, 8, 1, 4).setValues([[docs.filter(d => d.url && ja[d.arquivo]).length + ' de ' + docs.length, faltam.join('; ') || '✅ completo', pasta.getUrl(), Utilities.formatDate(new Date(), CFG.TZ, 'dd/MM HH:mm')]]);
      if (!ctrl[nu]) ctrl[nu] = { linha: lc, uni: '', card: '' };
      ca.getRange(lc, 1, 1, 11).setBackground(registro === 'Unidade não identificada' ? '#FEF3C7' : null);
    } catch (err) { Logger.log('Aba de controle: ' + err); }
    if (e) aba.getRange(e.linha, 1, 1, IMPL_CAB.length).setNumberFormat('@').setValues([linha]);
    else { const l = aba.getLastRow() + 1; garantirLinhas_(aba, l); aba.getRange(l, 1, 1, IMPL_CAB.length).setNumberFormat('@').setValues([linha]); est[nu] = { linha: l, r: linha.map(String) }; }
    feitos++;
  });
  props.setProperty('IMPL_RESUMO', `${Utilities.formatDate(new Date(), CFG.TZ, 'dd/MM HH:mm')}: ${feitos} pasta(s) atualizada(s) · ${Object.keys(est).length} cliente(s) no total`);
  return feitos;
}

/** Orçamentos em Aguardando pagamento / Processado vistos pela JORNADA (não depende do histórico de orçamentos do ASI). */
function implGuardar_(props, lista) {
  const C = CFG.IMPLANTACAO; if (!C || !C.ativo) return;
  let m = {}; try { m = JSON.parse(props.getProperty('IMPL_ITENS') || '{}'); } catch (e) {}
  let mudou = false;
  lista.forEach(({ c, tel, budgetId }) => {
    const st = c && c.hapvidaBudgetStatus, cod = st ? Number(st['codigo-status-orcamento']) : 0, nu = String((c && c.hapvidaNuOrcamento) || '');
    if (!nu || C.statusAsi.indexOf(cod) < 0) return;
    const item = { hapvida_nu_orcamento: nu, phone: tel, budget_id: budgetId || '', holder_name: '', hapvida_budget_status: JSON.stringify(st) };
    if (JSON.stringify(m[nu]) !== JSON.stringify(item)) { m[nu] = item; mudou = true; }
  });
  if (mudou) props.setProperty('IMPL_ITENS', JSON.stringify(m));
}
/** 1x: semeia a fila com os orçamentos já conhecidos (aba _orcamentos) em Aguardando pagamento / Processado. */
function implSemear_(props) {
  if (props.getProperty('IMPL_SEMEADO_V1') === '1') return;
  const aba = SpreadsheetApp.getActive().getSheetByName(ABA_ORC); const C = CFG.IMPLANTACAO;
  let m = {}; try { m = JSON.parse(props.getProperty('IMPL_ITENS') || '{}'); } catch (e) {}
  if (aba && aba.getLastRow() > 1) aba.getRange(2, 1, aba.getLastRow() - 1, 5).getValues().forEach(r => {
    const cod = parseInt(String(r[4]), 10), nu = String(r[3] || '').trim();
    if (!nu || C.statusAsi.indexOf(cod) < 0 || m[nu]) return;
    m[nu] = { hapvida_nu_orcamento: nu, phone: String(r[2] || ''), budget_id: '', holder_name: String(r[1] || ''), hapvida_budget_status: JSON.stringify({ 'codigo-status-orcamento': cod, 'descricao-status-orcamento': String(r[4]).replace(/^\d+\s*[–-]\s*/, '') }) };
  });
  props.setProperty('IMPL_ITENS', JSON.stringify(m)); props.setProperty('IMPL_SEMEADO_V1', '1');
}
/** Pastas de implantação a partir da fila da jornada (a cada 30 min). */
function implantacoesDaJornada_(props) {
  implSemear_(props);
  let m = {}; try { m = JSON.parse(props.getProperty('IMPL_ITENS') || '{}'); } catch (e) {}
  const itens = Object.keys(m).map(k => m[k]); if (!itens.length) return 0;
  const mapaT = mapaTelDeal_(), dT = {}; Object.keys(mapaT).forEach(t => { dT[t] = mapaT[t].deal; });
  props.setProperty('IMPL_ULTIMA', String(Date.now()));
  return implantacoesAsi_(props, itens, dT);
}
/** Menu (1x depois de subir o código): autoriza o Drive e cria a pasta raiz. */
function autorizarDrive() {
  const props = PropertiesService.getScriptProperties();
  const p = implRaiz_(props);
  if (!p) { try { SpreadsheetApp.getUi().alert('Esta conta não tem acesso à pasta oficial de implantações. Use a automacao@.'); } catch (e) {} return ''; }
  try { SpreadsheetApp.getUi().alert('✅ Drive autorizado.\n\nPasta: ' + p.raiz.getName() + '\n' + p.raiz.getUrl() + '\n\nCompartilhada com ' + (destinatarios_('EMAIL_ERRO') || '').split(',')[0] + '.'); } catch (e) {}
  return p.raiz.getUrl();
}


// ===================== DESEMPENHO POR EQUIPE E VENDEDOR (aba visível, atualizada a cada 1h — sem chamadas externas) =====================
const ABA_PAINEL_EQ = 'Desempenho — Projeto Hapvida';   // v128: era 'Desempenho por equipe' (renomeada sozinha); o que não é Hapvida fica em 'Desempenho — Não Hapvida'
const PAINEL_ETAPAS = ['Novo lead', 'Tratativa iniciada', 'Negociação com estudo', 'Follow up', 'Ponto de atenção', 'Aguardando documentação', 'Em contrato', 'Standby', 'Implantado'];
const PAINEL_POSITIVAS = ['Aguardando documentação', 'Em contrato', 'Standby', 'Implantado'];   // v156: Standby = venda fechada (vigência futura)
/** v136: % com 1 casa (ex.: 12,5%); sem leads → '—'. */
function pctC_(a, b) { return b ? (Math.round(a / b * 1000) / 10).toString().replace('.', ',') + '%' : '—'; }
function painelEtapa_(nome) { if (ehPontoAtencao_(nome)) return 'Ponto de atenção'; if (ehNovoLead_(nome)) return 'Novo lead'; if (/pos.?venda|pago/.test(semAcento_(nome))) return 'Implantado'; return etapaChave_(nome) || 'Tratativa iniciada'; }   // v117: Pós vendas/Pago = já implantado (antes caía em Tratativa)
/** Monta os números (função pura sobre planilha + foto do funil + movimentos). */
function painelDados_(agora, mes) { __MOVS_ON = true; __MOVS = null; try { return painelDadosCalc_(agora, mes); } finally { __MOVS_ON = false; __MOVS = null; } }
function painelDadosCalc_(agora, mes) {   // mes 'yyyy-MM' (v97): só os leads/cards que CHEGARAM naquele mês (foto do mês fechado)
  agora = agora || new Date();   // dia de referência (o e-mail das 7h usa o dia anterior)
  const props = PropertiesService.getScriptProperties();
  let mapaV = {}; try { mapaV = JSON.parse(props.getProperty('PIPERUN_VENDEDORAS') || '{}'); } catch (e) {}
  const vendDoPR = {}; Object.keys(mapaV).forEach(v => { vendDoPR[semAcento_(mapaV[v].nome)] = v; });
  const nomeV = n => vendDoPR[semAcento_(n)] || (CFG.VENDEDORAS.find(v => semAcento_(v) === semAcento_(n))) || '';
  const pl = leadsDaPlanilha_();
  const reg = SpreadsheetApp.getActive().getSheetByName(CFG.ABA_REG), regs = reg ? lerRegistros_(reg) : [];
  const chegada = {}; regs.forEach(r => { if (r[3] === 'Verdadeiro' && r[7]) { const t = new Date(r[5] || r[1]); if (!isNaN(t)) chegada[String(r[7])] = t; } });
  const hoje = diaStr_(agora), dRef = meioDia_(hoje), dow = diaSemana_(dRef);
  const semIni = diaStr_(addDias_(dRef, -dow)), mesIni = hoje.slice(0, 8) + '01';
  const V = {}; CFG.VENDEDORAS.forEach(v => { V[v] = { canc: [0, 0], cancC: [0, 0], ag5: [0, 0], ag5Lista: [], ecPag: [0, 0], ecVig: [0, 0], dia: 0, sem: 0, mes: 0, et: {}, perd: [0, 0], pos: [0, 0], total: 0, tempos: [], vidas: 0, impC: [0, 0, 0], impT: [0, 0, 0], posC: [0, 0, 0], fat: [0, 0, 0], vAg: 0, vEc: 0, leadsC: 0, leadsT: 0, convT: 0 }; PAINEL_ETAPAS.forEach(e => { V[v].et[e] = [0, 0]; }); });
  // leads recebidos (vendedora atual na planilha, pela data de chegada)
  const cicloLeads = cicloImpl_(agora).chave, TM = trocaMapas_();
  const outraTel = {}; try { const ao = SpreadsheetApp.getActive().getSheetByName(ABA_OUTRA); if (ao && ao.getLastRow() > 1) ao.getRange(2, 1, ao.getLastRow() - 1, 1).getValues().forEach(r => { if (r[0] !== '') outraTel[String(r[0])] = 1; }); } catch (e) {}   // v146: lead que fechou com outra promotoria sai de TODAS as contas (inclusive leads recebidos)
  // v128: lead trocado de equipe conta 1x só, para quem recebeu primeiro
  const telVisto = {};   // v147: lead duplicado (mesmo telefone que já chegou antes) conta 1x só — o 1º que chegou
  Object.keys(pl).filter(id => pl[id].recebido instanceof Date).sort((a, b) => pl[a].recebido - pl[b].recebido).forEach(id => { const L = pl[id], k = telChave_(L.tel || L.telFmt); if (k) { if (telVisto[k]) pl[id].__dup = true; else telVisto[k] = 1; } });
  Object.keys(pl).forEach(id => { const L = pl[id], v = TM.leadOrig[id] || L.vendedora; if (!V[v] || !(L.recebido instanceof Date) || L.__dup || outraTel[telChave_(L.tel || L.telFmt)]) return; const d = diaStr_(L.recebido); if (cicloImpl_(L.recebido).chave === cicloLeads) V[v].leadsC++; V[v].leadsT++;   // v136: leads do ciclo e do projeto todo
    if (mes) { if (d.slice(0, 7) === mes) V[v].mes++; return; }
    if (d === hoje) V[v].dia++; if (d >= semIni && d <= hoje) V[v].sem++; if (d >= mesIni && d <= hoje) V[v].mes++; });
  const doMes = id => !mes || (META_MES_FORCADO[id] ? META_MES_FORCADO[id] === mes : (chegada[id] && diaStr_(chegada[id]).slice(0, 7) === mes));   // v233: venda de outubro contada em novembro
  // cards agora (dona atual no PipeRun)
  const foto = lerFotoFunil_(), dono = {}, HSD = hapStatusPorDeal_(), CANC = cancelamentos_();   // v171
  // v187: igual ao Painel de Implantação — card em Em contrato/Standby que a HAPVIDA já implantou (ASI Processado/Autorizado ou Planium "Proposta Implantada") conta como IMPLANTADO, na data da Hapvida
  const HAPD = implDatasHapvida_(), PLD = planiumDatasPorCard_();
  const etR = f => { const e = painelEtapa_(f[3]), id = String(f[0]); return (e === 'Em contrato' || e === 'Standby') && ([8, 9].indexOf(HSD[id]) >= 0 || PLD[id]) ? 'Implantado' : e; };
  foto.forEach(f => {
    const v = nomeV(f[4]); if (!V[v] || !doMes(String(f[0]))) return; dono[String(f[0])] = v;
    const x = V[v], val = Number(f[5]) || 0, sit = String(f[6] || ''), et = etR(f);
    if (!TM.cardNovo[String(f[0])]) x.total++;                                      // v128: card novo da troca não é card recebido (o lead já foi contado)
    if (/perdid/i.test(sit) || /perdid/.test(semAcento_(f[3]))) { x.perd[0]++; x.perd[1] += val;   // perdida em qualquer etapa (até Implantado) não conta como positiva (v171: etapa PERDIDO também, mesmo antes de virar 'Perdida')
      const cc = CANC[String(f[0])]; if (cc) { x.canc[0]++; x.canc[1] += val; if (cicloImpl_(cc.ts).chave === cicloLeads) { x.cancC[0]++; x.cancC[1] += val; } } return; }
    x.et[et][0]++; x.et[et][1] += val;
    if (et === 'Em contrato' || et === 'Implantado') x.convT++;   // v157: conversão/meta atual = só Em contrato + Implantado (Standby entra na projeção)   // v136: conversão do projeto = Em contrato + Implantado (agora) ÷ todos os leads
    if (et === 'Aguardando documentação') { const ds = f[8] instanceof Date ? f[8] : retrabData_(f[8]); const dias = ds ? Math.floor((agora.getTime() - ds.getTime()) / 86400000) : 0;
      if (dias > 5) { x.ag5[0]++; x.ag5[1] += val; x.ag5Lista.push({ id: String(f[0]), cli: primeiroNome_(String(f[1] || '').split('|')[0]), dias }); } }   // v134: parado há +5 dias em Ag. doc
    if (et === 'Em contrato') { const hs = HSD[String(f[0])];
      if (hs === 3 || hs === 12) { x.ecPag[0]++; x.ecPag[1] += val; } else if (hs === 8 || hs === 9) { x.ecVig[0]++; x.ecVig[1] += val; } }   // v134: Em contrato pelo status interno da Hapvida
    if (et === 'Aguardando documentação') x.vAg += vidasMapa_()(f[0]); else if (et === 'Em contrato') x.vEc += vidasMapa_()(f[0]); else if (et === 'Standby') x.vSb = (x.vSb || 0) + vidasMapa_()(f[0]); else if (et === 'Implantado') x.vImp = (x.vImp || 0) + vidasMapa_()(f[0]);   // v108 · v195: + vidas em Implantado: previsibilidade (vidas que vão p/ Implantado)
    if (PAINEL_POSITIVAS.indexOf(et) >= 0 || /ganh/i.test(sit)) { x.pos[0]++; x.pos[1] += val; x.vidas += vidasMapa_()(f[0]); }   // etapa positiva OU marcada como ganha (sem contar 2x)
  });
  // tempo até sair de Novo lead (1ª saída registrada), em horas úteis
  const saiu = {};
  lerMovimentos_().forEach(m => { const id = String(m[1]); if (!saiu[id] && (ehNovoLead_(m[3]) || /^\(entrou no funil\)$/.test(String(m[3])))) saiu[id] = new Date(m[0]); });
  Object.keys(saiu).forEach(id => { const v = dono[id], c = chegada[id]; if (!v || !c || saiu[id] < c || TM.cardNovo[id]) return; V[v].tempos.push(horasUteis_(c, saiu[id])); });
  // v107: IMPLANTADOS por ciclo (06 de um mês → 05 do seguinte; o 1º ciclo vai do início do projeto até 05/12/2026) e desde o início
  const entrou = {};                                       // card → 1ª vez que entrou em Implantado
  const dataMov = x => x instanceof Date ? x : (() => { const m = String(x || '').match(/^(\d{2})\/(\d{2})\/(\d{4})(?:\s+(\d{2}):(\d{2}))?/); return m ? new Date(`${m[3]}-${m[2]}-${m[1]}T${m[4] || '12'}:${m[5] || '00'}:00-03:00`) : null; })();
  lerMovimentos_().forEach(m => { if (etapaChave_(m[4]) !== 'Implantado') return; const d = dataMov(m[0]), id = String(m[1]); if (d && !isNaN(d) && (!entrou[id] || d < entrou[id])) entrou[id] = d; });
  const cicloAgora = cicloImpl_(agora), hist = {};
  // v108: POSITIVOS do mês = 1ª vez que o card entrou em Ag. documentação / Em contrato / Implantado (ou ficou Ganha), mesmo ciclo (fecha dia 05)
  const entrouPos = {};
  lerMovimentos_().forEach(m => { const k = etapaChave_(m[4]); if (PAINEL_POSITIVAS.indexOf(k) < 0 && !/^ganha$/i.test(String(m[4]))) return; const d = dataMov(m[0]), id = String(m[1]); if (d && !isNaN(d) && (!entrouPos[id] || d < entrouPos[id])) entrouPos[id] = d; });
  foto.forEach(f => {
    const id = String(f[0]), sit = String(f[6] || ''); if (/perdid/i.test(sit)) return;
    if (!(PAINEL_POSITIVAS.indexOf(etR(f)) >= 0 || /ganh/i.test(sit))) return;
    const d = entrouPos[id] || dataMov(f[8]); if (!d || isNaN(d)) return;
    const c = cicloImpl_(d), val = Number(f[5]) || 0, vid = vidasMapa_()(f[0]);
    (hist[c.chave] = hist[c.chave] || { rotulo: c.rotulo, q: 0, v: 0, vidas: 0 });
    hist[c.chave].pq = (hist[c.chave].pq || 0) + 1; hist[c.chave].pv = (hist[c.chave].pv || 0) + val; hist[c.chave].pvid = (hist[c.chave].pvid || 0) + vid;
    { const etP = etR(f); if (etP === 'Aguardando documentação') hist[c.chave].pvAg = (hist[c.chave].pvAg || 0) + vid; else if (etP === 'Em contrato') hist[c.chave].pvEc = (hist[c.chave].pvEc || 0) + vid; else if (etP === 'Standby') hist[c.chave].pvSb = (hist[c.chave].pvSb || 0) + vid; }   // v148: vidas positivas abertas por etapa
    const v = nomeV(f[4]); if (!V[v] || c.chave !== cicloAgora.chave) return;
    V[v].posC[0]++; V[v].posC[1] += val; V[v].posC[2] += vid;
  });
  // v122: META = cards que ENTRARAM em Em contrato ou Implantado dentro do mês (data da movimentação) e continuam lá (não perdidos)
  const entrouEI = {};
  lerMovimentos_().forEach(m => { const k = etapaChave_(m[4]); if (k !== 'Em contrato' && k !== 'Implantado' && !/pos.?venda|pago/.test(semAcento_(m[4]))) return; const d = dataMov(m[0]), id = String(m[1]); if (d && !isNaN(d) && (!entrouEI[id] || d < entrouEI[id])) entrouEI[id] = d; });
  foto.forEach(f => {
    const id = String(f[0]); if (/perdid/i.test(String(f[6] || ''))) return;
    const ef = etR(f); if (ef !== 'Em contrato' && ef !== 'Implantado') return;   // v157: meta ATUAL (real)
    const d = entrouEI[id] || HAPD[id] || PLD[id] || dataMov(f[8]); if (!d || isNaN(d) || cicloImpl_(d).chave !== cicloAgora.chave) return;
    const v = nomeV(f[4]); if (!V[v]) return;
    const val = Number(f[5]) || 0, vid = vidasMapa_()(f[0]);
    V[v].fat[0]++; V[v].fat[1] += val; V[v].fat[2] += vid;
  });
  foto.forEach(f => {
    const id = String(f[0]), sit = String(f[6] || ''), nomeEt = semAcento_(String(f[3] || ''));
    if (/perdid/i.test(sit) || (!/implant|pos.?venda|pago/.test(nomeEt) && etR(f) !== 'Implantado')) return;   // v187: + implantado na Hapvida       // só quem ESTÁ em Implantado (ou depois) e não foi perdido
    const d = HAPD[id] || PLD[id] || entrou[id] || dataMov(f[8]); if (!d || isNaN(d)) return;   // v187: data da Hapvida primeiro (igual ao Painel de Implantação)
    const c = cicloImpl_(d), val = Number(f[5]) || 0, vid = vidasMapa_()(f[0]);
    (hist[c.chave] = hist[c.chave] || { rotulo: c.rotulo, q: 0, v: 0, vidas: 0 }); hist[c.chave].q = (hist[c.chave].q || 0) + 1; hist[c.chave].v += val; hist[c.chave].vidas += vid;
    const v = nomeV(f[4]); if (!V[v]) return;
    V[v].impT[0]++; V[v].impT[1] += val; V[v].impT[2] += vid;
    if (c.chave === cicloAgora.chave) { V[v].impC[0]++; V[v].impC[1] += val; V[v].impC[2] += vid; }
  });
  return { V, hoje, semIni, mesIni, ciclo: cicloAgora, histImpl: hist };
}
// ===================== v155: DATA DE IMPLANTAÇÃO = DATA DA HAPVIDA (ASI) =====================
// Pedido do Kalyl (11/11): a data que vale para "implantado" é a do sistema da Hapvida, não a movimentação do funil.
// Para cada card em Implantado/Pós vendas, consulta o ASI pelo telefone e guarda a data em que a proposta da Roseli ficou
// PROCESSADA (ou Autorizada) — campo updated_at da proposta (Processado é o status final). Sem proposta no ASI (ex.: PME) → data do funil.
// Aba oculta _impl_datas. Consulta poucas por rodada (cota), só na conta principal; menu busca todas de uma vez.
const ABA_IMPL_DATAS = '_impl_datas';
const IMPL_DATAS_COLS = ['Card', 'Telefone', 'Nº orçamento', 'Status Hapvida', 'Data Hapvida (Processado)', 'Fonte', 'Conferido em'];
function implDatasLer_() {
  const out = {}, a = SpreadsheetApp.getActive().getSheetByName(ABA_IMPL_DATAS); if (!a || a.getLastRow() < 2) return out;
  a.getRange(2, 1, a.getLastRow() - 1, IMPL_DATAS_COLS.length).getValues().forEach((r, i) => { if (r[0] !== '') out[String(r[0])] = { linha: i + 2, data: r[4] instanceof Date ? r[4] : (r[4] ? new Date(r[4]) : null), fonte: String(r[5] || ''), conf: Number(r[6] instanceof Date ? r[6].getTime() : r[6]) || 0 }; });
  return out;
}
/** Data da Hapvida de cada card (card → Date), só os que têm data do ASI. */
function implDatasHapvida_() { const m = implDatasLer_(), o = {}; Object.keys(m).forEach(k => { if (m[k].data && !isNaN(m[k].data) && /^ASI/.test(m[k].fonte)) o[k] = m[k].data; }); return o; }
function implDatasAtualizar_(props, t0, forcar, max) {
  t0 = t0 || Date.now();
  if (!props.getProperty('ASI_EMAIL') || cotaRecusada_(props)) return null;
  if (!forcar && (!contaLivre_(props) || Date.now() - Number(props.getProperty('IMPL_DATAS_ULTIMA') || 0) < 30 * 60000)) return null;
  props.setProperty('IMPL_DATAS_ULTIMA', String(Date.now()));
  let plan = null; try { plan = planiumPropostasAtualizar_(props, forcar, forcar ? 50 : 15); props.deleteProperty('PLANIUM_PROP_ERRO'); } catch (e) { props.setProperty('PLANIUM_PROP_ERRO', String(e.message || e).slice(0, 200)); Logger.log('Planium propostas: ' + e); }   // v156: ASI e Planium juntos, sempre
  const ss = SpreadsheetApp.getActive(), foto = lerFotoFunil_(), ja = implDatasLer_();
  const telDe = {};
  try { const pl = leadsDaPlanilha_(); lerRegistros_(ss.getSheetByName(CFG.ABA_REG)).forEach(r => { if (r[7]) { const L = pl[String(r[0])] || {}; telDe[String(r[7])] = L.tel || L.telFmt || r[2]; } }); } catch (e) {}
  try { const a = ss.getSheetByName(ABA_ORC); if (a && a.getLastRow() > 1) a.getRange(2, 1, a.getLastRow() - 1, 8).getValues().forEach(r => { if (r[7] && r[2]) telDe[String(r[7])] = r[2]; }); } catch (e) {}
  // alvo: Implantado/Pós vendas não perdido, sem data do ASI; quem ficou "sem proposta" é conferido de novo a cada 24h
  const HSDi = hapStatusPorDeal_();   // v171: também os processados na Hapvida que ainda estão em Em contrato/Standby no CRM
  const alvos = foto.filter(f => { const id = String(f[0]), pe = painelEtapa_(f[3]); if (/perdid/i.test(String(f[6] || '')) || !(pe === 'Implantado' || ((pe === 'Em contrato' || pe === 'Standby') && [8, 9].indexOf(HSDi[id]) >= 0))) return false;
    const j = ja[id]; return !j || (!/^ASI/.test(j.fonte) && Date.now() - j.conf > 24 * 3600000); });
  const aba = abaOculta_(ABA_IMPL_DATAS, IMPL_DATAS_COLS);
  let n = 0, achadas = 0;
  for (const f of alvos) {
    if (n >= (max || 10) || Date.now() - t0 > (forcar ? 180000 : 220000)) break;   // v163: menu nunca passa de ~3 min
    const id = String(f[0]), tel = telDe[id] || '';
    let linha;
    if (!soNumeros_(tel)) linha = [id, '', '', '', '', 'sem telefone — usa a data do funil', new Date()];
    else {
      let cs = null; try { cs = asiContratosTel_(props, tel); n++; } catch (e) { Logger.log('Data implantação ' + id + ': ' + e); if (/429|muitas vezes/i.test(String(e))) break; continue; }
      if (!cs) break;   // ASI fora: tenta na próxima
      const conf = cs.filter(c => HAP_CONFIRMADO.indexOf(asiStatus_(c).codigo) >= 0 && String(c.created_at || '') >= '2026-10-01' && asiEhRoseli_(props, c))
        .sort((a, b) => (asiStatus_(b).codigo === 9) - (asiStatus_(a).codigo === 9) || String(a.updated_at || '').localeCompare(String(b.updated_at || '')));
      const c = conf[0], d = c ? asiData_(c.updated_at || c.finished_at || c.created_at) : null;
      if (c && d) { linha = [id, soNumeros_(tel), String(c.hapvida_nu_orcamento || ''), asiStatus_(c).nome, d, 'ASI (' + (c.updated_at ? 'atualizado em' : 'finalizado em') + ')', new Date()]; achadas++; }
      else linha = [id, soNumeros_(tel), '', '', '', 'sem proposta Processada da Roseli no ASI — usa a data do funil', new Date()];
    }
    if (ja[id]) aba.getRange(ja[id].linha, 1, 1, IMPL_DATAS_COLS.length).setValues([linha]);
    else { aba.getRange(aba.getLastRow() + 1, 1, 1, IMPL_DATAS_COLS.length).setValues([linha]); ja[id] = { linha: aba.getLastRow() }; }
  }
  const tot = implDatasLer_(), comAsi = Object.keys(tot).filter(k => /^ASI/.test(tot[k].fonte)).length;
  props.setProperty('IMPL_DATAS_RES', `${Utilities.formatDate(new Date(), CFG.TZ, 'dd/MM HH:mm')}: ${comAsi} implantado(s) com data da Hapvida (ASI) · ${Math.max(0, alvos.length - n)} ainda sem conferir`);
  return { consultas: n, achadas, faltam: Math.max(0, alvos.length - n), planium: plan };
}
// ===================== v156: PLANIUM — PROPOSTAS ENVIADAS (portal de vendas) → DATA DE IMPLANTAÇÃO =====================
// Portal de vendas → Enviadas: propostas da Roseli (hoje as PME). Status "implantada" → a data da linha do tempo "Proposta Implantada"
// é a data de implantação da Hapvida. Roda junto com a busca do ASI (sempre que o ASI é conferido, o Planium também é).
// Login: o mesmo do Planium dos leads (PLANIUM_USUARIO/SENHA); se precisar de outro, menu → "Planium (propostas): configurar login".
// Ligação com o card: e-mail do lead → nome do responsável/titular → coluna "Card — corrigir aqui" (manda em tudo).
const ABA_PLANIUM_PROP = '_planium_propostas';
const PLANIUM_PROP_COLS = ['ID Planium', 'Nº proposta', 'Contratante', 'Responsável', 'CNPJ/CPF', 'E-mail', 'Vidas', 'Status Planium', 'Vigência', 'Data implantada (Hapvida)', 'Card (automático)', 'Card — corrigir aqui', 'Atualizado em', 'Pasta no Drive'];   // v168: + pasta
const PLANIUM_SVC = 'https://v25-svc.planium.io/prod2/svc';
function planiumSessao_(props, forcar) {
  const s0 = props.getProperty('PLANIUM_PROP_SESSAO'), ts = Number(props.getProperty('PLANIUM_PROP_SESSAO_TS') || 0);
  if (!forcar && s0 && Date.now() - ts < 50 * 60000) return s0;
  const usuario = props.getProperty('PLANIUM_PROP_USUARIO') || props.getProperty('PLANIUM_USUARIO'), senha = props.getProperty('PLANIUM_PROP_SENHA') || props.getProperty('PLANIUM_SENHA');
  if (!usuario || !senha) throw new Error('Sem login do Planium.');
  const { r, j } = planiumLoginPost_(usuario, senha, '/web/login/entrar?target=venda');   // v179
  if (j.retcode !== 0) throw new Error('Login recusado pelo Planium: ' + (j.message || '').slice(0, 120));   // v211: estava dentro do comentário
  const h = r.getAllHeaders(), k = Object.keys(h).find(x => x.toLowerCase() === 'planium-dnv-session'), sess = k && h[k];
  if (!sess) throw new Error('Planium não devolveu a sessão.');
  props.setProperties({ PLANIUM_PROP_SESSAO: sess, PLANIUM_PROP_SESSAO_TS: String(Date.now()) });
  return sess;
}
function planiumPost_(props, url, corpo, bruto) {   // v199: bruto = devolve a resposta inteira (o s3.api manda o s3url FORA do 'result')
  const ir = sess => ufFetch_(url, { method: 'post', contentType: 'application/json;charset=utf-8', muteHttpExceptions: true, payload: JSON.stringify(corpo),
    headers: { 'Planium-dnv-Session': sess, 'planium-dnv-fqdn': CFG.FQDN, Origin: CFG.ORIGIN, Referer: CFG.ORIGIN + '/web/portalvenda/finalizadas' } });
  let r = ir(planiumSessao_(props)), j = null; try { j = JSON.parse(r.getContentText()); } catch (e) {}
  if (!j || j.retcode !== 0) { r = ir(planiumSessao_(props, true)); try { j = JSON.parse(r.getContentText()); } catch (e) { j = null; } }
  if (!j || j.retcode !== 0) throw new Error('Planium recusou (' + r.getResponseCode() + '): ' + String((j && j.message) || r.getContentText()).slice(0, 120));
  const h = r.getAllHeaders(), k = Object.keys(h).find(x => x.toLowerCase() === 'planium-dnv-session'); if (k && h[k]) props.setProperties({ PLANIUM_PROP_SESSAO: h[k], PLANIUM_PROP_SESSAO_TS: String(Date.now()) });
  return bruto ? j : j.result;
}
const planiumDataUtc_ = t => { const m = String(t || '').match(/^(\d{4}-\d{2}-\d{2})[ T](\d{2}:\d{2}(?::\d{2})?)/); return m ? new Date(m[1] + 'T' + m[2] + 'Z') : null; };
function planiumPropostasAtualizar_(props, forcar, maxTimeline) {
  if (!(props.getProperty('PLANIUM_PROP_USUARIO') || props.getProperty('PLANIUM_USUARIO')) || cotaRecusada_(props)) return null;
  if (!forcar && (!contaLivre_(props) || Date.now() - Number(props.getProperty('PLANIUM_PROP_ULTIMA') || 0) < 60 * 60000)) return null;
  props.setProperty('PLANIUM_PROP_ULTIMA', String(Date.now()));
  const lista = (planiumPost_(props, PLANIUM_SVC + '/portalvenda/portal.api', { action: 'getpropostas', tipo: 'finalizadas' }) || {}).propostas || [];
  const aba = abaOculta_(ABA_PLANIUM_PROP, PLANIUM_PROP_COLS), n = aba.getLastRow(), velho = {};
  if (aba.getMaxColumns() < PLANIUM_PROP_COLS.length) aba.insertColumnsAfter(aba.getMaxColumns(), PLANIUM_PROP_COLS.length - aba.getMaxColumns());
  if (String(aba.getRange(1, PLANIUM_PROP_COLS.length).getValue()) !== PLANIUM_PROP_COLS[PLANIUM_PROP_COLS.length - 1]) aba.getRange(1, 1, 1, PLANIUM_PROP_COLS.length).setValues([PLANIUM_PROP_COLS]);
  if (n > 1) aba.getRange(2, 1, n - 1, PLANIUM_PROP_COLS.length).getValues().forEach(r => { if (r[0] !== '') velho[String(r[0])] = r; });
  // ligação com o card: e-mail e nome do lead (cards em etapa positiva primeiro)
  const ss = SpreadsheetApp.getActive(), pl = leadsDaPlanilha_(), porEmail = {}, porNome = {}, nomeK = x => semAcento_(String(x || '').replace(/^\d+\s+/, '').replace(/\s+\d{11,14}$/, '')).replace(/[^a-z ]/g, ' ').replace(/\s+/g, ' ').trim();
  const pk = x => { const t = nomeK(x).split(' ').filter(w => w.length > 2 && ['dos', 'das', 'del'].indexOf(w) < 0); return t.length >= 2 ? t[0] + ' ' + t[t.length - 1] : ''; };
  const pos = {}; lerFotoFunil_().forEach(f => { const e = painelEtapa_(f[3]); if (['Aguardando documentação', 'Em contrato', 'Standby', 'Implantado'].indexOf(e) >= 0 && !/perdid/i.test(String(f[6] || ''))) pos[String(f[0])] = f; });
  try { lerRegistros_(ss.getSheetByName(CFG.ABA_REG)).forEach(r => { if (!r[7]) return; const L = pl[String(r[0])] || {}, d = String(r[7]), bom = pos[d] ? 2 : 1;
    const em = String(L.email || '').trim().toLowerCase(); if (em && (!porEmail[em] || bom > porEmail[em].b)) porEmail[em] = { d, b: bom };
    const nk = pk(L.nome); if (nk && (!porNome[nk] || bom > porNome[nk].b)) porNome[nk] = { d, b: bom }; }); } catch (e) {}
  Object.keys(pos).forEach(d => { const nk = pk(String(pos[d][1] || '').split('|')[1] || ''); if (nk && (!porNome[nk] || porNome[nk].b < 2)) porNome[nk] = { d, b: 2 }; });
  let tl = 0, impl = 0; const agora = new Date(), linhas = [], brutos = {};
  lista.forEach(p => {
    brutos[String(p.propostaID)] = p;   // v199: TODOS os dados da proposta vão para a ficha da pasta
    const id = String(p.propostaID), v = velho[id] || [], st = String(p.status || '');
    let titulares = []; try { titulares = typeof p.informacoes_titulares === 'string' ? JSON.parse(p.informacoes_titulares) : (p.informacoes_titulares || []); } catch (e) {}
    const nomes = [p.responsavel_nome, p.titular_nome, p.contratante_nome].concat(titulares.map(t => t && t.nome)).filter(Boolean);
    const em = String(p.contratante_email || '').trim().toLowerCase();
    const card = (em && porEmail[em] && porEmail[em].d) || (nomes.map(pk).filter(Boolean).map(k => porNome[k] && porNome[k].d).find(Boolean)) || '';
    let dImpl = v[9] instanceof Date ? v[9] : (v[9] ? new Date(v[9]) : null);
    if (st === 'implantada' && !dImpl && tl < (maxTimeline || 20)) {
      try { tl++; const h = planiumPost_(props, PLANIUM_SVC + '/common/propostas.api', { action: 'timeline', propostaID: Number(id), tipoPermissao: 2 }) || [];
        const ev = (Array.isArray(h) ? h : []).filter(x => x && x.historicoStatus === 'implantada').map(x => planiumDataUtc_(x.historicoCriacao)).filter(Boolean).sort((a, b) => a - b)[0];
        dImpl = ev || planiumDataUtc_(p.datamodificacao); } catch (e) { Logger.log('Planium timeline ' + id + ': ' + e); }
    }
    if (st === 'implantada' && dImpl) impl++;
    linhas.push([id, String(p.oper_propnum || ''), String(p.contratante_nome || ''), String(p.responsavel_nome || p.titular_nome || ''), String(p.contratante_cnpj || p.contratante_cpf || ''), em,
      Number(p.beneficiarios) || '', st, String(p.date_vigencia || ''), st === 'implantada' && dImpl ? dImpl : '', card, v[11] || '', agora, v[13] || '']);
  });
  Object.keys(velho).forEach(id => { if (!lista.some(p => String(p.propostaID) === id)) { const r = velho[id].slice(); while (r.length < PLANIUM_PROP_COLS.length) r.push(''); linhas.push(r); } });   // não some com o que saiu da lista
  if (n > 1) aba.getRange(2, 1, n - 1, PLANIUM_PROP_COLS.length).clearContent();
  if (linhas.length) { garantirLinhas_(aba, linhas.length + 1); aba.getRange(2, 1, linhas.length, PLANIUM_PROP_COLS.length).setValues(linhas); }
  try { planiumPastas_(props, brutos); } catch (e) { Logger.log('Pastas PME: ' + e); }   // v168 · v199: + dados completos
  props.setProperty('PLANIUM_PROP_RES', `${Utilities.formatDate(agora, CFG.TZ, 'dd/MM HH:mm')}: ${lista.length} proposta(s) enviadas no Planium · ${impl} implantada(s) com data · ${linhas.filter(r => r[7] === 'implantada' && !(r[11] || r[10])).length} implantada(s) sem card ligado`);
  return { propostas: lista.length, implantadas: impl, timelines: tl };
}
// v168: PASTA NO DRIVE PARA CADA PROPOSTA PME (Planium) — pasta do projeto → "PME — Empresas" → equipe → "✅ IMPLANTADO — EMPRESA — Prop nº — equipe".
// Dentro: ficha em PDF com os dados da proposta (contratante, responsável, CNPJ, e-mail, vidas, vigência, status, data de implantação, vendedor/card).
// Status no nome muda sozinho (Em análise → Implantado). Só Drive: não gasta a cota de chamadas.
function planiumPrefixo_(st) { st = semAcento_(st); return /implant/.test(st) ? '✅ IMPLANTADO' : /cancel|recus|devolv/.test(st) ? '❌ CANCELADA' : '⏳ EM ANÁLISE'; }
/** v199: transforma a proposta do Planium (JSON, com campos que são JSON em texto) em linhas "campo → valor", TODAS, sem pular nenhuma.
 *  Fica de fora só o que é da declaração de saúde (doenças, peso, altura, CID): isso não sai do Planium. */
function planiumCampos_(p) {
  const out = [], SAUDE = /decsau|declara\w*[ _-]?(de[ _-]?)?sa[uú]de|doen|(^|[_ ])cids?($|[_ ])|peso|altura|imc|patolog|cirurg|gestan|tratamento|medicament|questionario|pergunta|resposta/i;
  const rot = k => String(k).replace(/_/g, ' ').replace(/([a-z])([A-Z])/g, '$1 $2').replace(/\s+/g, ' ').trim().replace(/^./, c => c.toUpperCase());
  const val = v => { if (typeof v === 'string') { const t = v.trim(); if (/^[\[{]/.test(t)) { try { return JSON.parse(t); } catch (e) {} } } return v; };
  const anda = (v, cam) => {
    v = val(v); if (v == null || v === '') return;
    if (Array.isArray(v)) { v.forEach((x, i) => anda(x, cam.concat([`${i + 1}º`]))); return; }
    if (typeof v === 'object') { Object.keys(v).forEach(k => { if (SAUDE.test(k)) return; anda(v[k], cam.concat([rot(k)])); }); return; }
    out.push([cam.join(' › '), String(v)]);
  };
  Object.keys(p || {}).forEach(k => { if (!SAUDE.test(k)) anda(p[k], [rot(k)]); });
  return out;
}
/** v209: PDF inteiro = começa com %PDF e tem %%EOF nos últimos 2 KB. */
function planiumPdfInteiro_(by) {
  if (!by || by.length < 500) return false;
  const ini = String.fromCharCode.apply(null, by.slice(0, 5).map(b => b & 255)); if (ini.indexOf('%PDF') !== 0) return false;
  const fim = by.slice(Math.max(0, by.length - 2048)).map(b => String.fromCharCode(b & 255)).join(''); return fim.indexOf('%%EOF') >= 0;
}
function planiumPastas_(props, brutos) {
  const ss = SpreadsheetApp.getActive(), a = ss.getSheetByName(ABA_PLANIUM_PROP); if (!a || a.getLastRow() < 2) return 0;
  const pastas = implRaiz_(props); if (!pastas) return 0;
  const foto = {}; lerFotoFunil_().forEach(f => { foto[String(f[0])] = f; });
  const rows = a.getRange(2, 1, a.getLastRow() - 1, PLANIUM_PROP_COLS.length).getValues(), feito = asiJson_(props.getProperty('PLANIUM_PASTA_ASSIN') || '{}') || {};
  let n = 0; const subU = {};
  const pdfOk = asiJson_(props.getProperty('PLANIUM_PDF_OK') || '{}') || {}, pdfRes = { conferidos: 0, quebrados: 0, baixados: 0 };   // v209
  rows.forEach((r, i) => {
    const id = String(r[0] || ''); if (!id) return;
    const card = String(r[11] || r[10] || '').trim(), f = foto[card], vend = f ? String(f[4] || '') : '', cg = CRIAR_CARDS_KALYL.find(c => c.gestor && c.proposta === String(r[1] || '')), uni = cg ? (CFG.UNIDADES || []).find(u => u.nome === cg.unidade) : vend ? unidadeDe_(vend) : null;   // v236: venda do gestor → pasta da equipe
    const registro = uni ? (uni.registro || uni.nome) : 'Unidade não identificada', pre = planiumPrefixo_(r[7]);
    const dImpl = r[9] instanceof Date ? Utilities.formatDate(r[9], CFG.TZ, 'dd/MM/yyyy') : String(r[9] || '');
    const bru = (brutos || {})[id], campos = bru ? planiumCampos_(bru) : null;
    const hashB = campos ? (() => { let h = 5381; const t = JSON.stringify(campos); for (let i = 0; i < t.length; i++) h = ((h * 33) ^ t.charCodeAt(i)) >>> 0; return h.toString(36); })() : String((feito[id] || '').split('|')[6] || '');
    const assin = [pre, registro, card, dImpl, r[8], r[6], hashB].join('|'); if (feito[id] === assin + '|pdf' && r[13] && pdfOk[id]) return;
    try {
      const pu = subU[registro] = subU[registro] || (() => { const it = pastas.pme.getFoldersByName(implNome_(registro)); return it.hasNext() ? it.next() : pastas.pme.createFolder(implNome_(registro)); })();
      const nome = implNome_(`${pre} — ${r[2]} — Prop ${r[1] || id} — ${registro}`).slice(0, 120);
      let pasta = null; if (r[13]) try { pasta = DriveApp.getFolderById(String(r[13]).replace(/.*folders\//, '')); if (pasta.isTrashed()) pasta = null; } catch (e) { pasta = null; }
      if (!pasta) pasta = pu.createFolder(nome); else { if (pasta.getName() !== nome) pasta.setName(nome); try { pasta.moveTo(pu); } catch (e) {} }
      const cel = (k, v) => `<tr><td style="padding:6px 10px;color:#555;border-bottom:1px solid #eee;">${esc_(k)}</td><td style="padding:6px 10px;font-weight:600;border-bottom:1px solid #eee;">${esc_(String(v == null ? '' : v))}</td></tr>`;
      const html = `<html><body style="font-family:Arial,sans-serif;font-size:12px;"><h2 style="color:#F37021;margin:0 0 4px;">Proposta PME — ${esc_(String(r[2]))}</h2><div style="color:#777;margin-bottom:12px;">${esc_(pre)} · gerado pela automação em ${Utilities.formatDate(new Date(), CFG.TZ, 'dd/MM/yyyy HH:mm')}</div><table style="border-collapse:collapse;width:100%;">` +
        [['Status no Planium', r[7]], ['Nº da proposta', r[1]], ['ID Planium', id], ['Contratante (empresa)', r[2]], ['CNPJ', r[4]], ['Responsável', r[3]], ['E-mail', r[5]], ['Vidas', r[6]], ['Vigência', r[8]], ['Data de implantação (Hapvida)', dImpl], ['Equipe', registro], ['Vendedor(a) do card', vend || '—'], ['Card no PipeRun', card || '— (sem card ligado: cole o nº na aba _planium_propostas)']].map(x => cel(x[0], x[1])).join('') + '</table>' +
        (campos && campos.length ? `<h3 style="color:#F37021;margin:18px 0 6px;">Todos os dados da proposta no Planium (${campos.length} campos)</h3><table style="border-collapse:collapse;width:100%;font-size:11px;">` + campos.map(x => cel(x[0], x[1])).join('') + '</table>' : '') + '</body></html>';
      const nf = '00 - Ficha da proposta PME.pdf', it = pasta.getFilesByName(nf); while (it.hasNext()) it.next().setTrashed(true);
      pasta.createFile(Utilities.newBlob(html, 'text/html', 'ficha.html').getAs('application/pdf').setName(nf));
      // v169: PDF do contrato/proposta do Planium (portal de vendas → ícone PDF) — baixa 1x por proposta
      let temPdf = pasta.getFilesByName('01 - Contrato (proposta) Planium.pdf').hasNext();
      // v209 (Kalyl 24/11: "o administrativo não consegue abrir as PME"): confere se o PDF salvo está INTEIRO (termina em %%EOF); quebrado → vai para a lixeira e baixa de novo
      if (temPdf && !pdfOk[id]) { pdfRes.conferidos++; const it2 = pasta.getFilesByName('01 - Contrato (proposta) Planium.pdf'); let bom = false;
        while (it2.hasNext()) { const fl = it2.next(); if (planiumPdfInteiro_(fl.getBlob().getBytes())) { bom = true; } else { fl.setTrashed(true); pdfRes.quebrados++; } }
        if (bom) pdfOk[id] = 1; else temPdf = false; }
      if (!temPdf && !cotaRecusada_(props)) { try {
        const res = planiumPost_(props, PLANIUM_SVC + '/common/s3.api', { action: 'gets3url', tipo: 'proposta', propnum: Number(id) }, true);   // v199: o portal lê response.s3url (fora do result) — era por isso que o PDF não salvava
        const url = typeof res === 'string' ? res : (res && (res.s3url || (res.result && (typeof res.result === 'string' ? res.result : res.result.s3url || res.result.url)) || res.url)) || '';
        if (url) { const rr = ufFetch_(url, { muteHttpExceptions: true }), by = rr.getResponseCode() === 200 ? rr.getBlob().getBytes() : [];
          const hd = rr.getAllHeaders() || {}, cl = Number(hd['Content-Length'] || hd['content-length'] || 0);
          if (by.length > 500 && planiumPdfInteiro_(by) && (!cl || cl === by.length)) { pasta.createFile(Utilities.newBlob(by, 'application/pdf', '01 - Contrato (proposta) Planium.pdf')); temPdf = true; pdfOk[id] = 1; pdfRes.baixados++; }
          else Logger.log(`PDF Planium ${id}: veio incompleto (${by.length} bytes${cl ? ' de ' + cl : ''}) — tenta de novo na próxima rodada`); }
      } catch (e) { Logger.log('PDF Planium ' + id + ': ' + e); } }
      a.getRange(i + 2, 14).setValue(pasta.getUrl()); feito[id] = assin + (temPdf ? '|pdf' : ''); n++;
    } catch (e) { Logger.log('Pasta PME ' + id + ': ' + e); }
  });
  props.setProperty('PLANIUM_PASTA_ASSIN', JSON.stringify(feito));
  try { props.setProperty('PLANIUM_PDF_OK', JSON.stringify(pdfOk)); if (pdfRes.conferidos || pdfRes.baixados) props.setProperty('PLANIUM_PDF_RES', `${Utilities.formatDate(new Date(), CFG.TZ, 'dd/MM HH:mm')}: ${pdfRes.conferidos} PDF(s) conferido(s) · ${pdfRes.quebrados} estavam incompletos (foram para a lixeira) · ${pdfRes.baixados} baixado(s) de novo inteiros`); } catch (e) {}
  if (n) props.setProperty('PLANIUM_PASTA_RES', `${Utilities.formatDate(new Date(), CFG.TZ, 'dd/MM HH:mm')}: ${n} pasta(s) PME criada(s)/atualizada(s)`);
  return n;
}
/** Data de implantação do Planium por card (card → Date). */
function planiumDatasPorCard_() {
  const o = {}, a = SpreadsheetApp.getActive().getSheetByName(ABA_PLANIUM_PROP); if (!a || a.getLastRow() < 2) return o;
  a.getRange(2, 1, a.getLastRow() - 1, PLANIUM_PROP_COLS.length).getValues().forEach(r => { const card = String(r[11] || r[10] || '').trim(), d = r[9] instanceof Date ? r[9] : (r[9] ? new Date(r[9]) : null);
    if (card && d && !isNaN(d) && String(r[7]) === 'implantada' && (!o[card] || d < o[card])) o[card] = d; });
  return o;
}
function planiumPropLoginMenu() {
  const ui = SpreadsheetApp.getUi(), props = PropertiesService.getScriptProperties();
  const r1 = ui.prompt('Planium — portal de vendas (1/2)', 'Login que enxerga as propostas da Roseli (em branco = usar o mesmo login dos leads):', ui.ButtonSet.OK_CANCEL);
  if (r1.getSelectedButton() !== ui.Button.OK) return;
  if (!r1.getResponseText().trim()) { props.deleteProperty('PLANIUM_PROP_USUARIO'); props.deleteProperty('PLANIUM_PROP_SENHA'); props.deleteProperty('PLANIUM_PROP_SESSAO'); return ui.alert('✅ Usando o mesmo login dos leads.'); }
  const r2 = ui.prompt('Planium — portal de vendas (2/2)', 'Senha:', ui.ButtonSet.OK_CANCEL);
  if (r2.getSelectedButton() !== ui.Button.OK || !r2.getResponseText()) return;
  props.setProperties({ PLANIUM_PROP_USUARIO: r1.getResponseText().trim(), PLANIUM_PROP_SENHA: r2.getResponseText() }); props.deleteProperty('PLANIUM_PROP_SESSAO');
  try { const r = planiumPropostasAtualizar_(props, true, 50); ui.alert(`✅ Login salvo e testado: ${r.propostas} proposta(s) enviadas · ${r.implantadas} implantada(s).`); } catch (e) { ui.alert('❌ ' + e.message); }
}

/** Menu: busca agora no ASI a data de implantação (Processado) de todos os implantados. */
function implDatasAgora() {
  const props = PropertiesService.getScriptProperties(), ui = SpreadsheetApp.getUi(), lock = menuTrava_('implDatas', [], 'Datas de implantação (ASI + Planium)'); if (!lock) return;
  let r; try { r = implDatasAtualizar_(props, Date.now(), true, 150); try { painelImplantacao_(); } catch (e) {} } finally { lock.releaseLock(); }
  ui.alert(r ? `✅ ASI: ${r.consultas} implantado(s) conferido(s) · ${r.achadas} com a data da Hapvida.\nPlanium: ` + (r.planium ? `${r.planium.propostas} proposta(s) enviadas · ${r.planium.implantadas} implantada(s) com data` : '❌ ' + (props.getProperty('PLANIUM_PROP_ERRO') || 'não rodou')) + '.' + (r.faltam ? `\n⏳ Faltam ${r.faltam}: rode de novo.` : '') + '\n\nO Painel de Implantação já foi refeito com essas datas.' : 'Não rodou (sem acesso ao ASI ou o Google está recusando chamadas agora).');
}

// ===================== v151/v152: PAINEL DE IMPLANTAÇÃO (aba visível) =====================
// Por equipe → vendedor(a) → total da equipe; no fim o total geral. Cada mês é um bloco de colunas, lado a lado.
// v152 (pedido do Kalyl 11/11): Outubro e Novembro SEPARADOS (aqui não junta como no resto do sistema): Outubro = 01/10 → 05/11;
// depois cada mês fecha no dia 05 (sábado → sexta, domingo → segunda) e o próximo começa no dia seguinte.
// Em cada mês: EM CONTRATO · AGUARDANDO PAGAMENTO · PREVISÃO DE IMPLANTAÇÃO (= os dois somados) · IMPLANTADO (confirmado).
// Em contrato / Aguardando pagamento / Previsão = o que está pendente AGORA → só aparece no mês VIGENTE (mês fechado mostra só o que implantou nele).
// Separação: card na etapa Em contrato com proposta da Hapvida em Aguardando pagamento/Assinado (ASI 3 ou 12) → só AGUARDANDO PAGAMENTO;
// o resto da etapa Em contrato → só EM CONTRATO. Implantado (inclui Pós vendas/Pago) entra no mês em que o card entrou na etapa. Perdido não conta.
const ABA_PAINEL_IMPL = 'Painel de Implantação';
const IMPL_SEM_CARD = 'PME implantada sem card no PipeRun';   // v210
function painelImplantacaoMenu() { const n = painelImplantacao_(); try { SpreadsheetApp.getUi().alert('✅ Aba "' + ABA_PAINEL_IMPL + '" atualizada (' + n + ' linhas).'); } catch (e) {} }
const IMPL_GRUPOS = ['EM CONTRATO', 'AGUARDANDO PAGAMENTO', 'PREVISÃO DE IMPLANTAÇÃO (Em contrato + Ag. pagamento)', 'STANDBY (venda fechada · vigência futura)', 'IMPLANTADO (confirmado)'];   // v156: + Standby
/** v154: mês do painel de implantação = mês do CALENDÁRIO (01 → último dia), só neste painel (o resto do sistema segue fechando no dia 05). */
function cicloImplSep_(d) {
  const ymd = Utilities.formatDate(d, CFG.TZ, 'yyyy-MM-dd'), y = Number(ymd.slice(0, 4)), m = Number(ymd.slice(5, 7)), p = n => ('0' + n).slice(-2);
  const ult = new Date(Date.UTC(y, m, 0)).getUTCDate();
  return { chave: `${y}-${p(m)}`, rotulo: `${MESES_PT[m - 1]} ${y} (01/${p(m)} → ${ult}/${p(m)})`, ini: `${y}-${p(m)}-01`, fim: `${y}-${p(m)}-${ult}` };
}
function painelImplantacaoDados_() {
  __MOVS_ON = true; __MOVS = null;
  try {
    let mapaV = {}; try { mapaV = JSON.parse(PropertiesService.getScriptProperties().getProperty('PIPERUN_VENDEDORAS') || '{}'); } catch (e) {}
    const vendDoPR = {}; Object.keys(mapaV).forEach(v => { vendDoPR[semAcento_(mapaV[v].nome)] = v; });
    const nomeV = n => vendDoPR[semAcento_(n)] || (CFG.VENDEDORAS.find(v => semAcento_(v) === semAcento_(n))) || '';
    const dataMov = x => x instanceof Date ? x : (() => { const m = String(x || '').match(/^(\d{2})\/(\d{2})\/(\d{4})(?:\s+(\d{2}):(\d{2}))?/); return m ? new Date(`${m[3]}-${m[2]}-${m[1]}T${m[4] || '12'}:${m[5] || '00'}:00-03:00`) : null; })();
    const entrouImp = {};
    lerMovimentos_().forEach(m => { const k = etapaChave_(m[4]), d = dataMov(m[0]), id = String(m[1]); if (!d || isNaN(d)) return;
      if (k === 'Implantado' || /pos.?venda|pago/.test(semAcento_(m[4]))) { if (!entrouImp[id] || d < entrouImp[id]) entrouImp[id] = d; } });
    const dHap = implDatasHapvida_(), dPlan = planiumDatasPorCard_();   // v155/v156: data da Hapvida (ASI, depois Planium) manda; sem ela, data do funil
    const atual = cicloImplSep_(new Date()), HSD = hapStatusPorDeal_(), vid = vidasMapa_(), out = {}, rot = { '2026-10': cicloImplSep_(new Date('2026-10-15T12:00:00-03:00')).rotulo };
    rot[atual.chave] = atual.rotulo;
    const z = () => IMPL_GRUPOS.map(() => [0, 0, 0]), GI = IMPL_GRUPOS.length - 1;
    const contou = {}, fotoP = {};   // v210
    lerFotoFunil_().forEach(f => {
      const id = String(f[0]); fotoP[id] = f; if (/perdid/i.test(String(f[6] || ''))) return;
      const et = painelEtapa_(f[3]); if (et !== 'Em contrato' && et !== 'Standby' && et !== 'Implantado') return;
      contou[id] = 1;
      const v = nomeV(f[4]); if (!v) return;
      const val = Number(f[5]) || 0, vi = vid(f[0]) || 0, soma = (k, gs) => { const o = (out[k] = out[k] || {}); const x = o[v] = o[v] || z(); gs.forEach(g => { x[g][0]++; x[g][1] += vi; x[g][2] += val; }); };
      const hapImpl = et !== 'Implantado' && ([8, 9].indexOf(HSD[id]) >= 0 || dPlan[id]);   // v171: já implantado na HAPVIDA (ASI Processado/Autorizado ou Planium) mesmo com o card ainda em Em contrato/Standby → conta como implantado
      if (et === 'Implantado' || hapImpl) { const c = cicloImplSep_(META_MES_FORCADO[id] ? new Date(META_MES_FORCADO[id] + '-15T12:00:00-03:00') : (dHap[id] || dPlan[id] || entrouImp[id] || dataMov(f[8]) || new Date())); rot[c.chave] = c.rotulo; soma(c.chave, [GI]); }
      else if (et === 'Standby') soma(atual.chave, [3]);
      else soma(atual.chave, [[3, 12].indexOf(HSD[id]) >= 0 ? 1 : 0, 2]);   // pendente agora → mês vigente (e entra na previsão)
    });
    // v210 (Kalyl 28/11: "o número de implantados da Hapvida não bate"): o que a HAPVIDA já implantou entra no Implantado mesmo que o card não tenha andado.
    // (a) proposta Processada/Autorizada no ASI (aba _implantacao) com o card ainda em etapa de negociação → conta para a vendedora do card (não mexe no card)
    try { const a = SpreadsheetApp.getActive().getSheetByName('_implantacao');
      if (a && a.getLastRow() > 1) a.getRange(2, 1, a.getLastRow() - 1, 8).getValues().forEach(r => {
        const id = String(r[7] || ''), f = fotoP[id]; if (!id || !f || contou[id] || /perdid/i.test(String(f[6] || ''))) return;
        if (!/processad|autorizad/.test(semAcento_(String(r[3] || '')))) return;
        const v = nomeV(f[4]); if (!v) return; contou[id] = 1;
        const vi = vid(id) || 0, val = Number(f[5]) || 0, d = dHap[id] || (r[6] instanceof Date ? r[6] : r[6] ? new Date(String(r[6]).replace(' ', 'T') + ':00-03:00') : null) || new Date();
        const c = cicloImplSep_(META_MES_FORCADO[id] ? new Date(META_MES_FORCADO[id] + '-15T12:00:00-03:00') : isNaN(d) ? new Date() : d); rot[c.chave] = c.rotulo;
        const o = (out[c.chave] = out[c.chave] || {}), x = o[v] = o[v] || z(); x[GI][0]++; x[GI][1] += vi; x[GI][2] += val;
        (painelImplantacaoDados_.__cardAtrasado = painelImplantacaoDados_.__cardAtrasado || []).push(`${String(r[1] || '').split(' ')[0]} (${v.split(' ')[0]}: card em ${f[3]})`);
      }); } catch (e) { Logger.log('Implantado pelo ASI: ' + e); }
    // (b) proposta PME IMPLANTADA no Planium sem card ligado → linha própria "PME implantada sem card"
    try { const a = SpreadsheetApp.getActive().getSheetByName(ABA_PLANIUM_PROP);
      if (a && a.getLastRow() > 1) a.getRange(2, 1, a.getLastRow() - 1, PLANIUM_PROP_COLS.length).getValues().forEach(r => {
        if (String(r[7]) !== 'implantada' || String(r[11] || r[10] || '').trim()) return;
        const d = r[9] instanceof Date ? r[9] : dataMov(r[9]); if (!d || isNaN(d)) return;
        const c = cicloImplSep_(d); rot[c.chave] = c.rotulo;
        const o = (out[c.chave] = out[c.chave] || {}), x = o[IMPL_SEM_CARD] = o[IMPL_SEM_CARD] || z(); x[GI][0]++; x[GI][1] += Number(r[6]) || 1;
      }); } catch (e) { Logger.log('PME sem card: ' + e); }
    return { meses: Object.keys(rot).sort(), rot, out, atual: atual.chave };
  } finally { __MOVS_ON = false; __MOVS = null; }
}
function painelImplantacao_() {
  const ss = SpreadsheetApp.getActive(), D = painelImplantacaoDados_(), M = D.meses, NG = IMPL_GRUPOS.length, W = NG * 2, L = 1 + M.length * W + Math.max(0, M.length - 1);
  const B = mi => 2 + mi * (W + 1);   // v153: 1ª coluna do bloco do mês (1 coluna escura separando um mês do outro)
  let a = ss.getSheetByName(ABA_PAINEL_IMPL); if (!a) a = ss.insertSheet(ABA_PAINEL_IMPL, ss.getSheets().length);
  const vazio = () => Array(L).fill(''), linhas = [], fmt = [];
  const zero = () => M.map(() => IMPL_GRUPOS.map(() => [0, 0, 0]));
  const lin = (nome, zz) => { const r = [nome]; M.forEach((k, mi) => { if (mi) r.push(''); zz[mi].forEach((g, gi) => { if (gi < NG - 1 && k !== D.atual) r.push('—', '—'); else r.push(g[1], Math.round(g[2] * 100) / 100); }); }); return r; };
  const add = (T, zz) => zz.forEach((m, mi) => m.forEach((g, gi) => g.forEach((n, ni) => { T[mi][gi][ni] += n; })));
  { const r = vazio(); r[0] = `PAINEL DE IMPLANTAÇÃO — atualizado em ${Utilities.formatDate(new Date(), CFG.TZ, "dd/MM/yyyy 'às' HH:mm")} (a cada 1h) · só vendas da Roseli (outra promotoria fica fora)`; linhas.push(r); fmt.push('titulo'); }
  { const r = vazio(); r[0] = 'Cada mês vai do dia 01 ao último dia do mês (só neste painel). Em contrato, Aguardando pagamento e Previsão = o que está pendente AGORA, só no mês vigente; mês fechado mostra só o que implantou nele. Em contrato e Aguardando pagamento não se repetem (proposta da Hapvida em Aguardando pagamento/Assinado no ASI fica só em Aguardando pagamento). Previsão = Em contrato + Aguardando pagamento. Standby = venda fechada com vigência futura (fica fora da previsão do mês). Implantado = confirmado (Implantado/Pós vendas), no mês da DATA DA HAPVIDA (proposta Processada no ASI ou "Proposta Implantada" no Planium); sem nenhuma das duas, no mês em que o card entrou em Implantado. Perdido não conta.'; linhas.push(r); fmt.push('nota'); }
  const c1 = vazio(), c2 = vazio(), c3 = vazio(); c3[0] = 'Vendedor(a)';
  M.forEach((k, mi) => { const b = B(mi) - 1; c1[b] = D.rot[k] + (k === D.atual ? ' — VIGENTE' : ' — fechado');
    IMPL_GRUPOS.forEach((g, gi) => { c2[b + gi * 2] = g; c3[b + gi * 2] = 'Vidas'; c3[b + gi * 2 + 1] = 'Valor'; }); });
  linhas.push(c1, c2, c3); fmt.push('mes', 'grupo', 'cab');
  const G = zero();
  (CFG.UNIDADES || []).forEach(u => {
    const r = vazio(); r[0] = `EQUIPE ${u.nome.toUpperCase()}` + (u.gestor ? ` — gestor(a): ${u.gestor}` : ''); linhas.push(r); fmt.push('equipe');
    const T = zero();
    vendUnidade_(u).forEach(v => { const zz = M.map(k => ((D.out[k] || {})[v]) || IMPL_GRUPOS.map(() => [0, 0, 0])); add(T, zz); linhas.push(lin(v, zz)); fmt.push(''); });
    linhas.push(lin('TOTAL DA EQUIPE ' + u.nome.toUpperCase(), T)); fmt.push('total'); add(G, T);
    linhas.push(vazio()); fmt.push('');
  });
  if (M.some(k => (D.out[k] || {})[IMPL_SEM_CARD])) {   // v210
    const r = vazio(); r[0] = 'SEM CARD NO PIPERUN (implantado na Hapvida/Planium, falta ligar ao card)'; linhas.push(r); fmt.push('equipe');
    const zz = M.map(k => ((D.out[k] || {})[IMPL_SEM_CARD]) || IMPL_GRUPOS.map(() => [0, 0, 0])); linhas.push(lin(IMPL_SEM_CARD, zz)); fmt.push(''); add(G, zz);
    linhas.push(vazio()); fmt.push('');
  }
  linhas.push(lin('TOTAL GERAL (todas as equipes)', G)); fmt.push('geral');
  a.clear(); try { a.getRange(1, 1, a.getMaxRows(), a.getMaxColumns()).breakApart(); } catch (e) {}
  if (a.getMaxColumns() < L) a.insertColumnsAfter(a.getMaxColumns(), L - a.getMaxColumns());
  garantirLinhas_(a, linhas.length);
  a.getRange(1, 1, linhas.length, L).setValues(linhas);
  const n0 = 6;
  if (linhas.length >= n0) M.forEach((k, mi) => IMPL_GRUPOS.forEach((g, gi) => { const c = B(mi) + gi * 2;
    a.getRange(n0, c, linhas.length - n0 + 1, 1).setNumberFormat('0'); a.getRange(n0, c + 1, linhas.length - n0 + 1, 1).setNumberFormat('"R$" #,##0.00'); }));
  const cores = ['#FFF4CC', '#FFE0CC', '#E0ECFF', '#EDE4FF', '#D9F2E3'];
  fmt.forEach((f, i) => { const r = a.getRange(i + 1, 1, 1, L);
    if (f === 'titulo') r.setFontWeight('bold').setFontSize(13).setBackground('#1F3864').setFontColor('#FFFFFF');
    else if (f === 'nota') r.setFontStyle('italic').setFontColor('#6B7280').setFontSize(9);
    else if (f === 'mes') r.setFontWeight('bold').setBackground('#1F3864').setFontColor('#FFFFFF').setHorizontalAlignment('center');
    else if (f === 'grupo') { r.setFontWeight('bold').setHorizontalAlignment('center').setWrap(true); M.forEach((k, mi) => IMPL_GRUPOS.forEach((g, gi) => a.getRange(i + 1, B(mi) + gi * 2, 1, 2).setBackground(cores[gi]))); }
    else if (f === 'cab') r.setFontWeight('bold').setBackground('#F3F4F6').setHorizontalAlignment('center');
    else if (f === 'equipe') r.setFontWeight('bold').setBackground('#DBE4FF').setFontColor('#1F3864');
    else if (f === 'total') r.setFontWeight('bold').setBackground('#EEF2FF');
    else if (f === 'geral') r.setFontWeight('bold').setBackground('#1F3864').setFontColor('#FFFFFF'); });
  try { M.forEach((k, mi) => { a.getRange(3, B(mi), 1, W).merge(); IMPL_GRUPOS.forEach((g, gi) => a.getRange(4, B(mi) + gi * 2, 1, 2).merge()); }); } catch (e) {}
  M.forEach((k, mi) => { if (!mi) return; const c = B(mi) - 1; try { a.getRange(1, c, linhas.length, 1).setBackground('#1F3864'); a.setColumnWidth(c, 14); } catch (e) {} });   // v153: coluna separando os meses
  try { a.setFrozenRows(5); a.setFrozenColumns(1); a.setColumnWidth(1, 260); } catch (e) {}
  PropertiesService.getScriptProperties().setProperty('PAINEL_IMPL_TS', String(Date.now()));
  return linhas.length;
}
// ===================== v182: MOVER OS PERDIDOS PARA A ETAPA DO MOTIVO (autorizado pelo Kalyl 16/11 15h29) =====================
// Na aba "_perdidos_motivo", coluna H "Classificação" (1 = SEM RETORNO · 2 = SEM INTERESSE · 3 = FORA DE PREÇO OU REGIÃO), preenchida a partir
// do motivo/anotação. A automação move o card PERDIDO para a etapa de MESMO NOME no funil em que ele está (Mogi, Consolação ou Gileade)
// e grava o resultado na coluna I. Só mexe em card que ainda está Perdido e fora dessas 3 etapas. Nota no card com o motivo.
const PERD_ETAPAS = { '1': { nome: 'SEM RETORNO', re: /sem\s*retorno/ }, '2': { nome: 'SEM INTERESSE', re: /sem\s*interesse/ }, '3': { nome: 'FORA DE PREÇO OU REGIÃO', re: /fora\s*de\s*preco|preco\s*ou\s*regiao/ } };
function perdidosMover_(props, t0, segMax) {
  if (!props.getProperty('PIPERUN_TOKEN') || cotaRecusada_(props)) return null;
  const aba = SpreadsheetApp.getActive().getSheetByName(ABA_PERD_MOT); if (!aba || aba.getLastRow() < 2) return null;
  if (aba.getRange(1, 8).getValue() !== 'Classificação (1/2/3)') aba.getRange(1, 8, 1, 3).setValues([['Classificação (1/2/3)', 'Movido', 'Motivo (resumo)']]);
  const n = aba.getLastRow() - 1, vals = aba.getRange(2, 1, n, 10).getValues();
  const ets = {}, etapas = p => ets[p] = ets[p] || prLista_(pr_('get', `/stages?show=200&pipeline_id=${p}`));
  const tI = Date.now(); let feitos = 0, pend = 0, erros = 0;
  for (let i = 0; i < n; i++) {
    const r = vals[i], cls = String(r[7] || '').trim().charAt(0), alvo = PERD_ETAPAS[cls];
    if (!alvo || String(r[8] || '')) continue;
    pend++;
    if (Date.now() - tI > (segMax || 120) * 1000 || Date.now() - (t0 || tI) > 150000) continue;
    const id = String(r[0]); let res = '';
    try {
      const j = pr_('get', '/deals/' + id), d = (j && j.data && (j.data.data || j.data)) || {};
      const lista = etapas(d.pipeline_id), atual = (lista.find(e => Number(e.id) === Number(d.stage_id)) || {}).name || '';
      const destino = lista.find(e => alvo.re.test(semAcento_(e.name)));
      if (!d.id) res = 'não achei o card';
      else if (situacaoDeal_(d) !== 'Perdida') res = 'não mexi: o card não está perdido (' + situacaoDeal_(d) + ' · ' + atual + ')';
      else if (Object.keys(PERD_ETAPAS).some(k => PERD_ETAPAS[k].re.test(semAcento_(atual)))) res = 'já estava em ' + atual;
      else if (!destino) res = 'o funil deste card não tem a etapa ' + alvo.nome;
      else {
        pr_('put', '/deals/' + id, { stage_id: Number(destino.id) });
        try { pr_('post', '/notes', { deal_id: Number(id), text: `📋 <b>Motivo da perda classificado: ${esc_(alvo.nome)}</b> (pedido do Kalyl, 16/11)${r[9] ? '<br>' + esc_(String(r[9]).slice(0, 200)) : ''}` }); } catch (e) {}
        res = 'movido → ' + destino.name + ' · ' + Utilities.formatDate(new Date(), CFG.TZ, 'dd/MM HH:mm'); feitos++;
      }
    } catch (e) { res = ''; erros++; if (/429/.test(String(e))) break; }
    if (res) { aba.getRange(i + 2, 9).setValue(res); pend--; }
  }
  props.setProperty('PERD_MOVER_RESUMO', `${Utilities.formatDate(new Date(), CFG.TZ, 'dd/MM HH:mm')}: ${feitos} card(s) movido(s) agora para a etapa do motivo` + (pend > 0 ? ` · faltam ${pend} (continua na próxima rodada)` : ' · CONCLUÍDO') + (erros ? ` · ${erros} erro(s), tenta de novo` : ''));
  return { feitos, pend };
}

// ===================== v181: MOTIVO DOS PERDIDOS (base do relatório semanal do Ettore/Hapvida) =====================
// Para cada card PERDIDO do projeto cujo lead chegou a partir de 01/11: lê no PipeRun o motivo de perda e a última anotação da vendedora
// e grava na aba oculta "_perdidos_motivo" (1x por card; relê se o card mudou). Sem dados de saúde: só o texto da anotação, cortado em 400 caracteres.
const ABA_PERD_MOT = '_perdidos_motivo', PERD_MOT_DESDE = '2026-11-01';
function perdidosMotivos_(props, t0, segMax) {
  if (!props.getProperty('PIPERUN_TOKEN') || cotaRecusada_(props)) return null;
  const ss = SpreadsheetApp.getActive(), reg = ss.getSheetByName(CFG.ABA_REG); if (!reg) return null;
  const aba = abaOculta_(ABA_PERD_MOT, ['Card', 'Lead', 'Etapa', 'Motivo de perda (PipeRun)', 'Última anotação', 'Data da anotação', 'Lido em']);
  const ja = {}; if (aba.getLastRow() > 1) aba.getRange(2, 1, aba.getLastRow() - 1, 3).getValues().forEach((r, i) => { ja[String(r[0])] = { linha: i + 2, etapa: String(r[2]) }; });
  const dt = x => x instanceof Date ? Utilities.formatDate(x, CFG.TZ, 'yyyy-MM-dd') : (() => { const m = String(x || '').match(/^(\d{2})\/(\d{2})\/(\d{4})/); return m ? `${m[3]}-${m[2]}-${m[1]}` : ''; })();
  const leadDe = {}; lerRegistros_(reg).forEach(r => { if (r[7] && dt(r[1]) >= PERD_MOT_DESDE) leadDe[String(r[7])] = String(r[0]); });
  const tro = ss.getSheetByName(ABA_TROCA); if (tro && tro.getLastRow() > 1) tro.getRange(2, 1, tro.getLastRow() - 1, 10).getValues().forEach(r => { if (r[8] && r[9] && !leadDe[String(r[8])]) leadDe[String(r[8])] = String(r[9]); });
  const alvos = lerFotoFunil_().filter(f => /perdid/i.test(String(f[6] || '')) && leadDe[String(f[0])] && (!ja[String(f[0])] || ja[String(f[0])].etapa !== String(f[3])));
  const tI = Date.now(); let feitos = 0; const novas = [];
  for (const f of alvos) {
    if (Date.now() - tI > (segMax || 120) * 1000 || Date.now() - (t0 || tI) > 150000) break;
    const id = String(f[0]); let motivo = '', obs = { texto: '', quando: '' };
    try { const j = pr_('get', '/deals/' + id); const d = (j && j.data && (j.data.data || j.data)) || {};
      motivo = String((d.lost_reason && (d.lost_reason.name || d.lost_reason)) || d.reason_close || d.loss_reason || '').slice(0, 200); } catch (e) { if (/429/.test(String(e))) break; }
    try { obs = observacaoDeal_(id) || obs; } catch (e) {}
    const linha = [id, leadDe[id], String(f[3]), motivo, String(obs.texto || '').slice(0, 400), String(obs.quando || ''), new Date()];
    if (ja[id]) aba.getRange(ja[id].linha, 1, 1, 7).setValues([linha]); else novas.push(linha);
    feitos++;
  }
  if (novas.length) { const ini = aba.getLastRow() + 1; garantirLinhas_(aba, ini + novas.length - 1); aba.getRange(ini, 1, novas.length, 7).setValues(novas); }
  const falta = alvos.length - feitos;
  props.setProperty('PERD_MOT_RESUMO', `${Utilities.formatDate(new Date(), CFG.TZ, 'dd/MM HH:mm')}: ${feitos} perdido(s) lidos agora · ${Object.keys(ja).length + novas.length} na aba _perdidos_motivo` + (falta > 0 ? ` · faltam ${falta} (continua na próxima rodada)` : ' · em dia'));
  return { feitos, falta };
}

/** v123: dia de fechamento do ciclo de um mês (m = 1..12): dia 05; se cair no sábado fecha na sexta (04), se cair no domingo fecha na segunda (06). */
function fechamentoCiclo_(y, m) { const d = new Date(Date.UTC(y, m - 1, 5, 12)), w = d.getUTCDay(); const dia = w === 6 ? 4 : w === 0 ? 6 : 5; return `${y}-${('0' + m).slice(-2)}-${('0' + dia).slice(-2)}`; }
/** v107/v123: ciclo de implantação de uma data. Fecha no dia útil mais perto do dia 05; o 1º (início do projeto, out/26) vai até o fechamento de dezembro/2026 (04/12, sexta). */
function cicloImpl_(d) {
  const ymd = Utilities.formatDate(d, CFG.TZ, 'yyyy-MM-dd'), p = n => ('0' + n).slice(-2), br = s => s.slice(8, 10) + '/' + s.slice(5, 7);
  const prox = (y, m) => m === 12 ? [y + 1, 1] : [y, m + 1], ant = (y, m) => m === 1 ? [y - 1, 12] : [y, m - 1];
  const dia1 = s => { const t = new Date(Date.UTC(Number(s.slice(0, 4)), Number(s.slice(5, 7)) - 1, Number(s.slice(8, 10)) + 1, 12)); return Utilities.formatDate(t, 'UTC', 'yyyy-MM-dd'); };
  const f1 = fechamentoCiclo_(2026, 12);
  if (ymd <= f1) return { chave: '2026-11', rotulo: `Novembro 2026 (início do projeto → ${br(f1)})`, ini: '2026-10-01', fim: f1 };
  let y = Number(ymd.slice(0, 4)), m = Number(ymd.slice(5, 7));
  if (ymd <= fechamentoCiclo_(y, m)) [y, m] = ant(y, m);
  const [y2, m2] = prox(y, m), ini = dia1(fechamentoCiclo_(y, m)), fim = fechamentoCiclo_(y2, m2);
  return { chave: `${y}-${p(m)}`, rotulo: `${MESES_PT[m - 1]} ${y} (${br(ini)} → ${br(fim)})`, ini, fim };
}
const MESES_PT = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
function nomeMes_(mes) { return MESES_PT[Number(mes.slice(5, 7)) - 1] + ' ' + mes.slice(0, 4); }
/** v97: aba fixa com o desempenho de um mês fechado ("Desempenho — Outubro 2026"). Não muda mais depois de salva. */
function salvarPainelMes_(mes) { return painelEquipes_(mes); }
function salvarPainelMesMenu() {
  const ui = SpreadsheetApp.getUi();
  const sug = Utilities.formatDate(addDias_(meioDia_(Utilities.formatDate(new Date(), CFG.TZ, 'yyyy-MM-01')), -1), CFG.TZ, 'MM/yyyy');
  const r = ui.prompt('Desempenho de um mês', `Qual mês salvar? (ex.: ${sug})\nA aba "Desempenho — <mês>" é criada (ou refeita) com os leads que chegaram nesse mês.`, ui.ButtonSet.OK_CANCEL);
  if (r.getSelectedButton() !== ui.Button.OK) return;
  const m = String(r.getResponseText() || sug).trim().match(/^(\d{1,2})\/(\d{4})$/); if (!m) return ui.alert('Use o formato MM/AAAA.');
  const mes = m[2] + '-' + ('0' + m[1]).slice(-2);
  salvarPainelMes_(mes); ui.alert('✅ Aba "Desempenho — ' + nomeMes_(mes) + '" salva.');
}
function painelEquipes_(mes, completo) {   // v190: completo = layout antigo (todas as colunas) — só para conferência/testes
  const ss = SpreadsheetApp.getActive();
  const nomeAba = mes ? 'Desempenho — ' + nomeMes_(mes) : ABA_PAINEL_EQ;
  let a = ss.getSheetByName(nomeAba); if (!a && !mes && ss.getSheetByName('Desempenho por equipe')) { a = ss.getSheetByName('Desempenho por equipe'); a.setName(nomeAba); } if (!a) a = ss.insertSheet(nomeAba, ss.getSheets().length);
  if (!mes && !completo) return painelEquipesSimples_(a);   // v190: aba enxuta (Kalyl 17/11) — conversão = vidas fechadas ÷ leads do mês, igual à Hapvida
  const { V, hoje, semIni, mesIni, ciclo, histImpl } = painelDados_(new Date(), mes);
  const fmtD = s => s.slice(8, 10) + '/' + s.slice(5, 7);
  const brl = v => 'R$ ' + (Math.round(v * 100) / 100).toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  const cel = p => p[0] ? `${p[0]} · ${brl(p[1])}` : '0';
  const media = t => t.length ? (Math.round(t.reduce((a, b) => a + b, 0) / t.length * 10) / 10).toString().replace('.', ',') + 'h' : '—';
  const EXTRA = { 'Aguardando documentação': ['↳ há MAIS DE 5 DIAS em Ag. documentação (qtd · valor)'], 'Em contrato': ['↳ Em contrato: AGUARDANDO PAGAMENTO na Hapvida (qtd · valor)', '↳ Em contrato: AGUARDANDO VIGÊNCIA (Hapvida autorizado/processado) (qtd · valor)'] };   // v134
  const cab = (mes ? ['Vendedora', `Leads recebidos em ${nomeMes_(mes)}`] : ['Vendedora', `Leads hoje (${fmtD(hoje)})`, `Semana (desde ${fmtD(semIni)})`, `Leads no mês — ${ciclo.rotulo}`, 'Leads desde o início do projeto (out/26)']).concat([].concat.apply([], PAINEL_ETAPAS.map(e => [e + ' (qtd · valor)'].concat(EXTRA[e] || []))))
    .concat(['Perdidos (qtd · valor)', `↳ CANCELADOS no mês — eram positivos e foram para Perdido (qtd · valor)`, '↳ CANCELADOS desde o início (qtd · valor)', 'POSITIVOS — Ag. doc + Em contrato + Implantado ou Ganha (qtd · valor)', 'VIDAS fechadas (nos positivos)', 'Conversão do mês (Em contrato + Implantado no mês ÷ leads do mês)', 'Conversão do projeto desde out/26 (Em contrato + Implantado ÷ todos os leads)', 'Tempo médio p/ sair de Novo lead (horas úteis)', 'Cards no CRM'])
    .concat([`POSITIVOS NO MÊS — ${ciclo.rotulo} (qtd · valor mensal)`, 'Vidas positivas no mês',
      `IMPLANTADOS NO MÊS — ${ciclo.rotulo} (qtd · valor)`, 'Vidas implantadas no mês',
      'Vidas em Aguardando documentação (agora)', 'Vidas em Em contrato (agora)', 'Vidas em Standby (agora)', 'PREVISÃO p/ implantar — Ag. doc + Em contrato + Standby (qtd · valor)', 'Vidas na previsão',
      'IMPLANTADOS DESDE O INÍCIO DO PROJETO (qtd · valor)', 'Vidas implantadas desde o início']);
  const linhas = [], fmt = [];
  linhas.push([mes ? `DESEMPENHO DE ${nomeMes_(mes).toUpperCase()} — mês fechado · salvo em ${Utilities.formatDate(new Date(), CFG.TZ, "dd/MM/yyyy 'às' HH:mm")}` : `DESEMPENHO POR EQUIPE E VENDEDORA — atualizado em ${Utilities.formatDate(new Date(), CFG.TZ, "dd/MM/yyyy 'às' HH:mm")} (a cada 1h)`].concat(Array(cab.length - 1).fill(''))); fmt.push('titulo');
  if (mes) { linhas.push([`Só os leads que CHEGARAM em ${nomeMes_(mes)} e os cards deles. Etapas = onde cada card estava no momento em que o mês foi salvo. Perdido conta só em "Perdidos"; positivo = Ag. documentação, Em contrato, Implantado ou Ganha (1 vez).`].concat(Array(cab.length - 1).fill(''))); fmt.push('nota'); }
  linhas.push(['Etapas = posição AGORA no PipeRun (cards abertos ou ganhos), de todo o projeto (outubro + novembro…). Implantado inclui Pós vendas. Perdido em qualquer etapa (até Implantado) entra só em "Perdidos". Positivo = Aguardando documentação, Em contrato ou Implantado, ou marcado como Ganha — contado 1 vez só. Leads recebidos = data em que o lead caiu, pela vendedora atual; lead repetido (mesmo telefone) conta 1x só e lead que fechou com outra promotoria não entra. Leads no mês = mesmo mês da TV (o 1º junta outubro + novembro até o fechamento de 04/12; depois mês a mês, com a data de corte). Conversão do mês = cards que entraram em Em contrato ou Implantado no mês ÷ leads do mês (igual à TV). Conversão do projeto = cards em Em contrato ou Implantado hoje ÷ todos os leads desde outubro/26.'].concat(Array(cab.length - 1).fill(''))); fmt.push('nota');
  const tot = () => ({ canc: [0, 0], cancC: [0, 0], ag5: [0, 0], ecPag: [0, 0], ecVig: [0, 0], dia: 0, sem: 0, mes: 0, et: PAINEL_ETAPAS.reduce((o, e) => { o[e] = [0, 0]; return o; }, {}), perd: [0, 0], pos: [0, 0], total: 0, tempos: [], vidas: 0, impC: [0, 0, 0], impT: [0, 0, 0], posC: [0, 0, 0], vAg: 0, vEc: 0, vSb: 0, leadsC: 0, leadsT: 0, convT: 0, fat: [0, 0, 0] });
  const soma = (T, x) => { ['ag5', 'ecPag', 'ecVig', 'canc', 'cancC'].forEach(k => { T[k][0] += (x[k] || [0, 0])[0]; T[k][1] += (x[k] || [0, 0])[1]; }); ['dia', 'sem', 'mes', 'total', 'leadsC', 'leadsT', 'convT'].forEach(k => { T[k] += x[k] || 0; }); [0, 1, 2].forEach(k => { T.fat[k] += (x.fat || [0, 0, 0])[k]; }); PAINEL_ETAPAS.forEach(e => { T.et[e][0] += x.et[e][0]; T.et[e][1] += x.et[e][1]; }); T.perd[0] += x.perd[0]; T.perd[1] += x.perd[1]; T.pos[0] += x.pos[0]; T.pos[1] += x.pos[1]; T.vidas += x.vidas || 0; T.tempos = T.tempos.concat(x.tempos); [0, 1, 2].forEach(k => { T.impC[k] += (x.impC || [0, 0, 0])[k]; T.impT[k] += (x.impT || [0, 0, 0])[k]; T.posC[k] += (x.posC || [0, 0, 0])[k]; }); T.vAg += x.vAg || 0; T.vEc += x.vEc || 0; T.vSb = (T.vSb || 0) + (x.vSb || 0); };
  const extraDe = (e, x) => e === 'Aguardando documentação' ? [cel(x.ag5 || [0, 0])] : e === 'Em contrato' ? [cel(x.ecPag || [0, 0]), cel(x.ecVig || [0, 0])] : [];
  const linhaDe = (nome, x) => (mes ? [nome, x.mes] : [nome, x.dia, x.sem, x.leadsC || 0, x.leadsT || 0]).concat([].concat.apply([], PAINEL_ETAPAS.map(e => [cel(x.et[e])].concat(extraDe(e, x))))).concat([cel(x.perd), cel(x.cancC || [0, 0]), cel(x.canc || [0, 0]), cel(x.pos), x.vidas || 0, pctC_((x.fat || [0])[0], mes ? x.mes : x.leadsC), pctC_(x.convT, x.leadsT), media(x.tempos), x.total, cel(x.posC), x.posC[2], cel(x.impC), x.impC[2], x.vAg || 0, x.vEc || 0, x.vSb || 0,
    cel([x.et['Aguardando documentação'][0] + x.et['Em contrato'][0] + x.et['Standby'][0], x.et['Aguardando documentação'][1] + x.et['Em contrato'][1] + x.et['Standby'][1]]), (x.vAg || 0) + (x.vEc || 0) + (x.vSb || 0), cel(x.impT), x.impT[2]]);
  const G = tot();
  (CFG.UNIDADES || []).forEach(u => {
    linhas.push(['']. concat(Array(cab.length - 1).fill(''))); fmt.push('');
    linhas.push([`EQUIPE ${u.nome.toUpperCase()} — gestor(a): ${u.gestor || '—'}  ·  registro: ${u.registro || u.nome}`].concat(Array(cab.length - 1).fill(''))); fmt.push('equipe');
    linhas.push(cab.slice()); fmt.push('cab');
    const T = tot();
    vendUnidade_(u).forEach(v => { const x = V[v]; if (!x) return; linhas.push(linhaDe(v, x)); fmt.push(''); soma(T, x); });
    linhas.push(linhaDe('TOTAL DA EQUIPE', T)); fmt.push('total'); soma(G, T);
  });
  linhas.push([''].concat(Array(cab.length - 1).fill(''))); fmt.push('');
  linhas.push(cab.slice()); fmt.push('cab');
  linhas.push(linhaDe('TOTAL GERAL (3 equipes)', G)); fmt.push('total');
  // v107: histórico — quanto foi implantado em cada mês (ciclo fecha todo dia 05)
  const ks = Object.keys(histImpl || {}).sort();
  if (ks.length) {
    linhas.push([''].concat(Array(cab.length - 1).fill(''))); fmt.push('');
    linhas.push(['POSITIVOS E IMPLANTADOS POR MÊS — cada mês fecha no dia 05 do mês seguinte (se cair no sábado fecha na sexta, se cair no domingo fecha na segunda) e o próximo começa do zero'].concat(Array(cab.length - 1).fill(''))); fmt.push('equipe');
    linhas.push(['Mês', 'Positivos (qtd)', 'Valor mensal positivo', 'Vidas positivas', '↳ Vidas em Aguardando documentação', '↳ Vidas em Em contrato', '↳ Vidas em Standby', 'Implantados (qtd)', 'Valor mensal implantado', 'Vidas implantadas'].concat(Array(cab.length - 10).fill(''))); fmt.push('cab');   // v148
    const S = [0, 0, 0, 0, 0, 0, 0, 0, 0];
    ks.forEach(k => { const h = histImpl[k], r = [h.pq || 0, h.pv || 0, h.pvid || 0, h.pvAg || 0, h.pvEc || 0, h.pvSb || 0, h.q || 0, h.v || 0, h.vidas || 0]; r.forEach((n, i) => { S[i] += n; });
      linhas.push([h.rotulo + (k === ciclo.chave ? ' — em andamento' : ' — fechado'), r[0], brl(r[1]), r[2], r[3], r[4], r[5], r[6], brl(r[7]), r[8]].concat(Array(cab.length - 10).fill(''))); fmt.push(''); });
    linhas.push(['DESDE O INÍCIO DO PROJETO', S[0], brl(S[1]), S[2], S[3], S[4], S[5], S[6], brl(S[7]), S[8]].concat(Array(cab.length - 10).fill(''))); fmt.push('total');
  }
  a.clear(); try { a.getRange(1, 1, a.getMaxRows(), a.getMaxColumns()).breakApart(); } catch (e) {}
  if (a.getMaxColumns() < cab.length) a.insertColumnsAfter(a.getMaxColumns(), cab.length - a.getMaxColumns());
  garantirLinhas_(a, linhas.length);
  a.getRange(1, 1, linhas.length, cab.length).setValues(linhas);
  { const cV = cab.indexOf('VIDAS fechadas (nos positivos)') + 1; if (cV > 0) a.getRange(1, cV, linhas.length, 1).setNumberFormat('0');
    ['Vidas positivas no mês', 'Vidas implantadas no mês', 'Vidas em Aguardando documentação (agora)', 'Vidas em Em contrato (agora)', 'Vidas em Standby (agora)', 'Vidas na previsão', 'Vidas implantadas desde o início'].map(n => cab.indexOf(n)).forEach(i => { if (i >= 0) a.getRange(1, i + 1, linhas.length, 1).setNumberFormat('0'); }); }   // v103: vidas = quantidade, nunca %
  fmt.forEach((f, i) => {
    const r = a.getRange(i + 1, 1, 1, cab.length);
    if (f === 'titulo') r.setFontWeight('bold').setFontSize(13).setBackground('#1F3864').setFontColor('#FFFFFF');
    else if (f === 'nota') r.setFontStyle('italic').setFontColor('#6B7280').setFontSize(9);
    else if (f === 'equipe') r.setFontWeight('bold').setBackground('#DBE4FF').setFontColor('#1F3864');
    else if (f === 'cab') r.setFontWeight('bold').setBackground('#F3F4F6').setWrap(true);
    else if (f === 'total') r.setFontWeight('bold').setBackground('#ECFDF5');
  });
  try { a.setColumnWidth(1, 230); for (let c = 2; c <= cab.length; c++) a.setColumnWidth(c, c <= (mes ? 2 : 5) ? 95 : 140); a.setFrozenColumns(1); } catch (e) {}
  if (mes) { try { a.protect().setDescription('Desempenho do mês fechado — não editar').setWarningOnly(true); } catch (e) {} return linhas.length; }
  PropertiesService.getScriptProperties().setProperty('PAINEL_EQ_TS', String(Date.now()));
  try { painelImplantacao_(); } catch (e) { Logger.log('Painel de Implantação: ' + e); }   // v151
  return linhas.length;
}

/** v190/v191 (Kalyl 17/11): Desempenho do Projeto Hapvida ENXUTO. Período = mês do projeto (o 1º junta OUTUBRO + NOVEMBRO, do início até 04/12; depois fecha dia 05).
 *  O Painel de Implantação é que separa mês a mês. Conversão = VIDAS FECHADAS (implantadas no período, data da Hapvida) ÷ LEADS ÚNICOS recebidos no período. */
function painelEquipesSimples_(a) {
  // v193 (Kalyl 18/11): SÓ O MÊS ATUAL do calendário — leads que chegaram do dia 01 em diante e os cards deles; vidas fechadas = implantadas no mês (data da Hapvida, igual ao Painel de Implantação)
  const agora = new Date(), mesK = Utilities.formatDate(agora, CFG.TZ, 'yyyy-MM'), { V } = painelDados_(agora, mesK);
  const I = painelImplantacaoDados_(), IM = (I.out || {})[mesK] || {};
  const periodo = `${nomeMes_(mesK)} (01/${mesK.slice(5, 7)} → ${Utilities.formatDate(agora, CFG.TZ, 'dd/MM')})`;
  const brl = v => 'R$ ' + (Math.round(v * 100) / 100).toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  const cel = p => p[0] ? `${p[0]} · ${brl(p[1])}` : '0';
  const pct = (n, d) => d ? (Math.round(n / d * 1000) / 10).toString().replace('.', ',') + '%' : '—';
  const ANDA = ['Novo lead', 'Tratativa iniciada', 'Negociação com estudo', 'Follow up', 'Ponto de atenção'];
  const cab = ['Vendedora', 'Leads recebidos no mês (únicos)', 'Em atendimento', 'Aguardando documentação (qtd · valor)', 'Em contrato (qtd · valor)', 'Standby (qtd · valor)', 'Implantados (qtd · valor)', 'POSITIVOS — Ag. doc + Em contrato + Standby + Implantado (qtd · valor)', 'VIDAS POSITIVAS', 'VIDAS FECHADAS (implantadas)', 'CONVERSÃO (vidas fechadas ÷ leads)', 'Perdidos'];   // v192: volta POSITIVOS / VIDAS POSITIVAS
  const z = () => ({ leads: 0, anda: 0, ag: [0, 0], ec: [0, 0], sb: [0, 0], imp: [0, 0], pos: [0, 0], vpos: 0, vAg: 0, vEc: 0, vSb: 0, vImp: 0, nImp: 0, vid: 0, perd: 0 });
  const de = v => { const x = V[v], o = z(); if (!x) return o;
    o.leads = x.mes || 0; o.anda = ANDA.reduce((s2, e) => s2 + ((x.et[e] || [0])[0] || 0), 0); o.ag = x.et['Aguardando documentação']; o.ec = x.et['Em contrato']; o.sb = x.et['Standby'];
    const im = (IM[v] || [])[4] || [0, 0, 0]; o.imp = [im[0], im[2]]; o.vid = im[1]; o.perd = x.perd[0];
    o.pos = [(x.pos || [0, 0])[0], (x.pos || [0, 0])[1]]; o.vpos = x.vidas || 0; o.vAg = x.vAg || 0; o.vEc = x.vEc || 0; o.vSb = x.vSb || 0; o.vImp = o.vid; o.nImp = o.imp[0];   // v197 (Kalyl 18/11): Implantado = o MESMO número das VIDAS FECHADAS (implantadas no mês, data da Hapvida) — tudo bate
    o.vpos = o.vAg + o.vEc + o.vSb + o.vImp; o.pos = [o.ag[0] + o.ec[0] + o.sb[0] + o.imp[0], o.ag[1] + o.ec[1] + o.sb[1] + o.imp[1]]; return o; };
  const soma = (T, o) => { ['leads', 'anda', 'vid', 'perd', 'vpos', 'vAg', 'vEc', 'vSb', 'vImp', 'nImp'].forEach(k => { T[k] += o[k]; }); ['ag', 'ec', 'sb', 'imp', 'pos'].forEach(k => { T[k] = [T[k][0] + o[k][0], T[k][1] + o[k][1]]; }); };
  const linha = (nome, o) => [nome, o.leads, o.anda, cel(o.ag), cel(o.ec), cel(o.sb), cel(o.imp), cel(o.pos), o.vpos, o.vid, pct(o.vid, o.leads), o.perd];
  const L = [], F = [], N = cab.length, vazio = () => Array(N - 1).fill('');
  L.push([`DESEMPENHO — PROJETO HAPVIDA · ${periodo} · atualizado em ${Utilities.formatDate(agora, CFG.TZ, "dd/MM/yyyy 'às' HH:mm")}`].concat(vazio())); F.push('titulo');
  L.push([`Só ${nomeMes_(mesK).split(' ')[0].toLowerCase()}: leads que chegaram do dia 01 em diante (lead repetido conta 1x) e os cards deles, na etapa em que estão agora. Positivos = esses cards em Ag. documentação, Em contrato ou Standby + os implantados no mês. Vidas fechadas = vidas implantadas no mês pela data da Hapvida (igual ao Painel de Implantação e ao boletim). Conversão = vidas fechadas ÷ leads do mês.`].concat(vazio())); F.push('nota');
  const G = z(), PE = [];
  (CFG.UNIDADES || []).forEach(u => {
    L.push([''].concat(vazio())); F.push('');
    L.push([`EQUIPE ${u.nome.toUpperCase()} — gestor(a): ${u.gestor || '—'}`].concat(vazio())); F.push('equipe');
    L.push(cab.slice()); F.push('cab');
    const T = z(); vendUnidade_(u).forEach(v => { if (!V[v]) return; const o = de(v); L.push(linha(v, o)); F.push(''); soma(T, o); });
    L.push(linha('TOTAL DA EQUIPE', T)); F.push('total'); soma(G, T); PE.push([u.nome, T]);
  });
  L.push([''].concat(vazio())); F.push('');
  L.push(cab.slice()); F.push('cab');
  L.push(linha('TOTAL GERAL', G)); F.push('total');
  // v192: VIDAS POSITIVAS do período — onde estão agora (o que já virou venda e o que falta implantar)
  const pad = r => r.concat(Array(Math.max(0, N - r.length)).fill(''));
  L.push([''].concat(vazio())); F.push('');
  L.push(pad([`VIDAS POSITIVAS — ${periodo} · Ag. documentação, Em contrato e Standby = cards dos leads do mês, agora · Implantado = vidas fechadas no mês (data da Hapvida), igual à tabela de cima e ao Painel de Implantação`])); F.push('equipe');
  L.push(pad(['Equipe', 'VIDAS POSITIVAS', 'Vidas em Aguardando documentação', 'Vidas em Em contrato', 'Vidas em Standby', 'Vidas em Implantado', 'Conversão positiva (vidas positivas ÷ leads)'])); F.push('cab');   // v196: só VIDAS por etapa
  const lp = (n, T) => pad([n, T.vpos, T.vAg, T.vEc, T.vSb, T.vImp, pct(T.vpos, T.leads)]);
  PE.forEach(([n, T]) => { L.push(lp(n, T)); F.push(''); });
  L.push(lp('TOTAL GERAL', G)); F.push('total');
  a.clear(); try { a.getRange(1, 1, a.getMaxRows(), a.getMaxColumns()).breakApart(); } catch (e) {}
  if (a.getMaxColumns() < N) a.insertColumnsAfter(a.getMaxColumns(), N - a.getMaxColumns());
  garantirLinhas_(a, L.length);
  a.getRange(1, 1, L.length, N).setValues(L);
  try { a.getRange(1, 9, L.length, 2).setNumberFormat('0'); } catch (e) {}
  F.forEach((f, i) => { const r = a.getRange(i + 1, 1, 1, N);
    if (f === 'titulo') r.setFontWeight('bold').setFontSize(13).setBackground('#1E1A17').setFontColor('#FFFFFF');
    else if (f === 'nota') r.setFontStyle('italic').setFontColor('#6E625A').setFontSize(9);
    else if (f === 'equipe') r.setFontWeight('bold').setBackground('#FFE3CC').setFontColor('#A84A0A');
    else if (f === 'cab') r.setFontWeight('bold').setBackground('#F4ECE4').setWrap(true);
    else if (f === 'total') r.setFontWeight('bold').setBackground('#FAF3EC'); });
  try { F.forEach((f, i) => { if ((f === '' && L[i][0]) || f === 'total') a.getRange(i + 1, 9, 1, 3).setFontWeight('bold').setFontColor('#A84A0A'); }); } catch (e) {}
  try { a.setColumnWidth(1, 230); for (let c = 2; c <= N; c++) a.setColumnWidth(c, c >= 4 && c <= 8 ? 150 : 120); a.setFrozenColumns(1); } catch (e) {}
  PropertiesService.getScriptProperties().setProperty('PAINEL_EQ_TS', String(Date.now()));
  try { painelImplantacao_(); } catch (e) { Logger.log('Painel de Implantação: ' + e); }
  return L.length;
}

/** E-mail diário (7h) com o desempenho por equipe e vendedora do DIA ANTERIOR (semana e mês até ele; etapas = posição na hora do envio). */
function enviarPainelEquipes_(dRef, teste) {
  const para = teste ? destinatarios_('EMAIL_ERRO') : destinatarios_('EMAIL_EQUIPES');
  if (!para) return true;
  const { V, hoje, semIni, mesIni, ciclo } = painelDados_(dRef);
  const fmtD = x => x.slice(8, 10) + '/' + x.slice(5, 7);
  const brl = v => 'R$ ' + (Math.round(v * 100) / 100).toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  const td = 'padding:6px 6px;border-bottom:1px solid #EEF0F4;font-size:11px;text-align:center;white-space:nowrap;';
  const cel = p => p[0] ? `<b>${p[0]}</b><br><span style="color:#6B7280;font-size:10px;">${brl(p[1])}</span>` : '<span style="color:#C0C4CC;">0</span>';
  const media = t => t.length ? (Math.round(t.reduce((a, b) => a + b, 0) / t.length * 10) / 10).toString().replace('.', ',') + 'h' : '—';
  const conv = x => pctC_((x.fat || [0])[0], x.leadsC) + ' · ' + pctC_(x.convT, x.leadsT);   // v136: mês · projeto
  const curto = { 'Novo lead': 'Novo lead', 'Tratativa iniciada': 'Tratativa', 'Negociação com estudo': 'Negociação', 'Follow up': 'Follow up', 'Ponto de atenção': 'P. atenção', 'Aguardando documentação': 'Ag. doc.', 'Em contrato': 'Em contrato', 'Standby': 'Standby', 'Implantado': 'Implantado' };
  const cab = ['Vendedora', `Dia<br>${fmtD(hoje)}`, `Semana<br>desde ${fmtD(semIni)}`, 'Leads<br>no mês', 'Leads<br>desde out/26'].concat(PAINEL_ETAPAS.map(e => curto[e])).concat(['Perdidos', 'Positivos', 'Vidas<br>fechadas', 'Conversão<br>mês · projeto', 'Tempo p/ sair de Novo lead', `Positivos no mês<br>${esc_(ciclo.rotulo.replace(/ \(.*/, ''))}`, `Implantados no mês<br>${esc_(ciclo.rotulo.replace(/ \(.*/, ''))}`, 'Previsão p/ implantar<br>Ag. doc + Em contrato', 'Implantados<br>desde o início']);
  const tot = () => ({ ag5: [0, 0], ecPag: [0, 0], ecVig: [0, 0], dia: 0, sem: 0, mes: 0, et: PAINEL_ETAPAS.reduce((o, e) => { o[e] = [0, 0]; return o; }, {}), perd: [0, 0], pos: [0, 0], total: 0, tempos: [], vidas: 0, impC: [0, 0, 0], impT: [0, 0, 0], posC: [0, 0, 0], vAg: 0, vEc: 0, vSb: 0, leadsC: 0, leadsT: 0, convT: 0, fat: [0, 0, 0] });
  const soma = (T, x) => { ['ag5', 'ecPag', 'ecVig'].forEach(k => { T[k][0] += (x[k] || [0, 0])[0]; T[k][1] += (x[k] || [0, 0])[1]; }); ['dia', 'sem', 'mes', 'total', 'leadsC', 'leadsT', 'convT'].forEach(k => { T[k] += x[k] || 0; }); [0, 1, 2].forEach(k => { T.fat[k] += (x.fat || [0, 0, 0])[k]; }); PAINEL_ETAPAS.forEach(e => { T.et[e][0] += x.et[e][0]; T.et[e][1] += x.et[e][1]; }); T.perd[0] += x.perd[0]; T.perd[1] += x.perd[1]; T.pos[0] += x.pos[0]; T.pos[1] += x.pos[1]; T.vidas += x.vidas || 0; T.tempos = T.tempos.concat(x.tempos); [0, 1, 2].forEach(k => { T.impC[k] += (x.impC || [0, 0, 0])[k]; T.impT[k] += (x.impT || [0, 0, 0])[k]; T.posC[k] += (x.posC || [0, 0, 0])[k]; }); T.vAg += x.vAg || 0; T.vEc += x.vEc || 0; T.vSb = (T.vSb || 0) + (x.vSb || 0); };
  const linha = (nome, x, forte) => `<tr style="${forte ? 'background-color:#ECFDF5;font-weight:bold;' : ''}"><td style="${td}text-align:left;">${esc_(nome)}</td><td style="${td}">${x.dia}</td><td style="${td}">${x.sem}</td><td style="${td}">${x.leadsC || 0}</td><td style="${td}">${x.leadsT || 0}</td>` +
    PAINEL_ETAPAS.map(e => `<td style="${td}${PAINEL_POSITIVAS.indexOf(e) >= 0 ? 'background-color:#F0FDF4;' : ''}">${cel(x.et[e])}</td>`).join('') +
    `<td style="${td}color:#B91C1C;">${cel(x.perd)}</td><td style="${td}color:#047857;">${cel(x.pos)}</td><td style="${td}color:#047857;"><b>${x.vidas || 0}</b></td><td style="${td}"><b>${conv(x)}</b></td><td style="${td}">${media(x.tempos)}</td><td style="${td}">${cel(x.posC)}<br><span style="font-size:10px;color:#047857;">${x.posC[2]} vida(s)</span></td><td style="${td}background-color:#F0FDF4;">${cel(x.impC)}<br><span style="font-size:10px;color:#047857;">${x.impC[2]} vida(s)</span></td><td style="${td}">${cel([x.et['Aguardando documentação'][0] + x.et['Em contrato'][0], x.et['Aguardando documentação'][1] + x.et['Em contrato'][1]])}<br><span style="font-size:10px;color:#047857;">${x.vAg || 0} vida(s) Ag. doc · ${x.vEc || 0} Em contrato</span></td><td style="${td}">${cel(x.impT)}<br><span style="font-size:10px;color:#047857;">${x.impT[2]} vida(s)</span></td></tr>`;
  const G = tot(); let blocos = '';
  (CFG.UNIDADES || []).forEach(u => {
    const T = tot(); let corpoT = '';
    vendUnidade_(u).forEach(v => { if (V[v]) { corpoT += linha(v.split(' ').slice(0, 2).join(' '), V[v]); soma(T, V[v]); } });
    soma(G, T);
    blocos += `<div style="margin:22px 0 6px 0;font-size:14px;font-weight:bold;color:#1F3864;">EQUIPE ${esc_(u.nome.toUpperCase())} <span style="font-weight:normal;color:#6B7280;">· gestor(a): ${esc_(u.gestor || '—')}</span></div>
      <table cellpadding="0" cellspacing="0" style="border-collapse:collapse;border:1px solid #E5E7EB;"><tr>${cab.map(c => `<td style="${td}background-color:#1F3864;color:#FFFFFF;font-weight:bold;">${c}</td>`).join('')}</tr>${corpoT}${linha('Total da equipe', T, true)}</table>`;
  });
  blocos += `<div style="margin:22px 0 6px 0;font-size:14px;font-weight:bold;color:#1F3864;">TOTAL GERAL (3 equipes)</div>
    <table cellpadding="0" cellspacing="0" style="border-collapse:collapse;border:1px solid #E5E7EB;"><tr>${cab.map(c => `<td style="${td}background-color:#1F3864;color:#FFFFFF;font-weight:bold;">${c}</td>`).join('')}</tr>${linha('Total geral', G, true)}</table>`;
  const html = `<!DOCTYPE html><html><head><meta charset="utf-8"></head><body style="margin:0;padding:20px;background-color:${CFG.FUNDO};font-family:Arial,Helvetica,sans-serif;">
    <div style="background-color:#FFFFFF;border-radius:10px;padding:22px;">
    <div style="background-color:${CFG.AZUL};color:#FFFFFF;padding:18px 20px;border-radius:8px;"><div style="font-size:11px;letter-spacing:2px;">W3G CONSULTORIA · HAPVIDA</div>
    <div style="font-size:22px;font-weight:bold;margin-top:6px;">Desempenho por equipe e vendedora</div><div style="font-size:13px;margin-top:4px;">Referente a ${fmtD(hoje)} · etapas na posição de ${Utilities.formatDate(new Date(), CFG.TZ, "dd/MM 'às' HH:mm")}</div></div>
    <p style="font-size:12px;color:#6B7280;line-height:1.5;margin:14px 0 0 0;"><b>Dia / Semana / Mês</b> = leads recebidos (pela data em que caíram). <b>Etapas</b> = posição atual no PipeRun (quantidade e valor). <b>Perdido</b> em qualquer etapa (até Implantado) conta só em Perdidos. <b>Positivos</b> = Aguardando documentação, Em contrato ou Implantado, ou marcado como Ganha — contado 1 vez. <b>Conversão</b> = positivos ÷ cards da vendedora. <b>Tempo</b> = média de horas úteis até sair de Novo lead.</p>
    ${blocos}
    <p style="font-size:11px;color:#9CA3AF;margin-top:18px;">Envio automático diário às 7h. A mesma visão fica na aba "Desempenho por equipe" da planilha (atualizada a cada 1h).</p></div></body></html>`;
  return enviar_(para, `${teste ? '[TESTE] ' : ''}👥 Desempenho por equipe — ${fmtD(hoje)}`, html);
}
function testarPainelEquipesMenu() { enviarPainelEquipes_(addDias_(hojeStr_(), -1), true); try { SpreadsheetApp.getUi().alert('📧 Teste enviado para ' + destinatarios_('EMAIL_ERRO')); } catch (e) {} }
function painelEquipesMenu() { try { if (PropertiesService.getScriptProperties().getProperty('RETRAB_PLANILHA')) painelNaoHapvida_(); } catch (e) { Logger.log('Não Hapvida: ' + e); } const n = painelEquipes_(); try { SpreadsheetApp.getUi().alert('✅ Aba "' + ABA_PAINEL_EQ + '" atualizada (' + n + ' linhas).'); } catch (e) {} }

// ===================== DECLARAÇÃO DE SAÚDE (DS) =====================
// Quando a DS de um cliente é preenchida (ou alterada) no ASI: e-mail para o Valdecir (Kalyl em cópia) e nota no card do PipeRun
// com tudo o que foi respondido. Na planilha fica só uma impressão digital (hash) da DS para saber se mudou — nenhum dado de saúde.
const ABA_DS = '_ds';
const DS_PERGUNTAS = [
  ['digestive', 'Aparelho digestivo'], ['orthopedic', 'Ortopédica'], ['neurological', 'Neurológica'], ['vascular', 'Vascular'], ['cardiological', 'Cardíaca'],
  ['endocrinological', 'Endocrinológica'], ['hematological', 'Hematológica (sangue)'], ['genitourinary', 'Genito-urinária'], ['ent', 'Otorrinolaringológica'],
  ['pulmonary', 'Pulmonar'], ['gynecologicalBreast', 'Ginecológica'], ['cancerTumor', 'Câncer ou tumor'], ['ophthalmological', 'Oftalmológica'],
  ['proctological', 'Proctológica'], ['congenital', 'Congênita'], ['infectious', 'Infecto-contagiosa'], ['psychiatric', 'Psiquiátrica'],
  ['rheumatological', 'Reumatológica'], ['surgical', 'Cirúrgica'], ['dermatological', 'Dermatológica'], ['sleepDisorders', 'Distúrbio do sono'],
  ['obesity', 'Obesidade'], ['other', 'Outra condição não citada'], ['observation', 'Observação'],
];
const DS_TIPO = { T: 'Titular', D: 'Dependente', R: 'Responsável financeiro' };

/** Pessoa com DS realmente respondida (o ASI cria uma DS vazia para o responsável financeiro). */
function dsPreenchida_(p) {
  const h = p && p.healthDeclaration; if (!h) return false;
  return DS_PERGUNTAS.some(([k]) => h[k] === true || String(h[k + 'Desc'] || '').trim()) || !!(p.weight || p.height) || (h.updatedAt && h.createdAt && h.updatedAt !== h.createdAt);
}
function dsIdade_(dob) {
  if (!Array.isArray(dob) || !dob[0]) return '';
  const hoje = new Date(), n = new Date(dob[0], (dob[1] || 1) - 1, dob[2] || 1);
  let a = hoje.getFullYear() - n.getFullYear(); if (hoje < new Date(hoje.getFullYear(), n.getMonth(), n.getDate())) a--;
  return a >= 0 ? a + ' anos' : '';
}
/** "Úlcera,Gastrite,Detalhes:desde 2019" → "Úlcera, Gastrite — desde 2019" */
function dsDesc_(t) {
  t = String(t || '').trim(); if (!t) return '';
  const i = t.search(/detalhes:/i);
  const det = i >= 0 ? t.slice(i).replace(/^detalhes:\s*/i, '').trim() : '';
  const ops = (i >= 0 ? t.slice(0, i) : t).split(',').map(s => s.trim()).filter(Boolean).join(', ');
  return [ops, det].filter(Boolean).join(' — ');
}
/** Resumo estruturado da DS do contrato (só pessoas com DS respondida). */
function dsResumo_(contrato) {
  return (contrato.persons || []).filter(dsPreenchida_).map(p => {
    const h = p.healthDeclaration;
    return { nome: String(p.name || '—'), tipo: DS_TIPO[p.type] || p.type || '', idade: dsIdade_(p.dateOfBirth), altura: p.height || '', peso: p.weight || '',
      itens: DS_PERGUNTAS.map(([k, rot]) => { const d = dsDesc_(h[k + 'Desc']); const sim = h[k] === true || (k === 'observation' || k === 'other' || k === 'cancerTumor' || k === 'sleepDisorders' || k === 'obesity' ? !!d : false); return { rot, sim, desc: d }; }) };
  });
}
function dsHtmlPessoas_(pessoas) {
  return pessoas.map(p => {
    const sims = p.itens.filter(i => i.sim);
    return `<div style="margin:14px 0 6px 0;font-size:14px;font-weight:bold;color:#111;">${esc_(p.nome)} <span style="font-weight:normal;color:#6B7280;">${p.tipo ? '· ' + esc_(p.tipo) : ''}${p.idade ? ' · ' + p.idade : ''}${p.altura ? ' · ' + esc_(String(p.altura).replace('.', ',')) + ' m' : ''}${p.peso ? ' · ' + esc_(String(p.peso).replace('.', ',')) + ' kg' : ''}</span></div>
      <div style="font-size:12px;margin:0 0 6px 0;color:${sims.length ? '#B91C1C' : '#059669'};font-weight:bold;">${sims.length ? `⚠️ ${sims.length} condição(ões) declarada(s)` : '✅ Nenhuma condição declarada'}</div>
      <table width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #E5E7EB;">
        ${p.itens.map(i => `<tr><td style="padding:6px 8px;border-bottom:1px solid #F3F4F6;font-size:12px;color:#111;width:45%;">${esc_(i.rot)}</td>
          <td style="padding:6px 8px;border-bottom:1px solid #F3F4F6;font-size:12px;font-weight:bold;color:${i.sim ? '#B91C1C' : '#6B7280'};width:10%;">${i.sim ? 'SIM' : 'Não'}</td>
          <td style="padding:6px 8px;border-bottom:1px solid #F3F4F6;font-size:12px;color:#111;">${esc_(i.desc)}</td></tr>`).join('')}
      </table>`;
  }).join('');
}
function dsNota_(pessoas, cli) {
  return `<b>🩺 Declaração de saúde preenchida no ASI</b><br>Cliente: ${esc_(cli || '—')}<br>` + pessoas.map(p => {
    const sims = p.itens.filter(i => i.sim);
    const info = [p.tipo, p.idade, p.altura ? String(p.altura).replace('.', ',') + ' m' : '', p.peso ? String(p.peso).replace('.', ',') + ' kg' : ''].filter(Boolean).join(', ');
    return `<br><b>${esc_(p.nome)}</b>${info ? ' (' + esc_(info) + ')' : ''}<br>` +
      (sims.length ? sims.map(i => `• <b>${esc_(i.rot)}: SIM</b>${i.desc ? ' — ' + esc_(i.desc) : ''}`).join('<br>') : '• Nenhuma condição declarada (todas as respostas "Não")');
  }).join('<br>');
}
/** Chamado pela jornada com o contrato de um cliente: se a DS foi preenchida/alterada, avisa o Valdecir e registra no card. */
function dsVerificar_(c, contrato, cli, plano) {
  const pessoas = dsResumo_(contrato); if (!pessoas.length) return false;
  const aba = abaOculta_(ABA_DS, ['Oportunidade', 'Impressão digital da DS', 'Nota em', 'DS enviada por e-mail', 'E-mail em']);
  if (String(aba.getRange(1, 4).getValue()) !== 'DS enviada por e-mail') {   // formato antigo: o que estava lá já tinha ido por e-mail → não manda de novo
    const m = aba.getLastRow();
    if (m > 1) { const v = aba.getRange(2, 1, m - 1, 3).getValues(); aba.getRange(2, 1, m - 1, 5).setNumberFormat('@').setValues(v.map(r => [r[0], r[1], r[2], r[1], r[2]])); }
    aba.getRange(1, 1, 1, 5).setValues([['Oportunidade', 'Impressão digital da DS', 'Nota em', 'DS enviada por e-mail', 'E-mail em']]);
  }
  const n = aba.getLastRow(), linhas = n > 1 ? aba.getRange(2, 1, n - 1, 5).getValues() : [];
  const assin = sha256_(JSON.stringify(pessoas)).slice(0, 24);
  const i = linhas.findIndex(r => String(r[0]) === String(c.deal));
  const atual = i >= 0 ? linhas[i].map(String) : [String(c.deal), '', '', '', ''];
  const agora = Utilities.formatDate(new Date(), CFG.TZ, 'yyyy-MM-dd HH:mm');
  let fez = false;
  // 1) registro no card (todo cliente com DS respondida), só quando muda
  if (atual[1] !== assin) {
    try { pr_('post', '/notes', { deal_id: Number(c.deal), text: dsNota_(pessoas, cli) }); atual[1] = assin; atual[2] = agora; fez = true; } catch (e) { Logger.log('Nota da DS ' + c.deal + ': ' + e); }
  }
  // 2) e-mail ao Valdecir: SÓ quando o card está em EM CONTRATO ou IMPLANTADO no PipeRun, 1x por versão da DS
  if (/em contrato|implantad/i.test(semAcento_(c.etapaPR || '')) && atual[3] !== assin && !silencio_()) {   // 23h–6h: espera e manda na próxima consulta
    const uDS = unidadeDe_(c.vend);                    // DS vai para o(a) gestor(a) do time da vendedora (Mogi → Valdecir, Consolação → Joana)
    const para = emailGestor_(uDS) || destinatarios_('EMAIL_COBRANCA_CC');   // gestora sem e-mail configurado: vai para o Kalyl
    const ccDS = destinatarios_('EMAIL_COBRANCA_CC').split(',').filter(e => e && para.split(',').indexOf(e) < 0).join(',');
    const alterada = !!atual[3];
    const tel = formatarTelefone_(c.tel), sims = pessoas.reduce((s, p) => s + p.itens.filter(x => x.sim).length, 0);
    const corpo = `<div style="font-size:13px;color:#374151;line-height:1.6;">Cliente <b>${esc_(cli || '—')}</b> · ${esc_(tel)} · vendedora <b>${esc_(c.vend || '—')}</b>${plano ? ` · plano ${esc_(plano.nome)} (${brl_(plano.total)}/mês)` : ''} ${contrato.hapvidaNuOrcamento ? ` · orçamento Hapvida nº <b>${esc_(contrato.hapvidaNuOrcamento)}</b>` : ''} · etapa no CRM: <b>${esc_(c.etapaPR)}</b><br>
      ${alterada ? '<b>A declaração foi ALTERADA</b> desde o último envio.' : 'Cliente em contrato — declaração de saúde preenchida no Assistente de Vendas.'}</div>${dsHtmlPessoas_(pessoas)}
      <div style="font-size:11px;color:#6B7280;margin-top:14px;">Dados de saúde: uso restrito à análise da contratação. Não encaminhe.</div>`;
    const html = layout_({ rotulo: 'W3G CONSULTORIA · DECLARAÇÃO DE SAÚDE', titulo: `🩺 ${esc_(cli || 'Cliente')}`, subtitulo: `${pessoas.length} pessoa(s) · ${sims ? sims + ' condição(ões) declarada(s)' : 'nenhuma condição declarada'}`,
      stats: [[pessoas.length, 'PESSOAS'], [sims, 'CONDIÇÕES']], corpo, rodape: 'Enviado automaticamente quando o card chega em Em contrato / Implantado (ou a DS é alterada depois disso).' });
    const ok = !para || enviar_(para, `🩺 ${alterada ? 'DS alterada' : 'Declaração de saúde'} — ${cli || 'cliente'} (${c.vend || 'sem vendedora'})${sims ? ' · ' + sims + ' condição(ões)' : ''}`, html, ccDS);
    if (ok) { atual[3] = assin; atual[4] = agora; fez = true; }
  }
  aba.getRange(i >= 0 ? i + 2 : n + 1, 1, 1, 5).setNumberFormat('@').setValues([atual]);
  return fez;
}

// ===================== ASI → CRM (cadastro do cliente) + ATIVIDADE PARA A VENDEDORA =====================
// Tudo o que o ASI tem do cliente vai para o PipeRun: campos da pessoa (só os VAZIOS — nunca apaga o que a vendedora digitou)
// e uma nota "📇 Dados do cliente no ASI" com titular, dependentes, documentos e endereço (só quando algo muda).
// Na planilha fica só uma impressão digital (hash) para saber se mudou.
const ABA_CRM = '_crm_asi';
function crmEmailOk_(e) { e = String(e || '').trim(); return /@/.test(e) && !/@exemplo\.invalid$/i.test(e) ? e : ''; }
function crmCpfOk_(v) { const d = soNumeros_(v); return d.length === 11 && !/^(\d)\1{10}$/.test(d) ? d : ''; }
function crmData_(dob) { return Array.isArray(dob) && dob[0] ? `${dob[0]}-${String(dob[1] || 1).padStart(2, '0')}-${String(dob[2] || 1).padStart(2, '0')}` : ''; }
function crmCpfFmt_(d) { return d ? `${d.slice(0, 3)}.${d.slice(3, 6)}.${d.slice(6, 9)}-${d.slice(9)}` : ''; }

/** Dados do cliente no ASI (cotação + contratação), já normalizados. */
function crmDadosAsi_(budget, contrato, plano, structured) {
  const resp = {}; ((budget && budget.answer) || []).forEach(a => { if (a && a.question && (a.answers || []).join('').trim()) resp[a.question] = a.answers; });
  const ps = (contrato && contrato.persons) || [];
  const princ = ps.find(p => p.type === 'T') || ps.find(p => p.type === 'R') || ps[0] || null;
  const loc = resp.Q006_UF_CITY || resp.INTERNAL_ESTADO_CIDADE || [];
  const c = contrato || {};
  return {
    email: crmEmailOk_(c.email) || crmEmailOk_((resp.Q014_EMAIL_ADDRESS || [])[0]),
    cpf: crmCpfOk_(princ && princ.cpf) || crmCpfOk_((resp.Q016_CPF || [])[0]),
    nascimento: crmData_(princ && princ.dateOfBirth),
    sexo: princ && /^(masculino|feminino)$/i.test(String(princ.sex || '')) ? String(princ.sex).charAt(0).toUpperCase() + String(princ.sex).slice(1).toLowerCase() : '',
    cep: soNumeros_(c.cep), rua: String(c.street || '').trim(), numero: String(c.streetNumber || '').trim(), complemento: String(c.complement || '').trim(), bairro: String(c.neighborhood || '').trim(),
    cidade: String(c.city || loc[1] || '').trim(), uf: String(c.uf || loc[0] || '').trim(),
    idade: (resp.Q005_AGE || [])[0] || '', idadesDep: (resp.Q009_DEPENDENTS_COUNT_AGE || []).join(', '),
    plano: plano ? `${plano.nome} — ${brl_(plano.total)}/mês` : '',
    comprovante: c.proofOfResidenceFile || '',
    // perfil completo da cotação (tudo o que o cliente respondeu no ASI) + planos que ele viu, com preço
    perfil: (() => { const pf = ((asiJson_(structured) || {}).profile) || {}; const rot = { plan_type: 'Tipo de plano', occupation: 'Ocupação', active_plan: 'Plano de saúde atual', coverage: 'Cobertura e acomodação',
      coparticipation: 'Coparticipação', dental: 'Odonto', network_approval: 'Rede credenciada', benefits: 'Benefícios de interesse', location: 'Localização informada', dependents: 'Dependentes (idades)' };
      return Object.keys(rot).filter(k => String(pf[k] || '').trim()).map(k => [rot[k], String(pf[k]).trim()]); })(),
    planos: ((asiJson_(structured) || {}).plans || []).map(p => `${String(p.name || '').replace(/\s+/g, ' ').trim()} — ${brl_(Number((p.pricing || {}).total) || 0)}/mês`).filter(t => !/^ —/.test(t)),
    pessoas: ps.map(p => ({ nome: String(p.name || '').trim(), tipo: DS_TIPO[p.type] || p.type || '', cpf: crmCpfOk_(p.cpf), nascimento: crmData_(p.dateOfBirth), sexo: p.sex || '',
      mae: p.mothersName || '', documento: [p.documentType, p.documentNumber, p.documentIssuer].filter(Boolean).join(' '), parentesco: p.kinship || '',
      frente: p.frontDocumentFile || '', verso: p.backDocumentFile || '', cpfDoc: p.cpfDocumentFile || '' })),
  };
}
function crmNota_(x) {
  const l = (r, v) => v ? `<b>${r}:</b> ${esc_(v)}<br>` : '', link = (r, u) => u ? `<a href="${esc_(u)}">${r}</a>` : '';
  const dt = s => s ? s.split('-').reverse().join('/') : '';
  return `<b>📇 Dados do cliente no ASI</b><br>` + l('E-mail', x.email) + l('CPF', crmCpfFmt_(x.cpf)) + l('Nascimento', dt(x.nascimento)) + l('Sexo', x.sexo) +
    l('Endereço', [x.rua, x.numero, x.complemento, x.bairro].filter(Boolean).join(', ')) + l('CEP', x.cep) + l('Cidade/UF', [x.cidade, x.uf].filter(Boolean).join('/')) +
    l('Idade informada na cotação', x.idade) + l('Idade(s) dos dependentes', x.idadesDep) + l('Plano mais em conta', x.plano) +
    (x.perfil || []).map(([r, v]) => l(r, v)).join('') + ((x.planos || []).length ? `<b>Planos de interesse:</b><br>${x.planos.map(t => '• ' + esc_(t)).join('<br>')}<br>` : '') +
    (x.comprovante ? `<b>Comprovante de residência:</b> ${link('abrir', x.comprovante)}<br>` : '') +
    x.pessoas.map(p => `<br><b>${esc_(p.nome || '—')}</b> (${esc_(p.tipo)})<br>` + l('CPF', crmCpfFmt_(p.cpf)) + l('Nascimento', dt(p.nascimento)) + l('Sexo', p.sexo) + l('Nome da mãe', p.mae) +
      l('Parentesco', p.parentesco) + l('Documento', p.documento) + ([link('documento (frente)', p.frente), link('documento (verso)', p.verso), link('CPF', p.cpfDoc)].filter(Boolean).length ? `<b>Arquivos:</b> ${[link('documento (frente)', p.frente), link('documento (verso)', p.verso), link('CPF', p.cpfDoc)].filter(Boolean).join(' · ')}<br>` : '')).join('');
}
/** Atualiza o cadastro da pessoa no PipeRun (só campos vazios) e registra a nota de dados quando algo mudou. */
function crmSincronizar_(c, budget, contrato, plano, structured) {
  if (!budget) return false;
  const x = crmDadosAsi_(budget, contrato, plano, structured);
  const temAlgo = x.email || x.cpf || x.nascimento || x.cep || x.pessoas.length || x.perfil.length || x.idade;
  if (!temAlgo) return false;
  const aba = abaOculta_(ABA_CRM, ['Oportunidade', 'Impressão digital', 'Atualizado em', 'Campos preenchidos no cadastro']);
  const n = aba.getLastRow(), linhas = n > 1 ? aba.getRange(2, 1, n - 1, 4).getValues() : [];
  const assin = sha256_(JSON.stringify(x)).slice(0, 24);
  const i = linhas.findIndex(r => String(r[0]) === String(c.deal));
  if (i >= 0 && String(linhas[i][1]) === assin) return false;
  const preenchidos = [];
  if (c.pessoa) {
    const pj = pr_('get', '/persons/' + c.pessoa), p = (pj && pj.data) || pj || {};
    const vazio = v => v == null || String(v).trim() === '' || String(v) === '0000-00-00';
    const put = {};
    const mapa = [['cpf', x.cpf, 'CPF'], ['birth_day', x.nascimento, 'nascimento'], ['gender', x.sexo, 'sexo'], ['address_postal_code', x.cep, 'CEP'], ['address', x.rua, 'endereço'],
      ['address_number', x.numero, 'número'], ['address_complement', x.complemento, 'complemento'], ['district', x.bairro, 'bairro']];
    mapa.forEach(([k, v, rot]) => { if (v && vazio(p[k])) { put[k] = v; preenchidos.push(rot); } });
    const emails = [].concat(p.contactEmails || p.emails || p.contact_emails || []).map(e => typeof e === 'object' ? (e.email || e.address || '') : e).filter(Boolean);
    if (x.email && !emails.length) { put.contactEmails = [x.email]; preenchidos.push('e-mail'); }
    if (Object.keys(put).length) pr_('put', '/persons/' + c.pessoa, put);
  }
  pr_('post', '/notes', { deal_id: Number(c.deal), text: crmNota_(x) + (preenchidos.length ? `<br><i>Preenchido no cadastro da pessoa: ${esc_(preenchidos.join(', '))}</i>` : '') });
  const linha = [String(c.deal), assin, Utilities.formatDate(new Date(), CFG.TZ, 'yyyy-MM-dd HH:mm'), preenchidos.join(', ')];
  aba.getRange(i >= 0 ? i + 2 : n + 1, 1, 1, 4).setNumberFormat('@').setValues([linha]);
  return true;
}

/** Tipo de atividade do PipeRun usado nos alertas (Tarefa / Ligação / WhatsApp…), em cache. */
function tipoAtividade_(props) {
  const ja = props.getProperty('PIPERUN_TIPO_ATIVIDADE'); if (ja) return ja;
  const tipos = prLista_(pr_('get', '/activityTypes?show=200')).filter(t => t.active !== false && t.active !== 0);
  const pref = [/tarefa/i, /whats/i, /liga/i, /follow/i, /contato/i];
  let t = null; for (const re of pref) { t = tipos.find(x => re.test(String(x.name || ''))); if (t) break; }
  t = t || tipos[0]; if (!t) throw new Error('Nenhum tipo de atividade ativo no PipeRun.');
  props.setProperty('PIPERUN_TIPO_ATIVIDADE', String(t.id)); return String(t.id);
}
/** Cria a atividade "chamar agora" para a dona do card quando o cliente entra em contratação / fica pronto no ASI. */
function atividadeContratacao_(props, c, j) {
  const dj = pr_('get', '/deals/' + c.deal), d = (dj && dj.data) || dj || {};
  const dono = d.owner_id || (d.owner && d.owner.id); if (!dono) return false;
  const f = x => Utilities.formatDate(x, CFG.TZ, 'yyyy-MM-dd HH:mm:ss');
  let agora = new Date(); const h = Number(Utilities.formatDate(agora, CFG.TZ, 'HH'));
  if (h >= 19 || h < 8) {   // à noite: atividade para as 8h da manhã seguinte
    const dia = h >= 19 ? new Date(agora.getTime() + 86400000) : agora;
    agora = new Date(Utilities.formatDate(dia, CFG.TZ, 'yyyy-MM-dd') + 'T08:00:00-03:00');
  }
  const fim = new Date(agora.getTime() + 30 * 60000);
  const pronto = j.etapa === 'Pronto para finalizar';
  pr_('post', '/activities', { activity_type_id: Number(tipoAtividade_(props)), status: 0, owner_id: Number(dono), deal_id: Number(c.deal),
    title: pronto ? '⚠️ Tudo pronto no ASI — finalizar e enviar para a Hapvida' : '🔥 Cliente em contratação no ASI — chamar agora',
    description: `${j.onde}${j.falta.length ? '. Falta: ' + listaPt_(j.falta) : ''}. A mensagem pronta está na nota "Abordagem sugerida" do card.`,
    start_at: f(agora), end_at: f(fim), duration: 30 });
  return true;
}

// ===================== CHECKLIST DE SOLICITAÇÃO (todo card) =====================
// Mensagem pronta, personalizada, pedindo ao cliente tudo o que falta para a contratação (igual ao PDF da DS),
// marcando como "já recebido" o que o ASI já tem. Atualiza no card só quando a lista muda.
const CHECK_MARCA = '✅ Checklist de solicitação (personalizado)';
const DS_WHATS = [
  'Aparelho digestivo (úlcera, gastrite, vesícula, intestino)', 'Ortopédica (osteoporose, hérnia de disco, deformidade óssea)', 'Neurológica (convulsões, enxaqueca, Parkinson, paralisia)',
  'Vascular (derrame, aneurisma, varizes, úlcera varicosa)', 'Cardíaca (pressão alta, infarto, insuficiência cardíaca, angina)', 'Endocrinológica (diabetes, tireoide, ovário)',
  'Sangue (leucemia, anemia, hemofilia, linfoma)', 'Genito-urinária (varicocele, próstata, rins e pedra)', 'Otorrino (rinite, sinusite, amígdalas, audição)',
  'Pulmonar (asma, bronquite, enfisema, tuberculose, doença crônica)', 'Ginecológica (cistos, mioma, displasia, nódulos)', 'Câncer ou tumor (qualquer tipo)',
  'Oftalmológica (catarata, glaucoma, miopia, estrabismo, pterígio)', 'Proctológica (fissuras, hemorroidas, pólipo, prolapso retal)', 'Congênita (cardíaca, neurológica, ortopédica, deformidade)',
  'Infecto-contagiosa (AIDS, hepatite, sífilis, herpes, hanseníase)', 'Psiquiátrica (depressão, esquizofrenia, neurose, psicose, demência)', 'Reumatológica (artrite, gota, artrose, reumatismo, lúpus)',
  'Cirurgias (hérnia, ortopédica, fístula, cicatriz, parto)', 'Dermatológica (cistos, sinais)', 'Distúrbio do sono', 'Obesidade', 'Alguma outra condição não citada', 'Alguma observação que queira acrescentar',
];
/** Itens do checklist: [texto, já recebido?]. */
function checklistItens_(j, x, contrato, vidas) {
  const ps = (contrato && contrato.persons) || [];
  const todos = (f) => ps.length > 0 && ps.every(f);
  const cada = vidas > 1 || ps.length > 1 ? ' de cada pessoa do plano' : '';
  const temCot = ['Sem cotação no ASI', 'Cotação incompleta'].indexOf(j.etapa) < 0;
  const semDep = ps.length > 0 && !ps.some(p => p.type === 'D');
  return [
    ['Idade' + (cada || ' de cada pessoa que vai entrar no plano') + ' e a cidade onde vai usar o plano', temCot || (j.tem.indexOf('idade') >= 0 && j.tem.indexOf('cidade') >= 0), 'idade e cidade'],
    ['Nome completo, CPF e data de nascimento' + cada, todos(p => p.name && p.dateOfBirth && p.cpf), 'nome, CPF e nascimento'],
    ['Nome da mãe' + cada, todos(p => p.mothersName || p.type === 'R'), 'nome da mãe'],
    ['Foto do documento com foto (RG ou CNH, frente e verso)' + cada, todos(p => p.frontDocumentFile), 'documento com foto'],
    ['Grau de parentesco de cada dependente com o titular (se tiver dependentes)', semDep ? null : (ps.length > 0 && todos(p => p.type !== 'D' || p.kinship || p.cdKinship)), 'parentesco dos dependentes'],
    ['Endereço completo com CEP', !!(x.cep && x.rua && x.numero), 'endereço com CEP'],
    ['Comprovante de residência recente (conta de luz, água, internet ou telefone)', !!x.comprovante, 'comprovante de residência'],
    ['E-mail', !!x.email, 'e-mail'],
    ['Altura e peso' + cada, todos(p => p.type === 'R' || (p.weight && p.height)), 'altura e peso'],
    ['Declaração de saúde' + cada + ' (lista abaixo)', todos(p => p.healthDeclaration && (p.type === 'R' || dsPreenchida_(p))), 'declaração de saúde'],
  ].filter(i => i[1] !== null);
}

function checklistMensagem_(j, x, contrato, vend, cli, vidas, quando) {
  const itens = checklistItens_(j, x, contrato, vidas);
  const falta = itens.filter(i => !i[1]), ja = itens.filter(i => i[1]);
  const oi = `${saudacao_(quando)}${cli ? ', ' + cli : ''}! Tudo bem? Aqui é a ${vend || 'sua corretora'}, corretora credenciada da Hapvida 😊`;
  if (!falta.length) return `${oi}\n\nJá recebi tudo o que precisava para a sua contratação 🎉 Agora é comigo: vou finalizar e enviar sua proposta para a Hapvida. Qualquer novidade, te aviso por aqui!`;
  const pedeDS = falta.some(i => /^Declaração de saúde/.test(i[0]));
  return `${oi}\n\nPara deixar sua contratação pronta agora mesmo, preciso que você me envie os itens abaixo. Pode mandar aos poucos, por aqui mesmo:\n\n` +
    falta.map((i, n) => `${n + 1}️⃣ ${i[0]}`).join('\n') +
    (pedeDS ? `\n\n🩺 *Declaração de saúde* — você${vidas > 1 ? ' (ou alguém do plano)' : ''} tem ou já teve alguma destas condições?\n` + DS_WHATS.map((t, n) => `${n + 1}. ${t}`).join('\n') +
      `\n\n👉 Se SIM em alguma, me diga qual é, desde quando e se faz tratamento${vidas > 1 ? ' — e de qual pessoa' : ''}. Se não tiver nenhuma, é só responder "nenhuma".\nSe preferir, te mando um PDF para preencher.` : '') +
    (ja.length ? `\n\n✅ Já recebi: ${listaPt_(ja.map(i => i[2]))}.` : '') +
    `\n\nAssim que me enviar, eu finalizo e já envio sua proposta para a Hapvida! 🚀`;
}
function checklistNota_(msg, itens) {
  return `<b>${CHECK_MARCA}</b><br>` + itens.map(i => `${i[1] ? '✅' : '⬜'} ${esc_(i[0])}`).join('<br>') + `<br><br><b>Mensagem para enviar:</b><br>${esc_(msg).replace(/\n/g, '<br>')}`;
}

// ===================== PREÇO ESTIMADO (quando o ASI ainda não calculou) =====================
// Pede ao ASI a tabela de preços da cidade do cliente, com as idades que ele informou (ou as menores possíveis),
// e fica com o MENOR preço dentro do que o card pede (segmentação, acomodação e coparticipação do Planium).
function precoFicha_(L, k) { const x = (L.ficha || []).find(([c]) => semAcento_(c) === semAcento_(k)); return x ? String(x[1] || '').trim() : ''; }
/** Filtro do card: devolve função que diz se o plano atende o que o cliente pediu. nivel 0 = tudo, 1 = sem copart., 2 = só segmentação, 3 = nada. */
function precoFiltro_(L, nivel) {
  const seg = semAcento_(precoFicha_(L, 'Segmentação')), aco = semAcento_(precoFicha_(L, 'Acomodação')), cop = semAcento_(precoFicha_(L, 'Coparticipação')), parc = semAcento_(precoFicha_(L, 'Copart. parcial'));
  return p => {
    const f = p.features || {}, s = String(f.ds_segmentation || '').toUpperCase(), a = String(f.ds_accommodation_type || '').toUpperCase(), t = String(f.ds_coparticipation_type || '').toUpperCase();
    if (nivel < 3 && /hosp/.test(seg) && !/HOSPITALAR/.test(s)) return false;
    if (nivel < 3 && /obstet/.test(seg) && !(/OBSTETRICIA/.test(s) || f.fl_obstetrics === 'S')) return false;
    if (nivel < 2 && /enferm|compart/.test(aco) && !/ENFERMARIA|COMPARTILHADO/.test(a)) return false;
    if (nivel < 2 && /apart/.test(aco) && !/APARTAMENTO/.test(a)) return false;
    if (nivel < 1 && /^nao/.test(cop) && t === 'T') return false;                 // sem coparticipação → aceita "exceto terapias" (parcial)
    if (nivel < 1 && /^sim/.test(cop) && /^nao/.test(parc) && t === 'P') return false;
    return true;
  };
}
/** Idades para a cotação: as do ASI, senão as menores possíveis (titular 19 anos; dependentes 10 anos). */
function precoIdades_(budget, L) {
  const resp = {}; ((budget && budget.answer) || []).forEach(a => { if (a && a.question && (a.answers || []).join('').trim()) resp[a.question] = a.answers; });
  const tit = Number((resp.Q005_AGE || [])[0]) || 0;
  const deps = (resp.Q009_DEPENDENTS_COUNT_AGE || []).map(Number).filter(n => n >= 0 && n < 120);
  const vidas = Math.max(1, Number(precoFicha_(L, 'Vidas')) || 0, (tit ? 1 : 0) + deps.length);
  const out = [{ type: 'T', age: String(tit || 19) }];
  for (let i = 0; i < vidas - 1; i++) out.push({ type: 'D', age: String(deps[i] != null ? deps[i] : 10) });
  return { lista: out, exatas: !!tit && deps.length >= vidas - 1 };
}
/** Pede os preços ao ASI e devolve {nome, total, exatas} do menor dentro do que o card pede (ou null). */
function precoEstimado_(props, jar, budget, L) {
  const resp = {}; ((budget && budget.answer) || []).forEach(a => { if (a && a.question && (a.answers || []).join('').trim()) resp[a.question] = a.answers; });
  const loc = resp.Q006_UF_CITY || resp.INTERNAL_ESTADO_CIDADE || [];
  const uf = String(loc[0] || precoFicha_(L, 'UF') || '').toUpperCase().trim();
  const city = semAcento_(String(loc[1] || precoFicha_(L, 'Cidade') || '')).toUpperCase().trim();
  if (!uf || !city) return null;
  const id = precoIdades_(budget, L);
  let acao = props.getProperty('ASI_ACAO_PRECO') || asiAcharAcao_(props, jar, '/asi/painel', 'getContractPlanRecommendations', 'ASI_ACAO_PRECO');
  const pedir = () => ufFetch_(CFG.ASI_URL + '/asi/painel', { method: 'post', muteHttpExceptions: true, followRedirects: false, contentType: 'text/plain;charset=UTF-8',
    payload: JSON.stringify([{ city, uf, beneficiaries: id.lista }]), headers: { 'Next-Action': acao, Accept: 'text/x-component', Origin: CFG.ASI_URL, Cookie: asiCookieTxt_(jar) } });
  const ler = r => { const j = rscLinha_(r.getContentText(), 1, '"recommendations"'); return j && Array.isArray(j.recommendations) ? j.recommendations : null; };
  let rec = ler(pedir());
  if (!rec) { acao = asiAcharAcao_(props, jar, '/asi/painel', 'getContractPlanRecommendations', 'ASI_ACAO_PRECO'); rec = ler(pedir()); }
  if (!rec || !rec.length) return null;
  const val = rec.map(p => ({ p, total: Number((p.budgets || {}).total) || 0 })).filter(x => x.total > 0);
  for (let nivel = 0; nivel <= 3; nivel++) {
    const ok = val.filter(x => precoFiltro_(L, nivel)(x.p)).sort((a, b) => a.total - b.total);
    if (ok.length) return { nome: String(ok[0].p.nome || '').replace(/\s+/g, ' ').trim(), total: Math.round(ok[0].total * 100) / 100, exatas: id.exatas };
  }
  return null;
}



// ===================== VIDAS POR CARD (v102) =====================
// Quantas vidas cada card tem: contrato do ASI (pessoas do orçamento) > idades PME no card > cotação do ASI > Planium ("Vidas").
const ABA_VIDAS = '_vidas';
var __VIDAS_NOVAS = {};
function vidasDoAsi_(contrato, budget) {
  if (contrato) {
    const bp = ((contrato.currentBudget || {}).beneficiary_prices || []).filter(b => b && b.ben_type !== 'R' && !(Number(b.total_price) === 0 && b.ben_type === 'R'));
    if (bp.length) return { n: bp.length, fonte: 'contrato ASI' };
    const ps = (contrato.persons || []).filter(x => x && x.type !== 'R');
    if (ps.length) return { n: ps.length, fonte: 'contrato ASI' };
  }
  if (budget) {
    const resp = {}; (budget.answer || []).forEach(a => { if (a && a.question) resp[a.question] = a.answers || []; });
    const deps = (resp.Q009_DEPENDENTS_COUNT_AGE || []).filter(x => String(x).trim() !== '').length;
    if ((resp.Q005_AGE || []).length) return { n: 1 + deps, fonte: 'cotação ASI' };
  }
  return null;
}
function guardarVidas_(deal, v) { if (deal && v && v.n > 0) __VIDAS_NOVAS[String(deal)] = v; }
function salvarVidas_() {
  const ids = Object.keys(__VIDAS_NOVAS); if (!ids.length) return 0;
  const a = abaOculta_(ABA_VIDAS, ['Oportunidade', 'Vidas', 'Fonte', 'Atualizado em']);
  const n = a.getLastRow(), lin = {};
  (n > 1 ? a.getRange(2, 1, n - 1, 1).getValues() : []).forEach((r, i) => { lin[String(r[0])] = i + 2; });
  const agora = Utilities.formatDate(new Date(), CFG.TZ, 'yyyy-MM-dd HH:mm'), novos = [];
  const PESO = { 'proposta PME': 4, 'contrato ASI': 3, 'idades PME': 3, 'cotação ASI': 2, 'Planium': 1 };
  const atuais = n > 1 ? a.getRange(2, 1, n - 1, 3).getValues() : [];
  ids.forEach(id => {
    const v = __VIDAS_NOVAS[id];
    if (lin[id]) { const at = atuais[lin[id] - 2]; if ((PESO[at[2]] || 0) > (PESO[v.fonte] || 0) || (Number(at[1]) === v.n && at[2] === v.fonte)) return;
      a.getRange(lin[id], 2, 1, 3).setValues([[v.n, v.fonte, agora]]); }
    else novos.push([id, v.n, v.fonte, agora]);
  });
  if (novos.length) { const ini = a.getLastRow() + 1; garantirLinhas_(a, ini + novos.length - 1); a.getRange(ini, 1, novos.length, 4).setValues(novos); }
  __VIDAS_NOVAS = {}; __VIDAS_MAPA = null;
  return ids.length;
}
var __VIDAS_MAPA = null;
/** Função deal → nº de vidas (padrão: "Vidas" do lead no Planium; sem nada: 1). */
function vidasMapa_() {
  if (__VIDAS_MAPA) return __VIDAS_MAPA;
  const m = {};
  try { const reg = SpreadsheetApp.getActive().getSheetByName(CFG.ABA_REG), pl = leadsDaPlanilha_();
    if (reg) lerRegistros_(reg).forEach(r => { if (!r[7]) return; const L = pl[String(r[0])]; const v = L ? Number(precoFicha_(L, 'Vidas')) : 0; if (v > 0) m[String(r[7])] = v; }); } catch (e) {}
  try { const a = SpreadsheetApp.getActive().getSheetByName(ABA_VIDAS);
    if (a && a.getLastRow() > 1) a.getRange(2, 1, a.getLastRow() - 1, 2).getValues().forEach(r => { if (r[0] && Number(r[1]) > 0) m[String(r[0])] = Number(r[1]); }); } catch (e) {}
  // v208 (Kalyl 23/11: "ajuste para o valor bater com a Hapvida"): proposta PME IMPLANTADA no Planium manda nas vidas do card ligado a ela
  // (é o número que a Hapvida conta). Card com 2 propostas implantadas (reenvio) = a maior, não soma.
  try { const a = SpreadsheetApp.getActive().getSheetByName(ABA_PLANIUM_PROP), pv = {};
    if (a && a.getLastRow() > 1) a.getRange(2, 1, a.getLastRow() - 1, PLANIUM_PROP_COLS.length).getValues().forEach(r => { const card = String(r[11] || r[10] || '').trim(), n = Number(r[6]) || 0;
      if (card && n > 0 && String(r[7]) === 'implantada') pv[card] = Math.max(pv[card] || 0, n); });
    Object.keys(pv).forEach(c => { m[c] = pv[c]; }); } catch (e) {}
  __VIDAS_MAPA = id => m[String(id)] || 1;
  return __VIDAS_MAPA;
}

// ===================== VALOR MÍNIMO PARA TODO CARD SEM VALOR (PF e PME) =====================
// Card aberto com R$ 0,00 que a jornada não conseguiu valorar (PME, cliente que não informou a cidade no ASI, sem cotação):
// grava 1x o MENOR preço da tabela Hapvida da cidade do lead (Planium), com as vidas do lead e idades mínimas (19 / 10).
// Sem cidade: capital da UF; sem UF: CFG.VALOR_MIN_PADRAO. PME usa a mesma tabela (estimativa). Marcado como estimativa:
// quando o cliente fizer a cotação no ASI, a jornada troca 1x pelo valor real (se a vendedora não tiver mexido).
const CAPITAIS = { AC: 'RIO BRANCO', AL: 'MACEIO', AP: 'MACAPA', AM: 'MANAUS', BA: 'SALVADOR', CE: 'FORTALEZA', DF: 'BRASILIA', ES: 'VITORIA', GO: 'GOIANIA', MA: 'SAO LUIS', MT: 'CUIABA', MS: 'CAMPO GRANDE', MG: 'BELO HORIZONTE',
  PA: 'BELEM', PB: 'JOAO PESSOA', PR: 'CURITIBA', PE: 'RECIFE', PI: 'TERESINA', RJ: 'RIO DE JANEIRO', RN: 'NATAL', RS: 'PORTO ALEGRE', RO: 'PORTO VELHO', RR: 'BOA VISTA', SC: 'FLORIANOPOLIS', SP: 'SAO PAULO', SE: 'ARACAJU', TO: 'PALMAS' };
const DDD_UF = { 11: 'SP', 12: 'SP', 13: 'SP', 14: 'SP', 15: 'SP', 16: 'SP', 17: 'SP', 18: 'SP', 19: 'SP', 21: 'RJ', 22: 'RJ', 24: 'RJ', 27: 'ES', 28: 'ES', 31: 'MG', 32: 'MG', 33: 'MG', 34: 'MG', 35: 'MG', 37: 'MG', 38: 'MG',
  41: 'PR', 42: 'PR', 43: 'PR', 44: 'PR', 45: 'PR', 46: 'PR', 47: 'SC', 48: 'SC', 49: 'SC', 51: 'RS', 53: 'RS', 54: 'RS', 55: 'RS', 61: 'DF', 62: 'GO', 64: 'GO', 63: 'TO', 65: 'MT', 66: 'MT', 67: 'MS', 68: 'AC', 69: 'RO',
  71: 'BA', 73: 'BA', 74: 'BA', 75: 'BA', 77: 'BA', 79: 'SE', 81: 'PE', 87: 'PE', 82: 'AL', 83: 'PB', 84: 'RN', 85: 'CE', 88: 'CE', 86: 'PI', 89: 'PI', 91: 'PA', 93: 'PA', 94: 'PA', 92: 'AM', 97: 'AM', 95: 'RR', 96: 'AP', 98: 'MA', 99: 'MA' };

// ===================== TABELA PME (Cotador HapOn) — v93 =====================
// Lead PJ: preço pela tabela EMPRESARIAL Hapvida do Cotador HapOn (praça do cliente, faixa de vidas, não-MEI),
// titular 19-23 anos e demais vidas 00-18 (mesma regra de "mínimo" do PF). Tabela baixada 1x por dia para a aba oculta _tabela_pme.
const ABA_PME = '_tabela_pme', PME_FAIXAS = ['00 a 18', '19 a 23', '24 a 28', '29 a 33', '34 a 38', '39 a 43', '44 a 48', '49 a 53', '54 a 58', '59 ou mais'];
let __PME = null;
function tabelaPME_(props) {
  if (__PME) return __PME;
  const ss = SpreadsheetApp.getActive();
  let aba = ss.getSheetByName(ABA_PME);
  const velha = Date.now() - Number(props.getProperty('PME_TABELA_TS') || 0) > 24 * 3600000;
  if (!aba || aba.getLastRow() < 2 || velha) {
    try {
      const r = ufFetch_(CFG.PME_CATALOGO || 'https://cotador-hapon.vercel.app/catalog.json', { muteHttpExceptions: true });
      if (r.getResponseCode() !== 200) throw new Error('HTTP ' + r.getResponseCode());
      const cat = JSON.parse(r.getContentText());
      const linhas = cat.filter(x => x && x.operadora === 'Hapvida' && x.tipo === 'Empresarial' && x.precos && x.praca)
        .map(x => [String(x.praca), x.vmin == null ? '' : Number(x.vmin), x.vmax == null ? '' : Number(x.vmax), x.mei ? 'MEI' : '', String(x.label || x.plano || ''),
          String(x.acomodacao || ''), String(x.coparticipacao || ''), String(x.contratacao || '')].concat(PME_FAIXAS.map(k => Number(x.precos[k]) || 0)));
      if (linhas.length < 100) throw new Error('catálogo veio com ' + linhas.length + ' planos empresariais');
      aba = aba || abaOculta_(ABA_PME, ['Praça', 'Vidas mín', 'Vidas máx', 'MEI', 'Plano', 'Acomodação', 'Coparticipação', 'Contratação'].concat(PME_FAIXAS));
      if (aba.getLastRow() > 1) aba.getRange(2, 1, aba.getLastRow() - 1, 18).clearContent();
      garantirLinhas_(aba, linhas.length + 1); aba.getRange(2, 1, linhas.length, 18).setValues(linhas);
      props.setProperties({ PME_TABELA_TS: String(Date.now()), PME_TABELA_RESUMO: `${linhas.length} planos empresariais · ${Utilities.formatDate(new Date(), CFG.TZ, 'dd/MM HH:mm')}` });
      props.deleteProperty('PME_TABELA_ERRO');
    } catch (e) { props.setProperty('PME_TABELA_ERRO', String(e.message || e).slice(0, 200)); Logger.log('Tabela PME: ' + e); if (!aba || aba.getLastRow() < 2) return (__PME = []); }
  }
  __PME = aba.getRange(2, 1, aba.getLastRow() - 1, 18).getValues().filter(r => r[0]);
  return __PME;
}
function pracaUF_(praca) { const p = String(praca); if (/^SP\s*\/\s*RMSP/i.test(p)) return { uf: 'SP', cidade: 'SAO PAULO' }; const m = p.match(/^(.*)\s+-\s+([A-Z]{2})$/); return m ? { uf: m[2], cidade: semAcento_(m[1]).toUpperCase() } : { uf: '', cidade: '' }; }
const RMSP = ['SAO PAULO', 'GUARULHOS', 'OSASCO', 'SANTO ANDRE', 'SAO CAETANO DO SUL', 'DIADEMA', 'MAUA', 'CARAPICUIBA', 'BARUERI', 'ITAPEVI', 'COTIA', 'TABOAO DA SERRA', 'EMBU DAS ARTES', 'ITAQUAQUECETUBA', 'FERRAZ DE VASCONCELOS', 'POA', 'SUZANO', 'FRANCISCO MORATO', 'FRANCO DA ROCHA', 'CAIEIRAS', 'MAIRIPORA', 'ARUJA', 'SANTANA DE PARNAIBA', 'JANDIRA', 'RIBEIRAO PIRES', 'RIO GRANDE DA SERRA', 'ITAPECERICA DA SERRA', 'EMBU-GUACU', 'SAO LOURENCO DA SERRA', 'VARGEM GRANDE PAULISTA', 'CAJAMAR'];
/** Praça da tabela PME para a cidade do lead: mesma cidade → ela; RMSP → SP / RMSP; senão a capital da UF; senão a mais barata da UF; senão SP / RMSP. */
function pracaPME_(tab, uf, city) {
  const pracas = {}; tab.forEach(r => { pracas[r[0]] = pracaUF_(r[0]); });
  const nomes = Object.keys(pracas);
  const igual = nomes.find(n => pracas[n].uf === uf && pracas[n].cidade === city && !/RMSP/.test(n));
  if (igual) return [igual];
  if (uf === 'SP' && (!city || RMSP.indexOf(city) >= 0)) return nomes.filter(n => /RMSP/.test(n));
  const cap = nomes.find(n => pracas[n].uf === uf && pracas[n].cidade === CAPITAIS[uf]);
  if (cap) return [cap];
  const daUF = nomes.filter(n => pracas[n].uf === uf);
  return daUF.length ? daUF : nomes.filter(n => /RMSP/.test(n));
}
/** Menor preço PME (não-MEI) para `vidas` na cidade; respeita a acomodação pedida no lead quando houver. */
function faixaPME_(idade) { const a = Number(idade); if (a <= 18) return 0; if (a >= 59) return 9; return Math.min(9, 1 + Math.floor((a - 19) / 5)); }   // 0-18 | 19-23 | 24-28 … | 59+
/** Lê o campo "Idades PME" do card: "34, 29, 5" · aceita "MEI" e "apartamento" no texto. */
function lerIdadesPME_(txt) {
  const t = String(txt || ''), idades = (t.replace(/mei/ig, ' ').match(/\d{1,3}/g) || []).map(Number).filter(n => n >= 0 && n < 120);
  return { idades, mei: /\bmei\b/i.test(t), apart: /apart/i.test(semAcento_(t)) };
}
/**
 * Preço PME pela tabela do Cotador HapOn. `vidas` = nº de vidas (sem idades: titular 19-23 + demais 00-18)
 * ou array de idades (cada vida na sua faixa). opt: { mei, apart }.
 */
function precoPME_(props, uf, city, vidas, L, opt) {
  const tab = tabelaPME_(props); if (!tab.length) return null;
  opt = opt || {};
  const idades = Array.isArray(vidas) && vidas.length ? vidas.map(Number) : null;
  const n = idades ? idades.length : Math.max(1, Number(vidas) || 1);
  const praca = pracaPME_(tab, uf, city);
  const aco = opt.apart ? 'apartamento' : semAcento_(precoFicha_(L || { ficha: [] }, 'Acomodação'));
  const total = r => {
    let t = 0;
    if (idades) idades.forEach(a => { t += Number(r[8 + faixaPME_(a)]) || 0; });
    else t = (Number(r[9]) || 0) + (n - 1) * (Number(r[8]) || 0);   // 1 × 19-23 + (n-1) × 00-18
    return Math.round(t * 100) / 100;
  };
  const base = tab.filter(r => praca.indexOf(r[0]) >= 0 && (opt.mei ? !!r[3] : !r[3]) && Number(r[9]) > 0);
  const naFaixa = base.filter(r => r[1] !== '' && r[2] !== '' && Number(r[1]) <= n && n <= Number(r[2]));
  const cands = naFaixa.length ? naFaixa : base.filter(r => r[1] === '' || Number(r[1]) <= n);
  for (const nivel of [0, 1]) {
    const ok = cands.filter(r => nivel > 0 || !aco || (/apart/.test(aco) ? /apart/i.test(r[5]) : /enferm|compart/.test(aco) ? /enferm/i.test(r[5]) : true))
      .map(r => ({ r, t: total(r) })).filter(x => x.t > 0).sort((a, b) => a.t - b.t);
    if (ok.length) { const x = ok[0].r; return { nome: `PME ${x[4]} ${x[5]}${opt.mei ? ' MEI' : ''} (${x[0]}, ${n} vida${n > 1 ? 's' : ''})`.replace(/\s+/g, ' '), total: ok[0].t, pme: true, praca: x[0], plano: x[4], acomodacao: x[5], idades: idades || null,
      porFaixa: idades ? idades.map(a => [a, PME_FAIXAS[faixaPME_(a)], Number(x[8 + faixaPME_(a)]) || 0]) : null }; }
  }
  return null;
}

/** Campo "Idades PME" das oportunidades no PipeRun (a vendedora digita as idades das vidas). Acha pelo nome; se não existir, cria. */
function campoIdadesPME_(props) {
  const c = props.getProperty('PIPERUN_CAMPO_IDADES'); if (c) return c;
  if (Date.now() - Number(props.getProperty('PIPERUN_CAMPO_IDADES_TS') || 0) < 6 * 3600000) return '';
  props.setProperty('PIPERUN_CAMPO_IDADES_TS', String(Date.now()));
  const campos = prLista_(pr_('get', '/customFields?show=200&belongs=1'));
  let f = campos.find(x => /idades?\s*(pme|das vidas)/.test(semAcento_(x.name)));
  if (!f) { try { const id = prId_(pr_('post', '/customFields', { name: 'Idades PME', belongs: 1, type: 1 })); if (id) f = { id }; } catch (e) { Logger.log('Criar campo Idades PME: ' + e); } }
  if (f && f.id) { props.setProperty('PIPERUN_CAMPO_IDADES', String(f.id)); return String(f.id); }
  return '';
}
/** Valor de um campo personalizado no JSON do card (array [{id, value}] ou objeto). */
function valorCampoDeal_(d, id) {
  const cf = d.custom_fields || d.customFields || d.fields || [];
  if (Array.isArray(cf)) { const x = cf.find(c => String(c.id || c.custom_field_id || (c.custom_field || {}).id) === String(id)); return x ? String(x.value != null ? x.value : (x.valor || '')) : ''; }
  if (cf && typeof cf === 'object') { const x = cf[String(id)]; return x == null ? '' : String(typeof x === 'object' ? (x.value || '') : x); }
  return '';
}
/**
 * v94 — PJ: a vendedora digita as idades no campo "Idades PME" do card (ex.: "34, 29, 5"; "MEI" e "apartamento" opcionais).
 * A automação calcula pela tabela empresarial do Cotador HapOn (praça do cliente, faixa de vidas, cada idade na sua faixa),
 * grava o valor no card (a tabela vale sobre o que estiver lá) e deixa uma nota com o cálculo. Recalcula quando as idades mudam.
 */
function valoresPMEIdades_(props, segMax) {
  if (CFG.PME_IDADES === false || !props.getProperty('PIPERUN_TOKEN')) return null;
  const t0 = Date.now(), campo = campoIdadesPME_(props); if (!campo) return null;
  const pl = leadsDaPlanilha_(), reg = SpreadsheetApp.getActive().getSheetByName(CFG.ABA_REG);
  const leadDoDeal = {}; lerRegistros_(reg).forEach(r => { if (r[7]) leadDoDeal[String(r[7])] = String(r[0]); });
  let feito = {}; try { feito = JSON.parse(props.getProperty('PME_IDADES_FEITO') || '{}'); } catch (e) {}
  const cards = lerFotoFunil_().filter(f => String(f[6]) !== 'Perdida' && (pl[leadDoDeal[String(f[0])]] || {}).pj);
  const res = { ts: Date.now(), pj: cards.length, comIdades: 0, calculados: 0, falhas: 0 };
  const H = { token: props.getProperty('PIPERUN_TOKEN'), Accept: 'application/json' };
  for (let k = 0; k < cards.length; k += 10) {
    if ((Date.now() - t0) / 1000 > (segMax || 60)) break;
    const lote = cards.slice(k, k + 10);
    const resps = ufFetchAll_(lote.map(f => ({ url: CFG.PIPERUN_API + '/deals/' + f[0], method: 'get', muteHttpExceptions: true, headers: H }))); __FETCHS += lote.length;
    resps.forEach((r, i) => {
      let d = null; try { const j = JSON.parse(r.getContentText()); d = j && j.data && (j.data.data || j.data); } catch (e) {}
      if (!d || !d.id) return;
      const deal = String(d.id), txt = valorCampoDeal_(d, campo).trim(); if (!txt || (CFG.PROPOSTA_PME || {})[deal]) return;
      const q = lerIdadesPME_(txt); if (!q.idades.length) return;
      res.comIdades++;
      const L = pl[leadDoDeal[deal]] || { ficha: [] };
      const uf = String(precoFicha_(L, 'UF') || precoFicha_(L, 'UF informada') || CFG.VALOR_MIN_PADRAO.uf).toUpperCase().trim();
      const city = semAcento_(String(precoFicha_(L, 'Cidade') || precoFicha_(L, 'Cidade informada pelo lead') || '')).toUpperCase().trim();
      const p = precoPME_(props, uf, city, q.idades, L, q);
      const ass = txt + '|' + (p ? p.total : '');   // recalcula (e nova nota) só quando as idades ou o preço da tabela mudam
      if (!p) { res.falhas++; return; }
      if (feito[deal] && feito[deal].a === ass && Math.abs(valorDeal_(d) - p.total) < 0.01) return;   // já calculado com estas idades
      try {
        if (Math.abs(valorDeal_(d) - p.total) >= 0.01) pr_('put', '/deals/' + deal, { value: p.total });
        if (!feito[deal] || feito[deal].a !== ass) {
          const linhas = p.porFaixa.map(([a, fx, v]) => `• ${a} anos (${fx}): ${brl_(v)}`).join('<br>');
          try { pr_('post', '/notes', { deal_id: Number(deal), text: `💼 <b>Valor PME calculado</b> — tabela Cotador HapOn<br>${esc_(p.plano)} · ${esc_(p.acomodacao)}${q.mei ? ' · MEI' : ' · não-MEI'} · praça ${esc_(p.praca)}<br>${linhas}<br><b>Total: ${brl_(p.total)}/mês</b> (${p.idades.length} vida${p.idades.length > 1 ? 's' : ''})` }); } catch (e) { Logger.log('Nota PME ' + deal + ': ' + e); }
        }
        marcarValorAuto_(deal, p.total, Utilities.formatDate(new Date(), CFG.TZ, 'dd/MM HH:mm') + '|pmeidades');
        feito[deal] = { a: ass, v: p.total }; res.calculados++; guardarVidas_(deal, { n: q.idades.length, fonte: 'idades PME' });
      } catch (e) { res.falhas++; Logger.log('Valor PME ' + deal + ': ' + e); }
    });
  }
  try { props.setProperty('PME_IDADES_FEITO', JSON.stringify(feito)); } catch (e) {}
  try { salvarVidas_(); } catch (e) {}
  props.setProperty('PME_IDADES_RESUMO', `${Utilities.formatDate(new Date(), CFG.TZ, 'dd/MM HH:mm')}: ${res.pj} PJ ativos · ${res.comIdades} com idades no card · ${res.calculados} valor(es) recalculado(s)` + (res.falhas ? ` · ${res.falhas} sem preço na tabela` : ''));
  return res;
}

/** v101: cards vinculados à mão a um orçamento do ASI (CFG.VINCULO_ORCAMENTO) recebem o valor desse orçamento (histórico _orc_hist). */
function valoresVinculados_(props) {
  let nP = 0;
  const PM = CFG.PROPOSTA_PME || {};
  if (props.getProperty('PIPERUN_TOKEN')) {
    const fotoP = {}; lerFotoFunil_().forEach(f => { fotoP[String(f[0])] = f; });
    Object.keys(PM).forEach(deal => {
      const x = PM[deal]; guardarVidas_(deal, { n: x.vidas, fonte: 'proposta PME' });
      if (fotoP[deal] && Math.abs((Number(String(fotoP[deal][5]).replace(',', '.')) || 0) - x.valor) < 0.01) return;
      try { const dj = pr_('get', '/deals/' + deal), dd = (dj && dj.data && (dj.data.data || dj.data)) || {};
        if (Math.abs(valorDeal_(dd) - x.valor) >= 0.01) {
          pr_('put', '/deals/' + deal, { value: x.valor }); marcarValorAuto_(deal, x.valor, Utilities.formatDate(new Date(), CFG.TZ, 'dd/MM HH:mm'));
          try { pr_('post', '/notes', { deal_id: Number(deal), text: `💼 <b>Venda PME — proposta ${x.proposta} (Planium)</b><br>${x.plano} · ${x.vidas} vida(s) · <b>${brl_(x.valor)}/mês</b> · ${x.status}` }); } catch (e) {}
          nP++; } }
      catch (e) { Logger.log('Proposta PME ' + deal + ': ' + e); }
    });
    try { salvarVidas_(); } catch (e) {}
  }
  const V = CFG.VINCULO_ORCAMENTO || {}, ids = Object.keys(V); if (!ids.length || !props.getProperty('PIPERUN_TOKEN')) return nP;
  const a = SpreadsheetApp.getActive().getSheetByName(ABA_ORC_HIST); if (!a || a.getLastRow() < 2) return 0;
  const porNu = {}; a.getRange(2, 1, a.getLastRow() - 1, 8).getValues().forEach(r => { if (r[7]) porNu[String(r[7]).trim()] = Number(r[6]) || 0; });
  const foto = {}; lerFotoFunil_().forEach(f => { foto[String(f[0])] = f; });
  let n = 0;
  ids.forEach(deal => {
    const v = porNu[String(V[deal]).trim()]; if (!(v > 0)) return;
    if (foto[deal] && Math.abs((Number(String(foto[deal][5]).replace(',', '.')) || 0) - v) < 0.01) return;
    try { const dj = pr_('get', '/deals/' + deal), dd = (dj && dj.data && (dj.data.data || dj.data)) || {};
      if (Math.abs(valorDeal_(dd) - v) >= 0.01) { pr_('put', '/deals/' + deal, { value: v }); marcarValorAuto_(deal, v, Utilities.formatDate(new Date(), CFG.TZ, 'dd/MM HH:mm')); n++; } }
    catch (e) { Logger.log('Valor vinculado ' + deal + ': ' + e); }
  });
  return n;
}
function valoresMinimos_(props, segMax) {
  if (!CFG.VALOR_MINIMO_TODOS) return 0;
  const t0 = Date.now();
  let jar = asiJson_(props.getProperty('ASI_COOKIE') || 'null');
  if (!jar || Date.now() - Number(props.getProperty('ASI_COOKIE_TS') || 0) > 12 * 3600000) jar = asiLogin_(props);
  const autoVal = valoresAutomaticos_(asiJson_(props.getProperty('ASI_PREENCHIDOS') || '{}') || {});
  const pl = leadsDaPlanilha_(), reg = SpreadsheetApp.getActive().getSheetByName(CFG.ABA_REG);
  const leadDoDeal = {}, telDoDeal = {}; lerRegistros_(reg).forEach(r => { if (r[7] && (r[3] === 'Verdadeiro' || !leadDoDeal[String(r[7])])) { leadDoDeal[String(r[7])] = String(r[0]); telDoDeal[String(r[7])] = soNumeros_(r[2]); } });
  if (props.getProperty('VALOR_MIN_RESET_V98') !== '1') { props.deleteProperty('VALOR_MIN_TENTOU'); props.setProperty('VALOR_MIN_RESET_V98', '1'); }   // 1x: libera os cards marcados durante a recusa / leitura quebrada do ASI
  let tentou = {}; try { tentou = JSON.parse(props.getProperty('VALOR_MIN_TENTOU') || '{}'); } catch (e) {}
  // v91: TODOS os cards sem valor (abertos, ganhos E perdidos), mesmo sem lead na planilha (usa DDD/SP)
  const ehPJdeal = id => { const L = pl[leadDoDeal[id]]; return !!(L && L.pj); };
  // v93: PJ que recebeu estimativa pela tabela PF (antes da tabela PME) e ainda está com ela → recalcula 1x pela tabela PME
  const fila = lerFotoFunil_().filter(f => (!(Number(String(f[5]).replace(',', '.')) > 0)
      || (ehPJdeal(String(f[0])) && autoVal[String(f[0])] && autoVal[String(f[0])].est && !autoVal[String(f[0])].pme && Math.abs(Number(String(f[5]).replace(',', '.')) - autoVal[String(f[0])].v) < 0.01))
    && !(tentou[String(f[0])] && Date.now() - tentou[String(f[0])] < 6 * 3600000));
  const prio = f => { const e = painelEtapa_(f[3]); return /perdid/i.test(String(f[6] || '')) ? 3 : ['Aguardando documentação', 'Em contrato', 'Standby', 'Implantado'].indexOf(e) >= 0 ? 0 : 1; };
  fila.sort((a, b) => prio(a) - prio(b));   // v161: primeiro os positivos (Ag. doc, Em contrato, Standby, Implantado) — são os que entram na meta/projeção
  let feitos = 0, semPreco = 0, ultErro = '', tentados = 0; const tLoop = Date.now();   // v165: o relógio começa AQUI (login no ASI + leitura da planilha comiam o tempo todo → 0 cards)
  for (const f of fila) {
    if ((Date.now() - tLoop) / 1000 > (segMax || 60)) break;
    tentados++;
    const deal = String(f[0]), L = pl[leadDoDeal[deal]] || { ficha: [] };
    tentou[deal] = Date.now();
    let uf = String(precoFicha_(L, 'UF') || precoFicha_(L, 'UF informada') || '').toUpperCase().trim();
    let city = semAcento_(String(precoFicha_(L, 'Cidade') || precoFicha_(L, 'Cidade informada pelo lead') || '')).toUpperCase().trim();
    if (!uf) { let t = telDoDeal[deal] || ''; if (t.length >= 12 && t.startsWith('55')) t = t.slice(2); uf = DDD_UF[Number(t.slice(0, 2))] || ''; }
    if (!uf) { const m = String(f[1] || '').match(/\((\d{2})\)/); if (m) uf = DDD_UF[Number(m[1])] || ''; }   // DDD do título do card
    if (!uf) { uf = CFG.VALOR_MIN_PADRAO.uf; city = CFG.VALOR_MIN_PADRAO.city; }
    let p = null, recusou = false;
    const pega = e => { Logger.log('Valor mínimo ' + deal + ': ' + e); ultErro = String(e && e.message || e).slice(0, 160); if (/muitas vezes|too many times/i.test(String(e))) recusou = true; };
    const pj = !!L.pj, vidasPJ = Number(precoFicha_(L, 'Vidas')) || 1;
    if (pj) try { p = precoPME_(props, uf, city, vidasPJ, L); } catch (e) { pega(e); }
    if (!p) try { p = precoEstimado_(props, jar, { answer: [{ question: 'INTERNAL_ESTADO_CIDADE', answers: [uf, city || CAPITAIS[uf] || ''] }] }, L); } catch (e) { pega(e); }
    if (!p && city && CAPITAIS[uf] && city !== CAPITAIS[uf]) try { p = precoEstimado_(props, jar, { answer: [{ question: 'INTERNAL_ESTADO_CIDADE', answers: [uf, CAPITAIS[uf]] }] }, L); } catch (e) { pega(e); }
    if (!p && (uf !== CFG.VALOR_MIN_PADRAO.uf || city !== CFG.VALOR_MIN_PADRAO.city)) try { p = precoEstimado_(props, jar, { answer: [{ question: 'INTERNAL_ESTADO_CIDADE', answers: [CFG.VALOR_MIN_PADRAO.uf, CFG.VALOR_MIN_PADRAO.city] }] }, L); } catch (e) { pega(e); }   // v94: cidade sem tabela → SP
    if (!p && pj) try { p = precoPME_(props, CFG.VALOR_MIN_PADRAO.uf, CFG.VALOR_MIN_PADRAO.city, vidasPJ, L); } catch (e) { pega(e); }
    if (recusou) { delete tentou[deal]; marcarCota_(props, 'Service invoked too many times'); break; }   // v98: recusa do Google não conta como tentativa (tenta de novo na próxima passada)
    if (!p || !(p.total > 0)) { semPreco++; continue; }
    try {
      const dj = pr_('get', '/deals/' + deal), dd = (dj && dj.data) || dj || {};
      const a = autoVal[deal], atual = valorDeal_(dd);
      if (a && a.pmeIdades) continue;   // PJ com idades no card: quem manda é o cálculo por idades
      if (atual > 0 && !(p.pme && a && a.est && Math.abs(atual - a.v) < 0.01)) continue;   // vendedora já colocou valor: não mexe (perdida também recebe o valor mínimo)
      if (Math.abs(atual - p.total) >= 0.01) pr_('put', '/deals/' + deal, { value: p.total });
      marcarValorAuto_(deal, p.total, Utilities.formatDate(new Date(), CFG.TZ, 'dd/MM HH:mm') + '|est' + (p.pme ? '|pme' : ''));
      feitos++;
    } catch (e) { Logger.log('Valor mínimo (PipeRun) ' + deal + ': ' + e); if (/muitas vezes|too many times/i.test(String(e))) { delete tentou[deal]; marcarCota_(props, e); break; } if (/429/.test(String(e))) break; }
  }
  Object.keys(tentou).forEach(k => { if (Date.now() - tentou[k] > 3 * 86400000) delete tentou[k]; });
  try { props.setProperty('VALOR_MIN_TENTOU', JSON.stringify(tentou)); } catch (e) {}
  props.setProperty('VALOR_MIN_PEND', String(Math.max(0, fila.length - feitos)));
  props.setProperty('VALOR_MIN_DIAG', JSON.stringify({ ts: Date.now(), fila: fila.length, feitos, semPreco, tentados, preparo: Math.round((tLoop - t0) / 1000), erro: ultErro, positivosSemValor: fila.filter(f => prio(f) === 0).length }));   // fila pendente: roda a cada 5 min até zerar
  props.setProperty('VALOR_MIN_RESUMO', `${Utilities.formatDate(new Date(), CFG.TZ, 'dd/MM HH:mm')}: ${feitos} card(s) receberam o valor mínimo · ${Math.max(0, fila.length - feitos)} ainda sem valor${props.getProperty('PME_TABELA_RESUMO') ? ' · tabela PME: ' + props.getProperty('PME_TABELA_RESUMO') : ''}${props.getProperty('PME_TABELA_ERRO') ? ' · ⚠️ tabela PME: ' + props.getProperty('PME_TABELA_ERRO') : ''}`);
  return feitos;
}
/** v161 — menu: preenche AGORA o valor mínimo dos cards sem valor (positivos primeiro), sem modo economia. */
function valorMinimoAgora() {
  const ui = SpreadsheetApp.getUi(), props = PropertiesService.getScriptProperties(), lock = menuTrava_('valorMinimo', [], 'Valor mínimo: preencher AGORA'); if (!lock) return;
  let n = 0; try { props.deleteProperty('VALOR_MIN_TENTOU'); props.setProperty('VALOR_MIN_URGENTE', '1'); n = valoresMinimos_(props, 100); try { gravarStatus_(); } catch (e) {} }   // v163: no máx. ~2 min aqui; o resto continua sozinho em segundo plano
  catch (e) { return ui.alert('❌ ' + e.message); } finally { lock.releaseLock(); }
  const d = asiJson_(props.getProperty('VALOR_MIN_DIAG') || 'null') || {};
  ui.alert(`✅ ${n} card(s) receberam o valor mínimo agora.\n${Math.max(0, (d.fila || 0) - n)} ainda sem valor (${d.positivosSemValor || 0} em etapa positiva).` + (d.semPreco ? `\n${d.semPreco} sem preço no ASI nesta passada.` : '') + (d.erro ? `\n\nÚltimo erro: ${d.erro}` : '') + ((d.fila || 0) - n > 0 ? '\n\n⏩ O resto continua SOZINHO em segundo plano, a cada rodada (5 min), até zerar. Não precisa rodar de novo — acompanhe na aba Status.' : ''));
}
/** Conferência: preenche o valor do card do PipeRun (só se R$ 0,00) com o orçamento válido do cliente. */
function valoresDoOrcamento_() {
  const props = PropertiesService.getScriptProperties();
  if (!props.getProperty('ASI_EMAIL') || !props.getProperty('PIPERUN_TOKEN')) return null;
  props.setProperty('ASI_ULTIMA', String(Date.now()));
  const contratos = asiContratos_(props);
  try { gravarHistoricoOrc_(contratos); } catch (e) { Logger.log('Histórico de orçamentos: ' + e); }
  try { hapTelFechadosGravar_(contratos); } catch (e) { Logger.log('Telefones fechados ASI: ' + e); }   // v140: quem já fechou na Hapvida não vai para retrabalho
  try { gravarHistoricoCot_(asiCotacoes_(props)); props.deleteProperty('ASI_ERRO_COT'); } catch (e) { props.setProperty('ASI_ERRO_COT', String(e.message || e).slice(0, 200)); Logger.log('Cotações: ' + e); }
  const porTel = {};
  contratos.forEach(c => { const t = telChave_(c.phone); if (t) (porTel[t] = porTel[t] || []).push(c); });
  // telefone → oportunidade do projeto Hapvida (criada pela planilha)
  const mapaTel = mapaTelDeal_(), dealDoTel = {};
  Object.keys(mapaTel).forEach(t => { dealDoTel[t] = mapaTel[t].deal; });
  try { if (CFG.IMPLANTACAO && CFG.IMPLANTACAO.ativo) { implantacoesAsi_(props, contratos, dealDoTel); try { implRenomearStatus_(props, 80); } catch (e) { Logger.log('Pastas (status): ' + e); } } props.deleteProperty('IMPL_ERRO'); }
  catch (e) { props.setProperty('IMPL_ERRO', String(e.message || e).slice(0, 200)); Logger.log('Implantação (Drive): ' + e); }
  const foto = {}; lerFotoFunil_().forEach(r => { foto[String(r[0])] = r; });
  let feitos = asiJson_(props.getProperty('ASI_PREENCHIDOS') || '{}') || {};
  const agora = new Date(), inicio = Date.now(), linhas = [];
  let comLead = 0, preenchidos = 0;
  // "Onde parou" enviado ao PipeRun na leitura anterior (só regrava quando muda)
  const abaAnt = SpreadsheetApp.getActive().getSheetByName(ABA_ORC), ondeAnt = {};
  if (abaAnt && abaAnt.getLastRow() > 1 && abaAnt.getLastColumn() >= 12) abaAnt.getRange(2, 1, abaAnt.getLastRow() - 1, 12).getValues().forEach(r => { if (r[7]) ondeAnt[String(r[7])] = String(r[11] || ''); });
  let campoOnde = ''; try { campoOnde = campoOndeParou_(props); } catch (e) { Logger.log('Campo Onde parou: ' + e); }
  const tempo = () => Date.now() - inicio < 90000;
  const autoVal = valoresAutomaticos_(feitos);   // oportunidade → valor que a automação já gravou (1x)
  Object.keys(porTel).forEach(t => {
    const lista = porTel[t], v = orcamentoValido_(lista), deal = dealDoTel[t] || '';
    const ref = v || lista.slice().sort((a, b) => String(b.updated_at || '').localeCompare(String(a.updated_at || '')))[0], st = asiStatus_(ref), valor = v ? asiValor_(v) : 0;
    const nome = (lista.find(c => c.holder_name) || {}).holder_name || '';
    const onde = ondeParou_(v, ref);
    let res, ondePR = deal ? (ondeAnt[deal] || '') : '';
    if (deal) comLead++;
    const perdida = deal && foto[deal] && /perdid/i.test(String(foto[deal][6]));
    // VALOR: a automação grava UMA VEZ por oportunidade, com o PRIMEIRO orçamento cotado (não cancelado).
    // Depois disso nunca mais mexe; e se a vendedora já tinha digitado um valor, também não mexe.
    const primeiro = lista.filter(c => CFG.ASI_STATUS_CANCELADOS.indexOf(asiStatus_(c).codigo) < 0 && asiValor_(c) > 0)
      .sort((a, b) => String(a.created_at || '').localeCompare(String(b.created_at || '')))[0];
    const valorPrimeiro = primeiro ? asiValor_(primeiro) : 0;
    const cardAgora = foto[deal] ? (Number(foto[deal][5]) || 0) : null;
    const ja = deal ? autoVal[deal] : null;
    if (!deal) res = 'telefone não está na planilha (não veio da Planium)';
    else if (ja) res = `valor gravado 1x pela automação em ${ja.quando} (${brl_(ja.v)})` + (cardAgora != null && Math.abs(cardAgora - ja.v) >= 0.01 ? ` — vendedora alterou para ${brl_(cardAgora)}, mantido` : ' — não mexe mais');
    else if (!primeiro) res = v ? 'orçamento sem valor' : 'só orçamentos cancelados — valor não mexido';
    else if (perdida) res = 'oportunidade perdida — não mexi';
    else if (cardAgora > 0) res = `valor digitado pela vendedora (${brl_(cardAgora)}) — mantido`;
    else if (!tempo()) res = 'fica para a próxima rodada';
    else {
      try {
        const j = pr_('get', '/deals/' + deal), d = (j && j.data) || j || {};
        const atual = valorDeal_(d);
        if (/perdid/i.test(situacaoDeal_(d))) res = 'oportunidade perdida — não mexi';
        else if (atual > 0) res = `valor digitado pela vendedora (${brl_(atual)}) — mantido`;
        else {
          pr_('put', '/deals/' + deal, { value: valorPrimeiro });
          const quando = Utilities.formatDate(agora, CFG.TZ, 'dd/MM HH:mm');
          autoVal[deal] = { v: valorPrimeiro, quando }; marcarValorAuto_(deal, valorPrimeiro, quando);
          feitos[deal] = [valorPrimeiro, quando];
          res = `valor gravado 1x pela automação em ${quando} (${brl_(valorPrimeiro)}, 1º orçamento)`; preenchidos++;
          if (foto[deal]) foto[deal][5] = valorPrimeiro;
        }
      } catch (e) { res = 'erro no PipeRun: ' + String(e.message || e).slice(0, 120); }
    }
    // "Onde parou" no card do PipeRun (campo interno; a Hapvida não vê)
    if (deal && campoOnde && !perdida && onde !== ondePR && tempo()) {
      try { pr_('put', '/deals/' + deal, { custom_fields: [{ id: Number(campoOnde), value: onde }] }); ondePR = onde; }
      catch (e) { Logger.log('Onde parou ' + deal + ': ' + e); }
    }
    linhas.push([t, nome, ref.phone || '', String(ref.hapvida_nu_orcamento || ''), (st.codigo ? st.codigo + ' – ' : '') + st.nome, valor || '', lista.length, deal, res,
      Utilities.formatDate(agora, CFG.TZ, 'dd/MM/yyyy HH:mm'), onde, ondePR]);
  });
  // guarda só o necessário (limite de tamanho das propriedades)
  const ks = Object.keys(feitos); if (ks.length > 300) ks.slice(0, ks.length - 300).forEach(k => delete feitos[k]);
  props.setProperty('ASI_PREENCHIDOS', JSON.stringify(feitos));
  const aba = abaOculta_(ABA_ORC, ['Chave tel.', 'Cliente', 'Telefone', 'Nº orçamento válido', 'Status Hapvida', 'Valor mensal', 'Orçamentos do cliente', 'ID oportunidade', 'Resultado', 'Conferido em', 'Onde parou', 'Onde parou no PipeRun']);
  if (String(aba.getRange(1, 11).getValue()) !== 'Onde parou') aba.getRange(1, 11, 1, 2).setValues([['Onde parou', 'Onde parou no PipeRun']]);
  if (aba.getLastRow() > 1) aba.getRange(2, 1, aba.getLastRow() - 1, 12).clearContent();
  if (linhas.length) { aba.getRange(2, 1, linhas.length, 12).setNumberFormat('@').setValues(linhas.map(l => l.map(x => String(x)))); }
  const resumo = { ts: Date.now(), orcamentos: contratos.length, clientes: linhas.length, comLead, preenchidos, totalPreenchidos: Object.keys(feitos).length };
  props.setProperties({ ASI_RESUMO: JSON.stringify(resumo), ASI_OK_TS: String(Date.now()) });
  props.deleteProperty('ASI_ERRO');
  return resumo;
}

/** Registro durável (coluna N do _registros) das oportunidades em que a automação já gravou o valor (1x por oportunidade). */
/** Valores digitados pelas vendedoras que a regra antiga (25/10) trocou pelo do orçamento: [oportunidade, valor da vendedora, valor do orçamento]. */
const VALORES_2510 = [['65165642', 830.00, 830.84], ['65199280', 188.00, 188.08], ['65174906', 431.00, 431.58], ['65165684', 354.12, 359.12], ['65209666', 159.80, 171.46],
  ['65165455', 1115.65, 1545.36], ['65164764', 461.97, 379.20], ['65169893', 408.00, 719.00], ['65169659', 263.65, 263.25], ['65172763', 354.54, 412.77], ['65165633', 292.00, 238.54]];
function valoresAutomaticos_(feitos) {
  const reg = SpreadsheetApp.getActive().getSheetByName(CFG.ABA_REG), out = {};
  if (!reg || reg.getLastRow() < 2) return out;
  if (reg.getMaxColumns() < 14) reg.insertColumnsAfter(reg.getMaxColumns(), 14 - reg.getMaxColumns());
  const n = reg.getLastRow() - 1, H = reg.getRange(2, 8, n, 1).getValues(), N = reg.getRange(2, 14, n, 1).getValues();
  const props = PropertiesService.getScriptProperties();
  if (props.getProperty('VALOR_AUTO_V1') !== '1') {   // migração: o que já foi gravado antes desta regra conta como "já gravado"
    reg.getRange(1, 14).setValue('Valor automático (1x)');
    let mudou = false;
    H.forEach((h, i) => { const f = feitos && feitos[String(h[0])]; if (h[0] && f && !N[i][0]) { N[i][0] = `${f[0]}|${f[1]}`; mudou = true; } });
    if (mudou) reg.getRange(2, 14, n, 1).setValues(N);
    props.setProperty('VALOR_AUTO_V1', '1');
  }
  H.forEach((h, i) => { const x = String(N[i][0] || ''); if (h[0] && x) { const p = x.split('|'); out[String(h[0])] = { v: Number(p[0]) || 0, quando: p[1] || '', est: p[2] === 'est', pme: p[3] === 'pme', pmeIdades: p[2] === 'pmeidades' }; } });
  return out;
}
function marcarValorAuto_(deal, v, quando) {
  const reg = SpreadsheetApp.getActive().getSheetByName(CFG.ABA_REG); if (!reg || reg.getLastRow() < 2) return;
  const H = reg.getRange(2, 8, reg.getLastRow() - 1, 1).getValues();
  const i = H.findIndex(h => String(h[0]) === String(deal)); if (i >= 0) reg.getRange(i + 2, 14).setValue(`${v}|${quando}`);
}

/** Onde o cliente parou no Assistente de Vendas / na proposta Hapvida (texto curto para o card e o relatório interno). */
function ondeParou_(v, ref) {
  const st = asiStatus_(v || ref);
  if (!v) return `Proposta cancelada na Hapvida (${st.nome || 'cancelado'}) — refazer`;
  const b = asiJson_(v.budget) || {};
  let crit = ''; try { const c = asiJson_(v.hapvida_criticas) || []; const x = (Array.isArray(c) ? c : []).map(i => i && (i.dsCritica || i.mensagem)).filter(Boolean)[0]; if (x) crit = ' · crítica: ' + String(x).slice(0, 70); } catch (e) {}
  const m = {
    0: b.completed === false ? 'Cotação incompleta (parou no meio da simulação)' : 'Só fez a cotação — proposta não iniciada',
    1: 'Proposta pendente — faltam dados/documentos', 11: 'Proposta em digitação — faltam dados/documentos', 17: 'Proposta em validação de dados',
    10: 'Proposta validada — falta enviar para assinatura', 5: 'Aguardando auditoria médica', 6: 'Aguardando o cliente confirmar/assinar',
    12: 'Assinado — aguardando pagamento', 3: 'Aguardando pagamento', 8: 'Autorizado pela Hapvida', 9: 'Processado — venda concluída',
  };
  return (m[st.codigo] || ('Status Hapvida: ' + (st.nome || st.codigo))) + crit;
}
/** Campo personalizado "Onde parou" das oportunidades no PipeRun: acha pelo nome; se não existir, tenta criar (1x por dia). */
function campoOndeParou_(props) {
  const c = props.getProperty('PIPERUN_CAMPO_ONDE'); if (c) return c;
  if (Date.now() - Number(props.getProperty('PIPERUN_CAMPO_ONDE_TS') || 0) < 24 * 3600000) return '';
  props.setProperty('PIPERUN_CAMPO_ONDE_TS', String(Date.now()));
  const campos = prLista_(pr_('get', '/customFields?show=200&belongs=1'));
  let f = campos.find(x => /onde\s*parou/.test(semAcento_(x.name)));
  if (!f) { try { const id = prId_(pr_('post', '/customFields', { name: 'Onde parou', belongs: 1, type: 1 })); if (id) f = { id }; } catch (e) { Logger.log('Criar campo Onde parou: ' + e); } }
  if (f && f.id) { props.setProperty('PIPERUN_CAMPO_ONDE', String(f.id)); return String(f.id); }
  return '';
}

const ABA_ORC_HIST = '_orc_hist';
/** Data do orçamento (o sistema grava em UTC, sem fuso) → Date. */
function asiData_(t) {
  let x = String(t || '').trim(); if (!x) return null;
  x = x.replace(/(\.\d{3})\d+/, '$1');
  if (!/[zZ]|[+-]\d\d:?\d\d$/.test(x)) x += 'Z';
  const d = new Date(x); return isNaN(d.getTime()) ? null : d;
}
/** Um registro por orçamento emitido (base da contagem diária/semanal/mensal). Atualiza status e mantém os antigos. */
function gravarHistoricoOrc_(contratos) {
  const aba = abaOculta_(ABA_ORC_HIST, ['ID orçamento', 'Criado em', 'Chave tel.', 'Telefone', 'Cód. status', 'Status Hapvida', 'Valor mensal', 'Nº orçamento', 'Cliente']);
  if (aba.getRange(1, 9).getValue() !== 'Cliente') aba.getRange(1, 9).setValue('Cliente');
  const n = aba.getLastRow();
  const atual = {}, ordem = [];
  (n > 1 ? aba.getRange(2, 1, n - 1, 9).getValues() : []).forEach(r => { if (r[0]) { atual[String(r[0])] = r.map(String); ordem.push(String(r[0])); } });
  contratos.forEach(c => {
    const d = asiData_(c.created_at); if (!c.id || !d) return;
    const st = asiStatus_(c), id = String(c.id);
    if (!atual[id]) ordem.push(id);
    atual[id] = [id, Utilities.formatDate(d, CFG.TZ, 'yyyy-MM-dd HH:mm'), telChave_(c.phone), String(c.phone || ''), String(st.codigo), st.nome, String(asiValor_(c) || ''), String(c.hapvida_nu_orcamento || ''), String(c.holder_name || (atual[id] && atual[id][8]) || '')];
  });
  ordem.sort((a, b) => atual[a][1].localeCompare(atual[b][1]));
  if (ordem.length) aba.getRange(2, 1, ordem.length, 9).setNumberFormat('@').setValues(ordem.map(k => atual[k]));
}
/** Orçamentos com data entre a e b ('yyyy-MM-dd'): clientes orçados, emitidos e assinados. null = Assistente não configurado. */
function contarOrcamentos_(a, b, cacheLinhas, cacheCot) {
  let linhas = cacheLinhas;
  if (!linhas) {
    const aba = SpreadsheetApp.getActive().getSheetByName(ABA_ORC_HIST);
    if (!aba) return null;
    linhas = aba.getLastRow() > 1 ? aba.getRange(2, 1, aba.getLastRow() - 1, 8).getValues() : [];
  }
  const cli = {}, ass = {}; let emitidos = 0;
  const assinado = [12, 3, 8, 9];
  linhas.forEach(r => {
    const d = String(r[1]).slice(0, 10); if (d < a || d > b) return;
    emitidos++; const k = String(r[2] || r[3]); cli[k] = 1;
    if (assinado.indexOf(Number(r[4])) >= 0) ass[k] = 1;
  });
  // estudos = clientes com COTAÇÃO no período e sem orçamento no período (cada cliente conta uma vez só)
  const cot = cacheCot !== undefined ? cacheCot : linhasCotHist_();
  const est = {};
  (cot || []).forEach(r => { const d = String(r[1]).slice(0, 10); if (d < a || d > b) return; const k = String(r[2] || r[3]); if (k && !cli[k]) est[k] = 1; });
  const nOrc = Object.keys(cli).length, nEst = Object.keys(est).length;
  return { clientes: nOrc, estudos: nEst, cotados: nOrc + nEst, emitidos, assinados: Object.keys(ass).length, temCot: !!cot };
}
function linhasOrcHist_() {
  const aba = SpreadsheetApp.getActive().getSheetByName(ABA_ORC_HIST);
  if (!aba) return null;
  return aba.getLastRow() > 1 ? aba.getRange(2, 1, aba.getLastRow() - 1, 9).getValues() : [];
}
/** Linha "dos verdadeiros: PF × PJ" nos relatórios de leads. */
function linhaPFPJ_(k) {
  return `<table width="100%" cellpadding="0" cellspacing="0" style="margin-top:12px;border-top:1px dashed #E5E7EB;padding-top:10px;"><tr>
    ${celula_(k.pf, 'PESSOA FÍSICA', '#2563EB')}${celula_(pct_(k.pf, k.ver), '% PF', '#6B7280')}${celula_(k.pj, '🏢 PESSOA JURÍDICA', '#7C3AED')}${celula_(pct_(k.pj, k.ver), '% PJ', '#6B7280')}</tr></table>`;
}
function celulasOrc_(O, ver) {
  if (O.temCot) return `${celula_(O.clientes, 'ORÇAMENTOS', '#7C3AED')}${celula_(O.estudos, 'ESTUDOS (SÓ COTAÇÃO)', '#B45309')}${celula_(ver ? pct_(O.cotados, ver) : '—', 'COTADOS / LEADS', '#7C3AED')}${celula_(O.assinados, 'ASSINADOS', '#059669')}`;
  return `${celula_(O.clientes, 'ORÇAMENTOS', '#7C3AED')}${celula_(ver ? pct_(O.clientes, ver) : '—', 'ORÇADOS / LEADS', '#7C3AED')}${celula_(O.assinados, 'ASSINADOS', '#059669')}${celula_(O.emitidos, 'EMITIDOS NO SISTEMA', '#6B7280')}`;
}
const NOTA_ORC = '📝 <b>Orçamentos</b> = clientes com orçamento no Assistente de Vendas no período. <b>Estudos</b> = clientes que só fizeram cotação (sem orçamento). Cada cliente conta uma vez só. <b>Cotados / leads</b> = (orçamentos + estudos) ÷ leads verdadeiros do mesmo período.';

/** Leads verdadeiros entre a e b ('yyyy-MM-dd'). */
function leadsVerdadeiros_(regs, a, b) {
  let n = 0;
  regs.forEach(r => { if (r[3] !== 'Verdadeiro') return; const d = Utilities.formatDate(new Date(r[1]), CFG.TZ, 'yyyy-MM-dd'); if (d >= a && d <= b) n++; });
  return n;
}
/**
 * Bloco "Orçamentos × entrada de leads" do relatório do funil.
 * periodos: [[rótulo, 'yyyy-MM-dd' início, 'yyyy-MM-dd' fim, subtítulo]]; listaDia: 'yyyy-MM-dd' para listar os orçamentos do dia (ou '').
 * Devolve null se o Assistente de Vendas não estiver configurado.
 */
function secaoOrcamentos_(periodos, listaDia) {
  const hist = linhasOrcHist_(); if (!hist) return null;
  const regs = lerRegistros_(SpreadsheetApp.getActive().getSheetByName(CFG.ABA_REG));
  const th = t => `<td align="center" bgcolor="#7C3AED" style="background-color:#7C3AED;padding:8px 6px;font-size:11px;color:#FFFFFF;font-weight:bold;">${t}</td>`;
  const td = (v, cor, sub) => `<td align="center" style="padding:9px 6px;border-bottom:1px solid #EEF2FF;font-size:15px;font-weight:bold;color:${cor};">${v}${sub ? `<br><span style="font-size:11px;font-weight:normal;color:#6B7280;">${sub}</span>` : ''}</td>`;
  const cotH = linhasCotHist_();
  const res = periodos.map(([rot, a, b, sub]) => ({ rot, sub, leads: leadsVerdadeiros_(regs, a, b), o: contarOrcamentos_(a, b, hist, cotH) }));
  const tabela = `<table width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #E9D5FF;">
    <tr>${th('PERÍODO')}${th('LEADS<br>RECEBIDOS')}${th('ORÇAMENTOS<br>(clientes)')}${th('ESTUDOS<br>(só cotação)')}${th('TOTAL<br>COTADOS')}${th('COTADOS /<br>LEADS')}${th('ASSINADOS')}</tr>
    ${res.map(x => `<tr><td style="padding:9px 8px;border-bottom:1px solid #EEF2FF;font-size:13px;color:#111;"><b>${x.rot}</b>${x.sub ? `<br><span style="color:#6B7280;font-size:11px;">${x.sub}</span>` : ''}</td>
      ${td(x.leads, CFG.AZUL)}${td(x.o.clientes, '#7C3AED')}${td(x.o.estudos, '#B45309')}${td(x.o.cotados, '#111')}${td(x.leads ? pct_(x.o.cotados, x.leads) : '—', '#7C3AED')}${td(x.o.assinados, '#059669')}</tr>`).join('')}
  </table>`;
  // orçamentos do dia: o válido de cada cliente, com a responsável
  let lista = '', doDia = [];
  if (listaDia) {
    const porCli = {};
    hist.forEach(r => { if (String(r[1]).slice(0, 10) !== listaDia) return; const k = String(r[2] || r[3]); (porCli[k] = porCli[k] || []).push(r); });
    const resp = {}, nomeReg = {}, mt = mapaTelDeal_();
    Object.keys(mt).forEach(k => { if (mt[k].vend) resp[k] = mt[k].vend; });
    try { const foto = {}; lerFotoFunil_().forEach(f => { foto[String(f[0])] = f; });
      Object.keys(mt).forEach(k => { const f = foto[mt[k].deal]; if (f) { resp[k] = String(f[4] || resp[k] || ''); nomeReg[k] = nomeLeadDeal_(String(f[1] || '')).split(' | ')[0]; } }); } catch (e) {}
    const canc = CFG.ASI_STATUS_CANCELADOS, ordem = CFG.ASI_ORDEM_STATUS;
    const rk = r => { const i = ordem.indexOf(Number(r[4])); return i < 0 ? 1 : i; };
    doDia = Object.keys(porCli).map(k => {
      const rs = porCli[k], val = rs.filter(r => canc.indexOf(Number(r[4])) < 0).sort((a, b) => rk(b) - rk(a) || String(b[1]).localeCompare(String(a[1])));
      const v = val[0] || rs[0];
      return { k, cliente: (rs.find(r => r[8]) || [])[8] || nomeReg[k] || '—', tel: v[3], status: (Number(v[4]) ? v[4] + ' – ' : '') + (v[5] || 'Sem status'), valor: Number(v[6]) || 0,
        resp: resp[k] || 'fora da planilha', qtd: rs.length, cancelado: !val.length, hora: String(v[1]).slice(11, 16) };
    });
    // estudos do dia: cotação sem orçamento (cliente que já tem orçamento no dia não repete)
    const jaOrc = {}; doDia.forEach(x => { jaOrc[x.k] = 1; });
    const porCot = {}; (cotH || []).forEach(r => { if (String(r[1]).slice(0, 10) !== listaDia) return; const k = String(r[2] || r[3]); if (k && !jaOrc[k]) (porCot[k] = porCot[k] || []).push(r); });
    Object.keys(porCot).forEach(k => { const rs = porCot[k], v = rs[rs.length - 1];
      doDia.push({ k, cliente: String(v[4] || '') || nomeReg[k] || '—', tel: /^\d+$/.test(String(v[3])) ? formatarTelefone_(String(v[3])) : v[3], status: 'Estudo (cotação, sem orçamento)', valor: 0, resp: resp[k] || 'fora da planilha', qtd: rs.length, cancelado: false, hora: String(v[1]).slice(11, 16), estudo: true }); });
    doDia.sort((a, b) => a.hora.localeCompare(b.hora));
    const thL = t => `<td bgcolor="#F5F3FF" style="background-color:#F5F3FF;padding:7px 6px;font-size:11px;color:#5B21B6;font-weight:bold;">${t}</td>`;
    const tdL = (t, extra) => `<td style="padding:8px 6px;border-bottom:1px solid #F3F4F6;font-size:12px;color:#111;${extra || ''}">${t}</td>`;
    lista = doDia.length ? `<div style="font-size:13px;font-weight:bold;color:#111;margin:16px 0 6px 0;">Orçamentos e estudos do dia (${doDia.length})</div>
      <table width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #E9D5FF;">
        <tr>${thL('HORA')}${thL('CLIENTE')}${thL('TELEFONE')}${thL('STATUS HAPVIDA')}${thL('VALOR')}${thL('RESPONSÁVEL')}</tr>
        ${doDia.map(x => `<tr>${tdL(x.hora)}${tdL(esc_(x.cliente) + (x.qtd > 1 ? ` <span style="color:#6B7280;">(${x.qtd} ${x.estudo ? 'cotações' : 'emitidos'})</span>` : ''))}${tdL(esc_(x.tel), 'white-space:nowrap;')}${tdL(esc_(x.status), x.cancelado ? 'color:#DC2626;' : x.estudo ? 'color:#B45309;' : '')}${tdL(x.valor ? brl_(x.valor) : '—', 'white-space:nowrap;color:#059669;font-weight:bold;')}${tdL(esc_(x.resp))}</tr>`).join('')}
      </table>` : destaque_('Nenhum orçamento ou estudo no dia.');
  }
  const html = `<div style="font-size:14px;font-weight:bold;color:#111;margin:24px 0 8px 0;">📝 Orçamentos e estudos × entrada de leads</div>
    ${tabela}
    <div style="font-size:11px;color:#6B7280;margin:6px 0 0 0;line-height:1.5;"><b>Orçamentos</b> = clientes com orçamento no Assistente de Vendas no período. <b>Estudos</b> = clientes que só fizeram cotação, sem orçamento no período. Cada cliente conta uma vez só (refeito não repete). <b>Total cotados</b> = orçamentos + estudos. Leads recebidos = leads verdadeiros (sem repetidos) do mesmo período.</div>
    ${lista}`;
  return { html, res, doDia };
}

function asiResumo_() {
  const p = PropertiesService.getScriptProperties();
  if (!p.getProperty('ASI_EMAIL')) return 'não configurado';
  const r = asiJson_(p.getProperty('ASI_RESUMO') || 'null');
  const base = r ? `${Utilities.formatDate(new Date(r.ts), CFG.TZ, 'dd/MM HH:mm')}: ${r.orcamentos} orçamentos, ${r.clientes} clientes, ${r.comLead} com lead · valores preenchidos: ${r.preenchidos} agora, ${r.totalPreenchidos} no total` : 'aguardando a primeira leitura';
  const campo = p.getProperty('PIPERUN_CAMPO_ONDE') ? '' : (p.getProperty('PIPERUN_CAMPO_ONDE_TS') ? ' · campo "Onde parou" não existe no PipeRun (crie em Configurações → Campos personalizados → Oportunidade)' : '');
  return base + campo + (p.getProperty('ASI_ERRO') ? ' · erro: ' + p.getProperty('ASI_ERRO').slice(0, 80) : '');
}

// ===================== PIPERUN CRM =====================

var __FETCHS = 0;   // chamadas externas nesta execução (para o teto diário da jornada)
function pr_(metodo, caminho, corpo) {
  __FETCHS++;
  const token = PropertiesService.getScriptProperties().getProperty('PIPERUN_TOKEN');
  if (!token) throw new Error('Token do PipeRun não configurado.');
  const opt = { method: metodo, muteHttpExceptions: true, headers: { token, Accept: 'application/json' } };
  if (corpo) { opt.contentType = 'application/json'; opt.payload = JSON.stringify(corpo); }
  const r = ufFetch_(CFG.PIPERUN_API + caminho, opt);
  const code = r.getResponseCode();
  const txt = r.getContentText();
  let j = null; try { j = txt ? JSON.parse(txt) : {}; } catch (e) {}
  if (code === 401 || code === 403) throw new Error(`PipeRun recusou o token (HTTP ${code}).`);
  if (code === 429) throw new Error('PipeRun pediu para desacelerar (HTTP 429); continua na próxima rodada.');
  if (code >= 400 || j === null) throw new Error(`PipeRun ${metodo.toUpperCase()} ${caminho.split('?')[0]} → HTTP ${code}: ${String(txt).slice(0, 200)}`);
  return j;
}
function prLista_(j) { return Array.isArray(j && j.data) ? j.data : (j && j.data && Array.isArray(j.data.data) ? j.data.data : []); }
function prId_(j) { return (j && j.data && (j.data.id || (j.data.data && j.data.data.id))) || (j && j.id) || ''; }
function semAcento_(t) { return String(t || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim(); }

/** Menu: token → funil → etapa → origem; casa vendedoras com usuários do PipeRun. */
function configurarPipeRun() {
  const ui = SpreadsheetApp.getUi();
  const props = PropertiesService.getScriptProperties();
  const r1 = ui.prompt('PipeRun (1/4)', 'Cole o token do PipeRun\n(PipeRun → Meus Dados, abaixo da sua foto):', ui.ButtonSet.OK_CANCEL);
  if (r1.getSelectedButton() !== ui.Button.OK || !r1.getResponseText().trim()) return;
  props.setProperty('PIPERUN_TOKEN', r1.getResponseText().trim());
  try {
    const funis = prLista_(pr_('get', '/pipelines?show=200'));
    if (!funis.length) throw new Error('Nenhum funil encontrado nessa conta.');
    const r2 = ui.prompt('PipeRun (2/4) — Funil', 'Digite o NÚMERO do funil onde os leads vão entrar:\n\n' + funis.map((f, i) => `${i + 1}. ${f.name}`).join('\n'), ui.ButtonSet.OK_CANCEL);
    const f = funis[Number(r2.getResponseText()) - 1];
    if (r2.getSelectedButton() !== ui.Button.OK || !f) return ui.alert('Configuração cancelada (número de funil inválido).');
    const etapas = prLista_(pr_('get', `/stages?show=200&pipeline_id=${f.id}`));
    if (!etapas.length) throw new Error('O funil escolhido não tem etapas.');
    // todos os leads entram na etapa "Novo lead"; só pergunta se o funil não tiver uma etapa com esse nome
    let e = etapas.find(x => semAcento_(x.name) === 'novo lead') || etapas.find(x => /novo\s*lead/.test(semAcento_(x.name)));
    if (!e) {
      const r3 = ui.prompt('PipeRun (3/4) — Etapa', `Funil: ${f.name}\nNão achei a etapa "Novo lead". Digite o NÚMERO da etapa de entrada:\n\n` + etapas.map((x, i) => `${i + 1}. ${x.name}`).join('\n'), ui.ButtonSet.OK_CANCEL);
      e = etapas[Number(r3.getResponseText()) - 1];
      if (r3.getSelectedButton() !== ui.Button.OK || !e) return ui.alert('Configuração cancelada (número de etapa inválido).');
    }
    // origem do lead: sempre "Hapvida" (acha a origem com esse nome; se não existir, tenta criar)
    let origem = null;
    try { origem = buscarOrigemHapvida_(); } catch (x) { /* avisado no status e na auditoria */ }
    // campo customizado "Projeto" da oportunidade (se a conta tiver): preenchido com "Hapvida"
    let campoProj = null, valorProj = CFG.PIPERUN_PROJETO;
    try {
      const campos = prLista_(pr_('get', '/customFields?show=200&belongs=1'));
      campoProj = campos.find(c => semAcento_(c.name) === 'projeto') || campos.find(c => /projeto/.test(semAcento_(c.name))) || null;
      if (campoProj) {
        const opcoes = campoProj.options || campoProj.values || campoProj.items || [];
        const op = Array.isArray(opcoes) && opcoes.find(o => semAcento_(o.name || o.value || o.label || o) === semAcento_(CFG.PIPERUN_PROJETO));
        if (op && typeof op === 'object' && op.id) valorProj = op.id;
      }
    } catch (x) { /* campo opcional */ }
    props.setProperties({
      PIPERUN_CAMPO_PROJETO: campoProj ? String(campoProj.id) : '', PIPERUN_CAMPO_PROJETO_VALOR: String(valorProj),
      PIPERUN_PIPELINE: String(f.id), PIPERUN_PIPELINE_NOME: f.name,
      PIPERUN_STAGE: String(e.id), PIPERUN_STAGE_NOME: e.name,
      PIPERUN_ORIGEM: origem ? String(origem.id) : '', PIPERUN_ORIGEM_NOME: origem ? origem.name : '',
      PIPERUN_ORIGEM_TS: String(Date.now()),
    });
    const mapa = mapearVendedoras_();
    const faltam = CFG.VENDEDORAS.filter(v => !mapa[v]);
    ui.alert('✅ PipeRun configurado!\n\n' +
      `Funil: ${f.name}\nEtapa: ${e.name}\nOrigem: ${origem ? origem.name : '❌ não encontrei/criei a origem "' + CFG.PIPERUN_PROJETO + '" — crie no PipeRun (Configurações → Origens) e rode de novo'}\n` +
      `Projeto: ${CFG.PIPERUN_PROJETO} (no título${campoProj ? ' e no campo "' + campoProj.name + '"' : ''})\n\n` +
      'Vendedoras → usuários do PipeRun:\n' + CFG.VENDEDORAS.map(v => `• ${v}: ${mapa[v] ? mapa[v].nome : '❌ não encontrada'}`).join('\n') +
      (faltam.length ? '\n\nQuem não foi encontrada continua funcionando na planilha, mas a oportunidade fica sem responsável no PipeRun.' : '') +
      '\n\nOs leads (inclusive os que já estão na planilha) começam a subir na próxima rodada, em até 5 min.');
  } catch (err) {
    ui.alert('❌ Não consegui configurar o PipeRun:\n\n' + err.message);
  }
}

/** Origem "Hapvida" no PipeRun: procura pelo nome; se não existir, tenta criar. Devolve {id, name} ou null. */
function buscarOrigemHapvida_() {
  const alvo = semAcento_(CFG.PIPERUN_PROJETO);
  const origens = prLista_(pr_('get', '/origins?show=500'));
  let o = origens.find(x => semAcento_(x.name) === alvo) || origens.find(x => semAcento_(x.name).split(/[^a-z0-9]+/).includes(alvo));
  if (!o) {
    try { const id = prId_(pr_('post', '/origins', { name: CFG.PIPERUN_PROJETO })); if (id) o = { id, name: CFG.PIPERUN_PROJETO }; } catch (e) {}
  }
  return o ? { id: o.id, name: o.name } : null;
}
/** Garante PIPERUN_ORIGEM = origem "Hapvida" (rechecado a cada 6h enquanto não achar, ou se a salva não for Hapvida). */
function garantirOrigemHapvida_(props) {
  const atual = props.getProperty('PIPERUN_ORIGEM'), nome = props.getProperty('PIPERUN_ORIGEM_NOME') || '';
  const ehHapvida = atual && semAcento_(nome).split(/[^a-z0-9]+/).includes(semAcento_(CFG.PIPERUN_PROJETO));
  if (ehHapvida) return Number(atual);
  if (Date.now() - Number(props.getProperty('PIPERUN_ORIGEM_TS') || 0) < 6 * 3600000 && props.getProperty('PIPERUN_ORIGEM_TS_OK') === '0') return 0;
  let o = null; try { o = buscarOrigemHapvida_(); } catch (e) {}
  props.setProperties({ PIPERUN_ORIGEM: o ? String(o.id) : '', PIPERUN_ORIGEM_NOME: o ? o.name : '',
    PIPERUN_ORIGEM_TS: String(Date.now()), PIPERUN_ORIGEM_TS_OK: o ? '1' : '0' });
  return o ? Number(o.id) : 0;
}

/** Casa cada vendedora da planilha com um usuário ativo do PipeRun pelo primeiro nome. */
function mapearVendedoras_() {
  const usuarios = prLista_(pr_('get', '/users?show=200&active=active'));
  let antes = {}; try { antes = JSON.parse(PropertiesService.getScriptProperties().getProperty('PIPERUN_VENDEDORAS') || '{}'); } catch (e) {}
  const mapa = {};
  CFG.VENDEDORAS.forEach(v => {
    const alvo = semAcento_(v);
    let achados = usuarios.filter(u => semAcento_(u.name) === alvo);                                   // nome completo idêntico
    if (achados.length !== 1) {
      const w = alvo.split(/\s+/), prim = usuarios.filter(u => semAcento_(u.name).split(/\s+/)[0] === w[0]);   // primeiro nome
      achados = prim.length === 1 ? prim : prim.filter(u => semAcento_(u.name).split(/\s+/).slice(1).some(x => w.slice(1).indexOf(x) >= 0));   // homônimas: + um sobrenome igual
      if (achados.length > 1) { const dois = achados.filter(u => { const x = semAcento_(u.name).split(/\s+/); return x.slice(1).filter(y => w.slice(1).indexOf(y) >= 0).length >= 2; }); if (dois.length === 1) achados = dois; }
    }
    if (achados.length === 1) mapa[v] = { id: achados[0].id, nome: achados[0].name };
    else if (antes[v] && usuarios.some(u => String(u.id) === String(antes[v].id))) mapa[v] = antes[v];   // v207: resposta incompleta/ambígua não apaga quem já estava mapeada
  });
  PropertiesService.getScriptProperties().setProperty('PIPERUN_VENDEDORAS', JSON.stringify(mapa));
  return mapa;
}

/**
 * Confere no próprio PipeRun, oportunidade por oportunidade, se está com a origem Hapvida
 * e com a responsável igual à da planilha. Se corrigir=true, aplica a origem nas que estiverem sem.
 */
function conferirPipeRun_(corrigir, segMax, retomar) {
  const props = PropertiesService.getScriptProperties();
  const cur = retomar ? asiJson_(props.getProperty('PIPERUN_CONF_CURSOR') || 'null') : null;
  if (retomar && !cur) return null;
  const token = props.getProperty('PIPERUN_TOKEN');
  const origem = Number(props.getProperty('PIPERUN_ORIGEM') || 0);
  const reg = SpreadsheetApp.getActive().getSheetByName(CFG.ABA_REG);
  const out = { total: 0, conferidas: 0, comOrigem: 0, semOrigem: [], corrigidas: 0, donoDiferente: [], naoEncontradas: [], naoConferidas: [], incompleta: false };
  if (!token || !reg) return out;
  let mapaV = {}; try { mapaV = JSON.parse(props.getProperty('PIPERUN_VENDEDORAS') || '{}'); } catch (e) {}
  const nomePorUser = {}; Object.keys(mapaV).forEach(v => { nomePorUser[String(mapaV[v].id)] = v; });
  const planilha = leadsDaPlanilha_();
  const regs = lerRegistros_(reg).filter(r => r[3] === 'Verdadeiro' && r[7]);
  out.total = regs.length;
  // continua de onde a conferência anterior parou (o tempo acaba antes de ler todos os cards)
  let i0 = 0;
  if (cur) { i0 = cur.idx || 0; ['conferidas', 'comOrigem', 'corrigidas'].forEach(k => { out[k] = cur[k] || 0; }); ['semOrigem', 'donoDiferente', 'naoEncontradas', 'naoConferidas'].forEach(k => { out[k] = cur[k] || []; }); }
  const inicio = Date.now();
  const headers = { token, Accept: 'application/json' };
  const LOTE = 10;                                       // devagar: o PipeRun limita chamadas por minuto
  let i = i0;
  for (i = i0; i < regs.length; i += LOTE) {
    if ((Date.now() - inicio) / 1000 > (segMax || 200)) { out.incompleta = true; break; }
    const lote = regs.slice(i, i + LOTE);
    let resps = ufFetchAll_(lote.map(r => ({ url: CFG.PIPERUN_API + '/deals/' + r[7], method: 'get', muteHttpExceptions: true, headers })));
    // 429 (muitas chamadas): espera e tenta de novo só as que falharam
    const temporario = c => c === 429 || c >= 500;
    for (let t = 0; t < 4 && resps.some(x => temporario(x.getResponseCode())); t++) {
      Utilities.sleep([5000, 10000, 20000, 30000][t]);
      const idx = resps.map((x, k) => temporario(x.getResponseCode()) ? k : -1).filter(k => k >= 0);
      const novas = ufFetchAll_(idx.map(k => ({ url: CFG.PIPERUN_API + '/deals/' + lote[k][7], method: 'get', muteHttpExceptions: true, headers })));
      idx.forEach((k, n) => { resps[k] = novas[n]; });
    }
    const corrigir_ = [];
    resps.forEach((x, k) => {
      const r = lote[k], code = x.getResponseCode();
      if (code === 401 || code === 403) throw new Error(`PipeRun recusou o token (HTTP ${code}).`);
      let j = null; try { j = JSON.parse(x.getContentText()); } catch (e) {}
      const d = j && (j.data && (j.data.data || j.data)) || null;
      if (code === 404) { out.naoEncontradas.push(String(r[7])); return; }
      if (!d || !d.id) { out.naoConferidas.push(String(r[7]) + ' (HTTP ' + code + ')'); return; }
      out.conferidas++;
      const orig = Number(d.origin_id || (d.origin && d.origin.id) || 0);
      if (origem && orig === origem) out.comOrigem++;
      else { out.semOrigem.push(String(r[7])); if (corrigir && origem) corrigir_.push(r[7]); }
      const L = planilha[String(r[0])];
      const dono = String(d.owner_id || (d.owner && d.owner.id) || '');
      if (L && L.vendedora && mapaV[L.vendedora] && dono !== String(mapaV[L.vendedora].id))
        out.donoDiferente.push(`${L.nome || r[0]} (planilha: ${L.vendedora}; PipeRun: ${nomePorUser[dono] || 'outro usuário'})`);
    });
    if (corrigir_.length) {
      const pr = ufFetchAll_(corrigir_.map(id => ({ url: CFG.PIPERUN_API + '/deals/' + id, method: 'put', muteHttpExceptions: true, headers,
        contentType: 'application/json', payload: JSON.stringify({ origin_id: origem }) })));
      out.corrigidas += pr.filter(x => x.getResponseCode() < 300).length;
    }
    if (i + LOTE < regs.length) Utilities.sleep(2000);
  }
  if (out.incompleta) {
    const corta = a => a.slice(-40);
    props.setProperty('PIPERUN_CONF_CURSOR', JSON.stringify({ idx: i, ts: Date.now(), conferidas: out.conferidas, comOrigem: out.comOrigem, corrigidas: out.corrigidas,
      semOrigem: corta(out.semOrigem), donoDiferente: corta(out.donoDiferente).map(x => String(x).slice(0, 120)), naoEncontradas: corta(out.naoEncontradas), naoConferidas: corta(out.naoConferidas) }));
  } else props.deleteProperty('PIPERUN_CONF_CURSOR');
  props.setProperty('PIPERUN_CONFERENCIA', JSON.stringify({ ts: Date.now(), total: out.total, conferidas: out.conferidas, comOrigem: out.comOrigem + out.corrigidas,
    semOrigem: out.semOrigem.length - out.corrigidas, dono: out.donoDiferente.length, naoEncontradas: out.naoEncontradas.length, naoConferidas: out.naoConferidas.length, exNaoEnc: out.naoEncontradas.slice(0, 5), exNaoConf: out.naoConferidas.slice(0, 3), incompleta: out.incompleta }));
  return out;
}

function conferirPipeRunMenu() {
  const ui = SpreadsheetApp.getUi();
  const p = PropertiesService.getScriptProperties();
  if (!p.getProperty('PIPERUN_TOKEN')) return ui.alert('PipeRun ainda não configurado: ⚙️ Leads GNDI → PipeRun: configurar.');
  try {
    garantirOrigemHapvida_(p);
    const c = conferirPipeRun_(true, 280);
    const ok = c.conferidas === c.total && !c.naoEncontradas.length && !c.naoConferidas.length && c.semOrigem.length === c.corrigidas && !c.donoDiferente.length && !c.incompleta;
    ui.alert((ok ? '✅ Tudo certo no PipeRun.' : '⚠️ Conferência do PipeRun') + '\n\n' +
      `Oportunidades conferidas no PipeRun: ${c.conferidas} de ${c.total}\n` +
      `Com origem "${p.getProperty('PIPERUN_ORIGEM_NOME') || CFG.PIPERUN_PROJETO}": ${c.comOrigem}` +
      (c.semOrigem.length ? `\nEstavam sem a origem: ${c.semOrigem.length} → corrigidas agora: ${c.corrigidas}` : '') +
      `\nResponsável igual à planilha: ${c.conferidas - c.donoDiferente.length} de ${c.conferidas}` +
      (c.donoDiferente.length ? '\n\nResponsável diferente (alguém trocou no PipeRun ou na planilha):\n• ' + c.donoDiferente.slice(0, 10).join('\n• ') + (c.donoDiferente.length > 10 ? `\n… e mais ${c.donoDiferente.length - 10}` : '') : '') +
      (c.naoEncontradas.length ? `\n\nNão encontradas no PipeRun (apagadas lá?): ${c.naoEncontradas.length} — IDs ${c.naoEncontradas.slice(0, 10).join(', ')}` : '') +
      (c.naoConferidas.length ? `\n\nNão deu para conferir agora (PipeRun ocupado): ${c.naoConferidas.length} — rode de novo daqui a alguns minutos.` : '') +
      (c.incompleta ? '\n\nA conferência passou do tempo e parou no meio; rode de novo para continuar.' : ''));
  } catch (e) { ui.alert('❌ ' + e.message); }
}

function testarPipeRunMenu() {
  const ui = SpreadsheetApp.getUi();
  const p = PropertiesService.getScriptProperties();
  if (!p.getProperty('PIPERUN_TOKEN')) return ui.alert('PipeRun ainda não configurado: ⚙️ Leads GNDI → PipeRun: configurar.');
  try {
    pr_('get', '/me');
    p.setProperty('PIPERUN_ORIGEM_TS', '0'); garantirOrigemHapvida_(p);   // reconsulta na hora
    const mapa = mapearVendedoras_();
    const pend = pipeRunPendentes_();
    ui.alert('✅ PipeRun conectado.\n\n' +
      `Funil: ${p.getProperty('PIPERUN_PIPELINE_NOME')} → ${p.getProperty('PIPERUN_STAGE_NOME')}\n` +
      `Origem: ${p.getProperty('PIPERUN_ORIGEM_NOME') || '❌ nenhuma (crie a origem "' + CFG.PIPERUN_PROJETO + '" no PipeRun)'}\n` +
      `Leads já enviados: ${pend.enviados}\nAguardando envio: ${pend.leads}\n\n` +
      'Vendedoras:\n' + CFG.VENDEDORAS.map(v => `• ${v}: ${mapa[v] ? mapa[v].nome : '❌ não encontrada no PipeRun'}`).join('\n') +
      (p.getProperty('PIPERUN_ERRO') ? '\n\n⚠️ Último erro: ' + p.getProperty('PIPERUN_ERRO') : ''));
  } catch (e) { ui.alert('❌ ' + e.message); }
}

/** Leads da planilha (por ID) com os dados e a vendedora escolhida. */
function leadsDaPlanilha_() {
  const porId = {};
  abasMes_().forEach(aba => {
    const mapa = mapaColunas_(aba); const ult = aba.getLastRow();
    if (ult < 2 || !mapa['ID']) return;
    const vals = aba.getRange(2, 1, ult - 1, mapa._larg).getValues();
    vals.forEach(r => {
      const id = String(r[mapa['ID'] - 1] || ''); if (!id) return;
      if (porId[id]) { porId[id].dup = (porId[id].dup || 1) + 1; return; }   // v104: linha repetida não sobrescreve a original
      const g = n => (mapa[n] ? r[mapa[n] - 1] : '');
      porId[id] = { nome: g('Nome'), tel: soNumeros_(g('Telefone')), telFmt: g('Telefone'), email: g('E-mail'),
        recebido: g('Recebido em'), temperatura: g('Temperatura'), vendedora: nomeVendedora_(g('Vendedora')),
        cidade: [g('Cidade'), g('UF')].filter(Boolean).join('/'), obs: g('Observações'), pj: ehPJ_(g('Contratação')),
        ficha: Object.keys(mapa).filter(k => k !== '_larg' && FICHA_FORA.indexOf(k) < 0).sort((x, y) => mapa[x] - mapa[y])
          .map(k => [k, r[mapa[k] - 1]]).filter(([, v]) => v !== '' && v != null && String(v).trim() !== '') };
    });
  });
  return porId;
}

function pipeRunPendentes_() {
  const reg = SpreadsheetApp.getActive().getSheetByName(CFG.ABA_REG);
  const out = { leads: 0, enviados: 0, maisAntigoMin: 0, semVendedoraMapeada: [] };
  if (!reg) return out;
  const agora = Date.now();
  let naPlanilha = null; try { naPlanilha = leadsDaPlanilha_(); } catch (e) {}
  lerRegistros_(reg).forEach(r => {
    if (r[3] !== 'Verdadeiro') return;
    if (!r[7] && naPlanilha && !naPlanilha[String(r[0])]) return;   // linha que não está na planilha não é enviada nem cobrada
    if (r[7]) out.enviados++;
    else { out.leads++; out.maisAntigoMin = Math.max(out.maisAntigoMin, (agora - new Date(r[1]).getTime()) / 60000); }
  });
  let mapa = {}; try { mapa = JSON.parse(PropertiesService.getScriptProperties().getProperty('PIPERUN_VENDEDORAS') || '{}'); } catch (e) {}
  if (PropertiesService.getScriptProperties().getProperty('PIPERUN_TOKEN')) out.semVendedoraMapeada = CFG.VENDEDORAS.filter(v => !mapa[v]);
  return out;
}
function pipeRunResumo_() {
  const p = PropertiesService.getScriptProperties();
  if (!p.getProperty('PIPERUN_TOKEN')) return 'não configurado';
  const x = pipeRunPendentes_();
  const orig = p.getProperty('PIPERUN_ORIGEM') ? 'origem ' + p.getProperty('PIPERUN_ORIGEM_NOME') + (p.getProperty('PIPERUN_ORIGEM_APLICADA') === p.getProperty('PIPERUN_ORIGEM') ? ' em todos' : ' (aplicando nos antigos)') : 'SEM origem Hapvida';
  let conf = '';
  try { const c = JSON.parse(p.getProperty('PIPERUN_CONFERENCIA') || 'null');
    if (c) conf = ` · conferido no PipeRun ${Utilities.formatDate(new Date(c.ts), CFG.TZ, 'dd/MM HH:mm')}: ${c.comOrigem}/${c.total} com origem` + (c.dono ? `, ${c.dono} c/ responsável diferente` : '') + (c.naoEncontradas ? `, ${c.naoEncontradas} excluídas no PipeRun (ex.: ${(c.exNaoEnc || []).join(', ')})` : '') + (c.naoConferidas ? `, ${c.naoConferidas} não conferidas (${(c.exNaoConf || []).join(', ')})` : '') + (c.incompleta ? ', conferência incompleta' : ''); } catch (e) {}
  return `${x.enviados} enviados, ${x.leads} aguardando · ${orig}${conf}` + (p.getProperty('PIPERUN_SEM_DONO') ? ' · ⚠️ ' + p.getProperty('PIPERUN_SEM_DONO') : '') + (p.getProperty('PIPERUN_ERRO') ? ' · erro: ' + p.getProperty('PIPERUN_ERRO').slice(0, 80) : '');
}

/**
 * A cada rodada: (1) envia ao PipeRun os leads verdadeiros que ainda não estão lá (pessoa + oportunidade),
 * mais antigos primeiro; (2) atualiza o responsável quando a Vendedora muda na planilha.
 * IDs criados ficam em _registros (colunas G–I): nada é enviado duas vezes.
 */
const FICHA_MARCA = '📋 Ficha do lead (Planium)';
const ABORD_INI_MARCA = '💬 Primeiro contato — abordagem sugerida (reserva)';
const FICHA_FORA = ['ID', 'Vendedora'];
/** Nota com tudo o que o lead trouxe (todas as colunas preenchidas da planilha, inclusive as novas). */
function notaLead_(L) {
  const fv = v => v instanceof Date ? Utilities.formatDate(v, CFG.TZ, 'dd/MM/yyyy HH:mm') : esc_(String(v)).replace(/\n/g, '<br>');
  return `<b>${FICHA_MARCA}</b><br>` + (L.pj ? '<b>🏢 PESSOA JURÍDICA (PJ)</b><br>' : '') + (L.ficha || []).map(([k, v]) => `<b>${esc_(k)}:</b> ${fv(v)}`).join('<br>');
}
function postarFicha_(dealId, L, comAbordagem) { pr_('post', '/notes', { deal_id: Number(dealId), text: (comAbordagem ? abordagemInicial_(L) + '<br><br>' : '') + notaLead_(L) }); }
/** v113: abordagem pronta JÁ na criação do card (sem esperar o ASI). Usa só os dados do lead; a jornada do ASI atualiza depois. */
function abordagemInicial_(L, vendNome) {
  const vend = String(vendNome || L.vendedora || '').split(' ')[0];
  const cli = String(L.nome || '').trim().split(' ')[0];
  const cidade = String(L.cidade || '').split('/')[0];
  const r = msgPlanium_(L, { vend, repetido: !!(L && L.repetido) }), msg = r.msg;
  return `<b>${ABORD_INI_MARCA}</b><br>Reserva: o ASI ainda não respondeu sobre este cliente. Mande assim que pegar o lead; quando a consulta do ASI chegar, a abordagem certa (onde ele parou) aparece aqui no card.<br><b>Cenário:</b> ${r.c} — ${CENARIO_NOME[r.c]}<br><br><b>Mensagem para enviar:</b><br>${esc_(msg).replace(/\n/g, '<br>')}`;
}

/** Menu: coloca a ficha do lead também nos cards criados antes desta versão. */
function fichasAntigasMenu() {
  const ui = SpreadsheetApp.getUi();
  const props = PropertiesService.getScriptProperties();
  const reg = SpreadsheetApp.getActive().getSheetByName(CFG.ABA_REG);
  const n = reg && reg.getLastRow() > 1 ? reg.getRange(2, 12, reg.getLastRow() - 1, 1).getValues().filter(r => r[0] === 'antigo').length : 0;
  if (!n) return ui.alert('Todos os cards já têm a ficha do lead.');
  const r = ui.alert('Ficha do lead nos cards antigos', `${n} card(s) foram criados antes da ficha automática.\n\nColocar a ficha (uma nota com todos os dados do lead) em todos eles? Nada do que a vendedora preencheu é alterado.\nVai em lotes de ${CFG.PIPERUN_MAX_POR_RODADA} a cada 5 min.`, ui.ButtonSet.YES_NO);
  if (r !== ui.Button.YES) return;
  props.setProperty('PIPERUN_FICHAS_ANTIGAS', '1');
  ui.alert(`✅ Combinado: ${n} card(s) recebem a ficha nas próximas rodadas.`);
}

/** Chave das propriedades do funil de uma unidade ('' = funil principal). */
function chaveFunil_(u) { return u && u.funil ? semAcento_(u.nome).replace(/[^a-z0-9]/g, '').toUpperCase() : ''; }
/**
 * Funil + etapa de entrada da unidade no PipeRun. Unidade com funil próprio (ex.: Consolação): acha sozinho o funil
 * cujo nome contém u.funil (ou o escolhido no menu) e a etapa "Novo lead" (ou a 1ª). Sem achar: funil principal.
 */
function funilUnidade_(props, u) {
  const principal = { pipeline: Number(props.getProperty('PIPERUN_PIPELINE')), stage: Number(props.getProperty('PIPERUN_STAGE')), proprio: false };
  const k = chaveFunil_(u); if (!k) return principal;
  let p = Number(props.getProperty('PIPERUN_PIPELINE_' + k) || 0), st = Number(props.getProperty('PIPERUN_STAGE_' + k) || 0);
  if ((!p || !st) && Date.now() - Number(props.getProperty('PIPERUN_FUNIL_TS_' + k) || 0) > 30 * 60000) {
    props.setProperty('PIPERUN_FUNIL_TS_' + k, String(Date.now()));
    try {
      const funis = prLista_(pr_('get', '/pipelines?show=200'));
      const f = (p && funis.find(x => Number(x.id) === p)) || funis.find(x => new RegExp(u.funil).test(semAcento_(x.name)) && String(x.id) !== String(principal.pipeline));
      if (f) {
        const ets = prLista_(pr_('get', `/stages?show=200&pipeline_id=${f.id}`));
        const e = ets.find(x => semAcento_(x.name) === 'novo lead') || ets.find(x => /novo\s*lead/.test(semAcento_(x.name)))
          || ets.slice().sort((a, b) => Number(a.order || 0) - Number(b.order || 0))[0];
        if (e) { p = Number(f.id); st = Number(e.id);
          props.setProperties({ ['PIPERUN_PIPELINE_' + k]: String(p), ['PIPERUN_PIPELINE_NOME_' + k]: String(f.name || ''), ['PIPERUN_STAGE_' + k]: String(st), ['PIPERUN_STAGE_NOME_' + k]: String(e.name || '') });
          props.deleteProperty('FUNIL_ETAPAS'); }
      }
    } catch (e) { Logger.log('Funil ' + u.nome + ': ' + e); }
  }
  return p && st ? { pipeline: p, stage: st, proprio: true } : principal;
}
/** Cards nossos que estão em funil de equipe (id → funil). */
// v128: cards que estão nos funis das equipes — numa aba oculta (a propriedade tem limite de 9 KB e a troca de equipe passa de mil cards)
var __DX = null;
function abaDealsExtra_() { return abaOculta_('_deals_extra', ['Oportunidade', 'Funil']); }
function dealsExtra_(props) {
  if (__DX) return Object.assign({}, __DX);
  const m = {}; let velho = null; try { velho = JSON.parse(props.getProperty('DEALS_EXTRA') || 'null'); } catch (e) {}
  try { const a = abaDealsExtra_(), n = a.getLastRow(); if (n > 1) a.getRange(2, 1, n - 1, 2).getValues().forEach(r => { if (r[0] !== '' && r[0] != null) m[String(r[0])] = String(r[1]); }); } catch (e) { Logger.log('DEALS_EXTRA (aba): ' + e); }
  if (velho && typeof velho === 'object') { Object.keys(velho).forEach(k => { if (!(k in m)) m[k] = String(velho[k]); }); __DX = m; salvarDealsExtra_(props, m); try { props.deleteProperty('DEALS_EXTRA'); } catch (e) {} }
  __DX = m; return Object.assign({}, m);
}
function salvarDealsExtra_(props, m) {
  __DX = Object.assign({}, m);
  try { const a = abaDealsExtra_(), n = a.getLastRow(), linhas = Object.keys(m).map(k => [k, m[k]]);
    if (n > 1) a.getRange(2, 1, n - 1, 2).clearContent();
    if (linhas.length) { garantirLinhas_(a, linhas.length + 1); a.getRange(2, 1, linhas.length, 2).setNumberFormat('@').setValues(linhas); } } catch (e) { Logger.log('DEALS_EXTRA: ' + e); }
}
function marcarDealExtra_(props, id, pipeline) { const m = dealsExtra_(props); m[String(id)] = String(pipeline); salvarDealsExtra_(props, m); }
/** Funis extras (de unidade) já encontrados: [{u, pipeline}] — o monitor do funil lê todos. */
function funisExtras_(props) {
  const principal = String(props.getProperty('PIPERUN_PIPELINE') || '');
  return (CFG.UNIDADES || []).filter(u => chaveFunil_(u)).map(u => ({ u, pipeline: String(props.getProperty('PIPERUN_PIPELINE_' + chaveFunil_(u)) || '') }))
    .filter(x => x.pipeline && x.pipeline !== principal);
}

function sincronizarPipeRun_() {
  const props = PropertiesService.getScriptProperties();
  if (!props.getProperty('PIPERUN_TOKEN') || !props.getProperty('PIPERUN_STAGE')) return;
  const reg = SpreadsheetApp.getActive().getSheetByName(CFG.ABA_REG);
  if (!reg) return;
  const inicio = Date.now();
  const tempoOk = () => (Date.now() - inicio) / 1000 < CFG.PIPERUN_TEMPO_MAX_SEG;
  let mapaV = {}; try { mapaV = JSON.parse(props.getProperty('PIPERUN_VENDEDORAS') || '{}'); } catch (e) {}
  const faltaMapa = CFG.VENDEDORAS.some(v => !mapaV[v]) && Date.now() - Number(props.getProperty('PIPERUN_MAPA_TS') || 0) > 15 * 60000;   // vendedora nova: tenta a cada 15 min
  if (faltaMapa || Date.now() - Number(props.getProperty('PIPERUN_MAPA_TS') || 0) > 6 * 3600000) {   // reconsulta usuários a cada 6h
    try { mapaV = mapearVendedoras_(); props.setProperty('PIPERUN_MAPA_TS', String(Date.now())); } catch (e) {}
  }
  const regs = lerRegistros_(reg);
  const planilha = leadsDaPlanilha_();
  // coluna L do _registros: 'ok' = card com a ficha do lead; 'antigo' = criado antes da ficha automática
  if (reg.getMaxColumns() < 12) reg.insertColumnsAfter(reg.getMaxColumns(), 12 - reg.getMaxColumns());
  const colL = regs.length ? reg.getRange(2, 12, regs.length, 1).getValues().map(x => String(x[0] || '')) : [];
  if (props.getProperty('FICHA_V1') !== '1') {
    reg.getRange(1, 12).setValue('PipeRun ficha');
    if (regs.length) { regs.forEach((r, i) => { if (r[7] && !colL[i]) colL[i] = 'antigo'; }); reg.getRange(2, 12, regs.length, 1).setValues(colL.map(v => [v])); }
    props.setProperty('FICHA_V1', '1');
  }
  const fichas = {}; colL.forEach((v, i) => { fichas[i + 2] = v; });
  const pipeline = Number(props.getProperty('PIPERUN_PIPELINE')), stage = Number(props.getProperty('PIPERUN_STAGE'));
  const origem = garantirOrigemHapvida_(props);
  const tempMap = { 'lead quente': 2, 'lead morno': 3, 'lead frio': 4 };
  const dataPR = d => d instanceof Date ? Utilities.formatDate(d, CFG.TZ, 'yyyy-MM-dd HH:mm:ss') : '';

  // (1) envio — mais antigos primeiro
  const fila = regs.map((r, i) => ({ r, linha: i + 2 })).filter(x => x.r[3] === 'Verdadeiro' && !x.r[7])
    .sort((a, b) => new Date(a.r[1]) - new Date(b.r[1]));
  let enviados = 0, remap = false; const semDono = [];
  for (const x of fila) {
    if (enviados >= CFG.PIPERUN_MAX_POR_RODADA || !tempoOk()) break;
    const id = String(x.r[0]);
    const L = planilha[id];
    if (!L) continue;                                     // linha apagada da planilha: não envia
    // v104: mesmo ID já tem card em outra linha do _registros → não cria um segundo card
    if (regs.some((o, k) => k !== x.linha - 2 && String(o[0]) === id && o[7])) {
      reg.getRange(x.linha, 4, 1, 2).setValues([['Repetido', 'duplicado']]); x.r[3] = 'Repetido'; continue;
    }
    // v207 (Kalyl 21/11): card NUNCA nasce sem responsável. Em 19/11 dois cards (Mikaelly e Matheus) nasceram sem dono porque, naquela hora,
    // a automação não achou a vendedora (Victor/Vitor) no mapa de usuários do PipeRun. Agora: reconsulta os usuários na hora; se ainda não achar, espera e tenta na próxima rodada.
    if (!(L.vendedora && mapaV[L.vendedora])) {
      if (L.vendedora && !remap) { remap = true; try { mapaV = mapearVendedoras_(); props.setProperty('PIPERUN_MAPA_TS', String(Date.now())); } catch (e) {} }
      if (!(L.vendedora && mapaV[L.vendedora])) { semDono.push(`${primeiroNome_(L.nome || '') || id} → ${L.vendedora || 'sem vendedora na planilha'}`); continue; }
    }
    let pessoa = x.r[6];
    if (!pessoa) {
      const corpo = { name: L.nome || 'Lead sem nome' };
      if (L.tel) corpo.contactPhones = [L.tel];
      if (L.email) corpo.contactEmails = [String(L.email).trim()];
      pessoa = prId_(pr_('post', '/persons', corpo));
      if (!pessoa) throw new Error('PipeRun não devolveu o ID da pessoa criada.');
      reg.getRange(x.linha, 7).setValue(pessoa);          // grava já: se a oportunidade falhar, não duplica a pessoa
    }
    const fu = funilUnidade_(props, unidadeDe_(L.vendedora));   // card da Consolação nasce no funil da Consolação
    const deal = {
      pipeline_id: fu.pipeline || pipeline, stage_id: fu.stage || stage, person_id: Number(pessoa),
      title: `${CFG.PIPERUN_PROJETO}${L.pj ? ' PJ' : ''} | ${L.nome || 'Lead'} | ${L.telFmt || 'Lead #' + id}`,   // título único (o PipeRun usa o título contra duplicidade)
      reference: 'planium-' + id,
    };
    if (origem) deal.origin_id = origem;
    const campoProj = props.getProperty('PIPERUN_CAMPO_PROJETO');
    if (campoProj) deal.custom_fields = [{ id: Number(campoProj), value: props.getProperty('PIPERUN_CAMPO_PROJETO_VALOR') || CFG.PIPERUN_PROJETO }];
    if (tempMap[semAcento_(L.temperatura)]) deal.temperature = tempMap[semAcento_(L.temperatura)];
    if (L.recebido instanceof Date) deal.created_at = dataPR(L.recebido);
    const dono = L.vendedora && mapaV[L.vendedora];
    if (dono) deal.owner_id = Number(dono.id);
    const dealId = prId_(pr_('post', '/deals', deal));
    if (!dealId) throw new Error('PipeRun não devolveu o ID da oportunidade criada.');
    if (fu.proprio) marcarDealExtra_(props, dealId, fu.pipeline);
    reg.getRange(x.linha, 8, 1, 2).setValues([[dealId, dono ? L.vendedora : '']]);
    x.r[7] = dealId; x.r[8] = dono ? L.vendedora : '';
    if (L.pj) try { reg.getRange(x.linha, 13).setValue('ok'); } catch (e) {}
    try { postarFicha_(dealId, L); reg.getRange(x.linha, 12).setValue('ok'); fichas[x.linha] = 'ok'; } catch (e) { Logger.log('Ficha: ' + e); }   // falhou: tenta de novo abaixo
    enviados++;
  }

  // (1b) ficha do lead: cards novos sem a nota (falha anterior) e, se pedido no menu, os antigos
  const antigas = props.getProperty('PIPERUN_FICHAS_ANTIGAS') === '1';
  let fichasFeitas = 0, restamAntigas = 0, fichaErro = null;
  regs.forEach((r, i) => {
    const f = fichas[i + 2];
    if (r[3] !== 'Verdadeiro' || !r[7] || f === 'ok' || (f === 'antigo' && !antigas)) return;
    if (f === 'antigo') restamAntigas++;
    if (fichasFeitas >= CFG.PIPERUN_MAX_POR_RODADA || !tempoOk()) return;
    const L = planilha[String(r[0])]; if (!L) return;
    if (fichaErro) return;
    try { postarFicha_(r[7], L); reg.getRange(i + 2, 12).setValue('ok'); fichasFeitas++; if (f === 'antigo') restamAntigas--; }
    catch (e) { fichaErro = e; Logger.log('Ficha: ' + e); }   // tenta na próxima rodada
  });
  if (antigas && !restamAntigas && !fichaErro) props.deleteProperty('PIPERUN_FICHAS_ANTIGAS');
  if (semDono.length) props.setProperty('PIPERUN_SEM_DONO', `${Utilities.formatDate(new Date(), CFG.TZ, 'dd/MM HH:mm')}: ${semDono.length} lead(s) esperando a vendedora ser achada no PipeRun (card só nasce com dono): ${semDono.slice(0, 5).join(', ')}`);
  else props.deleteProperty('PIPERUN_SEM_DONO');

  // (1c) lead PJ: título "Hapvida PJ | …" também nos cards já existentes (coluna M do _registros = 'ok')
  try {
    if (reg.getMaxColumns() < 13) reg.insertColumnsAfter(reg.getMaxColumns(), 13 - reg.getMaxColumns());
    const colM = regs.length ? reg.getRange(2, 13, regs.length, 1).getValues() : [];
    if (String(reg.getRange(1, 13).getValue()) !== 'PipeRun PJ') reg.getRange(1, 13).setValue('PipeRun PJ');
    let feitosPJ = 0;
    if (!props.getProperty('PJ_DESDE')) props.setProperty('PJ_DESDE', String(Date.now()));   // separação PJ só daqui para frente
    const pjDesde = Number(props.getProperty('PJ_DESDE'));
    regs.forEach((r, i) => {
      if (r[3] !== 'Verdadeiro' || !r[7] || String(colM[i][0]) === 'ok' || feitosPJ >= CFG.PIPERUN_MAX_POR_RODADA || !tempoOk()) return;
      if (!(new Date(r[1]).getTime() >= pjDesde)) return;   // card antigo: fica como está
      const L = planilha[String(r[0])]; if (!L || !L.pj) return;
      pr_('put', '/deals/' + r[7], { title: `${CFG.PIPERUN_PROJETO} PJ | ${L.nome || 'Lead'} | ${L.telFmt || 'Lead #' + r[0]}` });
      reg.getRange(i + 2, 13).setValue('ok'); feitosPJ++;
    });
  } catch (e) { Logger.log('Título PJ: ' + e); }

  // (2) responsável: Vendedora mudou na planilha → atualiza o dono no PipeRun
  // v104: lead com linha/registro repetido NUNCA troca dono (foi isso que passou o card do Victor para a Kevelin em 06/11)
  const vezesReg = {}; regs.forEach(r => { if (r[3] === 'Verdadeiro') vezesReg[String(r[0])] = (vezesReg[String(r[0])] || 0) + 1; });
  regs.forEach((r, i) => {
    if (!tempoOk() || r[3] !== 'Verdadeiro' || !r[7]) return;
    const L = planilha[String(r[0])];
    if (CFG.SINCRONIZAR_DONO !== true) return;          // v104: DESLIGADO — automação só define o dono quando o card nasce
    if (!L || L.dup || vezesReg[String(r[0])] > 1) return;
    if (!L.vendedora || L.vendedora === String(r[8] || '')) return;
    const dono = mapaV[L.vendedora];
    if (!dono) return;                                    // vendedora sem usuário no PipeRun: a auditoria avisa
    pr_('put', '/deals/' + r[7], { owner_id: Number(dono.id) });
    reg.getRange(i + 2, 9).setValue(L.vendedora);
  });
  // (3) oportunidades já criadas sem a origem "Hapvida": aplica a origem uma vez em cada (retomável)
  if (origem && props.getProperty('PIPERUN_ORIGEM_APLICADA') !== String(origem)) {
    let idx = Number(props.getProperty('PIPERUN_ORIGEM_IDX') || 0), feitos = 0;
    if (props.getProperty('PIPERUN_ORIGEM_IDX_DE') !== String(origem)) idx = 0;
    for (; idx < regs.length; idx++) {
      if (feitos >= CFG.PIPERUN_MAX_POR_RODADA || !tempoOk()) break;
      const r = regs[idx];
      if (r[3] !== 'Verdadeiro' || !r[7]) continue;
      pr_('put', '/deals/' + r[7], { origin_id: origem });
      feitos++;
    }
    props.setProperties({ PIPERUN_ORIGEM_IDX: String(idx), PIPERUN_ORIGEM_IDX_DE: String(origem) });
    if (idx >= regs.length) { props.setProperty('PIPERUN_ORIGEM_APLICADA', String(origem)); props.setProperty('PIPERUN_CONFERIR', '1'); }
  } else if (origem && props.getProperty('PIPERUN_CONFERIR') === '1' && tempoOk()) {
    // depois de aplicar a origem nos antigos: confere uma por uma no PipeRun (e corrige o que faltar)
    try { const c = conferirPipeRun_(true, 90); if (!c.incompleta) props.deleteProperty('PIPERUN_CONFERIR'); } catch (e) { Logger.log('Conferência PipeRun: ' + e); }
  }
  if (enviados) Logger.log('PipeRun: ' + enviados + ' lead(s) enviados.');
  return enviados;
}

// ===================== CAMPOS NOVOS DO CLIENTE → COLUNA AUTOMÁTICA =====================
// Se o portal trouxer um dado do cliente que ainda não tem coluna (ex.: CPF, data de nascimento,
// empresa, observação), a automação cria a coluna no fim da aba e já preenche.
// Se a equipe apagar uma coluna criada assim, ela não volta mais.

const CAMPOS_MAPEADOS = ['id', 'createdAt', 'updatedAt', 'contactName', 'contactPhone', 'contactEmail', 'city', 'totalLives',
  'contractType', 'productType', 'status', 'archived', 'priority', 'freshness', 'region', 'campaign', 'type',
  'extraData.bot.resumo_conversa', 'extraData.bot.opcoes_selecionadas.segmentacao', 'extraData.bot.opcoes_selecionadas.acomodacao',
  'extraData.bot.opcoes_selecionadas.abrangencia', 'extraData.bot.opcoes_selecionadas.copart', 'extraData.bot.opcoes_selecionadas.copart_parcial'];
// chaves técnicas do sistema (não são dado do cliente)
const CAMPO_TECNICO = /^(id|uuid|guid|hash|token|key|url|link|ip|version|v|score|order|position|index)$|(Id|_id|ID|At|_at|Date_?Utc)$|^(distribution|status|situation|state|stage|step|phase|origin|source|utm|tenant|operator|broker|owner|assigned|user|created|updated|deleted|archived|read|seen|viewed|is[A-Z_]|has[A-Z_]|flag|lock|sync|external|integration|webhook|instance|application|scope)/;
const VALOR_SISTEMA = /^(distributed|undistributed|not_?distributed|redistributed|pending|queued|assigned|unassigned|new|open|closed|active|inactive|enabled|disabled|mql|sal|sql|sale|lead|true|false|null|undefined|[SNY])$/i;
const ROTULOS = { cpf: 'CPF', cnpj: 'CNPJ', rg: 'RG', document: 'Documento', documentnumber: 'Documento', contactdocument: 'Documento',
  birthdate: 'Data de nascimento', birthday: 'Data de nascimento', datanascimento: 'Data de nascimento', data_nascimento: 'Data de nascimento',
  age: 'Idade', idade: 'Idade', ages: 'Idades', idades: 'Idades', faixa_etaria: 'Faixa etária', gender: 'Sexo', sexo: 'Sexo',
  company: 'Empresa', companyname: 'Empresa', empresa: 'Empresa', razao_social: 'Razão social', tradename: 'Nome fantasia',
  contactphone2: 'Telefone 2', secondaryphone: 'Telefone 2', phone2: 'Telefone 2', whatsapp: 'WhatsApp', cellphone: 'Celular',
  zipcode: 'CEP', cep: 'CEP', postalcode: 'CEP', address: 'Endereço', endereco: 'Endereço', street: 'Rua', number: 'Número',
  neighborhood: 'Bairro', bairro: 'Bairro', complement: 'Complemento', occupation: 'Profissão', profession: 'Profissão', profissao: 'Profissão',
  income: 'Renda', renda: 'Renda', currentplan: 'Plano atual', plano_atual: 'Plano atual', currentoperator: 'Operadora atual',
  operadora_atual: 'Operadora atual', observation: 'Observação do cliente', observations: 'Observação do cliente', notes: 'Observação do cliente',
  note: 'Observação do cliente', message: 'Mensagem do cliente', mensagem: 'Mensagem do cliente', comment: 'Comentário do cliente',
  comments: 'Comentário do cliente', bestcontacttime: 'Melhor horário de contato', melhor_horario: 'Melhor horário de contato',
  dependents: 'Dependentes', dependentes: 'Dependentes', budget: 'Orçamento', orcamento: 'Orçamento', hospital: 'Hospital de preferência',
  hospitais: 'Hospitais de preferência', marital_status: 'Estado civil', maritalstatus: 'Estado civil', nationality: 'Nacionalidade' };

/** Nome legível da coluna a partir do caminho do campo no portal (ex.: "contactDocument" → "Documento"). */
function rotuloCampo_(caminho) {
  const partes = caminho.split('.').filter(p => !/^(extraData|bot|opcoes_selecionadas|data|info|fields|custom|customFields|form)$/i.test(p));
  const chave = (partes[partes.length - 1] || caminho);
  const k = chave.toLowerCase();
  if (ROTULOS[k]) return ROTULOS[k];
  const txt = chave.replace(/([a-z])([A-Z])/g, '$1 $2').replace(/[_\-]+/g, ' ').trim().toLowerCase();
  return txt.charAt(0).toUpperCase() + txt.slice(1);
}
/** Dados do cliente que vieram do portal e não têm coluna própria: {caminho: valor}. */
function camposExtras_(lead) {
  const out = {};
  const mapeado = p => CAMPOS_MAPEADOS.some(m => p === m || p.indexOf(m + '.') === 0);
  const ehVazio = v => v === null || v === undefined || v === '' || (Array.isArray(v) && !v.length) || (typeof v === 'object' && !Array.isArray(v) && !Object.keys(v).length);
  const andar = (v, caminho, prof) => {
    if (ehVazio(v) || prof > 4) return;
    const ult = caminho.split('.').pop();
    if (caminho && CAMPO_TECNICO.test(ult)) return;
    if (caminho && mapeado(caminho)) return;
    if (typeof v === 'string' && /^\s*[\[{]/.test(v)) { try { v = JSON.parse(v); } catch (e) {} }
    if (v && typeof v === 'object' && !Array.isArray(v)) {
      if ('label' in v && !ehVazio(v.label)) { out[caminho] = String(v.label); return; }      // {id, label} → label
      Object.keys(v).forEach(k => andar(v[k], caminho ? caminho + '.' + k : k, prof + 1));
      return;
    }
    if (Array.isArray(v)) {
      const txt = v.map(i => (i && typeof i === 'object') ? (i.label || i.name || i.value || '') : i).filter(i => !ehVazio(i)).join(', ');
      if (txt) out[caminho] = txt;
      return;
    }
    if (typeof v === 'boolean') return;                    // marcações do sistema
    if (typeof v === 'string' && VALOR_SISTEMA.test(v.trim())) return;   // códigos internos do portal (ex.: "distributed")
    if (caminho && String(v).trim() !== '') out[caminho] = typeof v === 'string' ? v.trim().slice(0, 5000) : v;
  };
  andar(lead, '', 0);
  return out;
}
function registroExtras_() {
  try { return JSON.parse(PropertiesService.getScriptProperties().getProperty('COLUNAS_EXTRAS') || '{}'); } catch (e) { return {}; }
}
/**
 * Cria (se preciso) as colunas dos campos novos e preenche as células vazias.
 * alvos: [{aba, linha, extras}]
 */
function gravarExtras_(alvos) {
  alvos = alvos.filter(a => a && a.aba && a.linha > 1 && a.extras && Object.keys(a.extras).length);
  if (!alvos.length) return 0;
  const props = PropertiesService.getScriptProperties();
  const regX = registroExtras_();
  let novasColunas = 0;
  const porAba = {};
  alvos.forEach(a => { (porAba[a.aba.getName()] = porAba[a.aba.getName()] || { aba: a.aba, itens: [] }).itens.push(a); });
  Object.keys(porAba).forEach(nomeAba => {
    const { aba, itens } = porAba[nomeAba];
    let mapa = mapaColunas_(aba);
    const colDe = caminho => {
      let info = regX[caminho];
      if (info && info.ignorar) return 0;
      if (!info) {                                          // nome único: não reaproveita coluna da equipe com o mesmo nome
        let nome = rotuloCampo_(caminho);
        const usados = Object.keys(regX).map(k => regX[k].nome);
        if (COLUNAS.includes(nome) || usados.includes(nome)) nome += ' (portal)';
        let n = 2; const base = nome; while (usados.includes(nome)) nome = base + ' ' + (n++);
        info = regX[caminho] = { nome, abas: [] };
      }
      if (mapa[info.nome]) { if (!info.abas.includes(nomeAba)) info.abas.push(nomeAba); return mapa[info.nome]; }
      if (info.abas.includes(nomeAba)) { info.ignorar = true; return 0; }   // a equipe apagou a coluna: respeita
      const col = Math.max(aba.getLastColumn(), COLUNAS.length) + 1;
      if (aba.getMaxColumns() < col) aba.insertColumnsAfter(aba.getMaxColumns(), col - aba.getMaxColumns());
      aba.getRange(1, col).setValue(info.nome).setFontWeight('bold').setFontColor('#FFFFFF').setBackground('#1F3864')
        .setWrap(true).setVerticalAlignment('middle').setHorizontalAlignment('center').setFontFamily('Arial').setFontSize(10);
      aba.setColumnWidth(col, 160);
      info.abas.push(nomeAba); novasColunas++;
      mapa = mapaColunas_(aba);
      try {                                                 // filtro passa a cobrir a coluna nova
        const f = aba.getFilter();
        if (f) { f.remove(); aba.getRange(1, 1, aba.getMaxRows(), col).createFilter(); }
      } catch (e) {}
      return col;
    };
    itens.forEach(a => {
      Object.keys(a.extras).forEach(caminho => {
        const col = colDe(caminho);
        if (!col) return;
        const cel = aba.getRange(a.linha, col);
        if (cel.getValue() === '' || cel.getValue() === null) cel.setValue(a.extras[caminho]);
      });
    });
  });
  props.setProperty('COLUNAS_EXTRAS', JSON.stringify(regX));
  if (novasColunas) Logger.log('Colunas novas criadas: ' + novasColunas);
  return novasColunas;
}

// ===================== FUNIL DO PIPERUN: MOVIMENTAÇÕES + RELATÓRIO =====================
// A cada rodada tira uma "foto" do funil (etapa, valor, responsável, situação de cada oportunidade)
// e compara com a anterior: toda mudança de etapa vira uma linha em "_movimentos".
// Só entram as oportunidades criadas a partir desta planilha (projeto Hapvida); as demais do funil são ignoradas.
// Às 7h sai o relatório do dia anterior (só para o Kalyl) com as movimentações, a posição
// das etapas-chave e as oportunidades com valor zerado.

const ABA_FUNIL = '_funil', ABA_MOV = 'Movimentações do funil';   // movimentos: aba visível (o e-mail abre direto nela)
// etapas acompanhadas no relatório (busca por palavra-chave no nome da etapa do PipeRun)
// Visão da Hapvida: grupos de etapas que aparecem nos relatórios do funil (os nomes do PipeRun são agrupados por palavra-chave).
// "Tratativa iniciada" = tudo que SAIU de Novo lead; as etapas internas (⏰, Contato iniciado, Qualificado) não aparecem com o nome delas.
const ETAPAS_CHAVE = [
  { nome: 'Tratativa iniciada' },
  { nome: 'Negociação com estudo' },
  { nome: 'Follow up' },
  { nome: 'Aguardando documentação' },
  { nome: 'Em contrato' },
  { nome: 'Standby' },
  { nome: 'Implantado' },
];
function etapaChave_(nomeEtapa) {
  const bruto = String(nomeEtapa || ''), n = semAcento_(bruto);
  if (!n || /ponto\s*de\s*atencao|perdid|^\(entrou no funil\)$/.test(n)) return '';
  if (/stand\s*-?\s*by/.test(n)) return 'Standby';   // v156: STANDBY = venda fechada, cliente quer vigência futura (positivo)
  if (/implant/.test(n)) return 'Implantado';
  if (/documenta/.test(n)) return 'Aguardando documentação';
  if (/contrato|assinatura/.test(n)) return 'Em contrato';
  if (/follow|f\. ?up/.test(n)) return 'Follow up';
  if (/estudo|reuniao|negociacao|proposta/.test(n)) return 'Negociação com estudo';
  if (/contato|qualific|relogio|tratativa/.test(n) || /[⏰⏱⏲⌛⏳]|\uD83D[\uDD50-\uDD67]/.test(bruto)) return 'Tratativa iniciada';
  return '';
}
var __PRIM_NL = null;
function ehNovoLead_(nomeEtapa) {
  const n = semAcento_(nomeEtapa);
  if (__PRIM_NL !== null) return n === __PRIM_NL || /novo\s*lead/.test(n);   // v121: lê a propriedade 1x por execução (antes: 1x por card → painel lento)
  let primeira = 'novo lead';
  try { const props = PropertiesService.getScriptProperties(); const et = (JSON.parse(props.getProperty('FUNIL_ETAPAS') || '{}').etapas) || {};
    const ids = Object.keys(et); if (ids.length) { const om = Math.min.apply(null, ids.map(k => et[k].ordem)); const id = ids.find(k => et[k].ordem === om); primeira = semAcento_(et[id].nome); } } catch (e) {}
  __PRIM_NL = primeira;
  return n === primeira || /novo\s*lead/.test(n);
}
/** O que um movimento conta na visão da Hapvida: saída de Novo lead = "Tratativa iniciada"; entrada num grupo de negociação = aquele grupo. */
function eventosHapvida_(m) {
  const de = String(m[3] || ''), para = String(m[4] || ''), out = [];
  const veioDoInicio = ehNovoLead_(de) || /^\(entrou no funil\)$/.test(de);
  if (veioDoInicio && !ehNovoLead_(para) && !/ponto\s*de\s*atencao/.test(semAcento_(para))) out.push('Tratativa iniciada');
  const g = etapaChave_(para);
  if (g && g !== 'Tratativa iniciada' && g !== etapaChave_(de)) out.push(g);
  return out;
}
function valorDeal_(d) { return Number(d.value) || Number(d.value_mrr) || 0; }
function situacaoDeal_(d) {
  const s = d.status != null ? Number(d.status) : 0;
  if (d.status_name) return String(d.status_name);
  return s === 1 ? 'Ganha' : (s === 3 || s === 2) ? 'Perdida' : s === 0 ? 'Aberta' : 'Status ' + s;
}
function nomeLeadDeal_(titulo) { return String(titulo || '').replace(new RegExp('^\\s*(ATIVA\\s+)?' + CFG.PIPERUN_PROJETO + '(\\s+PJ)?\\s*\\|\\s*', 'i'), ''); }   // v140: também tira "ATIVA HAPVIDA |" (troca de equipe)
function brl_(v) { return 'R$ ' + (Number(v) || 0).toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }

/** Etapas do funil (id → {nome, ordem}), em cache por 6h. */
function etapasFunil_(props, pipeline) {
  const extras = funisExtras_(props), assinatura = extras.map(x => x.pipeline).join(',');
  let c = null; try { c = JSON.parse(props.getProperty('FUNIL_ETAPAS') || 'null'); } catch (e) {}
  if (c && c.pipeline === pipeline && (c.extras || '') === assinatura && Date.now() - c.ts < 30 * 60000) return c.etapas;   // 30 min: etapa renomeada no PipeRun aparece logo
  const lista = prLista_(pr_('get', `/stages?show=200&pipeline_id=${pipeline}`));
  const etapas = {};
  lista.forEach((s, i) => { etapas[String(s.id)] = { nome: String(s.name || ''), ordem: Number(s.order != null ? s.order : i) }; });
  // funis das unidades (ex.: Consolação): cada etapa vira a etapa de MESMO NOME do funil principal (relatórios, Novo lead,
  // cobranças e jornada continuam iguais). Etapa sem equivalente entra com o próprio nome, logo depois da anterior.
  const traducao = {};
  const porNome = {}; Object.keys(etapas).forEach(id => { porNome[semAcento_(etapas[id].nome)] = id; });
  const ordemMin = Math.min.apply(null, Object.keys(etapas).map(k => etapas[k].ordem).concat([0]));
  extras.forEach(x => {
    let l2 = []; try { l2 = prLista_(pr_('get', `/stages?show=200&pipeline_id=${x.pipeline}`)); } catch (e) { Logger.log('Etapas ' + x.u.nome + ': ' + e); }
    l2 = l2.map((s, i) => ({ s, o: Number(s.order != null ? s.order : i) })).sort((a, b) => a.o - b.o);
    let ultima = ordemMin;
    l2.forEach(({ s }, i) => {
      const n = semAcento_(s.name), igual = porNome[n] || (i === 0 && /novo\s*lead/.test(n) ? Object.keys(etapas).find(k => etapas[k].ordem === ordemMin) : '');
      if (igual) { traducao[String(s.id)] = igual; ultima = etapas[igual].ordem; return; }
      etapas[String(s.id)] = { nome: String(s.name || ''), ordem: ultima + 0.5, funil: x.u.nome }; ultima += 0.5;
    });
  });
  __PRIM_NL = null; props.setProperty('FUNIL_ETAPAS', JSON.stringify({ ts: Date.now(), pipeline, etapas, traducao, extras: assinatura }));
  return etapas;
}
/** Etapa do funil da unidade → etapa equivalente do funil principal (mesmo nome). */
function traducaoEtapas_(props) { try { return (JSON.parse(props.getProperty('FUNIL_ETAPAS') || '{}').traducao) || {}; } catch (e) { return {}; } }
/** Usuários do PipeRun (id → nome), em cache por 6h. */
function usuariosPR_(props) {
  let c = null; try { c = JSON.parse(props.getProperty('FUNIL_USUARIOS') || 'null'); } catch (e) {}
  if (c && Date.now() - c.ts < 6 * 3600000) return c.u;
  const u = {}; prLista_(pr_('get', '/users?show=500')).forEach(x => { u[String(x.id)] = String(x.name || ''); });
  try { props.setProperty('FUNIL_USUARIOS', JSON.stringify({ ts: Date.now(), u })); } catch (e) {}
  return u;
}
/** Todas as oportunidades do funil, página por página (para quando a página vier vazia ou repetida). */
function listarDealsFunil_(pipeline) {
  const todos = {}; let completo = false;
  for (let pag = 1; pag <= 60; pag++) {
    const lista = prLista_(pr_('get', `/deals?show=200&page=${pag}&pipeline_id=${pipeline}`));
    const novos = lista.filter(d => d && d.id && !todos[String(d.id)]);
    if (!lista.length || !novos.length) { completo = true; break; }
    novos.forEach(d => { if (String(d.pipeline_id || pipeline) === String(pipeline)) todos[String(d.id)] = d; });
  }
  return { deals: todos, completo };
}

function abaOculta_(nome, cab, visivel) {
  const ss = SpreadsheetApp.getActive();
  let aba = ss.getSheetByName(nome);
  if (!aba) {
    aba = ss.insertSheet(nome, ss.getSheets().length);
    aba.getRange(1, 1, 1, cab.length).setValues([cab]).setFontWeight('bold');
    aba.protect().setDescription('Memória da automação — não editar').setWarningOnly(true);
    if (visivel) {
      aba.setFrozenRows(1);
      aba.getRange(1, 1, 1, cab.length).setBackground('#1F3864').setFontColor('#FFFFFF');
      aba.getRange('A:A').setNumberFormat('dd/MM/yyyy HH:mm');
      [130, 110, 260, 230, 230, 200, 100, 160].forEach((w, i) => aba.setColumnWidth(i + 1, w));
    } else aba.hideSheet();
  }
  return aba;
}

/** Foto do funil + registro das movimentações. Chamado a cada rodada. */
function monitorarFunil_() {
  const props = PropertiesService.getScriptProperties();
  if (!props.getProperty('PIPERUN_TOKEN') || !props.getProperty('PIPERUN_PIPELINE')) return;
  const pipeline = props.getProperty('PIPERUN_PIPELINE');
  (CFG.UNIDADES || []).forEach(u => { if (chaveFunil_(u)) try { funilUnidade_(props, u); } catch (e) {} });   // acha o funil da unidade (1x)
  let etapas = etapasFunil_(props, pipeline);
  let trad = traducaoEtapas_(props);
  const usuarios = usuariosPR_(props);
  const lista = listarDealsFunil_(pipeline);
  let completo = lista.completo;
  const funisOk = { [String(pipeline)]: 1 };
  // funis das equipes (Consolação, Gileade): NÃO lista o funil inteiro (eles têm cards de outros projetos) —
  // busca só os NOSSOS cards que estão lá (criados ou movidos pela automação), um a um em lotes
  funisExtras_(props).forEach(x => { funisOk[x.pipeline] = 1; });
  const extras = dealsExtra_(props), idsExtra = Object.keys(extras).filter(id => !lista.deals[id]);
  // economia de cota: os cards das equipes são buscados um a um só a cada 30 min; nas outras fotos ficam como estavam
  const buscarExtras = Date.now() - Number(props.getProperty('FUNIL_EXTRA_TS') || 0) >= (CFG.FUNIL_EXTRA_INTERVALO_MIN || 30) * 60000 - 60000;
  const extrasMantidos = buscarExtras ? {} : (() => { const m = {}; idsExtra.forEach(id => { m[id] = 1; }); return m; })();
  if (idsExtra.length && buscarExtras) {
    props.setProperty('FUNIL_EXTRA_TS', String(Date.now()));
    const token = props.getProperty('PIPERUN_TOKEN'), H = { token, Accept: 'application/json' };
    for (let k = 0; k < idsExtra.length; k += 10) {
      const lote = idsExtra.slice(k, k + 10);
      let resps = ufFetchAll_(lote.map(id => ({ url: CFG.PIPERUN_API + '/deals/' + id, method: 'get', muteHttpExceptions: true, headers: H })));
      if (resps.some(r => r.getResponseCode() === 429)) { Utilities.sleep(8000); resps = ufFetchAll_(lote.map(id => ({ url: CFG.PIPERUN_API + '/deals/' + id, method: 'get', muteHttpExceptions: true, headers: H }))); }
      resps.forEach((r, i) => {
        const id = lote[i]; let d = null; try { const j = JSON.parse(r.getContentText()); d = j && j.data && (j.data.data || j.data); } catch (e) {}
        if (r.getResponseCode() === 200 && d && d.id && funisOk[String(d.pipeline_id)]) lista.deals[id] = d;
        else if (r.getResponseCode() === 200 && d && d.id) delete extras[id];          // saiu dos funis das equipes: volta a ser olhado pelo funil principal / "sumiram"
        else if (r.getResponseCode() === 404) delete extras[id];
        else completo = false;                                                          // não deu para conferir agora: não conclui nada
      });
    }
    salvarDealsExtra_(props, extras);
  }
  const traduz = d => { if (d && d.stage_id != null && trad[String(d.stage_id)]) { d.stage_id_original = d.stage_id; d.stage_id = trad[String(d.stage_id)]; } return d; };
  Object.keys(lista.deals).forEach(id => traduz(lista.deals[id]));
  // só as oportunidades que vieram da nossa planilha (projeto Hapvida): IDs gravados em _registros
  const nossos = {};
  const reg = SpreadsheetApp.getActive().getSheetByName(CFG.ABA_REG);
  const chegouEm = {};                                   // oportunidade → quando o lead caiu no portal (data real de entrada)
  if (reg) lerRegistros_(reg).forEach(r => { if (r[7]) { nossos[String(r[7])] = 1; const t = new Date(r[1]); if (!isNaN(t)) chegouEm[String(r[7])] = t; } });
  try { const tA = SpreadsheetApp.getActive().getSheetByName(ABA_TROCA); if (tA && tA.getLastRow() > 1) tA.getRange(2, 1, tA.getLastRow() - 1, 1).getValues().forEach(x => { if (x[0] !== '') nossos[String(x[0])] = 1; }); } catch (e) {}   // v128: card antigo da troca de equipe continua na foto (perdido de quem perdeu)
  const deals = {}; Object.keys(lista.deals).forEach(id => { if (nossos[id]) deals[id] = lista.deals[id]; });
  // responsável novo (ex.: vendedora que acabou de entrar): recarrega a lista de usuários na hora
  if (Object.keys(deals).some(id => deals[id].owner_id && !usuarios[String(deals[id].owner_id)])) {
    props.deleteProperty('FUNIL_USUARIOS'); try { Object.assign(usuarios, usuariosPR_(props)); } catch (e) {}
  }
  // etapa criada depois do cache (ex.: PONTO DE ATENÇÃO): recarrega a lista de etapas na hora
  if (Object.keys(deals).some(id => deals[id].stage_id && !etapas[String(deals[id].stage_id)])) {
    props.deleteProperty('FUNIL_ETAPAS'); etapas = etapasFunil_(props, pipeline); trad = traducaoEtapas_(props);
    Object.keys(deals).forEach(id => { if (deals[id].stage_id_original == null) traduz(deals[id]); });
  }
  const aba = abaOculta_(ABA_FUNIL, ['ID oportunidade', 'Lead', 'Etapa ID', 'Etapa', 'Responsável', 'Valor', 'Situação', 'Foto em', 'Na etapa desde']);
  const movAba = abaOculta_(ABA_MOV, ['Data/hora', 'ID oportunidade', 'Lead', 'De', 'Para', 'Responsável', 'Valor', 'Etapa-chave'], true);
  const n = aba.getLastRow();
  const antes = {};
  (n > 1 ? aba.getRange(2, 1, n - 1, 9).getValues() : []).forEach(r => { if (r[0]) antes[String(r[0])] = r; });
  const primeiraFoto = !Object.keys(antes).length;
  const agora = new Date();
  const ordemMin = Math.min.apply(null, Object.keys(etapas).map(k => etapas[k].ordem).concat([0]));
  const primeiraEtapa = Object.keys(etapas).find(k => etapas[k].ordem === ordemMin);
  const nomeEtapa = id => (etapas[String(id)] || {}).nome || ('Etapa ' + id);
  const movs = [];
  const atual = {};
  // data de entrada no funil: quando o lead caiu no portal (o PipeRun marca a data em que a automação criou a oportunidade)
  const criadoEm = d => { if (chegouEm[String(d.id)]) return chegouEm[String(d.id)]; const t = d.created_at ? new Date(String(d.created_at).replace(' ', 'T') + (/[zZ]|[+-]\d\d:?\d\d$/.test(String(d.created_at)) ? '' : '-03:00')) : null; return t && !isNaN(t) ? t : agora; };
  // "Na etapa desde": mantém a data enquanto a etapa não muda; etapa nova = agora; 1ª vez na 1ª etapa = criação da oportunidade
  const corrigirDesde = props.getProperty('FUNIL_DESDE_V2') !== '1';   // 1x: fotos antigas usavam a data de criação no PipeRun
  const linhaDe = d => {
    const p = antes[String(d.id)];
    if (p && corrigirDesde && String(p[2]) === String(d.stage_id || '') && String(d.stage_id) === String(primeiraEtapa) && chegouEm[String(d.id)]) p[8] = chegouEm[String(d.id)];
    const desde = p && String(p[2]) === String(d.stage_id || '') && p[8] ? p[8]
      : (!p && String(d.stage_id) === String(primeiraEtapa)) ? criadoEm(d) : (primeiraFoto ? criadoEm(d) : agora);
    return [String(d.id), nomeLeadDeal_(d.title), String(d.stage_id || ''), nomeEtapa(d.stage_id),
      usuarios[String(d.owner_id)] || '', valorDeal_(d), situacaoDeal_(d), agora, desde];
  };
  Object.keys(deals).forEach(id => {
    const d = deals[id], L = linhaDe(d);
    atual[id] = L;
    if (primeiraFoto) return;
    const p = antes[id];
    if (!p) {                                             // oportunidade nova no funil
      if (String(d.stage_id) !== String(primeiraEtapa)) movs.push([agora, id, L[1], '(entrou no funil)', L[3], L[4], L[5], etapaChave_(L[3])]);
      return;
    }
    if (String(p[2]) !== L[2]) movs.push([agora, id, L[1], p[3], L[3], L[4], L[5], etapaChave_(L[3])]);
    if (String(p[6]) !== L[6] && L[6] !== 'Aberta') movs.push([agora, id, L[1], L[3], L[6], L[4], L[5], '']);
  });
  // sumiram da lista: confere uma por uma (ganha/perdida fora da lista, outro funil ou excluída)
  Object.keys(extrasMantidos).forEach(id => { if (!atual[id] && antes[id]) atual[id] = antes[id]; });   // card de equipe não buscado nesta foto: mantém
  const sumiram = completo && !primeiraFoto ? Object.keys(antes).filter(id => !atual[id]) : [];
  if (sumiram.length && sumiram.length <= 100) {
    const token = props.getProperty('PIPERUN_TOKEN');
    const resps = ufFetchAll_(sumiram.map(id => ({ url: CFG.PIPERUN_API + '/deals/' + id, method: 'get', muteHttpExceptions: true, headers: { token, Accept: 'application/json' } })));
    resps.forEach((x, k) => {
      const id = sumiram[k], p = antes[id], code = x.getResponseCode();
      let d = null; try { const j = JSON.parse(x.getContentText()); d = j && j.data && (j.data.data || j.data); } catch (e) {}
      if (code === 404) { movs.push([agora, id, p[1], p[3], 'Excluída do PipeRun', p[4], p[5], '']); return; }
      if (!d || !d.id) { atual[id] = p; return; }        // não deu para conferir agora: mantém
      if (!funisOk[String(d.pipeline_id)]) { movs.push([agora, id, p[1], p[3], 'Movida para outro funil', p[4], p[5], '']); return; }
      if (String(d.pipeline_id) !== String(pipeline)) marcarDealExtra_(props, id, d.pipeline_id);   // está no funil de uma equipe: próxima foto busca direto
      traduz(d);
      const L = linhaDe(d); atual[id] = L;
      if (String(p[2]) !== L[2]) movs.push([agora, id, L[1], p[3], L[3], L[4], L[5], etapaChave_(L[3])]);
      if (String(p[6]) !== L[6] && L[6] !== 'Aberta') movs.push([agora, id, L[1], L[3], L[6], L[4], L[5], '']);
    });
  } else if (!completo) {
    Object.keys(antes).forEach(id => { if (!atual[id]) atual[id] = antes[id]; });   // lista incompleta: não conclui nada
  }
  // grava a foto nova
  const linhas = Object.keys(atual).map(id => atual[id]);
  if (n > 1) aba.getRange(2, 1, n - 1, 9).clearContent();
  if (linhas.length) { garantirLinhas_(aba, linhas.length + 1); aba.getRange(2, 1, linhas.length, 9).setValues(linhas); }
  if (movs.length) {
    const ini = movAba.getLastRow() + 1;
    garantirLinhas_(movAba, ini + movs.length - 1);
    movAba.getRange(ini, 1, movs.length, 8).setValues(movs);
  }
  try { arrumarMovimentos_(movAba, etapas); } catch (e) { Logger.log('Arrumar movimentos: ' + e); }
  if (primeiraFoto) props.setProperty('FUNIL_INICIO', String(Date.now()));
  props.setProperty('FUNIL_DESDE_V2', '1');
  props.setProperty('FUNIL_ULTIMA_FOTO', String(Date.now()));
  props.deleteProperty('FUNIL_ERRO');
  return movs.length;
}

/** Etapa "PONTO DE ATENÇÃO": casos a reportar para a Hapvida (ex.: cliente diz que já contratou). */
function ehPontoAtencao_(nomeEtapa) { return /ponto\s*de\s*atencao/.test(semAcento_(nomeEtapa)); }
function textoLimpo_(t) { return String(t || '').replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim(); }
/** O que a vendedora registrou na oportunidade: última anotação do PipeRun (ou o campo de observação da oportunidade). */
function observacaoDeal_(dealId) {
  try {
    const notas = prLista_(pr_('get', `/notes?deal_id=${dealId}&show=50`))
      .filter(n => String(n.deal_id || dealId) === String(dealId))
      .sort((a, b) => String(b.created_at || '').localeCompare(String(a.created_at || '')));
    const n = notas.find(x => { const t = textoLimpo_(x.text || x.note || x.content || x.description); return t && t.indexOf(FICHA_MARCA) !== 0 && t.indexOf(ABORD_INI_MARCA) !== 0; });   // ignora a ficha automática (e a abordagem inicial que vem junto)
    if (n) return { texto: textoLimpo_(n.text || n.note || n.content || n.description).slice(0, 700), quando: String(n.created_at || '') };
  } catch (e) {}
  try {
    const j = pr_('get', `/deals/${dealId}`); const d = (j && j.data && (j.data.data || j.data)) || {};
    const t = textoLimpo_(d.observation || d.observations || d.description || d.notes || '');
    if (t) return { texto: t.slice(0, 700), quando: '' };
  } catch (e) {}
  return { texto: '', quando: '' };
}
/** Casos em PONTO DE ATENÇÃO (abertos), com dados do cliente e o que aconteceu. */
function chavePA_(c) { return String(c.id) + '|' + (c.desde ? diaStr_(new Date(c.desde)) : ''); }
/**
 * Casos em PONTO DE ATENÇÃO, com dados do cliente e o que aconteceu.
 * modo 'dia' (relatório diário): só os que ainda NÃO foram reportados à Hapvida e entraram na etapa até o fim de `dia`.
 * modo 'mes' (fechamento): todos que entraram em Ponto de atenção entre ini e fim ('yyyy-MM-dd'), mesmo já reportados.
 */
function casosPontoAtencao_(foto, movs, dia, modo, ini, fim) {
  modo = modo || 'dia';
  const porDeal = {};
  foto.filter(r => ehPontoAtencao_(r[3])).forEach(r => { porDeal[String(r[0])] = { r, atual: true }; });
  // v90: casos que a automação registrou e fechou como perdido continuam valendo para o relatório da Hapvida
  try { casosPARegistrados_().forEach(x => { const id = String(x[0]); if (porDeal[id] || !x[6]) return;   // só os que a automação fechou
   
    porDeal[id] = { r: [id, x[1], '', 'PONTO DE ATENÇÃO', x[2], x[3], 'Perdida', '', x[4]], atual: true }; }); } catch (e) {}
  if (modo === 'mes') movs.filter(m => ehPontoAtencao_(m[4])).forEach(m => {
    const d = diaStr_(new Date(m[0])); if (d < ini || d > fim) return;
    if (!porDeal[String(m[1])]) { const f = foto.find(x => String(x[0]) === String(m[1])); porDeal[String(m[1])] = { r: f || [m[1], m[2], '', m[4], m[5], m[6], '', '', m[0]], atual: false }; }
  });
  const reg = SpreadsheetApp.getActive().getSheetByName(CFG.ABA_REG);
  const leadPorDeal = {}; if (reg) lerRegistros_(reg).forEach(r => { if (r[7]) leadPorDeal[String(r[7])] = String(r[0]); });
  let pl = null;
  const reportados = (() => { try { return JSON.parse(PropertiesService.getScriptProperties().getProperty('PA_REPORTADOS') || '{}'); } catch (e) { return {}; } })();
  const lista = [];
  Object.keys(porDeal).forEach(id => {
    const { r, atual } = porDeal[id];
    const entrada = movs.filter(m => String(m[1]) === id && ehPontoAtencao_(m[4])).pop();
    const desde = (atual && r[8]) || (entrada && entrada[0]) || r[8] || '';
    const dDesde = desde ? diaStr_(new Date(desde)) : '';
    const c = { id, desde, situacao: String(r[6] || ''), saiu: !atual ? true : false };
    if (modo === 'dia') {
      if (!atual || reportados[chavePA_(c)] || (dDesde && dDesde > dia)) return;
    } else if (!dDesde || dDesde < ini || dDesde > fim) {
      if (!(entrada && diaStr_(new Date(entrada[0])) >= ini && diaStr_(new Date(entrada[0])) <= fim)) return;
    }
    if (!pl) { try { pl = leadsDaPlanilha_(); } catch (e) { pl = {}; } }
    const L = pl[leadPorDeal[id]] || {};
    const obs = observacaoDeal_(id);
    lista.push(Object.assign(c, { nome: L.nome || nomeLeadDeal_(String(r[1] || '')).split(' | ')[0], tel: L.telFmt || '', email: L.email || '', cidade: L.cidade || '', recebido: L.recebido || '',
      responsavel: r[4], veioDe: entrada ? entrada[3] : '', novo: !!(dDesde && dDesde === dia), obs: obs.texto, obsPlanilha: L.obs || '',
      reportado: !!reportados[chavePA_(c)] }));
  });
  return lista.sort((a, b) => new Date(a.desde) - new Date(b.desde));
}
/** Marca os casos como já enviados à Hapvida (não repetem no relatório diário). */
function marcarPAReportados_(casos) {
  if (!casos.length) return;
  const props = PropertiesService.getScriptProperties();
  let rep = {}; try { rep = JSON.parse(props.getProperty('PA_REPORTADOS') || '{}'); } catch (e) {}
  const hoje = diaStr_(new Date());
  casos.forEach(c => { rep[chavePA_(c)] = hoje; });
  const ks = Object.keys(rep).sort((a, b) => rep[a].localeCompare(rep[b])); if (ks.length > 400) ks.slice(0, ks.length - 400).forEach(k => delete rep[k]);
  props.setProperty('PA_REPORTADOS', JSON.stringify(rep));
}
/**
 * CRM automático (v90): card em PERDIDO ainda "Aberta" → marca a oportunidade como PERDIDA.
 * Card em PONTO DE ATENÇÃO → registra o caso (para o relatório da Hapvida/Ettore), move para PERDIDO e marca como perdida.
 */
const ABA_PA = '_ponto_atencao';
/** v171: CANCELAMENTO / DESISTÊNCIA = card que estava numa etapa POSITIVA (Ag. documentação, Em contrato, Standby, Implantado/Pós vendas)
 *  e a equipe moveu para PERDIDO (ou Ponto de atenção). Sai de todas as contas positivas (vendedor, TV, Desempenho, Painel de Implantação)
 *  e a automação NÃO reabre esse card sozinha (nem se o ASI ainda mostrar Processado): quem manda é a equipe.
 *  Volta a contar normalmente se a equipe mover o card de novo para uma etapa positiva. Retorna { card: { ts, de, para } }. */
function cancelamentos_() {
  const pos = n => { const k = etapaChave_(n); return ['Aguardando documentação', 'Em contrato', 'Standby', 'Implantado'].indexOf(k) >= 0 || /pos.?venda|pago/.test(semAcento_(n)); };
  const perde = n => /perdid|ponto\s*de\s*atencao/.test(semAcento_(n));
  const dt = x => x instanceof Date ? x : (() => { const m = String(x || '').match(/^(\d{2})\/(\d{2})\/(\d{4})(?:\s+(\d{2}):(\d{2}))?/); return m ? new Date(`${m[3]}-${m[2]}-${m[1]}T${m[4] || '12'}:${m[5] || '00'}:00-03:00`) : null; })();
  const out = {};
  lerMovimentos_().map(m => ({ m, d: dt(m[0]) })).filter(o => o.d && !isNaN(o.d)).sort((a, b) => a.d - b.d).forEach(({ m, d }) => {
    const id = String(m[1]);
    if (pos(m[3]) && perde(m[4])) out[id] = { ts: d, de: String(m[3]), para: String(m[4]) };
    else if (pos(m[4]) && out[id]) delete out[id];   // voltou para positivo: não é mais cancelamento
  });
  return out;
}
function ehEtapaGanha_(nome) { const k = etapaChave_(nome); return k === 'Em contrato' || k === 'Implantado'; }   // v170: STANDBY fica EM ABERTO (não vira ganho)
/** v170 (pedido do Kalyl 12/11): card em STANDBY tem que ficar EM ABERTO no PipeRun. O que foi marcado como ganho volta a aberto. */
function standbyReabrir_(props, segMax, forcar) {
  if (!props.getProperty('PIPERUN_TOKEN') || cotaEsgotada_(props)) return null;
  if (!forcar && Date.now() - Number(props.getProperty('STANDBY_REABRIR_TS') || 0) < 15 * 60000) return null;
  props.setProperty('STANDBY_REABRIR_TS', String(Date.now()));
  const alvo = lerFotoFunil_().filter(f => painelEtapa_(f[3]) === 'Standby' && String(f[6]) !== 'Aberta' && !/perdid/i.test(String(f[6] || '')));
  const t0 = Date.now(), log = []; let n = 0, falhas = 0;
  for (const f of alvo) {
    if (Date.now() - t0 > (segMax || 60) * 1000) break;
    const id = String(f[0]);
    try {
      const j = pr_('get', '/deals/' + id), d = (j && j.data && (j.data.data || j.data)) || {}; if (!d.id || situacaoDeal_(d) !== 'Ganha') continue;
      pr_('put', '/deals/' + id, { status: 0 });
      const g = pr_('get', '/deals/' + id), dg = (g && g.data && (g.data.data || g.data)) || {};
      if (situacaoDeal_(dg) === 'Aberta') { n++; log.push([autoQuando_(), 'Standby reaberto (não é ganho)', id, primeiroNome_(String(f[1] || '').split('|')[1] || ''), 'card em STANDBY estava como ganho → voltou para EM ABERTO', 'feito']); }
      else falhas++;
    } catch (e) { falhas++; Logger.log('Standby reabrir ' + id + ': ' + e); if (/429/.test(String(e))) break; }
  }
  try { if (log.length) autoLog_(log); } catch (e) {}
  props.setProperty('STANDBY_REABRIR_RES', `${Utilities.formatDate(new Date(), CFG.TZ, 'dd/MM HH:mm')}: ${n} card(s) de Standby reabertos · ${Math.max(0, alvo.length - n)} ainda como ganho${falhas ? ` (${falhas} falha(s))` : ''}`);
  return { reabertos: n, alvo: alvo.length };
}
function ehEtapaPerdido_(nome) { return /perdid/.test(semAcento_(nome)) && !ehPontoAtencao_(nome); }
/** Casos de Ponto de atenção já registrados (continuam no relatório mesmo depois de virar perdido). */
function casosPARegistrados_() {
  const aba = SpreadsheetApp.getActive().getSheetByName(ABA_PA);
  if (!aba || aba.getLastRow() < 2) return [];
  return aba.getRange(2, 1, aba.getLastRow() - 1, 8).getValues().filter(r => r[0]);
}
function registrarPA_(d, linhaFoto, agora) {
  const aba = abaOculta_(ABA_PA, ['ID oportunidade', 'Lead', 'Responsável', 'Valor', 'Entrou em Ponto de atenção', 'Funil', 'Fechado como perdido em', 'Resultado']);
  const id = String(d.id), desde = (linhaFoto && linhaFoto[8]) || agora;
  const ja = casosPARegistrados_().some(r => String(r[0]) === id && diaStr_(new Date(r[4])) === diaStr_(new Date(desde)));
  if (ja) return aba;
  const ini = aba.getLastRow() + 1; garantirLinhas_(aba, ini);
  aba.getRange(ini, 1, 1, 8).setValues([[id, (linhaFoto && linhaFoto[1]) || nomeLeadDeal_(d.title), (linhaFoto && linhaFoto[4]) || '', valorDeal_(d),
    desde instanceof Date ? desde : new Date(desde), String(d.pipeline_id || ''), '', 'registrado']]);
  return aba;
}
function marcarPAFechado_(id, quando, resultado) {
  const aba = SpreadsheetApp.getActive().getSheetByName(ABA_PA); if (!aba || aba.getLastRow() < 2) return;
  const v = aba.getRange(2, 1, aba.getLastRow() - 1, 1).getValues();
  for (let i = v.length - 1; i >= 0; i--) if (String(v[i][0]) === String(id)) { aba.getRange(i + 2, 7, 1, 2).setValues([[quando, resultado]]); return; }
}
/** Como o PipeRun desta conta grava "perdida": copia de um card que já está perdido (status e motivo de perda). */
function modeloPerda_(props, foto) {
  try { const c = JSON.parse(props.getProperty('PERDA_MODELO') || 'null'); if (c && Date.now() - c.ts < 24 * 3600000) return c; } catch (e) {}
  const m = { ts: Date.now(), status: 3, campo: '', motivo: '' };
  const fixo = props.getProperty('PERDA_MOTIVO_ID');
  const exemplos = foto.filter(r => String(r[6]) === 'Perdida').slice(-5);
  for (const r of exemplos) {
    try {
      const j = pr_('get', '/deals/' + r[0]), d = (j && j.data && (j.data.data || j.data)) || {};
      if (d.status != null && Number(d.status) !== 0 && Number(d.status) !== 1) m.status = Number(d.status);
      const k = ['lost_reason_id', 'reason_id', 'loss_reason_id', 'lost_reason'].find(x => d[x] != null && d[x] !== '' && typeof d[x] !== 'object');
      if (k) { m.campo = k; m.motivo = d[k]; break; }
    } catch (e) { Logger.log('Modelo de perda: ' + e); }
  }
  if (fixo) { m.campo = m.campo || 'lost_reason_id'; m.motivo = fixo; }
  props.setProperty('PERDA_MODELO', JSON.stringify(m));
  return m;
}
function modeloGanho_(props, foto) {
  const c = Number(props.getProperty('GANHO_STATUS') || 0); if (c) return c;
  let st = 1;
  for (const r of foto.filter(x => String(x[6]) === 'Ganha').slice(-3)) {
    try { const j = pr_('get', '/deals/' + r[0]), d = (j && j.data && (j.data.data || j.data)) || {}; if (d.status != null && Number(d.status) > 0) { st = Number(d.status); break; } } catch (e) {}
  }
  props.setProperty('GANHO_STATUS', String(st)); return st;
}
function fecharPerdidos_(props, segMax) {
  if (CFG.PERDIDO_AUTO === false || !props.getProperty('PIPERUN_TOKEN')) return null;
  const t0 = Date.now(); segMax = segMax || 90;
  const aba = SpreadsheetApp.getActive().getSheetByName(ABA_FUNIL);
  if (!aba || aba.getLastRow() < 2) return null;
  const foto = aba.getRange(2, 1, aba.getLastRow() - 1, 9).getValues().filter(r => r[0]);
  const alvo = foto.filter(r => (String(r[6]) === 'Aberta' && (ehEtapaPerdido_(r[3]) || ehEtapaGanha_(r[3]))) || (String(r[6]) !== 'Ganha' && ehPontoAtencao_(r[3])));
  const res = { ts: Date.now(), ganhos: 0, perdidos: 0, pontoAtencao: 0, jaEstavam: 0, falhas: [], pendentes: 0 };
  if (!alvo.length) { props.setProperty('PERDIDO_RESUMO', JSON.stringify(res)); return res; }
  const modelo = modeloPerda_(props, foto);
  const etapasDe = {};                                   // funil → { id: nome }
  const etapasPipe = p => {
    if (!etapasDe[p]) { etapasDe[p] = {}; prLista_(pr_('get', `/stages?show=200&pipeline_id=${p}`)).forEach(s => { etapasDe[p][String(s.id)] = String(s.name || ''); }); }
    return etapasDe[p];
  };
  const agora = new Date();
  for (const r of alvo) {
    if ((Date.now() - t0) / 1000 > segMax) { res.pendentes++; continue; }
    const id = String(r[0]);
    try {
      const j = pr_('get', '/deals/' + id), d = (j && j.data && (j.data.data || j.data)) || {};
      if (!d.id) continue;
      const et = etapasPipe(String(d.pipeline_id)), nomeEt = et[String(d.stage_id)] || String(r[3]);
      const pa = ehPontoAtencao_(nomeEt), perd = ehEtapaPerdido_(nomeEt), ganha = ehEtapaGanha_(nomeEt);
      if (ganha) {                                       // Em contrato / Implantado → oportunidade GANHA (só se ainda aberta)
        if (situacaoDeal_(d) !== 'Aberta') continue;
        pr_('put', '/deals/' + id, { status: modeloGanho_(props, foto) });
        const g = pr_('get', '/deals/' + id), dg = (g && g.data && (g.data.data || g.data)) || {};
        if (situacaoDeal_(dg) === 'Ganha') { res.ganhos++; r[6] = 'Ganha'; } else res.falhas.push([id, 'pedi GANHA, mas continua ' + situacaoDeal_(dg)]);
        continue;
      }
      if (!pa && !perd) continue;                        // vendedora já tirou da etapa: não mexe
      if (pa) registrarPA_(d, r, agora);
      if (situacaoDeal_(d) !== 'Aberta') {               // já perdida (ex.: automação do próprio PipeRun)
        if (pa) { const idP = Object.keys(et).find(k => ehEtapaPerdido_(et[k])); if (idP) pr_('put', '/deals/' + id, { stage_id: Number(idP) }); marcarPAFechado_(id, agora, 'já estava perdida → movida p/ Perdido'); }
        res.jaEstavam++; continue;
      }
      const corpo = { status: modelo.status };
      if (modelo.campo && modelo.motivo !== '') corpo[modelo.campo] = isNaN(Number(modelo.motivo)) ? modelo.motivo : Number(modelo.motivo);
      if (pa) {
        const idP = Object.keys(et).find(k => ehEtapaPerdido_(et[k]));
        if (!idP) { res.falhas.push([id, 'funil sem etapa PERDIDO']); continue; }
        corpo.stage_id = Number(idP);
      }
      try { pr_('put', '/deals/' + id, corpo); }
      catch (e) {                                        // motivo de perda recusado: tenta só com status (+ etapa)
        if (!modelo.campo) throw e;
        const c2 = Object.assign({}, corpo); delete c2[modelo.campo]; pr_('put', '/deals/' + id, c2);
      }
      const v = pr_('get', '/deals/' + id), dv = (v && v.data && (v.data.data || v.data)) || {};
      if (situacaoDeal_(dv) === 'Aberta') { res.falhas.push([id, 'PipeRun aceitou mas o card continua aberto (status ' + dv.status + ')']); if (pa) marcarPAFechado_(id, agora, 'movido, mas não ficou perdido'); continue; }
      if (pa) { res.pontoAtencao++; marcarPAFechado_(id, agora, 'movido p/ Perdido e marcado perdida'); } else res.perdidos++;
      r[6] = situacaoDeal_(dv);                          // foto local já reflete (a próxima foto registra o movimento)
    } catch (e) {
      res.falhas.push([id, String(e.message || e).slice(0, 120)]);
      if (/429|cota|quota/i.test(String(e))) break;
    }
  }
  props.setProperty('PERDIDO_RESUMO', JSON.stringify(Object.assign(res, { falhas: res.falhas.slice(0, 15) })));
  if (res.falhas.length >= 3 && !res.perdidos && !res.pontoAtencao) props.deleteProperty('PERDA_MODELO');   // recalibra na próxima
  return res;
}
function fecharPerdidosMenu() {
  const props = PropertiesService.getScriptProperties(), ui = SpreadsheetApp.getUi();
  const r = fecharPerdidos_(props, 240);
  if (!r) { ui.alert('CRM: perdidos', 'Sem foto do funil ou PipeRun não configurado.', ui.ButtonSet.OK); return; }
  const m = (() => { try { return JSON.parse(props.getProperty('PERDA_MODELO') || '{}'); } catch (e) { return {}; } })();
  ui.alert('CRM: perdidos e Ponto de atenção',
    `🏆 Em contrato / Implantado marcados como GANHA: ${r.ganhos}\n` +
    `✅ Em PERDIDO marcados como perdida: ${r.perdidos}\n` +
    `🚩 Ponto de atenção → registrados p/ relatório, movidos p/ PERDIDO e perdidos: ${r.pontoAtencao}\n` +
    `Já estavam perdidos (automação do PipeRun funcionou): ${r.jaEstavam}\n` +
    (r.pendentes ? `Ficaram para a próxima rodada (tempo): ${r.pendentes}\n` : '') +
    `Falhas: ${r.falhas.length}` + (r.falhas.length ? '\n' + r.falhas.slice(0, 8).map(f => `• ${f[0]}: ${f[1]}`).join('\n') : '') +
    `\n\nComo grava perdida: status ${m.status}${m.campo ? `, ${m.campo} = ${m.motivo}` : ' (sem motivo de perda)'}`, ui.ButtonSet.OK);
}

/** Bloco visual dos casos de Ponto de atenção (relatório diário e fechamento do mês). */
function blocoAtencao_(atencao, titulo, sub) {
  if (!atencao.length) return '';
  const fmtDH = d => { const t = d instanceof Date ? d : new Date(d); return isNaN(t) ? '' : Utilities.formatDate(t, CFG.TZ, "dd/MM/yyyy 'às' HH:mm"); };
  return `
    <table width="100%" cellpadding="0" cellspacing="0" style="margin:20px 0;border:2px solid #DC2626;border-radius:8px;"><tr><td bgcolor="#FEF2F2" style="background-color:#FEF2F2;padding:16px 18px;">
      <div style="font-size:15px;font-weight:bold;color:#991B1B;">${titulo} (${atencao.length})</div>
      <div style="font-size:12px;color:#7F1D1D;margin:4px 0 12px 0;">${sub}</div>
      ${atencao.map(c => `
      <table width="100%" cellpadding="0" cellspacing="0" bgcolor="#FFFFFF" style="background-color:#FFFFFF;border:1px solid #FECACA;border-radius:6px;margin:0 0 10px 0;"><tr><td style="padding:12px 14px;font-size:13px;color:#111;line-height:1.6;">
        <div style="font-size:15px;font-weight:bold;">${esc_(c.nome)}${c.saiu ? ' <span style="background-color:#6B7280;color:#FFFFFF;font-size:10px;padding:2px 6px;border-radius:4px;">SAIU DA ETAPA</span>' : ''}</div>
        ${c.tel ? `<b>Telefone:</b> ${esc_(c.tel)}<br>` : ''}${c.email ? `<b>E-mail:</b> ${esc_(c.email)}<br>` : ''}${c.cidade ? `<b>Cidade:</b> ${esc_(c.cidade)}<br>` : ''}
        ${c.recebido ? `<b>Lead recebido em:</b> ${fmtDH(c.recebido)}<br>` : ''}
        <b>Responsável:</b> ${esc_(c.responsavel || '—')}${c.desde ? ` · <b>em Ponto de atenção desde:</b> ${fmtDH(c.desde)}` : ''}${c.veioDe ? ` (veio de ${esc_(c.veioDe)})` : ''}<br>
        <div style="margin-top:6px;padding:8px 10px;background-color:#FFF7ED;border-left:3px solid #F59E0B;"><b>O que aconteceu:</b> ${c.obs ? esc_(c.obs) : (c.obsPlanilha ? esc_(c.obsPlanilha) : '<i style="color:#DC2626;">sem observação registrada — peça para a vendedora registrar no PipeRun</i>')}</div>
      </td></tr></table>`).join('')}
    </td></tr></table>`;
}

/** Troca "Etapa 123" pelo nome real e remove movimentos repetidos (mesma oportunidade, mesmo de→para, até 10 min). */
function arrumarMovimentos_(movAba, etapas) {
  const n = movAba.getLastRow(); if (n < 2) return;
  const vals = movAba.getRange(2, 1, n - 1, 8).getValues();
  let mudou = false;
  const nomePorId = {}; Object.keys(etapas || {}).forEach(id => { nomePorId[id] = etapas[id].nome; });
  vals.forEach(r => [3, 4].forEach(c => {
    const m = String(r[c]).match(/^Etapa (\d+)$/);
    if (m && nomePorId[m[1]]) { r[c] = nomePorId[m[1]]; if (c === 4) r[7] = etapaChave_(r[c]); mudou = true; }
  }));
  const vistos = {}, limpos = [];
  vals.forEach(r => {
    const k = [r[1], r[3], r[4]].join('|'), t = new Date(r[0]).getTime();
    if (vistos[k] != null && Math.abs(t - vistos[k]) <= 10 * 60000) { mudou = true; return; }
    vistos[k] = t; limpos.push(r);
  });
  if (!mudou) return;
  movAba.getRange(2, 1, n - 1, 8).clearContent();
  if (limpos.length) movAba.getRange(2, 1, limpos.length, 8).setValues(limpos);
}

var __MOVS = null, __MOVS_TS = 0, __MOVS_ON = false;
function lerMovimentos_() {
  if (__MOVS_ON && __MOVS) return __MOVS;   // v122: dentro do cálculo do painel lê 1x (antes lia 4x)
  const aba = SpreadsheetApp.getActive().getSheetByName(ABA_MOV);
  const n = aba ? aba.getLastRow() : 0;
  __MOVS = n > 1 ? aba.getRange(2, 1, n - 1, 8).getValues().filter(r => r[0]) : []; __MOVS_TS = Date.now();
  return __MOVS;
}
function lerFotoFunil_() {
  const aba = SpreadsheetApp.getActive().getSheetByName(ABA_FUNIL);
  const n = aba ? aba.getLastRow() : 0;
  return n > 1 ? aba.getRange(2, 1, n - 1, 9).getValues().filter(r => r[0] && !/outra\s*promotoria/i.test(String(r[3] || ''))) : [];   // v145: etapa VENDAS DE OUTRA PROMOTORIA fica fora de tudo
}
/** Horas entre duas datas sem contar sábado e domingo (horário de Brasília). */
function horasUteis_(ini, fim) {
  const SP = 3 * 3600000, DIA = 86400000;
  let t = new Date(ini).getTime(), f = new Date(fim).getTime(), ms = 0;
  while (t < f) {
    const local = t - SP;
    const fimDia = Math.floor(local / DIA) * DIA + DIA + SP;          // próxima meia-noite em SP
    const dow = new Date(local).getUTCDay();
    const ate = Math.min(fimDia, f);
    if (dow !== 0 && dow !== 6) ms += ate - t;
    t = ate;
  }
  return ms / 3600000;
}
function duracaoUtil_(h) { const d = Math.floor(h / 24), r = Math.floor(h % 24); return (d ? d + 'd ' : '') + r + 'h úteis'; }
/** Oportunidades paradas na 1ª etapa (Novo lead) há mais de 24h úteis. */
function paradosNovoLead_(foto, quando) {
  const props = PropertiesService.getScriptProperties();
  let etapas = {}; try { etapas = (JSON.parse(props.getProperty('FUNIL_ETAPAS') || '{}').etapas) || {}; } catch (e) {}
  const ids = Object.keys(etapas);
  const ordemMin = Math.min.apply(null, ids.map(k => etapas[k].ordem).concat([Infinity]));
  const primeira = ids.find(k => etapas[k].ordem === ordemMin) || props.getProperty('PIPERUN_STAGE');
  return foto.filter(r => String(r[2]) === String(primeira) && String(r[6]) === 'Aberta' && r[8])
    .map(r => ({ r, h: horasUteis_(new Date(r[8]), quando) }))
    .filter(x => x.h > 24)
    .sort((a, b) => b.h - a.h);
}
function funilResumo_() {
  const p = PropertiesService.getScriptProperties();
  if (!p.getProperty('FUNIL_ULTIMA_FOTO')) return p.getProperty('PIPERUN_TOKEN') ? 'aguardando a primeira foto' : 'PipeRun não configurado';
  const hoje = diaStr_(new Date());
  const movHoje = lerMovimentos_().filter(r => diaStr_(new Date(r[0])) === hoje).length;
  return `${lerFotoFunil_().length} oportunidades · última foto ${Utilities.formatDate(new Date(Number(p.getProperty('FUNIL_ULTIMA_FOTO'))), CFG.TZ, 'dd/MM HH:mm')} · ${movHoje} movimentação(ões) hoje` +
    (p.getProperty('RELATORIO_FUNIL_ULTIMO_DIA') ? ` · último relatório: ${p.getProperty('RELATORIO_FUNIL_ULTIMO_DIA')}` : '') +
    (p.getProperty('FUNIL_ERRO') ? ' · erro: ' + p.getProperty('FUNIL_ERRO').slice(0, 80) : '');
}

/** 7h: relatório do funil do dia anterior (e fechamento do mês no dia 1). Kalyl, Jhon e Ettore. */
function verificarRelatorioFunil_() {
  const props = PropertiesService.getScriptProperties();
  if (!props.getProperty('FUNIL_INICIO')) return;
  if (Utilities.formatDate(new Date(), CFG.TZ, 'HH:mm') < CFG.HORA_RELATORIO) return;
  const dOntem = addDias_(hojeStr_(), -1), ontem = diaStr_(dOntem);
  if (Number(props.getProperty('FUNIL_INICIO')) > new Date(ontem + 'T23:59:59-03:00').getTime()) return;   // monitoramento começou hoje
  if (props.getProperty('RELATORIO_FUNIL_ULTIMO_DIA') !== ontem) {
    if (enviarRelatorioFunil_(dOntem, false)) props.setProperty('RELATORIO_FUNIL_ULTIMO_DIA', ontem);
  }
  if (props.getProperty('RELATORIO_COBRANCA_ULTIMO_DIA') !== ontem) {
    if (enviarRelatorioFunil_(dOntem, false, 'cobranca')) props.setProperty('RELATORIO_COBRANCA_ULTIMO_DIA', ontem);
  }
  if (props.getProperty('RELATORIO_EQUIPES_ULTIMO_DIA') !== ontem && props.getProperty('FUNIL_ULTIMA_FOTO')) {
    try { if (enviarPainelEquipes_(dOntem, false)) props.setProperty('RELATORIO_EQUIPES_ULTIMO_DIA', ontem); } catch (e) { Logger.log('Desempenho por equipe (e-mail): ' + e); }
  }
  // v135: aviso aos gestores (Valdecir e Joana) — cards parados há +5 dias em Aguardando documentação (dias úteis, 1x por dia)
  const hojeD = diaStr_(hojeStr_());
  if (props.getProperty('AGDOC5_ULTIMO_DIA') !== hojeD && retrabDiaUtil_(new Date())) {
    try { avisoAgDoc5_(false); props.setProperty('AGDOC5_ULTIMO_DIA', hojeD); } catch (e) { Logger.log('Aviso Ag. doc +5 dias: ' + e); }
  }
  if (props.getProperty('RELATORIO_INTERNO_ULTIMO_DIA') !== ontem) {
    try { if (enviarRelatorioInterno_(dOntem, false)) props.setProperty('RELATORIO_INTERNO_ULTIMO_DIA', ontem); } catch (e) { Logger.log('Relatório interno: ' + e); }
  }
  const mesOntem = ontem.slice(0, 7);
  if (diaStr_(hojeStr_()).slice(0, 7) !== mesOntem && props.getProperty('RELATORIO_FUNIL_ULTIMO_MES') !== mesOntem) {
    if (enviarFechamentoFunil_(dOntem, false)) props.setProperty('RELATORIO_FUNIL_ULTIMO_MES', mesOntem);
  }
}
function modoExclusivoMenu() {
  const ui = SpreadsheetApp.getUi(); const p = PropertiesService.getScriptProperties();
  const atual = vendedoraExclusiva_();
  const r = ui.prompt('Distribuição de leads novos', `Hoje: ${atual ? 'TODOS para ' + atual : 'fila normal (rodízio)'}\n\nDigite o número:\n0. Voltar para a fila normal (rodízio entre as 4)\n` + CFG.VENDEDORAS.map((v, i) => `${i + 1}. Todos para ${v}`).join('\n'), ui.ButtonSet.OK_CANCEL);
  if (r.getSelectedButton() !== ui.Button.OK) return;
  const n = Number(r.getResponseText());
  p.deleteProperty('EXCLUSIVA_FIM');
  if (n === 0) { p.setProperty('VENDEDORA_EXCLUSIVA', ''); p.setProperty('EXCLUSIVA_INICIAL_V1', '1'); ui.alert('✅ Fila normal reativada. Ela continua de onde parou, sem perder a vez de ninguém.'); }
  else if (CFG.VENDEDORAS[n - 1]) { p.setProperty('VENDEDORA_EXCLUSIVA', CFG.VENDEDORAS[n - 1]); p.setProperty('EXCLUSIVA_INICIAL_V1', '1'); ui.alert('✅ A partir de agora todo lead novo vai para ' + CFG.VENDEDORAS[n - 1] + '.'); }
  else return ui.alert('Número inválido.');
  try { gravarStatus_(); } catch (e) {}
}
// v150: REDISTRIBUIR os Novo lead parados de um(a) vendedor(a) entre quem o Kalyl escolher (ex.: Vitor faltou → todos da Consolação).
// Mexe só em card ABERTO em Novo lead com o dono de origem (confere AGORA no PipeRun, card por card). Troca o responsável no PipeRun,
// a vendedora na planilha e nos registros. Mais antigo primeiro, um para cada, quem tem menos Novo lead recebe antes.
// Destino de outra equipe: o card vai para o Novo lead do funil da equipe dele(a).
function redistribuirAgora_(origem, destinos, segMax) {
  const props = PropertiesService.getScriptProperties();
  if (!props.getProperty('PIPERUN_TOKEN')) throw new Error('PipeRun sem token.');
  let mapaV = {}; try { mapaV = JSON.parse(props.getProperty('PIPERUN_VENDEDORAS') || '{}'); } catch (e) {}
  const semUsuario = destinos.concat([origem]).filter(v => !mapaV[v] || !mapaV[v].id);
  if (semUsuario.length) throw new Error('Sem usuário no PipeRun: ' + semUsuario.join(', '));
  const idOrigem = String(mapaV[origem].id), nomesOrigem = [semAcento_(origem), semAcento_(mapaV[origem].nome || '')];
  const foto = lerFotoFunil_();
  if (!foto.length) throw new Error('O funil ainda não foi lido (aguarde 5 min e tente de novo).');
  const cand = foto.filter(f => String(f[6]) === 'Aberta' && ehNovoLead_(f[3]) && nomesOrigem.indexOf(semAcento_(f[4])) >= 0)
    .map(f => ({ id: String(f[0]), desde: f[8] instanceof Date ? f[8].getTime() : (retrabData_(f[8]) || new Date(0)).getTime() }));
  // v207 (Kalyl 21/11): com o freio de cota a foto do funil fica velha (horas) e os leads que chegaram depois dela NÃO eram achados → "0 de N".
  // Agora busca TAMBÉM direto no PipeRun os cards abertos dessa pessoa na etapa Novo lead de cada funil (principal + equipes).
  try {
    const ja = {}; cand.forEach(c => { ja[c.id] = 1; });
    const etapasNL = [Number(props.getProperty('PIPERUN_STAGE') || 0)];
    (CFG.UNIDADES || []).forEach(u => { const k = chaveFunil_(u); if (k) { const st = Number(props.getProperty('PIPERUN_STAGE_' + k) || 0); if (st) etapasNL.push(st); } });
    etapasNL.filter((x, i, l) => x && l.indexOf(x) === i).forEach(st => {
      for (let pg = 1; pg <= 5; pg++) {
        const lst = prLista_(pr_('get', `/deals?show=200&page=${pg}&status=0&owner_id=${idOrigem}&stage_id=${st}`));
        lst.forEach(d => { if (String(d.owner_id) === idOrigem && Number(d.stage_id) === st && Number(d.status || 0) === 0 && !ja[String(d.id)]) { ja[String(d.id)] = 1;
          cand.push({ id: String(d.id), desde: new Date(String(d.created_at || '').replace(' ', 'T') + '-03:00').getTime() || 0 }); } });
        if (lst.length < 200) break;
      }
    });
  } catch (e) { Logger.log('Redistribuir (busca direta no PipeRun): ' + e); }
  cand.sort((a, b) => a.desde - b.desde);
  const qtd = {}; destinos.forEach(v => { qtd[v] = 0; });
  foto.forEach(f => { if (String(f[6]) !== 'Aberta' || !ehNovoLead_(f[3])) return; const v = destinos.find(d => semAcento_(d) === semAcento_(f[4]) || semAcento_(mapaV[d].nome || '') === semAcento_(f[4])); if (v) qtd[v]++; });
  const antes = Object.assign({}, qtd);
  const ss = SpreadsheetApp.getActive(), reg = ss.getSheetByName(CFG.ABA_REG), regs = reg ? lerRegistros_(reg) : [];
  const linhaDeal = {}; regs.forEach((r, i) => { if (r[7]) linhaDeal[String(r[7])] = { i, id: String(r[0]) }; });
  const ondeId = {};
  abasMes_().forEach(aba => { const m = mapaColunas_(aba), n = aba.getLastRow(); if (n < 2 || !m['ID'] || !m['Vendedora']) return;
    aba.getRange(2, m['ID'], n - 1, 1).getValues().forEach((x, k) => { if (x[0] !== '' && !ondeId[String(x[0])]) ondeId[String(x[0])] = { aba, linha: k + 2, col: m['Vendedora'] }; }); });
  const ets = {}, etapas = p => ets[p] = ets[p] || prLista_(pr_('get', `/stages?show=200&pipeline_id=${p}`));
  const t0 = Date.now(), feitos = [], pulados = [], para = {}; let faltou = 0;
  for (const c of cand) {
    if (Date.now() - t0 > (segMax || 270) * 1000) { faltou++; continue; }
    try {
      const j = pr_('get', '/deals/' + c.id), d = (j && j.data && (j.data.data || j.data)) || {};
      const etAgora = (etapas(d.pipeline_id).find(e => Number(e.id) === Number(d.stage_id)) || {}).name;
      if (!d.id || Number(d.status || 0) !== 0 || !ehNovoLead_(etAgora) || String(d.owner_id) !== idOrigem) { pulados.push(c.id + ' (o card já andou)'); continue; }
      const v = destinos.slice().sort((a, b) => qtd[a] - qtd[b] || destinos.indexOf(a) - destinos.indexOf(b))[0];
      const fuV = funilUnidade_(props, unidadeDe_(v)), corpo = { owner_id: Number(mapaV[v].id) };
      if (fuV.pipeline && String(fuV.pipeline) !== String(d.pipeline_id)) { corpo.pipeline_id = Number(fuV.pipeline); corpo.stage_id = Number(fuV.stage); }
      pr_('put', '/deals/' + c.id, corpo);
      if (corpo.pipeline_id) { if (fuV.proprio) marcarDealExtra_(props, c.id, fuV.pipeline); else { const m = dealsExtra_(props); delete m[c.id]; salvarDealsExtra_(props, m); } }
      const lr = linhaDeal[c.id];
      if (lr) { reg.getRange(lr.i + 2, 9).setValue(v); const pl = ondeId[lr.id]; if (pl) pl.aba.getRange(pl.linha, pl.col).setValue(v); }
      qtd[v]++; para[v] = (para[v] || 0) + 1; feitos.push(c.id);
      try { pr_('post', '/notes', { deal_id: Number(c.id), text: `🔁 <b>Redistribuído</b> de ${esc_(primeiroNome_(origem))} para ${esc_(primeiroNome_(v))} (lead parado em Novo lead).` }); } catch (e) {}
    } catch (e) { pulados.push(c.id + ' (erro: ' + String(e.message || e).slice(0, 60) + ')'); if (/429/.test(String(e))) break; }
  }
  const res = { origem, total: cand.length, feitos: feitos.length, para, antes, pulados, faltou, ts: Date.now() };
  props.setProperty('REDISTRIBUICAO_ULTIMA', JSON.stringify({ ts: res.ts, de: origem, total: res.feitos, por: para }));
  return res;
}
function redistribuirMenu() {
  const ui = SpreadsheetApp.getUi(), lista = CFG.FILA_ORDEM.slice();
  CFG.VENDEDORAS.forEach(v => { if (lista.indexOf(v) < 0) lista.push(v); });
  const eq = v => { const u = unidadeDe_(v); return u ? u.nome : ''; };
  const txt = lista.map((v, i) => `${i + 1}. ${v} (${eq(v)})`).join('\n');
  const r1 = ui.prompt('🔁 Redistribuir Novo lead — 1/2', 'De QUEM tirar os leads parados em NOVO LEAD?\nDigite o número.\n\n' + txt, ui.ButtonSet.OK_CANCEL);
  if (r1.getSelectedButton() !== ui.Button.OK) return;
  const origem = lista[Number(String(r1.getResponseText()).trim()) - 1]; if (!origem) return ui.alert('Número inválido.');
  const fora = foraDaFila_(), uo = unidadeDe_(origem);
  const padrao = lista.filter(v => v !== origem && unidadeDe_(v) === uo && fora.indexOf(v) < 0);
  const r2 = ui.prompt('🔁 Redistribuir Novo lead — 2/2', `PARA QUEM vão os Novo lead de ${origem}?\nDigite os números separados por vírgula (ex.: 2,5,7).\nDeixe EM BRANCO = todos da equipe ${uo ? uo.nome : ''} com a fila aberta: ${padrao.map(v => v.split(' ')[0]).join(', ') || '—'}.\n\n` + txt, ui.ButtonSet.OK_CANCEL);
  if (r2.getSelectedButton() !== ui.Button.OK) return;
  const t2 = String(r2.getResponseText() || '').trim();
  const destinos = (t2 ? t2.split(/[^0-9]+/).filter(Boolean).map(n => lista[Number(n) - 1]).filter(Boolean) : padrao).filter((v, i, a) => v !== origem && a.indexOf(v) === i);
  if (!destinos.length) return ui.alert('Nenhum destino válido.');
  const outra = destinos.filter(v => unidadeDe_(v) !== uo);
  if (ui.alert('Confirmar', `Tirar TODOS os Novo lead parados de ${origem} e dividir entre:\n${destinos.join('\n')}` + (outra.length ? `\n\n⚠️ ${outra.map(v => v.split(' ')[0]).join(', ')} é de outra equipe: o card muda para o funil da equipe dele(a).` : '') + '\n\nSó card aberto em Novo lead (o que já teve contato fica com ela). Continuar?', ui.ButtonSet.YES_NO) !== ui.Button.YES) return;
  const lock = menuTrava_('redistribuir', [origem, destinos], `Redistribuir Novo lead de ${origem.split(' ')[0]}`); if (!lock) return;
  let res;
  try { res = redistribuirAgora_(origem, destinos, 270); } catch (e) { return ui.alert('❌ ' + e.message); } finally { lock.releaseLock(); }
  try { gravarStatus_(); } catch (e) {}
  ui.alert(`✅ ${res.feitos} de ${res.total} Novo lead saíram de ${origem}:\n\n` + destinos.map(v => `• ${v}: +${res.para[v] || 0} (tinha ${res.antes[v] || 0} em Novo lead)`).join('\n') +
    (res.pulados.length ? `\n\nNão mexi em ${res.pulados.length} (o card já tinha andado ou deu erro).` : '') + (res.faltou ? `\n\n⏳ Faltaram ${res.faltou} (acabou o tempo): rode o comando de novo.` : '') +
    '\n\nJá está no PipeRun (responsável trocado e nota no card).');
  if (foraDaFila_().indexOf(origem) < 0 && ui.alert('Fechar a fila?', `Fechar também a fila de ${origem}? Assim ela não recebe lead novo até você abrir de novo.`, ui.ButtonSet.YES_NO) === ui.Button.YES) {
    try { filaAbrirFechar_([origem], false); ui.alert(`⏹ Fila de ${origem} FECHADA. Para voltar: menu → ▶ Fila: ABRIR a fila de um(a) vendedor(a).`); } catch (e) { ui.alert('❌ ' + e.message); }
  }
}

// ===================== v207: RESPONSÁVEL TROCADO À MÃO NO PIPERUN → PLANILHA =====================
// Pedido do Kalyl (21/11): ele troca o responsável direto no PipeRun (plantão do fim de semana). A automação lê o dono ATUAL de cada card
// aberto no PipeRun e atualiza a coluna Vendedora da planilha (e o _registros). NÃO mexe em nada no PipeRun.
// tudo=true: todos os cards abertos dos funis das equipes (menu); tudo=false: só os parados em Novo lead (automático, a cada 10 min).
function donoDoPipeRun_(props, tudo, segMax) {
  if (!props.getProperty('PIPERUN_TOKEN')) return null;
  const t0 = Date.now(); let mapaV = {}; try { mapaV = JSON.parse(props.getProperty('PIPERUN_VENDEDORAS') || '{}'); } catch (e) {}
  const porId = {}; Object.keys(mapaV).forEach(v => { if (mapaV[v] && mapaV[v].id) porId[String(mapaV[v].id)] = v; });
  const reg = SpreadsheetApp.getActive().getSheetByName(CFG.ABA_REG); if (!reg) return null;
  const regs = lerRegistros_(reg), linhaDeal = {}; regs.forEach((r, i) => { if (r[7] && r[3] === 'Verdadeiro') linhaDeal[String(r[7])] = { i, id: String(r[0]) }; });
  const ondeId = {};
  abasMes_().forEach(aba => { const m = mapaColunas_(aba), n = aba.getLastRow(); if (n < 2 || !m['ID'] || !m['Vendedora']) return;
    const ids = aba.getRange(2, m['ID'], n - 1, 1).getValues(), vs = aba.getRange(2, m['Vendedora'], n - 1, 1).getValues();
    ids.forEach((x, k) => { if (x[0] !== '' && !ondeId[String(x[0])]) ondeId[String(x[0])] = { aba, linha: k + 2, col: m['Vendedora'], v: String(vs[k][0] || '') }; }); });
  const filtros = [];
  if (tudo) { const ps = [Number(props.getProperty('PIPERUN_PIPELINE') || 0)]; funisExtras_(props).forEach(x => ps.push(Number(x.pipeline)));
    ps.filter((x, i, l) => x && l.indexOf(x) === i).forEach(p => filtros.push({ q: 'pipeline_id=' + p, ok: d => Number(d.pipeline_id) === p })); }
  else { const st = [Number(props.getProperty('PIPERUN_STAGE') || 0)]; (CFG.UNIDADES || []).forEach(u => { const k = chaveFunil_(u); if (k) st.push(Number(props.getProperty('PIPERUN_STAGE_' + k) || 0)); });
    st.filter((x, i, l) => x && l.indexOf(x) === i).forEach(x => filtros.push({ q: 'stage_id=' + x, ok: d => Number(d.stage_id) === x })); }
  const mud = [], semUsuario = {}; let lidos = 0, incompleto = false;
  filtros.forEach(f => {
    for (let pg = 1; pg <= 30; pg++) {
      if (Date.now() - t0 > (segMax || 120) * 1000) { incompleto = true; break; }
      const lst = prLista_(pr_('get', `/deals?show=200&page=${pg}&status=0&${f.q}`));
      lst.forEach(d => { if (Number(d.status || 0) !== 0 || !f.ok(d)) return; lidos++;
        const lr = linhaDeal[String(d.id)]; if (!lr) return;                                   // card fora do Projeto Hapvida (troca/ativa/SMS): não tem linha na planilha
        const v = porId[String(d.owner_id || '')]; if (!v) { if (d.owner_id) semUsuario[d.owner_id] = 1; return; }
        const pl = ondeId[lr.id];
        if (pl && semAcento_(pl.v) !== semAcento_(v)) { pl.aba.getRange(pl.linha, pl.col).setValue(v); mud.push({ deal: String(d.id), lead: lr.id, de: pl.v || '—', para: v }); pl.v = v; }
        if (semAcento_(String(regs[lr.i][8] || '')) !== semAcento_(v)) { reg.getRange(lr.i + 2, 9).setValue(v); regs[lr.i][8] = v; }
      });
      if (lst.length < 200) break;
    }
  });
  const res = { lidos, mud, incompleto, semUsuario: Object.keys(semUsuario).length, ts: Date.now() };
  if (mud.length || tudo) {
    const por = {}; mud.forEach(m => { const k = primeiroNome_(m.de) + '→' + primeiroNome_(m.para); por[k] = (por[k] || 0) + 1; });
    props.setProperty('DONO_PR_RES', `${Utilities.formatDate(new Date(), CFG.TZ, 'dd/MM HH:mm')}: ${mud.length} lead(s) com a Vendedora atualizada na planilha (${Object.keys(por).map(k => k + ' ' + por[k]).join(', ') || 'nenhuma diferença'}) · ${lidos} card(s) abertos conferidos${incompleto ? ' · incompleto (roda de novo)' : ''}`);
  }
  if (mud.length) try { const a = abaOculta_('_dono_piperun', ['Quando', 'Card', 'Lead', 'Era', 'Ficou'], true), ini = a.getLastRow() + 1; garantirLinhas_(a, ini + mud.length - 1);
    a.getRange(ini, 1, mud.length, 5).setValues(mud.map(m => [new Date(), m.deal, m.lead, m.de, m.para])); } catch (e) {}
  return res;
}
function donoDoPipeRunMenu() {
  const ui = SpreadsheetApp.getUi();
  const lock = menuTrava_('donoPipeRun', [], 'Planilha ← responsável do PipeRun'); if (!lock) return;
  let r; try { r = donoDoPipeRun_(PropertiesService.getScriptProperties(), true, 240); } catch (e) { return ui.alert('❌ ' + e.message); } finally { lock.releaseLock(); }
  if (!r) return ui.alert('PipeRun não configurado.');
  const ex = r.mud.slice(0, 25).map(m => `• lead ${m.lead}: ${primeiroNome_(m.de) || '—'} → ${primeiroNome_(m.para)}`).join('\n');
  ui.alert(`✅ ${r.mud.length} lead(s) com a Vendedora atualizada na planilha (de ${r.lidos} cards abertos conferidos no PipeRun).` + (ex ? '\n\n' + ex + (r.mud.length > 25 ? `\n… e mais ${r.mud.length - 25} (lista completa na aba oculta _dono_piperun)` : '') : '') +
    (r.incompleto ? '\n\n⏳ Acabou o tempo: rode de novo para terminar.' : '') + '\n\nNada foi mudado no PipeRun.');
}

function testarRelatorioFunilMenu() {
  const ui = SpreadsheetApp.getUi();
  try {
    const lock = LockService.getScriptLock();           // não roda junto com a rodada automática (evita movimento duplicado)
    if (lock.tryLock(60000)) { try { monitorarFunil_(); } finally { lock.releaseLock(); } }
    enviarRelatorioFunil_(hojeStr_(), true);
    enviarRelatorioFunil_(hojeStr_(), true, 'cobranca');
    ui.alert('📧 Testes enviados para ' + destinatarios_('EMAIL_ERRO') + ':\n• relatório do funil (dia de hoje, até agora)\n• pendências da equipe (o e-mail do Valdecir — só chega se houver pendência)');
  } catch (e) { ui.alert('❌ ' + e.message); }
}
function testarRelatorioFunil() { enviarRelatorioFunil_(addDias_(hojeStr_(), -1), true); }

/** Entradas nas etapas-chave dentro do período: {etapa: {qtd, valor}} + total de movimentações. */
function contarEntradas_(movs, a, b) {
  const out = { total: 0, oport: {} };
  ETAPAS_CHAVE.forEach(e => { out[e.nome] = { qtd: 0, valor: 0, vidas: 0 }; });
  const vd = vidasMapa_();
  movs.forEach(r => {
    const d = diaStr_(new Date(r[0]));
    if (d < a || d > b) return;
    const ev = eventosHapvida_(r); if (!ev.length) return;   // movimento entre etapas internas não conta
    out.total += ev.length; out.oport[String(r[1])] = 1;
    ev.forEach(k => { if (out[k]) { out[k].qtd++; out[k].valor += Number(r[6]) || 0; out[k].vidas += vd(r[1]); } });
  });
  out.oportunidades = Object.keys(out.oport).length;
  return out;
}
function tabelaEtapas_(k, rotQtd) {
  if (!ETAPAS_CHAVE.some(e => k[e.nome].qtd > 0)) return `<div style="font-size:13px;color:#6B7280;padding:6px 0;">Nenhuma entrada nas etapas acompanhadas neste período.</div>`;
  const th = t => `<td align="center" bgcolor="${CFG.AZUL}" style="background-color:${CFG.AZUL};padding:8px 6px;font-size:11px;color:#FFFFFF;font-weight:bold;">${t}</td>`;
  return `<table width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #DBE4FF;">
    <tr>${th('ETAPA')}${th(rotQtd)}${th('VALOR MENSAL')}${th('VIDAS')}</tr>
    ${ETAPAS_CHAVE.filter(e => k[e.nome].qtd > 0).map(e => `<tr>
      <td style="padding:9px 8px;border-bottom:1px solid #EEF2FF;font-size:13px;color:#111;"><b>${e.nome}</b></td>
      <td align="center" style="padding:9px 8px;border-bottom:1px solid #EEF2FF;font-size:15px;font-weight:bold;color:${CFG.AZUL};">${k[e.nome].qtd}</td>
      <td align="center" style="padding:9px 8px;border-bottom:1px solid #EEF2FF;font-size:14px;font-weight:bold;color:#059669;">${brl_(k[e.nome].valor)}</td>
      <td align="center" style="padding:9px 8px;border-bottom:1px solid #EEF2FF;font-size:14px;font-weight:bold;color:#7C3AED;">${k[e.nome].vidas || 0}</td></tr>`).join('')}
    <tr><td bgcolor="#F1F5FF" style="background-color:#F1F5FF;padding:9px 8px;font-size:13px;color:#111;"><b>TOTAL</b></td>
      <td align="center" bgcolor="#F1F5FF" style="background-color:#F1F5FF;padding:9px 8px;font-size:15px;font-weight:bold;color:${CFG.AZUL};">${ETAPAS_CHAVE.reduce((t, e) => t + k[e.nome].qtd, 0)}</td>
      <td align="center" bgcolor="#F1F5FF" style="background-color:#F1F5FF;padding:9px 8px;font-size:14px;font-weight:bold;color:#059669;">${brl_(ETAPAS_CHAVE.reduce((t, e) => t + k[e.nome].valor, 0))}</td>
      <td align="center" bgcolor="#F1F5FF" style="background-color:#F1F5FF;padding:9px 8px;font-size:15px;font-weight:bold;color:#7C3AED;">${ETAPAS_CHAVE.reduce((t, e) => t + (k[e.nome].vidas || 0), 0)}</td></tr>
  </table>`;
}
/** Posição atual de todas as etapas do funil (etapas acompanhadas em destaque). */
function tabelaPosicao_(linhas) {
  if (!linhas.some(l => l.qtd > 0)) return destaque_('Nenhuma oportunidade aberta no funil neste momento.');
  const th = t => `<td align="center" bgcolor="${CFG.AZUL}" style="background-color:${CFG.AZUL};padding:8px 6px;font-size:11px;color:#FFFFFF;font-weight:bold;">${t}</td>`;
  const tot = linhas.reduce((t, l) => ({ qtd: t.qtd + l.qtd, valor: t.valor + l.valor, vidas: t.vidas + (l.vidas || 0) }), { qtd: 0, valor: 0, vidas: 0 });
  const comV = linhas.some(l => l.vidas != null);
  const tdV = (v, bg, tam) => comV ? `<td align="center" bgcolor="${bg}" style="background-color:${bg};padding:8px;border-bottom:1px solid #EEF2FF;font-size:${tam || 14}px;font-weight:bold;color:#7C3AED;">${v || 0}</td>` : '';
  return `<table width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #DBE4FF;">
    <tr>${th('ETAPA')}${th('QTD.')}${th('VALOR MENSAL')}${comV ? th('VIDAS') : ''}</tr>
    ${linhas.filter(l => l.qtd > 0).map(l => { const chave = !!etapaChave_(l.nome); const bg = chave ? '#F8FAFF' : '#FFFFFF';
      return `<tr><td bgcolor="${bg}" style="background-color:${bg};padding:8px 8px;border-bottom:1px solid #EEF2FF;font-size:13px;color:#111;">${chave ? '<b>' + esc_(l.nome) + '</b>' : esc_(l.nome)}</td>
      <td align="center" bgcolor="${bg}" style="background-color:${bg};padding:8px;border-bottom:1px solid #EEF2FF;font-size:15px;font-weight:bold;color:${l.qtd ? CFG.AZUL : '#9CA3AF'};">${l.qtd}</td>
      <td align="center" bgcolor="${bg}" style="background-color:${bg};padding:8px;border-bottom:1px solid #EEF2FF;font-size:14px;font-weight:bold;color:${l.valor ? '#059669' : '#9CA3AF'};">${brl_(l.valor)}</td>${tdV(l.vidas, bg)}</tr>`; }).join('')}
    <tr><td bgcolor="#F1F5FF" style="background-color:#F1F5FF;padding:9px 8px;font-size:13px;"><b>TOTAL NO FUNIL</b></td>
      <td align="center" bgcolor="#F1F5FF" style="background-color:#F1F5FF;padding:9px;font-size:15px;font-weight:bold;color:${CFG.AZUL};">${tot.qtd}</td>
      <td align="center" bgcolor="#F1F5FF" style="background-color:#F1F5FF;padding:9px;font-size:14px;font-weight:bold;color:#059669;">${brl_(tot.valor)}</td>${tdV(tot.vidas, '#F1F5FF', 15)}</tr>
  </table>`;
}
/** Resumo lado a lado: quanto entrou em cada etapa no dia × total acumulado desde o início do monitoramento. */
function tabelaHojeTotal_(D, T) {
  if (!ETAPAS_CHAVE.some(e => D[e.nome].qtd > 0 || T[e.nome].qtd > 0)) return destaque_('Nenhuma oportunidade entrou nas etapas acompanhadas até agora.');
  const th = t => `<td align="center" bgcolor="${CFG.AZUL}" style="background-color:${CFG.AZUL};padding:8px 6px;font-size:11px;color:#FFFFFF;font-weight:bold;">${t}</td>`;
  const cel = (k, cor) => `<td align="center" style="padding:9px 6px;border-bottom:1px solid #EEF2FF;font-size:13px;color:#111;"><b style="font-size:15px;color:${cor};">${k.qtd}</b><br><span style="color:#059669;font-weight:bold;">${brl_(k.valor)}</span>${k.vidas != null ? `<br><span style="color:#7C3AED;font-size:11px;font-weight:bold;">${k.vidas} vida(s)</span>` : ''}</td>`;
  const soma = K => ETAPAS_CHAVE.reduce((t, e) => ({ qtd: t.qtd + K[e.nome].qtd, valor: t.valor + K[e.nome].valor }), { qtd: 0, valor: 0 });
  return `<table width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #DBE4FF;">
    <tr>${th('ETAPA')}${th('MOVIDOS NO DIA')}${th('TOTAL ACUMULADO')}</tr>
    ${ETAPAS_CHAVE.filter(e => D[e.nome].qtd > 0 || T[e.nome].qtd > 0).map(e => `<tr><td style="padding:9px 8px;border-bottom:1px solid #EEF2FF;font-size:13px;color:#111;"><b>${e.nome}</b></td>${cel(D[e.nome], CFG.AZUL)}${cel(T[e.nome], '#111')}</tr>`).join('')}
    <tr><td bgcolor="#F1F5FF" style="background-color:#F1F5FF;padding:9px 8px;font-size:13px;"><b>TOTAL</b></td>${(() => { const a = soma(D), b = soma(T);
      return `<td align="center" bgcolor="#F1F5FF" style="background-color:#F1F5FF;padding:9px 6px;font-size:13px;"><b style="font-size:15px;color:${CFG.AZUL};">${a.qtd}</b><br><b style="color:#059669;">${brl_(a.valor)}</b></td><td align="center" bgcolor="#F1F5FF" style="background-color:#F1F5FF;padding:9px 6px;font-size:13px;"><b style="font-size:15px;">${b.qtd}</b><br><b style="color:#059669;">${brl_(b.valor)}</b></td>`; })()}</tr>
  </table>`;
}

function enviarRelatorioFunil_(dRef, teste, modo, unidade) {
  if (modo === 'cobranca' && !unidade && (CFG.UNIDADES || []).length) {
    // pendências: um e-mail por unidade, cada gestor(a) só com o próprio time (Valdecir → Mogi, Joana → Consolação)
    let ok = true;
    const props0 = PropertiesService.getScriptProperties();
    CFG.UNIDADES.forEach(u => {
      if (!teste && !emailGestor_(u)) return;
      const k = 'COBR_OK_' + diaStr_(dRef) + '_' + semAcento_(u.nome).replace(/[^a-z]/g, '');
      if (!teste && props0.getProperty(k) === '1') return;                  // já enviado (rodada anterior cortada no meio): não repete
      try { if (enviarRelatorioFunil_(dRef, teste, 'cobranca', u)) { if (!teste) props0.setProperty(k, '1'); } else ok = false; }
      catch (e) { ok = false; Logger.log('Pendências ' + u.nome + ': ' + e); }
    });
    return ok;
  }
  const para = destinatarios_('EMAIL_FUNIL') || destinatarios_('EMAIL_ERRO');
  if (!para) return true;
  const props = PropertiesService.getScriptProperties();
  const dia = diaStr_(dRef), fmt = d => Utilities.formatDate(d, CFG.TZ, 'dd/MM/yyyy');
  const dow = diaSemana_(dRef);
  const semIni = addDias_(dRef, -dow), semFim = addDias_(semIni, 6);
  const mesIni = meioDia_(Utilities.formatDate(dRef, CFG.TZ, 'yyyy-MM-01'));
  const mesFim = addDias_(meioDia_(Utilities.formatDate(addDias_(mesIni, 32), CFG.TZ, 'yyyy-MM-01')), -1);
  const movs = lerMovimentos_();
  const ate = x => (diaStr_(x) < dia ? diaStr_(x) : dia);
  const D = contarEntradas_(movs, dia, dia), S = contarEntradas_(movs, diaStr_(semIni), ate(semFim)), M = contarEntradas_(movs, diaStr_(mesIni), ate(mesFim));
  const T = contarEntradas_(movs, '0000-00-00', dia);                       // acumulado desde o início do monitoramento
  const doDia = movs.filter(r => diaStr_(new Date(r[0])) === dia).sort((x, y) => new Date(x[0]) - new Date(y[0]));

  // posição atual das etapas-chave + valores zerados
  const foto = lerFotoFunil_();
  const pos = {}; ETAPAS_CHAVE.forEach(e => { pos[e.nome] = { qtd: 0, valor: 0, vidas: 0 }; });
  const zerados = [];
  // cobrança de valor: só da etapa NEGOCIAÇÃO em diante (Ponto de atenção fica de fora)
  let etZ = {}; try { etZ = (JSON.parse(props.getProperty('FUNIL_ETAPAS') || '{}').etapas) || {}; } catch (e) {}
  // a partir de FOLLOW UP (antiga Negociação | F. Up); "Negociação com estudo" fica de fora
  const idNeg = Object.keys(etZ).find(id => /follow|f\. ?up/.test(semAcento_(etZ[id].nome))) || Object.keys(etZ).find(id => /negociacao/.test(semAcento_(etZ[id].nome)) && !/estudo/.test(semAcento_(etZ[id].nome)));
  const ordemNeg = idNeg ? etZ[idNeg].ordem : null;
  const cobraValor = r => {
    if (ehPontoAtencao_(r[3]) || String(r[6]) === 'Perdida') return false;
    const et = etZ[String(r[2])];
    if (ordemNeg != null && et) return et.ordem >= ordemNeg;
    return ['Follow up', 'Aguardando documentação', 'Em contrato', 'Standby', 'Implantado'].indexOf(etapaChave_(r[3])) >= 0;   // sem a lista de etapas: etapas-chave depois de Reunião
  };
  foto.forEach(r => {
    if (cobraValor(r) && !(Number(r[5]) > 0)) zerados.push(r);
    const e = etapaChave_(r[3]);
    if (!e || String(r[6]) === 'Perdida') return;
    pos[e].qtd++; pos[e].valor += Number(r[5]) || 0; pos[e].vidas += vidasMapa_()(r[0]);
  });
  let parados = paradosNovoLead_(foto, new Date());
  let avancados = []; try { avancados = orcamentosAvancados_(foto, etZ); } catch (e) { Logger.log('Orçamentos avançados: ' + e); }
  if (unidade) {                                        // só o time da unidade (pelo responsável do card)
    const doTime = nome => unidadeDe_(nome) === unidade;
    for (let k = zerados.length - 1; k >= 0; k--) if (!doTime(zerados[k][4])) zerados.splice(k, 1);
    parados = parados.filter(x => doTime(x.r[4]));
    avancados = avancados.filter(a => doTime(a.resp));
  }
  // 1ª vez com esta regra: o que já estava em Ponto de atenção até ontem já foi reportado (não repete)
  if (props.getProperty('PA_V1') !== '1' && !teste) {
    try { marcarPAReportados_(casosPontoAtencao_(foto, movs, diaStr_(addDias_(dRef, -1)))); } catch (e) {}
    props.setProperty('PA_V1', '1');
  }
  let atencao = []; try { atencao = casosPontoAtencao_(foto, movs, dia); } catch (e) { Logger.log('Ponto de atenção: ' + e); }
  const fmtDH = d => { const t = d instanceof Date ? d : new Date(d); return isNaN(t) ? '' : Utilities.formatDate(t, CFG.TZ, "dd/MM/yyyy 'às' HH:mm"); };
  const blocoAtencao = blocoAtencao_(atencao, '🚩 Ponto de atenção — novos para reportar à Hapvida',
    'Casos que a equipe moveu para PONTO DE ATENÇÃO e ainda não foram enviados (ex.: cliente diz que já contratou e não deveria ter virado lead). Os já enviados não se repetem; o fechamento do mês traz todos.');
  // posição de TODAS as etapas do funil, na ordem do PipeRun (abertas; perdidas/ganhas fora)
  let etapasF = {}; try { etapasF = (JSON.parse(props.getProperty('FUNIL_ETAPAS') || '{}').etapas) || {}; } catch (e) {}
  const ordemEt = Object.keys(etapasF).sort((a, b) => etapasF[a].ordem - etapasF[b].ordem);
  const posTodas = {}; ordemEt.forEach(id => { posTodas[id] = { nome: etapasF[id].nome, qtd: 0, valor: 0 }; });
  foto.forEach(r => {
    if (String(r[6]) === 'Perdida') return;              // v90: Em contrato / Implantado ficam GANHA e continuam na posição
    const id = String(r[2]);
    if (!posTodas[id]) { posTodas[id] = { nome: String(r[3]), qtd: 0, valor: 0 }; ordemEt.push(id); }
    posTodas[id].qtd++; posTodas[id].valor += Number(r[5]) || 0;
  });
  const fotoEm = props.getProperty('FUNIL_ULTIMA_FOTO') ? Utilities.formatDate(new Date(Number(props.getProperty('FUNIL_ULTIMA_FOTO'))), CFG.TZ, "dd/MM 'às' HH:mm") : '';

  const MAX = 120;
  const td = (t, extra) => `<td style="padding:8px 6px;border-bottom:1px solid #EEF2FF;font-size:12px;color:#111;vertical-align:top;${extra || ''}">${t}</td>`;
  const th = t => `<td bgcolor="${CFG.AZUL}" style="background-color:${CFG.AZUL};padding:8px 6px;font-size:11px;color:#FFFFFF;font-weight:bold;">${t}</td>`;
  // resumo: quantas foram para cada etapa + botão que abre a aba com todas as movimentações do dia
  const movAbaRef = SpreadsheetApp.getActive().getSheetByName(ABA_MOV);
  let linkMov = SpreadsheetApp.getActive().getUrl();
  if (movAbaRef) {
    let primeira = 2;
    try { const datas = movAbaRef.getRange(2, 1, Math.max(movAbaRef.getLastRow() - 1, 1), 1).getValues();
      const k = datas.findIndex(x => x[0] && diaStr_(new Date(x[0])) === dia); if (k >= 0) primeira = k + 2; } catch (e) {}
    linkMov += `#gid=${movAbaRef.getSheetId()}&range=A${primeira}`;
  }
  // visão da Hapvida: só os grupos (saída de Novo lead = Tratativa iniciada; etapas internas não aparecem)
  const porDestino = {}; let nEventos = 0;
  doDia.forEach(r => eventosHapvida_(r).forEach(g => { porDestino[g] = (porDestino[g] || 0) + 1; nEventos++; }));
  const resumoMov = nEventos ? `<table width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #DBE4FF;">
      <tr>${th('FORAM PARA')}${th('QTD.')}</tr>
      ${ETAPAS_CHAVE.map(e => e.nome).filter(g => porDestino[g]).map(dst => `<tr>${td('<b>' + esc_(dst) + '</b>')}${td(`<b style="color:${CFG.AZUL};font-size:14px;">${porDestino[dst]}</b>`, 'text-align:center;width:80px;')}</tr>`).join('')}
    </table>`
    : destaque_('Nenhuma oportunidade avançou nas etapas acompanhadas neste dia.');
  const tabelaMov = doDia.length ? `<table width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #DBE4FF;">
      <tr>${th('HORA')}${th('LEAD')}${th('MOVIMENTO')}${th('RESPONSÁVEL')}${th('VALOR')}</tr>
      ${doDia.slice(0, MAX).map(r => `<tr>${td(Utilities.formatDate(new Date(r[0]), CFG.TZ, 'HH:mm'))}${td(esc_(r[2]))}
        ${td(`${esc_(r[3])} <b style="color:${CFG.AZUL};">→</b> <b>${esc_(r[4])}</b>`)}${td(esc_(r[5] || '—'))}
        ${td(Number(r[6]) > 0 ? brl_(r[6]) : '<span style="color:#DC2626;">R$ 0,00</span>', 'white-space:nowrap;')}</tr>`).join('')}
    </table>${doDia.length > MAX ? destaque_(`➕ E mais <b>${doDia.length - MAX}</b> movimentações neste dia.`) : ''}`
    : destaque_('Nenhuma oportunidade mudou de etapa neste dia.');
  // ---- blocos de alerta em tabela (mesmo padrão visual) ----
  const separa = t => { const p = String(t || '').split(' | '); return { nome: p[0] || '', tel: p.slice(1).join(' | ') }; };
  const curtoEtapa = n => etapaChave_(n) || String(n || '');
  const cartaoAlerta = (cor, fundo, titulo, sub, cab, linhas, extra) => `
    <table width="100%" cellpadding="0" cellspacing="0" style="margin:20px 0;border:1px solid ${cor};border-radius:8px;">
      <tr><td bgcolor="${fundo}" style="background-color:${fundo};padding:14px 16px 10px 16px;border-radius:8px 8px 0 0;">
        <div style="font-size:15px;font-weight:bold;color:#111;">${titulo}</div>
        <div style="font-size:12px;color:#6B7280;margin-top:3px;">${sub}</div>${extra || ''}</td></tr>
      <tr><td style="padding:0;">
        <table width="100%" cellpadding="0" cellspacing="0">
          <tr>${cab.map(c => `<td bgcolor="${cor}" style="background-color:${cor};padding:8px 10px;font-size:11px;color:#FFFFFF;font-weight:bold;${c[1] || ''}">${c[0]}</td>`).join('')}</tr>
          ${linhas.map((l, k) => `<tr>${l.map((v, c) => `<td bgcolor="${k % 2 ? '#FAFAFA' : '#FFFFFF'}" style="background-color:${k % 2 ? '#FAFAFA' : '#FFFFFF'};padding:8px 10px;border-top:1px solid #F1F1F1;font-size:12px;color:#111;vertical-align:top;${(cab[c] || [])[1] || ''}">${v}</td>`).join('')}</tr>`).join('')}
        </table></td></tr>
    </table>`;
  const LIM = 60;
  const blocoZerados = zerados.length ? cartaoAlerta('#DC2626', '#FEF2F2',
    `⚠️ ${zerados.length} oportunidade(s) com valor R$ 0,00`,
    'Da etapa Negociação em diante, sem o valor mensal preenchido — peça para a responsável preencher no PipeRun.',
    [['CLIENTE'], ['TELEFONE', 'white-space:nowrap;'], ['ETAPA'], ['RESPONSÁVEL']],
    zerados.slice(0, LIM).map(r => { const x = separa(r[1]); return [`<b>${esc_(x.nome)}</b>`, esc_(x.tel), esc_(curtoEtapa(r[3])), esc_(r[4] || '—')]; })
      .concat(zerados.length > LIM ? [[`… e mais ${zerados.length - LIM}`, '', '', '']] : [])) : '';
  const porResp = (() => { const c = {}; parados.forEach(x => { const k = x.r[4] || 'sem responsável'; c[k] = (c[k] || 0) + 1; });
    return Object.keys(c).sort((a, b) => c[b] - c[a]).map(k => `<span style="display:inline-block;background-color:#FFFFFF;border:1px solid #FCD34D;border-radius:12px;padding:2px 10px;margin:6px 6px 0 0;font-size:12px;color:#92400E;">${esc_(k)} <b>${c[k]}</b></span>`).join(''); })();
  const blocoParados = parados.length ? cartaoAlerta('#D97706', '#FFFBEB',
    `⏳ ${parados.length} lead(s) parados em Novo lead há mais de 24h úteis`,
    'Sábado e domingo não contam. Mais antigos primeiro.',
    [['CLIENTE'], ['TELEFONE', 'white-space:nowrap;'], ['RESPONSÁVEL'], ['DESDE', 'white-space:nowrap;'], ['PARADO HÁ', 'white-space:nowrap;text-align:right;']],
    parados.slice(0, LIM).map(x => { const y = separa(x.r[1]); return [`<b>${esc_(y.nome)}</b>`, esc_(y.tel), esc_(x.r[4] || '—'),
      Utilities.formatDate(new Date(x.r[8]), CFG.TZ, 'dd/MM HH:mm'), `<b style="color:#B45309;">${duracaoUtil_(x.h).replace(' úteis', '')}</b>`]; })
      .concat(parados.length > LIM ? [[`… e mais ${parados.length - LIM}`, '', '', '', '']] : []),
    `<div style="margin-top:2px;">${porResp}</div>`) : destaque_('✅ Nenhum lead parado em Novo lead há mais de 24h úteis.');
  const blocoAvancados = avancados.length ? cartaoAlerta('#7C3AED', '#F5F3FF',
    `📝 ${avancados.length} cliente(s) com orçamento já assinado/processado na Hapvida e card atrasado no PipeRun`,
    'O orçamento já avançou no Assistente de Vendas, mas o card ainda está antes de Documentação | Contrato — peça para a responsável atualizar a etapa.',
    [['CLIENTE'], ['TELEFONE', 'white-space:nowrap;'], ['ORÇAMENTO NA HAPVIDA'], ['ETAPA NO PIPERUN'], ['RESPONSÁVEL']],
    avancados.map(a => [`<b>${esc_(a.nome)}</b>`, esc_(a.tel), `<b style="color:#7C3AED;">${esc_(a.status)}</b>${a.nu ? `<br><span style="color:#6B7280;">nº ${esc_(a.nu)}</span>` : ''}`, esc_(a.etapa), esc_(a.resp || '—')])) : '';
  if (modo === 'blocos') return { blocoZerados, blocoParados, blocoAvancados, zerados: zerados.length, parados: parados.length };
  if (modo === 'cobranca') {
    // e-mail enxuto para o Valdecir: valor zerado + parados em Novo lead + orçamento avançado com card atrasado (não envia se não houver nada)
    if (!zerados.length && !parados.length && !avancados.length) return true;
    const paraC = teste ? destinatarios_('EMAIL_ERRO') : unidade ? emailGestor_(unidade) : destinatarios_('EMAIL_COBRANCA');
    if (!paraC) return true;
    const htmlC = layout_({
      rotulo: 'W3G CONSULTORIA · FUNIL HAPVIDA' + (unidade ? ' · ' + unidade.nome.toUpperCase() : ''),
      titulo: 'Pendências da equipe' + (unidade ? ' — ' + unidade.nome : ''),
      subtitulo: `Situação em ${Utilities.formatDate(new Date(), CFG.TZ, "dd/MM/yyyy 'às' HH:mm")}`,
      stats: [[zerados.length, 'VALOR R$ 0,00'], [parados.length, 'PARADOS +24H']].concat(avancados.length ? [[avancados.length, 'ETAPA ATRASADA']] : []),
      corpo: `<p style="font-size:15px;color:#444;line-height:1.6;margin-top:0;">Olá 👋<br><br>Pendências das oportunidades do <b>projeto Hapvida</b> no PipeRun para cobrar da equipe hoje.</p>
        ${blocoAvancados}${blocoZerados}${parados.length ? blocoParados : ''}`,
      botao: ['Abrir planilha →', SpreadsheetApp.getActive().getUrl()],
      rodape: 'Envio automático diário às 7h, só quando há pendência.',
    });
    return enviar_(paraC, `${teste ? '[TESTE ' + Utilities.formatDate(new Date(), CFG.TZ, 'HH:mm') + '] ' : ''}📋 Pendências da equipe${unidade ? ' ' + unidade.nome : ''} — ${zerados.length ? zerados.length + ' sem valor' : ''}${zerados.length && parados.length ? ' · ' : ''}${parados.length ? parados.length + ' parados +24h' : ''}`, htmlC, teste ? '' : destinatarios_('EMAIL_COBRANCA_CC'));
  }
  const bloco = (titulo, ini, fim, k, fechado) => `
    <table width="100%" cellpadding="0" cellspacing="0" bgcolor="#FFFFFF" style="border:1px solid #DBE4FF;border-radius:8px;margin:0 0 16px 0;background-color:#FFFFFF;">
      <tr><td bgcolor="#F8FAFF" style="padding:14px 16px 10px 16px;background-color:#F8FAFF;border-radius:8px 8px 0 0;border-bottom:1px solid #E5ECFF;">
        <div style="font-size:14px;font-weight:bold;color:#111;">${titulo} · ${k.total} movimentação(ões) em ${k.oportunidades} oportunidade(s)</div>
        <div style="font-size:12px;color:#6B7280;margin-top:2px;">${fmt(ini)} 00h00 até ${fmt(fim)} 23h59${fechado ? '' : ' · <i>parcial até ' + fmt(dRef) + ' 23h59</i>'}</div>
      </td></tr>
      <tr><td style="padding:12px 16px 14px 16px;">${tabelaEtapas_(k, 'ENTRARAM')}</td></tr>
    </table>`;
  let secOrc = null;
  try { secOrc = secaoOrcamentos_([['📅 Dia', dia, dia, fmt(dRef)], ['🗓️ Semana', diaStr_(semIni), ate(semFim), `${fmt(semIni)} a ${fmt(semFim)}${diaStr_(semFim) <= dia ? '' : ' (parcial)'}`],
    ['📆 Mês', diaStr_(mesIni), ate(mesFim), `${fmt(mesIni)} a ${fmt(mesFim)}${diaStr_(mesFim) <= dia ? '' : ' (parcial)'}`]], dia); } catch (e) { Logger.log('Orçamentos no relatório: ' + e); }
  const inicio = Number(props.getProperty('FUNIL_INICIO') || 0);
  const avisoInicio = inicio && diaStr_(new Date(inicio)) >= diaStr_(mesIni)
    ? destaque_(`ℹ️ Monitoramento do funil iniciado em ${Utilities.formatDate(new Date(inicio), CFG.TZ, "dd/MM/yyyy 'às' HH:mm")}: movimentos anteriores não aparecem nos totais.`) : '';
  const corpo = `
    <p style="font-size:15px;color:#444;line-height:1.6;margin-top:0;">Olá 👋<br><br>
      Movimentações das oportunidades do <b>projeto Hapvida</b> (vindas da planilha) no funil <b>${esc_(props.getProperty('PIPERUN_PIPELINE_NOME') || '')}</b> em <b>${DIAS[dow]}, ${fmt(dRef)}</b>. <b>Tratativa iniciada</b> = oportunidades que saíram de Novo lead.</p>
    ${secOrc ? secOrc.html : ''}
    ${blocoAtencao}
    <div style="font-size:14px;font-weight:bold;color:#111;margin:24px 0 8px 0;">💰 Movidos no dia × total acumulado <span style="font-weight:normal;color:#6B7280;font-size:12px;">(acumulado desde ${Utilities.formatDate(new Date(Number(props.getProperty('FUNIL_INICIO') || Date.now())), CFG.TZ, 'dd/MM/yyyy')})</span></div>
    ${tabelaHojeTotal_(D, T)}
    <div style="font-size:14px;font-weight:bold;color:#111;margin:24px 0 8px 0;">🔄 Movimentações do dia: <span style="color:${CFG.AZUL};font-size:18px;">${nEventos}</span></div>
    ${resumoMov}
    <div style="font-size:14px;font-weight:bold;color:#111;margin:28px 0 8px 0;">📍 Posição atual das etapas <span style="font-weight:normal;color:#6B7280;font-size:12px;">(foto de ${fotoEm})</span></div>
    ${tabelaPosicao_(ETAPAS_CHAVE.map(e => ({ nome: e.nome, qtd: pos[e.nome].qtd, valor: pos[e.nome].valor, vidas: pos[e.nome].vidas })))}
    <div style="font-size:14px;font-weight:bold;color:#111;margin:28px 0 8px 0;">📊 Entradas nas etapas</div>
    ${bloco('📅 Diário', dRef, dRef, D, true)}
    ${bloco('🗓️ Semanal', semIni, semFim, S, diaStr_(semFim) <= dia)}
    ${bloco('📆 Mensal', mesIni, mesFim, M, diaStr_(mesFim) <= dia)}
    ${avisoInicio}`;
  const html = layout_({
    rotulo: 'W3G CONSULTORIA · FUNIL HAPVIDA',
    titulo: 'Movimentações do Funil',
    subtitulo: `Referente a ${DIAS[dow]}, ${fmt(dRef)}`,
    stats: [[D['Tratativa iniciada'].qtd, 'TRATATIVAS INICIADAS'], [nEventos, 'MOVIMENTAÇÕES']].concat(secOrc ? [[secOrc.res[0].o.clientes, 'ORÇAMENTOS NO DIA']] : []).concat(atencao.length ? [[atencao.length, '🚩 ATENÇÃO']] : []),
    corpo,
    botao: ['Abrir planilha →', SpreadsheetApp.getActive().getUrl()],
    rodape: 'Relatório automático com dados reais do PipeRun' + (secOrc ? ' e do Assistente de Vendas.' : '.'),
  });
  const ok = enviar_(teste ? destinatarios_('EMAIL_ERRO') : para, `${teste ? '[TESTE ' + Utilities.formatDate(new Date(), CFG.TZ, 'HH:mm') + '] ' : ''}🔄 Movimentações do funil — ${fmt(dRef)}`, html);
  if (ok && !teste) try { marcarPAReportados_(atencao); } catch (e) {}
  return ok;
}

/** Clientes com orçamento assinado/processado (status 12, 3, 8, 9) cujo card aberto está antes de Documentação | Contrato. */
function orcamentosAvancados_(foto, etapas) {
  const aba = SpreadsheetApp.getActive().getSheetByName(ABA_ORC);
  if (!aba || aba.getLastRow() < 2) return [];
  const idDoc = Object.keys(etapas).find(id => /documentacao/.test(semAcento_(etapas[id].nome)));
  if (!idDoc) return [];
  const ordemDoc = etapas[idDoc].ordem, porDeal = {};
  foto.forEach(r => { porDeal[String(r[0])] = r; });
  const out = [];
  aba.getRange(2, 1, aba.getLastRow() - 1, 9).getValues().forEach(o => {
    const cod = parseInt(String(o[4]), 10), f = porDeal[String(o[7])];
    if ([12, 3, 8, 9].indexOf(cod) < 0 || !f || String(f[6]) !== 'Aberta' || ehPontoAtencao_(f[3])) return;
    const et = etapas[String(f[2])]; if (!et || et.ordem >= ordemDoc) return;
    const p = String(f[1] || '').split(' | ');
    out.push({ nome: String(o[1] || '') || p[0], tel: String(o[2] || p.slice(1).join(' | ')), status: String(o[4]), nu: String(o[3] || ''), etapa: String(f[3]), resp: String(f[4] || '') });
  });
  return out;
}

// ===================== DESEMPENHO DA EQUIPE (interno W3G — a Hapvida não recebe) =====================

/** Minutos entre dois instantes contando só o horário comercial (8h–20h, todos os dias — o plantão cobre o fim de semana). */
function minutosComerciais_(ini, fim) {
  let t = ini.getTime(); const f = fim.getTime(); if (!(f > t)) return 0;
  let tot = 0;
  while (t < f) {
    const dia = Utilities.formatDate(new Date(t), CFG.TZ, 'yyyy-MM-dd');
    const a = new Date(dia + 'T08:00:00-03:00').getTime(), b = new Date(dia + 'T20:00:00-03:00').getTime();
    tot += Math.max(0, Math.min(f, b) - Math.max(t, a));
    t = new Date(dia + 'T00:00:00-03:00').getTime() + 86400000;
  }
  return Math.round(tot / 60000);
}
function fmtMin_(m) { if (m == null || isNaN(m)) return '—'; if (m < 60) return m + ' min'; const h = Math.floor(m / 60), r = m % 60; return h < 24 ? `${h}h${r ? String(r).padStart(2, '0') : ''}` : `${Math.floor(h / 24)}d ${h % 24}h`; }
function mediana_(xs) { if (!xs.length) return null; const v = xs.slice().sort((a, b) => a - b), k = Math.floor(v.length / 2); return v.length % 2 ? v[k] : Math.round((v[k - 1] + v[k]) / 2); }

/** Base comum: por lead verdadeiro da planilha → vendedora, chegada, oportunidade, 1º contato, orçamento, assinado. */
function baseDesempenho_() {
  const props = PropertiesService.getScriptProperties();
  const pl = leadsDaPlanilha_();
  const reg = SpreadsheetApp.getActive().getSheetByName(CFG.ABA_REG);
  const dealDe = {}; if (reg) lerRegistros_(reg).forEach(r => { if (r[3] === 'Verdadeiro' && r[7]) dealDe[String(r[0])] = String(r[7]); });
  const foto = {}; lerFotoFunil_().forEach(f => { foto[String(f[0])] = f; });
  let etapas = {}; try { etapas = (JSON.parse(props.getProperty('FUNIL_ETAPAS') || '{}').etapas) || {}; } catch (e) {}
  const ids = Object.keys(etapas), ordemMin = Math.min.apply(null, ids.map(k => etapas[k].ordem).concat([Infinity]));
  const primeiraId = String(ids.find(k => etapas[k].ordem === ordemMin) || props.getProperty('PIPERUN_STAGE') || '');
  const primeiraNome = semAcento_((etapas[primeiraId] || {}).nome || props.getProperty('PIPERUN_STAGE_NOME') || 'novo lead');
  const saida = {};   // oportunidade → 1ª saída de Novo lead
  lerMovimentos_().forEach(m => { const id = String(m[1]); if (semAcento_(m[3]) === primeiraNome && !saida[id]) saida[id] = new Date(m[0]); });
  // orçamentos por oportunidade (telefone principal, celular/WhatsApp ou número do resumo do bot)
  const orcDeal = {};
  try {
    const hist = linhasOrcHist_() || [], mt = mapaTelDeal_();
    hist.forEach(h => { const k = String(h[2] || ''), alvo = mt[k]; if (!alvo) return;
      const o = orcDeal[alvo.deal] = orcDeal[alvo.deal] || { orc: true, assinado: false };
      if ([12, 3, 8, 9].indexOf(Number(h[4])) >= 0) o.assinado = true; });
  } catch (e) {}
  return Object.keys(pl).filter(id => dealDe[id]).map(id => {
    const L = pl[id], deal = dealDe[id], f = foto[deal];
    const chegou = L.recebido instanceof Date ? L.recebido : new Date(L.recebido);
    const sai = saida[deal] || null;
    const emNovo = f && String(f[2]) === primeiraId;
    const contato = !!sai || (!!f && !emNovo);
    return { id, deal, vend: L.vendedora || '—', nome: L.nome, tel: L.telFmt, chegou, dia: isNaN(chegou) ? '' : Utilities.formatDate(chegou, CFG.TZ, 'yyyy-MM-dd'),
      contato, aguardando: !!f && emNovo && String(f[6]) === 'Aberta', minutos: sai && !isNaN(chegou) ? minutosComerciais_(chegou, sai) : null,
      orc: !!orcDeal[deal], assinado: !!(orcDeal[deal] && orcDeal[deal].assinado), pj: !!L.pj };
  });
}

/** Tabela por vendedora para os leads que chegaram entre a e b ('yyyy-MM-dd'). */
function tabelaDesempenho_(base, a, b) {
  const vends = CFG.VENDEDORAS.slice(); const por = {};
  const linhas = base.filter(x => x.dia >= a && x.dia <= b);
  linhas.forEach(x => { if (vends.indexOf(x.vend) < 0) vends.push(x.vend); });
  vends.forEach(v => { por[v] = { leads: 0, contato: 0, orc: 0, ass: 0, aguard: 0, tempos: [] }; });
  linhas.forEach(x => { const p = por[x.vend]; p.leads++; if (x.contato) p.contato++; if (x.orc) p.orc++; if (x.assinado) p.ass++; if (x.aguardando) p.aguard++; if (x.minutos != null) p.tempos.push(x.minutos); });
  const tot = { leads: 0, contato: 0, orc: 0, ass: 0, aguard: 0, tempos: [] };
  vends.forEach(v => { const p = por[v]; ['leads', 'contato', 'orc', 'ass', 'aguard'].forEach(k => { tot[k] += p[k]; }); tot.tempos = tot.tempos.concat(p.tempos); });
  const th = t => `<td align="center" bgcolor="#0F766E" style="background-color:#0F766E;padding:7px 4px;font-size:10px;color:#FFFFFF;font-weight:bold;">${t}</td>`;
  const td = (t, extra) => `<td align="center" style="padding:8px 4px;border-bottom:1px solid #EEF2FF;font-size:12px;color:#111;${extra || ''}">${t}</td>`;
  const pc = (n, d) => d ? `<b>${n}</b> <span style="color:#6B7280;font-size:11px;">${pct_(n, d)}</span>` : '—';
  const um = p => p.tempos.length ? `${pct_(p.tempos.filter(m => m <= 60).length, p.tempos.length)}` : '—';
  const linha = (nome, p, fundo) => `<tr${fundo ? ` bgcolor="#F0FDFA" style="background-color:#F0FDFA;"` : ''}>${td(`<b>${esc_(nome.split(' ')[0])}</b>`, 'text-align:left;')}${td('<b>' + p.leads + '</b>')}${td(pc(p.contato, p.leads))}${td(fmtMin_(mediana_(p.tempos)), 'font-weight:bold;color:' + (mediana_(p.tempos) > 60 ? '#DC2626' : '#059669') + ';')}${td(um(p))}${td(p.aguard ? `<b style="color:#DC2626;">${p.aguard}</b>` : '0')}${td(pc(p.orc, p.leads))}${td(pc(p.ass, p.leads))}</tr>`;
  return { tot, html: `<table width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #CCFBF1;">
    <tr>${th('VENDEDORA')}${th('LEADS')}${th('CONTATO')}${th('TEMPO 1º<br>CONTATO')}${th('ATÉ<br>1H')}${th('SEM<br>CONTATO')}${th('ORÇAMENTO')}${th('ASSINADO')}</tr>
    ${vends.filter(v => por[v].leads).map(v => linha(v, por[v])).join('')}
    ${linha('TOTAL', tot, true)}
  </table>` };
}

/** E-mail interno (Kalyl + Jhon) às 7h: desempenho por vendedora + onde cada cliente parou. A Hapvida não recebe. */
/** 🏆 Ganhos (card marcado como Ganha no PipeRun): ontem e no mês, por vendedora; alerta se ganhou fora das etapas finais. */
function blocoGanhos_(dRef) {
  const dia = diaStr_(dRef), mesIni = Utilities.formatDate(dRef, CFG.TZ, 'yyyy-MM-01');
  const diaDe = v => Object.prototype.toString.call(v) === '[object Date]' ? Utilities.formatDate(v, CFG.TZ, 'yyyy-MM-dd') : (m => m ? `${m[3]}-${m[2]}-${m[1]}` : '')(String(v || '').match(/(\d{2})\/(\d{2})\/(\d{4})/));
  const horaDe = v => Object.prototype.toString.call(v) === '[object Date]' ? Utilities.formatDate(v, CFG.TZ, 'HH:mm') : (String(v || '').match(/\d{2}:\d{2}/) || [''])[0];
  const num = v => typeof v === 'number' ? v : Number(String(v || '0').replace(/\./g, '').replace(',', '.')) || 0;
  const ult = {};   // último ganho de cada oportunidade
  lerMovimentos_().forEach(r => { if (String(r[4]) === 'Ganha') ult[String(r[1])] = r; });
  const foto = {}; lerFotoFunil_().forEach(f => { foto[String(f[0])] = f; });
  const ganhos = Object.keys(ult).map(k => ult[k]).filter(r => !foto[String(r[1])] || String(foto[String(r[1])][6]) === 'Ganha');   // reaberto depois: sai da conta
  const doDia = ganhos.filter(r => diaDe(r[0]) === dia), doMes = ganhos.filter(r => diaDe(r[0]) >= mesIni && diaDe(r[0]) <= dia);
  const final = e => /contrato|implant|documenta|assinatura/i.test(semAcento_(e));
  const por = {}; doMes.forEach(r => { const v = String(r[5] || '—').split(' ')[0]; por[v] = por[v] || { n: 0, valor: 0 }; por[v].n++; por[v].valor += num(r[6]); });
  const th = t => `<td bgcolor="#059669" style="background-color:#059669;padding:7px 6px;font-size:10px;color:#FFFFFF;font-weight:bold;">${t}</td>`;
  const td = (t, e) => `<td style="padding:7px 6px;border-bottom:1px solid #F3F4F6;font-size:12px;color:#111;${e || ''}">${t}</td>`;
  const lista = doDia.length ? `<table width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #D1FAE5;margin-top:6px;"><tr>${th('HORA')}${th('CLIENTE')}${th('VENDEDORA')}${th('ETAPA')}${th('VALOR')}</tr>
    ${doDia.map(r => `<tr>${td(horaDe(r[0]))}${td(esc_(String(r[2] || '')))}${td(esc_(String(r[5] || '').split(' ')[0]))}${td(esc_(String(r[3] || '')) + (final(r[3]) ? '' : ' <b style="color:#B45309;">⚠️ conferir: ganho fora das etapas finais</b>'))}${td(brl_(num(r[6])))}</tr>`).join('')}</table>` : '<div style="font-size:12px;color:#6B7280;">Nenhum card marcado como ganho ontem.</div>';
  const resumo = Object.keys(por).length ? Object.keys(por).sort().map(v => `${esc_(v)}: <b>${por[v].n}</b> (${brl_(por[v].valor)})`).join(' · ') : 'nenhum';
  return { n: doDia.length, mes: doMes.length, html: `<div style="font-size:14px;font-weight:bold;color:#111;margin:22px 0 4px 0;">🏆 Ganhos no PipeRun — ontem (${doDia.length})</div>${lista}
    <div style="font-size:12px;color:#374151;margin-top:8px;"><b>No mês (${doMes.length}, ${brl_(doMes.reduce((a, r) => a + num(r[6]), 0))}):</b> ${resumo}</div>` };
}
function enviarRelatorioInterno_(dRef, teste) {
  const para = teste ? destinatarios_('EMAIL_ERRO') : destinatarios_('EMAIL_INTERNO');
  if (!para) return true;
  const dia = diaStr_(dRef), fmt = d => Utilities.formatDate(d, CFG.TZ, 'dd/MM/yyyy');
  const dow = diaSemana_(dRef), semIni = addDias_(dRef, -dow), semFim = addDias_(semIni, 6);
  const mesIni = meioDia_(Utilities.formatDate(dRef, CFG.TZ, 'yyyy-MM-01'));
  const base = baseDesempenho_();
  const D = tabelaDesempenho_(base, dia, dia), S = tabelaDesempenho_(base, diaStr_(semIni), dia), M = tabelaDesempenho_(base, diaStr_(mesIni), dia);
  const bloco = (titulo, sub, T) => `<div style="font-size:14px;font-weight:bold;color:#111;margin:22px 0 4px 0;">${titulo}</div><div style="font-size:12px;color:#6B7280;margin-bottom:8px;">${sub}</div>${T.html}`;
  // onde cada cliente com orçamento parou (oportunidades abertas, sem venda concluída)
  const foto = {}; lerFotoFunil_().forEach(f => { foto[String(f[0])] = f; });
  const abaO = SpreadsheetApp.getActive().getSheetByName(ABA_ORC);
  const onde = [];
  if (abaO && abaO.getLastRow() > 1) abaO.getRange(2, 1, abaO.getLastRow() - 1, Math.max(11, Math.min(12, abaO.getLastColumn()))).getValues().forEach(o => {
    const f = foto[String(o[7])]; if (!f || String(f[6]) === 'Perdida' || !o[10] || /concluída/.test(String(o[10]))) return;
    const p = String(f[1] || '').split(' | ');
    onde.push({ resp: String(f[4] || '—'), nome: String(o[1] || '') || p[0], tel: String(o[2] || p.slice(1).join(' | ')), onde: String(o[10]), valor: Number(o[5]) || 0, etapa: String(f[3] || '') });
  });
  onde.sort((a, b) => a.resp.localeCompare(b.resp) || a.onde.localeCompare(b.onde));
  const thO = t => `<td bgcolor="#7C3AED" style="background-color:#7C3AED;padding:7px 6px;font-size:10px;color:#FFFFFF;font-weight:bold;">${t}</td>`;
  const tdO = (t, e) => `<td style="padding:7px 6px;border-bottom:1px solid #F3F4F6;font-size:12px;color:#111;vertical-align:top;${e || ''}">${t}</td>`;
  const blocoOnde = onde.length ? `<div style="font-size:14px;font-weight:bold;color:#111;margin:26px 0 4px 0;">📝 Onde cada cliente parou (${onde.length})</div>
    <div style="font-size:12px;color:#6B7280;margin-bottom:8px;">Clientes com orçamento no Assistente de Vendas e oportunidade aberta. É o que cada vendedora precisa cobrar do cliente. O mesmo texto está no campo "Onde parou" do card no PipeRun.</div>
    <table width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #E9D5FF;"><tr>${thO('RESPONSÁVEL')}${thO('CLIENTE')}${thO('TELEFONE')}${thO('ONDE PAROU')}${thO('VALOR')}${thO('ETAPA')}</tr>
    ${onde.slice(0, 80).map(x => `<tr>${tdO(esc_(x.resp.split(' ')[0]))}${tdO('<b>' + esc_(x.nome) + '</b>')}${tdO(esc_(x.tel), 'white-space:nowrap;')}${tdO(esc_(x.onde))}${tdO(x.valor ? brl_(x.valor) : '—', 'white-space:nowrap;')}${tdO(esc_(x.etapa))}</tr>`).join('')}
    <tr><td colspan="4" bgcolor="#F5F3FF" style="background-color:#F5F3FF;padding:9px 6px;font-size:13px;color:#111;"><b>TOTAL</b> <span style="color:#6B7280;font-size:12px;">(${onde.length} cliente${onde.length > 1 ? 's' : ''})</span></td><td colspan="2" bgcolor="#F5F3FF" style="background-color:#F5F3FF;padding:9px 6px;font-size:14px;font-weight:bold;color:#059669;white-space:nowrap;">${brl_(onde.reduce((t, x) => t + (x.valor || 0), 0))}<span style="font-size:11px;color:#6B7280;font-weight:normal;"> /mês</span></td></tr>
    </table>${onde.length > 80 ? destaque_(`➕ E mais ${onde.length - 80}.`) : ''}` : '';
  let ganhosB = { n: 0, mes: 0, html: '' }; try { ganhosB = blocoGanhos_(dRef); } catch (e) { Logger.log('Ganhos no interno: ' + e); }
  let alertas = ''; try { const b = enviarRelatorioFunil_(dRef, true, 'blocos'); alertas = (b.blocoAvancados || '') + (b.blocoZerados || '') + (b.zerados || b.parados ? '' : '') + (b.parados ? b.blocoParados : ''); } catch (e) { Logger.log('Alertas no interno: ' + e); }
  const html = layout_({
    rotulo: 'W3G CONSULTORIA · USO INTERNO',
    titulo: 'Desempenho da equipe',
    subtitulo: `Leads Hapvida · referente a ${DIAS[dow]}, ${fmt(dRef)}<br><b>Interno W3G — não encaminhar à Hapvida</b>`,
    stats: [[D.tot.leads, 'LEADS ONTEM'], [D.tot.leads ? pct_(D.tot.contato, D.tot.leads) : '—', 'COM CONTATO'], [fmtMin_(mediana_(D.tot.tempos)), 'TEMPO 1º CONTATO'], [D.tot.orc, 'COM ORÇAMENTO'], [ganhosB.n, 'GANHOS ONTEM']],
    corpo: `<p style="font-size:15px;color:#444;line-height:1.6;margin-top:0;">Olá 👋<br><br>Desempenho de cada vendedora com os leads do <b>projeto Hapvida</b>. Cada linha considera os leads que <b>chegaram</b> no período e onde eles estão hoje.</p>
      ${destaque_('⏱️ <b>Tempo 1º contato</b> = mediana do tempo entre o lead chegar e sair de Novo lead no PipeRun, contando só das 8h às 20h. <b>Até 1h</b> = % dos contatos feitos em até 1 hora. <b>Sem contato</b> = ainda em Novo lead agora. <b>Orçamento</b> e <b>Assinado</b> vêm do Assistente de Vendas.')}
      ${alertas}
      ${ganhosB.html}
      ${bloco('📅 Ontem', fmt(dRef), D)}
      ${bloco('🗓️ Semana', `${fmt(semIni)} a ${fmt(semFim)}${diaStr_(semFim) <= dia ? '' : ' (parcial)'}`, S)}
      ${bloco('📆 Mês', `${fmt(mesIni)} até ${fmt(dRef)}`, M)}
      ${blocoOnde}`,
    botao: ['Abrir planilha →', SpreadsheetApp.getActive().getUrl()],
    rodape: 'Relatório interno W3G, enviado às 7h somente para a gestão. Não é enviado à Hapvida.',
  });
  return enviar_(para, `${teste ? '[TESTE ' + Utilities.formatDate(new Date(), CFG.TZ, 'HH:mm') + '] ' : ''}📈 Desempenho da equipe — ${fmt(dRef)} (interno)`, html);
}
function testarRelatorioInternoMenu() {
  const ui = SpreadsheetApp.getUi();
  try { enviarRelatorioInterno_(addDias_(hojeStr_(), -1), true); ui.alert('✅ Enviado para ' + destinatarios_('EMAIL_ERRO') + '.'); } catch (e) { ui.alert('❌ ' + e.message); }
}

/** Fechamento do mês do funil (dia 1, 7h). */
function enviarFechamentoFunil_(dRef, teste) {
  const para = teste ? destinatarios_('EMAIL_ERRO') : (destinatarios_('EMAIL_FUNIL') || destinatarios_('EMAIL_ERRO'));
  if (!para) return true;
  const fmt = d => Utilities.formatDate(d, CFG.TZ, 'dd/MM/yyyy');
  const mesIni = meioDia_(Utilities.formatDate(dRef, CFG.TZ, 'yyyy-MM-01'));
  const mesFim = addDias_(meioDia_(Utilities.formatDate(addDias_(mesIni, 32), CFG.TZ, 'yyyy-MM-01')), -1);
  const b = diaStr_(mesFim), nomeMes = nomeAbaMes_(mesIni);
  const movs = lerMovimentos_();
  const M = contarEntradas_(movs, diaStr_(mesIni), b);
  const th = t => `<td align="center" bgcolor="${CFG.AZUL}" style="background-color:${CFG.AZUL};padding:8px 6px;font-size:11px;color:#FFFFFF;font-weight:bold;">${t}</td>`;
  const linhas = []; let ini = mesIni, n = 1;
  while (diaStr_(ini) <= b) {
    let fim = addDias_(ini, 6 - diaSemana_(ini)); if (diaStr_(fim) > b) fim = mesFim;
    const k = contarEntradas_(movs, diaStr_(ini), diaStr_(fim));
    linhas.push(`<tr><td style="padding:9px 6px;border-bottom:1px solid #EEF2FF;font-size:12px;color:#111;"><b>Semana ${n}</b><br><span style="color:#6B7280;">${fmt(ini)} a ${fmt(fim)}</span></td>
      <td align="center" style="padding:9px 6px;border-bottom:1px solid #EEF2FF;font-size:14px;font-weight:bold;color:${CFG.AZUL};">${k.total}</td>
      ${ETAPAS_CHAVE.filter(e => M[e.nome].qtd > 0).map(e => `<td align="center" style="padding:9px 6px;border-bottom:1px solid #EEF2FF;font-size:12px;color:#111;"><b>${k[e.nome].qtd}</b><br><span style="color:#059669;">${brl_(k[e.nome].valor)}</span></td>`).join('')}</tr>`);
    ini = addDias_(fim, 1); n++;
  }
  let blocoPAM = '';
  try {
    const casosM = casosPontoAtencao_(lerFotoFunil_(), movs, b, 'mes', diaStr_(mesIni), b);
    blocoPAM = casosM.length ? blocoAtencao_(casosM, `🚩 Ponto de atenção — todos os casos de ${nomeMes}`, 'Consolidado do mês para a Hapvida: todos os casos que entraram em PONTO DE ATENÇÃO no mês, inclusive os já enviados nos relatórios diários.')
      : destaque_(`🚩 Nenhum caso em Ponto de atenção em ${nomeMes}.`);
  } catch (e) { Logger.log('Ponto de atenção no fechamento: ' + e); }
  let secOrcM = null;
  try {
    const per = [['📆 Mês completo', diaStr_(mesIni), b, `${fmt(mesIni)} a ${fmt(mesFim)}`]];
    let i2 = mesIni, n2 = 1;
    while (diaStr_(i2) <= b) { let f2 = addDias_(i2, 6 - diaSemana_(i2)); if (diaStr_(f2) > b) f2 = mesFim; per.push([`Semana ${n2}`, diaStr_(i2), diaStr_(f2), `${fmt(i2)} a ${fmt(f2)}`]); i2 = addDias_(f2, 1); n2++; }
    secOrcM = secaoOrcamentos_(per, '');
  } catch (e) { Logger.log('Orçamentos no fechamento: ' + e); }
  const corpo = `
    <p style="font-size:15px;color:#444;line-height:1.6;margin-top:0;">Olá 👋<br><br>
      Fechamento das oportunidades do <b>projeto Hapvida</b> no funil <b>${esc_(PropertiesService.getScriptProperties().getProperty('PIPERUN_PIPELINE_NOME') || '')}</b> em <b>${nomeMes}</b> (${fmt(mesIni)} a ${fmt(mesFim)}).</p>
    ${destaque_(`🔄 <b>${M.total}</b> movimentações em <b>${M.oportunidades}</b> oportunidades no mês.`)}
    ${blocoPAM}
    ${secOrcM ? secOrcM.html : ''}
    <div style="font-size:14px;font-weight:bold;color:#111;margin:20px 0 8px 0;">📆 Entradas nas etapas no mês</div>
    ${tabelaEtapas_(M, 'ENTRARAM')}
    <div style="font-size:14px;font-weight:bold;color:#111;margin:24px 0 8px 0;">🗓️ Semana a semana</div>
    <table width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #DBE4FF;">
      <tr>${th('SEMANA')}${th('MOVIM.')}${ETAPAS_CHAVE.filter(e => M[e.nome].qtd > 0).map(e => th(e.nome.split(' |')[0].toUpperCase())).join('')}</tr>
      ${linhas.join('')}
    </table>`;
  const html = layout_({
    rotulo: 'W3G CONSULTORIA · FUNIL HAPVIDA', titulo: `Fechamento do funil — ${nomeMes}`,
    subtitulo: `${fmt(mesIni)} a ${fmt(mesFim)}`,
    stats: [[M['Tratativa iniciada'].qtd, 'TRATATIVAS INICIADAS'], [M['Implantado'].qtd, 'IMPLANTADOS NO MÊS'], [brl_(M['Implantado'].valor), 'VALOR IMPLANTADO']],
    corpo, botao: ['Abrir planilha →', SpreadsheetApp.getActive().getUrl()],
    rodape: 'Fechamento mensal automático com dados reais do PipeRun.',
  });
  return enviar_(para, `${teste ? '[TESTE] ' : ''}📆 Fechamento do funil — ${nomeMes}`, html);
}

// ===================== SINCRONIZAÇÃO =====================

function sincronizar_(enviarEmail, extras) {
  const ss = SpreadsheetApp.getActive();
  prepararPlanilha_();
  const reg = ss.getSheetByName(CFG.ABA_REG);

  // Estado salvo: id → {linha no _registros, updatedAt}, telefone → id original
  const regAtual = lerRegistros_(reg);
  const porId = {};
  const telOriginal = {};
  regAtual.forEach((r, i) => {
    porId[String(r[0])] = { linhaReg: i + 2, upd: String(r[5] || '') };
    const t = soNumeros_(r[2]);
    if (t && r[3] === 'Verdadeiro' && !telOriginal[t]) telOriginal[t] = r[0];
  });

  let brutos;
  try { brutos = buscarLeads_(obterToken_(false), porId); }
  catch (e) {
    if (/\b40[13]\b/.test(String(e))) brutos = buscarLeads_(obterToken_(true), porId);
    else throw e;
  }

  if (extras && extras.length) {
    const ja = {}; brutos.forEach(l => { ja[l.id] = 1; });
    extras.forEach(l => { if (!ja[l.id]) brutos.push(l); });
  }
  // v104: a busca no portal demora; relê a memória AGORA (outra execução pode ter gravado no meio) — evita lead em dobro
  SpreadsheetApp.flush();
  lerRegistros_(reg).forEach((r, i) => {
    const k = String(r[0]); if (porId[k]) return;
    porId[k] = { linhaReg: i + 2, upd: String(r[5] || '') };
    const t = soNumeros_(r[2]);
    if (t && r[3] === 'Verdadeiro' && !telOriginal[t]) telOriginal[t] = r[0];
  });

  // telefone → {aba, linha} em todas as abas de mês (1 leitura por aba)
  const linhaPorTel = {};
  const idNaAba = {};                                     // v104: ID já está numa aba de mês → nunca entra de novo
  const mapas = {};
  const mapaDe = aba => (mapas[aba.getName()] = mapas[aba.getName()] || mapaColunas_(aba));
  abasMes_().forEach(aba => {
    const ult = aba.getLastRow();
    const colTel = mapaDe(aba)['Telefone'];
    if (ult > 1 && colTel) aba.getRange(2, colTel, ult - 1, 1).getValues().forEach((r, i) => {
      const t = soNumeros_(r[0]); if (t) linhaPorTel[t] = { aba, linha: i + 2, mapa: mapaDe(aba) };
    });
    const colId = mapaDe(aba)['ID'];
    if (ult > 1 && colId) aba.getRange(2, colId, ult - 1, 1).getValues().forEach(r => { if (r[0] !== '') idNaAba[String(r[0])] = 1; });
  });

  brutos.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt) || a.id - b.id);

  const novos = [], novosReg = [], updReg = [], porAba = {};
  const alvosExtras = [];                                 // campos sem coluna → coluna nova (gravarExtras_)
  const alvoDe = (tel, extras) => { if (Object.keys(extras).length && tel && linhaPorTel[tel]) alvosExtras.push({ ref: linhaPorTel[tel], extras }); };
  const proxLinha = {};                                   // próxima linha livre por aba (escrita em lote)
  brutos.forEach(lead => {
    const id = String(lead.id);
    const tel = soNumeros_(lead.contactPhone);
    const criado = lead.createdAt ? new Date(lead.createdAt) : new Date();
    const upd = String(lead.updatedAt || '');
    const visto = porId[id];
    const extras = camposExtras_(lead);

    if (visto) {
      // já registrado: só reprocessa se o portal atualizou o lead (bot completou dados)
      if (upd && upd !== visto.upd) {
        if (tel && linhaPorTel[tel]) completarVazios_(linhaPorTel[tel], montarLinha_(lead));
        updReg.push({ linha: visto.linhaReg, upd });
      }
      alvoDe(tel, extras);
      return;
    }

    if (idNaAba[id]) { Logger.log('Lead ' + id + ' já está na planilha sem registro: não duplico.'); return; }
    const linha = montarLinha_(lead);
    const repetido = tel && telOriginal[tel];
    novosReg.push([lead.id, criado, tel, repetido ? 'Repetido' : 'Verdadeiro', repetido ? telOriginal[tel] : '', upd]);
    porId[id] = { linhaReg: -1, upd };
    if (repetido) {
      if (linhaPorTel[tel]) completarVazios_(linhaPorTel[tel], linha);
      alvoDe(tel, extras);
      return;
    }

    if (tel) telOriginal[tel] = lead.id;
    const aba = obterAbaMes_(criado);                      // aba do mês em que o lead caiu
    const nome = aba.getName();
    if (!porAba[nome]) { porAba[nome] = { aba, linhas: [], refs: [] }; proxLinha[nome] = aba.getLastRow() + 1; }
    proxLinha[nome]++;
    porAba[nome].linhas.push(linha);
    const ref = { aba, linha: 0, pendente: linha };
    porAba[nome].refs.push(ref);
    if (tel) linhaPorTel[tel] = ref;
    if (Object.keys(extras).length) alvosExtras.push({ ref, extras });
    novos.push(linha);
  });

  // grava em lote, sempre embaixo (mais antigo em cima, mais recente na última linha)
  Object.keys(porAba).forEach(nome => {
    const { aba, linhas } = porAba[nome];
    const mapa = mapaColunas_(aba);
    const ini = aba.getLastRow() + 1;
    garantirLinhas_(aba, ini + linhas.length - 1);
    aba.getRange(ini, 1, linhas.length, mapa._larg).setValues(linhas.map(l => paraLayout_(l, mapa)));
    formatarNovas_(aba, ini, linhas.length, mapa);
    porAba[nome].refs.forEach((r, k) => { r.linha = ini + k; r.mapa = mapa; delete r.pendente; });
  });
  try { gravarExtras_(alvosExtras.map(x => ({ aba: x.ref.aba, linha: x.ref.linha, extras: x.extras }))); }
  catch (e) { Logger.log('Colunas extras: ' + e); }
  if (novosReg.length) {
    const ini = reg.getLastRow() + 1;
    garantirLinhas_(reg, ini + novosReg.length - 1);
    reg.getRange(ini, 1, novosReg.length, 6).setValues(novosReg);
  }
  updReg.forEach(u => reg.getRange(u.linha, 6).setValue(u.upd));

  limparAbaPadrao_();
  try { atualizarValidacaoVendedoras_(); } catch (e) { Logger.log('Validação vendedoras: ' + e); }
  try { distribuirFila_(); } catch (e) { Logger.log('Fila de distribuição: ' + e); PropertiesService.getScriptProperties().setProperty('FILA_ERRO', String(e.message || e).slice(0, 300)); }

  if (enviarEmail) {
    // acumula na fila; envia 1 e-mail por janela de 10 min (só se houver lead)
    // só avisa lead que caiu depois da instalação (histórico importado nunca vira "lead novo")
    // lead criado até 12h antes também entra (o portal pode distribuir com atraso); histórico mais antigo não
    const corte = Math.min(Number(PropertiesService.getScriptProperties().getProperty('INSTALADO_EM') || 0) - 30 * 60000, Date.now() - 12 * 3600000);
    const fila = lerPendentes_().concat(novos.filter(d => d[1] instanceof Date && d[1].getTime() >= corte).map(compactar_));
    const props = PropertiesService.getScriptProperties();
    const ultimo = Number(props.getProperty('ULTIMO_AVISO_TS') || 0);
    const agora = Date.now();
    const janelaOk = !silencio_() && agora - ultimo >= (janelaAviso_() * 60000 - 30000);   // 23h–6h: acumula para o lote das 6h
    if (fila.length && janelaOk) {
      // relê os dados atuais da planilha: se o bot completou o lead depois, o e-mail já sai completo
      const atualizada = fila.map(d => {
        const alvo = linhaPorTel[soNumeros_(d[3])];
        if (!alvo) return d;
        const linhaAtual = alvo.pendente || (alvo.linha ? lerCanonica_(alvo.aba, alvo.linha, alvo.mapa || mapaColunas_(alvo.aba)) : null);
        if (!linhaAtual) return d;
        const c = compactar_(linhaAtual); c[1] = d[1]; return c;
      });
      const chegadas = atualizada.map(d => new Date(d[1]).getTime()).filter(t => !isNaN(t));
      const desde = new Date(Math.max(Math.min.apply(null, chegadas.length ? chegadas : [agora]), agora - 24 * 3600000));
      const ok = enviarAviso_(atualizada.map(d => ({ dados: d })), ss.getUrl(), false, desde, new Date(agora));
      if (ok) props.setProperty('ULTIMO_AVISO_TS', String(agora));
      salvarPendentes_(ok ? [] : fila);
    } else {
      salvarPendentes_(fila);
    }
  }
  Logger.log('Registros novos: ' + novosReg.length + ' | leads verdadeiros novos: ' + novos.length + ' | atualizados: ' + updReg.length);
}

/** Versão enxuta do lead para a fila de aviso (Propriedades têm limite de 9 KB por valor). */
/**
 * Lead que ficou registrado mas nunca entrou no fluxo (sem linha na planilha e sem vendedora — ex.: chegou sem telefone
 * numa versão antiga): busca de novo no portal, insere na aba do mês na posição cronológica e distribui para as
 * vendedoras de AGORA. Roda no máximo 1x por hora. Linha apagada de propósito pela equipe (já tinha vendedora) não volta.
 */
function recuperarForaDoFluxo_() {
  const props = PropertiesService.getScriptProperties();
  if (Date.now() - Number(props.getProperty('RECUP_TS') || 0) < 3600000) return 0;
  props.setProperty('RECUP_TS', String(Date.now()));
  const reg = SpreadsheetApp.getActive().getSheetByName(CFG.ABA_REG); if (!reg) return 0;
  const pl = leadsDaPlanilha_(), agora = Date.now();
  const ignorar = asiJson_(props.getProperty('RECUP_IGNORAR') || '{}') || {};
  const faltam = lerRegistros_(reg).filter(r => {
    const t = new Date(r[1]).getTime();
    return r[3] === 'Verdadeiro' && !r[9] && !pl[String(r[0])] && !ignorar[String(r[0])] && agora - t > 30 * 60000 && agora - t < 15 * 86400000;
  });
  if (!faltam.length) return 0;
  const ids = {}; faltam.forEach(r => { ids[String(r[0])] = 1; });
  const desde = Math.min.apply(null, faltam.map(r => new Date(r[1]).getTime())) - 60000;
  const leads = buscarRecentes_(obterToken_(false), desde).filter(l => ids[String(l.id)]).sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
  const achados = {}; leads.forEach(l => { achados[String(l.id)] = 1; });
  faltam.forEach(r => { if (!achados[String(r[0])]) ignorar[String(r[0])] = 1; });   // não existe mais no portal: não procura de novo
  props.setProperty('RECUP_IGNORAR', JSON.stringify(ignorar));
  const quando = Utilities.formatDate(new Date(), CFG.TZ, 'dd/MM HH:mm'), feitos = [];
  leads.forEach(l => {
    const criado = new Date(l.createdAt), aba = obterAbaMes_(criado), mapa = mapaColunas_(aba);
    const ult = aba.getLastRow(); let pos = ult + 1;
    if (ult > 1 && mapa['Recebido em']) {
      const k = aba.getRange(2, mapa['Recebido em'], ult - 1, 1).getValues().findIndex(d => d[0] instanceof Date && d[0].getTime() > criado.getTime());
      if (k >= 0) pos = k + 2;
    }
    if (pos <= ult) aba.insertRowBefore(pos); else garantirLinhas_(aba, pos);
    const row = paraLayout_(montarLinha_(l), mapa);
    if (mapa['Observações']) row[mapa['Observações'] - 1] = `Incluído pela automação em ${quando} (tinha ficado fora do fluxo${soNumeros_(l.contactPhone) ? '' : ' — chegou sem telefone'})`;
    aba.getRange(pos, 1, 1, mapa._larg).setValues([row]);
    formatarNovas_(aba, pos, 1, mapa);
    feitos.push(String(l.id));
  });
  if (feitos.length) {
    props.setProperty('RECUPERADOS_ULTIMA', JSON.stringify({ ts: Date.now(), n: feitos.length, ids: feitos.slice(0, 20) }));
    const todos = (asiJson_(props.getProperty('RECUP_IDS') || '[]') || []).concat(feitos).slice(-300);
    props.setProperty('RECUP_IDS', JSON.stringify(todos));
    try { distribuirFila_(); } catch (e) { Logger.log('Fila (recuperados): ' + e); }
  }
  return feitos.length;
}

function compactar_(d) {
  // só os campos usados no e-mail; o resto fica vazio para caber mais leads na fila
  const usados = [0, 1, 2, 3, 4, 5, 6, 9, 11, 13, 14, 16];   // 11 = Contratação (selo PJ)
  return d.slice(0, 17).map((v, i) => {
    if (!usados.includes(i)) return '';
    if (v instanceof Date) return v.toISOString();
    return typeof v === 'string' ? v.slice(0, 80) : v;
  });
}

function montarLinha_(x) {
  const bot = (x.extraData && x.extraData.bot) || {};
  const op = bot.opcoes_selecionadas || {};
  const resumo = bot.resumo_conversa || '';
  const r = lerResumo_(resumo);
  const map = (m, v) => (v in m ? m[v] : (v || ''));
  return [
    x.id, x.createdAt ? new Date(x.createdAt) : '', x.contactName || '', formatarTelefone_(x.contactPhone),
    (x.contactEmail || '').trim(), (x.city && x.city.city) || '', (x.city && x.city.state) || '',
    r.cidade, r.uf, x.totalLives != null ? x.totalLives : '', r.dep,
    map({ pf: 'Pessoa física', pj: 'Pessoa jurídica', adesao: 'Adesão' }, x.contractType),
    map({ health: 'Saúde', dental: 'Odontológico' }, x.productType),
    map({ AHCO: 'Amb + Hosp + Obstetrícia', A: 'Ambulatorial', AH: 'Amb + Hosp' }, op.segmentacao),
    map({ C: 'Enfermaria', I: 'Apartamento' }, op.acomodacao),
    map({ N: 'Nacional', R: 'Regional', E: 'Estadual' }, op.abrangencia),
    map({ Y: 'Sim', N: 'Não' }, op.copart), map({ Y: 'Sim', N: 'Não' }, op.copart_parcial),
    [(x.status && x.status.label) || '', x.archived && x.archived !== 'N' ? 'Arquivado no portal' : ''].filter(Boolean).join(' · '),
    map({ low: 'Baixa', normal: 'Normal', high: 'Alta' }, x.priority),
    (x.freshness && x.freshness.label) || '', (x.region && x.region.name) || '',
    (x.campaign && x.campaign.name) || '', resumo,
  ];
}

function completarVazios_(alvo, nova) {
  // alvo.pendente = linha ainda não gravada nesta rodada; alvo.linha = linha já existente na aba
  const mapa = alvo.pendente ? null : (alvo.mapa || mapaColunas_(alvo.aba));
  const atual = alvo.pendente || lerCanonica_(alvo.aba, alvo.linha, mapa);
  const antes = atual.slice();
  // o registro parcial do bot vem sem cidade informada; quando chega a versão completa,
  // a cidade/UF do portal passa a ser a que o próprio lead informou
  if (!atual[7] && nova[7]) { atual[5] = nova[5]; atual[6] = nova[6]; }
  for (let c = 2; c < COLS_DADOS; c++) {          // nunca mexe em ID nem Recebido em
    if ((atual[c] === '' || atual[c] === null) && nova[c] !== '' && nova[c] != null) atual[c] = nova[c];
  }
  if (alvo.pendente) return;
  // grava só as células que mudaram (não toca em colunas da equipe nem em células editadas)
  atual.forEach((v, i) => {
    if (v !== antes[i] && mapa[COLUNAS[i]]) alvo.aba.getRange(alvo.linha, mapa[COLUNAS[i]]).setValue(v);
  });
}

// ===================== RELATÓRIO =====================

function verificarRelatorio_() {
  const props = PropertiesService.getScriptProperties();
  const hhmm = Utilities.formatDate(new Date(), CFG.TZ, 'HH:mm');
  if (hhmm < CFG.HORA_RELATORIO) return;
  const dOntem = addDias_(hojeStr_(), -1);
  const ontem = diaStr_(dOntem);
  if (props.getProperty('RELATORIO_ULTIMO_DIA') !== ontem) {
    if (enviarRelatorio_(dOntem, false)) props.setProperty('RELATORIO_ULTIMO_DIA', ontem);
  }
  // ontem foi o último dia do mês → fechamento mensal em e-mail separado
  const mesOntem = ontem.slice(0, 7);
  if (diaStr_(hojeStr_()).slice(0, 7) !== mesOntem && props.getProperty('RELATORIO_ULTIMO_MES') !== mesOntem) {
    if (enviarRelatorioMensal_(dOntem, false)) props.setProperty('RELATORIO_ULTIMO_MES', mesOntem);
  }
}

/** Relatório de fechamento do mês completo. @param dRef qualquer dia do mês */
function enviarRelatorioMensal_(dRef, teste) {
  const para = teste ? destinatarios_('EMAIL_ERRO') : destinatarios_('EMAIL_RELATORIO');
  if (!para) return true;
  const mesIni = meioDia_(Utilities.formatDate(dRef, CFG.TZ, 'yyyy-MM-01'));
  const mesFim = addDias_(meioDia_(Utilities.formatDate(addDias_(mesIni, 32), CFG.TZ, 'yyyy-MM-01')), -1);
  const a = diaStr_(mesIni), b = diaStr_(mesFim);
  const fmt = d => Utilities.formatDate(d, CFG.TZ, 'dd/MM/yyyy');
  const nomeMes = nomeAbaMes_(mesIni);

  const porDia = {};
  let plPJ = {}; try { const pl = leadsDaPlanilha_(); Object.keys(pl).forEach(k => { if (pl[k].pj) plPJ[k] = 1; }); } catch (e) {}
  lerRegistros_(SpreadsheetApp.getActive().getSheetByName(CFG.ABA_REG)).forEach(r => {
    const d = Utilities.formatDate(new Date(r[1]), CFG.TZ, 'yyyy-MM-dd');
    if (d < a || d > b) return;
    porDia[d] = porDia[d] || { total: 0, ver: 0, pj: 0 };
    porDia[d].total++; if (r[3] === 'Verdadeiro') { porDia[d].ver++; if (plPJ[String(r[0])]) porDia[d].pj++; }
  });
  const soma = (ini, fim) => {
    let total = 0, ver = 0, pj = 0;
    Object.keys(porDia).forEach(d => { if (d >= ini && d <= fim) { total += porDia[d].total; ver += porDia[d].ver; pj += porDia[d].pj; } });
    return { total, ver, rep: total - ver, pj, pf: ver - pj };
  };
  const M = soma(a, b);
  let hist = null; try { hist = linhasOrcHist_(); } catch (e) {}
  M.orc = hist ? contarOrcamentos_(a, b, hist) : null;
  const nDias = Number(Utilities.formatDate(mesFim, CFG.TZ, 'dd'));
  const media = Math.round((M.ver / nDias) * 10) / 10;
  let pico = null;
  Object.keys(porDia).forEach(d => { if (!pico || porDia[d].ver > porDia[pico].ver) pico = d; });

  // semanas (domingo a sábado) recortadas dentro do mês
  const linhas = [];
  let ini = mesIni, n = 1;
  while (diaStr_(ini) <= b) {
    const dow = diaSemana_(ini);
    let fim = addDias_(ini, 6 - dow);
    if (diaStr_(fim) > b) fim = mesFim;
    const k = soma(diaStr_(ini), diaStr_(fim));
    const ko = hist ? contarOrcamentos_(diaStr_(ini), diaStr_(fim), hist) : null;
    const tdO = ko ? `
      <td align="center" style="padding:10px 8px;border-bottom:1px solid #EEF2FF;font-size:15px;font-weight:bold;color:#7C3AED;">${ko.clientes}${ko.temCot ? ` <span style="color:#B45309;">+${ko.estudos}</span>` : ''}<br><span style="font-size:11px;color:#6B7280;font-weight:normal;">${k.ver ? pct_(ko.temCot ? ko.cotados : ko.clientes, k.ver) : '—'}</span></td>` : '';
    linhas.push(`<tr>
      <td style="padding:10px 8px;border-bottom:1px solid #EEF2FF;font-size:13px;color:#111;"><b>Semana ${n}</b><br><span style="color:#6B7280;font-size:12px;">${fmt(ini)} a ${fmt(fim)}</span></td>
      <td align="center" style="padding:10px 8px;border-bottom:1px solid #EEF2FF;font-size:15px;font-weight:bold;color:${CFG.AZUL};">${k.total}</td>
      <td align="center" style="padding:10px 8px;border-bottom:1px solid #EEF2FF;font-size:15px;font-weight:bold;color:#059669;">${k.ver}</td>
      <td align="center" style="padding:10px 8px;border-bottom:1px solid #EEF2FF;font-size:15px;font-weight:bold;color:#DC2626;">${k.rep}</td>
      <td align="center" style="padding:10px 8px;border-bottom:1px solid #EEF2FF;font-size:13px;color:#111;"><b style="color:#2563EB;">${k.pf}</b> / <b style="color:#7C3AED;">${k.pj}</b></td>${tdO}</tr>`);
    ini = addDias_(fim, 1); n++;
  }
  const th = t => `<td align="center" bgcolor="${CFG.AZUL}" style="background-color:${CFG.AZUL};padding:9px 8px;font-size:11px;color:#FFFFFF;font-weight:bold;">${t}</td>`;
  const corpo = `
    <p style="font-size:15px;color:#444;line-height:1.6;margin-top:0;">Olá 👋<br><br>
      Fechamento de <b>${nomeMes}</b> no portal <b>Hapvida</b>: período de <b>${fmt(mesIni)} 00h00</b> a <b>${fmt(mesFim)} 23h59</b>.</p>
    ${hist ? destaque_(NOTA_ORC) : ''}
    ${destaque_(`📈 Média de <b>${media}</b> leads verdadeiros por dia${pico ? ` · Dia com mais leads: <b>${fmt(meioDia_(pico))}</b> (${porDia[pico].ver} verdadeiros)` : ''}.`)}
    <table width="100%" cellpadding="0" cellspacing="0" bgcolor="#FFFFFF" style="border:1px solid #DBE4FF;border-radius:8px;background-color:#FFFFFF;">
      <tr><td bgcolor="#F8FAFF" style="padding:14px 16px 10px 16px;background-color:#F8FAFF;border-bottom:1px solid #E5ECFF;">
        <div style="font-size:14px;font-weight:bold;color:#111;">📆 Mês completo</div>
        <div style="font-size:12px;color:#6B7280;margin-top:2px;">${fmt(mesIni)} 00h00 até ${fmt(mesFim)} 23h59</div></td></tr>
      <tr><td style="padding:12px 16px 14px 16px;"><table width="100%" cellpadding="0" cellspacing="0"><tr>
        ${celula_(M.total, 'TOTAL')}${celula_(M.ver, 'VERDADEIROS', '#059669')}${celula_(M.rep, 'REPETIDOS', '#DC2626')}${celula_(pct_(M.rep, M.total), '% REPETIDOS', '#6B7280')}
      </tr></table>
      ${linhaPFPJ_(M)}
      ${M.orc ? `<table width="100%" cellpadding="0" cellspacing="0" style="margin-top:12px;border-top:1px dashed #E5E7EB;padding-top:10px;"><tr>${celulasOrc_(M.orc, M.ver)}</tr></table>` : ''}</td></tr>
    </table>
    <div style="font-size:14px;font-weight:bold;color:#111;margin:24px 0 8px 0;">🗓️ Semana a semana</div>
    <table width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #DBE4FF;">
      <tr>${th('SEMANA')}${th('TOTAL')}${th('VERDADEIROS')}${th('REPETIDOS')}${th('PF / PJ')}${hist ? th('ORÇAMENTOS + ESTUDOS<br>(% dos leads)') : ''}</tr>
      ${linhas.join('')}
    </table>`;
  const html = layout_({
    rotulo: 'W3G CONSULTORIA · LEADS HAPVIDA',
    titulo: `Fechamento de ${nomeMes}`,
    subtitulo: `Relatório completo do mês<br>${fmt(mesIni)} a ${fmt(mesFim)}`,
    stats: [[M.total, 'LEADS NO MÊS'], [M.ver, 'VERDADEIROS'], [M.rep, 'REPETIDOS']],
    corpo,
    botao: ['Abrir planilha de leads →', SpreadsheetApp.getActive().getUrl()],
    rodape: 'Fechamento mensal automático gerado com dados reais do portal.',
  });
  return enviar_(para, `${teste ? '[TESTE] ' : ''}📆 Fechamento mensal de leads — ${nomeMes}`, html);
}

/** @param dRef Date (meio-dia do dia de referência, fuso SP) */
function enviarRelatorio_(dRef, teste) {
  if (!teste && CFG.RELATORIO_DIARIO_LIGADO === false) return true;   // v180 (Kalyl 16/11): "📊 Relatório de leads" diário DESLIGADO — não envia mais (conta como feito)
  const para = teste ? destinatarios_('EMAIL_ERRO') : destinatarios_('EMAIL_RELATORIO');
  if (!para) { Logger.log('EMAIL_RELATORIO não configurado.'); return true; }

  const dia = diaStr_(dRef);
  const dow = diaSemana_(dRef);   // 0 = domingo
  const semIni = addDias_(dRef, -dow), semFim = addDias_(semIni, 6);
  const mesIni = meioDia_(Utilities.formatDate(dRef, CFG.TZ, 'yyyy-MM-01'));
  const mesFim = addDias_(meioDia_(Utilities.formatDate(addDias_(mesIni, 32), CFG.TZ, 'yyyy-MM-01')), -1);

  const regs = lerRegistros_(SpreadsheetApp.getActive().getSheetByName(CFG.ABA_REG));
  let plPJ = {}; try { const pl = leadsDaPlanilha_(); Object.keys(pl).forEach(k => { if (pl[k].pj) plPJ[k] = 1; }); } catch (e) {}
  const contar = (ini, fim) => {
    const a = diaStr_(ini), b = diaStr_(fim) < dia ? diaStr_(fim) : dia; // nunca passa do dia de referência
    let total = 0, ver = 0, pj = 0;
    regs.forEach(r => {
      const d = Utilities.formatDate(new Date(r[1]), CFG.TZ, 'yyyy-MM-dd');
      if (d >= a && d <= b) { total++; if (r[3] === 'Verdadeiro') { ver++; if (plPJ[String(r[0])]) pj++; } }
    });
    return { total, ver, rep: total - ver, pj, pf: ver - pj };
  };
  const D = contar(dRef, dRef), S = contar(semIni, semFim), M = contar(mesIni, mesFim);
  const fmt = d => Utilities.formatDate(d, CFG.TZ, 'dd/MM/yyyy');
  const semFechada = diaStr_(semFim) <= dia, mesFechado = diaStr_(mesFim) <= dia;
  let hist = null; try { hist = linhasOrcHist_(); } catch (e) {}
  const orc = (ini, fim) => hist ? contarOrcamentos_(diaStr_(ini), diaStr_(fim) < dia ? diaStr_(fim) : dia, hist) : null;
  D.orc = orc(dRef, dRef); S.orc = orc(semIni, semFim); M.orc = orc(mesIni, mesFim);

  const bloco = (titulo, ini, fim, k, fechado) => `
    <table width="100%" cellpadding="0" cellspacing="0" bgcolor="#FFFFFF" style="border:1px solid #DBE4FF;border-radius:8px;margin:0 0 16px 0;background-color:#FFFFFF;">
      <tr><td bgcolor="#F8FAFF" style="padding:14px 16px 10px 16px;background-color:#F8FAFF;border-radius:8px 8px 0 0;border-bottom:1px solid #E5ECFF;">
        <div style="font-size:14px;font-weight:bold;color:#111;">${titulo}</div>
        <div style="font-size:12px;color:#6B7280;margin-top:2px;">${fmt(ini)} 00h00 até ${fmt(fim)} 23h59${fechado ? '' : ' · <i>parcial até ' + fmt(dRef) + ' 23h59</i>'}</div>
      </td></tr>
      <tr><td style="padding:12px 16px 14px 16px;">
        <table width="100%" cellpadding="0" cellspacing="0"><tr>
          ${celula_(k.total, 'TOTAL')}${celula_(k.ver, 'VERDADEIROS', '#059669')}${celula_(k.rep, 'REPETIDOS', '#DC2626')}${celula_(pct_(k.rep, k.total), '% REPETIDOS', '#6B7280')}
        </tr></table>
        ${linhaPFPJ_(k)}
        ${k.orc ? `<table width="100%" cellpadding="0" cellspacing="0" style="margin-top:12px;border-top:1px dashed #E5E7EB;padding-top:10px;"><tr>${celulasOrc_(k.orc, k.ver)}</tr></table>` : ''}
      </td></tr>
    </table>`;

  const corpo = `
    <p style="font-size:15px;color:#444;line-height:1.6;margin-top:0;">Olá 👋<br><br>
      Segue o resumo dos leads recebidos no portal <b>Hapvida</b> até <b>${fmt(dRef)} às 23h59</b>.</p>
    ${destaque_('📊 <b>Verdadeiros</b> = primeira vez que aquele telefone chegou. <b>Repetidos</b> = mesmo telefone enviado de novo pelo portal. <b>PF</b> e <b>PJ</b> = os verdadeiros separados por tipo de contratação.')}
    ${hist ? destaque_(NOTA_ORC) : ''}
    ${bloco('📅 Diário', dRef, dRef, D, true)}
    ${bloco('🗓️ Semanal', semIni, semFim, S, semFechada)}
    ${bloco('📆 Mensal', mesIni, mesFim, M, mesFechado)}`;

  const html = layout_({
    rotulo: 'W3G CONSULTORIA · LEADS HAPVIDA',
    titulo: 'Relatório de Leads',
    subtitulo: `Referente a ${DIAS[diaSemana_(dRef)]}, ${fmt(dRef)}`,
    stats: D.orc ? [[D.total, 'LEADS NO DIA'], [D.ver, 'VERDADEIROS'], [D.orc.clientes, 'ORÇAMENTOS']] : [[D.total, 'LEADS NO DIA'], [D.ver, 'VERDADEIROS'], [D.rep, 'REPETIDOS']],
    corpo,
    botao: ['Abrir planilha de leads →', SpreadsheetApp.getActive().getUrl()],
    rodape: 'Relatório automático gerado com dados reais do portal e do Assistente de Vendas.',
  });
  return enviar_(para, `${teste ? '[TESTE] ' : ''}📊 Relatório de leads — ${fmt(dRef)}`, html);
}

// ===================== AVISO DE LEAD NOVO =====================

/**
 * Aviso de lead novo. Quem está em EMAIL_AVISO e não é gestor(a) de unidade (Kalyl) recebe TODOS;
 * cada gestor(a) recebe só os leads do próprio time (Valdecir → Mogi, Joana → Consolação).
 */
function enviarAviso_(itens, url, teste, desde, ate) {
  if (teste) return enviarAvisoPara_(destinatarios_('EMAIL_ERRO'), itens, url, true, desde, ate);
  if (CFG.AVISO_LEAD_NOVO === false) return true;   // desligado a pedido (31/10): o CRM já alerta a vendedora; a fila de avisos é descartada
  const todos = destinatarios_('EMAIL_AVISO');
  const us = CFG.UNIDADES || [];
  const gest = us.map(u => ({ u, para: emailGestor_(u) }));
  const ehGestor = {}; gest.forEach(g => g.para.split(',').filter(Boolean).forEach(e => { ehGestor[e.toLowerCase()] = 1; }));
  const geral = todos.split(',').filter(e => e && !ehGestor[e.toLowerCase()]).join(',');
  // gestor(a) da 1ª unidade (Valdecir) só recebe se estiver em EMAIL_AVISO (como sempre foi)
  const naLista = {}; todos.split(',').filter(Boolean).forEach(e => { naLista[e.toLowerCase()] = 1; });
  let vendPorId = {}; try { const pl = leadsDaPlanilha_(); Object.keys(pl).forEach(k => { vendPorId[k] = pl[k].vendedora; }); } catch (e) {}
  // gestor(a) cujo time recebeu TODOS os leads do lote vai junto no e-mail geral (1 e-mail só, como antes)
  const separados = [], junto = geral ? geral.split(',') : [];
  gest.forEach((g, k) => {
    const para = g.para.split(',').filter(e => e && (k > 0 || naLista[e.toLowerCase()]));
    if (!para.length) return;
    const meus = itens.filter(i => unidadeDe_(vendPorId[String(i.dados[0])] || '') === g.u);
    if (!meus.length) return;
    if (meus.length === itens.length) junto.push.apply(junto, para); else separados.push({ g, para: para.join(','), meus });
  });
  if (!junto.length && !separados.length) { Logger.log('EMAIL_AVISO não configurado.'); return true; }
  const ok = junto.length ? enviarAvisoPara_(junto.join(','), itens, url, false, desde, ate) : true;
  if (!ok) return false;                                // cota: fica tudo pendente (ninguém recebe repetido)
  separados.forEach(x => { try { enviarAvisoPara_(x.para, x.meus, url, false, desde, ate, true); } catch (e) { Logger.log('Aviso ' + x.g.u.nome + ': ' + e); } });
  return true;
}
function enviarAvisoPara_(para, itens, url, teste, desde, ate, doTime) {
  if (!para) { Logger.log('EMAIL_AVISO não configurado.'); return true; }
  const extra = teste || doTime ? 0 : Number(PropertiesService.getScriptProperties().getProperty('AVISOS_EXTRA') || 0);
  const qtd = itens.length + extra;
  const hm = d => Utilities.formatDate(d, CFG.TZ, 'HH:mm');
  ate = ate || new Date(); desde = desde || new Date(ate.getTime() - janelaAviso_() * 60000);
  const janela = `${hm(desde)} às ${hm(ate)}`;
  const assunto = (teste ? '[TESTE] ' : '') +
    `🔔 ${qtd} ${qtd === 1 ? 'lead novo disponível' : 'leads novos disponíveis'} (${janela})`;
  const MAX_CARTOES = 40;                                  // acima disso o Gmail corta a mensagem
  const extraCartoes = Math.max(0, itens.length - MAX_CARTOES);
  let vendPorId = {};
  try { const pl = leadsDaPlanilha_(); Object.keys(pl).forEach(k => { vendPorId[k] = pl[k].vendedora; }); } catch (e) {}
  const cards = itens.slice(-MAX_CARTOES).map(({ dados: d }) => {
    const quando = d[1] ? Utilities.formatDate(new Date(d[1]), CFG.TZ, "dd/MM/yyyy 'às' HH:mm") : '';
    const linha = (rot, val) => val === '' || val == null ? '' :
      `<tr><td style="padding:3px 0;font-size:13px;color:#6B7280;width:120px;vertical-align:top;">${rot}</td><td style="padding:3px 0;font-size:13px;color:#111;">${esc_(val)}</td></tr>`;
    const tel = soNumeros_(d[3]);
    const waNum = /^55\d{10,11}$/.test(tel) ? tel : '55' + tel;
    const wa = tel ? `<a href="https://wa.me/${waNum}" style="color:${CFG.AZUL};font-weight:bold;text-decoration:none;">${esc_(d[3])}</a>` : '';
    const plano = [d[13], d[14], d[16] ? 'Coparticipação: ' + d[16] : ''].filter(Boolean).join(' · ');
    return `
      <table width="100%" cellpadding="0" cellspacing="0" bgcolor="#F8FAFF" style="border:1px solid #DBE4FF;border-radius:8px;margin:0 0 14px 0;background-color:#F8FAFF;">
        <tr><td width="4" bgcolor="${CFG.AZUL}" style="background-color:${CFG.AZUL};width:4px;border-radius:8px 0 0 8px;">&nbsp;</td>
        <td style="padding:14px 16px;">
          <div style="font-size:16px;font-weight:bold;color:#111;margin-bottom:6px;">${esc_(d[2] || 'Sem nome')}${ehPJ_(d[11]) ? ' <span style="background-color:#7C3AED;color:#FFFFFF;font-size:11px;padding:2px 7px;border-radius:4px;vertical-align:middle;">🏢 PJ</span>' : ''}</div>
          <table cellpadding="0" cellspacing="0">
            ${wa ? `<tr><td style="padding:3px 0;font-size:13px;color:#6B7280;width:120px;">Telefone</td><td style="padding:3px 0;font-size:13px;">${wa}</td></tr>` : ''}
            ${linha('E-mail', d[4])}
            ${linha('Cidade', d[5] ? d[5] + (d[6] ? '/' + d[6] : '') : '')}
            ${linha('Vidas', d[9])}
            ${linha('Plano', plano)}
            ${linha('Recebido', quando)}
            ${linha('Vendedora', vendPorId[String(d[0])] || '')}
          </table>
        </td></tr>
      </table>`;
  }).join('');

  const vidas = itens.reduce((s, i) => s + (Number(i.dados[9]) || 0), 0);
  const nPJ = itens.filter(i => ehPJ_(i.dados[11])).length;
  const html = layout_({
    rotulo: 'W3G CONSULTORIA · LEADS HAPVIDA',
    titulo: qtd === 1 ? '1 lead novo disponível!' : `${qtd} leads novos disponíveis!`,
    subtitulo: `Caíram no portal Hapvida entre ${janela.replace(' às ', ' e ')}.<br>Quanto antes o contato, maior a conversão.`,
    stats: [[qtd, qtd === 1 ? 'LEAD NOVO' : 'LEADS NOVOS'], [vidas, 'VIDAS'], [janela.replace(' às ', '–'), 'JANELA']],
    corpo: `<p style="font-size:15px;color:#444;line-height:1.6;margin-top:0;">Olá 👋</p>
      ${nPJ ? destaque_(`🏢 <b>${nPJ} ${nPJ === 1 ? 'lead é' : 'leads são'} pessoa jurídica (PJ)</b> neste aviso${nPJ < itens.length ? ` — os outros ${itens.length - nPJ} são pessoa física` : ''}. No PipeRun o título começa com "${CFG.PIPERUN_PROJETO} PJ".`) : ''}
      ${destaque_('⚡ Lead quente: o ideal é o primeiro contato em até 5 minutos.')}${cards}
      ${extra + extraCartoes ? destaque_(`➕ E mais <b>${extra + extraCartoes}</b> lead${extra + extraCartoes > 1 ? 's' : ''} neste período — veja todos na planilha.`) : ''}`,
    botao: ['Abrir planilha de leads →', url],
    rodape: `Aviso automático a cada ${janelaAviso_()} minutos, enviado somente quando caem leads novos. Entre ${CFG.SILENCIO_INICIO}h e ${CFG.SILENCIO_FIM}h os avisos se acumulam e saem juntos às ${CFG.SILENCIO_FIM}h.`,
  });
  return enviar_(para, assunto, html);
}

// ===================== LAYOUT (padrão W3G) =====================

function layout_({ rotulo, titulo, subtitulo, stats, corpo, botao, rodape }) {
  return `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"></head>
<body bgcolor="${CFG.FUNDO}" style="margin:0;padding:0;background:${CFG.FUNDO};background-color:${CFG.FUNDO};font-family:Arial,Helvetica,sans-serif;">
<table width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${CFG.FUNDO}" style="background-color:${CFG.FUNDO};"><tr><td align="center" bgcolor="${CFG.FUNDO}" style="padding:40px 10px;background-color:${CFG.FUNDO};">
<table width="600" cellpadding="0" cellspacing="0" border="0" bgcolor="#FFFFFF" style="background-color:#FFFFFF;border-radius:12px;overflow:hidden;max-width:600px;">
  <tr><td align="center" bgcolor="${CFG.AZUL}" style="background-color:${CFG.AZUL};color:#FFFFFF;padding:40px 30px;border-radius:12px 12px 0 0;">
    <div style="font-size:12px;letter-spacing:2px;margin-bottom:10px;color:#FFFFFF;">${rotulo}</div>
    <h1 style="margin:10px 0;font-size:30px;color:#FFFFFF;">${titulo}</h1>
    <p style="margin:0;font-size:15px;color:#FFFFFF;">${subtitulo}</p>
  </td></tr>
  <tr><td align="center" bgcolor="${CFG.AZUL_CLARO}" style="padding:25px;background-color:${CFG.AZUL_CLARO};">
    <table width="100%" cellpadding="0" cellspacing="0"><tr>
      ${stats.map(([v, r]) => `<td align="center"><div style="font-size:22px;font-weight:bold;color:${CFG.AZUL};">${esc_(v)}</div><div style="font-size:11px;color:#6B7280;">${r}</div></td>`).join('')}
    </tr></table>
  </td></tr>
  <tr><td bgcolor="#FFFFFF" style="padding:35px 40px;background-color:#FFFFFF;">
    ${corpo}
    ${botao ? `<table width="100%" cellpadding="0" cellspacing="0" style="margin-top:25px;"><tr><td align="center">
      <table cellpadding="0" cellspacing="0" border="0"><tr>
        <td align="center" bgcolor="${CFG.AZUL}" style="background-color:${CFG.AZUL};border-radius:6px;">
          <a href="${botao[1]}" style="display:inline-block;padding:15px 35px;color:#FFFFFF;text-decoration:none;font-weight:bold;font-size:15px;font-family:Arial,Helvetica,sans-serif;">${botao[0]}</a>
        </td>
      </tr></table>
    </td></tr></table>` : ''}
  </td></tr>
  <tr><td align="center" bgcolor="#FAFAFA" style="background-color:#FAFAFA;padding:25px;font-size:12px;color:#888888;border-radius:0 0 12px 12px;">
    <b style="color:${CFG.AZUL};">W3G CONSULTORIA</b><br><br>${rodape}
  </td></tr>
</table></td></tr></table></body></html>`;
}
function destaque_(txt) {
  return `<table width="100%" cellpadding="0" cellspacing="0" style="margin:20px 0;"><tr>
    <td width="4" bgcolor="#3B82F6" style="background-color:#3B82F6;width:4px;">&nbsp;</td>
    <td bgcolor="#EFF6FF" style="background-color:#EFF6FF;padding:16px;font-size:14px;color:${CFG.AZUL_ESCURO};">${txt}</td>
  </tr></table>`;
}
function celula_(v, rot, cor) {
  return `<td align="center" width="25%"><div style="font-size:22px;font-weight:bold;color:${cor || CFG.AZUL};">${v}</div><div style="font-size:10px;color:#6B7280;">${rot}</div></td>`;
}
function pct_(a, b) { return b ? Math.round((a / b) * 1000) / 10 + '%' : '0%'; }

// ===================== ENVIO =====================

function destinatarios_(chave) {
  return (PropertiesService.getScriptProperties().getProperty(chave) || CFG.EMAILS_PADRAO[chave] || '')
    .split(/[,;]/).map(s => s.trim()).filter(Boolean).join(',');
}
/** Envia respeitando a cota diária do Google; se não houver cota, retorna false (fica pendente). */
var __CAPTURA = null;   // modo "juntar": em vez de enviar, guarda (usado no reenvio unificado)
var __DRENANDO = false;
function contaAtual_() { try { return String(Session.getEffectiveUser().getEmail() || '').toLowerCase(); } catch (e) { return ''; } }
/** v112: guarda o e-mail na aba oculta _fila_emails (HTML em pedaços de 45 mil caracteres — limite da célula é 50 mil). */
function enfileirarEmail_(para, assunto, html, cc) {
  const ss = SpreadsheetApp.getActive(); let a = ss.getSheetByName('_fila_emails');
  if (!a) { a = ss.insertSheet('_fila_emails', ss.getSheets().length); try { a.hideSheet(); } catch (e) {} a.getRange(1, 1, 1, 6).setValues([['Criado em (ms)', 'Para', 'Cópia', 'Assunto', 'Pedaços', 'HTML →']]); }
  const h = String(html || ''), partes = []; for (let i = 0; i < h.length; i += 45000) partes.push(h.slice(i, i + 45000));
  const linha = [String(Date.now()), String(para || ''), String(cc || ''), String(assunto || ''), String(partes.length)].concat(partes);
  if (a.getMaxColumns() < linha.length) a.insertColumnsAfter(a.getMaxColumns(), linha.length - a.getMaxColumns());
  const r = a.getLastRow() + 1; garantirLinhas_(a, r);
  a.getRange(r, 1, 1, linha.length).setNumberFormat('@').setValues([linha]);
}
/** v112: envia o que está na fila. soAntigos = conta reserva: só o que está parado há mais de EMAIL_RESERVA_MIN. */
function drenarEmails_(soAntigos) {
  const a = SpreadsheetApp.getActive().getSheetByName('_fila_emails'); if (!a || a.getLastRow() < 2) return 0;
  const vals = a.getRange(2, 1, a.getLastRow() - 1, a.getLastColumn()).getValues(), apagar = []; let n = 0;
  const limite = Date.now() - (CFG.EMAIL_RESERVA_MIN || 90) * 60000;
  for (let i = 0; i < vals.length; i++) {
    const r = vals[i], ts = Number(r[0]) || 0; if (!r[1]) { apagar.push(i + 2); continue; }
    if (soAntigos && ts > limite) continue;
    const html = r.slice(5, 5 + (Number(r[4]) || 1)).join('');
    __DRENANDO = true; let ok = false; try { ok = enviar_(String(r[1]), String(r[3]), html, String(r[2] || '') || undefined); } finally { __DRENANDO = false; }
    if (ok) { apagar.push(i + 2); n++; } else break;               // cota acabou: o resto espera
  }
  apagar.reverse().forEach(l => a.deleteRows(l, 1));
  return n;
}
/** v112: minutos que esta conta já rodou hoje (conta de reforço tem teto). */
function runtimeHoje_(props, somarMs) {
  const k = 'RUNTIME' + sufConta_() + '_' + Utilities.formatDate(new Date(), CFG.TZ, 'yyyyMMdd');
  let v = Number(props.getProperty(k) || 0);
  if (somarMs) { v += somarMs; props.setProperty(k, String(v)); try { props.getKeys().filter(x => x.indexOf('RUNTIME' + sufConta_() + '_') === 0 && x !== k).forEach(x => props.deleteProperty(x)); } catch (e) {} }
  return v / 60000;
}
function souContaEmail_() { return !CFG.CONTA_EMAIL || contaAtual_() === String(CFG.CONTA_EMAIL).toLowerCase(); }

function enviar_(para, assunto, html, cc) {
  if (__CAPTURA) { __CAPTURA.push({ para: String(para || ''), cc: String(cc || ''), assunto: String(assunto || ''), html: String(html || '') }); return true; }
  // v112: só a CFG.CONTA_EMAIL envia; a outra conta coloca na fila (aba oculta _fila_emails) e a conta de e-mail manda na rodada dela
  if (CFG.CONTA_EMAIL && contaAtual_() !== String(CFG.CONTA_EMAIL).toLowerCase() && !__DRENANDO && !/\[TESTE\]/.test(String(assunto))) {
    try { enfileirarEmail_(para, assunto, html, cc); logEmail_(para, cc, assunto, '📤 na fila — sai pela ' + CFG.CONTA_EMAIL, '—'); return true; }
    catch (e) { Logger.log('Fila de e-mail falhou, envio direto: ' + e); }
  }
  const n = para.split(',').length + (cc ? cc.split(',').length : 0);
  let resto = -1;
  try {
    resto = MailApp.getRemainingDailyQuota();
    if (resto < n) { Logger.log('Cota diária de e-mail esgotada; ficará pendente.'); logEmail_(para, cc, assunto, '⏸️ NÃO ENVIADO — cota de e-mail esgotada (' + resto + ' restantes); tenta de novo', resto); return false; }
    // v94: o mesmo relatório (assunto + destinatários) não sai 2x no mesmo dia, mesmo se a rodada for cortada antes de marcar "enviado"
    const repetivel = /teste|auditoria|lead novo|leads novos|reenvio|não chegaram/i.test(String(assunto));
    const dedupDia = 'EMAIL_DEDUP_' + Utilities.formatDate(new Date(), CFG.TZ, 'yyyy-MM-dd'), props = PropertiesService.getScriptProperties();
    const chave = sha256_([assunto, para, cc || ''].join('|')).slice(0, 12);
    let ja = []; if (!repetivel) { try { ja = JSON.parse(props.getProperty(dedupDia) || '[]'); } catch (e) {} if (ja.indexOf(chave) >= 0) { logEmail_(para, cc, assunto, '⏭️ já enviado hoje — não repeti', resto); return true; } }
    const msg = { to: para, subject: assunto, htmlBody: html, name: 'W3G · Leads Hapvida' };
    if (cc) msg.cc = cc;
    MailApp.sendEmail(msg);
    if (!repetivel) { try { ja.push(chave); props.setProperty(dedupDia, JSON.stringify(ja.slice(-300))); props.getKeys().filter(k => /^EMAIL_DEDUP_/.test(k) && k !== dedupDia).forEach(k => props.deleteProperty(k)); } catch (e) {} }
    logEmail_(para, cc, assunto, '✅ enviado', resto - n);
    return true;
  } catch (e) {
    Logger.log('Falha ao enviar e-mail (tenta de novo na próxima rodada): ' + e);   // nada se perde: fica pendente
    logEmail_(para, cc, assunto, '❌ ERRO: ' + String(e.message || e).slice(0, 150), resto);
    return false;
  }
}
/** Registro de TODO e-mail que a automação tenta mandar (aba oculta "_emails", últimos 500). */
function logEmail_(para, cc, assunto, resultado, cotaResto) {
  try {
    const ss = SpreadsheetApp.getActive(); let a = ss.getSheetByName('_emails');
    if (!a) { a = ss.insertSheet('_emails', ss.getSheets().length); try { a.hideSheet(); } catch (e) {}
      a.getRange(1, 1, 1, 7).setValues([['Data/hora', 'Assunto', 'Para', 'Cópia', 'Resultado', 'Conta que enviou', 'Cota de e-mail restante hoje']]).setFontWeight('bold').setBackground('#1F3864').setFontColor('#FFFFFF');
      a.setFrozenRows(1); [130, 380, 330, 200, 300, 230, 120].forEach((w, i) => a.setColumnWidth(i + 1, w)); }
    a.insertRowAfter(1);
    a.getRange(2, 1, 1, 7).setNumberFormat('@').setValues([[Utilities.formatDate(new Date(), CFG.TZ, 'dd/MM/yyyy HH:mm:ss'), String(assunto).slice(0, 200), para, cc || '', resultado, Session.getEffectiveUser().getEmail() || '', String(cotaResto)]]);
    a.getRange(2, 1, 1, 7).setBackground(/✅/.test(resultado) ? null : '#FEE2E2');
    if (a.getLastRow() > 501) a.deleteRows(502, a.getLastRow() - 501);
  } catch (e) { Logger.log('Log de e-mails: ' + e); }
}
function lerPendentes_() {
  try { return JSON.parse(PropertiesService.getScriptProperties().getProperty('AVISOS_PENDENTES') || '[]'); } catch (e) { return []; }
}
function salvarPendentes_(lista) {
  // limite do Google: 9 KB por propriedade. Se estourar, guarda os mais recentes e
  // conta os excedentes — o e-mail avisa "+ X leads, veja a planilha" (todos estão na planilha).
  const props = PropertiesService.getScriptProperties();
  let l = lista, txt = JSON.stringify(l), cortados = 0;
  while (txt.length > 8500 && l.length) { l = l.slice(1); cortados++; txt = JSON.stringify(l); }
  props.setProperty('AVISOS_PENDENTES', txt);
  if (!lista.length) props.deleteProperty('AVISOS_EXTRA');
  else if (cortados) props.setProperty('AVISOS_EXTRA', String(Number(props.getProperty('AVISOS_EXTRA') || 0) + cortados));
}

/**
 * Alerta de erro por e-mail, SEM alarme falso:
 * - oscilação do servidor do Planium (timeout etc.): só avisa se falhar 3 rodadas seguidas (≥ 15 min sem conseguir);
 * - erro de login/senha ou outro erro real: avisa na hora;
 * - no máximo 1 e-mail a cada 6h enquanto o problema continuar.
 */
function avisarErro_(e) {
  const props = PropertiesService.getScriptProperties();
  const seguidas = Number(props.getProperty('FALHAS_SEGUIDAS') || 0);
  const msg = String((e && e.message) || e);
  const oscilacao = (e && e.transitorio) || /timed out|timeout|instável|HTTP 50[234]|502|503|504/i.test(msg);
  if (oscilacao && seguidas < 3) return;
  if (silencio_()) return;                               // 23h–6h sem e-mail; se continuar com erro, avisa a partir das 6h
  if (Date.now() - Number(props.getProperty('ULTIMO_AVISO_ERRO') || 0) < CFG.AVISO_ERRO_HORAS * 3600000) return;
  const ultOk = Number(props.getProperty('ULTIMA_RODADA_OK') || 0);
  const desde = ultOk ? Utilities.formatDate(new Date(ultOk), CFG.TZ, "dd/MM 'às' HH:mm") : 'desconhecido';
  const login = /Login recusado|senha|inválid/i.test(msg);
  const causa = login
    ? 'O Planium recusou o login. Provavelmente a senha mudou.\nO que fazer: planilha → menu ⚙️ Leads GNDI → 1. Configurar acesso.'
    : oscilacao
      ? 'O servidor do Planium está instável ou fora do ar (não responde). Não é problema de senha nem da automação.\nO que fazer: nada — a automação tenta de novo a cada 5 min e recupera os leads quando o portal voltar. Se passar de algumas horas, confira se o portal abre no navegador.'
      : 'Erro inesperado na comunicação com o Planium.\nO que fazer: abra uma conversa com o Claude e cole este e-mail.';
  const para = destinatarios_('EMAIL_ERRO') || Session.getEffectiveUser().getEmail();
  try {
    MailApp.sendEmail(para, oscilacao ? '⚠️ Leads Hapvida: portal Planium instável' : '⚠️ Automação de leads Hapvida parou',
      `A automação não está conseguindo buscar os leads${oscilacao ? ' há ' + (seguidas * CFG.INTERVALO_MIN) + ' minutos' : ''}.\n` +
      `Última atualização bem-sucedida: ${desde}.\n\n${causa}\n\nDetalhe técnico: ${msg}\n\n` +
      `Você recebe no máximo 1 aviso a cada ${CFG.AVISO_ERRO_HORAS}h enquanto o problema continuar.`);
    props.setProperty('ULTIMO_AVISO_ERRO', String(Date.now()));
  } catch (x) { Logger.log('Não foi possível enviar o alerta de erro: ' + x); }
}

// ===================== PLANIUM =====================

function obterToken_(forcar) {
  const props = PropertiesService.getScriptProperties();
  const tok = props.getProperty('LEADS_TOKEN');
  const ts = Number(props.getProperty('LEADS_TOKEN_TS') || 0);
  if (!forcar && tok && (Date.now() - ts) < CFG.TOKEN_VALIDADE_MIN * 60000) return tok;

  const usuario = props.getProperty('PLANIUM_USUARIO'), senha = props.getProperty('PLANIUM_SENHA');
  if (!usuario || !senha) throw new Error('Configure PLANIUM_USUARIO e PLANIUM_SENHA nas Propriedades do script.');

  const { r: r1, j: j1 } = planiumLoginPost_(usuario, senha, '/web/login/entrar?target=leadsV2');   // v179
  if (j1.retcode !== 0) throw new Error('Login recusado pelo Planium: ' + (j1.message || JSON.stringify(j1).slice(0, 200)));
  const h = r1.getAllHeaders();
  const chave = Object.keys(h).find(k => k.toLowerCase() === 'planium-dnv-session');
  const sessao = chave && h[chave];
  if (!sessao) throw new Error('Login OK, mas o Planium não devolveu a sessão.');

  const r2 = ufFetch_(CFG.OAUTH_URL, {
    method: 'post', contentType: 'application/json', muteHttpExceptions: true,
    headers: { 'Planium-dnv-Session': sessao, 'planium-dnv-fqdn': CFG.FQDN, Origin: CFG.ORIGIN, Referer: CFG.ORIGIN + '/' },
    payload: JSON.stringify({ request: 'getcode', application: 'leads', scope: 'operadora' }),
  });
  const j2 = parseJson_(r2, 'oauth');
  if (j2.retcode !== 0 || !j2.result) throw new Error('Falha ao gerar código do app de Leads: ' + (j2.message || r2.getContentText().slice(0, 200)));

  const r3 = ufFetch_(CFG.LEADS_AUTH, {
    method: 'post', contentType: 'application/json', muteHttpExceptions: true,
    headers: { Origin: CFG.ORIGIN, Referer: CFG.ORIGIN + '/' },
    payload: JSON.stringify({ code: j2.result.code, client: j2.result.client_id }),
  });
  const j3 = parseJson_(r3, 'auth');
  const token = j3.data && j3.data.accessToken;
  if (!token) throw new Error('Falha ao obter token de Leads: ' + r3.getContentText().slice(0, 200));

  props.setProperty('LEADS_TOKEN', token);
  props.setProperty('LEADS_TOKEN_TS', String(Date.now()));
  return token;
}

/**
 * Busca uma página da API de leads com nova tentativa automática quando o servidor do Planium
 * oscila (timeout / 502 / 503 / 504 / resposta sem dados). Até 3 tentativas: na hora, +3 s, +8 s.
 * Devolve o JSON, ou { instavel: true, msg } se as 3 falharem por oscilação.
 */
function paginaLeads_(token, tipo, arq, p) {
  const url = `${CFG.LEADS_API}?type=${tipo}&archived=${arq}&page=${p}&take=50`;
  let ultimo = '';
  for (let tentativa = 0; tentativa < 3; tentativa++) {
    if (tentativa) Utilities.sleep(tentativa === 1 ? 3000 : 8000);
    let r;
    try { r = ufFetch_(url, { headers: { Authorization: 'Bearer ' + token }, muteHttpExceptions: true }); }
    catch (e) { ultimo = String(e.message || e); continue; }                 // falha de rede do Google
    const code = r.getResponseCode();
    if (code === 401 || code === 403) throw new Error(code + ' token expirado ou sem permissão (leads)');
    const txt = r.getContentText() || '';
    let j = null; try { j = JSON.parse(txt); } catch (e) {}
    if (code < 400 && j && j.data && Array.isArray(j.data.data)) return j;
    ultimo = `HTTP ${code}: ${txt.slice(0, 150)}`;
    const oscilacao = code >= 500 || code === 429 || /timed out|timeout|temporar/i.test(txt) || (j && !j.data);
    if (!oscilacao) throw new Error('Resposta inesperada da API de leads: ' + ultimo);
  }
  return { instavel: true, msg: ultimo };
}

function buscarLeads_(token, porId) {
  porId = porId || {};
  const props = PropertiesService.getScriptProperties();
  let estado = {};
  try { estado = JSON.parse(props.getProperty('BUSCA_ESTADO') || '{}'); } catch (e) { estado = {}; }
  const inicio = Date.now();
  const tempoOk = () => (Date.now() - inicio) / 1000 < CFG.TEMPO_MAX_BUSCA_SEG;
  const limiteRevisao = Date.now() - CFG.HORAS_REVISAO * 3600000;
  const vistos = {};
  const todos = [];

  const pagina = (tipo, arq, p) => {
    const principal = tipo === 'mql' && arq === '0';          // "Leads recebidos": essa lista é obrigatória
    let j;
    try { j = paginaLeads_(token, tipo, arq, p); }
    catch (e) { if (principal || /token/.test(e.message)) throw e; Logger.log(`Lista ${tipo}/${arq}: ${e.message}; pulando nesta rodada.`); return { lista: [], temMais: false, falhou: true }; }
    if (j.instavel) {
      if (principal) { const e = new Error('Planium instável (o servidor não respondeu após 3 tentativas): ' + j.msg); e.transitorio = true; throw e; }
      Logger.log(`Lista ${tipo}/${arq} instável; pulando nesta rodada.`);
      return { lista: [], temMais: false, falhou: true };
    }
    j.data.data.forEach(l => { if (!vistos[l.id]) { vistos[l.id] = 1; todos.push(l); } });
    return { lista: j.data.data, temMais: !!(j.data.meta && j.data.meta.hasNextPage) && j.data.data.length > 0 };
  };

  const listas = [];
  CFG.ARQUIVADOS.forEach(arq => CFG.TIPOS.forEach(tipo => listas.push({ tipo, arq, k: tipo + '_' + arq })));

  // Fase 1 — leads novos primeiro: a API devolve do mais novo para o mais antigo.
  // Em lista já varrida por completo, pagina até encontrar uma página inteira conhecida e antiga.
  listas.forEach(L => {
    const est = estado[L.k] || {};
    for (let p = 1; p <= 400 && tempoOk(); p++) {
      const { lista, temMais, falhou } = pagina(L.tipo, L.arq, p);
      if (falhou) { L.falhou = true; return; }
      if (!temMais) { if (!est.completa && p === 1) estado[L.k] = { completa: true }; return; }
      if (!est.completa) return;                                  // lista ainda em importação: o resto é na fase 2
      const conhecida = lista.every(l => porId[String(l.id)]);
      const maisNovo = Math.max.apply(null, lista.map(l => new Date(l.createdAt).getTime() || 0));
      if (conhecida && maisNovo < limiteRevisao) return;
    }
  });

  // Fase 2 — importação do histórico, retomando de onde parou (limite de 6 min do Google)
  listas.forEach(L => {
    const est = estado[L.k] || {};
    if (est.completa || L.falhou) return;
    let p = Math.max(2, est.pagina || 2);
    while (p <= 400) {
      if (!tempoOk()) { estado[L.k] = { pagina: p }; Logger.log('Histórico parcial em ' + L.k + ' (pág. ' + p + '); continua na próxima rodada.'); return; }
      const { temMais, falhou } = pagina(L.tipo, L.arq, p);
      if (falhou) { estado[L.k] = { pagina: p }; return; }
      if (!temMais) break;
      p++;
    }
    estado[L.k] = { completa: true };
  });

  props.setProperty('BUSCA_ESTADO', JSON.stringify(estado));
  return todos;
}

// ===================== PLANILHA =====================

function prepararPlanilha_() {
  const ss = SpreadsheetApp.getActive();
  if (ss.getSpreadsheetTimeZone() !== CFG.TZ) ss.setSpreadsheetTimeZone(CFG.TZ);
  let reg = ss.getSheetByName(CFG.ABA_REG);
  if (!reg) {
    reg = ss.insertSheet(CFG.ABA_REG, ss.getSheets().length);
    reg.getRange(1, 1, 1, 11).setValues([['ID', 'Criado em', 'Telefone', 'Tipo', 'ID original', 'Atualizado no portal', 'PipeRun pessoa', 'PipeRun oportunidade', 'PipeRun vendedora', 'Fila: vendedora', 'Fila: posição']]);
    reg.getRange('C:C').setNumberFormat('@');            // telefone como texto
    reg.getRange('F:F').setNumberFormat('@');
    reg.protect().setDescription('Memória da automação de leads — não editar').setWarningOnly(true);
    reg.hideSheet();
  }
  if (reg.getRange(1, 7).getValue() !== 'PipeRun pessoa' || reg.getRange(1, 10).getValue() !== 'Fila: vendedora') {   // planilhas criadas antes
    reg.getRange(1, 7, 1, 5).setValues([['PipeRun pessoa', 'PipeRun oportunidade', 'PipeRun vendedora', 'Fila: vendedora', 'Fila: posição']]);
  }
}

/** Remove a "Página1" vazia da planilha nova, só quando já existe aba de mês visível. */
function limparAbaPadrao_() {
  const ss = SpreadsheetApp.getActive();
  if (!abasMes_().length) return;
  ss.getSheets().forEach(sh => {
    if (/^(Página|Sheet|Planilha)\s?1$/.test(sh.getName()) && sh.getLastRow() === 0) ss.deleteSheet(sh);
  });
}

const DIAS = ['Domingo', 'Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira', 'Sábado'];
const MESES = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
function nomeAbaMes_(d) {
  const [ano, mes] = Utilities.formatDate(d, CFG.TZ, 'yyyy-MM').split('-');
  return MESES[Number(mes) - 1] + ' ' + ano;
}
/** Abas de mês em ordem cronológica (mais antiga primeiro). */
function abasMes_() {
  const re = new RegExp('^(' + MESES.join('|') + ') (\\d{4})$');
  return SpreadsheetApp.getActive().getSheets()
    .map(sh => ({ sh, m: sh.getName().match(re) }))
    .filter(x => x.m)
    .sort((a, b) => (Number(a.m[2]) * 12 + MESES.indexOf(a.m[1])) - (Number(b.m[2]) * 12 + MESES.indexOf(b.m[1])))
    .map(x => x.sh);
}
/** Aba do mês da data; se não existir, cria no padrão, na posição cronológica. */
function obterAbaMes_(d) {
  const ss = SpreadsheetApp.getActive();
  const nome = nomeAbaMes_(d);
  let aba = ss.getSheetByName(nome);
  if (aba) return aba;
  const chave = s => { const [m, a] = s.split(' '); return Number(a) * 12 + MESES.indexOf(m); };
  const depois = abasMes_().filter(sh => chave(sh.getName()) < chave(nome)).length;
  aba = ss.insertSheet(nome, depois);
  aba.getRange(1, 1, 1, COLUNAS.length).setValues([COLUNAS]).setFontWeight('bold').setFontColor('#FFFFFF')
    .setBackground('#1F3864').setWrap(true).setVerticalAlignment('middle').setHorizontalAlignment('center')
    .setFontFamily('Arial').setFontSize(10);
  aba.setFrozenRows(1); aba.setFrozenColumns(2);
  [80, 120, 170, 120, 230, 130, 40, 160, 60, 50, 80, 100, 70, 170, 95, 85, 95, 85, 150, 75, 95, 220, 260, 420, 120, 300]
    .forEach((w, i) => aba.setColumnWidth(i + 1, w));
  aba.getRange('A:Z').createFilter();                     // filtro em colunas inteiras: cobre linhas futuras
  aba.getRange(1, 1, 1, COLUNAS.length).protect().setDescription('Cabeçalho usado pela automação — não renomear').setWarningOnly(true);
  aba.getRange('D:D').setNumberFormat('@');
  return aba;
}

/**
 * Mapa "nome da coluna → número da coluna", lido do cabeçalho da aba.
 * Assim, se a equipe inserir ou mover colunas, cada dado continua indo para a coluna certa.
 */
function mapaColunas_(aba) {
  const larg = Math.max(aba.getLastColumn(), 1);
  const cab = aba.getRange(1, 1, 1, larg).getValues()[0];
  const mapa = { _larg: larg };
  cab.forEach((t, i) => { const k = String(t).trim(); if (k && !mapa[k]) mapa[k] = i + 1; });
  return mapa;
}
/** Lê uma linha da aba no formato padrão (24 campos na ordem de COLUNAS). */
function lerCanonica_(aba, linha, mapa) {
  const row = aba.getRange(linha, 1, 1, mapa._larg).getValues()[0];
  return COLUNAS.slice(0, COLS_DADOS).map(n => (mapa[n] ? row[mapa[n] - 1] : ''));
}
/** Converte uma linha padrão para a largura/ordem atual da aba (colunas extras da equipe ficam vazias). */
function paraLayout_(canon, mapa) {
  const row = new Array(mapa._larg).fill('');
  COLUNAS.slice(0, COLS_DADOS).forEach((n, i) => { if (mapa[n]) row[mapa[n] - 1] = canon[i]; });
  return row;
}

function formatarNovas_(aba, ini, n, mapa) {
  const regra = SpreadsheetApp.newDataValidation().requireValueInList(CFG.VENDEDORAS, true)
    .setAllowInvalid(false).setHelpText('Selecione a vendedora responsável').build();
  aba.getRange(ini, 1, n, mapa._larg).setFontFamily('Arial').setFontSize(10).setVerticalAlignment('top');
  if (mapa['Recebido em']) aba.getRange(ini, mapa['Recebido em'], n, 1).setNumberFormat('dd/MM/yyyy HH:mm');
  if (mapa['Vendedora']) aba.getRange(ini, mapa['Vendedora'], n, 1).setDataValidation(regra).setBackground('#FFF2CC');
  if (mapa['Observações']) aba.getRange(ini, mapa['Observações'], n, 1).setBackground('#FFF2CC').setWrap(true);
}

function lerRegistros_(reg) {
  const n = reg.getLastRow();
  return n > 1 ? reg.getRange(2, 1, n - 1, 11).getValues() : [];
}

// ===================== UTILITÁRIOS =====================

function hojeStr_() { return meioDia_(Utilities.formatDate(new Date(), CFG.TZ, 'yyyy-MM-dd')); }
/** Meio-dia (horário de Brasília) de uma data 'yyyy-MM-dd' — evita qualquer problema de fuso. */
function meioDia_(ymd) { return new Date(ymd + 'T15:00:00Z'); }
/** 0 = domingo … 6 = sábado, no horário de Brasília. */
function diaSemana_(d) { return meioDia_(Utilities.formatDate(d, CFG.TZ, 'yyyy-MM-dd')).getUTCDay(); }
/** Garante que a aba tenha linhas suficientes (o Sheets nasce com 1.000 e não cresce sozinho via getRange). */
function garantirLinhas_(aba, ultimaNecessaria) {
  const max = aba.getMaxRows();
  if (ultimaNecessaria > max) aba.insertRowsAfter(max, Math.max(ultimaNecessaria - max, 500));
}
function addDias_(d, n) { return new Date(d.getTime() + n * 86400000); }
function diaStr_(d) { return Utilities.formatDate(d, CFG.TZ, 'yyyy-MM-dd'); }
function lerResumo_(txt) {
  const out = { cidade: '', uf: '', dep: '' };
  if (!txt) return out;
  const m = txt.match(/cidade e UF informada são (.*?) e (\S+?)\. Seu email/);
  if (m) { out.cidade = m[1] === 'null' ? '' : m[1]; out.uf = m[2] === 'null' ? '' : m[2]; }
  const d = txt.match(/dependentes informados é (\d+)/);
  if (d) out.dep = Number(d[1]);
  return out;
}
function soNumeros_(v) { return String(v || '').replace(/\D/g, ''); }
function formatarTelefone_(p) {
  const d = soNumeros_(p);
  if (d.length === 11) return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
  if (d.length === 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return p || '';
}
// v179 (16/11): o Planium mudou o login no domingo 15/11 — a tela de login agora manda a SENHA PURA (antes era o SHA-256 dela).
// Tenta primeiro o jeito que funcionou da última vez (guardado em PLANIUM_LOGIN_MODO); se recusar, tenta o outro UMA vez (no máximo 2 tentativas).
function planiumLoginPost_(usuario, senha, referer) {
  const props = PropertiesService.getScriptProperties(), modos = props.getProperty('PLANIUM_LOGIN_MODO') === 'sha256' ? ['sha256', 'pura'] : ['pura', 'sha256'];
  let r = null, j = null;
  for (const m of modos) {
    r = ufFetch_(CFG.LOGIN_URL, { method: 'post', contentType: 'application/json', muteHttpExceptions: true,
      headers: { 'planium-dnv-fqdn': CFG.FQDN, Origin: CFG.ORIGIN, Referer: CFG.ORIGIN + (referer || '/web/login/entrar?target=leadsV2') },
      payload: JSON.stringify({ action: 'login', password: m === 'sha256' ? sha256_(senha.trim()) : senha.trim(), tipo: '*', user: usuario.trim() }) });
    j = parseJson_(r, 'login');
    if (j.retcode === 0) { if (props.getProperty('PLANIUM_LOGIN_MODO') !== m) props.setProperty('PLANIUM_LOGIN_MODO', m); break; }
    if (!/senha|incorret|inv[aá]lid/i.test(String(j.message || ''))) break;   // erro que não é de senha: não insiste
  }
  return { r, j };
}
function sha256_(s) {
  return Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, s, Utilities.Charset.UTF_8)
    .map(b => ('0' + (b & 0xff).toString(16)).slice(-2)).join('');
}
function parseJson_(resp, etapa) {
  const code = resp.getResponseCode();
  if (code === 401 || code === 403) throw new Error(code + ' token expirado ou sem permissão (' + etapa + ')');
  const txt = resp.getContentText();
  if (!txt || !txt.trim()) throw new Error(`O Planium respondeu vazio na etapa "${etapa}" (HTTP ${code}). Me envie este print.`);
  try { return JSON.parse(txt); }
  catch (e) { throw new Error(`Resposta inválida do Planium (${etapa}, HTTP ${code}): ` + txt.slice(0, 200)); }
}
function esc_(v) { return String(v == null ? '' : v).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }

// ===================== PAINEL DE TV (v119) =====================
// App da Web: ?tv=mogi | ?tv=consolacao  (+ &k=<token>). Atualiza sozinho a cada 2 min. Nome do cliente só o 1º nome.
CFG.TV = CFG.TV || {
  marca: 'OPTAS', subtitulo: 'OPTAS Consultoria · Vendas Hapvida',
  // identidade OPTAS: laranja #FF811B + branco; fundo escuro para TV (contraste e menos cansaço)
  cores: { fundo: '#17171A', painel: '#232327', borda: '#38383E', primaria: '#FF811B', destaque: '#FFB45E', positivo: '#2ECC71', texto: '#FFFFFF', suave: '#B7B7C0' },
  atualizarSeg: 120,
  equipes: { mogi: 'Mogi', consolacao: 'Consolação' },
  metaVendedor: 10000,    // META 1 por vendedor(a): R$ de propostas EM CONTRATO + IMPLANTADO no mês (valor mensal) — time = soma
  meta2Extra: 5000,       // META 2 = meta 1 + 5 mil → prêmio surpresa
  metaEquipe: {},         // opcional: { mogi: 40000, consolacao: 50000 } (meta 1 do time)
  metaPorVendedor: {      // v125: META 1 individual (quem não está aqui usa metaVendedor). Meta do time = soma das metas.
    'Wanderleia Gugel Soares': 10000, 'Elaine Aparecida Martinez': 10000, 'Kevelin Diniz': 5000, 'Isabela Alves': 5000,
    'Karoline Souza da Silva': 6000, 'Victor Brito Marino': 6000, 'Gabrielly de Jesus Santos': 6000, 'Vitor Henrique Souza dos Santos': 6000, 'Samia Pereira Mesquita': 6000,
  },
};
function doGet(e) {
  const p = (e && e.parameter) || {}, props = PropertiesService.getScriptProperties();
  const tok = props.getProperty('TV_TOKEN');
  if (!tok || p.k !== tok) return HtmlService.createHtmlOutput('<h2 style="font-family:Arial">Acesso negado — use o link do menu ⚙️ Leads GNDI → TV.</h2>').setTitle('Painel de vendas');
  const chave = semAcento_(String(p.tv || 'mogi')).replace(/[^a-z]/g, ''), nomeU = (CFG.TV.equipes || {})[chave] || 'Mogi';
  if (chave === 'gerencial') { let hg; try { hg = tvGerHtml_(p.demo); } catch (err) { hg = '<meta http-equiv="refresh" content="60"><h2 style="font-family:Arial">Atualizando… (' + esc_(String(err.message || err)) + ')</h2>'; }
    return tvApp_(HtmlService.createHtmlOutput(hg).setTitle(`${CFG.TV.marca} Gerencial`), 'gerencial').addMetaTag('viewport', 'width=device-width, initial-scale=1').setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL); }
  const u = (CFG.UNIDADES || []).find(x => semAcento_(x.nome) === semAcento_(nomeU));
  let html; try { html = tvHtml_(u, chave, p.demo); } catch (err) { html = '<meta http-equiv="refresh" content="60"><h2 style="font-family:Arial">Atualizando… (' + esc_(String(err.message || err)) + ')</h2>'; }
  return tvApp_(HtmlService.createHtmlOutput(html).setTitle(`${CFG.TV.marca} ${nomeU}`), chave).addMetaTag('viewport', 'width=device-width, initial-scale=1').setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
/** Menu: gera (1x) o token e mostra os links das TVs. */
/** v202: painel salvo na tela inicial do celular abre como APP (tela cheia, sem barra do Safari), com nome curto e o ícone da OPTAS (CFG.TV.icone = link público de um PNG). */
function tvApp_(h, chave) {
  try { h.addMetaTag('apple-mobile-web-app-capable', 'yes'); } catch (e) {}
  try { h.addMetaTag('mobile-web-app-capable', 'yes'); } catch (e) {}
  const ic = tvIcone_(chave === 'gerencial' ? 'branco' : 'laranja'); if (ic) try { h.setFaviconUrl(ic); } catch (e) {}   // v203: unidades = laranja · gerencial = branco
  return h;
}
/** v203: ícone da OPTAS (laranja = unidades, branco = gerencial) num PNG público no Drive — criado 1x sozinho; o link termina em .png (exigência do Google). */
const TV_ICONE_PNG = { laranja: 'iVBORw0KGgoAAAANSUhEUgAAALQAAAC0CAMAAAAKE/YAAAAAwFBMVEX///////7//v7//v3//vz//f3//fz//fv//Pr/+vb/+PL/9u7/8+r/8OT/7t//69v/6NT/483/3sT/2rz/1rT/0av/y6H/xpf/wIz/uoP/tHj/r2//rGj/p2D/olf/nU//mkj/l0L/lD7/kDf/jTL/iy3/iCn/hiT/hCH/gx//gh7/gh3/ghz/gRz/gRv/gRr/gBv/gBr/gBn/fxn/fxj/fxf/fhf/fhb/fhX/fRX/fRT/fRP/fBP/fBL/fBH/eg8CeV1eAAARVUlEQVR42u2cCZOquraAA3hxngcEBEdUCGEfaBDB6f//q7uCQ2sLqPQ+Ve/VhV3V3XZr+EhW1pyNrP+HF8qhc+gcOofOoXPoHDqHzqFz6Bw6h86hc+gcOofOoXPoHDqHzqFz6Bw6h86hc+gc+v8UtIl1wySmaWJMst+WwMejyyT/OjTBlh8eD4Gj4+3e/4NxJmITE8fzt+Eu3PqeY37+8Oijmzk7Y66Igx5cfXm2DkJsfE5suqG1XMwmqqJOZoulvSc6+begCbYPc7FbK6HzxVTbwmQbmvgzZGfvzqR+s1arlIvlSq3W7KvW0fkM+21o0/KWoxal5fjoYuDHal/dBO8vr4m/tku130QPV7krLU8W/heg8ddK6ZUQx7HM9WYsV4A7DiYBPNB7S/Xlz8UOrBRTYFmWoRcbDYJakrb7YLLfgybE04QqTPLjHCGWR6gmmzZ+ZwjLX8p0qbgfozAF+EV3uif4r0IT2x33WMQx6OlieMQMLPf1/f6x16M2D8sTMwhIHKpKjkP+IjS2NamJmLi7RVKC+kvvBTXGmtIrI4ZDCRcISW+Gzb8GjTdLoRw7zZfJ5lB3scGppiRYxEnXw2TDKBPb/EvQ2NEoc8r9UBF1l1/J9zNtb9JjUIFJG4MKWmfimH8FGm/mPQ6l3w/xICE2SX5qsYZYFr26eNTW3qJ+BU0sXUAs8/p+w72RoOjCSTddMu5GGbh/AZrYK7GKXk8Sy1XH+zixJv/44xbi2HeYYXfw0sH4NbTpKbUkZjA0YBsuPBxqLWKWFltrEI0CevPiUHUa4F9CY3fWSVhZahHOos5EFr2ABP9JqnV/MXhTNK7U3ZVNfgVNrPWwECvQlKMhjFRF7NbPLxmuov6cJBwsek8G8BW19HqqUbpwqM1Y4SggvifNg/3hEOpTaVClQsuhzqMGMfF23E7R7/HQTH3m419AE3vZj11bDjWUr6OLDcPAlhuG4w79HceNDvh+mUK1jj6a5vPYg82voK1R7C4EwZsfsGFeAydjtxIriKNS/X07k6zk2ufMoM9r01dTjVInuhd3Vw711r7+qCNOMKlF1NRuaha7K6GYgTma6lfKOgXadIGEjZtnzdV/vFUPQc0Uyop+uR32Vv0494h60CyTKuYMqs22ODu0WHy23yxTn4b605v14xTmWrx48tjXes9bkOO5mx/OpVGPXliYNJk2B7ETLcQG4eZ61ECib56ZqXpnHo1dpNhLEBVCdBiZJiZRPvqemRHadLQYw8IwlfEOx3vdU2ESQevBpPVoBcHJh6vZGyqTxWI+VeVBCyUaHdBN83TqFGh/2nget4C6etLG9Z3oafT9rIX4R1cZVTrSaOrvw8CnGY/9XpO7fCI1K5+MbNA4VMrPIs0hMUzaJeewHIfT9j0zJWsKs+PpdMI6xjQ1BQr+67hWukkeAhJ2OONMe/KzBWdQWQ1TgxS8VRt3skFnuSWOJ+p4rE4s507fkIMeb7rg0710ByQZmjjSMzSLqqlWlhinUfWbmSJ35ancq9K0QXmwsO5YdIckGdzmJFVVp2kPMUbhodo8BZrgvfQdmlHkpjSVmkUqp2AxAfpBuTurBAkpyn9IRosYD50y0yY+SDczSJE70jRKdRSoP8WL5GHRMcH+JDbCYNAwVT4+nGkGVcaJrqNpbaTixQzSby3J1gY8eN4MXfKKvCfkSa2KJS4Ouq9lgza9GGiAkZI2IrbIEDHsNY3REFcn2JPnh+BRFVxA8uyS4e6DdrwKdXqEm6anpRjoAuoniAd2fAHdgq9yf3ayhuULEY9qamjEzJ1xHKL/xO3EhZsNeivHWNrE8cDdGDBnZpDmtoKP01sQzqP2ON4Hgjih/CzVYBNnm0zQeKfGGBcYUI5zZ3B4czdANAbr01yoXuedR91lgkyZrtZ6ViAsqk/SFGsKdDCpxTpM7fmzvOHtFEw3c57mmrhaiA10UdcMD7Zik2T7sT+Mg66Ns0Gb7qITHwOI+58IxAPXm48Sz2BN5poI0S7PXhK5aGA5iQTGQYqd6fEGZ1N5uB+XsYDQc/ojLxOFC0U2iru746hgcI3BaU5VT8lfG8dRgnhkkmlY8mGCle3MjXsM7M1r5z+VuvJE7tzlzcERENZOyqQZR/n5JrARp9nEA6Dj3Lwz9SLQzYfcWbPeqDUH6lRu3qf6OVQSjNSMu7GXYqFnGcXD9CaN+JQYuGHaYYONq7UA86xpq9VyKrYuqafrzcuSR0tAppmcwxJioVPDgDTfw1m2EjxeGFWc7faeQ2juwyC2fzotlH4dPaQaKXNA6M3dLxxfTTJj75HdIlqE2P3kkAg1B8pi+Wd3PB0DC+Y4KrQ9pMAKqCKRiNlZaAnxNfbHlTjj0lv/yegwYV8tJaXTKV6x3uqL8kge9prVcxb1UYaqI5+6SMReD1rj+PS1cRrGaCgWgufMGSZn2U4u7XB8fHrgxtwab6Nyveku26B4AyPOL9TaMcEzqowyBwGg+YdpuWUGHPsCx3EF7ilpTgso85s2xz0wk+Pjk1UkemyykGPa89RyWSo0WPIK814SP6bgFVwhjXCISqiphmv8o063H/KxTtkge7IGpuJrkCUfB8/ZX3y7G8ZeLcPUV5WTe6kUEoNOsxtKpZgUGQPv3OLs0DiclD6faTApg3szSKx1h+7cynC+dQzKTQjG1pFWCZi4R+5r6cVb9KqIOHi/YvKt6sT1g7th+jJ4gLBkdXG127mgUhzfX4+asRl3cDwU17R+Ax3MPk0yF1BNxo+lV9OJlAQ4fKglKAtdX2sToY3ip4PhBssXZZdXdUQcigz32RZsKZuf5g/vRmVasAWfD3HNbq/bLKOEQjmH6uov8tPfoWfhA3FGndnuKYIFqe6dw8VbsjShfgQ6WnxZ33pdZg6m1bcFBLwNYeEacXZqfBOzSLkzSQvFDLSXNbnXBX3jIBfeK1GxPGoodrwnSuzROyqfQd2Z97uS3NVFFd4qrFHRGO+JmeB9heKrPoSoNDJ5ozr+DrS97L6+H+yx8mDhGSTRZwTtyb/axO3XRcQ3O2sIXvRoOi7tfrBX26qdFqSYzqqHiinPDqFZZ+K908j0Vg+TudH6KE2HgGRUh1qQ3jqFnXUfJVeIYFJ687eY3+wWw542LCWKCAh8qT/2XnZf4S+cWN4HH6QmzDfvNYy92Zdn2rbSjjUHoKQQ2xnp4RtdU9i2xFqshoZftZW18/cary5yfVgNII55XF6GRgJ8W16F73UwmtZ+1kFPMgL7pdSfev+8yfxBr6nuOGr7bBy46CpEe7PQUVeh/W7rJjGCFU0/cfxV90MgAT+05aX3fvvnB129JtkvlWGr+Ngmqq4O9ifNxIYdzIbnbtMCz0dzXugq2pfzQbPpR/3T2D4cFqNBp9Npt+FLXxqvT3v7w/5nE28OC7nfaZ6fvtLujdZHh3wyyIdN34Zh+46h68vlWideGNh6hn5103APe3OuypIkjSYrP7AN86MBPm6vJxGlbf+hP2btsDd1w3L3J7iOgf15q3qWgwwELpOQXxwJuDS3wJIZWZ47PzKSQ/+vQv9y2z0GjL+9yVud6jQDbRP8c6dfTwWdjwZ9nw2iL6IjR+cf8IMrBe5rnAdLR8e2bRr6G3r0JTTBpn86WOsVCY++dT8gcYIw8P3t1t/6G8/9uvlMHrxyv1zP3/jel+v6wX1DuLPT7eeiIrYOx627XrmnU7j5dWBr2rvNVBYH3e5gKE/18DtzRFxtMp7MpvSazeYLTd9Fy+tY8/l8saC9SvBrbTGfTRYb8p09FnsD9WfpigS6Kg4Hna4gjcazpf07aNNdj3r1q39U78jrawxHy4yVaqVWq9aq1Vq90Wx1ZJcmaQyh3mg0m81Wo1avN1qtZq3WUq+fMg4qPdOjPkaC2FM7pZsTVu+m1uNeJyC9eQ/8z0KhWCoWaQWI6c0uFRy8U5/iryHIj6W3n3186VoHMA4jrlhEjdl9mIP34yp46nyxVCoVo7M6C9fMDI19WrTlzy11KEqgo9alwofDcYXl2ELxetFagIAtY9NDpeg1x7Jc9JcSI1/z69gXIUopoP6dF2B68yYqXisvBb70ogfhRTPh17JzGa3R6URlFXjZPo+Iw8nPKiPLlZRQ96Xqz4kuy5fULbGjBiCWq9xloPFOQDwMVWp3u+1KJD27zG2b5M8aYn7aEzOQZ/p6IvcrtKkHCVHhCWa6TKdMGY1GsiwNu0WaR+jDsq+niiyPhrRqVR6OZPizurxlq9QyE/XZdJbXgNB0tBYsGWqrS2Itx+Kgr2yz5/LwVmILcOfm2Dx4lhWcvsZNevKjGrU1RDPNI/l09jBDa1hiOaa9tqx//OPpcJo3aGuKdqL9ePtba5vegwcFbI5XrnoPnr4KAT0rnw6u7fgA7JuZtQcsZRuBXNYmJ2yAJ4p12DANBsR6SHu78XZShXUQvdV6rcO1n9I+hAbNeFKf88+MvqwvbB1eXLW7sVeKUU8vrckYl0ohbdFgWAY1pfF8ufaPe49kb/rGwaxCRxeD26E7PZRolrHvnWe6Es10eAhc17W0Puw7trO+qZ06rSQ+ZrnwV9Tr22vB1/LoEhVGkxOFXqVWJ7IGENuTP4bxJwv0QeGBuTa92zL+rEZ7e5a2CdtnTMVjOB3JoiAI3UZUBBheFh2gaR9kdXpf8TFA4YDct+Yj+u2mInCgwO5gb+mQWltx/qSU01OhjxJtme+svj0cYi9pG2nUmocPKu2urlS+s7SF7yeMhSZGF/EcOzrQ6iGHpKNxta0jGp4XqJ4u0Za3orC2M4rHQWaYH9COFm2vSUChlXNtKkqB0GRAAZVH194BMwZah8eEnd1eYSdapPZNgeD9QqQFjUtPb4H5tkafQtP1p+Lx3TwIGguW8WywAJoBaAZ4i5eFrckuuZl/MBg/oOlEF9iiHOjY7dMOC/GWutNta66IQ0HodyIxY9orO2NfHuwlQJR2+s0V07u0JH7eiHuVWoSzeeHLlVpLnLnWN/SiSTsI76CNg0wtahsHjr0awIQy9Wv7jLnd2lYIinODV5pImygb82wtbnDjAW25bMyOBjbpkXrnJDIc/JOpMEbGBdRXazgUJUVRx9ouMO8++xPadGA/ALQwHnZ77XLU+SZcpNqfqKutDpoTm/p2FenKzO1AwbQGagx1Zl/hxnG326UI5gykIzoYQuvmUcfdEczHYR/6zv1RAfNLaz1Cn70OdLdzObaxoHsAh3K13Jmcth49530alZnsHZBUBdCCA4j1QAW/OOr1AXkpjiK1FllEMC5HPcpe/Ig3oo6Ze2jTm12PF/GgIniOp42+Avw50qO0mW8y1+3VfFim7kDPIZkdpnkrcj5QuVqvVWj2HNZ3sP7ep2BcjkZ8rSJSjt/Q+CCej6UV7s4OMXXNN42jgopUSZeb/T51mOA9RWWXvXUinLUilXbtQykgTriUJik0U+ISDj3SGj5bZG/N1tT9ZPkCJS43BhJ4URKsBFcQXBMkqRP5vdeiKLxJ+E1BXw9nPTpQkS8Wo6bMpowvyhXDBKE7C/EUV3doZf8KDXJ7yZEK48WGelinKRWKBsgucec098tQsSkVwRGuCstfBAF0+6zkzsU/LlY70jy8lr1Nf9osVxsJh17gg1K1UrkdSMBbpVFt9kV16fkuNqiH5SnNyxuIe1oMG9e8d7Wnbu1fdSFY2N7rU7Hf7fb6o9n6cJeuhxVXp4tEr8a2ZuPJ6nuZbW22cA+hTa4JBdPVxtPzG0zd286VYb/fHwjSZLXFvyzo0yTF9uAvtZUX+n8e8sjEDbduyif9MLhLBhDXd03jHsd0g61zS6F4u0MYHI7HvW//jTKzRY8ekpj/7+VHGubpY48fMJ/e/DCiieGJsP5OriZPQObQOXQOnUPn0Dl0Dp1D59A5dA6dQ+fQOXQOnUPn0Dl0Dp1D59A5dA6dQ+fQOXQO/XT9F0Ig6wwpoeNoAAAAAElFTkSuQmCC', branco: 'iVBORw0KGgoAAAANSUhEUgAAALQAAAC0CAMAAAAKE/YAAAAAwFBMVEX////+//////7///z//v///v79/v7//vv//Pj/+vD/9+3/8+j+7+D+6Nf94s382sD60rT6yqn8wJb1wJv+uYn+sXv6tYj0tIn+rHP+pmn3qnbyqHb9nl3ynWf8lU/ylVn+j0X+jz/2j0v/jT//ij//ijn/iDb/hjf/hjH/gjP7jEL7iELzi0nxhUf9iTf4iTj5gjL+fC/+djP2fDT2dS7/eyL7eyH/dyD5diH5bi77bh7+ZCf3ZSj+XiT5XiH9Wh8KGplJAAAUEElEQVR42u1ciXaq6NK1Ua6gzIhEED9EEGUQFRxj0u//Vn/VBw5JJ+lz1POvde+iumOSEwObYtdcpNGopZZaaqmlllpqqaWWWmqppZZaaqmlllpqqaWWWmqppZZaanlQGBakxbZaLPvIUehhQBjmz0M+A+U4+h1z53V/OCT7h5UMH7wgyYqqKrLYYe85I0XMtPlOVxCEbodrf76IJ2NuNDqi0h+QkUdAnL4qdX5X2/S64Siq1jds27YMTVO6N3fw+ZB5UbWJNwmmwSSKojhKHBPPyPzOMRqcIOum7QyHIxTPI46tiu0/QxK2wYGWiee54/EExZ9MgiAmffm3YHck1bQHgyHKqBQPLl4X+ecrG9UsaxZxLxL5k/E4CPx02AM9/SJquFWmBZBvUbtjNwrigdppPN2RNAVFexm57uQs0RgU7cfAksSQm7+CusmJqm5aLwMUivhGA1liisyT9cxLKmAG3Y7HeA7AOwZWR36AwBNb5v4NNdvkRUU3LOvl5WUwHEXL5XK13axA5kFpIYmtdNpPxSzrPWPouRMKOYqQzj58DqbTaeAHsaPwP6NuNToyahkEEa+2281FVqvZYuH7cUaUbvP5mFGQFcFk4uIn3wdVLxazKaD+WdfNroKQjZdhtNxeEaOmV/g6m82mYeYoXfZZmDuKrvUGJQPR+IKJ74f5+nA4rPP5IgPQQer8wBDKLpNq2c0p4BL26lZm8zBIico3nsNsTgbMYITIDfBzQGs/XJ9OryjHPb254TyzpW98FtNqgJr7Bmp5td9WiHe74/H4+v7++npYrym15wA7d+Tn+GtOAsy9oQceY4zeGcyvhPwGJ9zRezufT2eJ2f3O0wqqabwYg9Fyc9by7vj+91le4Yat13OUMExt8QmqZhgRMaO3G6OWAXO8fn09UcjFfr8tby6g9r68tQwDFw2YB6Nwv9tsPyNGeUNlU9izWZho3YejDAO3ttdDRVegx258eHtDZpwORe6Br83AeYGSZpkj/zM6sOA1NMMwBu52t6Na3r3+/VHe3irUa4qaKNzDugZCA2ajDIWoadQzxZwTTRYFUVI0x4vxdGm/+/l0aMToNYalmm+1/FZK+fl1XaLOsllmiw9HRlFFRQ9Kdwe+w0dunEDNjgrpAvVmHVE2vWw2y4jKtZiPsR/pDGpe7SiZd6/vJVz6Ci/v9BLe399PJeo8ns0SvfMQQcBXKRoqepi4k9JJhwfU8inVBJq+YxEDX3RVJ5vNU0v4dDpBN0DNUVE65d0REV548Y6+AxwQyOl0Wsdpul7HJc0eS+3ACjVkB2QaEzca++A44DwHAhHw6pvgq7bY88KMyLegGU7UIdMYzfeV/d0y+f14WKOfK2W1AiUD6hhQLxKt8xCrQdEIGgLLOABnBw76AKBPRGl/VCnb+KureVmmX42IAXPQKDU2aIGbW5cBhod+GWUJoXCK3s53IUmNQRaxIz8UzQVgNKAeIDEwFfXXAPqUKnyL+aebUElmChx7Sb9lzOiiAtS82926ueNuRX3yvMQ8myL4MMxGQ8ikUN2e9lByLaHr0HpDsEDXB9fhH4DPh/5XlgKoNWJLXKv6jldM6pw3FPQF8juEfsjw5iHCpa65BD1dZNEQU9YRSeMX8QHQbRnNUOsPowtoUDSR218dkmkLuimdrwATpIGLydH2rGbwEYeUWP2+YTnEy7ab2QJAZ4uQ8mSRxSOaaQ9GMVHu9nroZBF0zxhFE6RHMInBdxz638WsZlcWKKcBswpZM6Qau80O6FwiTqGilIQuz/EdQZT1Qbyk2g6nZ1VPUNUD+EWi322KEA3V/gfQYIfI6O9T9Wa70rNqDYcZcnmH8QQR26ok8Ld3UVDtBFEDaEQ9nS4WLiAeQDk2MO/mB9MQ9Qr0mBaywWQOoIn07QGZy8U6Q6Qzgt69/Q2QTbkDP/mr6inhK1Zw6N2ni2ml6ukiGmL+CsgN+W5SM5LeNyjoyRk0sMP6l4yGhZDiDMerPSag4OneT4kmdXkBpNO8bYC0GqxsZyXmKUqQjV5KMe5PQJoX0FEFOnx9Lfo/R1nArJHRZENzDaAGxHuhIyo2FLJDqAKZD29tAuownIYhxRxk3rAEbendey2xKWl9o1+BhspqEQCni96PTpRtiCZxpzTX3+7eT0QXeVEj2Xa/2xeO3GE/NvE4hWRTCnkBFVEA/DBK0GLzftCG0e9D6gFRHEEvwvUx/1HTYAemN1luMQpujgeA3BG1YV5gHM8t6aMJN5tAfy0BU4RDI2bgx8CgqE2Zexw0UGMCmg5W+/xHTrOAOaC+ebMvEl2EuGjnNC0t0r7wz19kmpK9BGMsMfuLCEADasNU+LtBQ14JsKEQpw0O+JhvCufbgohpNSXDC1eAeVMUxBTbwG+vALXD94kpfHmxbTXZzrIgAE7HE+AHnhFA313hMlKvBD0oQePLakvkbzqzcBLZTmeQHK12+8wCJ9eUrAxL2d1m6WlfY2Yb0nA7m8Khp3gCJDU9p3p3eBE1eoQb0OP5JtW/VgKmdU6GOd1uVxC1y0H64dCOAWCG778GAazuL1dhyQ5/4o/OoLv3gWYwh6fyMoonJehsusqtL8MVpEgqyTHZ3+1zW25jlpcUGxrHl9jL+e72cGq6BdQRBR14gxK0LtwLuouFh0E7Fn7J6WwxW0HZ3frigJCaFohwB/SVeE4CyGCPq/12FmEnh/3WR8pesQl9egb/CaB5pY+gX6j7wENOFzOsqr4K5IKW5CvwzntQa4eX+mmxx8xju5q6jvxDLxhJXezmfgSqBuDuALLAEvSdgbwtm9h/w0aLHwDvFgB6HmZYD7U+Y+5n+00BHhECIOSo6elIM4/tcuwiV9ifotGgOK4QtB+h++j1+shp4V7v0ZDMMhUAUlNuTBdhuMgyonSaH8vujg6a3eaJrYpdUSeH9z02RgHziFg/94EBtHN4PYQA+AK6f78h0pD8UsbVYRT6ADqELGExC2lr98OAiJPBZnuaDGmGlp6gCNzQQD4bOea/dNyBHgRBI2YXXoaYWFLQ7J2a7moV6IFbgQ4WVVOWw9zhWmA0Oa7NtXnJJCeoArHBuNsv/dHQFClm5gdOywmUcHB4YAiCxhSt17vbT6M7sqA4pc37eDpbTEOakkEimRFNwkDbquauZVqvGOkJMv4jxvHNdukOHVNiLlk2+63LO4Gmfd93XUA+pJj7D/R8IXV0sAIC1NhDCpEfYVlqpA6QgT9nQG3IPk1SvNOOxobG8SVU17rYLr0j/x0GqHLM4rUEDXUo5TSCVu5NmNApmMmwLDeHEfKCyqzsWGTE1nRFlkRJVnU7zcse1xEj4mq3XQwRc8VnTv6Oo0jp0+vr2scWBWTA7oBi1uQHxi+cShKPwh662RQy39m55gfJUNzRaBQfkBXvbxQzyn7lDge2KjAXCjhft3BbLKfnp7e3NRShYyj3xx4F3dMfGHWBHpwkjke0IxEtzko+y3S2XM6Xxeu1q0EhA51Hg4GhXhNvRiGe9pUTa/MywV73HLVMQVuP2WHFuCSM49TDUWUQzimlK8hlE+7wetPU39FUeptB1dRXrpjx2peI+j/Mp0E5I9nY0QQ3HdHppEuo89DkBygN55OJH64BduKN/JLS4bVteEGM1HgHakBE2W6DgWH15JsCB+pGK5slmvDXB+8OPxco5tPa/wBa0x8aYoCq+8CPMMQeW14cDutyXLFe4aDn0rMt1bzZUu88GrxY2qcwCLaxzDwT3SRb4kbPDWXNAbhxOsxxxoeYPYwtmi4/NuRiGdkBzPM1aHu9pvZ2lr8vDfLS0ZVduxDTeF36HLpFKA9C8O5im1a0TAv9OqQodKiwhmrOpbMRaoea+uDEGdKKfgJl/rpE/fp2hll+enuvIKOjw//HgNnUP4/40X+QxWy6jIfg3Tk6P5BUJy/neusYQeMAOxohOx5VdGlEEL/nczpfOLxedPt2hU61jH5jDtR4wQzti4LCgOgESWLm2aau6qZBKsinQ+wiaBdAexDENe3uDO+2O6GSbLaZh/kZ9mXSU03UduXMeL+dDAx0G1/4NoZ2ONDnrFZLlOJQQgbPMfcpnV1g9OgF9PxPbt1FEDMtHdxV2Rd9vx4p5F3l6F7M7+4tI2gkm87A5eB8eX04lGoGI/RxDExHOqjoJ5CjylCtbEqVNK9Ql3b4XiFG0BhPICG0kM7fNIJFuPYAbPqKGedDPiYd44hipopWuk8ZjzPgQbIqnFB/h6c87nfV1HiLNVaCkI2+Iny7Q9VqSHYW+xCb5ssVHWidDuuQUoMukbjuCFyHpnSftKvS4hUHMo/pfLnEVYfPsl16mAgakOb80OdjWFYepMFikUFOPl/BLcPMjsZuAI2kRitUu09bU2kjaii4kCMfAe+L1dylvU7DVIXmv41/4Y5hB2wR+aVMqmUdtEQgh6YIjScuBfGKnUI1HgQhKntVrplsVzlkeWV7llrgv52Rop6FfhxX+2bluB1BIzm0J/H52oqRzCSLIjw+5CB0QBWMXcz/IAJaBuiI+dcTMlBVWFEYezEaX7kpdyY0xEKdjgueKAwOSZzExzNU+3QjyPzoZMeyTEXkfmU7D1uUfZLEPm4UTW5Be4M+HuPZS26tRlu2PNT1GXEF2uqrvwa56kQpTpSNJ1cZU8za7y0l/jpFGEG1HM+jyh5WqAEyJhPsr98yTsJlC2B1gAN3GgmJQa/7TwikZlxX1m2HgKbJcOg4tq5KXe73NMTi7qY+IJ4HLgSX+zwChRnPNP7UIjXqkxdlRdU1TVehqO22G7+9kUszaVFWTduGy7YtXRbbjT8pOAJsMM1ms92GlzKfYu44Cm3vdAVRFAW69sj+6X31VutaS7P3X/ytif/3CHPTnaqlllp+NZT9d50E7LyFTxB99qYMw8J/F7n598/yMUK1vhyD4o5f61kPGZVOqQwlP0S/1i/rqcl8p2Km+TxN84KkQNSWRIxeN2fk+A7PcTx8gECMrMIEw1XCc/RH8K7bQkBS5C/qk2ZXkhVdVyQBjvkwdlw2Imme52mCj9FwV93wulMJgQ8bMlSaV7Rl04IU2zStF/oZXq5TQbYhmISYn1FD/uikaV4UaUKIoTxWKDIMpL/5fk8HmZsiT6/LMWyjaxe4KHrc09djkTsS6LrVVJMQ69cIKqupD/V3GF/X2NmG+BJl3sd1MKYh9NP38igHOBCO39kHjJlXE0C13xeg6mI5X+XkPIigoHfHw2EP0A+HA+65OlIbjEwhaZQt4igKJkmCm5i4f34BIQ3iYOHcjifoGBKvupQNgH6ohsHRE0CKHVOHPDrJV/P8/LAB2+jYcDUesoOMvDTH09K9Xsm0rYFlkSjIiIVim+IFM10Amia3BKFzl+Mxhexc1W2SpabwyNomnOG026dQAvLNJg6wkizE/dVWCXpwPI0UfEJPxGGRDbATBbdM6VN7Ut8Lo74kUOGYm9FCsIgSol6UCbWMjr+K2xaNdldSFOGxfpgDfE31yzMzXZVkdG2fKUHvDkS8vF0CiufqRYF8Lw4i/VMRxbQVEgfAnJtFG6bRtYBcA6HxF0SDv/561HGooIEc51IYVjAH7qpeFjvUrEp6EIltlxlmq6Plx1xvV3GCBdBTAP0h/QTfYfiRNxgGAbksUmIL/IC6EcHZMWWe/lA//XDcg3FdhyeMaMXxSLmAPl41zckOavqiPr4XTaJP+9tsUyGLxJZVz49t8RJkwHLA2nNimaWjppfTbt/HDgHYUZg3Ex8KJXa19tl7HByJF4DQsqxopDjuLzud9J3RJ9DI6GjqqR3RjAJyWSuCE/Xz4w49VJqmhLzQ/lqTuZPSBHX34YpZLYpck6ejbsEuihj3ipOUBob9MdU6N6CTz6CR0YsYPAyvjIJ4cPWDTVEjeVE9EDWfp8bdI7kvQbe1SRT3OyVopyiO1EHT8LI75OalBfkVaGR0Fnhqm20KRgJfcNefcJIOntNLsizNl/PYvnetF26mVewKk7/1qIIR+Lj+TkEPDoAWY8vxsN8firR3Xbb8EnRbGYGiRUzlFBKBQTevFtrsUJopqjmIw/jGI/52ONTy3d65biwxLN5fnyjVZrez3wFeTBewgaFLN+uv+Mte5N2ChjtnxwEBU22CYl8i/+Pkucolm23JAl/Zu3uG0ZTJfhUjT8HlMditkKxoEZX3roqIRJMlUcRHwLlP3a9PoDGGgNOwJAgfqm6NpmF81UdX4Bql72y38G1Rr3M3Pzr9PF8RhW+es0rTG7vVrUPQxT5Vbt7P/AS6wdDxxaBvOyMPd8OQZ9WRRNOmI4AWHkLoe/7ogSUVVnbyOT6kJfBtriOpthe5xBSvuccRfFz7q/7FP0Az+HQGroRlme9DChhn2SSgqqbjs5WHm+HNRpOXeu504ijMA+FFJYA6JVZP04yhF+FuQ+WO0E/T4PLdms9n0JDe+UEEOWsyImACAy8LElQ1+s58liXE0BVF7TkeJIePpEwVasiI4yRJ8KFgcsZccdr51jeBzQZX74FJrjedzrBHClEPjEBUqQNpM/gjJ439aeYR7KWOo8T6+qmUX/cgigXOEx+sdb3Es/VLh5P66dOPoOnaIXtxHUnqOYZazsaxu66TtAqLvKQ5SbYIJhMI/YljPrbugbdZVC3UgId/sUHs3JqpRsj3D2oyUm9gXR5IwEc5TFBxF1OiygYE1TDPC1YQXGw4yWhInN7jo0RM7zpS9bcxmh/Lcb7b+WGhnO10P7hBvkO/a507BC38fe7S+8XqWcE9Lvi3x/uouJvB8GWJ/GAf+ftm9odF8qe0bPDPvdCPr1rsP/0a+/HdzE9d6nPnl/1/aWXVUksttdRSSy211FJLLbXUUksttdRSSy211FJLLbXUUkst/2vyf/CHe+N/7Jy6AAAAAElFTkSuQmCC' };
function tvIcone_(cor) {
  const props = PropertiesService.getScriptProperties(), k = 'TV_ICONE_' + cor.toUpperCase(), s = props.getProperty(k); if (s) return s;
  try {
    const f = DriveApp.createFile(Utilities.newBlob(Utilities.base64Decode(TV_ICONE_PNG[cor]), 'image/png', `optas-icone-${cor}.png`));
    try { f.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW); } catch (e) {}
    const url = `https://drive.google.com/uc?export=view&id=${f.getId()}&f=optas-icone-${cor}.png`; props.setProperty(k, url); return url;
  } catch (e) { Logger.log('Ícone TV: ' + e); return ''; }
}
/** v205: endereço do App da Web. O ScriptApp.getService().getUrl() às vezes devolve o endereço de TESTE (id curto) com /exec — aí o Google mostra
 *  "Não foi possível abrir o arquivo". Por isso o Kalyl cola UMA VEZ a URL do App da Web (Implantar → Gerenciar implantações) e ela fica guardada. */
function webAppUrl_(perguntar) {
  const props = PropertiesService.getScriptProperties(); let u = props.getProperty('WEBAPP_URL') || '';
  if (!u || perguntar) { try { const ui = SpreadsheetApp.getUi(), r = ui.prompt('URL do App da Web', 'Cole a URL do App da Web: Implantar → Gerenciar implantações → (a implantação ativa) → "URL do app da Web" (termina em /exec).' + (u ? `\n(agora: ${u} — em branco mantém)` : ''), ui.ButtonSet.OK_CANCEL);
      if (r.getSelectedButton() === ui.Button.OK) { const t = String(r.getResponseText() || '').trim().split('?')[0]; if (/^https:\/\/script\.google\.com\/.*\/exec$/.test(t)) { props.setProperty('WEBAPP_URL', t); u = t; } else if (t) ui.alert('Esse endereço não parece a URL do App da Web (precisa começar com https://script.google.com/ e terminar em /exec).'); } } catch (e) {} }
  if (!u) { try { u = ScriptApp.getService().getUrl() || ''; } catch (e) {} }
  return u;
}
/** v204: o iPhone só usa ícone de app e abre sem navegador em página com a configuração da Apple — o Google não deixa. A página fica num site da OPTAS
 *  (pasta "optas-paineis", publicada no Netlify) e abre o painel do Google dentro dela. Aqui: monta os 3 links prontos para abrir no iPhone e "Adicionar à Tela de Início". */
function tvLinksAppMenu() {
  const ui = SpreadsheetApp.getUi(), props = PropertiesService.getScriptProperties();
  let tok = props.getProperty('TV_TOKEN'); if (!tok) { tok = Utilities.getUuid().replace(/-/g, '').slice(0, 20); props.setProperty('TV_TOKEN', tok); }
  const base = webAppUrl_(true);   // v205: confirma a URL certa do App da Web
  if (!base) return ui.alert('Falta publicar como App da Web (o mesmo das TVs).');
  const atual = props.getProperty('TV_APP_SITE') || '';
  const r = ui.prompt('Endereço do site dos painéis', 'Cole o endereço que o Netlify deu para a pasta "optas-paineis" (ex.: https://optas-paineis.netlify.app).' + (atual ? `\n(agora: ${atual} — deixe em branco para manter)` : ''), ui.ButtonSet.OK_CANCEL);
  if (r.getSelectedButton() !== ui.Button.OK) return;
  const novo = String(r.getResponseText() || '').trim().replace(/\/+$/, ''); if (novo) props.setProperty('TV_APP_SITE', /^https?:\/\//.test(novo) ? novo : 'https://' + novo);
  const site = props.getProperty('TV_APP_SITE'); if (!site) return ui.alert('Sem o endereço do site não dá para montar os links.');
  const link = (pag, nome, chave) => `${site}/${pag}.html?n=${encodeURIComponent(nome)}&p=${encodeURIComponent(`${base}?tv=${chave}&k=${tok}`)}`;
  const linhas = Object.keys(CFG.TV.equipes || {}).map(k => `OPTAS ${CFG.TV.equipes[k]}:\n${link('unidade', 'OPTAS ' + CFG.TV.equipes[k], k)}`).concat([`OPTAS Gerencial:\n${link('gerencial', 'OPTAS Gerencial', 'gerencial')}`]);
  ui.alert('Links de APP para o iPhone', linhas.join('\n\n') + '\n\nNo iPhone: abra cada link no SAFARI → Compartilhar → Adicionar à Tela de Início. Abre como app (sem navegador), com o ícone da OPTAS: laranja nas unidades, branco no gerencial.', ui.ButtonSet.OK);
}
function tvLinksMenu() {
  const ui = SpreadsheetApp.getUi(), props = PropertiesService.getScriptProperties();
  let tok = props.getProperty('TV_TOKEN'); if (!tok) { tok = Utilities.getUuid().replace(/-/g, '').slice(0, 20); props.setProperty('TV_TOKEN', tok); }
  const base = webAppUrl_();   // v205
  if (!base) return ui.alert('Painel de TV', 'Falta publicar como App da Web:\n\nApps Script → Implantar → Nova implantação → tipo "App da Web"\nExecutar como: Eu · Quem pode acessar: Qualquer pessoa\n\nDepois volte aqui para pegar os links.', ui.ButtonSet.OK);
  ui.alert('Links das TVs', Object.keys(CFG.TV.equipes).map(k => `${CFG.TV.equipes[k]}:\n${base}?tv=${k}&k=${tok}`).concat([`Painel gerencial (as duas equipes, Hapvida e fora do projeto):\n${base}?tv=gerencial&k=${tok}`]).join('\n\n') + '\n\nAbra na TV em tela cheia (F11). Atualiza sozinho a cada ' + Math.round(CFG.TV.atualizarSeg / 60) + ' min.', ui.ButtonSet.OK);
}
function tvDados_(u, P) {
  const { V, hoje, ciclo } = P || painelDados_(new Date());
  const nomes = vendUnidade_(u).filter(v => V[v]);
  const T = { ag5: [0, 0], ag5Lista: [], ecPag: [0, 0], ecVig: [0, 0], dia: 0, mes: 0, total: 0, novo: 0, ag: [0, 0], ec: [0, 0], sb: [0, 0], vAg: 0, vEc: 0, vSb: 0, posC: [0, 0, 0], impC: [0, 0, 0], impT: [0, 0, 0], fat: [0, 0, 0], perd: 0, leadsT: 0, convT: 0 };
  const funil = PAINEL_ETAPAS.map(e => ({ etapa: e, qtd: 0, valor: 0 }));
  const vend = nomes.map(v => {
    const x = V[v];
    ['ag5', 'ecPag', 'ecVig'].forEach(k => { T[k][0] += (x[k] || [0, 0])[0]; T[k][1] += (x[k] || [0, 0])[1]; }); (x.ag5Lista || []).forEach(o => { T.ag5Lista.push(Object.assign({ vend: v.split(' ')[0] }, o)); });
    T.dia += x.dia; T.mes += (x.leadsC || 0); T.leadsT += (x.leadsT || 0); T.convT += (x.convT || 0); T.total += x.total; T.novo += x.et['Novo lead'][0]; T.perd += x.perd[0];
    T.ag[0] += x.et['Aguardando documentação'][0]; T.ag[1] += x.et['Aguardando documentação'][1]; T.ec[0] += x.et['Em contrato'][0]; T.ec[1] += x.et['Em contrato'][1];
    T.vAg += x.vAg || 0; T.vEc += x.vEc || 0; T.sb[0] += x.et['Standby'][0]; T.sb[1] += x.et['Standby'][1]; T.vSb += x.vSb || 0;
    [0, 1, 2].forEach(k => { T.posC[k] += x.posC[k]; T.impC[k] += x.impC[k]; T.impT[k] += x.impT[k]; T.fat[k] += (x.fat || [0, 0, 0])[k]; });
    PAINEL_ETAPAS.forEach((e, i) => { funil[i].qtd += x.et[e][0]; funil[i].valor += x.et[e][1]; });
    const media = x.tempos.length ? x.tempos.reduce((a, b) => a + b, 0) / x.tempos.length : null;
    const metaV = ((CFG.TV || {}).metaPorVendedor || {})[v] || (CFG.TV || {}).metaVendedor || 10000;
    return { full: v, meta: metaV, nome: v.split(' ')[0] + (v.split(' ')[1] ? ' ' + v.split(' ')[1].charAt(0) + '.' : ''), dia: x.dia, mes: x.leadsC || 0, pos: x.posC, fat: x.fat || [0, 0, 0], imp: x.impC, prev: [x.et['Aguardando documentação'][0], x.et['Aguardando documentação'][1], x.vAg || 0], sb: [x.et['Standby'][0], x.et['Standby'][1], x.vSb || 0],   // v123: previsão = só Aguardando documentação (Em contrato já conta na meta)
      novo: x.et['Novo lead'][0], conv: x.leadsC ? (x.impC || [0, 0, 0])[2] / x.leadsC : 0, convT: x.leadsT ? (x.impT || [0, 0, 0])[2] / x.leadsT : 0, tempo: media };   // v200 (Kalyl 18/11): conversão = VIDAS implantadas ÷ LEADS (igual ao Desempenho)
  }).sort((a, b) => b.fat[1] - a.fat[1] || b.pos[1] - a.pos[1]);
  // conquistas recentes (últimas 72h): cards da equipe que entraram em Ag. doc / Em contrato / Implantado
  const doTime = {}; nomes.forEach(v => { doTime[semAcento_(v)] = v; });
  const corte = Date.now() - 72 * 3600000, conq = [];
  const dataMov = x => x instanceof Date ? x : (() => { const m = String(x || '').match(/^(\d{2})\/(\d{2})\/(\d{4})(?:\s+(\d{2}):(\d{2}))?/); return m ? new Date(`${m[3]}-${m[2]}-${m[1]}T${m[4] || '12'}:${m[5] || '00'}:00-03:00`) : null; })();
  lerMovimentos_().forEach(m => {
    const k = etapaChave_(m[4]); if (PAINEL_POSITIVAS.indexOf(k) < 0) return;
    const d = dataMov(m[0]); if (!d || d.getTime() < corte) return;
    const v = doTime[semAcento_(m[5])] || (CFG.VENDEDORAS || []).find(n => semAcento_(n) === semAcento_(m[5]) && nomes.indexOf(n) >= 0); if (!v) return;
    const valM = typeof m[6] === 'number' ? m[6] : Number(String(m[6] || '').replace(/\./g, '').replace(',', '.')) || 0;   // v122: número da planilha não perde a vírgula
    conq.push({ ts: d.getTime(), quando: Utilities.formatDate(d, CFG.TZ, 'dd/MM HH:mm'), vend: v.split(' ')[0], cli: primeiroNome_(String(m[2]).split('|')[0]), etapa: k, valor: valM, totEtapa: V[v] && V[v].et[k] ? V[v].et[k][1] : 0 });
  });
  conq.sort((a, b) => b.ts - a.ts);
  let fotoEm = ''; try { const f = Number(PropertiesService.getScriptProperties().getProperty('FUNIL_ULTIMA_FOTO') || 0); if (f) fotoEm = Utilities.formatDate(new Date(f), CFG.TZ, 'dd/MM HH:mm'); } catch (e) {}
  return { T, vend, funil, conq: conq.slice(0, 12), ciclo, hoje, fotoEm };
}
/** v120: painel no layout do Design System OPTAS (ui_kits/painel-tv). Dados no formato window.PAINEL_DATA do kit. */
function tvFormato_(u, P, FORA) {
  const D = tvDados_(u, P), T = D.T, FP = FORA || foraPorVendedor_();
  const foraT = D.vend.reduce((s, v) => { const f = FP[v.full] || {}; s.valor += f.valor || 0; s.qtd += f.qtd || 0; return s; }, { valor: 0, qtd: 0 });
  try { const g = gestorForaPorUnidade_()[u ? u.nome : '']; if (g) { foraT.valor += g.valor; foraT.qtd += g.qtd; } } catch (e) {}   // v236: vendas do gestor no total da equipe
  const rotulo = { 'Negociação com estudo': 'Negociação c/ estudo', 'Aguardando documentação': 'Aguardando doc.' };
  return {
    equipe: u ? u.nome : 'Equipe', agora: null, atualizado: Utilities.formatDate(new Date(), CFG.TZ, 'HH:mm'),
    fora: foraT, meta2Extra: (CFG.TV || {}).meta2Extra || 5000, vendedores: D.vend.map(v => ({ convV: v.conv, fora: Math.round(((FP[v.full] || {}).valor || 0) * 100) / 100, meta: v.meta, nome: v.nome.length > 11 ? v.nome.split(' ')[0] : v.nome, valor: Math.round((v.fat[1] + ((FP[v.full] || {}).valor || 0)) * 100) / 100, hap: Math.round(v.fat[1] * 100) / 100, qtd: v.fat[0] + ((FP[v.full] || {}).qtd || 0), implantados: v.imp[0], implValor: Math.round((v.imp[1] || 0) * 100) / 100, previsao: Math.round(v.prev[1] * 100) / 100, proj: Math.round((v.fat[1] + v.prev[1] + v.sb[1] + ((FP[v.full] || {}).valor || 0)) * 100) / 100, leads: v.mes, parado: v.novo })),   // v157: proj = meta atual + Ag. doc + Standby
    kpis: { contratoImpl: { qtd: T.fat[0], valor: T.fat[1], vidas: T.fat[2] }, implantados: { qtd: T.impC[0], valor: T.impC[1], vidas: T.impC[2] },
      previsao: { qtd: T.ag[0], valor: T.ag[1], vidas: T.vAg, mais5: T.ag5[0], mais5Valor: T.ag5[1] }, parados5: T.ag5Lista.sort((a, b) => b.dias - a.dias).slice(0, 6).map(o => ({ cli: o.cli || 'cliente', vend: o.vend, dias: o.dias })), leads: { mes: T.mes, hoje: T.dia, conv: T.mes ? T.impC[2] / T.mes : 0, total: T.leadsT, convT: T.leadsT ? T.impT[2] / T.leadsT : 0 }, parados: T.novo },
    funil: D.funil.map(f => [rotulo[f.etapa] || f.etapa, f.qtd]),
    conquistas: D.conq.map(c => ({ vendedor: c.vend, cliente: c.cli || 'cliente', etapa: c.etapa, valor: c.valor, quando: c.quando, totEtapa: Math.round((c.totEtapa || 0) * 100) / 100, etapaCurta: rotulo[c.etapa] || c.etapa })),
  };
}
/** v121: calcula os painéis das equipes 1x e guarda pronto (a TV abre na hora, sem esperar o cálculo). */
function tvAtualizarCache_() {
  try { tvIcone_('laranja'); tvIcone_('branco'); } catch (e) {}   // v203
  const P = painelDados_(new Date()), c = CacheService.getScriptCache(), props = PropertiesService.getScriptProperties();
  const FP = foraPorVendedor_();
  try { const jg = JSON.stringify(tvGerFormato_(P, FP)); try { c.put('TV_gerencial', jg, 21600); } catch (e) {} if (jg.length < 8500) props.setProperty('TV_JSON_gerencial', jg); } catch (e) { Logger.log('TV gerencial: ' + e); }
  Object.keys(CFG.TV.equipes || {}).forEach(k => {
    const u = (CFG.UNIDADES || []).find(x => semAcento_(x.nome) === semAcento_(CFG.TV.equipes[k])); if (!u) return;
    const j = JSON.stringify(tvFormato_(u, P, FP));
    try { c.put('TV_' + k, j, 21600); } catch (e) {}
    if (j.length < 8500) props.setProperty('TV_JSON_' + k, j);
  });
  props.setProperty('TV_CACHE_TS', String(Date.now()));
}
function tvPronto_(chave, u) {
  let j = null; try { j = CacheService.getScriptCache().get('TV_' + chave); } catch (e) {}
  if (!j) j = PropertiesService.getScriptProperties().getProperty('TV_JSON_' + chave);
  if (j) { try { return JSON.parse(j); } catch (e) {} }
  return chave === 'gerencial' ? tvGerFormato_() : tvFormato_(u);
}
/** Chamado pela página da TV a cada 2 min (google.script.run) — devolve só os dados, sem recarregar a página. */
function tvDadosWeb(chave, k) {
  const tok = PropertiesService.getScriptProperties().getProperty('TV_TOKEN'); if (!tok || k !== tok) return null;
  if (semAcento_(String(chave || '')).replace(/[^a-z]/g, '') === 'gerencial') return tvPronto_('gerencial', null);
  const nomeU = (CFG.TV.equipes || {})[semAcento_(String(chave || '')).replace(/[^a-z]/g, '')] || 'Mogi';
  return tvPronto_(semAcento_(String(chave || '')).replace(/[^a-z]/g, ''), (CFG.UNIDADES || []).find(x => semAcento_(x.nome) === semAcento_(nomeU)));
}
function tvHtml_(u, chave, demo) {
  const k = PropertiesService.getScriptProperties().getProperty('TV_TOKEN') || '';
  const dados = JSON.stringify(tvPronto_(String(chave || '').replace(/[^a-z]/g, ''), u)).replace(/</g, '\\u003c');
  return tvMontar_(TV_HTML, { __LOGO__: TV_LOGO, __LOGO_B__: TV_LOGO_BRANCO, __DADOS__: dados, __CHAVE__: String(chave || '').replace(/[^a-z]/g, ''), __K__: k.replace(/[^A-Za-z0-9]/g, ''), __SEG__: String(CFG.TV.atualizarSeg || 120), __DEMO__: tvDemo_(demo) });
}
/** v186: troca os marcadores do HTML da TV (função de troca: o texto entra literal, sem interpretar $). */
function tvMontar_(html, M) { Object.keys(M).forEach(c => { html = html.replace(c, () => M[c]); }); return html; }
/** v186: modo de teste das comemorações — &demo=vendedor (1º do ranking a 100%) ou &demo=time (time acima da meta). */
function tvDemo_(d) { d = String(d || '').toLowerCase(); return d === 'time' || d === 'vendedor' ? d : ''; }
const TV_LOGO = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMIAAACWCAMAAAC7IKfiAAAAwFBMVEX3upH5uIn8r2f90Wv1tJD6xYf915b7aBv8r536w4/3eUX+px37wpb4m17+cwz+1h/5t3z6ynz8kD3/AP/86s5/f3+qqqr/OQz9blD/f/8A/wCsplZ/fwAAAP8A//9//wCqVVX/tOd/f/9//39I2ra/PwCqVQCqVaqqqgCq/1Wq/6qq////f48AAAD8hzf7eCr5i0X6qHD6uIv5lVH5Zin///78Whv/f3/8WyL8dxz//wDzmmb7w5n//n7/AAD8sXrZYy3EAAAAQHRSTlOcYR0h4Vwd/hSc/gzR/gUOSUj+AQsCAwQLAgEFAgEBAgMJAgIHBAMDAwMDAxAA/v7+/fn+/gH+Av7+Af3tAgH9dLtnnQAAHkpJREFUeNrtXed22zq2BqsoUdWyk9Om3d4oNiG02fT+bzW7ACRAUcUnmVn3x+HK5CQeW8SH3WtEcu/pZRV1tfrL16/4exVFsk7+AU8N74qirqJP79+qDv/yzJvE3f9XSvgtfH0NQ/cATxCGIX25+tEgekmvUi99Hf5SPfEmce9a4IO80HGE3xaF7/tF2/rCiRBGN77xRxCgquDjdh7c1H7vwAsdfNzQ8+BNUfX7IVRJ7AViXeR5yU8DT+4XfhB4P5AScFNwSHgVvAuvKldPUbTrZRAShX4XhPrYJ26w5POf8Mn4Kcs8b5cHpET1YxDAb67rLNfq9E2pH8QBVHcT2X0eAlxw7Dqihc/LspN6MvhzRv8tm2JNlPh+QgCArbsXPp1/PD08dF1lk7ciQpn4JIT6WMeHpV/kJX5MVp6mT1bC/RzcpPo+iUAOiT24qqKg+88Hnh2BlI2/Bkr0kfwMhDqpvWDd+g3dA92HeiwQ7RJIvP0uIQAKBGs+fz7hooEWJ+Co1nGTmxIh5phz6y5bIsH0MSBkWZ4vgzipvkMIkFlNAPnGPj+9Bl6GNEeJkE9TId4LRFAah4Y/4N9eRgD4lbz9/Rh+ASEOAICJIN9syhkyZAjCD9zkSQg1XI1fFHmpNZHxvBiQ6AEMIBD97yDBf+88vKjCv1ys42eWyGXqGvG6Csfbbp+A0Ne7PV1Noz7MZqHJX/CDhZd8WqbhLR6qi+Iy3D9dWDp5rJeWl/VhFz+CUIM1c9AUI4JS69HMYihLIk5ZQxg+pVzrWu68wDd5CG8/nXsM0QNmWga73QMIUiG45MyFzIr3n7JYekn3OVMQu6xHL/Rr7v6vMBAO3w9it74HAewxisGAgFjR1EG3MTzPS3AC4lW6fQSQ3T7/FMPGXwfxlWMjDGcx8QQiYGXEICwtOrzMNnMNYnielTQJTAAfHx83AaTmGfL28MsUgzC8OhcFmYiQaQiGUoUPPKvHhkG69TlxqGXtOaMmHSlwE8PkxrIcrmuCwWCkLXFRwTbtpIwy6VLkp+H8MyAAQyKfUK3gj3jozvlXAIbjnhf8DG+x35RmBfgE3SyEHiRZFC0SgWU4GyDgHxSAdwOBqS9y4T4WaXQoPDD7SpOWgwxoEtDxvw3PLIi0KZzY9jUUBFlv9wMbKSFWVgUBaATv7+bnpp8TaXBc8B0XMGbIqxNuOZ/N4397f5+8zBA9xya5hpCQkCk2YrucZaVCoNmHPnRW2Jo28B6IQ6X0XQ4QNqWW4pEA9unVM0tyP7JILpSm04Jw0RDIJXo5EQL+KM1G+sNskfbd5F4cJ5MdXpJPkgwAPjQEBmAc3gYxQ4jMF5a7JBhBrNiIJUFbhRdEkmr+4fOv4OvKI8gMFCBmuzus1MmtS8bggox6UodnBOfz3P0bGKaMC6xUG5EKQuiPWp/aCrV8OU24KM1K3xfOfr8Plsof1xiae5oVqOxqczbhIaQAXf0NCPTadGU5TbnlmAmLjSYQ0EUclen7eQUBpxPyD796hwBQNOVgddZe8tbfEIMtBQYkBaMa+tAAZhgI/g6/tAZJV6sVwdDawzGuS6Cy6zURdJSgjYJlDlaNL8IwppwJOdg7LwSPv8n050LwUM+mWND1UkwEJPgYQBALvU8gMD0M4aZ30wPUWDEZiv3o4wuSBKcYiQCsavjpGsL7agMAKNtQyb6vZVWRVnCdda4yHEiG7oYqagtyKErTH/ogLWQg0PZAW7bxDxoDwtASLSuDkbRJMCBMESAPBV7Sd53lNHc/JUm4bPNMkWFGKfV1osXA9uhYDU0A0JmvPAzFSiOGrGn3SddrCPgK3+Aj1kOcbhncImAiiM+iySUDNSCe9YL2Qt+dO2E/DUOlu6MwFuPizHQnFoYA6/Pr09uuMH2JLpUx0HX5oy0V4HntNQIKN18Mz3pEsA6Typ1V+AArZGYq0TZcxQYUxg7WTPkTpiV+1+7E1eGttA/Jp8aAcagmuUj6OCjagY906k7hVxCadXA7pfa/HTDTpSRFsbVhdkkM4dnF1qVIgoUlsgjgzvEVBgyuGQT+DcnA9yUwSmhNUXgpEcDLi0GETRFsf75tt2QE7lsBP+ZDhF5bgrxjVZSPTAQQzloMvjETLR6eX2WuKNEEIDjzoJWHkDUmowbTDIxEvvaLIcwr39nec+JkyBhAT3jb/lqZDi4RQ0BlP7oT7xYDpXfJoFJNJKklenuSIQxmrVDW9gpC5kdbeT8jIevDOge7YVpNFPTCQKAgLEaNTxy0ukqz3YrSS07W5E1DyRMRMSeJ0ShoCPrzNIRV7rj9o4DG8wLfN/0vUKYYHJAUnAxFNHh0dP9ZRvl+EpemabIH0jDkLZGTtMMqBi/7GoKS5qYNBx18mxBuDZE3MFw9ROJgDozQhgV5wcr/2wK8lazxCx+rIZHreYeD44h10ZTZI2nQMSvFDbWCcIsKmgiD7D94XNc1cwnLIm8UEykp+FAuHZwfTGW7xMLXWJ96DUPwui53QJQmhgZpXhGE0Spoz9OAAMTOwOg+FdxXGL4OKV+kQdOUplO0YJ8Oz08FL09VJDv3167iQCyMQLnk5RNkAMnzOdoV21EU5iFs/PA5IvRv+kYlZUPyUhlky60+g7PlO9Hf/gzfF0VRJfnsWK6q0H2pQahuYrAg5O2BGFzENgSVcRkZKW2E+2ymq7doMKRJjcgGAYh9OJi+eurUymPShU6RZw85Kb+AJUW1KuJRmjWE0wDhXemjTyXgpdwGCoF2KRABsVBTiIPnhZ6LTxjO/XRVJdJp88ecdClEnDAEtGk3IJBRcJJPVWjB8QtQtXB8qaiwWBAAMN+gfZfrlmuawo1n/C7pVknQztPBIgP8PMQ6iXBvQmCzkKE/9YkKAsgluEXMRAoBhgbfCEDoBVhF1Zzq+/t47naqn/8jmKeDDcF3dr8AFTxK7cxDSBWErv8EDb4CF4xMxF7dN2IhoADHFgpbCdc4V/SIMVsQFOUjTtIQ3BHCZQIByACO+qeo0FV90E7S7R8LBLA8KABw/heFIHB3M9q6jmtQlu5ylpVMMvhwK39JeoKQjxCyabCRjY75EwiSBGnAP6qSFGfFQl4AUQVeitJQVKi7lb+vu+08KykyUHkLIexsKhRTCHgQEOffnhXnLtmiPhydIjwqqtGIjHVjJAFTCAOTP1V3ErDucpaVylyXVhDCIVZUQAgXlQebQjjlT9sFMAdOgV7kacw0YiUr+j+IfNb5GHeeUnDSgqS7V7SualfklvPN1wu+3uWiaoxF4YBJZAiUrJ3npFMj3Kesc01BA0nr4JeeAAB2goDOyE9GFhtirvBBZ0XdJXubDApCmQ9F0qJ1eg2BnhkI+NryGUdVIyhHfYM/mq8DVPwYl2rhABqoRPgDAYtqdyINmRIGRYULQviaSDJttyGcUHE49WNhQKdiedmciIkUy2PHDEisp5lIAWAEP8uHXqO3zK/DOISAJ1YQwD6Tm0cifgvC6RlnW8qawmdK+DK3lJclkkCGIMcqDwz/w5pQ4TzTgCJlDLbhKqrWEPjSwcWoxVfMtF0IA2Wdp8oYdAcE2g/KUBVG4Oqq+bpPG7zqkQQf/HWuasXPqOke3YxSxdWZqZLg7AYEKXpHlR+Zw2YgZPlyd7+iWR+/jhqHFRFr/cjxczOFR7VFJ3l7pjBH9cvmxBgM5iibvFBkKKi7RCScZNAyMgPh1KwP96WhjtEt0zRAOb6sg/inyBF+ZpYz8QrbIKmeq7TLunPoU20I2AtFGIoBAqikC0PghM+1Wc/uF/jfIEppcyNPhCTwYs/x/cwqyOLbIWZ/1lDC9zGEdAxh7kLIFYS50LVpg/qmFu8x19IMDlEKNy0CLC8DgLNRjSI2Bs/9f54NPuoqcYqbENi7ZghKJamGgs0cBCpY/3zLofGcohyFAIyZ636NEMBiMXpKmB8kBNHT/Rp9l0QI4TxAyK4hoEYCarVmW9NsAoE0uXtL5oqN4hb4eOw79ADAZnUeEYAmesGOR+Fs/+X56AkgABW4PjkDoVAQJEDY+w8hnLDPYhfNQvhV+A1/NHYz7sEjJQDvZ0M60C9oirX3qX5EZiSusZppCQNCK7ZEBZWyGtrjZoNW6hVxr9m47/+KuTTU1e06OHjYbdekZ5UqVdJxQhKAW/m5xiUUZ19DOM1DwGQvQlga3Vm3yAB0AH/tbe4WtxDOw+OGnUdCfH7nZLV2V6k4QA2Cn+sJrfrQyVdjpTu7BaEGR/gZCCin3K1d1f00zuFkXoRqdHWmlKMhyFmpEfQ62/ocBHBwm/QZCJQuyB9jIJUYokxXXVeBS1H3vYT/fqG7DUMgQLM6vysAQ8RwKjUCnTSqqd27fwJC6Ddjv0E2CwGdbXBFPEsl3YQAhPDXS09lf/oKHpVFDEMQYZRhPD/8MgwaINiAY49K2bj8ZxwMOUizDcHUSJggqkVCwtA0pkBnd/KyBbaze93rmMt10EUBBjqr4tPC6DKCIAsQtMLdDimE2AVH9SifIYJoSBTOY6vsFAJYtl7AMUAYGivxXd5PkGNX/jI4HPYuzjYU/kad/9v7IAY6wkQE5NUbllBQJeWhjY56l/jonSFkcxAoJhZkncCfzFCvPyQD9/ioznyuaqwwe/xNlc1YFSlvjzMmxRoQdEbpB3gO66fyoa/t+Ctq/RjcbS4djBCAunAnCKGHQJv7FprHZLDAYNqVax5nrl8uDLfuRFUZ4NfYSB9QLLaBgLR+QIev4KRsuHslNZp7UTtcRlHYMhVqNORY+llpEPfJMLrhfP1j6XVh+aWlyntaTIOaEkh+AUsd3aPDT1tXKCKc00GSqeGuuYx81EuiQgKB+xrznIgha5qnyEAFA7NyrJho0EQvmzkEJKQ+df6G9+ThLYqdYqPauFKry9rkI+pbEcyfDuU7Uirpllft39f9BGhxvk2e8yjGmgSEQE7SBPSuDHipl/8mpyMlykp+AWPV6C4uo4DJhl4h8Pdfh64wFOiGWlFXXJe+0+iszm+30qn6veIhihkuqLlmnArwoP1Gdbcmf3al5RRJXYpPAr85X0FgXZKb+qhXEGQVOZwC4oaToTN45vqpFXPaCmjxUMoIfFBF7vbKiKFbmXPXSeuAlTSTMZJzYFiwXhsIxmbrzITgO25SD+2FUeK2uT63bl86X/XVnM3j0+WrOv7ZCs8wZ4jFZPHTjBkG5QE8or3fALSt2xmZc9mBC+MtSQ4sCCqVxzkYRYStAUFC+FsQ82gMRnvzeehvep+2ARpiPCCgdBuOvznz0xlkGTLldbVL9Ff6qkNvBX0vlbdRush0Lk7cwmwQIWZHS2gO9XzO56cDIVJSCO/nmx2MrE8XC6vnlxEonT3rCr1tg7EbDiQi5Ort4O5CwLEae0pXKtjJXvD8Bh+BRj2aEORb7agkrAlh0u5ntwESGw1udWqYM1RF+/hWPhwT9UNZliazgsB7lTJU7qJyjFQLS2ZAMPloIMLQs92RydFyO7CSxTJ2H+PQR2QhoEQI86m8GVBuDywN2ne8gNMllkLgNOZmZbHvCEGPHBKEFpRdfbQhgEvCyo4wrMamOJPpLaIYPKRT8aoCgwh+uxNjymRnlD84qtPjU5MG/WxsH89MPmqN/iJhuud+OVGg6VmDmJHjUV99GB5Fzp5pXd/NgqM7YGUMR4tjjRgYCBiEIoJWqJMRjD+5WlPMYZhoIUPhqvhSAyhEEF+V9ad02JmF5dQoLk4RZPaIrHbxhBvL/noEo4NAL7+PYWzFNAqalGXJyB6zGMQPx2KkLqeYb5qhgTUVRmaNIaCyqGemSDBvM9ZV7M81+H9i8EgMdMB0IWvwOKysj//lLa9IPgGgMvIvw5hpqSVBWP67sKoEdsE6vfrshcn/H+mYr9ZMtAYpe6bQjv1Kvi0OFoQ01WnUl8wYHc4HfVrfnGvzriql6YOHfEcuosL1ePGTRWoKUvLJi8YxmyER/KLmlUc2agUQur85IFmZVucZEEQBJQSgidx/f3rC7a3bXvXs6EtRLtGLhqAl4TKGardnPKsYeLQ8PQnidBo6/ohD3aeyK/pVx3h0NE6nieTaX6C2TWYj3/lp4npNINQupliv2xhM/W+w0GbcNYBy/LmBVYxBi2YGwukKQUYILkqS3x4MC/+MXehNdsrukwFFYKN4KCcG3SZvnxy5xVbcQR7me1VHCCW/Zu8m9aN554pS3U1mtrjZIMitGQmAl8Mk+PQyA2zpVmr8HgKSg4YRzLheM4PzVewGFADNTcyTitvo87NPBwC2v2+TgTwihvJ0mgGQqUl3vYmBvIo591fM6mycNGyGH7efzWazMdqalKH5nYs9qGB9KWdoQF95GZQR++/PTJ0PMSx2KZYnw4k0MRgASEt/xzKJN5ylmetM5bm6UrtG7Vq4X5PZvmtxy/DU2C5azpJhFAIG8F0bPeBV1Gw1w0eZFoYGEARefeNFNxaq1C42F7U0k2GjoC0DGgB2OFffuRymjo7UBVReT+hrbVqsl2D2jzfeI+5UuupwuS5ou4aFQoWWa+4S+QFLVXCGOBi2t2Taq1DzaQ2+ybtTkxB3KNwnYYSjpdR7bUoBMVAUJsmX7ofsGAJmQhDFhecuVeaO89Q+6KHoLrPeW/FEBX9sZ1+3urp+wZU/wnFcdXs/6pEo1iG+iDL+5cCsvoi2oCPrO46LuJ/jj9y+jz3vEAQB7l5y4LcwxLZE2UXdj1xV1eN9dSEWfdWIWot3FXrYT3Nf2sTDrqC//mmGe99+5JIqHVFzHQVzMVgFDtVWr4e0Fs9QmZJtVd2/vWHSTW0k+/FPX8nIPrDsnhA28dwN4SPhwUpt8o98cCLjyxf5n538EumK6g+B8E9/+k/c1P9TCJ95/oDwB4Q/IPwB4Q8I/0gIuFuhQkPc/xNPIeXj/tue5w+vvZvJujOpmwp6+PYbHwseU4d9YZ16KmqusiHLSj9Ux+TvkPyf2ZgnOd6deQJHtquUxX77ddgcO4EA30XHj7FV0OOAYM7JkvMOgTQXe+ouvH50FIY/zvmInQuR8fFOaUsqWqEHOz2HWaiiudEAHHZ4cAwZv3mGn8KwC0P4uNfXMJLDY4OTxvMK36y/M+y8K/S4ilRAbNnfdIAlxkOBEwTLJfZyudFr2NW//GUCoT5ClEmLWyh/tOFx6jCeXlqduA58jpg8AbzAS95qvm88E18DrqgV+k7gj/CTzmS6SSauXzQ5N6nNIjgmO+zDypuNikXhaIBkUmvD5Z3CxyzC0HydZU3hY9xt71QIBSf6VtmYr0wpzaDbczrsshj34JbjTlxulpzM1cC348hkmYsbGGg9l56OwC09lBWgaoxROq+SHc5QnNIFN2eqgS7skjjUv9Tm+7B3FKevz6ode7H40FMX64gqPB2u9rhatje0URTCmp/GBrYW91Zk/vwuRy7xprwFjRY4UBUF5/1Y5rgTBttt4WSL6QK4FbbcmKubNISPBVfZ1DA2Qjqn8KFYzu4UpU7msOVQQC4Lx9KgoMqCtlQ7ZXbX4gAiTG3PC/3os23GwXnUaYAgw005TCmVyOZWBsLQjxBCTQW8CmsL3QInBmtpQRg60oYk73RACxO4qjiGq32mkX79r4mDrUkLrrIaGXZcX9CpThgaa8zORCQSAeJgvauQ6CBHCK+CRtTSMevNTUpnwJPinIOk0ofKPandxCiEDT8gC1axb+hPUiMG9bQG4cKd0Sa9rFFdmTSOP24ME1THBgQpMjXuKWHdQVu0eIwGL0cTmCGccdpteC605oSIQqsOqqTH9vOWHi5FgRC3+qFZNzML5uhyFa9BtMRBzTAg/4AQOaD2AmyNzcumGOY2RV3VB2yDY9pgU0pIuv+Ag9eZWuQziINkCOcsD8IoCkP45R1Aoa4L7J5YpDnIaoc7COj/wTQa3TCweagfLzbVTlUT16mOr3y6fg/bBnOc5jiXbRDyEIgXooEIxuVCkgQUSABsADoU95Vyi3/oqSaDrGmHNRKdhgDXbb4pXCKGxbnxw8Sc1IiZSXAS7IbjAPqo4Rw2/MI3dbYS95YNESFfxkn0N7C9v9L7XkdLKqSLAo9aKIfXg6sCXkwtaZ9DrDGMi1KULJyzy6GK3KhzXRc8oBo5NkfpbvwIIfS09F7CCxlC2UYVUA2fTtpHdJc0xZWVw5sqq/wwQlBX8wYf4lZ9ZfhIqGJAlFO4gT6qBuUDTg9WkRrumNf7AgcIxQF4oK7ZjQOGwnlMkOhmHRlUYENII1lR8mU+H0waFXkIBYK2pFQTs4bHW6QZiALmQj26y9/g+uQIgbTRAr4lnszMddixiy8oi0i1JaDCLFP8bkfCXQx82wfrhhnJPOsAoWydWctbSQ+XQ5ENZSi58LadrXL9FTEJ9o+t0UcKwEdCoVfOcYzThRkqo6a46gasZQ3agq5IL5JgKnzgyiQWLXpAbGk+8iO1h6MVhAwgBLONDWApseKJO6cCap0ALMGusjUSXI6aqMmGzf0iOHi0wiXZ7oR04Po+UJdcz9Nyew8u8tFOQZdEaNoQAioGcmuXuNcCuAuVchGYdqsCwPcgVJI3dOGg0O5AbSWkwivTOLuBMTaXrmgDZJnltPUer7wWkq3tyeftJBO7opy6AZ92MLLcx/0ZvrJg2JCGF9X41vsfQMArprIzuHhRvGMjDdbbta33DidspqV7OBMYwhrrDuJVQcCld/KKCq8jhE7TpeReTnBWxxV43OMzXWD4gJFwUwQRIV+7iRe7bCBwJ6ipl4/VLsApm8mm3hTsFStKEQ1UuJ4fJW+H1ssvByowBDSFyk/6UM4XGouJg0AQylsQhul+3L7WR91P3HSNZLCixTccOsamirGeyCjAXuOuLSEDFsRcXO8QAv+l3ZCe0FZTQ9CtbWe1SZFW+FxtPqfJtJsQwG6QvspQk0Q4ea+kwZ/M9cq3JA519Uf9+wBq3zMqe5GQkwq6xA+nA8G6/zYrL9q2VQrCx8JsgFJu+dVyXgvCW31VjmQvG/SdW4Vd9KVCMqAvG+x6OysR/QYhPdlG54DeBZlc8npxKAyHxxACOsETpepiL6bawaouURIEinS4+YxkGf1PH//Fjamb2bsO2d5mhgodtm/RrReK9amnBF3ltTVKKSvMv+ijfa3R0VLmJnciHBb2gN1pwYlAcho0iHSbW4bi9iUxTNsHmkvqTWnXpFbBO/Sukxv3IMiKL52itc4Lvf0enEXumSjMhQk1NvaDqsECpfxSVUf8olM0ejdshcPCPBcNBrdPIi3SEtSTag/PjFgRdVTDYYTv7Lmmh7U9XE9znSGi0fcbEGiOi7rhCzAvane1XmvausmvQ+y/BecfvDdX9lS6rSs3lDSrgMoYeFdwTIHhEI67UzU2CiN0J1za7/ICcUs7LGBVURuu3wonhb25sPcoWRauIdQ4q05rT8vBvAx9tcAgocrJyeMuaH3fh9BRZRnhfIlqicPttkea8cSpcdq00IqDTvN0IS3Lou5EY6PfACF3+hp90U529Mm3MljOZRYCTpauc9VmMYwODbkCdAul+r4DXjhuczUieG7EAt8cZVRQaOdn2HQMHmm7DFzwOyMPl0k1PPRAKwf6xPZUfaeKHq5Nkjx7NAeB24WNBIeFAeVjTOiceB7fCYBlO4yx1BLaMqe1cwJXC+O2Cgr6M+q+WkO8SD0d2NOE/xzLVprGDhMiqyJ6opcQIPBwyhQCzcaqYI16OVXTEPJTxmTgnXg4/s9TM3iy9RKcMt4sfSL3lvweGgrjNRZj41o+rP1HBEHc9zaEj/S59Vtwkdx+XE6isfro6r5kus4Sp+k4vMb2KtL4HnInupW5DkvH4UfOheDuP6nm2o68DsVq6mMU4NlO8kichHlud1WvW4InEBQR9J2hVRGOC/oNmFi1BSq64WKYcSfj0OJD7UX+mq+R59pkj3vijH/KqdQdcUvbcevIEqa8BO0xBKld0db6dnlUuSM8P3Z8BcYKvYD1Jc1j4d9344433aiHOgDkNmDfWujgBvOW41Chakqkf4mqt00qQkg3hfNEZ3Cv8qW0CdjgO0m9sMg+BQ3y7Ej3/EqxtdxRh1jj63WpuFhSmDvAODfcYqOYNNLC8pjg7oSheUp9ujfNbHOHr/WCu8IAYWF74VFPM47581faQytAy9D5K70GEwjnugEIBHIJq+oemx1JQTZDqhnPtpvWF3rK4dM/2UX/uJy4UV/A5Lyz3zvus80w7j6AH3Cns/4ufF2xT1VZUzOy3nkBOyzaauK0HqXAqE9p7SPl+oEzRWLXSFwMJ/W/8DfXfdonn/6nhO6tJe6q2amfetLlU2F2DrMvrhuFYYc9XfXMIAz4tIhiBw+2tFbRfC9QVfXbqnp6MSZ4HnYRS335y5euk/OdTbWsjtUXe0C3su2o2dX4dwphJ8rI7j3xAAAAAElFTkSuQmCC";   // v186: optas-logo-cor.png
const TV_LOGO_BRANCO = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAATYAAADwCAMAAAC9pLiGAAAAwFBMVEUAAAD///////////////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMq5OnAAAAQHRSTlMA/gUu0K9OcI8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAm173ywAAFpNJREFUeNrtXYey46wO9hHFvP8Tb0yxKQKEwHZ2Jp57/9lyNsEf6nXbOA+cT/hN+LPt+x5AnzfOUAHwu7BrQfQ0eAlpCSH0+Qj7N98IW0Fy+V8+diCh990oJaNHmV2Ii+bexyyB77zhzy8cXJD92N2X5yCT8i9/DuT0cap3kYsZ4gBr/zzm8yj3fH51/Injj/tPGo6xmxKwGLsPdJ5Z3+TOzZ9V1Q96sAfcSnBBQAj9IbO/zvM5jxbwCAdUCM2LkUOGdE66i0jQ3XUisas/0mOBe0c/OPoRH7aUhIMewIkg6JYj5o6iiaBFF/kobLBFhEY/qdwF3AiaGUDNCrnAqk8xqOMIsZsB0Lw4FuvZFPwF/o0+FrjH6A08oRn5N/4YZwEsO6ulNZImqAC38jA944h9Tsuq6wjOMZng3aBTDgen3ovbpeZ3xT7nB7h1wtjZP1OnsaoB7pZqk5cbOBUWwOaNRr3PnUYqfZuAC04SgJ4G7bzi2dPCkjs8GPV4ObhRrM0xRExwK0TKcYkrzmNxu43e5hkiPeokrTFstfZh4BbMhF5Fapfy5yIH85oJkxrr7bTFoAXlzzyqI7WVl7hcoXr2XA2as305uFmGWotawA1WqtB1QgTxp3m4wWLUDqGxELdbbjaVKcAxPG440Tp6C/atugk1jxuMa4M77lFy7rBKbfcwaEpvMKYNbrrHJZEtT2r6TtDsWWEg6GVlxq6+hvZriTNzM2re1hyB7U6ZMWuEe4/vdtDGcDsI81byV2IqyHCvAi1ECplLj6u89VD7hJcFT6LmxBsBN/DO+92kPwHbcUD199RDY9PjVPp2saGY1ptLtT8j1oZECjxzKiM2tqf8gAZNz0oQKfAMBziLiImafBQ1J96653rmWJwo+VBRwFqR0j4rPCc4GOJtbQx3NADRdlme4gGXk/xOaw23QuD+WJEvE+xZIYOxtZdQaydClul2qWzFnXalg20NBSPW2luoOTat8Omak/lCVLgqCFUFuoNNierUBbLUW6h9zqrrVsgCPXWUAyYUdIjxmvls2RRoGvQVFZoYmjhsTuTOXajaQ9EOXErGIYeRMTElA7fE58f9aFQrWK9q6mzqLNjNKtmrSXOSb/qofmdohUk+8OljwF67FlbZabCBMH9vP3gIaVYfyL1W4Xz+CfIFpETWF3Co1wrlWSeFro+6VyA4uVVk7991FQAeSBnMRAmn7tQxfs9vc0qne4Nf4IXiyrSQxHNJF580BlqwLLmcdgBpeTnFtM0LmXU1Q2zkVLtrTTF5DLBZZv01qKG8MRFmU+S6TSgN10YW6/ZU0Kwydd6oZKNGT4q5JwKjmjTNf/BLyC2FjX9CNdp3k9ph1YKohzMtdFfhetkJhTCchHKK4QSkUn8HsH2PCq0FbYDPo+NVOU4vhK9DSxteyE9xlB+UhuiQRzVeOHp+n8SqemDiHh90TK0XzzdlZspbkQIk1J/4Gi7NYGNxhI3ebayaQ+GAUTtmejNvMYvK30FuIj4tV5AobvdeCCXJwmPx7WYTcVLjQ/K2Q95Ug8tsizdSpTxJ0s7oEGqDd9tvCkXcj0f6yo03EPFAEtGMy3NUYMylPFEyUanmG/JEntpwMUmWmPUpjEhf35BfTQwu5v1O10UWLO6c49FXcdMpoo+CcjBOc0LDIIPNwSan2qgQlwxgXKe7GRBwjbvJpwadM2bWhAVMDBtLI6j5YnmAufh33B1VUeohnbEonmKuKmimRuBXWyWvxM61SGOSGR51rb6Q4iJa4aU4iPWZt5VJ+jaV6y2AIkdhUjlEjgIPtsUdomPO+4c7tRbJcCxSDAFmY3hRyc/7sMGQG/qx0A5KOywy46c8mcNk62LnFMcUbn4KwQRsa9vOBlD7WGiiHFAl/XQgQnHyzPAGc5aD8AzMhd16x8dQr86S1TFXpnA6JaUpb5relA5fwoQNtlXNenQOtTGXY+iTqjAQraZEzyXS3ZeIt2GjXtzBh5+nhrDRoq9One6d0Kfmojb1ImyW1igHsDPq6sN4yjxm3fadqSpx467gXdiA6ho4Squ3mkiKh3xS24R4UwE2XpXFGpVARM1ox57VCBCxT9XPQjrYlA1bEG482FYYIDRa+7jrouN5jQ3DsmF3NQsbj2KXmLsUMWOF1tYMmlHrWdNa4BnLjZ1JmOnTGwjlHpWtNnxhpFx4g8DXpqGDhxlu22dhI6AmQw1Yy0JRjOlhEznFcElM2IyYDht1vln6XEObowxHWkw4WXIKtlGBgmiD9n2HSartVIfkTaqzXz8Jm+BmSfmwWSJqoxaGWjZjl/xBNp9/xlMKIdDItZn3Gdh6cs3sPhnYBNe39QDvADzhFkJuXNgMN3MF3Yqi01NqC25Fq3/lavGGZT0Bm+SaIN6gIPBn+81mZqzy+x0u2JiehmFddReOMFyoV1BsZkZIW1JmvffZlsu1/Fj+latvU30N3RsRocTMsFdgC7dp2Fjz/3phQl8M3LVGzezUbS6Xnt2l7GinI4yRNuStc0shI9Cd6GXE7GBhLrlFsHHDAcNWk63Dkm2xdsTVemlgI6anMXMdhQs2dvHicNFRU4VKl7Xrz46znc9LYFNTsO38FpihyXAd1IjjmmcK61bCBvyGKz0yKKAl6F0ZDKVKw8ckH0tiVGCbyhwORG1aTrkPq1HazlfNBbXZ2bdgI8ePWjLUhjGIRSBygTZYBdtEAiyqimBm3qXbJ0ITsGtmW04xaXCu5rrRw4tAl0UxdW/3sNkyGFJd8khn3P2wTZV9Kb+1pw+bqtgc5Lngtrt8W1Z5MgnbguolCmy5ax4W/pFrHNUulq4G4hkgMWxTfSchUdLNin+E/vU441bTl1It5NAZL+ESSrNNToQhA2eRrfB9FkBzo9Jcy7a27JXlk4bq2wUddedcMaCWOG+d5GcFtaWwiVnYpkoMvb0aIrJVTkpH+ByDykbcuNyuvkYp8QNH7AQxbCsqgS+l2Nq9HGEmRrvjyljLNYCKmUtgBszOGgCuKi5NMC0gJ6xyt7YtUhvrHiuzoRAXED0aFI9h28SSHms/iwwyMoi2RncW1NY5FArJ6F2cWyvE2lUAMN3nECfTtcA7qrj7bnz6LxsmMbfgkS2Y4oQ2bPMdwzGzHn0C+hy26ImM29jpK7WyOTkf4Wgm7Dh+BiYKwBzfvv+tfKRtJHYLyR1icz5IEUw5VMpEjR1wixlUVLc5WXVex04SZskSUNsAj0Ep7oZHWzrDrRhKYBPfN3jjvFyE2gwvdzabJf0zacPvOqWw8qms04Mzdseit4kJSmlueI3Fu5zJKw6VHWgm+fkYVnN5nBpOq1m+DrVK1iDhDTnOp+0MGuEiE1No/zLU9lrxWhrzGefTdo57KAXwdVzaGN6YiRRquC/OO3IHr+WDdmwc5dtUaDUmkHpGSrfC8rBKHfxFjWqxVtfyuzi0PjMg88NbeqGYwznhgGOngu17lELYuN0omE7u2OdmMNce0sEq20yezkVjYUUm5x5zrdPAfYiUVBfu1SgS5JWccu4yMbX+HbTWnXBW5k+kiUY1NNoiJ8L/UaN8dhb9JUZuz0XHWMM3zdS16uw+GYUXIMBXSLfQQtevjyjoJngVgA28nE7Qnb19mEWjXkeNGH5E3ZorrFPG44/ZBHMbIWqlyu9LN0Uuo66ECL0Nl44+coHSuVxwQ3a8rUzlwMLjmlsjpRtBkxLmMdJxRQiLVf1+vwoVQ+uIKlpRhuoSm/g/tvjMjyCTRrdmdr2pFZQeGLVtgzaqldHY3fgjtWQqquq4La959BTDo5DEshuTX3i41ka6t8K8xLLMPGz2oNDtuC2vaNO2F1oVb89I4iP5277Td1zTz7lgOOk56SuN3CkhJfsCm0qjxXjxGmwPhfJJUvf5hVzc8u+HVhNJmg2+rJJmgNRY6XV4hk0VrYHkWaOXVDDNa0h6FLVnk81qFzPFpfdnKrtK9AVnQarZDqq7dyO27VysQeo5DToF252OjTXYRhyXJxYm0fpnSLjJW0XI0GnuFm9Kj27JeloUy+G5U3ebRG5P86LOUGaLAQk1Rn3JfXzqpdqytrM7RLHkzDizUucuPpW7hpWj3O9Qp8pwz3gTn55+wTrYYPlyLMU0w/1+R3OXelrXPhV6K1byBt+ghDW7uipSbVsK22I3K3jvE+O6lq6klcaT2lrQzjIkufCUk1b4QuJXWixVBbfYb1LtWswZlECcBDOgm26htYve1IJTijUTM5Zo1PX6s5J4k7OktsgMX2FO8oORo0psykgn7fgYoP5trlonlALcC5tv9OQf1V/uunUtM+I2lHbAzaBdFVncsZHUIrGhwzBXBJyVLM/AZoOsHKvp1AWw+hbH5a2LItzPnoWEG9X+QaotPyfD+FW+MPQ5zBKzacjAXRT9w+kNys1c1dtz1VLbO7DZzRTEOw6N6jfxxLVjsjP4RFr3BLanJFrFn6ax6ilH7hMkoaizMTpMuqo8GGmEuuWoro5SdwZBPCJH4gkofvfgsU7bPe53uw5rCOFV3E7WsAfFxhu4fv5ryekTEhdCjaer8wy/iqqM3yO0RMaFAL+dDCELnnjubtEFx+We6K+AbYt2mNr7DU+0GfxB42jrTjL6kic7D/bbl45UobdveopBSy8etzUA6mthy1s9fs8Ifj8kfs/v+T2/5/f8nt/ze37P7/k9v+f3/J7f83t+z7PP/xK4bR19wVu/8Amv4zYP2/i/PX+X/PE4kRJD5zD0tI9wfeTwazdO1fm3AakzExpl+PrZsSs3eQ2zQt4aYAC34vSdIhfwiwFG9lmG/18Z4Ov0NMhDzU5IvNsx/oL0IXB9Rn73GLhb58dygj8/vT4BxpUw7Ps+VvUaXtvmUvc9qy/oHC9QithdlUIYQW9LFfR5g61BImcO16XrdZSyj1L3CE4gSI9LDbc4FHZ38NFOlqNgxJVm2Oy9lG71w0k07S+tVjhJs58VTdWbTlaApY8vGdntQZIXAn/m8CPu5/w7HP81YdCT/xPdWNSzifPwA1uOG8tRbeHDXh1V4jcptWZQyVafNrVh7KCEdCnOcKdZdS4vJBM2qctMXReo7DfNV/91twbRjSqo8ockl/SKeFfVaN92bTNHNqOJhhuQehmVhhqHaUWvQp+D7RiVGy+rWgMbPgC6S2u0c0tstMVA263Ep+sMwmZHMwcdNDroRgkabIRZevTZDkZsyExxepGwNGIetg+9hY6wcdhMFba8YaerFugzxHDYRl4Zw22858MIWAsb0v4dEXXNTiV2RrlPKjh05OB+Pu4kbOeO1OExN6oOW85wRrRnZpMPfRDbBjl7D3ZqlPKN0WHkd6uM/8t4cVJmfuUf1B7fSCf0QgtVZ2hJZ38q2kQWTmOWCWXaY4abxBvx8PGoDa0A2FBJ6a1rkxTDK0SPIqpEhsG/x4BkhcwURdBPYbM+mZLpU2O2qyoZ+8HD0XFOnvtvZVBehWuMqMP2+Z9BmpcBQp20Pwn6tsUVyeDIwha8eiVxwdQyNQFSb3LP3bZzS+qWlJ5nC0yP5ae5V1uxHDEZqRoGfk4xUou4VDWU5++FO2dt5Gpb3vUFBXD5TrMMNiWwwFDu+ZmKeZC8vhJAcitrItqIWvwhlyufu04jNHHwrDA9cuWjkShXqagzKyBjUiXQyGL2KSahtqjlIUY3/yiosiiukFXVdsth8+vE+8FJ5LuQ8fnovFbL7xsBtowg4ktSOWwb0vWrrOpPI58EDHpuzeYXZ2OwbVmUFbN0ZE7SG7Z+tthGljl8JWwb2vaRgK/KXT6lQaLSWSZ1CqjZElXplhssoT0daVgpYDM5RVdnjouMwwQVtgBH4cRJ2Pr+hqJ0ejanPtdWOpUE+qHMqwuqngXLr8gNXK6mKFIOE2mKBoENeVJpT4JNECL6uRqVkhJoKm0v6fqxdBZGLlSCkLn134zexpZZYvGisg2h2OR6DQ02WtQsle6xQJEGgObDBmZ1YeQ9tGdlKbGcsmUr0JKbeDK5Qwy2UrTpUjyugA1yafOxoUz2XuiWqv7o+WDDprvssztqO3Api6UvXcB22bChr67YwowzTwFbf25frqIPEZUKlNqyU0LYyDsmWyyrU4Gwi+YBs/dJIlA5bNou+HbOnXskMQDEobZo12ug9VT37NUdscQgZaqNUwndudfMXFEN2P4UYSN6/V3GYMujEe49Eu+ndkNk3Pz6bP8RQv3RD/j5q/g7EoMXCluGFozZ5mErHAR3HQmSuBgNO4Up4Zdk5PMYbJDAJnVqhg7CVtM/LNgSFa83xNYR1WQXdUhdtER4GDa5CrZGtnMMtiLO5nz3zMyUuu6ZbmWkohbh9Z8xKtv2qlc6GNqWVRNxGLZM5J4ApeTWibtp0wfuohNksWwTNrMINrtdubIVbxy2ItAEpXSzLtZW94Aa000S89zDJptJrdxuU3l6g6cSZMsdGbLbiu24fqmwFd85nNVCjlBk5cuNztKhajhayz+i+1dI3sLcNUNybYMlsOXh6Sj/mitT/EvRQjzhzM48HH3xv+pl7GsmdelcETOOZtetUWmDTJpZujKyS6FwHesVienfRHEuhUixXCCZRtwo324pk2QpabWYjS/4oidy8rIJm5XmeVzmfOc8Bo99UjzECotHYwxWRtOhXgOV2dMKGrmEwqtzFW67C8cMmWFt2CDXajb1YwsSdT3lkwGfCb0k4JxEL7zwL/JWCt+ZAeW23OwMSJ7U723cdVRSCf3hnqPUlvnsLs+Grz4sI56+FDKebpuLOoPAVtCIEXlx87mH17QyGwVsYWsJIEmWodKpDrWlx5LGNMwIiUQBD4tNnWO7y1lNQiFpiTJS59m0mAxUpGqQhJ/M1T3WJ0CpONNE2AbX1uRcekke73EmUg2xpHe4YvzFkvY0kO5zFaqd18hgOyM14y0SdNhgG108lMQrU3kdkqRpf0D6+ZcBgkTqQnr5/KdIGXQhXXPY9EQDDhE2gMrq6o6dH40gi3kocGA07zavMI0TS/iS9ovHDhHbjzAS8qSrYdsYGx1i2xkRx1ok0jgPKZlLpaB5CHmWte+oiFXFdnokKD6xqIEK2/hegsh/LC1014vg9P7hZymExdgCwpl30DSgzNx+CwpsvCW0MnK78Yy0bURAC9SuwBHmhFADxD3Y4G7YWMsto2LSatBGyk6Zdrt8ohm+aMKm+ItBcn9EkSt1UzfOtT0VgYwo3DVa3C7KEg/6v8e3CqyFTXRhayY5j+o+7ZwSK6ZMpRhxaENW6dG6Fi8a5pVdDEth20iw4e+snM2fWLXCoJEbK9ap5a9I/Kos8Gjmb2o8Yx6GDTmxPFsR49quzB+HuDKBOGBeIQ1yvk+tS3DRtPAubNu9sGHlQspcA+BTaz/WHQlstIxffYmTL6KSzaT+Xl9gsVKTZh+Fh5wTLGQ8uDn3gvNw4w5pHczW2UwhfR9GNfPRolhvQrdishfTZKWWo8DF0qjyUbFsc72uV2kQFlK73KRMSIVFAdUXDwuA6ryBJ3BcJ2pRsIRF5PYQjYQ52DbfQm3MLhp9Bb7MJG4PxqncsmJoYi/NCOdwICPbTxpuZzNOJzRqJgij/LfOzgjv9V+N9dvME+rt27HgmBuDGGukQs6ec0wuuHr6tNX9WkHRkyuwZYPLhQDi/oPrx6bnhlwBmM5FJcmnvtTEzwbXF4psHD8BtHw+vcjvkqADN1y8cPRC96OyykPaJ9Z6QVrZCmJjBHtc+MIZNcQAOv3beh9Yn0OS/+Q/YP4OvrLgEBkAAAAASUVORK5CYII=";   // v186: optas-logo-branco.png (tela de comemoração)
// layout: Optas_Design_System/ui_kits/painel-tv/index.html (adaptado: dados reais, ajuste a qualquer tela, atualização sem recarregar)
const TV_HTML = "<!DOCTYPE html>\n<html lang=\"pt-BR\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n<title>Painel de Vendas · OPTAS</title>\n<link rel=\"preconnect\" href=\"https://fonts.googleapis.com\">\n<link href=\"https://fonts.googleapis.com/css2?family=Montserrat:wght@600;700;800&family=Inter:wght@400;500;600;700&display=swap\" rel=\"stylesheet\">\n<style>\n:root{--bg:#FBF7F3;--card:#FFFDFB;--tint:#F4ECE4;--tint-2:#FAF3EC;--peach:#FFE3CC;--line:#E8DDD2;--line-2:#E6DCD2;--ink:#1E1A17;--ink-2:#4A4038;--mute:#6E625A;--or:#FF811B;--or-d:#A84A0A;--or-m:#C9580B;--green:#1F9D5C;--red:#D93A2B;--red-t:#FDE6E2;--gold:#FFC233;--head:'Montserrat',system-ui,sans-serif;--body:'Inter',system-ui,sans-serif}\n*{box-sizing:border-box;margin:0;padding:0}\nhtml,body{height:100%;background:var(--bg);overflow:hidden}\nbody{font-family:var(--body);color:var(--ink);-webkit-font-smoothing:antialiased;font-variant-numeric:tabular-nums}\n.tv{position:absolute;left:0;top:0;width:1920px;height:1080px;transform-origin:0 0;padding:30px 48px 20px;display:grid;gap:18px;background:var(--bg);overflow:hidden}\n.tv.team{grid-template-rows:84px 136px 236px minmax(0,1fr) 52px 18px}\n.tv.ger{grid-template-rows:84px 214px 292px minmax(0,1fr) 18px}\n.or{color:var(--or-d)}.gr{color:var(--green)}.rd{color:var(--red)}.mu{color:var(--mute)}\n.serif{font-family:var(--head);font-weight:800}\n.lbl{display:flex;align-items:baseline;gap:12px;font-size:14px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--or-d)}\n.lbl em{font-style:normal;letter-spacing:0;text-transform:none;font-weight:500;color:var(--mute)}\n.box{position:relative;background:var(--card);border-radius:14px;box-shadow:0 1px 0 var(--line-2),0 6px 20px rgba(110,80,50,.06);border-top:5px solid var(--or)}\n.box.dk{border-top-color:var(--ink)}\n.hd{display:flex;align-items:center;gap:22px}\n.hd img{height:74px;width:auto;flex:none}\n.hd .k{font-size:14px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--or-d)}\n.hd h1{font-family:var(--head);font-weight:800;font-size:50px;line-height:1.05;letter-spacing:-.01em;display:flex;align-items:baseline;gap:14px}\n.hd h1 span{color:var(--or)}\n.hd .sub{align-self:center;margin-left:14px;font-size:16px;font-weight:600;background:var(--ink);color:var(--bg);border-radius:999px;padding:9px 18px;white-space:nowrap}\n.fs{margin-left:auto;font:600 13px var(--body);letter-spacing:.1em;text-transform:uppercase;color:var(--ink-2);background:var(--card);border:1px solid var(--line);border-radius:999px;padding:10px 18px;cursor:pointer;white-space:nowrap}\n.fs:hover{border-color:var(--or);color:var(--or-d)}\n.clock{text-align:right;margin-left:28px}\n.clock .t{font-family:var(--head);font-weight:800;font-size:60px;line-height:1}\n.clock .d{font-size:16px;font-weight:500;color:var(--mute);margin-top:2px}.clock .d::first-letter{text-transform:uppercase}\n.track{position:relative;height:16px;background:var(--tint);border-radius:999px;overflow:hidden}\n.fill{position:absolute;left:0;top:0;bottom:0;border-radius:999px;background:var(--or)}\n.pfill{position:absolute;left:0;top:0;bottom:0;border-radius:999px;background:repeating-linear-gradient(135deg,#FFD57A 0 10px,#FFE3A8 10px 20px)}\n.fig{display:flex;flex-direction:column;gap:2px;padding:10px 18px;border-radius:12px;background:var(--tint-2);min-width:0}\n.fig .h{font-size:13px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:var(--ink-2)}\n.fig .v{font-family:var(--head);font-weight:800;font-size:40px;line-height:1.1;white-space:nowrap}\n.fig .m{font-size:15px;color:var(--mute);font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.fig.tot{background:var(--peach)}\n.fig.tot .v{color:var(--or-d)}\n.fig .m b{color:var(--ink);font-weight:700}\n.ft{display:flex;justify-content:space-between;font-size:13px;color:var(--mute);font-weight:500}\n/* comemoração individual */\n.rk-r,.gr-r{position:relative;overflow:hidden}\n.rk-r>*:not(.conf),.gr-r>*:not(.conf){position:relative;z-index:1}\n.rk-r.hit,.gr-r.hit{background:linear-gradient(100deg,#FFD9B5,#FFF1E3 55%,#FFD9B5)!important;background-size:200% 100%!important;animation:shine 3.5s ease-in-out infinite;box-shadow:inset 0 0 0 2px var(--or)}\n.rk-r.hit .pos,.gr-r.hit .p{animation:pop 1.6s ease-in-out infinite}\n.gr-r.hit .p{color:var(--or-d)}\n.hit-b{align-self:flex-start;margin-top:4px;font-family:var(--body);font-size:12px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;background:var(--or);color:#fff;border-radius:999px;padding:3px 10px;animation:pop 1.6s ease-in-out infinite;white-space:nowrap}\n.conf{position:absolute;inset:0;pointer-events:none;z-index:0;overflow:hidden}\n.conf i{position:absolute;top:-14px;width:8px;height:12px;border-radius:2px;opacity:.85;animation:fall 2.8s linear infinite}\n.conf i:nth-child(3n){width:7px;height:7px;border-radius:50%}\n@keyframes fall{0%{transform:translateY(0) rotate(0)}100%{transform:translateY(140px) rotate(540deg);opacity:0}}\n@keyframes shine{0%,100%{background-position:0 0}50%{background-position:100% 0}}\n@keyframes pop{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}\n/* comemoração do time (tela toda) */\n.party{position:absolute;inset:0;z-index:50;display:grid;place-items:center;background:radial-gradient(circle at 50% 45%,#FF9A45,#FF811B 45%,#C9580B);opacity:0;visibility:hidden;transition:opacity .6s,visibility .6s;cursor:pointer}\n.party.on{opacity:1;visibility:visible}\n.party canvas{position:absolute;inset:0;width:100%;height:100%}\n.party-c{position:relative;text-align:center;color:#fff;display:flex;flex-direction:column;align-items:center;gap:10px}\n.party.on .party-c{animation:rise .9s cubic-bezier(.2,1.4,.4,1) both}\n.party-c img{height:120px;margin-bottom:10px}\n.party-k{font-family:var(--head);font-weight:800;font-size:44px;letter-spacing:.14em;text-transform:uppercase;background:#1E1A17;border-radius:999px;padding:8px 34px}\n.party-t{font-family:var(--head);font-weight:800;font-size:250px;line-height:.9;letter-spacing:-.02em;text-shadow:0 10px 0 #A84A0A;animation:pop 1.4s ease-in-out infinite}\n.party-s{font-size:34px;font-weight:600;margin-top:16px}\n@keyframes rise{from{transform:translateY(60px) scale(.8);opacity:0}to{transform:none;opacity:1}}\n\n/* v186b: celular (tela estreita ou em pé) — layout em coluna, com rolagem */\nhtml.mob,html.mob body{height:auto;overflow:auto}\n.mob .tv{position:static;width:auto!important;height:auto!important;transform:none!important;padding:14px 12px 18px;display:flex;flex-direction:column;gap:12px;overflow:visible}\n.mob .hd{flex-wrap:wrap;gap:8px 12px}.mob .hd img{height:42px}.mob .hd .k{font-size:10px}.mob .hd h1{font-size:26px;gap:8px}\n.mob .hd .sub{order:5;margin-left:0;font-size:12px;padding:6px 12px}.mob .fs{display:none}\n.mob .clock{margin-left:auto}.mob .clock .t{font-size:28px}.mob .clock .d{font-size:11px}\n.mob .lbl{flex-wrap:wrap;font-size:11px;gap:4px 10px}.mob .lbl em{font-size:11px}\n.mob .fig{padding:8px 10px}.mob .fig .h{font-size:10px}.mob .fig .v{font-size:21px;white-space:normal}.mob .fig .m{font-size:11px;white-space:normal}\n.mob .track{height:12px}\n.mob .party{position:fixed}.mob .party-c img{height:64px}.mob .party-k{font-size:5.5vw;padding:6px 18px}.mob .party-t{font-size:21vw;text-shadow:0 5px 0 #A84A0A}.mob .party-s{font-size:4.6vw;padding:0 16px}\n.mob [data-l]::before{content:attr(data-l);display:block;font-family:var(--body);font-size:9px;font-weight:700;letter-spacing:0;white-space:nowrap;text-transform:uppercase;color:var(--mute);margin-bottom:3px}\n.mob .ft{flex-direction:column;gap:4px;font-size:11px}\n\n/* v186c: projeção como antes — faixa dourada própria com a % da projeção */\n:root{--gold-t:#9A6700}\n.gfill{position:absolute;left:0;top:0;bottom:0;border-radius:999px;background:repeating-linear-gradient(135deg,#FFE7A8 0 10px,#FFF1C9 10px 20px);box-shadow:inset 0 0 0 2px #F2B632}\n.gfill::after{content:\"\";position:absolute;right:-1px;top:-6px;bottom:-6px;width:4px;border-radius:4px;background:#E9A400}\n.track.big2{height:30px;overflow:visible}\n.track.big2 .fill{min-width:30px}\n.fpct,.gpct{position:absolute;top:50%;transform:translateY(-50%);font-family:var(--head);font-weight:800;white-space:nowrap;z-index:2}\n.fpct{font-size:17px;color:#fff}.fpct.out{color:var(--ink)}\n.gpct{font-size:15px;color:var(--gold-t)}\n.pbar{position:relative;height:10px;background:var(--tint);border-radius:999px;overflow:hidden}\n.pbar i{position:absolute;left:0;top:0;bottom:0;border-radius:999px;background:#F2B632}\n.lgd{display:flex;justify-content:space-between;align-items:center;gap:20px;font-size:15px;font-weight:500;color:var(--ink-2)}\n.lgd b{color:var(--ink);font-weight:700}.lgd .lgs{display:flex;gap:24px}\n.lgd i{display:inline-block;width:24px;height:11px;border-radius:999px;margin-right:7px;vertical-align:middle}\n.lgd .lr{background:var(--or)}.lgd .lp{background:#FFE7A8;box-shadow:inset 0 0 0 2px #F2B632}.lgd .gp b{color:var(--gold-t)}\n.mob .lgd{flex-direction:column;align-items:flex-start;gap:4px;font-size:11px}.mob .lgd .lgs{flex-wrap:wrap;gap:4px 12px}\n.mob .track.big2{height:22px}.mob .fpct{font-size:12px}.mob .gpct{font-size:11px}\n.pb{position:relative;background:var(--tint);border-radius:999px;overflow:hidden;flex:none}\n.pb i{position:absolute;left:0;top:0;bottom:0;border-radius:999px}\n.pb span{position:absolute;top:50%;transform:translateY(-50%);font-family:var(--head);font-weight:800;white-space:nowrap;line-height:1}\n.pb .in{color:#fff}.pb .out{color:var(--ink)}\n.pb.gold .in{color:#4A3300}.pb.gold .out{color:var(--gold-t)}\n.big .pb,.rk-r .pb{background:var(--card);box-shadow:inset 0 0 0 1px var(--line)}\n</style>\n<style>\n.kpis{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:18px}\n.kpi{background:var(--card);border-radius:14px;border-top:5px solid var(--or);box-shadow:0 1px 0 var(--line-2),0 6px 20px rgba(110,80,50,.06);padding:14px 22px;display:flex;flex-direction:column;justify-content:space-between;min-width:0}\n.kpi .lbl{font-size:13px;letter-spacing:.1em}\n.kpi .row{display:flex;align-items:baseline;gap:10px}\n.kpi .n{font-family:var(--head);font-weight:800;font-size:54px;line-height:1}\n.kpi .u{font-size:17px;color:var(--mute);font-weight:500}\n.kpi .warn{font-size:14px;font-weight:700;color:var(--red);background:var(--red-t);border-radius:999px;padding:3px 10px;margin-left:4px;align-self:center;white-space:nowrap}\n.kpi .s{font-size:17px;font-weight:500;color:var(--ink-2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.kpi .s b{color:var(--ink);font-weight:700}.kpi .s b.or{color:var(--or-d)}.kpi .s b.gr{color:var(--green)}\n.kpi.alert{background:var(--red-t);border-top-color:var(--red)}\n.kpi.alert .lbl,.kpi.alert .n,.kpi.alert .s b{color:var(--red)}\n.jr{padding:14px 28px 16px;display:grid;grid-template-rows:auto auto auto;align-content:space-between;gap:8px}\n.jr-figs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr)) minmax(0,1.2fr);gap:16px}\n.fig.left{background:var(--ink);color:var(--bg);justify-content:center}\n.fig.left p{font-size:22px;font-weight:600;line-height:1.25}\n.fig.left p .serif{font-size:40px;color:var(--or)}\n.fig.left.hit{background:var(--or);animation:pop 2s ease-in-out infinite}\n.fig.left.hit p{color:#fff}.fig.left.hit p .serif{color:#fff;font-size:38px}\n.bar{display:flex;flex-direction:column;gap:6px}\n.bar-l{display:flex;justify-content:space-between;align-items:center;font-size:15px;font-weight:500;color:var(--mute)}\n.bar-l b{color:var(--ink);font-weight:700}\n.bar-l .lg{display:flex;gap:22px}.bar-l .lg i{display:inline-block;width:22px;height:10px;border-radius:999px;margin-right:7px;vertical-align:middle}\n.main{display:grid;grid-template-columns:minmax(0,1fr) 440px;gap:18px;min-height:0}\n.rk{padding:16px 24px;display:flex;flex-direction:column;min-height:0}\n.rk-h,.rk-r{display:grid;grid-template-columns:56px 180px 225px minmax(0,1fr) 100px 125px 60px 60px 60px;align-items:center;column-gap:14px}\n.rk-h{padding:12px 10px 8px;font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--mute)}\n.c{text-align:center}\n.rk-body{flex:1;display:flex;flex-direction:column;gap:6px;min-height:0;overflow:hidden}\n.rk-r{flex:1 1 0;min-height:76px;max-height:120px;padding:6px 10px;border-radius:12px;background:var(--tint-2)}\n.rk-r:nth-child(1){background:var(--peach)}\n.pos{font-family:var(--head);font-weight:800;font-size:20px;width:44px;height:44px;border-radius:50%;display:grid;place-items:center;justify-self:center;background:var(--card);color:var(--ink-2);border:1px solid var(--line)}\n.rk-r:nth-child(1) .pos{background:var(--or);color:#fff;border-color:var(--or)}\n.rk-r:nth-child(2) .pos,.rk-r:nth-child(3) .pos{background:var(--ink);color:var(--bg);border-color:var(--ink)}\n.nm{font-family:var(--head);font-size:23px;font-weight:700;display:flex;flex-direction:column;justify-content:center;line-height:1.1;min-width:0}\n.nm>span:first-child{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.vl .a{font-family:var(--head);font-weight:800;font-size:25px;line-height:1.1;white-space:nowrap}\n.vl{min-width:0}.vl .b{overflow:hidden;text-overflow:ellipsis;font-size:14px;color:var(--mute);font-weight:500;white-space:nowrap}\n.vl .b .fo{color:var(--or-d);font-weight:700}\n.mt{display:flex;flex-direction:column;gap:4px;min-width:0}\n.mt-top{display:flex;align-items:center;gap:12px}\n.mt-tr{position:relative;flex:1;height:10px;background:var(--card);border-radius:999px;border:1px solid var(--line);overflow:hidden}\n.mt-fi{position:absolute;left:0;top:0;bottom:0;border-radius:999px;background:var(--or)}\n.mt-pf{position:absolute;left:0;top:0;bottom:0;border-radius:999px;background:#F2B632}\n.mt-tr.pj{height:7px;background:var(--tint);border:0}.mt-p.pj{font-size:15px;color:var(--gold-t);width:auto;min-width:64px}.mt-p.pj::before{content:'proj. ';font-family:var(--body);font-size:11px;font-weight:600}\n.mob .mt-p.pj{font-size:12px}\n.mt-p{font-family:var(--head);font-weight:800;font-size:21px;width:64px;text-align:right;line-height:1}\n.mt-m{font-size:13px;font-weight:500;color:var(--mute);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.mt-m b{color:var(--ink);font-weight:700}\n.rk-r.hit .mt-fi{background:var(--green)}.rk-r.hit .mt-p,.rk-r.hit .mt-m b{color:var(--green)}\n.num{font-family:var(--head);font-weight:700;font-size:24px;text-align:center;line-height:1.1}\n.num.sm{font-size:19px}.num .iv{font-family:var(--body);font-size:13px;font-weight:600;color:var(--mute)}\n.stall{justify-self:center;width:38px;height:38px;border-radius:50%;display:grid;place-items:center;font-family:var(--head);font-size:18px;font-weight:800}\n.stall.on{background:var(--red);color:#fff}\n.stall.off{color:var(--green);background:var(--card);border:1px solid #B9E3CB}\n.fn{padding:16px 24px 14px;display:flex;flex-direction:column;min-height:0}\n.fn-body{flex:1;display:flex;flex-direction:column;justify-content:space-around;margin-top:6px;min-height:0}\n.fn-r{display:grid;grid-template-columns:180px minmax(0,1fr) 52px;align-items:center;gap:12px}\n.fn-r .l{font-size:16px;font-weight:500;color:var(--ink-2);white-space:nowrap}\n.fn-r .b{height:10px;background:var(--tint);border-radius:999px;position:relative}\n.fn-r .b i{position:absolute;left:0;top:0;bottom:0;border-radius:999px;background:#CBB5A3}\n.fn-r .n{font-family:var(--head);font-weight:800;font-size:22px;text-align:right;line-height:1}\n.fn-r.alert .b i{background:var(--red)}.fn-r.alert .n,.fn-r.alert .l{color:var(--red);font-weight:700}\n.fn-r.win .b i{background:var(--or)}.fn-r.win .l,.fn-r.imp .l{color:var(--ink);font-weight:700}\n.fn-r.imp .b i{background:var(--ink)}\n.fn-a{border-top:1px solid var(--line);padding-top:8px;margin-top:6px;font-size:14px;line-height:1.5;color:var(--ink-2)}\n.fn-a .h{font-size:12px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--red);margin-bottom:2px}\n.fn-a b{color:var(--ink);font-weight:700}\n.tk{display:flex;align-items:center;overflow:hidden;background:var(--ink);color:var(--bg);border-radius:999px}\n.tk-tag{flex:none;height:100%;display:flex;align-items:center;padding:0 26px;font-size:13px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;background:var(--or);color:#fff;border-radius:999px}\n.tk-w{flex:1;overflow:hidden;white-space:nowrap;-webkit-mask:linear-gradient(90deg,transparent,#000 40px,#000 calc(100% - 40px),transparent);mask:linear-gradient(90deg,transparent,#000 40px,#000 calc(100% - 40px),transparent)}\n.tk-run{display:inline-flex;gap:80px;padding-left:40px;font-size:20px;font-weight:500;animation:run 60s linear infinite}\n.tk-run b{font-weight:700}.tk-run .v{color:var(--or);font-family:var(--head);font-weight:800;font-size:21px}.tk-run .ts{color:#B8AEA6}\n@keyframes run{from{transform:translateX(0)}to{transform:translateX(-50%)}}\n.mob .kpis{grid-template-columns:1fr 1fr;gap:10px}.mob .kpi{padding:10px 12px;gap:4px}.mob .kpi .lbl{font-size:10px}.mob .kpi .n{font-size:30px}.mob .kpi .u{font-size:12px}.mob .kpi .s{font-size:12px;white-space:normal}.mob .kpi .warn{font-size:11px;padding:2px 8px}\n.mob .kpi:last-child{grid-column:1/-1}\n.mob .jr{padding:12px 14px;gap:10px}.mob .jr-figs{grid-template-columns:1fr 1fr;gap:8px}.mob .fig.left p{font-size:14px}.mob .fig.left p .serif,.mob .fig.left.hit p .serif{font-size:19px;white-space:nowrap}\n.mob .bar-l{flex-wrap:wrap;gap:4px 10px;font-size:11px}.mob .bar-l .lg{flex-wrap:wrap;gap:4px 12px;order:3;width:100%}\n.mob .main{display:flex;flex-direction:column;gap:12px}\n.mob .rk,.mob .fn{padding:12px 12px}.mob .rk-h{display:none}.mob .rk-body{gap:8px;margin-top:8px}\n.mob .rk-r{grid-template-columns:repeat(5,minmax(0,1fr));grid-template-rows:auto;row-gap:10px;column-gap:6px;padding:10px;max-height:none;flex:none}\n.mob .rk-r .pos{grid-column:1;width:36px;height:36px;font-size:15px;justify-self:start}.mob .rk-r .nm{grid-column:2/4;font-size:17px}.mob .rk-r .vl{grid-column:4/6;text-align:right}\n.mob .vl .a{font-size:17px}.mob .vl .b{font-size:11px;white-space:normal}.mob .rk-r .mt{grid-column:1/-1}.mob .mt-p{font-size:16px;width:50px}.mob .mt-m{font-size:11px;white-space:normal}\n.mob .num{font-size:16px;white-space:nowrap}.mob .num.sm{font-size:11px;padding-top:3px}.mob .num .iv{font-size:9px;white-space:nowrap}.mob .stall{width:30px;height:30px;font-size:14px;justify-self:center}.mob .stall[data-l]::before{display:none}\n.mob .fn-body{gap:8px}.mob .fn-r{grid-template-columns:130px minmax(0,1fr) 40px;gap:8px}.mob .fn-r .l{font-size:13px}.mob .fn-r .n{font-size:17px}\n.mob .tk{height:44px;flex:none}.mob .tk-tag{padding:0 12px;font-size:10px;letter-spacing:.08em}.mob .tk-run{font-size:14px;gap:40px}.mob .tk-run .v{font-size:15px}\n</style>\n</head>\n<body>\n<div class=\"tv team\" id=\"tv\"></div>\n<script>\nvar DEMO='__DEMO__';\nvar brl=function(v){return 'R$ '+(Math.round((Number(v)||0)*100)/100).toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2});};\nvar pct=function(v){return Math.round((v||0)*100)+'%';};\nvar pct1=function(v){return (Math.round((v||0)*1000)/10).toString().replace('.',',')+'%';};\nvar esc=function(s){return String(s==null?'':s).replace(/[&<>\"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;'}[c];});};\nvar CONF='<span class=\"conf\" aria-hidden=\"true\">'+Array.from({length:14},function(_,i){return '<i style=\"left:'+((i*7.3+3)%100)+'%;animation-delay:'+((i*0.37)%2.6)+'s;background:'+['#FF811B','#1E1A17','#FFB277','#A84A0A','#FFC233'][i%5]+'\"></i>';}).join('')+'</span>';\nvar HEAD=function(k,a,b,sub){return '<header class=\"hd\"><img src=\"__LOGO__\" alt=\"OPTAS\"><div><div class=\"k\">'+k+'</div><h1>'+a+' <span>'+b+'</span></h1></div><div class=\"sub\" id=\"sub\">'+sub+'</div><button class=\"fs\" onclick=\"TELA()\">Tela cheia</button><div class=\"clock\"><div class=\"t\" id=\"clk\"></div><div class=\"d\" id=\"dt\"></div></div></header>';};\nfunction TICK(){var d=new Date(),a=document.getElementById('clk'),b=document.getElementById('dt');if(a)a.textContent=d.toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'});if(b)b.textContent=d.toLocaleDateString('pt-BR',{weekday:'long',day:'2-digit',month:'long'});}\nsetInterval(TICK,1000);\n// v186b: ocupa a tela toda — escala pela largura (1920) e a altura acompanha a tela; tela baixa demais → escala pela altura e a largura cresce. Celular → layout em coluna.\nfunction FIT(){var r=document.getElementById('tv');if(!r)return;var de=document.documentElement,W=innerWidth||de.clientWidth,H=innerHeight||de.clientHeight;if(!W||!H){requestAnimationFrame(FIT);return;}\nvar mob=W<1000||(W<1200&&H>W);de.classList.toggle('mob',mob);if(mob){r.style.transform='';r.style.width='';r.style.height='';return;}\nvar need=1000,s=W/1920,h=H/s;if(h<need){h=need;s=H/h;}\nfunction ap(){r.style.width=(W/s)+'px';r.style.height=h+'px';r.style.transform='scale('+s+')';}ap();\n// v187b: se algum bloco não couber (linhas do ranking, jornada, funil…), aumenta a área virtual até tudo caber — nada fica sobreposto\nfunction cheio(){var els=r.querySelectorAll('.rk-r,.gr-r,.jr,.fn,.fn-body,.tm,.kpi,.big,.rk-body,.gr-b');for(var i=0;i<els.length;i++){if(els[i].scrollHeight>els[i].clientHeight+1)return true;}return false;}\nfor(var i=0;i<40&&cheio();i++){h+=24;s=H/h;ap();}}\naddEventListener('resize',FIT);addEventListener('load',FIT);addEventListener('orientationchange',function(){setTimeout(FIT,300);});document.addEventListener('fullscreenchange',function(){setTimeout(FIT,200);});\ntry{if(window.ResizeObserver)new ResizeObserver(FIT).observe(document.documentElement);}catch(e){}try{document.fonts.ready.then(FIT);}catch(e){}\nfunction TELA(){var el=document.documentElement;try{if(document.fullscreenElement){document.exitFullscreen();}else if(el.requestFullscreen){el.requestFullscreen().catch(function(){alert('Aperte F11 para tela cheia');});}else{alert('Aperte F11 para tela cheia');}}catch(e){alert('Aperte F11 para tela cheia');}}\n// Comemoração de tela cheia quando o time bate a meta: aparece 0,6 s depois de abrir, fica 14 s e repete a cada 3 min. Um clique fecha.\nwindow.PARTY={hit:false,nome:''};\n(function(){var o,cv,cx,P=[],raf,on=false,bt,ht;var C=['#FF811B','#FFB277','#FFE3CC','#FFFDFB','#FFC233','#A84A0A'];\nfunction monta(){var root=document.getElementById('tv');if(o&&o.parentNode===root)return;o=document.createElement('div');o.className='party';\no.innerHTML='<canvas></canvas><div class=\"party-c\"><img src=\"__LOGO_B__\" alt=\"\"><div class=\"party-k\"></div><div class=\"party-t\">META<br>BATIDA!</div><div class=\"party-s\">Vendeu, girou, ganhou! O time chegou lá.</div></div>';\nroot.appendChild(o);window.PARTY.el=o;cv=o.querySelector('canvas');cx=cv.getContext('2d');cv.width=1920;cv.height=1080;o.addEventListener('click',hide);}\nfunction burst(){for(var i=0;i<220;i++){var l=i%2===0;P.push({x:l?-20:1940,y:1080*(.55+Math.random()*.4),vx:(l?1:-1)*(8+Math.random()*14),vy:-(14+Math.random()*16),r:6+Math.random()*10,a:Math.random()*6,va:(Math.random()-.5)*.3,c:C[i%C.length],s:Math.random()<.5});}}\nfunction step(){cx.clearRect(0,0,1920,1080);P.forEach(function(p){p.vy+=.42;p.vx*=.99;p.x+=p.vx;p.y+=p.vy;p.a+=p.va;cx.save();cx.translate(p.x,p.y);cx.rotate(p.a);cx.fillStyle=p.c;if(p.s)cx.fillRect(-p.r/2,-p.r/4,p.r,p.r/2);else{cx.beginPath();cx.arc(0,0,p.r/2.4,0,7);cx.fill();}cx.restore();});P=P.filter(function(p){return p.y<1200;});if(on||P.length)raf=requestAnimationFrame(step);}\nfunction show(){if(!window.PARTY.hit)return;monta();o.querySelector('.party-k').textContent='Equipe '+window.PARTY.nome;on=true;o.classList.add('on');burst();cancelAnimationFrame(raf);step();clearInterval(bt);bt=setInterval(burst,2200);clearTimeout(ht);ht=setTimeout(hide,14000);}\nfunction hide(){on=false;clearInterval(bt);if(o)o.classList.remove('on');}\nsetTimeout(show,600);setInterval(show,180000);})();\n\n// v186c: barra de progresso com a % DENTRO da barra (texto no fim do preenchimento; se a barra é curta, logo depois dela)\nfunction BAR(p,cor,txt,h,fs,cls,lim){var w=Math.max(0,Math.min(p||0,1))*100,inn=w>=(lim||28);return '<div class=\"pb '+(cls||'')+'\" style=\"height:'+h+'px;font-size:'+fs+'px\"><i style=\"width:'+w+'%;background:'+cor+'\"></i><span class=\"'+(inn?'in':'out')+'\" style=\"'+(inn?'right:calc('+(100-w)+'% + 9px)':'left:calc('+w+'% + 9px)')+'\">'+txt+'</span></div>';}\n\nfunction RENDER(D){\nif(!D||!D.vendedores)return;\nvar root=document.getElementById('tv'),pe=window.PARTY.el;\nvar M1v=function(v){return v.meta||10000;};\n// período: o mês fecha dia 05 (sábado → sexta, domingo → segunda) e recomeça no dia seguinte\nvar MESES=['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];\nvar now=new Date();var FECH=function(y,m){var d=new Date(y,m,5),w=d.getDay();if(w===6)d.setDate(4);else if(w===0)d.setDate(6);return d;};\nvar hoje0=new Date(now.getFullYear(),now.getMonth(),now.getDate());\nvar mi=now.getMonth(),yy=now.getFullYear();if(hoje0<=FECH(yy,mi)){mi--;if(mi<0){mi=11;yy--;}}\nif(yy===2026&&mi<=9){mi=10;yy=2026;}\nvar fecha=FECH(mi===11?yy+1:yy,(mi+1)%12),reco=new Date(fecha.getTime()+864e5);\nvar dd=function(x){return String(x.getDate()).padStart(2,'0')+'/'+String(x.getMonth()+1).padStart(2,'0');};\nvar periodo=MESES[mi]+' '+yy+' · até '+dd(fecha);\n// ranking e meta\nvar vs=D.vendedores.map(function(v){return Object.assign({},v);}).sort(function(a,b){return b.valor-a.valor;});\nif(DEMO&&vs.length)vs[0].valor=Math.max(vs[0].valor,M1v(vs[0]));   // &demo=vendedor ou &demo=time: força o 1º a 100%\nvar meta1=vs.reduce(function(a,v){return a+M1v(v);},0);\nvar feito=vs.reduce(function(s,v){return s+v.valor;},0);\nvar proj=vs.reduce(function(s,v){return s+(v.proj!=null?v.proj:v.valor);},0);\nif(DEMO==='time'){feito=Math.max(feito,meta1+820);proj=Math.max(proj,feito);}\nvar P=meta1?feito/meta1:0,PP=meta1?proj/meta1:0,hit=meta1>0&&feito>=meta1;\nwindow.PARTY.hit=hit;window.PARTY.nome=D.equipe;\nvar k=D.kpis,park=k.parados;\nvar HAP=k.contratoImpl?k.contratoImpl.valor:0,FORA=D.fora?D.fora.valor:0,FQ=D.fora?D.fora.qtd:0;\nif(DEMO==='time')HAP=feito-FORA;\nvar kpis='<section class=\"kpis\">'\n+'<div class=\"kpi\"><div class=\"lbl\">Hapvida · contrato + impl.</div><div class=\"row\"><span class=\"n\">'+k.contratoImpl.qtd+'</span><span class=\"u\">propostas</span></div><div class=\"s\"><b class=\"or\">'+brl(k.contratoImpl.valor)+'</b>/mês · '+k.contratoImpl.vidas+' vidas</div></div>'\n+'<div class=\"kpi\"><div class=\"lbl\">Implantados no mês</div><div class=\"row\"><span class=\"n\">'+k.implantados.qtd+'</span><span class=\"u\">propostas</span></div><div class=\"s\"><b>'+brl(k.implantados.valor)+'</b>/mês · '+k.implantados.vidas+' vidas</div></div>'\n+'<div class=\"kpi\"><div class=\"lbl\">Previsão · ag. doc.</div><div class=\"row\"><span class=\"n\">'+k.previsao.qtd+'</span><span class=\"u\">propostas</span>'+(k.previsao.mais5?'<span class=\"warn\">'+k.previsao.mais5+' há +5 dias</span>':'')+'</div><div class=\"s\"><b>'+brl(k.previsao.valor)+'</b> · '+k.previsao.vidas+' vidas</div></div>'\n+'<div class=\"kpi\"><div class=\"lbl\">Leads no mês</div><div class=\"row\"><span class=\"n\">'+Number(k.leads.mes).toLocaleString('pt-BR')+'</span><span class=\"u\">+'+k.leads.hoje+' hoje</span></div><div class=\"s\">Conv. mês <b class=\"or\">'+pct1(k.leads.conv)+'</b> · projeto <b>'+pct1(k.leads.convT)+'</b></div></div>'\n+'<div class=\"kpi '+(park>0?'alert':'')+'\"><div class=\"lbl\">Esperando contato</div><div class=\"row\"><span class=\"n\">'+(park||0)+'</span><span class=\"u\">em Novo lead</span></div><div class=\"s\">'+(park>0?'<b>Liguem agora!</b>':'<b class=\"gr\">Nenhum parado</b>')+'</div></div></section>';\nvar pTxt=hit?'<b>100%</b> da meta batida · '+pct(P-1)+' ultrapassada':'<b>'+pct(P)+'</b> da meta batida';\nvar jr='<section class=\"box jr\"><div class=\"lbl\">Jornada da meta do time<em>meta = Projeto Hapvida + fora do projeto (Em contrato + Implantado) · faixa dourada = projeção (+ Ag. documentação + Standby)</em></div>'\n+'<div class=\"jr-figs\"><div class=\"fig\"><span class=\"h\">Projeto Hapvida</span><span class=\"v\">'+brl(HAP)+'</span><span class=\"m\">'+k.contratoImpl.qtd+' '+(k.contratoImpl.qtd===1?'proposta':'propostas')+' · '+k.contratoImpl.vidas+' vidas</span></div>'\n+'<div class=\"fig\"><span class=\"h\">Fora do projeto</span><span class=\"v\">'+brl(FORA)+'</span><span class=\"m\">'+FQ+' '+(FQ===1?'fechado':'fechados')+' · carteira ativa + vendas próprias</span></div>'\n+'<div class=\"fig tot\"><span class=\"h\">Total · conta na meta</span><span class=\"v\">'+brl(feito)+'</span><span class=\"m\">'+pTxt+'</span></div>'\n+(hit?'<div class=\"fig left hit\"><p><span class=\"serif\">META BATIDA!</span><br>O time chegou lá · '+brl(feito-meta1)+' acima</p></div>':'<div class=\"fig left\"><p>Faltam <span class=\"serif\">'+brl(Math.max(meta1-feito,0))+'</span><br>para a META 1</p></div>')+'</div>'\n+(function(){var fw=Math.min(P,1)*100,pw=Math.max(Math.min(PP,1)*100,fw),fin=fw>12,fpos=fin?'right:calc('+(100-fw)+'% + 12px)':'left:calc('+fw+'% + 12px)';\n var gp=pw-fw>14?'<span class=\"gpct\" style=\"right:calc('+(100-pw)+'% + 12px)\">projeção '+pct(PP)+'</span>':(pw<86&&(fin||pw-fw>0)?'<span class=\"gpct\" style=\"left:calc('+pw+'% + 12px)\">projeção '+pct(PP)+'</span>':'');\n var left=hit?'<b class=\"gr\">'+pct(P-1)+' da meta ultrapassada</b> · '+brl(feito-meta1)+' acima da meta':'<b>'+pct(P)+'</b> da meta batida · faltam <b>'+brl(Math.max(meta1-feito,0))+'</b>';\n return '<div class=\"bar\"><div class=\"bar-l\"><span>R$ 0,00</span><span>META 1 · <b>'+brl(meta1)+'</b></span></div>'\n +'<div class=\"track big2\"><div class=\"gfill\" style=\"width:'+pw+'%\"></div><div class=\"fill\" style=\"width:'+fw+'%;'+(hit?'background:var(--green)':'')+'\"></div><span class=\"fpct'+(fin?'':' out')+'\" style=\"'+fpos+'\">'+pct(P)+'</span>'+gp+'</div>'\n +'<div class=\"lgd\"><span>'+left+'</span><span class=\"lgs\"><span><i class=\"lr\"></i>real <b>'+pct(P)+'</b></span><span class=\"gp\"><i class=\"lp\"></i>projeção (+ Ag. doc. + Standby) <b>'+pct(PP)+'</b>'+(PP>=1&&!hit?' · dá para bater! 🎯':'')+'</span></span></div></div></section>';})();\nvar rk=vs.map(function(v,i){var M1=M1v(v),pv=v.valor/M1,pp=(v.proj!=null?v.proj:v.valor)/M1,h=pv>=1;\n return '<div class=\"rk-r'+(h?' hit':'')+'\">'+(h?CONF:'')+'<div class=\"pos\">'+(i+1)+'º</div><div class=\"nm\"><span>'+esc(v.nome)+'</span>'+(h?'<span class=\"hit-b\">Meta batida!</span>':'')+'</div>'\n +'<div class=\"vl\"><div class=\"a\">'+brl(v.valor)+'</div><div class=\"b\">'+v.qtd+' '+(v.qtd===1?'proposta':'propostas')+(v.fora?' · <span class=\"fo\">'+brl(v.fora)+' fora</span>':'')+'</div></div>'\n +'<div class=\"mt\">'+BAR(pv,h?'#1F9D5C':'#FF811B',pct(pv),24,16)+BAR(pp,'#F2B632','projeção '+pct(pp),18,12,'gold',40)+'<div class=\"mt-m\">'+(h?'<b>META 1 conquistada</b>'+(pv>1?' · '+pct(pv-1)+' ultrapassada':''):'faltam <b>'+brl(M1-v.valor)+'</b> p/ META 1')+'</div></div>'\n +'<div class=\"num\" data-l=\"Implantado\">'+(v.implantados||0)+'<div class=\"iv\">'+brl(v.implValor||0)+'</div></div><div class=\"num sm\" data-l=\"Previsão\">'+(v.previsao?brl(v.previsao):'<span class=\"mu\">—</span>')+'</div><div class=\"num\" data-l=\"Leads\">'+v.leads+'</div><div class=\"num\" data-l=\"Conv.\">'+(v.leads?pct1(v.convV!=null?v.convV:0):'<span class=\"mu\">—</span>')+'</div>'\n +'<div class=\"stall '+(v.parado?'on':'off')+'\" data-l=\"Parado\">'+(v.parado||'0')+'</div></div>';}).join('');\nvar F=D.funil||[],mx=Math.max.apply(null,F.map(function(f){return f[1];}).concat([1]));\nvar fn=F.map(function(f,i){var l=f[0],c=f[1],cls=i===0&&c>0?'alert':(l==='Em contrato'||l==='Standby')?'win':l==='Implantado'?'imp':'';return '<div class=\"fn-r '+cls+'\"><span class=\"l\">'+l+'</span><span class=\"b\"><i style=\"width:'+c/mx*100+'%\"></i></span><span class=\"n\">'+c+'</span></div>';}).join('');\nvar P5=(k.parados5)||[];\nvar p5=P5.length?'<div class=\"fn-a\"><div class=\"h\">Há +5 dias em aguardando doc.</div>'+P5.slice(0,3).map(function(o){return '<div><b>'+esc(o.cli)+'</b> · '+esc(o.vend)+' · '+o.dias+' dias</div>';}).join('')+((k.previsao.mais5||0)>3?'<div>+ '+(k.previsao.mais5-3)+' outro(s)</div>':'')+'</div>':'';\nvar items=(D.conquistas&&D.conquistas.length)?D.conquistas.map(function(c){return '<span><b>'+esc(c.vendedor)+'</b> levou <b>'+esc(c.cliente)+'</b> para '+esc(c.etapa)+' · <span class=\"v\">'+brl(c.valor)+'</span>'+(c.totEtapa?' · '+esc(c.vendedor)+' soma <span class=\"v\">'+brl(c.totEtapa)+'</span> em '+esc(c.etapaCurta):'')+' · <span class=\"ts\">'+esc(c.quando)+'</span></span>';}):['<span>Cada ligação conta. Bora pra cima, time!</span>'];\nvar tk=items.join('');\nroot.innerHTML=HEAD('OPTAS · Painel de vendas','Equipe',esc(D.equipe),periodo)+kpis+jr\n+'<section class=\"main\"><div class=\"box rk\"><div class=\"lbl\">Ranking do mês</div><div class=\"rk-h\"><div class=\"c\">#</div><div>Vendedor</div><div>Contrato + impl.</div><div>Meta individual</div><div class=\"c\">Implantado</div><div class=\"c\">Previsão</div><div class=\"c\">Leads</div><div class=\"c\">Conv.</div><div class=\"c\">Parado</div></div><div class=\"rk-body\">'+rk+'</div></div>'\n+'<div class=\"box dk fn\"><div class=\"lbl\">Funil da equipe agora</div><div class=\"fn-body\">'+fn+'</div>'+p5+'</div></section>'\n+'<section class=\"tk\"><div class=\"tk-tag\">'+((D.conquistas&&D.conquistas.length)?'Últimas 72h':'Bora, time')+'</div><div class=\"tk-w\"><div class=\"tk-run\" id=\"tkr\">'+tk+tk+'</div></div></section>'\n+'<footer class=\"ft\"><span>Dados do PipeRun e do ASI · atualizado às '+esc(D.atualizado)+'</span><span>O mês fecha em '+dd(fecha)+' · a jornada recomeça do zero em '+dd(reco)+'</span></footer>';\nif(pe)root.appendChild(pe);\nvar t=document.getElementById('tkr');if(t){var w=t.scrollWidth/2;t.style.animationDuration=Math.max(40,w/55)+'s';}\nTICK();FIT();\n}\nRENDER(__DADOS__);\nsetInterval(function(){try{google.script.run.withSuccessHandler(function(d){if(d)RENDER(d);}).tvDadosWeb('__CHAVE__','__K__');}catch(e){}},__SEG__*1000);\nsetTimeout(function(){try{window.top.location.reload();}catch(e){location.reload();}},6*3600*1000);\n</script>\n</body>\n</html>\n";   // v186: tema claro OPTAS · v187b: % dentro das barras · v200: conversão = vidas ÷ leads


// ===================== v127: GESTÃO DE LEADS — FILA DE RETRABALHO =====================
/*
 * Regras (documento "CRM COMERCIAL W3G — REGRAS E AJUSTES", Kalyl 09/11/2026):
 *  - Fila única, do mais antigo para o mais novo (coluna "Entrou na fila em"). Lead novo nunca passa na frente.
 *  - Só fica LIVRE 4 meses depois da perda (6 meses a partir da 2ª perda). Livre ≠ enviado: só sai quando o Kalyl
 *    define quantos leads por dia cada vendedor recebe (aba "Retrabalho" da planilha principal). Zero = não recebe.
 *  - Nunca volta para quem já atendeu ("Já atendido por"). Passou por todos os vendedores → ESGOTADO.
 *  - BLACKLIST (aba da planilha principal): nome, CPF ou telefone bloqueiam para sempre.
 *  - Todo card PERDIDO no PipeRun (de qualquer origem, desde 04/11/2026) entra sozinho no fim da fila.
 *  - Base de fora só entra quando o Kalyl manda (menu "Retrabalho: importar base").
 *  - Entrega: card "ABORDAGEM ATIVA" no PipeRun, em Novo lead, no funil da equipe do vendedor, com a ficha e o histórico em nota.
 *    Ao virar card o lead SAI da fila (vai para a aba "Em atendimento"); só volta se o card for perdido de novo (outro vendedor, 6 meses).
 *  - Mesmo cliente nunca fica duplicado: base nova que traz quem já está na fila ou em atendimento não cria linha nova.
 */
const RETRAB_COLS = ['ID', 'Entrou na fila em', 'Livre a partir de', 'Situação', 'Perdas', 'Nome', 'Tipo', 'CPF', 'CNPJ', 'Telefone',
  'Outros telefones', 'E-mail', 'Cidade', 'UF', 'Produto', 'Vidas', 'Origem', 'Detalhe da origem', 'Sistema de origem', 'Primeiro registro',
  'Última atividade', 'Data da perda', 'Motivo da perda', 'Status original', 'Já atendido por', 'Último envio', 'Enviado para', 'Card PipeRun',
  'Histórico', 'Link original', 'Valor (R$)', 'ID cliente único'];
const RC = {}; RETRAB_COLS.forEach((c, i) => { RC[c] = i; });
const ABA_RETRAB_CTRL = 'Retrabalho', ABA_BLACKLIST = 'Blacklist', ABA_RETRAB_ENVIOS = '_retrab_envios', ABA_RETRAB_VISTOS = '_retrab_perdidos';
const RETRAB_SITUACOES = { fila: 'Na fila', enviado: 'Enviado', esgotado: 'Esgotado', black: 'Blacklist', convertido: 'Convertido', semTel: 'Sem telefone' };

/** v132: as torneiras são ligadas/desligadas pelo menu (Propriedades do script); sem escolha no menu vale o CFG. */
function retrabTorneira_(chave, padrao) { try { const v = PropertiesService.getScriptProperties().getProperty(chave); if (v === '1') return true; if (v === '0') return false; } catch (e) {} return padrao === true; }
function retrabCfg_() { const c = retrabCfgBase_(); c.envioLigado = retrabTorneira_('FILA_ATIVA_LIGADA', c.envioLigado); c.trocaLigada = retrabTorneira_('FILA_HAP_LIGADA', c.trocaLigada);
  const V = retrabVend_(); if (V) { const gil = CFG.VENDEDORAS_GILEADE || []; c.envioLigado = Object.keys(V).some(v => V[v].ativa > 0); c.trocaLigada = Object.keys(V).some(v => gil.indexOf(v) < 0 && V[v].hap > 0); }   // v189: por vendedor
  return c; }
function retrabCfgBase_() { return Object.assign({ envioLigado: false, trocaLigada: false, trocaDesde: '2026-10-20', esperaMeses1: 4, esperaMesesDepois: 6, perdidosDesde: '2026-11-04', horaEnvio: 9, origemPipeRun: 'Abordagem ativa',
  equipes: ['VENDEDORAS_MOGI', 'VENDEDORAS_CONSOLACAO', 'VENDEDORAS_GILEADE'] }, CFG.RETRABALHO || {}); }   // v189: Gileade (Guilherme) volta para o retrabalho — quem recebe é definido POR VENDEDOR (menu 👥)
/** Vendedores que podem receber retrabalho (todas as equipes). */
function retrabPool_() { const out = []; retrabCfg_().equipes.forEach(k => (CFG[k] || []).forEach(v => { if (out.indexOf(v) < 0) out.push(v); })); return out; }
/** Chave do telefone: DDD + últimos 8 dígitos (pega com ou sem o 9 e com ou sem 55). */
function retrabTelKey_(t) { let d = soNumeros_(t); if (d.length >= 12 && d.indexOf('55') === 0) d = d.slice(2); return d.length >= 10 ? d.slice(0, 2) + d.slice(-8) : ''; }
function retrabTels_(row) { return [row[RC['Telefone']]].concat(String(row[RC['Outros telefones']] || '').split(/[;,\n]+/)).map(retrabTelKey_).filter(Boolean); }
/** O vendedor (nome completo do pool) já atendeu esse lead? Compara primeiro nome + sobrenomes (sem acento). */
function retrabJaAtendeu_(lista, vend) {
  const tv = semAcento_(vend).split(/\s+/).filter(Boolean);
  return String(lista || '').split(/[;\n]+/).some(n => {
    const th = semAcento_(n).split(/\s+/).filter(Boolean); if (!th.length || th[0] !== tv[0]) return false;
    return th.every(x => tv.indexOf(x) >= 0) || tv.every(x => th.indexOf(x) >= 0);
  });
}
function retrabAddAtendido_(lista, vend) { if (!vend || retrabJaAtendeu_(lista, vend)) return String(lista || ''); return [String(lista || '').trim(), vend].filter(Boolean).join('; '); }
function retrabMaisMeses_(d, n) { const x = new Date(d.getTime()); const dia = x.getDate(); x.setMonth(x.getMonth() + n); if (x.getDate() < dia) x.setDate(0); return x; }
function retrabData_(v) {
  if (v instanceof Date) return isNaN(v) ? null : v;
  const s = String(v || '').trim(); if (!s) return null;
  let m = s.match(/^(\d{4})-(\d{2})-(\d{2})(?:[ T](\d{2}):(\d{2}))?/); if (m) return new Date(`${m[1]}-${m[2]}-${m[3]}T${m[4] || '12'}:${m[5] || '00'}:00-03:00`);
  m = s.match(/^(\d{2})\/(\d{2})\/(\d{4})(?:\s+(\d{2}):(\d{2}))?/); if (m) return new Date(`${m[3]}-${m[2]}-${m[1]}T${m[4] || '12'}:${m[5] || '00'}:00-03:00`);
  const d = new Date(s); return isNaN(d) ? null : d;
}
/** Esgotado = todos os vendedores do pool já atenderam. */
function retrabEsgotado_(lista) { const pool = retrabPool_(); return pool.length > 0 && pool.every(v => retrabJaAtendeu_(lista, v)); }

// ---------- planilha da fila (separada: 40 mil+ linhas não pesam a planilha principal) ----------
function retrabPlanilha_(criar) {
  const props = PropertiesService.getScriptProperties();
  const id = props.getProperty('RETRAB_PLANILHA');
  if (id) { try { return SpreadsheetApp.openById(id); } catch (e) { if (!criar) throw e; } }
  if (!criar || (criar !== 'menu' && !contaPrincipal_())) return null;              // só a conta principal cria (fica dona); a outra conta entra como editora
  const ss = SpreadsheetApp.create('Retrabalho — Gestão de Leads W3G (fila)');
  const sh = ss.getSheets()[0]; sh.setName('Fila');
  if (sh.getMaxColumns() < RETRAB_COLS.length) sh.insertColumnsAfter(sh.getMaxColumns(), RETRAB_COLS.length - sh.getMaxColumns());
  sh.getRange(1, 1, 1, RETRAB_COLS.length).setValues([RETRAB_COLS]).setFontWeight('bold').setBackground('#1F3864').setFontColor('#FFFFFF');
  sh.setFrozenRows(1);
  props.setProperty('RETRAB_PLANILHA', ss.getId());
  try { DriveApp.getFileById(ss.getId()).addEditors([CFG.CONTA_PRINCIPAL, CFG.CONTA_EMAIL].filter((x, i, a) => x && a.indexOf(x) === i && /@/.test(x))); } catch (e) { Logger.log('Retrabalho editores: ' + e); }
  try { const pai = DriveApp.getFileById(SpreadsheetApp.getActive().getId()).getParents(); if (pai.hasNext()) DriveApp.getFileById(ss.getId()).moveTo(pai.next()); } catch (e) {}
  return ss;
}
const RETRAB_ENV_COLS = ['Enviado em', 'Card PipeRun', 'Vendedor(a)', 'Situação do card', 'Atualizado em'].concat(RETRAB_COLS);
/** Aba "Em atendimento" (planilha da fila): o lead SAI da fila quando vira card e fica aqui com todo o histórico até o card fechar. */
function retrabAbaEnviados_() {
  const ss = retrabPlanilha_(true); if (!ss) throw new Error('planilha da fila ainda não criada');
  let a = ss.getSheetByName('Em atendimento');
  if (!a) { a = ss.insertSheet('Em atendimento'); if (a.getMaxColumns() < RETRAB_ENV_COLS.length) a.insertColumnsAfter(a.getMaxColumns(), RETRAB_ENV_COLS.length - a.getMaxColumns()); a.getRange(1, 1, 1, RETRAB_ENV_COLS.length).setValues([RETRAB_ENV_COLS]).setFontWeight('bold').setBackground('#065F46').setFontColor('#FFFFFF'); a.setFrozenRows(1); }
  return a;
}
function retrabLerEnviados_(a) { const n = a.getLastRow(); return n < 2 ? [] : a.getRange(2, 1, n - 1, RETRAB_ENV_COLS.length).getValues(); }
function retrabFila_(criar) { const ss = retrabPlanilha_(criar); if (!ss) return null; return ss.getSheets()[0]; }
function retrabLer_(sh) { const n = sh.getLastRow(); return n < 2 ? [] : sh.getRange(2, 1, n - 1, RETRAB_COLS.length).getValues(); }
/** Grava a fila inteira em lotes (ordem nova), apaga sobras. */
function retrabGravarTudo_(sh, rows) {
  const n0 = sh.getLastRow();
  if (rows.length + 1 > sh.getMaxRows()) sh.insertRowsAfter(sh.getMaxRows(), rows.length + 1 - sh.getMaxRows());
  for (let i = 0; i < rows.length; i += 5000) sh.getRange(2 + i, 1, Math.min(5000, rows.length - i), RETRAB_COLS.length).setValues(rows.slice(i, i + 5000));
  if (n0 > rows.length + 1) sh.getRange(rows.length + 2, 1, n0 - rows.length - 1, RETRAB_COLS.length).clearContent();
}
/** Grava só o que mudou: linhas alteradas no lugar; as que voltaram para o fim da fila saem do meio e vão para o final, junto com as novas (em ordem de data). */
function retrabGravarMudancas_(sh, rows, mexidos, movidos, novosIdx, removidos) {
  removidos = removidos || {};
  const n0 = rows.length - novosIdx.length;                // linhas que já estavam na planilha (índices 0..n0-1)
  Object.keys(mexidos).map(Number).filter(i => i < n0 && !movidos[i] && !removidos[i]).forEach(i => sh.getRange(i + 2, 1, 1, RETRAB_COLS.length).setValues([rows[i]]));
  const mov = Object.keys(movidos).map(Number).filter(i => i < n0).sort((a, b) => b - a);
  Object.keys(Object.assign({}, movidos, removidos)).map(Number).filter(i => i < n0).sort((a, b) => b - a).forEach(i => sh.deleteRows(i + 2, 1));
  const fim = retrabOrdenar_(mov.map(i => rows[i]).concat(novosIdx.map(i => rows[i])));
  if (fim.length) { const ini = sh.getLastRow() + 1; if (ini + fim.length - 1 > sh.getMaxRows()) sh.insertRowsAfter(sh.getMaxRows(), ini + fim.length - 1 - sh.getMaxRows()); sh.getRange(ini, 1, fim.length, RETRAB_COLS.length).setValues(fim); }
}
function retrabOrdenar_(rows) { return rows.map((r, i) => ({ r, i, t: (retrabData_(r[RC['Entrou na fila em']]) || new Date(0)).getTime() })).sort((a, b) => a.t - b.t || a.i - b.i).map(x => x.r); }
/** Índice para achar o mesmo cliente: ID, telefones, CPF, CNPJ, e-mail. */
function retrabIndice_(rows) {
  const ix = {};
  const put = (k, i) => { if (k && ix[k] == null) ix[k] = i; };
  rows.forEach((r, i) => {
    put('id:' + String(r[RC['ID']]), i);
    retrabTels_(r).forEach(k => put('tel:' + k, i));
    const cpf = soNumeros_(r[RC['CPF']]); if (cpf.length === 11) put('cpf:' + cpf, i);
    const cnpj = soNumeros_(r[RC['CNPJ']]); if (cnpj.length === 14) put('cnpj:' + cnpj, i);
    const em = String(r[RC['E-mail']] || '').trim().toLowerCase(); if (/@/.test(em)) put('em:' + em, i);
    const card = String(r[RC['Card PipeRun']] || ''); if (card) put('card:' + card, i);
  });
  return ix;
}
function retrabAchar_(ix, r) {
  const ks = ['id:' + String(r[RC['ID']])].concat(retrabTels_(r).map(k => 'tel:' + k));
  const cpf = soNumeros_(r[RC['CPF']]); if (cpf.length === 11) ks.push('cpf:' + cpf);
  const cnpj = soNumeros_(r[RC['CNPJ']]); if (cnpj.length === 14) ks.push('cnpj:' + cnpj);
  const em = String(r[RC['E-mail']] || '').trim().toLowerCase(); if (/@/.test(em)) ks.push('em:' + em);
  for (const k of ks) if (ix[k] != null) return ix[k];
  return -1;
}

// ---------- abas na planilha principal: controle (quantos por dia) e blacklist ----------
function retrabAbaControle_() {
  const ss = SpreadsheetApp.getActive();
  let aba = ss.getSheetByName(ABA_RETRAB_CTRL);
  const pool = retrabPool_();
  if (!aba) {
    aba = ss.insertSheet(ABA_RETRAB_CTRL, ss.getSheets().length);
    aba.getRange(1, 1).setValue('RETRABALHO — quantos leads da fila cada vendedor recebe por dia (você define na coluna C; 0 = não recebe)').setFontWeight('bold');
    aba.getRange(5, 1, 1, 7).setValues([['Vendedor(a)', 'Equipe', 'Leads por dia (você define)', 'Enviados hoje', 'Livres p/ ele(a) agora', 'Total já recebidos', 'Último envio']])
      .setFontWeight('bold').setBackground('#1F3864').setFontColor('#FFFFFF');
    aba.setFrozenRows(5); [220, 120, 190, 120, 170, 150, 150].forEach((w, i) => aba.setColumnWidth(i + 1, w));
  }
  if (String(aba.getRange(5, 8).getValue()) !== 'Troca de equipe por dia (você define)') {   // v128: torneira da troca de equipe
    aba.getRange(5, 8, 1, 2).setValues([['Troca de equipe por dia (você define)', 'Troca recebidos hoje']]).setFontWeight('bold').setBackground('#065F46').setFontColor('#FFFFFF');
    try { aba.setColumnWidth(8, 230); aba.setColumnWidth(9, 160); } catch (e) {}
  }
  const n = aba.getLastRow(), tem = n >= 6 ? aba.getRange(6, 1, n - 5, 1).getValues().map(x => String(x[0])) : [];
  const falta = pool.filter(v => tem.indexOf(v) < 0);
  if (falta.length) { aba.getRange(6 + tem.length, 1, falta.length, 3).setValues(falta.map(v => [v, (unidadeDe_(v) || {}).nome || '', 0])); aba.getRange(6 + tem.length, 8, falta.length, 1).setValues(falta.map(() => [0])); }
  return aba;
}
/** v133: o Kalyl define o TOTAL por dia no menu (ao abrir a fila) e ele é dividido igualmente entre os vendedores OPTAS. Sem total no menu, vale a aba (legado). */
function retrabDividir_(total, col) {
  const gil0 = CFG.VENDEDORAS_GILEADE || [], pool = retrabPool_().filter(v => gil0.indexOf(v) < 0), q = {}; const base = Math.floor(total / Math.max(pool.length, 1)); let resto = total - base * pool.length;   // legado (sem config por vendedor): só OPTAS
  pool.forEach(v => { q[v] = base + (resto > 0 ? 1 : 0); if (resto > 0) resto--; });
  if (col === 8) (CFG.VENDEDORAS_GILEADE || []).forEach(v => { delete q[v]; });   // legado: a Gileade tem a fila própria
  try { const aba = retrabAbaControle_(), n = aba.getLastRow(); if (n >= 6) { const nomes = aba.getRange(6, 1, n - 5, 1).getValues().map(x => String(x[0])); aba.getRange(6, col, nomes.length, 1).setValues(nomes.map(v => [q[v] || 0])); } } catch (e) {}
  return q;
}
function retrabQuantidades_() {
  const V = retrabVend_(); if (V) { const q = {}; retrabPool_().forEach(v => { if (V[v] && V[v].ativa > 0) q[v] = V[v].ativa; }); return q; }   // v189: por vendedor
  const tot = Number(PropertiesService.getScriptProperties().getProperty('FILA_ATIVA_QTD') || 0);
  if (tot > 0) return retrabDividir_(tot, 3);
  const aba = retrabAbaControle_(), n = aba.getLastRow(), q = {};
  if (n >= 6) aba.getRange(6, 1, n - 5, 3).getValues().forEach(r => { const v = String(r[0] || '').trim(); if (v && retrabPool_().indexOf(v) >= 0) q[v] = Math.max(0, Math.floor(Number(r[2]) || 0)); });
  return q;
}
function trocaQuantidades_() {
  const V = retrabVend_(); if (V) { const q = {}, gil = CFG.VENDEDORAS_GILEADE || []; retrabPool_().forEach(v => { if (gil.indexOf(v) < 0 && V[v] && V[v].hap > 0) q[v] = V[v].hap; }); return q; }   // v189: por vendedor (Gileade tem a fila própria: mais recentes, sem esperar)
  const tot = Number(PropertiesService.getScriptProperties().getProperty('FILA_HAP_QTD') || 0);
  if (tot > 0) return retrabDividir_(tot, 8);
  const aba = retrabAbaControle_(), n = aba.getLastRow(), q = {};
  const gil = CFG.VENDEDORAS_GILEADE || [];
  if (n >= 6) aba.getRange(6, 1, n - 5, 8).getValues().forEach(r => { const v = String(r[0] || '').trim(); if (v && gil.indexOf(v) < 0 && retrabPool_().indexOf(v) >= 0) q[v] = Math.max(0, Math.floor(Number(r[7]) || 0)); });
  return q;
}
function retrabAbaBlacklist_() {
  const ss = SpreadsheetApp.getActive();
  let aba = ss.getSheetByName(ABA_BLACKLIST);
  if (!aba) {
    aba = ss.insertSheet(ABA_BLACKLIST, ss.getSheets().length);
    aba.getRange(1, 1, 1, 6).setValues([['Nome', 'CPF', 'Telefone', 'Motivo', 'Quem colocou', 'Data']]).setFontWeight('bold').setBackground('#7F1D1D').setFontColor('#FFFFFF');
    aba.setFrozenRows(1); [220, 140, 150, 360, 160, 110].forEach((w, i) => aba.setColumnWidth(i + 1, w));
  }
  return aba;
}
function retrabBlacklist_() {
  const aba = retrabAbaBlacklist_(), n = aba.getLastRow(), b = { nome: {}, cpf: {}, tel: {} };
  if (n >= 2) aba.getRange(2, 1, n - 1, 3).getValues().forEach(r => {
    const nm = semAcento_(r[0]).replace(/\s+/g, ' ').trim(); if (nm.split(' ').length >= 2) b.nome[nm] = 1;   // só nome completo (2+ palavras) bloqueia por nome
    const c = soNumeros_(r[1]); if (c.length >= 11) b.cpf[c] = 1;
    String(r[2] || '').split(/[;,\n]+/).map(retrabTelKey_).filter(Boolean).forEach(k => { b.tel[k] = 1; });
  });
  return b;
}
function retrabNaBlacklist_(b, row) {
  if (retrabTels_(row).some(k => b.tel[k])) return true;
  const c = soNumeros_(row[RC['CPF']]); if (c && b.cpf[c]) return true;
  const nm = semAcento_(row[RC['Nome']]).replace(/\s+/g, ' ').trim(); return !!(nm && b.nome[nm]);
}

// ---------- importação de base (CSV no Drive, formato RETRAB_COLS) ----------
function retrabImportarMenu() {
  const ui = SpreadsheetApp.getUi();
  const r = ui.prompt('Retrabalho: importar base', 'Cole o link (ou o ID) do arquivo CSV da base no Google Drive.\nO mesmo cliente não entra duas vezes: quem já está na fila só ganha os vendedores que já atenderam.', ui.ButtonSet.OK_CANCEL);
  if (r.getSelectedButton() !== ui.Button.OK) return;
  const m = String(r.getResponseText() || '').match(/[-\w]{25,}/); if (!m) return ui.alert('Não achei o ID do arquivo nesse link.');
  const props = PropertiesService.getScriptProperties();
  retrabPlanilha_('menu');
  props.setProperty('RETRAB_IMPORT', JSON.stringify({ arquivo: m[0], linha: 0, novos: 0, juntados: 0, ini: Date.now() }));
  const st = retrabImportar_(props, 270);
  ui.alert(st && st.fim ? `✅ Base importada: ${st.novos} lead(s) novos na fila · ${st.juntados} já estavam (juntei os vendedores que atenderam)` + (st.hapvida ? ` · ${st.hapvida} da Hapvida ignorados (entram pelo caminho automático)` : '') + `.\n\nFila: ${retrabPlanilha_(false).getUrl()}`
    : `⏳ Importando… ${st ? st.linha : 0} linha(s) lidas até agora. A automação continua sozinha nas próximas rodadas.`);
}
function retrabImportar_(props, segMax) {
  let st = null; try { st = JSON.parse(props.getProperty('RETRAB_IMPORT') || 'null'); } catch (e) {}
  if (!st || st.fim) return st;
  const t0 = Date.now();
  const csv = Utilities.parseCsv(DriveApp.getFileById(st.arquivo).getBlob().getDataAsString('UTF-8'));
  const cab = (csv[0] || []).map(x => String(x).trim()), map = RETRAB_COLS.map(c => cab.indexOf(c));
  if (map[RC['ID']] < 0 || map[RC['Nome']] < 0) { st.fim = true; st.erro = 'CSV sem as colunas ID/Nome'; props.setProperty('RETRAB_IMPORT', JSON.stringify(st)); return st; }
  const sh = retrabFila_(true); if (!sh) { st.erro = 'a planilha da fila é criada pela conta principal (automacao@) — rode por ela'; return st; }
  const rows = retrabLer_(sh), ix = retrabIndice_(rows);
  const emAt = retrabIndice_(retrabLerEnviados_(retrabAbaEnviados_()).filter(e => e[3] === 'Em atendimento').map(e => e.slice(5)));
  const total = csv.length - 1;
  const ultimaData = rows.length ? (retrabData_(rows[rows.length - 1][RC['Entrou na fila em']]) || new Date(0)).getTime() : 0;
  let foraDeOrdem = false;
  while (st.linha < total && (Date.now() - t0) / 1000 < (segMax || 200)) {
    const fim = Math.min(total, st.linha + 3000);
    for (let k = st.linha + 1; k <= fim; k++) {
      const src = csv[k]; if (!src || !src.length) continue;
      const r = map.map(j => (j >= 0 ? (src[j] == null ? '' : String(src[j])) : ''));
      ['Entrou na fila em', 'Livre a partir de', 'Primeiro registro', 'Última atividade', 'Data da perda', 'Último envio'].forEach(c => { const d = retrabData_(r[RC[c]]); r[RC[c]] = d || ''; });
      if (!r[RC['Livre a partir de']]) { const base = r[RC['Data da perda']] || r[RC['Entrou na fila em']]; r[RC['Livre a partir de']] = base ? retrabMaisMeses_(base, retrabCfg_().esperaMeses1) : ''; }
      if (!r[RC['Entrou na fila em']]) r[RC['Entrou na fila em']] = r[RC['Data da perda']] || new Date();
      r[RC['Situação']] = r[RC['Situação']] || (r[RC['Telefone']] ? RETRAB_SITUACOES.fila : RETRAB_SITUACOES.semTel);
      r[RC['Perdas']] = Number(r[RC['Perdas']]) || 1;
      if (/hapvida/i.test(String(r[RC['Origem']] || '')) && !/^PR-/.test(String(r[RC['ID']]))) { st.hapvida = (st.hapvida || 0) + 1; continue; }   // v130: lead da Hapvida só entra pelo caminho automático (perdido → troca de equipe → perdido de novo)
      if (retrabAchar_(emAt, r) >= 0) { st.juntados++; continue; }   // já está com um vendedor agora (abordagem ativa em andamento): não entra de novo
      const i = retrabAchar_(ix, r);
      if (i >= 0) {                                         // mesmo cliente: junta quem já atendeu e o histórico, não duplica
        const o = rows[i];
        String(r[RC['Já atendido por']] || '').split(/;\s*/).forEach(v => { o[RC['Já atendido por']] = retrabAddAtendido_(o[RC['Já atendido por']], v.trim()); });
        if (r[RC['Histórico']] && String(o[RC['Histórico']]).indexOf(String(r[RC['Histórico']]).slice(0, 60)) < 0) o[RC['Histórico']] = (String(o[RC['Histórico']] || '') + ' || ' + r[RC['Histórico']]).slice(0, 5000);
        ['CPF', 'CNPJ', 'E-mail', 'Cidade', 'UF', 'Vidas'].forEach(c => { if (!o[RC[c]] && r[RC[c]]) o[RC[c]] = r[RC[c]]; });
        st.juntados++;
      } else {
        rows.push(r); const j = rows.length - 1;
        Object.keys(retrabIndice_([r])).forEach(k => { if (ix[k] == null) ix[k] = j; });
        if ((retrabData_(r[RC['Entrou na fila em']]) || new Date(0)).getTime() < ultimaData) foraDeOrdem = true;
        st.novos++;
      }
    }
    st.linha = fim;
  }
  if (st.linha >= total) st.fim = true;
  retrabGravarTudo_(sh, foraDeOrdem || !ultimaData ? retrabOrdenar_(rows) : rows);
  if (st.fim) st.terminou = Date.now();
  props.setProperty('RETRAB_IMPORT', JSON.stringify(st));
  return st;
}

// ---------- perdidos no CRM entram sozinhos (1x por dia, todos os funis das equipes) ----------
function retrabOrigens_(props) {
  let c = null; try { c = JSON.parse(props.getProperty('RETRAB_ORIGENS') || 'null'); } catch (e) {}
  if (c && Date.now() - c.ts < 24 * 3600000) return c.o;
  const o = {}; try { prLista_(pr_('get', '/origins?show=500')).forEach(x => { o[String(x.id)] = String(x.name || ''); }); } catch (e) {}
  try { props.setProperty('RETRAB_ORIGENS', JSON.stringify({ ts: Date.now(), o })); } catch (e) {}
  return o;
}
function retrabOrigemId_(props) {
  const salvo = props.getProperty('RETRAB_ORIGEM_ID'); if (salvo) return Number(salvo);
  const alvo = semAcento_(retrabCfg_().origemPipeRun);
  let id = 0; try { const os = prLista_(pr_('get', '/origins?show=500')); const o = os.find(x => semAcento_(x.name) === alvo); id = o ? Number(o.id) : Number(prId_(pr_('post', '/origins', { name: retrabCfg_().origemPipeRun })) || 0); } catch (e) {}
  if (id) props.setProperty('RETRAB_ORIGEM_ID', String(id));
  return id;
}
function retrabDataDeal_(d, campos) { for (const c of campos) { const v = d[c]; if (v) { const x = new Date(String(v).replace(' ', 'T') + (/[zZ]|[+-]\d\d:?\d\d$/.test(String(v)) ? '' : '-03:00')); if (!isNaN(x)) return x; } } return null; }
/** Varre os funis (principal + equipes) e registra perdidos novos / atualiza cards de retrabalho (ganhos e perdidos). */
function retrabPerdidos_(props, segMax) {
  const hoje = Utilities.formatDate(new Date(), CFG.TZ, 'yyyy-MM-dd');
  if (props.getProperty('RETRAB_PERDIDOS_DIA') === hoje) return null;
  const t0 = Date.now(), cfg = retrabCfg_(), desde = retrabData_(cfg.perdidosDesde);
  const pipes = [String(props.getProperty('PIPERUN_PIPELINE') || '')].concat(funisExtras_(props).map(x => x.pipeline)).filter(Boolean);
  let st = null; try { st = JSON.parse(props.getProperty('RETRAB_PERDIDOS_ESTADO') || 'null'); } catch (e) {}
  if (!st || st.dia !== hoje) st = { dia: hoje, p: 0, pag: 1, novos: 0, voltaram: 0, ganhos: 0 };
  const sh = retrabFila_(true); if (!sh) return null;
  const rows = retrabLer_(sh), ix = retrabIndice_(rows);
  const envAba = retrabAbaEnviados_(), env = retrabLerEnviados_(envAba), envMud = {};
  const cardEnv = {}; env.forEach((e, k) => { if (e[3] === 'Em atendimento' && e[1]) cardEnv[String(e[1])] = k; });
  const emAt = retrabIndice_(env.filter(e => e[3] === 'Em atendimento').map(e => e.slice(5)));
  const usuarios = usuariosPR_(props), origens = retrabOrigens_(props);
  const reg = SpreadsheetApp.getActive().getSheetByName(CFG.ABA_REG), leadDoDeal = {};
  if (reg) lerRegistros_(reg).forEach(r => { if (r[7]) leadDoDeal[String(r[7])] = String(r[0]); });
  let pl = null, novosLinhas = 0, FH = null;
  const agora = new Date(), mexidos = {}, movidos = {}, novos = [];
  const trocados = trocaFeitos_(), desdeHap = retrabData_(cfg.trocaDesde);
  const paIds = {}; try { const a = SpreadsheetApp.getActive().getSheetByName(ABA_PA); if (a && a.getLastRow() > 1) a.getRange(2, 1, a.getLastRow() - 1, 1).getValues().forEach(x => { paIds[String(x[0])] = 1; }); } catch (e) {}
  const vAba = abaOculta_(ABA_RETRAB_VISTOS, ['ID oportunidade', 'Registrado em', 'Como']), vn = vAba.getLastRow(), vistos = {}, vistosNovos = [];
  if (vn >= 2) vAba.getRange(2, 1, vn - 1, 1).getValues().forEach(x => { vistos[String(x[0])] = 1; });
  const visto = (id, como) => { vistos[id] = 1; vistosNovos.push([id, agora, como]); };
  const vistosPag = {};
  while (st.p < pipes.length && (Date.now() - t0) / 1000 < (segMax || 120)) {
    const lista = prLista_(pr_('get', `/deals?show=200&page=${st.pag}&pipeline_id=${pipes[st.p]}`));
    const k = pipes[st.p]; vistosPag[k] = vistosPag[k] || {};
    if (!lista.length || lista.every(d => vistosPag[k][String(d.id)])) { st.p++; st.pag = 1; continue; }   // acabou (ou a API repetiu a última página)
    lista.forEach(d => { vistosPag[k][String(d.id)] = 1; });
    lista.forEach(d => {
      const s = Number(d.status), id = String(d.id), iCard = cardEnv[id];
      if (iCard != null && s === 1) { env[iCard][3] = 'Convertido'; env[iCard][4] = agora; envMud[iCard] = 1; delete cardEnv[id]; st.ganhos++; return; }
      if (s !== 2 && s !== 3 || vistos[id]) return;
      const quando = retrabDataDeal_(d, ['lost_at', 'closed_at', 'updated_at']) || agora;
      const dono = usuarios[String(d.owner_id)] || '';
      if (iCard != null) {                                   // abordagem ativa perdida de novo → volta para o FIM da fila, 6 meses, outro vendedor
        const o = env[iCard].slice(5);
        o[RC['Perdas']] = (Number(o[RC['Perdas']]) || 1) + 1; o[RC['Data da perda']] = quando; o[RC['Entrou na fila em']] = quando; o[RC['Última atividade']] = quando;
        o[RC['Livre a partir de']] = retrabMaisMeses_(quando, cfg.esperaMesesDepois);
        o[RC['Já atendido por']] = retrabAddAtendido_(o[RC['Já atendido por']], nomeVendedora_(dono) || dono);
        let obs = ''; try { obs = observacaoDeal_(id).texto; } catch (e) {}
        const motivo = String((d.lost_reason && (d.lost_reason.name || d.lost_reason)) || d.reason_close || '').slice(0, 200);
        if (motivo) o[RC['Motivo da perda']] = motivo;
        o[RC['Histórico']] = [`[${Utilities.formatDate(quando, CFG.TZ, 'dd/MM/yyyy')} · abordagem ativa com ${nomeVendedora_(dono) || dono || '?'} · perdido${motivo ? ': ' + motivo : ''}]${obs ? ' ' + obs : ''}`, String(o[RC['Histórico']] || '')].filter(Boolean).join(' || ').slice(0, 5000);
        o[RC['Situação']] = retrabEsgotado_(o[RC['Já atendido por']]) ? RETRAB_SITUACOES.esgotado : RETRAB_SITUACOES.fila;
        o[RC['Card PipeRun']] = ''; o[RC['Enviado para']] = '';
        env[iCard][3] = 'Voltou para a fila'; env[iCard][4] = agora; envMud[iCard] = 1; delete cardEnv[id];
        rows.push(o); novos.push(rows.length - 1); visto(id, 'abordagem ativa perdida de novo'); st.voltaram++; return;
      }
      const ehHap = !!leadDoDeal[id], tr = trocados[id];
      if (tr && String(tr[0]) === id && String(tr[7]) === 'trocado') { visto(id, 'card antigo (lead foi para a troca de equipe)'); return; }
      // v128: perdido da Hapvida ainda NÃO trocado de equipe espera a troca (não entra na fila agora); Ponto de atenção vai direto p/ a fila
      if (ehHap && !paIds[id] && (!tr || String(tr[7]) !== 'trocado')) return;
      if (tr && String(tr[7]) === 'trocado') { const dt = retrabData_(tr[6]); if (dt && quando < dt) return; }   // perda antiga (antes da troca): espera a nova
      if (!quando || quando < (ehHap ? desdeHap : desde) || ix['id:PR-' + id] != null) return;
      const depoisTroca = !!(tr && String(tr[7]) === 'trocado');
      // card perdido novo (qualquer origem): monta a linha com o máximo de dados
      if (!pl) { try { pl = leadsDaPlanilha_(); } catch (e) { pl = {}; } }
      const L = pl[leadDoDeal[id]] || null;
      if (!FH) FH = hapFechados_();   // v142: cliente que já fechou na Hapvida (ASI) não entra na fila de retrabalho
      if (FH.porDeal[id] != null || (L && FH.porTel[telChave_(L.tel || L.telFmt)] != null)) { visto(id, 'já fechado na Hapvida (ASI)'); return; }
      const partes = String(d.title || '').split('|').map(x => x.trim());
      const tel = L ? (L.telFmt || L.tel) : (partes.find(x => soNumeros_(x).length >= 10) || '');
      const nome = L ? L.nome : (partes.length >= 3 ? partes[1] : partes[0]) || 'Lead';
      const origem = L ? 'Hapvida' : (origens[String(d.origin_id || (d.origin && d.origin.id) || '')] || 'PipeRun');
      let hist = ''; try { hist = observacaoDeal_(id).texto; } catch (e) {}
      const motivo = String((d.lost_reason && (d.lost_reason.name || d.lost_reason)) || d.reason_close || d.loss_reason || '').slice(0, 200);
      const r = RETRAB_COLS.map(() => '');
      Object.assign(r, { [RC['ID']]: 'PR-' + id, [RC['Entrou na fila em']]: quando, [RC['Livre a partir de']]: retrabMaisMeses_(quando, cfg.esperaMeses1),
        [RC['Situação']]: tel ? RETRAB_SITUACOES.fila : RETRAB_SITUACOES.semTel, [RC['Perdas']]: 1, [RC['Nome']]: nome, [RC['Tipo']]: L && L.pj ? 'PJ' : (/\bPJ\b/.test(String(d.title)) ? 'PJ' : 'PF'),
        [RC['Telefone']]: tel, [RC['E-mail']]: L ? L.email : '', [RC['Cidade']]: L ? L.cidade : '', [RC['Produto']]: 'Saúde', [RC['Origem']]: origem,
        [RC['Detalhe da origem']]: String(d.title || '').slice(0, 200), [RC['Sistema de origem']]: 'PipeRun', [RC['Primeiro registro']]: (L && L.recebido) || retrabDataDeal_(d, ['created_at']) || '',
        [RC['Última atividade']]: quando, [RC['Data da perda']]: quando, [RC['Motivo da perda']]: motivo, [RC['Status original']]: 'Perdido',
        [RC['Já atendido por']]: retrabAddAtendido_(depoisTroca ? String(tr[2] || '') : '', nomeVendedora_(dono) || dono), [RC['Histórico']]: [hist, L && L.obs ? 'Obs planilha: ' + L.obs : ''].filter(Boolean).join(' || ').slice(0, 3000),
        [RC['Link original']]: 'https://app.pipe.run/v2/pipeline/deal/' + id, [RC['Valor (R$)']]: valorDeal_(d) || '' });
      if (retrabAchar_(emAt, r) >= 0) { visto(id, 'cliente em abordagem ativa agora'); return; }   // o card ativo dele é que conta
      const i = retrabAchar_(ix, r);
      if (i >= 0) {                                          // cliente que já estava na fila (ex.: base antiga) perdeu de novo → fim da fila, 6 meses
        const o = rows[i];
        if (o[RC['Situação']] === RETRAB_SITUACOES.black) { visto(id, 'blacklist'); return; }
        // perda nova de verdade (cliente voltou e foi perdido de novo, mais de 30 dias depois da perda anterior) = 6 meses; mesma perda (base de 04/11) = 4 meses
        const antes = retrabData_(o[RC['Data da perda']]), novaPerda = !depoisTroca && !!(antes && quando.getTime() - antes.getTime() > 30 * 86400000);   // depois da troca de equipe = regra padrão (4 meses)
        if (novaPerda) o[RC['Perdas']] = (Number(o[RC['Perdas']]) || 1) + 1;
        o[RC['Data da perda']] = quando; o[RC['Entrou na fila em']] = quando; o[RC['Última atividade']] = quando;
        o[RC['Livre a partir de']] = retrabMaisMeses_(quando, !depoisTroca && (novaPerda || Number(o[RC['Perdas']]) > 1) ? cfg.esperaMesesDepois : cfg.esperaMeses1);
        o[RC['Já atendido por']] = retrabAddAtendido_(retrabAddAtendido_(o[RC['Já atendido por']], depoisTroca ? String(tr[2] || '') : ''), nomeVendedora_(dono) || dono);
        if (motivo) o[RC['Motivo da perda']] = motivo;
        o[RC['Histórico']] = (r[RC['Histórico']] + ' || ' + String(o[RC['Histórico']] || '')).slice(0, 5000);
        o[RC['Situação']] = retrabEsgotado_(o[RC['Já atendido por']]) ? RETRAB_SITUACOES.esgotado : (o[RC['Telefone']] || tel ? RETRAB_SITUACOES.fila : RETRAB_SITUACOES.semTel);
        if (!o[RC['Telefone']] && tel) o[RC['Telefone']] = tel;
        ix['id:PR-' + id] = i; movidos[i] = 1; visto(id, 'cliente já estava na fila'); st.voltaram++;
      } else {
        rows.push(r); const j = rows.length - 1; Object.keys(retrabIndice_([r])).forEach(k => { if (ix[k] == null) ix[k] = j; });
        novos.push(j); visto(id, 'novo na fila'); st.novos++; novosLinhas++;
      }
    });
    st.pag++;
    if (st.pag > 80) { st.p++; st.pag = 1; }
  }
  retrabGravarMudancas_(sh, rows, mexidos, movidos, novos);
  Object.keys(envMud).map(Number).forEach(k => envAba.getRange(k + 2, 1, 1, RETRAB_ENV_COLS.length).setValues([env[k]]));
  if (vistosNovos.length) { const ini = vAba.getLastRow() + 1; garantirLinhas_(vAba, ini + vistosNovos.length - 1); vAba.getRange(ini, 1, vistosNovos.length, 3).setValues(vistosNovos); }
  if (st.p >= pipes.length) { props.setProperty('RETRAB_PERDIDOS_DIA', hoje); props.setProperty('RETRAB_PERDIDOS_RESUMO', `${Utilities.formatDate(new Date(), CFG.TZ, 'dd/MM HH:mm')}: ${st.novos} perdido(s) novo(s) na fila · ${st.voltaram} voltaram para o fim da fila · ${st.ganhos} abordagem(ns) ativa(s) convertida(s)`); props.deleteProperty('RETRAB_PERDIDOS_ESTADO'); }
  else props.setProperty('RETRAB_PERDIDOS_ESTADO', JSON.stringify(st));
  return st;
}

// ---------- envio diário: card no PipeRun para quem ainda não atendeu ----------
// v178 (Kalyl 13/11 21h28): FILA FECHADA trava TUDO (lead novo, retrabalho e troca de equipe). No plantão (FILA_PRIORIDADE com "so"),
// retrabalho e troca vão SÓ para as plantonistas (sem a Gileade), inclusive sábado e domingo, das 9h às 17h59 — 1 envio por dia.
function retrabPermitidos_(agora) {
  const t = (agora || new Date()).getTime(), fora = foraDaFila_(t), p = prioridadeDe_(t), gil = CFG.VENDEDORAS_GILEADE || [];
  const plantao = p && p.so ? p.so.filter(v => gil.indexOf(v) < 0) : null;
  const ok = v => fora.indexOf(v) < 0 && (!plantao || plantao.indexOf(v) >= 0);
  const hora = Number(Utilities.formatDate(new Date(t), CFG.TZ, 'HH'));
  const podeHoje = plantao ? hora < 18 : retrabDiaUtil_(new Date(t));
  return { ok, plantao, podeHoje, fora };
}
function retrabDiaUtil_(d) { const w = Number(Utilities.formatDate(d, CFG.TZ, 'u')); return w >= 1 && w <= 5; }
/** v194: ordem de envio da fila — origens de CFG.RETRABALHO_PRIORIDADE_ORIGENS primeiro (na ordem da lista), depois o resto; dentro de cada grupo, a ordem da fila (mais antigo primeiro). */
function retrabOrdemEnvio_(rows) {
  const prio = (CFG.RETRABALHO_PRIORIDADE_ORIGENS || []).map(o => semAcento_(o)), pOrd = r => { const k = prio.indexOf(semAcento_(String(r[RC['Origem']] || ''))); return k < 0 ? prio.length : k; };
  return rows.map((r, k) => k).sort((a, b) => pOrd(rows[a]) - pOrd(rows[b]) || a - b);
}
function retrabDistribuir_(props, segMax, forcar, extra) {   // v198: extra = { vendedor: N } → remessa EXTRA agora (além da cota do dia), pedida pelo menu
  cardsPorTel_.__c = null;   // v172
  const agora = new Date(), hoje = Utilities.formatDate(agora, CFG.TZ, 'yyyy-MM-dd');
  const RP = retrabPermitidos_(agora);   // v178
  if (!forcar && (!RP.podeHoje || Number(Utilities.formatDate(agora, CFG.TZ, 'H')) < retrabCfg_().horaEnvio)) return null;
  if (!extra && retrabCfg_().envioLigado !== true) return null;     // só envia quando o Kalyl mandar ligar (CFG.RETRABALHO.envioLigado)
  if (!extra && props.getProperty('RETRAB_ENVIO_DIA') === hoje) return null;
  let hj = null; try { hj = JSON.parse(props.getProperty('RETRAB_HOJE') || 'null'); } catch (e) {}
  if (!hj || hj.dia !== hoje) hj = { dia: hoje, por: {}, erros: 0 };
  const qtd = extra ? {} : retrabQuantidades_(); if (extra) Object.keys(extra).forEach(v => { qtd[v] = (hj.por[v] || 0) + (Number(extra[v]) || 0); });
  if (!Object.keys(qtd).some(v => qtd[v] > 0)) return null;
  const antes = extra ? Object.assign({}, hj.por) : null;
  let mapaV = {}; try { mapaV = JSON.parse(props.getProperty('PIPERUN_VENDEDORAS') || '{}'); } catch (e) {}
  const t0 = Date.now(), sh = retrabFila_(false); if (!sh) return null;
  const rows = retrabLer_(sh), bl = retrabBlacklist_();
  // cliente com card ABERTO agora no CRM (projeto Hapvida) não recebe retrabalho
  const abertos = {}; try { const foto = {}; lerFotoFunil_().forEach(f => { foto[String(f[0])] = f; }); const pl = leadsDaPlanilha_(), reg = SpreadsheetApp.getActive().getSheetByName(CFG.ABA_REG);
    if (reg) lerRegistros_(reg).forEach(r => { const f = foto[String(r[7])]; if (f && String(f[6]) === 'Aberta' && pl[String(r[0])]) { const k = retrabTelKey_(pl[String(r[0])].tel); if (k) abertos[k] = 1; } }); } catch (e) {}
  const vends = Object.keys(qtd).filter(v => qtd[v] > 0 && mapaV[v] && retrabPool_().indexOf(v) >= 0 && RP.ok(v));   // v178: fila fechada / fora do plantão não recebe
  const falta = v => qtd[v] - (hj.por[v] || 0);
  const origemId = retrabOrigemId_(props);
  const mexidos = {}, removidos = {}, envNovos = [];
  // v194 (Kalyl 18/11): origens PRIORITÁRIAS saem primeiro (na ordem da lista); dentro de cada grupo continua do mais antigo para o mais novo
  for (const i of retrabOrdemEnvio_(rows)) {
    if ((Date.now() - t0) / 1000 > (segMax || 150)) break;
    const precisa = vends.filter(v => falta(v) > 0); if (!precisa.length) break;
    const r = rows[i];
    if (r[RC['Situação']] !== RETRAB_SITUACOES.fila) continue;
    const livre = retrabData_(r[RC['Livre a partir de']]); if (!livre || livre > agora) continue;
    if (retrabNaBlacklist_(bl, r)) { r[RC['Situação']] = RETRAB_SITUACOES.black; mexidos[i] = 1; continue; }
    if (retrabTels_(r).some(k => abertos[k])) continue;
    const CTa = cardsPorTel_.__c || (cardsPorTel_.__c = cardsPorTel_()), csA = [].concat.apply([], retrabTels_(r).map(k => CTa[telChave_(k)] || []));
    if (csA.some(x => x.aberto)) continue;   // v172: card aberto no CRM com esse telefone (qualquer origem) = em atendimento
    if (retrabEsgotado_(r[RC['Já atendido por']])) { r[RC['Situação']] = RETRAB_SITUACOES.esgotado; mexidos[i] = 1; continue; }
    const cand = precisa.filter(v => !retrabJaAtendeu_(r[RC['Já atendido por']], v) && !csA.some(x => semAcento_(x.dono) === semAcento_(v))).sort((a, b) => (hj.por[a] || 0) - (hj.por[b] || 0) || vends.indexOf(a) - vends.indexOf(b));
    if (!cand.length) continue;
    const v = cand[0];
    try {
      const dealId = retrabCriarCard_(props, r, v, mapaV[v], origemId);
      const quando = new Date();
      r[RC['Situação']] = RETRAB_SITUACOES.enviado; r[RC['Último envio']] = quando; r[RC['Enviado para']] = v; r[RC['Card PipeRun']] = String(dealId);
      r[RC['Já atendido por']] = retrabAddAtendido_(r[RC['Já atendido por']], v);
      hj.por[v] = (hj.por[v] || 0) + 1; removidos[i] = 1;     // sai da fila → "Em atendimento"
      envNovos.push([quando, String(dealId), v, 'Em atendimento', quando].concat(r));
    } catch (e) { hj.erros++; Logger.log('Retrabalho card: ' + e); if (hj.erros >= 5) break; }
  }
  if (envNovos.length) { const a = retrabAbaEnviados_(), ini = a.getLastRow() + 1; garantirLinhas_(a, ini + envNovos.length - 1); a.getRange(ini, 1, envNovos.length, RETRAB_ENV_COLS.length).setValues(envNovos); }
  retrabGravarMudancas_(sh, rows, mexidos, {}, [], removidos);
  const completo = vends.every(v => falta(v) <= 0) || !vends.length;
  // terminou a fila de livres ou atingiu as quantidades → não tenta mais hoje
  const passou = rows.length === 0 || (Date.now() - t0) / 1000 <= (segMax || 150);
  if (!extra && (completo || passou)) props.setProperty('RETRAB_ENVIO_DIA', hoje);
  if (extra) hj.extra = Object.keys(extra).reduce((o, v) => { o[v] = (hj.por[v] || 0) - (antes[v] || 0); return o; }, {});
  props.setProperty('RETRAB_HOJE', JSON.stringify(hj));
  try { retrabAtualizarControle_(rows.filter((x, i) => !removidos[i]), hj); } catch (e) { Logger.log('Retrabalho controle: ' + e); }
  return hj;
}
function retrabCriarCard_(props, r, vend, dono, origemId) {
  const corpo = { name: String(r[RC['Nome']] || 'Lead') };
  if (r[RC['Telefone']]) corpo.contactPhones = [String(r[RC['Telefone']])];
  if (/@/.test(String(r[RC['E-mail']] || ''))) corpo.contactEmails = [String(r[RC['E-mail']]).trim()];
  const pessoa = prId_(pr_('post', '/persons', corpo)); if (!pessoa) throw new Error('PipeRun não devolveu a pessoa');
  const fu = funilUnidade_(props, unidadeDe_(vend));
  const deal = { pipeline_id: fu.pipeline || Number(props.getProperty('PIPERUN_PIPELINE')), stage_id: fu.stage || Number(props.getProperty('PIPERUN_STAGE')), person_id: Number(pessoa),
    owner_id: Number(dono.id), title: `ATIVA | ${String(r[RC['Origem']] || 'Base').toUpperCase()} | ${r[RC['Nome']] || 'Lead'} | ${r[RC['Telefone']] || r[RC['ID']]}`, reference: 'ativa-' + r[RC['ID']] + '-' + (Number(r[RC['Perdas']]) || 1) };
  if (origemId) deal.origin_id = origemId;
  const dealId = prId_(pr_('post', '/deals', deal)); if (!dealId) throw new Error('PipeRun não devolveu o card');
  const f = c => esc_(r[RC[c]] instanceof Date ? Utilities.formatDate(r[RC[c]], CFG.TZ, 'dd/MM/yyyy') : r[RC[c]]);
  const linhas = [['Origem', f('Origem') + (r[RC['Detalhe da origem']] ? ' · ' + f('Detalhe da origem') : '')], ['Produto', f('Produto')], ['Tipo', f('Tipo')], ['CPF', f('CPF')], ['CNPJ', f('CNPJ')],
    ['Telefone', f('Telefone')], ['Outros telefones', f('Outros telefones')], ['E-mail', f('E-mail')], ['Cidade/UF', [f('Cidade'), f('UF')].filter(Boolean).join('/')], ['Vidas', f('Vidas')],
    ['Primeiro registro', f('Primeiro registro')], ['Perdido em', f('Data da perda')], ['Motivo da perda', f('Motivo da perda')], ['Vezes que já foi perdido', f('Perdas')],
    ['Já atendido por', f('Já atendido por')], ['Valor anterior', f('Valor (R$)')], ['Link original', f('Link original')]].filter(x => String(x[1] || '').trim());
  try { pr_('post', '/notes', { deal_id: Number(dealId), text: `<b>📞 ABORDAGEM ATIVA</b> — este cliente não está esperando contato: é você que vai procurá-lo. Ele já foi atendido antes e não fechou; use o histórico abaixo para uma abordagem nova, sem repetir o que já foi feito.<br><br>` +
    linhas.map(x => `<b>${x[0]}:</b> ${x[1]}`).join('<br>') + (r[RC['Histórico']] ? `<br><br><b>Histórico:</b> ${esc_(String(r[RC['Histórico']]).slice(0, 3000))}` : '') }); } catch (e) { Logger.log('Nota retrabalho: ' + e); }
  return dealId;
}
function retrabAtualizarControle_(rows, hj) {
  const aba = retrabAbaControle_(), n = aba.getLastRow(); if (n < 6) return;
  const agora = new Date(), nomes = aba.getRange(6, 1, n - 5, 1).getValues().map(x => String(x[0]));
  const livres = {}, total = {}, ultimo = {}; nomes.forEach(v => { livres[v] = 0; total[v] = 0; ultimo[v] = ''; });
  let naFila = 0, livreHoje = 0, esperando = 0, enviados = 0, esg = 0, blk = 0;
  let env = []; try { env = retrabLerEnviados_(retrabAbaEnviados_()); } catch (e) {}
  let emAtend = 0, conv = 0;
  env.forEach(e => { const v = String(e[2] || ''); if (e[3] === 'Em atendimento') emAtend++; if (e[3] === 'Convertido') conv++; if (v && total[v] != null) { total[v]++; const d = retrabData_(e[0]); if (d && (!ultimo[v] || d > ultimo[v])) ultimo[v] = d; } });
  rows.forEach(r => {
    const s = r[RC['Situação']], l = retrabData_(r[RC['Livre a partir de']]);
    if (s === RETRAB_SITUACOES.fila) { naFila++; if (l && l <= agora) { livreHoje++; nomes.forEach(v => { if (!retrabJaAtendeu_(r[RC['Já atendido por']], v)) livres[v]++; }); } else esperando++; }
    else if (s === RETRAB_SITUACOES.esgotado) esg++; else if (s === RETRAB_SITUACOES.black) blk++;
  });
  enviados = emAtend;
  aba.getRange(6, 4, nomes.length, 4).setValues(nomes.map(v => [hj && hj.por[v] || 0, livres[v], total[v], ultimo[v] || '']));
  let url = ''; try { url = retrabPlanilha_(false).getUrl(); } catch (e) {}
  aba.getRange(2, 1, 2, 1).setValues([[`Fila: ${rows.length} lead(s) · ${naFila} na fila (${livreHoje} livres hoje, ${esperando} cumprindo o prazo de 4/6 meses) · ${enviados} em abordagem ativa agora · ${conv} convertidos · ${esg} esgotados · ${blk} na blacklist · atualizado ${Utilities.formatDate(agora, CFG.TZ, 'dd/MM HH:mm')}`],
    [url ? 'Planilha da fila (do mais antigo para o mais novo): ' + url : '']]);
}
function retrabResumo_() {
  const p = PropertiesService.getScriptProperties();
  if (!p.getProperty('RETRAB_PLANILHA')) return 'ainda sem base (menu: Retrabalho: importar base)';
  let imp = ''; try { const s = JSON.parse(p.getProperty('RETRAB_IMPORT') || 'null'); if (s) imp = s.fim ? `última importação: ${s.novos} novos, ${s.juntados} juntados` : `importando: ${s.linha} linhas lidas`; } catch (e) {}
  let hj = ''; try { const h = JSON.parse(p.getProperty('RETRAB_HOJE') || 'null'); if (h) hj = `envio ${h.dia}: ` + (Object.keys(h.por).map(v => v.split(' ')[0] + ' ' + h.por[v]).join(', ') || 'nenhum'); } catch (e) {}
  return [imp, p.getProperty('RETRAB_LIMPA_HAP_RESUMO') || '', p.getProperty('RETRAB_PERDIDOS_RESUMO') || '', hj].filter(Boolean).join(' · ');
}
function retrabEnviarAgoraMenu() {
  const props = PropertiesService.getScriptProperties(); props.deleteProperty('RETRAB_ENVIO_DIA');
  if (retrabCfg_().envioLigado !== true) return SpreadsheetApp.getUi().alert('O envio da abordagem ativa ainda está DESLIGADO (fica pronto, esperando o Kalyl mandar ligar).');
  const hj = retrabDistribuir_(props, 250, true);
  SpreadsheetApp.getUi().alert(hj ? '✅ Retrabalho de hoje: ' + (Object.keys(hj.por).map(v => `${v.split(' ')[0]} ${hj.por[v]}`).join(', ') || 'nenhum lead livre para quem está com quantidade > 0') : 'Nada a enviar: defina a quantidade por dia na aba "Retrabalho" (coluna C).');
}
function retrabAbasMenu() { retrabPlanilha_('menu'); retrabAbaControle_(); retrabAbaBlacklist_(); let u = ''; try { u = retrabPlanilha_(false).getUrl(); } catch (e) {} SpreadsheetApp.getUi().alert('Prontas: abas "Retrabalho" (quantos por dia) e "Blacklist" aqui, e a planilha da fila: ' + u); }

// ---------- origem: todo lead que entrou pela automação (Planium) é HAPVIDA ----------
function origemHapvidaAbas_() {
  abasMes_().forEach(aba => {
    let m = mapaColunas_(aba); const n = aba.getLastRow();
    if (!m['Origem']) { const col = m._larg + 1; if (col > aba.getMaxColumns()) aba.insertColumnsAfter(aba.getMaxColumns(), col - aba.getMaxColumns()); aba.getRange(1, col).setValue('Origem').setFontWeight('bold').setBackground('#1F3864').setFontColor('#FFFFFF'); m = mapaColunas_(aba);
      try { const f = aba.getFilter(); if (f) { f.remove(); aba.getRange(1, 1, aba.getMaxRows(), col).createFilter(); } } catch (e) {} }
    if (n < 2) return;
    const ids = aba.getRange(2, m['ID'], n - 1, 1).getValues(), og = aba.getRange(2, m['Origem'], n - 1, 1).getValues();
    let mud = false; ids.forEach((x, i) => { if (x[0] !== '' && !og[i][0]) { og[i][0] = 'Hapvida'; mud = true; } });
    if (mud) aba.getRange(2, m['Origem'], n - 1, 1).setValues(og);
  });
}
/** Roda dentro do rodar(): origem Hapvida (1x/h), perdidos → fila (1x/dia), importação em andamento, envio diário. */
/** v130 (1x): a base de 09/11 subiu com os leads da Hapvida — tira da fila (eles entram pelo caminho automático). */
function retrabLimparHapvidaBase_(props) {
  if (props.getProperty('RETRAB_LIMPA_HAP_V1') === 'ok' || !props.getProperty('RETRAB_PLANILHA')) return null;
  const sh = retrabFila_(false); if (!sh) return null;
  const rows = retrabLer_(sh), fica = rows.filter(r => !(/hapvida/i.test(String(r[RC['Origem']] || '')) && !/^PR-/.test(String(r[RC['ID']]))));
  if (fica.length !== rows.length) retrabGravarTudo_(sh, fica);
  props.setProperty('RETRAB_LIMPA_HAP_V1', 'ok'); props.setProperty('RETRAB_LIMPA_HAP_RESUMO', `${Utilities.formatDate(new Date(), CFG.TZ, 'dd/MM HH:mm')}: ${rows.length - fica.length} lead(s) da Hapvida tirados da fila`);
  return rows.length - fica.length;
}
function retrabRodada_(props, t0) {
  try { retrabLimparHapvidaBase_(props); } catch (e) { Logger.log('Limpar Hapvida da fila: ' + e); }
  try { if (Date.now() - Number(props.getProperty('ORIGEM_HAPVIDA_TS') || 0) > 3600000) { origemHapvidaAbas_(); props.setProperty('ORIGEM_HAPVIDA_TS', String(Date.now())); } } catch (e) { Logger.log('Origem Hapvida: ' + e); }
  if (!props.getProperty('PIPERUN_TOKEN')) return;
  try { const s = JSON.parse(props.getProperty('RETRAB_IMPORT') || 'null'); if (s && !s.fim && Date.now() - t0 < 120000) retrabImportar_(props, 120); } catch (e) { Logger.log('Retrabalho importar: ' + e); }
  try { if (!cotaEsgotada_(props) && Number(Utilities.formatDate(new Date(), CFG.TZ, 'H')) >= 6 && Date.now() - t0 < 180000) retrabPerdidos_(props, 90); } catch (e) { Logger.log('Retrabalho perdidos: ' + e); }
  try { if (props.getProperty('RETRAB_PLANILHA') && Date.now() - t0 < 200000) retrabDistribuir_(props, 90); } catch (e) { Logger.log('Retrabalho envio: ' + e); }
  try { if (Date.now() - t0 < 200000) trocaDistribuir_(props, 60, false, true); } catch (e) { Logger.log('Retrabalho Hapvida Gileade: ' + e); }   // v188
  try { if (Date.now() - t0 < 210000) trocaDistribuir_(props, 90); } catch (e) { Logger.log('Troca de equipe: ' + e); }
}

// ===================== v128: TROCA DE EQUIPE (perdidos da Hapvida) =====================
/*
 * Pedido do Kalyl (09/11): todo lead da HAPVIDA dado como perdido ganha UMA nova chance com a OUTRA equipe, antes da fila de retrabalho:
 *   perdido por Mogi → Consolação · perdido pela Consolação → Mogi · perdido pela Gileade → Mogi ou Consolação.
 *   Troca a equipe E o vendedor. Para o vendedor parecer LEAD NOVO (abordagem com mais ímpeto): cria um CARD NOVO (pessoa nova, sem histórico,
 *   ficha sem a data antiga, abordagem inicial de lead novo). O card antigo continua perdido onde estava (conta para quem perdeu).
 *   TORNEIRA: só abre quando o Kalyl mandar (CFG.RETRABALHO.trocaLigada) e na quantidade por dia de cada vendedor (aba Retrabalho, coluna H).
 *   Se for perdido de novo depois da troca → fila de retrabalho, regra padrão de 4 meses.
 *   Fora da troca: Ponto de atenção (cliente já fechou com outro), proposta já implantada na Hapvida, blacklist.
 */
const ABA_TROCA = '_troca_equipe';
function trocaAba_() { const a = abaOculta_(ABA_TROCA, ['Oportunidade', 'Lead', 'Perdido por', 'Equipe de origem', 'Foi para', 'Equipe nova', 'Trocado em', 'Resultado', 'Card novo', 'ID do lead', 'Vendedora do lead (antes)']);
  if (a.getMaxColumns() < 11) a.insertColumnsAfter(a.getMaxColumns(), 11 - a.getMaxColumns()); return a; }
/** v128: para o desempenho do Projeto Hapvida NÃO inflar: o lead trocado continua sendo lead de quem recebeu primeiro; o card novo não conta como card recebido. */
function trocaMapas_() {
  const out = { leadOrig: {}, cardNovo: {} };
  try { const a = SpreadsheetApp.getActive().getSheetByName(ABA_TROCA); if (!a || a.getLastRow() < 2) return out;
    a.getRange(2, 1, a.getLastRow() - 1, 11).getValues().forEach(r => { if (String(r[7]) !== 'trocado') return; if (r[8] !== '' && r[8] != null) out.cardNovo[String(r[8])] = String(r[2] || ''); if (r[9] !== '' && r[9] != null && !out.leadOrig[String(r[9])]) out.leadOrig[String(r[9])] = String(r[10] || r[2] || ''); }); } catch (e) {}
  return out;
}
/** Trocas feitas: pelo card antigo e pelo card novo (r[8]). */
function trocaFeitos_() { const a = SpreadsheetApp.getActive().getSheetByName(ABA_TROCA), n = a ? a.getLastRow() : 0, m = {}; if (n > 1) a.getRange(2, 1, n - 1, 11).getValues().forEach(r => { if (r[0] !== '') m[String(r[0])] = r; if (r[8] !== '' && r[8] != null) m[String(r[8])] = r; }); return m; }
/** Equipes que recebem o perdido de uma equipe. */
function trocaDestino_(u) {
  const nome = u ? u.nome : '';
  if (nome === 'Mogi') return ['VENDEDORAS_CONSOLACAO'];
  if (nome === 'Consolação') return ['VENDEDORAS_MOGI'];
  return ['VENDEDORAS_MOGI', 'VENDEDORAS_CONSOLACAO'];             // Gileade (e qualquer outra) → as duas
}
/** Perdidos da Hapvida esperando a troca (do mais antigo para o mais novo). */
/** v172: cards do CRM por telefone (do título do card): { telKey: [{ id, dono, aberto }] } — para nunca mandar para retrabalho quem já está em atendimento
 *  e nunca devolver o cliente para quem já atendeu. */
function cardsPorTel_() {
  const m = {}; cardsPorTel_.__ids = {}; lerFotoFunil_().forEach(f => { cardsPorTel_.__ids[String(f[0])] = 1; const t = String(f[1] || '').match(/\((\d{2})\)\s*(\d{4,5})-?(\d{4})/); if (!t) return; const k = telChave_(t[1] + t[2] + t[3]); if (!k) return;
    (m[k] = m[k] || []).push({ id: String(f[0]), dono: nomeVendedora_(String(f[4] || '')) || String(f[4] || ''), aberto: String(f[6]) === 'Aberta' && !/perdid/.test(semAcento_(f[3])) }); });
  return m;
}
function trocaPendentes_(op) {   // v188: op = { semEspera, maisRecentes } (fila da Gileade)
  op = op || {};
  const foto = lerFotoFunil_(), feitos = trocaFeitos_();
  const reg = SpreadsheetApp.getActive().getSheetByName(CFG.ABA_REG), leadDoDeal = {};
  if (reg) lerRegistros_(reg).forEach(r => { if (r[7] && r[3] === 'Verdadeiro') leadDoDeal[String(r[7])] = String(r[0]); });
  const pa = {}; try { const a = SpreadsheetApp.getActive().getSheetByName(ABA_PA); if (a && a.getLastRow() > 1) a.getRange(2, 1, a.getLastRow() - 1, 1).getValues().forEach(x => { pa[String(x[0])] = 1; }); } catch (e) {}
  const impl = {}; try { const a = SpreadsheetApp.getActive().getSheetByName('_implantacao'); if (a && a.getLastRow() > 1) a.getRange(2, 1, a.getLastRow() - 1, 8).getValues().forEach(x => { if (x[7]) impl[String(x[7])] = 1; }); } catch (e) {}
  const F = hapFechados_(), pl = leadsDaPlanilha_();   // v140: lead já fechado/em andamento na Hapvida (ASI) NÃO vai para retrabalho
  const fechado = f => { const id = String(f[0]), L = pl[leadDoDeal[id]] || {}; return F.porDeal[id] != null || F.porTel[telChave_(L.tel || L.telFmt)] != null; };
  // v173 (pedido do Kalyl 13/11): o lead só é retrabalhado quando completar CFG.TROCA_DIAS_MIN (40) dias na lista de retrabalho (desde que foi perdido)
  const naLista = {}; try { const v = SpreadsheetApp.getActive().getSheetByName(ABA_RETRAB_VISTOS); if (v && v.getLastRow() > 1) v.getRange(2, 1, v.getLastRow() - 1, 2).getValues().forEach(x => { const d = retrabData_(x[1]); if (x[0] !== '' && d && (!naLista[String(x[0])] || d < naLista[String(x[0])])) naLista[String(x[0])] = d; }); } catch (e) {}
  const lista = foto.filter(f => String(f[6]) === 'Perdida' && !/outra\s*promotoria/.test(semAcento_(String(f[3] || ''))) && leadDoDeal[String(f[0])] && !feitos[String(f[0])] && !pa[String(f[0])] && !impl[String(f[0])] && !ehPontoAtencao_(f[3]) && !fechado(f))
    .map(f => { const dp = retrabData_(f[8]), dl = naLista[String(f[0])], desde = [dp, dl].filter(Boolean).sort((a, b) => a - b)[0] || new Date();
      return { id: String(f[0]), lead: leadDoDeal[String(f[0])], titulo: String(f[1] || ''), dono: nomeVendedora_(String(f[4] || '')) || String(f[4] || ''), desde, liberaEm: new Date(desde.getTime() + (CFG.TROCA_DIAS_MIN != null ? CFG.TROCA_DIAS_MIN : 40) * 86400000) }; })
    .sort((a, b) => a.desde - b.desde || Number(a.id) - Number(b.id));
  if (op.maisRecentes) lista.reverse();
  if (op.semEspera) return lista;
  trocaPendentes_.__aguardando = lista.filter(x => x.liberaEm > new Date()).length;
  return lista.filter(x => x.liberaEm <= new Date());
}
function trocaResumo_() {
  try {
    const p = trocaPendentes_(), por = {}; p.forEach(x => { const u = (unidadeDe_(x.dono) || {}).nome || '?'; por[u] = (por[u] || 0) + 1; });
    const n = Object.keys(trocaMapas_().cardNovo).length;   // v138: 1 por troca (antes contava o card antigo e o novo)
    return `${retrabCfg_().trocaLigada === true ? 'FILA ABERTA (Hapvida)' : 'FILA FECHADA (Hapvida)'} · ${p.length} perdido(s) da Hapvida LIBERADOS para troca — já completaram ${CFG.TROCA_DIAS_MIN || 40} dias na lista (` + Object.keys(por).map(k => `${k} ${por[k]}`).join(', ') + `) · ${trocaPendentes_.__aguardando || 0} ainda aguardando os ${CFG.TROCA_DIAS_MIN || 40} dias · ${n} já trocado(s)`;
  } catch (e) { return 'erro: ' + e.message; }
}
// ===================== v189: RETRABALHO POR VENDEDOR (Kalyl 17/11) =====================
// Cada vendedor(a) tem 2 quantidades por dia: retrabalho da Hapvida (perdidos do projeto) e retrabalho carteira ativa (não Hapvida). 0 = fechado para ele(a).
// Guardado em RETRAB_VEND (Script Properties). Os menus "ABRIR/FECHAR fila … para todos" continuam e gravam aqui.
function retrabVend_() { try { const o = JSON.parse(PropertiesService.getScriptProperties().getProperty('RETRAB_VEND') || 'null'); if (!o || typeof o !== 'object') return null;
  Object.keys(o).forEach(v => { o[v] = { hap: Math.max(0, Math.floor(Number((o[v] || {}).hap) || 0)), ativa: Math.max(0, Math.floor(Number((o[v] || {}).ativa) || 0)) }; }); return o; } catch (e) { return null; } }
function retrabVendGravar_(V) {
  const props = PropertiesService.getScriptProperties(); props.setProperty('RETRAB_VEND', JSON.stringify(V));
  try { const aba = retrabAbaControle_(), n = aba.getLastRow(); if (n >= 6) { const nomes = aba.getRange(6, 1, n - 5, 1).getValues().map(x => String(x[0])); aba.getRange(6, 3, nomes.length, 1).setValues(nomes.map(v => [(V[v] || {}).ativa || 0])); aba.getRange(6, 8, nomes.length, 1).setValues(nomes.map(v => [(V[v] || {}).hap || 0])); } } catch (e) {}
  try { gravarStatus_(); } catch (e) {}
}
/** 1ª vez: parte do que está valendo hoje (filas abertas para todos + Guilherme). */
function retrabVendSemente_() {
  const V = {}, c = retrabCfg_(), ativa = c.envioLigado ? retrabQuantidades_() : {}, hap = c.trocaLigada ? trocaQuantidades_() : {}, G = trocaGileadeCfg_();
  retrabPool_().forEach(v => { V[v] = { hap: hap[v] || (G.ligado && (G.vendedores || []).indexOf(v) >= 0 ? (G.qtd || {})[v] || 0 : 0), ativa: ativa[v] || 0 }; });
  return V;
}
/** Diálogo do menu: tabela com cada vendedor(a) e as 2 quantidades. */
function retrabPorVendedorMenu() {
  const V = retrabVend_() || retrabVendSemente_(), gil = CFG.VENDEDORAS_GILEADE || [];
  const linhas = retrabPool_().map(v => ({ v, eq: (unidadeDe_(v) || {}).nome || (gil.indexOf(v) >= 0 ? 'Gileade' : ''), hap: (V[v] || {}).hap || 0, ativa: (V[v] || {}).ativa || 0 }));
  const h = `<style>body{font-family:Arial,sans-serif;font-size:13px;margin:8px;color:#1E1A17}table{border-collapse:collapse;width:100%}th,td{padding:6px 8px;border-bottom:1px solid #E8DDD2;text-align:left}th{background:#1E1A17;color:#fff;font-size:12px}
input{width:70px;padding:5px;font-size:14px;border:1px solid #CBB5A3;border-radius:6px;text-align:center}.t{background:#FFE3CC}.eq{color:#6E625A;font-size:12px}button{padding:9px 16px;border:0;border-radius:8px;font-weight:bold;cursor:pointer;margin-right:6px}
.ok{background:#FF811B;color:#fff}.z{background:#FDE6E2;color:#D93A2B}.a{background:#F4ECE4;color:#1E1A17;padding:5px 9px;font-size:11px}p{color:#4A4038;font-size:12px;line-height:1.45}</style>
<p><b>Leads por dia</b> que cada um recebe de cada fila. <b>0 = fechado</b> para a pessoa. Envio em dia útil a partir das ${retrabCfg_().horaEnvio}h.<br>
Hapvida: perdidos do projeto vão para a OUTRA equipe (Mogi ↔ Consolação; da Gileade → Mogi ou Consolação), do mais antigo, após ${CFG.TROCA_DIAS_MIN != null ? CFG.TROCA_DIAS_MIN : 40} dias · o Guilherme recebe dos perdidos de Mogi e Consolação, do mais recente, sem esperar.</p>
<table><tr><th>Vendedor(a)</th><th>Retrabalho Hapvida<br>por dia</th><th>Retrabalho carteira ativa<br>(não Hapvida) por dia</th></tr>
<tr class="t"><td><b>TODOS</b> <span class="eq">(preenche a coluna)</span></td><td><input id="th" type="number" min="0"> <button class="a" onclick="todos('h')">aplicar</button></td><td><input id="ta" type="number" min="0"> <button class="a" onclick="todos('a')">aplicar</button></td></tr>
${linhas.map((l, i) => `<tr><td>${esc_(l.v)} <span class="eq">${esc_(l.eq)}</span></td><td><input id="h${i}" type="number" min="0" value="${l.hap}"></td><td><input id="a${i}" type="number" min="0" value="${l.ativa}"></td></tr>`).join('')}
</table><p style="margin-top:12px"><button class="ok" onclick="salvar()">Salvar</button><button class="z" onclick="zerar()">Fechar tudo (zerar)</button> <span id="m"></span></p>
<script>var N=${JSON.stringify(linhas.map(l => l.v))};
function todos(c){var x=document.getElementById(c==='h'?'th':'ta').value;for(var i=0;i<N.length;i++)document.getElementById(c+i).value=x;}
function zerar(){for(var i=0;i<N.length;i++){document.getElementById('h'+i).value=0;document.getElementById('a'+i).value=0;}salvar();}
function salvar(){var o={};for(var i=0;i<N.length;i++)o[N[i]]={hap:Number(document.getElementById('h'+i).value)||0,ativa:Number(document.getElementById('a'+i).value)||0};
document.getElementById('m').textContent='salvando…';google.script.run.withSuccessHandler(function(t){document.getElementById('m').textContent=t;}).withFailureHandler(function(e){document.getElementById('m').textContent='erro: '+e.message;}).retrabVendSalvar(o);}</script>`;
  SpreadsheetApp.getUi().showModalDialog(HtmlService.createHtmlOutput(h).setWidth(640).setHeight(Math.min(640, 210 + linhas.length * 42)), '👥 Retrabalho por vendedor');
}
/** v198 (Kalyl 18/11): remessa EXTRA de retrabalho, na hora, para um vendedor (além da quantidade do dia). */
function retrabRemessaMenu() {
  const gil = CFG.VENDEDORAS_GILEADE || [], ops = retrabPool_().map(v => `<option>${esc_(v)}</option>`).join('');
  const h = `<style>body{font-family:Arial,sans-serif;font-size:14px;margin:10px;color:#1E1A17}label{display:block;margin:10px 0 4px;font-weight:bold}select,input{width:100%;padding:8px;font-size:14px;border:1px solid #CBB5A3;border-radius:6px;box-sizing:border-box}
button{margin-top:14px;padding:10px 18px;border:0;border-radius:8px;background:#FF811B;color:#fff;font-weight:bold;cursor:pointer}p{color:#4A4038;font-size:12px;line-height:1.45}#m{margin-top:12px;font-weight:bold}</style>
<label>Vendedor(a)</label><select id="v">${ops}</select>
<label>Fila</label><select id="f"><option value="ativa">Retrabalho carteira ativa (não Hapvida)</option><option value="hap">Retrabalho Hapvida (perdidos do projeto)</option></select>
<label>Quantos leads agora</label><input id="n" type="number" min="1" max="200" value="30">
<button id="b" onclick="go()">Enviar agora</button><div id="m"></div>
<p>Vai na hora, além da quantidade do dia, seguindo as mesmas regras: prioridade de origem, nunca para quem já atendeu, cliente com card aberto e blacklist ficam de fora. Pode mandar quantas remessas quiser.</p>
<script>function go(){var b=document.getElementById('b');b.disabled=true;document.getElementById('m').textContent='enviando… (pode levar 1–3 min)';
google.script.run.withSuccessHandler(function(t){document.getElementById('m').textContent=t;b.disabled=false;}).withFailureHandler(function(e){document.getElementById('m').textContent='erro: '+e.message;b.disabled=false;})
.retrabRemessa(document.getElementById('v').value,document.getElementById('f').value,Number(document.getElementById('n').value)||0);}</script>`;
  SpreadsheetApp.getUi().showModalDialog(HtmlService.createHtmlOutput(h).setWidth(430).setHeight(400), '➕ Remessa extra de retrabalho');
}
/** Chamado pelo diálogo da remessa extra. */
function retrabRemessa(v, fila, n) {
  n = Math.max(0, Math.min(200, Math.floor(Number(n) || 0))); if (!n) return 'Coloque uma quantidade maior que zero.';
  if (retrabPool_().indexOf(v) < 0) return 'Vendedor(a) não encontrado(a).';
  const RP = retrabPermitidos_(new Date()); if (!RP.ok(v)) return `⛔ A fila de ${v.split(' ')[0]} está FECHADA (ou fora do plantão). Abra a fila dela(e) primeiro.`;
  const props = PropertiesService.getScriptProperties(), ex = {}; ex[v] = n; let hj = null;
  if (fila === 'hap') { const gil = (CFG.VENDEDORAS_GILEADE || []).indexOf(v) >= 0; hj = trocaDistribuir_(props, 280, true, gil, ex); }
  else hj = retrabDistribuir_(props, 280, true, ex);
  const foi = hj && hj.extra ? hj.extra[v] || 0 : 0, nome = v.split(' ')[0];
  try { gravarStatus_(); } catch (e) {}
  if (foi >= n) return `✅ ${foi} lead(s) enviados agora para ${nome} (${fila === 'hap' ? 'retrabalho Hapvida' : 'carteira ativa'}).`;
  if (foi > 0) return `⚠️ ${foi} de ${n} enviados para ${nome}. ` + (fila === 'hap' ? 'Não há mais perdidos liberados para ela(e) agora (outras equipes só depois de 40 dias).' : 'Acabaram os leads livres para ela(e) agora ou o tempo da execução — clique de novo para mandar o resto.');
  return `Nenhum lead enviado para ${nome}. ` + (fila === 'hap' ? 'Não há perdidos liberados para ela(e) agora (da outra equipe, depois de 40 dias).' : 'Não há lead livre para ela(e) agora (todos já atendidos por ela(e), com card aberto ou cumprindo o prazo).');
}
/** Chamado pelo diálogo. */
function retrabVendSalvar(o) {
  const pool = retrabPool_(), V = {}; pool.forEach(v => { const x = (o || {})[v] || {}; V[v] = { hap: Math.max(0, Math.min(500, Math.floor(Number(x.hap) || 0))), ativa: Math.max(0, Math.min(500, Math.floor(Number(x.ativa) || 0))) }; });
  const props = PropertiesService.getScriptProperties(), sH = pool.reduce((s, v) => s + V[v].hap, 0), sA = pool.reduce((s, v) => s + V[v].ativa, 0);
  retrabVendGravar_(V);
  props.setProperty('FILA_HAP_LIGADA', sH > 0 ? '1' : '0'); props.setProperty('FILA_ATIVA_LIGADA', sA > 0 ? '1' : '0'); props.setProperty('FILA_HAP_QTD', String(sH)); props.setProperty('FILA_ATIVA_QTD', String(sA));
  props.deleteProperty('TROCA_DIA'); props.deleteProperty('TROCA_DIA_GIL'); props.deleteProperty('RETRAB_ENVIO_DIA');   // mudou → pode enviar hoje de novo (o que já foi hoje conta)
  const ab = c => pool.filter(v => V[v][c] > 0).map(v => v.split(' ')[0] + ' ' + V[v][c]);
  return '✅ Salvo. Hapvida: ' + (ab('hap').join(', ') || 'fechado') + ' · Carteira ativa: ' + (ab('ativa').join(', ') || 'fechado');
}
/** v188: retrabalho da Hapvida do Guilherme — CFG.TROCA_GILEADE + o que o Kalyl definiu no menu (FILA_GIL_LIGADA '1'/'0', FILA_GIL_QTD). */
function trocaGileadeCfg_() {
  const G = Object.assign({}, CFG.TROCA_GILEADE || {}), p = PropertiesService.getScriptProperties();
  const l = p.getProperty('FILA_GIL_LIGADA'); if (l === '1') G.ligado = true; else if (l === '0') G.ligado = false;
  const q = Number(p.getProperty('FILA_GIL_QTD') || 0); if (q > 0) G.porDia = q;
  G.qtd = {}; (G.vendedores || []).forEach(v => { G.qtd[v] = Number(G.porDia) || 0; });
  const V = retrabVend_(); if (V) { G.vendedores = (CFG.VENDEDORAS_GILEADE || []).filter(v => V[v] && V[v].hap > 0); G.qtd = {}; G.vendedores.forEach(v => { G.qtd[v] = V[v].hap; }); G.ligado = G.vendedores.length > 0; G.porDia = G.vendedores.reduce((s, v) => s + G.qtd[v], 0); }   // v189: por vendedor
  return G;
}
function abrirFilaGileadeMenu() {
  const props = PropertiesService.getScriptProperties(), ui = SpreadsheetApp.getUi(), G = trocaGileadeCfg_(), quem = (G.vendedores || []).join(', ');
  const r = ui.prompt('Abrir retrabalho Hapvida do Guilherme', `Quantos leads POR DIA para ${quem}?\n(perdidos do Projeto Hapvida das outras vendedoras, do mais recente para o mais antigo, sem esperar 40 dias)\nAgora: ${G.ligado ? G.porDia + ' por dia (aberta)' : 'fechada'}`, ui.ButtonSet.OK_CANCEL);
  if (r.getSelectedButton() !== ui.Button.OK) return;
  const q = Math.floor(Number(String(r.getResponseText() || '').replace(/\D/g, '')) || 0);
  if (q <= 0) return ui.alert('Coloque um número maior que zero. A fila continua como estava.');
  props.setProperty('FILA_GIL_QTD', String(q)); props.setProperty('FILA_GIL_LIGADA', '1'); props.deleteProperty('TROCA_DIA_GIL');
  ui.alert('✅ RETRABALHO HAPVIDA DO GUILHERME ABERTO', `${q} lead(s) por dia útil para ${quem}, a partir das ${retrabCfg_().horaEnvio}h (se já passou, começa em até 5 min).\nSe ele perder de novo, o lead vai para a fila de retrabalho (abordagem ativa).\nPara mandar na hora: "📤 … enviar agora".`, ui.ButtonSet.OK);
}
function fecharFilaGileadeMenu() {
  PropertiesService.getScriptProperties().setProperty('FILA_GIL_LIGADA', '0');
  SpreadsheetApp.getUi().alert('⛔ RETRABALHO HAPVIDA DO GUILHERME FECHADO', 'Nenhum lead novo dessa fila vai para ele até você abrir de novo. O que já foi enviado continua com ele.', SpreadsheetApp.getUi().ButtonSet.OK);
}
function filaGileadeAgoraMenu() {
  const ui = SpreadsheetApp.getUi(); if (trocaGileadeCfg_().ligado !== true) return ui.alert('O retrabalho Hapvida do Guilherme está FECHADO. Abra primeiro pelo menu.');
  const props = PropertiesService.getScriptProperties(); props.deleteProperty('TROCA_DIA_GIL');
  const hj = trocaDistribuir_(props, 250, true, true);
  ui.alert(hj ? `✅ Retrabalho Hapvida do Guilherme hoje: ${Object.keys(hj.por).map(v => v.split(' ')[0] + ' ' + hj.por[v]).join(', ') || 'nenhum'} de ${trocaGileadeCfg_().porDia}` + (hj.pulados ? ` · ${hj.pulados} pulado(s) (cliente com card aberto/blacklist)` : '') + (hj.erros ? ` · ${hj.erros} erro(s)` : '') : 'Nada enviado agora (fila fechada, fila do Guilherme travada ou sem leads).');
}
function trocaDistribuir_(props, segMax, forcar, gil, extra) {   // v188: gil = fila da Gileade (CFG.TROCA_GILEADE) · v198: extra = { vendedor: N } remessa extra agora
  const agora = new Date(), hoje = Utilities.formatDate(agora, CFG.TZ, 'yyyy-MM-dd'), G = trocaGileadeCfg_(), SUF = gil ? '_GIL' : '';
  if (!extra && (gil ? G.ligado !== true : retrabCfg_().trocaLigada !== true)) return null;
  const RP = retrabPermitidos_(agora);   // v178
  if (!forcar && (!RP.podeHoje || Number(Utilities.formatDate(agora, CFG.TZ, 'H')) < retrabCfg_().horaEnvio)) return null;
  if (!extra && props.getProperty('TROCA_DIA' + SUF) === hoje) return null;
  const aba = gil ? null : retrabAbaControle_(), n = aba ? aba.getLastRow() : 0, qtd = {};
  if (extra) { /* quantidades depois de ler o dia */ } else if (gil) (G.vendedores || []).forEach(v => { qtd[v] = Number((G.qtd || {})[v]) || 0; }); else Object.assign(qtd, trocaQuantidades_());
  if (!extra && !Object.keys(qtd).some(v => qtd[v] > 0)) return null;
  let mapaV = {}; try { mapaV = JSON.parse(props.getProperty('PIPERUN_VENDEDORAS') || '{}'); } catch (e) {}
  let hj = null; try { hj = JSON.parse(props.getProperty('TROCA_HOJE' + SUF) || 'null'); } catch (e) {}
  if (!hj || hj.dia !== hoje) hj = { dia: hoje, por: {}, erros: 0, pulados: 0 };
  const antes = Object.assign({}, hj.por); if (extra) Object.keys(extra).forEach(v => { qtd[v] = (hj.por[v] || 0) + (Number(extra[v]) || 0); });
  const t0 = Date.now(), pend = trocaPendentes_(gil ? { semEspera: G.semEspera === true, maisRecentes: G.maisRecentes !== false } : null), bl = retrabBlacklist_(); trocaPendentes_.__ct = null;
  const pl = leadsDaPlanilha_(), reg = SpreadsheetApp.getActive().getSheetByName(CFG.ABA_REG), regs = lerRegistros_(reg);
  const linhaDeal = {}; regs.forEach((r, i) => { if (r[7]) linhaDeal[String(r[7])] = i; });
  const ondeId = {}; abasMes_().forEach(a => { const m = mapaColunas_(a), k = a.getLastRow(); if (k < 2 || !m['ID'] || !m['Vendedora']) return;
    a.getRange(2, m['ID'], k - 1, 1).getValues().forEach((x, j) => { if (x[0] !== '' && !ondeId[String(x[0])]) ondeId[String(x[0])] = { a, linha: j + 2, col: m['Vendedora'], obs: m['Observações'] }; }); });
  const jor = SpreadsheetApp.getActive().getSheetByName(ABA_JORNADA), jorIdx = {};
  if (jor && jor.getLastRow() > 1) jor.getRange(2, 1, jor.getLastRow() - 1, 1).getValues().forEach((x, k) => { jorIdx[String(x[0])] = k + 2; });
  const etapas = {};
  const novoLead = pipe => { if (!etapas[pipe]) { const ets = prLista_(pr_('get', `/stages?show=200&pipeline_id=${pipe}`)); const e = ets.find(x => semAcento_(x.name) === 'novo lead') || ets.find(x => /novo\s*lead/.test(semAcento_(x.name))) || ets.slice().sort((a, b) => Number(a.order || 0) - Number(b.order || 0))[0]; etapas[pipe] = e ? Number(e.id) : 0; } return etapas[pipe]; };
  const tab = trocaAba_(), novasLinhas = [];
  const falta = v => (qtd[v] || 0) - (hj.por[v] || 0);
  for (const c of pend) {
    if ((Date.now() - t0) / 1000 > (segMax || 150)) break;
    const uOrig = unidadeDe_(c.dono), alvo = [];
    if (gil) (extra ? Object.keys(extra) : (G.vendedores || [])).forEach(v => { if (alvo.indexOf(v) < 0 && RP.ok(v)) alvo.push(v); });   // v188: só o(s) da Gileade
    else trocaDestino_(uOrig).forEach(k => (CFG[k] || []).forEach(v => { if (alvo.indexOf(v) < 0 && RP.ok(v) && (!extra || extra[v] != null)) alvo.push(v); }));   // v178 · v198
    const cand = alvo.filter(v => falta(v) > 0 && mapaV[v] && semAcento_(v) !== semAcento_(c.dono)).sort((a, b) => (hj.por[a] || 0) - (hj.por[b] || 0) || alvo.indexOf(a) - alvo.indexOf(b));
    if (!alvo.some(v => falta(v) > 0)) { if (Object.keys(qtd).every(v => falta(v) <= 0)) break; continue; }
    if (!cand.length) continue;
    const L = pl[c.lead] || {};
    // v172: cliente com OUTRO card ABERTO no CRM (ex.: Contato iniciado) não foi perdido → não vai para retrabalho; e nunca volta para quem já atendeu
    const CT = trocaPendentes_.__ct || (trocaPendentes_.__ct = cardsPorTel_()), cs = (CT[telChave_(L.tel || L.telFmt)] || []).filter(x => x.id !== c.id);
    if (cs.some(x => x.aberto)) { novasLinhas.push([c.id, c.titulo, c.dono, uOrig ? uOrig.nome : '', '', '', agora, 'não trocado — cliente já tem card aberto (' + cs.filter(x => x.aberto).map(x => x.id + ' ' + primeiroNome_(x.dono)).join(', ') + ')', '', c.lead, L.vendedora || '']); hj.pulados++; continue; }
    const jaAtend = cs.map(x => semAcento_(x.dono));
    for (let q = cand.length - 1; q >= 0; q--) if (jaAtend.indexOf(semAcento_(cand[q])) >= 0) cand.splice(q, 1);
    if (!cand.length) continue;
    const linhaBl = RETRAB_COLS.map(() => ''); linhaBl[RC['Nome']] = L.nome || ''; linhaBl[RC['Telefone']] = L.telFmt || L.tel || '';
    if (retrabNaBlacklist_(bl, linhaBl)) { novasLinhas.push([c.id, c.titulo, c.dono, uOrig ? uOrig.nome : '', '', '', agora, 'blacklist — não trocado', '', c.lead, L.vendedora || '']); hj.pulados++; continue; }
    const v = cand[0], dono = mapaV[v], fu = funilUnidade_(props, unidadeDe_(v)), stage = novoLead(fu.pipeline);
    const i = linhaDeal[c.id]; if (i == null) { hj.pulados++; continue; }
    try {
      // card NOVO, sem histórico: pessoa nova, título padrão de lead novo, ficha sem a data antiga, abordagem de lead novo
      const corpoP = { name: L.nome || 'Lead' }; if (L.tel) corpoP.contactPhones = [L.telFmt || L.tel]; if (/@/.test(String(L.email || ''))) corpoP.contactEmails = [String(L.email).trim()];
      const pessoa = prId_(pr_('post', '/persons', corpoP)); if (!pessoa) throw new Error('PipeRun não devolveu a pessoa');
      const tituloAntigo = `${CFG.PIPERUN_PROJETO}${L.pj ? ' PJ' : ''} | ${L.nome || 'Lead'} | ${L.telFmt || 'Lead #' + c.lead}`;
      const titulo = trocaTitulo_(L.pj, L.nome, L.telFmt || 'Lead #' + c.lead);   // v140: "ATIVA HAPVIDA | …" = retrabalho da Hapvida (só "Hapvida | …" = lead novo chegando)
      try { pr_('put', '/deals/' + c.id, { title: tituloAntigo + ' · perdido (antes da troca de equipe)' }); } catch (e) {}   // o PipeRun usa o título contra duplicidade: o antigo muda de nome
      const deal = { pipeline_id: Number(fu.pipeline), stage_id: stage, person_id: Number(pessoa), owner_id: Number(dono.id), title: titulo, reference: 'planium-' + c.lead + '-t' };
      const origem = garantirOrigemHapvida_(props); if (origem) deal.origin_id = origem;
      const campoProj = props.getProperty('PIPERUN_CAMPO_PROJETO'); if (campoProj) deal.custom_fields = [{ id: Number(campoProj), value: props.getProperty('PIPERUN_CAMPO_PROJETO_VALOR') || CFG.PIPERUN_PROJETO }];
      const novoId = String(prId_(pr_('post', '/deals', deal)) || ''); if (!novoId || novoId === c.id) throw new Error('PipeRun não criou o card novo');
      if (cardsPorTel_.__ids && cardsPorTel_.__ids[novoId]) { novasLinhas.push([c.id, c.titulo, c.dono, uOrig ? uOrig.nome : '', '', '', agora, 'não trocado — o PipeRun devolveu um card que já existia (' + novoId + ')', '', c.lead, L.vendedora || '']); hj.pulados++; continue; }   // v172: PipeRun junta por título/pessoa — não sobrescreve card existente
      if (fu.proprio) marcarDealExtra_(props, novoId, fu.pipeline);
      reg.getRange(i + 2, 7, 1, 3).setValues([[pessoa, novoId, v]]);          // _registros: pessoa, oportunidade e vendedora novas (o card novo é o que conta daqui pra frente)
      const o = ondeId[c.lead]; if (o) { o.a.getRange(o.linha, o.col).setValue(v); if (o.obs) o.a.getRange(o.linha, o.obs).setValue(''); }   // planilha: vendedora nova e sem as observações antigas (ficam no card antigo)
      const Lsem = Object.assign({}, L, { vendedora: v, ficha: (L.ficha || []).filter(([k]) => ['Recebido em', 'Observações', 'Status', 'Vendedora'].indexOf(k) < 0) });
      try { postarFicha_(novoId, Lsem, true); try { reg.getRange(i + 2, 12).setValue('ok'); } catch (e) {} } catch (e) { Logger.log('Ficha troca: ' + e); }
      novasLinhas.push([c.id, c.titulo, c.dono, uOrig ? uOrig.nome : '', v, (unidadeDe_(v) || {}).nome || '', agora, 'trocado', novoId, c.lead, L.vendedora || c.dono]);
      hj.por[v] = (hj.por[v] || 0) + 1;
    } catch (e) { hj.erros++; Logger.log('Troca ' + c.id + ': ' + e); if (hj.erros >= 3) break; }
  }
  if (novasLinhas.length) { const ini = tab.getLastRow() + 1; garantirLinhas_(tab, ini + novasLinhas.length - 1); tab.getRange(ini, 1, novasLinhas.length, 11).setValues(novasLinhas); }
  const acabou = Object.keys(qtd).every(v => falta(v) <= 0) || (Date.now() - t0) / 1000 <= (segMax || 150);
  if (!extra && (acabou || hj.erros >= 3)) props.setProperty('TROCA_DIA' + SUF, hoje);
  if (extra) hj.extra = Object.keys(extra).reduce((o, v) => { o[v] = (hj.por[v] || 0) - (antes[v] || 0); return o; }, {});
  props.setProperty('TROCA_HOJE' + SUF, JSON.stringify(hj));
  if (gil) return hj;
  try { const nomes = aba.getRange(6, 1, n - 5, 1).getValues().map(x => String(x[0])); aba.getRange(6, 9, nomes.length, 1).setValues(nomes.map(x => [hj.por[x] || 0])); aba.getRange(4, 1).setValue('Troca de equipe: ' + trocaResumo_()); } catch (e) {}
  return hj;
}
function trocaEnviarAgoraMenu() {
  if (retrabCfg_().trocaLigada !== true && trocaGileadeCfg_().ligado !== true) return SpreadsheetApp.getUi().alert('A TROCA DE EQUIPE está com a torneira FECHADA (fica pronta, esperando o Kalyl mandar abrir).\n\n' + trocaResumo_());
  const props = PropertiesService.getScriptProperties(); props.deleteProperty('TROCA_DIA'); props.deleteProperty('TROCA_DIA_GIL');
  let hg = null; try { hg = trocaDistribuir_(props, 120, true, true); } catch (e) { Logger.log('Troca Gileade: ' + e); }   // v189
  const hj = trocaDistribuir_(props, 200, true); if (hj && hg) Object.keys(hg.por).forEach(v => { hj.por[v] = (hj.por[v] || 0) + hg.por[v]; });
  SpreadsheetApp.getUi().alert(hj ? '✅ Troca de equipe de hoje: ' + (Object.keys(hj.por).map(v => `${v.split(' ')[0]} ${hj.por[v]}`).join(', ') || 'nenhum') + (hj.erros ? ` · ${hj.erros} erro(s)` : '') : 'Nada a trocar: defina a quantidade por dia na aba "Retrabalho" (coluna H).');
}

// ===================== v128: DESEMPENHO — NÃO HAPVIDA (abordagem ativa / retrabalho) =====================
// Não conta nas metas nem no desempenho do Projeto Hapvida. Fonte: cards ATIVA criados pela fila de retrabalho (aba "Em atendimento").
const ABA_NAO_HAP = 'Desempenho — Não Hapvida', ABA_ATIVA_ST = '_ativa_status';
const ATIVA_ST_COLS = ['Card', 'Vendedor(a)', 'Enviado em', 'Etapa', 'Situação', 'Valor', 'Ganhou em', 'Atualizado em'];
/** Atualiza etapa/situação/valor dos cards ATIVA (a cada 2h, em lotes). */
function ativaAtualizar_(props, segMax) {
  if (!props.getProperty('RETRAB_PLANILHA') || Date.now() - Number(props.getProperty('ATIVA_ST_TS') || 0) < 2 * 3600000) return;
  let env = []; try { env = retrabLerEnviados_(retrabAbaEnviados_()); } catch (e) { return; }
  if (!env.length) { props.setProperty('ATIVA_ST_TS', String(Date.now())); return; }
  const aba = abaOculta_(ABA_ATIVA_ST, ATIVA_ST_COLS), n = aba.getLastRow(), st = {};
  if (n > 1) aba.getRange(2, 1, n - 1, ATIVA_ST_COLS.length).getValues().forEach(r => { if (r[0] !== '') st[String(r[0])] = r; });
  const agora = new Date(), t0 = Date.now(), token = props.getProperty('PIPERUN_TOKEN'), H = { token, Accept: 'application/json' };
  const etapas = {}; const nomeEt = (p, s) => { if (!etapas[p]) { etapas[p] = {}; try { prLista_(pr_('get', `/stages?show=200&pipeline_id=${p}`)).forEach(x => { etapas[p][String(x.id)] = String(x.name || ''); }); } catch (e) {} } return etapas[p][String(s)] || ''; };
  const buscar = [];
  env.forEach(e => { const id = String(e[1] || ''); if (!id) return;
    const r = st[id] || [id, String(e[2] || ''), e[0], '', '', 0, '', ''];
    r[1] = String(e[2] || r[1]); r[2] = e[0] || r[2];
    if (e[3] === 'Voltou para a fila') { r[4] = 'Perdida'; r[7] = r[7] || agora; } else buscar.push(id);
    st[id] = r; });
  for (let k = 0; k < buscar.length && (Date.now() - t0) / 1000 < (segMax || 60); k += 10) {
    const lote = buscar.slice(k, k + 10);
    const resps = ufFetchAll_(lote.map(id => ({ url: CFG.PIPERUN_API + '/deals/' + id, method: 'get', muteHttpExceptions: true, headers: H })));
    resps.forEach((x, i) => { let d = null; try { const j = JSON.parse(x.getContentText()); d = j && j.data && (j.data.data || j.data); } catch (e) {}
      if (x.getResponseCode() !== 200 || !d || !d.id) return;
      const r = st[lote[i]], et = nomeEt(d.pipeline_id, d.stage_id), sit = situacaoDeal_(d), pe = painelEtapa_(et);
      r[3] = et; r[4] = sit; r[5] = valorDeal_(d); r[7] = agora;
      if (!r[6] && sit !== 'Perdida' && (pe === 'Em contrato' || pe === 'Standby' || pe === 'Implantado' || sit === 'Ganha')) r[6] = agora; });
  }
  const linhas = Object.keys(st).map(k => st[k]);
  if (n > 1) aba.getRange(2, 1, n - 1, ATIVA_ST_COLS.length).clearContent();
  if (linhas.length) { garantirLinhas_(aba, linhas.length + 1); aba.getRange(2, 1, linhas.length, ATIVA_ST_COLS.length).setValues(linhas); }
  props.setProperty('ATIVA_ST_TS', String(Date.now()));
}
function painelNaoHapvida_() {
  const ss = SpreadsheetApp.getActive();
  let a = ss.getSheetByName(ABA_NAO_HAP); if (!a) a = ss.insertSheet(ABA_NAO_HAP, ss.getSheets().length);
  const st = ss.getSheetByName(ABA_ATIVA_ST), rows = st && st.getLastRow() > 1 ? st.getRange(2, 1, st.getLastRow() - 1, ATIVA_ST_COLS.length).getValues().filter(r => r[0] !== '') : [];
  const agora = new Date(), hoje = diaStr_(agora), ciclo = cicloImpl_(agora);
  const brl = v => 'R$ ' + (Math.round(v * 100) / 100).toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  const cel = p => p[0] ? `${p[0]} · ${brl(p[1])}` : '0';
  const V = {}; const novo = () => ({ dia: 0, mes: 0, tot: 0, aberto: 0, ag: [0, 0], ganhoMes: [0, 0], ganhoTot: [0, 0], perd: 0, man: [0, 0] });
  retrabPool_().forEach(v => { V[v] = novo(); });
  try { const M = foraManualPorVendedor_(); Object.keys(M).forEach(v => { if (!V[v]) V[v] = novo(); V[v].man = [M[v].qtd, M[v].valor]; }); } catch (e) {}   // v138
  rows.forEach(r => {
    const v = nomeVendedora_(String(r[1])) || String(r[1]); if (!V[v]) V[v] = novo(); const x = V[v];
    const env = retrabData_(r[2]), sit = String(r[4] || ''), pe = painelEtapa_(String(r[3] || '')), val = Number(r[5]) || 0, ganhou = retrabData_(r[6]);
    x.tot++; if (env && diaStr_(env) === hoje) x.dia++; if (env && cicloImpl_(env).chave === ciclo.chave) x.mes++;
    if (sit === 'Perdida') { x.perd++; return; }
    if (ganhou) { x.ganhoTot[0]++; x.ganhoTot[1] += val; if (cicloImpl_(ganhou).chave === ciclo.chave) { x.ganhoMes[0]++; x.ganhoMes[1] += val; } return; }
    x.aberto++; if (pe === 'Aguardando documentação') { x.ag[0]++; x.ag[1] += val; }
  });
  const cab = ['Vendedora', 'Recebidos hoje', `Recebidos no mês (${ciclo.rotulo})`, 'Recebidos desde o início', 'Em aberto agora', 'Aguardando documentação (qtd · valor)',
    `EM CONTRATO + IMPLANTADO NO MÊS (qtd · valor mensal)`, 'Em contrato + Implantado desde o início', 'Perdidos', 'Conversão (fechados ÷ recebidos)', `OUTROS CARDS FECHADOS no PipeRun no mês (fora da fila) (qtd · valor)`, `TOTAL FORA DO PROJETO no mês (qtd · valor)`];
  const conv = x => x.tot ? (Math.round(x.ganhoTot[0] / x.tot * 1000) / 10).toString().replace('.', ',') + '%' : '—';
  const linha = (nome, x) => [nome, x.dia, x.mes, x.tot, x.aberto, cel(x.ag), cel(x.ganhoMes), cel(x.ganhoTot), x.perd, conv(x), cel(x.man), cel([x.ganhoMes[0] + x.man[0], x.ganhoMes[1] + x.man[1]])];
  const soma = xs => xs.reduce((t, x) => { ['dia', 'mes', 'tot', 'aberto', 'perd'].forEach(k => { t[k] += x[k]; }); ['ag', 'ganhoMes', 'ganhoTot', 'man'].forEach(k => { t[k][0] += x[k][0]; t[k][1] += x[k][1]; }); return t; }, novo());
  const out = [[`DESEMPENHO DE VENDAS — NÃO HAPVIDA (abordagem ativa / retrabalho) · atualizado ${Utilities.formatDate(agora, CFG.TZ, 'dd/MM HH:mm')}`],
    ['Não entra no desempenho do Projeto Hapvida (mas soma na meta total da TV). Conta os cards ATIVA da fila de retrabalho e QUALQUER outro card do PipeRun que não veio do projeto Hapvida (Em contrato, Implantado ou ganho), independente de origem ou de quem criou. O mês fecha junto com o do projeto.'], [''], cab];
  const todos = [];
  (CFG.UNIDADES || []).forEach(u => { const vs = (CFG[u.chave] || []).filter(v => V[v]); if (!vs.length) return;
    out.push([`EQUIPE ${String(u.nome).toUpperCase()}`]); const xs = vs.map(v => V[v]); vs.forEach(v => { out.push(linha(v, V[v])); todos.push(V[v]); });
    try { const g = gestorForaPorUnidade_()[u.nome]; if (g) { const x = novo(); x.man = [g.qtd, g.valor]; out.push(linha('Kalyl Soares (gestor) — PME sem vendedora', x)); xs.push(x); todos.push(x); } } catch (e) {}   // v236
    out.push(linha(`TOTAL ${u.nome}`, soma(xs))); out.push(['']); });
  out.push(linha('TOTAL GERAL', soma(todos)));
  const larg = cab.length, dados = out.map(r => r.concat(Array(larg - r.length).fill('')).slice(0, larg));
  a.clearContents ? a.clearContents() : a.clear();
  if (a.getMaxColumns() < larg) a.insertColumnsAfter(a.getMaxColumns(), larg - a.getMaxColumns());
  a.getRange(1, 1, dados.length, larg).setValues(dados);
  try { a.getRange(1, 1).setFontWeight('bold').setFontSize(13); a.getRange(4, 1, 1, larg).setFontWeight('bold').setBackground('#065F46').setFontColor('#FFFFFF').setWrap(true); a.setFrozenRows(4); a.setColumnWidth(1, 230); } catch (e) {}
  return dados.length;
}

// ===================== v129: PAINEL GERENCIAL (TV) + resultado fora do projeto =====================
/** Resultado FORA do projeto Hapvida (abordagem ativa) por vendedor(a), no mês atual. */
function foraPorVendedor_() {
  const out = {}, M = (() => { try { return foraManualPorVendedor_(); } catch (e) { return {}; } })();   // v138: + vendas lançadas à mão
  Object.keys(M).forEach(v => { out[v] = { rec: 0, qtd: M[v].qtd, valor: M[v].valor, aberto: 0, manQ: M[v].qtd, manV: M[v].valor }; });
  const st = SpreadsheetApp.getActive().getSheetByName(ABA_ATIVA_ST); if (!st || st.getLastRow() < 2) return out;
  const ciclo = cicloImpl_(new Date()).chave;
  st.getRange(2, 1, st.getLastRow() - 1, ATIVA_ST_COLS.length).getValues().forEach(r => { if (r[0] === '') return;
    const v = nomeVendedora_(String(r[1])) || String(r[1]); const x = out[v] = out[v] || { rec: 0, qtd: 0, valor: 0, aberto: 0 };
    const env = retrabData_(r[2]), sit = String(r[4] || ''), ganhou = retrabData_(r[6]);
    if (env && cicloImpl_(env).chave === ciclo) x.rec++;
    if (sit === 'Perdida') return;
    if (ganhou) { if (cicloImpl_(ganhou).chave === ciclo) { x.qtd++; x.valor += Number(r[5]) || 0; } return; }
    x.aberto++; });
  return out;
}
/** Dados do painel gerencial: as duas equipes, cada uma e juntas · Projeto Hapvida, fora do projeto e total. */
function tvGerFormato_(P, FP) {
  P = P || painelDados_(new Date()); FP = FP || foraPorVendedor_();
  const equipes = [], vendedores = [], G = { hap: { qtd: 0, valor: 0, vidas: 0, meta: 0, leads: 0, leadsT: 0, convT: 0, proj: 0, vidImp: 0, vidImpT: 0 }, fora: { qtd: 0, valor: 0, rec: 0, aberto: 0, man: 0 } };
  Object.keys(CFG.TV.equipes || {}).forEach(k => {
    const u = (CFG.UNIDADES || []).find(x => semAcento_(x.nome) === semAcento_(CFG.TV.equipes[k])); if (!u) return;
    const D = tvDados_(u, P), T = D.T;
    const hap = { mais5: T.ag5[0], qtd: T.fat[0], valor: Math.round(T.fat[1] * 100) / 100, vidas: T.fat[2], meta: D.vend.reduce((s, v) => s + (v.meta || 0), 0), imp: T.impC[0], prev: Math.round(T.ag[1] * 100) / 100, proj: Math.round((T.fat[1] + T.ag[1] + T.sb[1]) * 100) / 100, leads: T.mes, leadsT: T.leadsT, convT: T.convT, vidImp: T.impC[2], vidImpT: T.impT[2], parados: T.novo };
    const fora = { qtd: 0, valor: 0, rec: 0, aberto: 0, man: 0 };
    D.vend.forEach(v => { const f = FP[v.full] || {}; fora.man += f.manQ || 0; fora.qtd += f.qtd || 0; fora.valor += f.valor || 0; fora.rec += f.rec || 0; fora.aberto += f.aberto || 0;
      vendedores.push({ nome: v.nome.length > 14 ? v.nome.split(' ')[0] : v.nome, equipe: u.nome, hap: Math.round(v.fat[1] * 100) / 100, proj: Math.round((v.fat[1] + v.prev[1] + v.sb[1]) * 100) / 100, fora: Math.round((f.valor || 0) * 100) / 100, meta: v.meta || 0 }); });
    try { const g = gestorForaPorUnidade_()[u.nome]; if (g) { fora.qtd += g.qtd; fora.man += g.qtd; fora.valor += g.valor; } } catch (e) {}   // v236
    fora.valor = Math.round(fora.valor * 100) / 100;
    equipes.push({ nome: u.nome, hap, fora });
    ['qtd', 'valor', 'vidas', 'meta', 'leads', 'leadsT', 'convT', 'proj', 'vidImp', 'vidImpT'].forEach(x => { G.hap[x] += hap[x]; }); ['qtd', 'valor', 'rec', 'aberto', 'man'].forEach(x => { G.fora[x] += fora[x]; });
  });
  return { rotulo: (P.ciclo && P.ciclo.rotulo) || '', atualizado: Utilities.formatDate(new Date(), CFG.TZ, 'HH:mm'), geral: G, equipes, vendedores };
}
function tvGerHtml_(demo) {
  const k = PropertiesService.getScriptProperties().getProperty('TV_TOKEN') || '';
  const dados = JSON.stringify(tvPronto_('gerencial', null)).replace(/</g, '\\u003c');
  return tvMontar_(TV_GER_HTML, { __LOGO__: TV_LOGO, __LOGO_B__: TV_LOGO_BRANCO, __DADOS__: dados, __K__: k.replace(/[^A-Za-z0-9]/g, ''), __SEG__: String(CFG.TV.atualizarSeg || 120), __DEMO__: tvDemo_(demo) });
}
const TV_GER_HTML = "<!DOCTYPE html>\n<html lang=\"pt-BR\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n<title>Painel Gerencial · OPTAS</title>\n<link rel=\"preconnect\" href=\"https://fonts.googleapis.com\">\n<link href=\"https://fonts.googleapis.com/css2?family=Montserrat:wght@600;700;800&family=Inter:wght@400;500;600;700&display=swap\" rel=\"stylesheet\">\n<style>\n:root{--bg:#FBF7F3;--card:#FFFDFB;--tint:#F4ECE4;--tint-2:#FAF3EC;--peach:#FFE3CC;--line:#E8DDD2;--line-2:#E6DCD2;--ink:#1E1A17;--ink-2:#4A4038;--mute:#6E625A;--or:#FF811B;--or-d:#A84A0A;--or-m:#C9580B;--green:#1F9D5C;--red:#D93A2B;--red-t:#FDE6E2;--gold:#FFC233;--head:'Montserrat',system-ui,sans-serif;--body:'Inter',system-ui,sans-serif}\n*{box-sizing:border-box;margin:0;padding:0}\nhtml,body{height:100%;background:var(--bg);overflow:hidden}\nbody{font-family:var(--body);color:var(--ink);-webkit-font-smoothing:antialiased;font-variant-numeric:tabular-nums}\n.tv{position:absolute;left:0;top:0;width:1920px;height:1080px;transform-origin:0 0;padding:30px 48px 20px;display:grid;gap:18px;background:var(--bg);overflow:hidden}\n.tv.team{grid-template-rows:84px 136px 236px minmax(0,1fr) 52px 18px}\n.tv.ger{grid-template-rows:84px 214px 292px minmax(0,1fr) 18px}\n.or{color:var(--or-d)}.gr{color:var(--green)}.rd{color:var(--red)}.mu{color:var(--mute)}\n.serif{font-family:var(--head);font-weight:800}\n.lbl{display:flex;align-items:baseline;gap:12px;font-size:14px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--or-d)}\n.lbl em{font-style:normal;letter-spacing:0;text-transform:none;font-weight:500;color:var(--mute)}\n.box{position:relative;background:var(--card);border-radius:14px;box-shadow:0 1px 0 var(--line-2),0 6px 20px rgba(110,80,50,.06);border-top:5px solid var(--or)}\n.box.dk{border-top-color:var(--ink)}\n.hd{display:flex;align-items:center;gap:22px}\n.hd img{height:74px;width:auto;flex:none}\n.hd .k{font-size:14px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--or-d)}\n.hd h1{font-family:var(--head);font-weight:800;font-size:50px;line-height:1.05;letter-spacing:-.01em;display:flex;align-items:baseline;gap:14px}\n.hd h1 span{color:var(--or)}\n.hd .sub{align-self:center;margin-left:14px;font-size:16px;font-weight:600;background:var(--ink);color:var(--bg);border-radius:999px;padding:9px 18px;white-space:nowrap}\n.fs{margin-left:auto;font:600 13px var(--body);letter-spacing:.1em;text-transform:uppercase;color:var(--ink-2);background:var(--card);border:1px solid var(--line);border-radius:999px;padding:10px 18px;cursor:pointer;white-space:nowrap}\n.fs:hover{border-color:var(--or);color:var(--or-d)}\n.clock{text-align:right;margin-left:28px}\n.clock .t{font-family:var(--head);font-weight:800;font-size:60px;line-height:1}\n.clock .d{font-size:16px;font-weight:500;color:var(--mute);margin-top:2px}.clock .d::first-letter{text-transform:uppercase}\n.track{position:relative;height:16px;background:var(--tint);border-radius:999px;overflow:hidden}\n.fill{position:absolute;left:0;top:0;bottom:0;border-radius:999px;background:var(--or)}\n.pfill{position:absolute;left:0;top:0;bottom:0;border-radius:999px;background:repeating-linear-gradient(135deg,#FFD57A 0 10px,#FFE3A8 10px 20px)}\n.fig{display:flex;flex-direction:column;gap:2px;padding:10px 18px;border-radius:12px;background:var(--tint-2);min-width:0}\n.fig .h{font-size:13px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:var(--ink-2)}\n.fig .v{font-family:var(--head);font-weight:800;font-size:40px;line-height:1.1;white-space:nowrap}\n.fig .m{font-size:15px;color:var(--mute);font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.fig.tot{background:var(--peach)}\n.fig.tot .v{color:var(--or-d)}\n.fig .m b{color:var(--ink);font-weight:700}\n.ft{display:flex;justify-content:space-between;font-size:13px;color:var(--mute);font-weight:500}\n/* comemoração individual */\n.rk-r,.gr-r{position:relative;overflow:hidden}\n.rk-r>*:not(.conf),.gr-r>*:not(.conf){position:relative;z-index:1}\n.rk-r.hit,.gr-r.hit{background:linear-gradient(100deg,#FFD9B5,#FFF1E3 55%,#FFD9B5)!important;background-size:200% 100%!important;animation:shine 3.5s ease-in-out infinite;box-shadow:inset 0 0 0 2px var(--or)}\n.rk-r.hit .pos,.gr-r.hit .p{animation:pop 1.6s ease-in-out infinite}\n.gr-r.hit .p{color:var(--or-d)}\n.hit-b{align-self:flex-start;margin-top:4px;font-family:var(--body);font-size:12px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;background:var(--or);color:#fff;border-radius:999px;padding:3px 10px;animation:pop 1.6s ease-in-out infinite;white-space:nowrap}\n.conf{position:absolute;inset:0;pointer-events:none;z-index:0;overflow:hidden}\n.conf i{position:absolute;top:-14px;width:8px;height:12px;border-radius:2px;opacity:.85;animation:fall 2.8s linear infinite}\n.conf i:nth-child(3n){width:7px;height:7px;border-radius:50%}\n@keyframes fall{0%{transform:translateY(0) rotate(0)}100%{transform:translateY(140px) rotate(540deg);opacity:0}}\n@keyframes shine{0%,100%{background-position:0 0}50%{background-position:100% 0}}\n@keyframes pop{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}\n/* comemoração do time (tela toda) */\n.party{position:absolute;inset:0;z-index:50;display:grid;place-items:center;background:radial-gradient(circle at 50% 45%,#FF9A45,#FF811B 45%,#C9580B);opacity:0;visibility:hidden;transition:opacity .6s,visibility .6s;cursor:pointer}\n.party.on{opacity:1;visibility:visible}\n.party canvas{position:absolute;inset:0;width:100%;height:100%}\n.party-c{position:relative;text-align:center;color:#fff;display:flex;flex-direction:column;align-items:center;gap:10px}\n.party.on .party-c{animation:rise .9s cubic-bezier(.2,1.4,.4,1) both}\n.party-c img{height:120px;margin-bottom:10px}\n.party-k{font-family:var(--head);font-weight:800;font-size:44px;letter-spacing:.14em;text-transform:uppercase;background:#1E1A17;border-radius:999px;padding:8px 34px}\n.party-t{font-family:var(--head);font-weight:800;font-size:250px;line-height:.9;letter-spacing:-.02em;text-shadow:0 10px 0 #A84A0A;animation:pop 1.4s ease-in-out infinite}\n.party-s{font-size:34px;font-weight:600;margin-top:16px}\n@keyframes rise{from{transform:translateY(60px) scale(.8);opacity:0}to{transform:none;opacity:1}}\n\n/* v186b: celular (tela estreita ou em pé) — layout em coluna, com rolagem */\nhtml.mob,html.mob body{height:auto;overflow:auto}\n.mob .tv{position:static;width:auto!important;height:auto!important;transform:none!important;padding:14px 12px 18px;display:flex;flex-direction:column;gap:12px;overflow:visible}\n.mob .hd{flex-wrap:wrap;gap:8px 12px}.mob .hd img{height:42px}.mob .hd .k{font-size:10px}.mob .hd h1{font-size:26px;gap:8px}\n.mob .hd .sub{order:5;margin-left:0;font-size:12px;padding:6px 12px}.mob .fs{display:none}\n.mob .clock{margin-left:auto}.mob .clock .t{font-size:28px}.mob .clock .d{font-size:11px}\n.mob .lbl{flex-wrap:wrap;font-size:11px;gap:4px 10px}.mob .lbl em{font-size:11px}\n.mob .fig{padding:8px 10px}.mob .fig .h{font-size:10px}.mob .fig .v{font-size:21px;white-space:normal}.mob .fig .m{font-size:11px;white-space:normal}\n.mob .track{height:12px}\n.mob .party{position:fixed}.mob .party-c img{height:64px}.mob .party-k{font-size:5.5vw;padding:6px 18px}.mob .party-t{font-size:21vw;text-shadow:0 5px 0 #A84A0A}.mob .party-s{font-size:4.6vw;padding:0 16px}\n.mob [data-l]::before{content:attr(data-l);display:block;font-family:var(--body);font-size:9px;font-weight:700;letter-spacing:0;white-space:nowrap;text-transform:uppercase;color:var(--mute);margin-bottom:3px}\n.mob .ft{flex-direction:column;gap:4px;font-size:11px}\n\n/* v186c: projeção como antes — faixa dourada própria com a % da projeção */\n:root{--gold-t:#9A6700}\n.gfill{position:absolute;left:0;top:0;bottom:0;border-radius:999px;background:repeating-linear-gradient(135deg,#FFE7A8 0 10px,#FFF1C9 10px 20px);box-shadow:inset 0 0 0 2px #F2B632}\n.gfill::after{content:\"\";position:absolute;right:-1px;top:-6px;bottom:-6px;width:4px;border-radius:4px;background:#E9A400}\n.track.big2{height:30px;overflow:visible}\n.track.big2 .fill{min-width:30px}\n.fpct,.gpct{position:absolute;top:50%;transform:translateY(-50%);font-family:var(--head);font-weight:800;white-space:nowrap;z-index:2}\n.fpct{font-size:17px;color:#fff}.fpct.out{color:var(--ink)}\n.gpct{font-size:15px;color:var(--gold-t)}\n.pbar{position:relative;height:10px;background:var(--tint);border-radius:999px;overflow:hidden}\n.pbar i{position:absolute;left:0;top:0;bottom:0;border-radius:999px;background:#F2B632}\n.lgd{display:flex;justify-content:space-between;align-items:center;gap:20px;font-size:15px;font-weight:500;color:var(--ink-2)}\n.lgd b{color:var(--ink);font-weight:700}.lgd .lgs{display:flex;gap:24px}\n.lgd i{display:inline-block;width:24px;height:11px;border-radius:999px;margin-right:7px;vertical-align:middle}\n.lgd .lr{background:var(--or)}.lgd .lp{background:#FFE7A8;box-shadow:inset 0 0 0 2px #F2B632}.lgd .gp b{color:var(--gold-t)}\n.mob .lgd{flex-direction:column;align-items:flex-start;gap:4px;font-size:11px}.mob .lgd .lgs{flex-wrap:wrap;gap:4px 12px}\n.mob .track.big2{height:22px}.mob .fpct{font-size:12px}.mob .gpct{font-size:11px}\n.pb{position:relative;background:var(--tint);border-radius:999px;overflow:hidden;flex:none}\n.pb i{position:absolute;left:0;top:0;bottom:0;border-radius:999px}\n.pb span{position:absolute;top:50%;transform:translateY(-50%);font-family:var(--head);font-weight:800;white-space:nowrap;line-height:1}\n.pb .in{color:#fff}.pb .out{color:var(--ink)}\n.pb.gold .in{color:#4A3300}.pb.gold .out{color:var(--gold-t)}\n.big .pb,.rk-r .pb{background:var(--card);box-shadow:inset 0 0 0 1px var(--line)}\n</style>\n<style>\n.top3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}\n.big{padding:14px 28px;display:flex;flex-direction:column;gap:3px;min-width:0}\n.big .v{font-family:var(--head);font-weight:800;font-size:58px;line-height:1.05;white-space:nowrap}\n.big .m{font-size:16px;color:var(--ink-2);font-weight:500;line-height:1.4}\n.big .m b{color:var(--ink);font-weight:700}\n.big.tot{background:var(--peach)}\n.big.tot .v{color:var(--or-d)}\n.big .track{height:10px;margin-top:4px;background:var(--card)}\n.lg2{display:flex;justify-content:space-between;align-items:center;font-size:14px;font-weight:600;color:var(--ink-2);margin-top:-3px}.lg2 b{font-family:var(--head);font-weight:800;font-size:16px;color:var(--ink)}.lg2.gp b{color:var(--gold-t)}.big .pbar{background:var(--card)}\n.teams{display:grid;grid-template-columns:1fr 1fr;gap:18px}\n.tm{padding:14px 26px;display:flex;flex-direction:column;gap:7px;min-width:0}\n.tm h2{font-family:var(--head);font-weight:800;font-size:32px;line-height:1;display:flex;align-items:center;gap:14px}\n.tm h2 span{color:var(--or)}.tm h2 .hit-b{font-size:13px;margin-top:0;color:#fff}\n.tm-f{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}\n.tm-f .fig{padding:8px 14px}\n.tm-f .fig .v{font-size:28px}\n.tm-f .fig .h{font-size:12px}\n.tm-f .fig .m{font-size:13px;white-space:normal;line-height:1.25}\n.tm .track{height:10px}\n.tm-s{display:flex;flex-wrap:wrap;gap:3px 18px;font-size:14px;color:var(--mute);font-weight:500}\n.tm-s b{color:var(--ink);font-weight:700}.tm-s .rd,.tm-s .rd b{color:var(--red)}\n.tm.hit{background:linear-gradient(180deg,#FFE3CC,var(--card) 60%);box-shadow:0 0 0 2px var(--or),0 10px 30px rgba(255,129,27,.2)}\n.gr-t{padding:14px 24px;display:flex;flex-direction:column;min-height:0}\n.gr-h,.gr-r{display:grid;grid-template-columns:44px minmax(0,1.6fr) minmax(0,.7fr) 190px 190px 190px 150px 150px;align-items:center;column-gap:16px}\n.gr-h{padding:10px 10px 6px;font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--mute)}\n.gr-h .r,.gr-r .r{text-align:right}\n.gr-b{flex:1;display:flex;flex-direction:column;gap:4px;min-height:0;overflow:hidden}\n.gr-r{flex:1 1 0;min-height:36px;max-height:64px;padding:0 10px;border-radius:10px;background:var(--tint-2);font-size:18px}\n.gr-r:nth-child(1){background:var(--peach)}\n.gr-r .p{font-family:var(--head);font-weight:800;font-size:17px;color:var(--ink-2);text-align:center}\n.gr-r .n{font-family:var(--head);font-weight:700;font-size:19px;display:flex;align-items:center;gap:12px;white-space:nowrap;overflow:hidden}\n.gr-r .n .hit-b{margin-top:0}\n.gr-r .e{color:var(--mute);font-weight:500}\n.gr-r .s{font-family:var(--head);font-weight:700;font-size:20px;line-height:1;white-space:nowrap}\n.gr-r .s.or{font-weight:800;color:var(--or-d)}\n.gr-r .pc{display:block}.gr-r .pc .pb{width:100%}\n.mb{display:inline-block;width:60px;height:8px;border-radius:999px;background:var(--card);border:1px solid var(--line);position:relative;overflow:hidden}\n.mb i{position:absolute;left:0;top:0;bottom:0;border-radius:999px}\n.mob .top3,.mob .teams{grid-template-columns:1fr;gap:12px}.mob .big{padding:12px 14px}.mob .big .v{font-size:30px;white-space:normal}.mob .big .m{font-size:13px}\n.mob .tm{padding:12px 14px}.mob .tm h2{font-size:22px;flex-wrap:wrap}.mob .tm-f{grid-template-columns:1fr 1fr;gap:8px}.mob .tm-f .fig.tot{grid-column:1/-1}.mob .tm-f .fig .v{font-size:20px}.mob .tm-s{font-size:12px}.mob .lg2{flex-wrap:wrap;gap:4px 10px;font-size:11px}\n.mob .gr-t{padding:12px}.mob .gr-h{display:none}.mob .gr-b{gap:8px;margin-top:8px}\n.mob .gr-r{grid-template-columns:repeat(3,minmax(0,1fr));row-gap:8px;column-gap:8px;padding:10px;max-height:none;flex:none;font-size:14px}\n.mob .gr-r .p{grid-column:1;text-align:left}.mob .gr-r .n{grid-column:2/4;font-size:16px;flex-wrap:wrap;gap:6px;white-space:normal}.mob .gr-r .s{font-size:14px;text-align:left!important}.mob .gr-r .pc{justify-content:flex-start;flex-wrap:wrap}.mob .gr-r .r{text-align:left}\n.mob .mb{width:44px}\n</style>\n</head>\n<body>\n<div class=\"tv ger\" id=\"tv\"></div>\n<script>\nvar DEMO='__DEMO__';\nvar brl=function(v){return 'R$ '+(Math.round((Number(v)||0)*100)/100).toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2});};\nvar pct=function(v){return Math.round((v||0)*100)+'%';};\nvar pct1=function(v){return (Math.round((v||0)*1000)/10).toString().replace('.',',')+'%';};\nvar esc=function(s){return String(s==null?'':s).replace(/[&<>\"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;'}[c];});};\nvar CONF='<span class=\"conf\" aria-hidden=\"true\">'+Array.from({length:14},function(_,i){return '<i style=\"left:'+((i*7.3+3)%100)+'%;animation-delay:'+((i*0.37)%2.6)+'s;background:'+['#FF811B','#1E1A17','#FFB277','#A84A0A','#FFC233'][i%5]+'\"></i>';}).join('')+'</span>';\nvar HEAD=function(k,a,b,sub){return '<header class=\"hd\"><img src=\"__LOGO__\" alt=\"OPTAS\"><div><div class=\"k\">'+k+'</div><h1>'+a+' <span>'+b+'</span></h1></div><div class=\"sub\" id=\"sub\">'+sub+'</div><button class=\"fs\" onclick=\"TELA()\">Tela cheia</button><div class=\"clock\"><div class=\"t\" id=\"clk\"></div><div class=\"d\" id=\"dt\"></div></div></header>';};\nfunction TICK(){var d=new Date(),a=document.getElementById('clk'),b=document.getElementById('dt');if(a)a.textContent=d.toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'});if(b)b.textContent=d.toLocaleDateString('pt-BR',{weekday:'long',day:'2-digit',month:'long'});}\nsetInterval(TICK,1000);\n// v186b: ocupa a tela toda — escala pela largura (1920) e a altura acompanha a tela; tela baixa demais → escala pela altura e a largura cresce. Celular → layout em coluna.\nfunction FIT(){var r=document.getElementById('tv');if(!r)return;var de=document.documentElement,W=innerWidth||de.clientWidth,H=innerHeight||de.clientHeight;if(!W||!H){requestAnimationFrame(FIT);return;}\nvar mob=W<1000||(W<1200&&H>W);de.classList.toggle('mob',mob);if(mob){r.style.transform='';r.style.width='';r.style.height='';return;}\nvar need=1000,s=W/1920,h=H/s;if(h<need){h=need;s=H/h;}\nfunction ap(){r.style.width=(W/s)+'px';r.style.height=h+'px';r.style.transform='scale('+s+')';}ap();\n// v187b: se algum bloco não couber (linhas do ranking, jornada, funil…), aumenta a área virtual até tudo caber — nada fica sobreposto\nfunction cheio(){var els=r.querySelectorAll('.rk-r,.gr-r,.jr,.fn,.fn-body,.tm,.kpi,.big,.rk-body,.gr-b');for(var i=0;i<els.length;i++){if(els[i].scrollHeight>els[i].clientHeight+1)return true;}return false;}\nfor(var i=0;i<40&&cheio();i++){h+=24;s=H/h;ap();}}\naddEventListener('resize',FIT);addEventListener('load',FIT);addEventListener('orientationchange',function(){setTimeout(FIT,300);});document.addEventListener('fullscreenchange',function(){setTimeout(FIT,200);});\ntry{if(window.ResizeObserver)new ResizeObserver(FIT).observe(document.documentElement);}catch(e){}try{document.fonts.ready.then(FIT);}catch(e){}\nfunction TELA(){var el=document.documentElement;try{if(document.fullscreenElement){document.exitFullscreen();}else if(el.requestFullscreen){el.requestFullscreen().catch(function(){alert('Aperte F11 para tela cheia');});}else{alert('Aperte F11 para tela cheia');}}catch(e){alert('Aperte F11 para tela cheia');}}\n// Comemoração de tela cheia quando o time bate a meta: aparece 0,6 s depois de abrir, fica 14 s e repete a cada 3 min. Um clique fecha.\nwindow.PARTY={hit:false,nome:''};\n(function(){var o,cv,cx,P=[],raf,on=false,bt,ht;var C=['#FF811B','#FFB277','#FFE3CC','#FFFDFB','#FFC233','#A84A0A'];\nfunction monta(){var root=document.getElementById('tv');if(o&&o.parentNode===root)return;o=document.createElement('div');o.className='party';\no.innerHTML='<canvas></canvas><div class=\"party-c\"><img src=\"__LOGO_B__\" alt=\"\"><div class=\"party-k\"></div><div class=\"party-t\">META<br>BATIDA!</div><div class=\"party-s\">Vendeu, girou, ganhou! O time chegou lá.</div></div>';\nroot.appendChild(o);window.PARTY.el=o;cv=o.querySelector('canvas');cx=cv.getContext('2d');cv.width=1920;cv.height=1080;o.addEventListener('click',hide);}\nfunction burst(){for(var i=0;i<220;i++){var l=i%2===0;P.push({x:l?-20:1940,y:1080*(.55+Math.random()*.4),vx:(l?1:-1)*(8+Math.random()*14),vy:-(14+Math.random()*16),r:6+Math.random()*10,a:Math.random()*6,va:(Math.random()-.5)*.3,c:C[i%C.length],s:Math.random()<.5});}}\nfunction step(){cx.clearRect(0,0,1920,1080);P.forEach(function(p){p.vy+=.42;p.vx*=.99;p.x+=p.vx;p.y+=p.vy;p.a+=p.va;cx.save();cx.translate(p.x,p.y);cx.rotate(p.a);cx.fillStyle=p.c;if(p.s)cx.fillRect(-p.r/2,-p.r/4,p.r,p.r/2);else{cx.beginPath();cx.arc(0,0,p.r/2.4,0,7);cx.fill();}cx.restore();});P=P.filter(function(p){return p.y<1200;});if(on||P.length)raf=requestAnimationFrame(step);}\nfunction show(){if(!window.PARTY.hit)return;monta();o.querySelector('.party-k').textContent='Equipe '+window.PARTY.nome;on=true;o.classList.add('on');burst();cancelAnimationFrame(raf);step();clearInterval(bt);bt=setInterval(burst,2200);clearTimeout(ht);ht=setTimeout(hide,14000);}\nfunction hide(){on=false;clearInterval(bt);if(o)o.classList.remove('on');}\nsetTimeout(show,600);setInterval(show,180000);})();\n\n// v186c: barra de progresso com a % DENTRO da barra (texto no fim do preenchimento; se a barra é curta, logo depois dela)\nfunction BAR(p,cor,txt,h,fs,cls,lim){var w=Math.max(0,Math.min(p||0,1))*100,inn=w>=(lim||28);return '<div class=\"pb '+(cls||'')+'\" style=\"height:'+h+'px;font-size:'+fs+'px\"><i style=\"width:'+w+'%;background:'+cor+'\"></i><span class=\"'+(inn?'in':'out')+'\" style=\"'+(inn?'right:calc('+(100-w)+'% + 9px)':'left:calc('+w+'% + 9px)')+'\">'+txt+'</span></div>';}\n\nfunction RENDER(D){\nif(!D||!D.equipes)return;\nvar root=document.getElementById('tv'),pe=window.PARTY.el;\nvar q=function(n,s,p){return n+' '+(n===1?s:p);};\nvar G=D.geral,eqs=D.equipes.map(function(e){return {nome:e.nome,hap:Object.assign({},e.hap),fora:Object.assign({},e.fora)};});\nvar vs=D.vendedores.map(function(v){return Object.assign({},v);}).sort(function(a,b){return (b.hap+b.fora)-(a.hap+a.fora);});\nif(DEMO&&vs.length)vs[0].hap=Math.max(vs[0].hap,(vs[0].meta||0)-vs[0].fora);   // &demo: força o 1º do ranking a 100%\nif(DEMO==='time'&&eqs.length){var e0=eqs[0];e0.hap.valor=Math.max(e0.hap.valor,e0.hap.meta-e0.fora.valor+820);}\nvar hitNome='';\nvar tm=eqs.map(function(e){var tot=e.hap.valor+e.fora.valor,pm=e.hap.meta?tot/e.hap.meta:0,pp=e.hap.meta?((e.hap.proj||e.hap.valor)+e.fora.valor)/e.hap.meta:0,h=e.hap.meta>0&&tot>=e.hap.meta;if(h&&!hitNome)hitNome=e.nome;\n return '<div class=\"box tm'+(h?' hit':'')+'\"><h2>Equipe <span>'+esc(e.nome)+'</span>'+(h?'<span class=\"hit-b\">Meta batida!</span>':'')+'</h2>'\n +'<div class=\"tm-f\"><div class=\"fig\"><span class=\"h\">Projeto Hapvida</span><span class=\"v\">'+brl(e.hap.valor)+'</span><span class=\"m\">'+q(e.hap.qtd,'proposta','propostas')+' · '+e.hap.vidas+' vidas</span></div>'\n +'<div class=\"fig\"><span class=\"h\">Fora do projeto</span><span class=\"v\">'+brl(e.fora.valor)+'</span><span class=\"m\">'+q(e.fora.qtd,'venda','vendas')+' · '+(e.fora.qtd-e.fora.man)+' da carteira ativa ('+e.fora.rec+' abordagens) + '+e.fora.man+' outros cards</span></div>'\n +'<div class=\"fig tot\"><span class=\"h\">Total</span><span class=\"v\">'+brl(tot)+'</span><span class=\"m\">'+q(e.hap.qtd+e.fora.qtd,'venda','vendas')+' · <b>'+pct(pm)+'</b> da meta</span></div></div>'\n +BAR(pm,h?'#1F9D5C':'#FF811B','real (Em contrato + Implantado) '+pct(pm),24,15,'',45)+BAR(pp,'#F2B632','projeção (+ Ag. doc. + Standby) '+pct(pp),20,13,'gold',50)\n +'<div class=\"tm-s\"><span>Meta do time <b>'+brl(e.hap.meta)+'</b></span><span>Implantados <b>'+e.hap.imp+'</b></span><span>Previsão (ag. doc.) <b>'+brl(e.hap.prev)+'</b></span><span>Leads no mês <b>'+Number(e.hap.leads).toLocaleString('pt-BR')+'</b></span><span>Conversão do mês (vidas ÷ leads) <b>'+pct1(e.hap.leads?(e.hap.vidImp||0)/e.hap.leads:0)+'</b></span><span>Conversão do projeto <b>'+pct1(e.hap.leadsT?(e.hap.vidImpT||0)/e.hap.leadsT:0)+'</b></span><span>Em Novo lead <b>'+e.hap.parados+'</b></span>'+(e.hap.mais5?'<span class=\"rd\">Ag. doc. há +5 dias <b>'+e.hap.mais5+'</b></span>':'')+'</div></div>';}).join('');\nwindow.PARTY.hit=!!hitNome;window.PARTY.nome=hitNome;\nvar GH=G.hap.valor+(DEMO==='time'&&eqs.length?eqs[0].hap.valor-D.equipes[0].hap.valor:0),GT=GH+G.fora.valor,GP=G.hap.meta?GT/G.hap.meta:0,GPP=G.hap.meta?((G.hap.proj||G.hap.valor)+G.fora.valor)/G.hap.meta:0;\nvar top='<section class=\"top3\"><div class=\"box big\"><div class=\"lbl\">Projeto Hapvida</div><div class=\"v\">'+brl(GH)+'</div><div class=\"m\"><b>'+q(G.hap.qtd,'proposta','propostas')+'</b> em contrato + implantado · '+G.hap.vidas+' vidas<br>Conversão do mês (vidas ÷ leads) <b>'+pct1(G.hap.leads?(G.hap.vidImp||0)/G.hap.leads:0)+'</b> · do projeto <b>'+pct1(G.hap.leadsT?(G.hap.vidImpT||0)/G.hap.leadsT:0)+'</b></div></div>'\n+'<div class=\"box big\"><div class=\"lbl\">Fora do projeto</div><div class=\"v\">'+brl(G.fora.valor)+'</div><div class=\"m\"><b>'+q(G.fora.qtd,'venda','vendas')+'</b> no mês: '+(G.fora.qtd-G.fora.man)+' da carteira ativa (de '+q(G.fora.rec,'abordagem','abordagens')+') + '+G.fora.man+' de outros cards<br>'+G.fora.aberto+' abordagens ativas em aberto agora</div></div>'\n+'<div class=\"box big tot\"><div class=\"lbl\">Total · Hapvida + fora do projeto</div><div class=\"v\">'+brl(GT)+'</div><div class=\"m\"><b>'+q(G.hap.qtd+G.fora.qtd,'venda','vendas')+'</b> no mês · <b>'+pct(GP)+'</b> da meta de '+brl(G.hap.meta)+'</div>'\n+'<div style=\"display:flex;flex-direction:column;gap:6px;margin-top:6px\">'+BAR(GP,GP>=1?'#1F9D5C':'#FF811B','real '+pct(GP),24,15)+BAR(GPP,'#F2B632','projeção (+ Ag. doc. + Standby) '+pct(GPP),20,13,'gold',60)+'</div></div></section>';\nvar rk=vs.map(function(v,i){var tot=v.hap+v.fora,pm=v.meta?tot/v.meta:0,pp=v.meta?((v.proj!=null?v.proj:v.hap)+v.fora)/v.meta:0,h=v.meta>0&&pm>=1;\n return '<div class=\"gr-r'+(h?' hit':'')+'\">'+(h?CONF:'')+'<div class=\"p\">'+(i+1)+'º</div><div class=\"n\">'+esc(v.nome)+(h?'<span class=\"hit-b\">Meta batida!</span>':'')+'</div><div class=\"e\" data-l=\"Equipe\">'+esc(v.equipe)+'</div><div class=\"s r\" data-l=\"Projeto Hapvida\">'+brl(v.hap)+'</div><div class=\"s r mu\" data-l=\"Fora do projeto\">'+brl(v.fora)+'</div><div class=\"s r or\" data-l=\"Total\">'+brl(tot)+'</div>'\n +'<div class=\"s pc\" data-l=\"Meta (total)\">'+BAR(pm,h?'#1F9D5C':'#FF811B',pct(pm),22,14,'',42)+'</div><div class=\"s pc\" data-l=\"Projeção\">'+BAR(pp,'#F2B632',pct(pp),22,14,'gold',42)+'</div></div>';}).join('');\nroot.innerHTML=HEAD('OPTAS · Mogi + Consolação','Painel','gerencial',esc(D.rotulo||''))+top+'<section class=\"teams\">'+tm+'</section>'\n+'<section class=\"box gr-t\"><div class=\"lbl\">Ranking geral do mês<em>Projeto Hapvida · fora do projeto · total</em></div><div class=\"gr-h\"><div></div><div>Vendedor(a)</div><div>Equipe</div><div class=\"r\">Projeto Hapvida</div><div class=\"r\">Fora do projeto</div><div class=\"r\">Total</div><div class=\"r\">Meta (total)</div><div class=\"r\">Projeção</div></div><div class=\"gr-b\">'+rk+'</div></section>'\n+'<footer class=\"ft\"><span>Dados do PipeRun e do ASI · atualizado às '+esc(D.atualizado)+'</span><span>Meta = Projeto Hapvida + fora do projeto · Fora do projeto = abordagem ativa / retrabalho</span></footer>';\nif(pe)root.appendChild(pe);\nTICK();FIT();\n}\nRENDER(__DADOS__);\nsetInterval(function(){try{google.script.run.withSuccessHandler(function(d){if(d)RENDER(d);}).tvDadosWeb('gerencial','__K__');}catch(e){}},__SEG__*1000);\nsetTimeout(function(){try{window.top.location.reload();}catch(e){location.reload();}},6*3600*1000);\n</script>\n</body>\n</html>\n";   // v186: tema claro OPTAS · v187b: % dentro das barras · v200: conversão = vidas ÷ leads

// ===================== v132: BOTÕES DO MENU PARA ABRIR/FECHAR AS FILAS =====================
function filaTorneiraMenu_(chave, ligar, nome, colQtd) {
  const props = PropertiesService.getScriptProperties(), ui0 = SpreadsheetApp.getUi(), chQtd = chave === 'FILA_ATIVA_LIGADA' ? 'FILA_ATIVA_QTD' : 'FILA_HAP_QTD';
  if (ligar) {
    const nV = retrabPool_().length, atual = Number(props.getProperty(chQtd) || 0);
    const r = ui0.prompt(`Abrir fila para TODOS: ${nome}`, `Quantos leads POR DIA no total? Divido igualmente entre os ${nV} vendedores (Mogi, Consolação e Guilherme).\nEx.: ${nV * 5} = 5 para cada um.` + (atual ? `\n(agora: ${atual} por dia)` : ''), ui0.ButtonSet.OK_CANCEL);
    if (r.getSelectedButton() !== ui0.Button.OK) return;
    const q = Math.floor(Number(String(r.getResponseText() || '').replace(/\D/g, '')) || 0);
    if (q <= 0) return ui0.alert('Coloque um número maior que zero. A fila continua como estava.');
    props.setProperty(chQtd, String(q));
  }
  props.setProperty(chave, ligar ? '1' : '0');
  { const campo = chave === 'FILA_ATIVA_LIGADA' ? 'ativa' : 'hap', V = retrabVend_() || retrabVendSemente_(), pool = retrabPool_();   // v189: "para todos" = todos os vendedores (inclusive Guilherme)
    const tot = Number(props.getProperty(chQtd) || 0), base = Math.floor(tot / Math.max(pool.length, 1)); let resto = tot - base * pool.length;
    pool.forEach(v => { V[v] = V[v] || { hap: 0, ativa: 0 }; V[v][campo] = ligar ? base + (resto > 0 ? 1 : 0) : 0; if (ligar && resto > 0) resto--; });
    retrabVendGravar_(V); if (campo === 'hap') props.deleteProperty('TROCA_DIA_GIL'); }
  if (chave === 'FILA_ATIVA_LIGADA') props.deleteProperty('RETRAB_ENVIO_DIA'); else props.deleteProperty('TROCA_DIA');
  let qtd = 0; try { const m = chave === 'FILA_ATIVA_LIGADA' ? retrabQuantidades_() : trocaQuantidades_(); Object.keys(m).forEach(v => { qtd += m[v]; }); } catch (e) {}
  const ui = SpreadsheetApp.getUi();
  ui.alert(ligar ? `✅ FILA ABERTA: ${nome}` : `⛔ FILA FECHADA: ${nome}`,
    ligar ? `${Number(props.getProperty(chQtd) || 0)} lead(s) por dia no total, ~${Math.floor(Number(props.getProperty(chQtd) || 0) / Math.max(retrabPool_().length, 1))} para cada um dos ${retrabPool_().length} vendedores (Mogi, Consolação e Guilherme). Para mudar só de alguém: "👥 Retrabalho POR VENDEDOR".\nEnvia em dia útil a partir das ${retrabCfg_().horaEnvio}h (se já passou das ${retrabCfg_().horaEnvio}h hoje, começa em até 5 min).\nPara mandar na hora, use "… enviar agora" no menu.`
      : 'Nenhum lead novo dessa fila será enviado até você abrir de novo. O que já foi enviado continua com os vendedores.', ui.ButtonSet.OK);
  try { gravarStatus_(); } catch (e) {}
}
function abrirFilaHapvidaMenu() { filaTorneiraMenu_('FILA_HAP_LIGADA', true, 'retrabalho Hapvida (troca de equipe)', 8); }
function fecharFilaHapvidaMenu() { filaTorneiraMenu_('FILA_HAP_LIGADA', false, 'retrabalho Hapvida (troca de equipe)', 8); }
function abrirFilaCarteiraMenu() { filaTorneiraMenu_('FILA_ATIVA_LIGADA', true, 'retrabalho carteira ativa (abordagem ativa)', 3); }
function fecharFilaCarteiraMenu() { filaTorneiraMenu_('FILA_ATIVA_LIGADA', false, 'retrabalho carteira ativa (abordagem ativa)', 3); }

// ===================== v134: status interno da Hapvida por card (para "aguardando pagamento" e "aguardando vigência") =====================
/** card → código do status da proposta na Hapvida (3 aguardando pagamento · 12 assinado · 8 autorizado · 9 processado …). */
function hapStatusPorDeal_() {
  const m = {}, cod = s => { const x = String(s || '').match(/^\s*(\d+)/); if (x) return Number(x[1]); const t = semAcento_(s);
    return /processad/.test(t) ? 9 : /autorizad/.test(t) ? 8 : /aguardando pagamento/.test(t) ? 3 : /assinad/.test(t) ? 12 : null; };
  try { const a = SpreadsheetApp.getActive().getSheetByName(ABA_ORC); if (a && a.getLastRow() > 1) a.getRange(2, 1, a.getLastRow() - 1, 8).getValues().forEach(r => { const d = String(r[7] || ''), k = cod(r[4]); if (d && k != null) m[d] = k; }); } catch (e) {}
  try { const a = SpreadsheetApp.getActive().getSheetByName('_implantacao'); if (a && a.getLastRow() > 1) a.getRange(2, 1, a.getLastRow() - 1, 8).getValues().forEach(r => { const d = String(r[7] || ''), k = cod(r[3]); if (d && k != null) m[d] = k; }); } catch (e) {}
  return m;
}

// ===================== v135: AVISO AOS GESTORES — +5 DIAS EM AGUARDANDO DOCUMENTAÇÃO =====================
/** Um e-mail por equipe (só Mogi → Valdecir e Consolação → Joana), com os cards abertos há mais de 5 dias em Aguardando documentação. */
function avisoAgDoc5_(teste) {
  const agora = new Date(), foto = lerFotoFunil_(), pl = leadsDaPlanilha_();
  const reg = SpreadsheetApp.getActive().getSheetByName(CFG.ABA_REG), leadDoDeal = {};
  if (reg) lerRegistros_(reg).forEach(r => { if (r[7]) leadDoDeal[String(r[7])] = String(r[0]); });
  let mapaV = {}; try { mapaV = JSON.parse(PropertiesService.getScriptProperties().getProperty('PIPERUN_VENDEDORAS') || '{}'); } catch (e) {}
  const vendDoPR = {}; Object.keys(mapaV).forEach(v => { vendDoPR[semAcento_(mapaV[v].nome)] = v; });
  const nomeV = n => vendDoPR[semAcento_(n)] || nomeVendedora_(n) || String(n || '');
  const brl = v => 'R$ ' + (Math.round((Number(v) || 0) * 100) / 100).toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  const por = {};
  foto.forEach(f => {
    if (String(f[6]) !== 'Aberta' || painelEtapa_(f[3]) !== 'Aguardando documentação') return;
    const ds = f[8] instanceof Date ? f[8] : retrabData_(f[8]); if (!ds) return;
    const dias = Math.floor((agora.getTime() - ds.getTime()) / 86400000); if (dias <= 5) return;
    const v = nomeV(f[4]), u = unidadeDe_(v); if (!u || (u.nome !== 'Mogi' && u.nome !== 'Consolação')) return;
    const L = pl[leadDoDeal[String(f[0])]] || {};
    (por[u.nome] = por[u.nome] || { u, itens: [] }).itens.push({ id: String(f[0]), cli: L.nome || String(f[1] || '').split('|')[0].trim(), tel: L.telFmt || '', vend: v, dias, desde: ds, valor: Number(f[5]) || 0 });
  });
  let enviados = 0;
  Object.keys(por).forEach(k => {
    const { u, itens } = por[k]; if (!itens.length) return;
    itens.sort((a, b) => b.dias - a.dias);
    const para = teste ? destinatarios_('EMAIL_ERRO') : emailGestor_(u); if (!para) return;
    const tot = itens.reduce((s, x) => s + x.valor, 0), td = 'padding:7px 9px;border-bottom:1px solid #E5E7EB;font-size:13px;';
    const html = `<div style="font-family:Arial,sans-serif;max-width:820px;">
      <div style="background:#7F1D1D;color:#fff;padding:14px 18px;border-radius:10px 10px 0 0;"><div style="font-size:12px;letter-spacing:.06em;text-transform:uppercase;opacity:.85">Equipe ${esc_(u.nome)} · ${Utilities.formatDate(agora, CFG.TZ, 'dd/MM/yyyy')}</div>
      <div style="font-size:20px;font-weight:bold;margin-top:4px;">${itens.length} cliente(s) há mais de 5 dias em Aguardando documentação</div><div style="font-size:13px;margin-top:2px;">${brl(tot)}/mês parados esperando documento</div></div>
      <div style="border:1px solid #E5E7EB;border-top:0;padding:14px 18px;border-radius:0 0 10px 10px;">
      <p style="font-size:13px;color:#374151;margin:0 0 10px;">${esc_(u.gestor || 'Gestor(a)')}, esses clientes já estão há mais de 5 dias esperando documentação. Vale cobrar o(a) vendedor(a) hoje para não perder a venda.</p>
      <table style="border-collapse:collapse;width:100%;"><tr style="background:#F3F4F6;"><th style="${td}text-align:left">Cliente</th><th style="${td}text-align:left">Telefone</th><th style="${td}text-align:left">Vendedor(a)</th><th style="${td}text-align:right">Dias parado</th><th style="${td}text-align:right">Valor</th><th style="${td}">Card</th></tr>
      ${itens.map(x => `<tr><td style="${td}"><b>${esc_(x.cli)}</b></td><td style="${td}">${esc_(x.tel)}</td><td style="${td}">${esc_(x.vend)}</td><td style="${td}text-align:right;color:#B91C1C;font-weight:bold">${x.dias} dias</td><td style="${td}text-align:right">${brl(x.valor)}</td><td style="${td}text-align:center"><a href="https://app.pipe.run/v2/pipeline/deal/${x.id}">abrir</a></td></tr>`).join('')}
      </table><p style="font-size:11px;color:#9CA3AF;margin-top:12px;">Envio automático em dia útil, às ${CFG.HORA_RELATORIO}. Contagem em dias corridos desde que o card entrou em Aguardando documentação. Uso interno — não encaminhe.</p></div></div>`;
    if (enviar_(para, `${teste ? '[TESTE] ' : ''}⏳ ${itens.length} em Aguardando documentação há +5 dias — Equipe ${u.nome}`, html)) enviados++;
  });
  return enviados;
}
function avisoAgDoc5Menu() { const n = avisoAgDoc5_(true); SpreadsheetApp.getUi().alert(n ? `✅ Teste enviado para você (${n} e-mail(s), um por equipe que tem caso).` : 'Nenhum card há mais de 5 dias em Aguardando documentação em Mogi ou Consolação agora.'); }

// ===================== v136: AUTOCORREÇÕES (rodam sozinhas a cada 30 min, sem ação humana) =====================
// 1) Proposta PROCESSADA na Hapvida (= implantada) com o card ainda em EM CONTRATO → move para IMPLANTADO.
// 2) Proposta PROCESSADA com o card PERDIDO → reabre como ganho e põe em IMPLANTADO.
// 3) Card EXCLUÍDO no PipeRun (lead válido) → o lead volta para a criação de card (mesma vendedora, mesma data de chegada).
// 4) Card positivo sem vidas registradas → grava as vidas informadas no lead (ou 1, o mínimo); proposta/ASI corrigem depois se tiverem o número real.
// 5) Card duplicado do mesmo lead (criado 2x) → fica com quem recebeu (autorizado pelo Kalyl) e é registrado; o lead conta 1x só.
// Tudo fica anotado na aba oculta _auto_correcoes e na linha "Autocorreções" do Status.
const ABA_AUTO = '_auto_correcoes';
function autoLog_(linhas) {
  if (!linhas.length) return;
  const a = abaOculta_(ABA_AUTO, ['Quando', 'Correção', 'Oportunidade', 'Lead', 'Detalhe', 'Resultado']);
  const ini = a.getLastRow() + 1; garantirLinhas_(a, ini + linhas.length - 1); a.getRange(ini, 1, linhas.length, 6).setValues(linhas);
}
function autoResumo_() {
  const r = asiJson_(PropertiesService.getScriptProperties().getProperty('AUTO_CORR_RES') || 'null');
  if (!r) return 'ainda não rodou';
  return `última verificação ${Utilities.formatDate(new Date(r.ts), CFG.TZ, 'dd/MM HH:mm')} · movidos p/ Implantado: ${r.implantados || 0} · perdidos reabertos: ${r.reabertos || 0} · cards excluídos recriados: ${r.recriados || 0} · vidas preenchidas: ${r.vidas || 0} · duplicados registrados: ${r.duplicados || 0}`;
}
function autoCorrecoes_(props, t0, forcar) {
  t0 = t0 || Date.now();
  if (!props.getProperty('PIPERUN_TOKEN') || cotaEsgotada_(props)) return null;
  if (!forcar && !contaLivre_(props)) return null;                                       // v162: qualquer conta com cota (horário compartilhado: não duplica)
  if (!forcar && Date.now() - Number(props.getProperty('AUTO_CORR_ULTIMA') || 0) < (CFG.AUTO_CORR_MIN || 30) * 60000) return null;
  const foto = lerFotoFunil_(); if (foto.length < (CFG.AUTO_CORR_FOTO_MIN || 200)) return null;   // foto incompleta: não mexe em nada
  props.setProperty('AUTO_CORR_ULTIMA', String(Date.now()));
  const log = [], res = { implantados: 0, reabertos: 0, recriados: 0, vidas: 0, duplicados: 0, vidasMovidas: 0 };
  try { autoImplantar_(props, foto, log, res, t0); } catch (e) { Logger.log('Auto implantar: ' + e); marcarCota_(props, e); }
  try { autoVidas_(foto, log, res); } catch (e) { Logger.log('Auto vidas: ' + e); }
  try { reparaCardsExcluidos_(props, foto, log, res, t0); } catch (e) { Logger.log('Cards excluídos: ' + e); marcarCota_(props, e); }
  try { autoDuplicados_(props, log, res); } catch (e) { Logger.log('Duplicados: ' + e); }
  try { autoLog_(log); } catch (e) { Logger.log('Log autocorreções: ' + e); }
  props.setProperty('AUTO_CORR_RES', JSON.stringify(Object.assign({ ts: Date.now() }, res)));
  return res;
}
function autoQuando_() { return Utilities.formatDate(new Date(), CFG.TZ, 'dd/MM/yyyy HH:mm'); }
function autoValor_(v) { return typeof v === 'number' ? v : Number(String(v || '').replace(/\./g, '').replace(',', '.')) || 0; }
function autoImplantar_(props, foto, log, res, t0) {
  const HSD = hapStatusPorDeal_(), feitos = asiJson_(props.getProperty('AUTO_IMPL_FEITOS') || '{}') || {};
  const CANC = cancelamentos_();   // v171: a equipe cancelou (positivo → Perdido): não reabre
  const alvos = foto.filter(f => { const id = String(f[0]); if (HSD[id] !== 9 || (feitos[id] || 0) >= 3 || /outra\s*promotoria/.test(semAcento_(String(f[3] || '')))) return false;
    if (CANC[id] && (/perdid/i.test(String(f[6] || '')) || /perdid|ponto\s*de\s*atencao/.test(semAcento_(f[3])))) return false;
    return /perdid/i.test(String(f[6] || '')) || painelEtapa_(f[3]) === 'Em contrato'; });
  if (!alvos.length) return;
  const etapas = {}, vid = vidasMapa_(), plA = leadsDaPlanilha_(), telDe = {};
  try { lerRegistros_(SpreadsheetApp.getActive().getSheetByName(CFG.ABA_REG)).forEach(r => { if (r[7]) { const L = plA[String(r[0])] || {}; telDe[String(r[7])] = L.tel || L.telFmt || r[2]; } }); } catch (e) {}
  let n = 0;
  for (const f of alvos) {
    if (n >= (CFG.AUTO_IMPL_MAX || 15) || Date.now() - t0 > 270000) break;
    const id = String(f[0]); feitos[id] = (feitos[id] || 0) + 1; n++;
    try {
      if (telDe[id] && props.getProperty('ASI_EMAIL')) { const pr = promotoriaDoTel_(props, telDe[id]);   // v144: só vira Implantado nosso se a Roseli for a promotora
        if (pr && pr.tipo === 'outra') { outraMover_(props, telChave_(telDe[id]), telDe[id], primeiroNome_(String(f[1] || '').split('|')[0]), pr, log); feitos[id] = 99; continue; } }
      const j = pr_('get', '/deals/' + id), d = (j && j.data && (j.data.data || j.data)) || {}; if (!d.id) continue;
      const p = String(d.pipeline_id);
      if (!etapas[p]) { etapas[p] = {}; prLista_(pr_('get', `/stages?show=200&pipeline_id=${p}`)).forEach(e => { etapas[p][String(e.id)] = String(e.name || '').trim(); }); }
      const atual = etapas[p][String(d.stage_id)] || String(f[3] || ''), perdido = situacaoDeal_(d) === 'Perdida';
      const jaImpl = /implant|pos.?venda|pago/.test(semAcento_(atual));
      if (jaImpl && !perdido) { feitos[id] = 99; continue; }                               // a vendedora já moveu
      if (!perdido && !/em contrato/.test(semAcento_(atual))) { feitos[id] = 99; continue; } // saiu de Em contrato por conta própria: não mexe
      const alvo = jaImpl ? '' : Object.keys(etapas[p]).find(k => /^IMPLANTADO$/i.test(etapas[p][k]));
      if (!jaImpl && !alvo) { log.push([autoQuando_(), 'Processado → Implantado', id, primeiroNome_(String(f[1] || '').split('|')[0]), 'funil sem a etapa IMPLANTADO', 'não feito']); continue; }
      const corpo = { status: modeloGanho_(props, foto) }; if (alvo) corpo.stage_id = Number(alvo);
      pr_('put', '/deals/' + id, corpo);
      let d2 = {}; try { const g = pr_('get', '/deals/' + id); d2 = (g && g.data && (g.data.data || g.data)) || {}; } catch (e) {}
      if (perdido && situacaoDeal_(d2) === 'Perdida') {                                    // PipeRun não reabre direto: abre e depois ganha
        try { pr_('put', '/deals/' + id, { status: 0 }); pr_('put', '/deals/' + id, corpo); const g = pr_('get', '/deals/' + id); d2 = (g && g.data && (g.data.data || g.data)) || {}; } catch (e) {}
      }
      const ok = situacaoDeal_(d2) !== 'Perdida' && (!alvo || String(d2.stage_id) === String(alvo));
      const v = vid(id);
      if (ok) {
        feitos[id] = 99; if (perdido) res.reabertos++; else res.implantados++; res.vidasMovidas += v;
        try { pr_('post', '/notes', { deal_id: Number(id), text: `✅ <b>Movido para IMPLANTADO automaticamente</b><br>A proposta está <b>Processada</b> na Hapvida (implantada).${perdido ? ' O card estava como PERDIDO e foi reaberto como ganho.' : ''} Antes estava em ${esc_(atual)}.` }); } catch (e) {}
      }
      log.push([autoQuando_(), perdido ? 'Processado na Hapvida mas card Perdido → reaberto em Implantado' : 'Processado na Hapvida → Em contrato para Implantado', id, primeiroNome_(String(f[1] || '').split('|')[0]),
        `${atual} → IMPLANTADO · ${v} vida(s) · ${brl_(autoValor_(f[5]))} · ${f[4] || ''}`, ok ? 'feito' : 'PipeRun não confirmou — tenta de novo na próxima verificação']);
    } catch (e) { Logger.log('Auto implantar ' + id + ': ' + e); if (/429|cota|quota/i.test(String(e))) break; }
  }
  props.setProperty('AUTO_IMPL_FEITOS', JSON.stringify(feitos));
}
function autoVidas_(foto, log, res) {
  const a = SpreadsheetApp.getActive().getSheetByName(ABA_VIDAS), tem = {};
  if (a && a.getLastRow() > 1) a.getRange(2, 1, a.getLastRow() - 1, 2).getValues().forEach(r => { if (r[0] && Number(r[1]) > 0) tem[String(r[0])] = 1; });
  const reg = SpreadsheetApp.getActive().getSheetByName(CFG.ABA_REG), leadDe = {}, pl = leadsDaPlanilha_();
  if (reg) lerRegistros_(reg).forEach(r => { if (r[7]) leadDe[String(r[7])] = String(r[0]); });
  foto.forEach(f => {
    const id = String(f[0]), sit = String(f[6] || ''); if (tem[id] || /perdid/i.test(sit)) return;
    if (!(PAINEL_POSITIVAS.indexOf(painelEtapa_(f[3])) >= 0 || /ganh/i.test(sit))) return;
    const L = leadDe[id] ? pl[leadDe[id]] : null, n = L ? Number(precoFicha_(L, 'Vidas')) : 0;
    guardarVidas_(id, { n: n > 0 ? n : 1, fonte: n > 0 ? 'Planium' : 'mínimo' }); res.vidas++;
    log.push([autoQuando_(), 'Card positivo sem vidas → vidas preenchidas', id, primeiroNome_(String(f[1] || '').split('|')[0]), n > 0 ? `${n} vida(s) informadas no lead` : '1 vida (mínimo; o lead não informou)', 'feito']);
  });
  if (res.vidas) salvarVidas_();
}
function reparaCardsExcluidos_(props, foto, log, res, t0) {
  const reg = SpreadsheetApp.getActive().getSheetByName(CFG.ABA_REG); if (!reg) return;
  const naFoto = {}; foto.forEach(f => { naFoto[String(f[0])] = 1; });
  const vistos = asiJson_(props.getProperty('AUTO_EXISTE') || '{}') || {}, recri = asiJson_(props.getProperty('AUTO_RECRIADOS') || '{}') || {};
  const pl = leadsDaPlanilha_(), regs = lerRegistros_(reg); let gets = 0;
  const e404 = e => /HTTP 404/.test(String((e && e.message) || e));
  for (let i = 0; i < regs.length; i++) {
    const r = regs[i], deal = String(r[7] || ''), lead = String(r[0] || '');
    if (r[3] !== 'Verdadeiro' || !deal || naFoto[deal] || !pl[lead]) continue;
    if (vistos[deal] && Date.now() - vistos[deal] < 7 * 86400000) continue;                // existe em outro funil: confere de novo em 7 dias
    if ((recri[lead] || []).length >= 2) continue;                                         // já recriado 2x: não entra em looping
    if (gets >= (CFG.AUTO_EXCL_MAX || 10) || Date.now() - t0 > 270000) break;
    gets++;
    let existe = true;
    try { const j = pr_('get', '/deals/' + deal), d = (j && j.data && (j.data.data || j.data)) || {}; existe = !!d.id && !d.deleted_at && !d.deleted; }
    catch (e) { if (e404(e)) existe = false; else continue; }
    if (existe) { vistos[deal] = Date.now(); continue; }
    let pessoa = String(r[6] || '');
    if (pessoa) try { const jp = pr_('get', '/persons/' + pessoa), dp = (jp && jp.data && (jp.data.data || jp.data)) || {}; if (!dp.id || dp.deleted_at) pessoa = ''; } catch (e) { if (e404(e)) pessoa = ''; }
    reg.getRange(i + 2, 7, 1, 3).setValues([[pessoa, '', '']]);                              // sem card → o envio cria de novo (mesma vendedora, mesma data de chegada)
    try { if (reg.getMaxColumns() >= 12) reg.getRange(i + 2, 12).setValue(''); if (reg.getMaxColumns() >= 13) reg.getRange(i + 2, 13).setValue(''); } catch (e) {}
    (recri[lead] = recri[lead] || []).push(deal); res.recriados++;
    log.push([autoQuando_(), 'Card excluído no PipeRun → card recriado', deal, primeiroNome_(pl[lead].nome || ''), `lead ${lead} · volta para ${pl[lead].vendedora || 'a vendedora da planilha'} com a data original de chegada`, 'card novo nesta rodada ou na próxima']);
  }
  props.setProperty('AUTO_EXISTE', JSON.stringify(vistos)); props.setProperty('AUTO_RECRIADOS', JSON.stringify(recri));
}
function autoDuplicados_(props, log, res) {
  const reg = SpreadsheetApp.getActive().getSheetByName(CFG.ABA_REG); if (!reg) return;
  const regs = lerRegistros_(reg), orig = {}, vistos = asiJson_(props.getProperty('AUTO_DUP_VISTOS') || '{}') || {};
  regs.forEach(r => { if (r[3] === 'Verdadeiro' && r[7]) orig[String(r[0])] = String(r[7]); });
  regs.forEach(r => {
    const deal = String(r[7] || ''), lead = String(r[0] || '');
    if (r[3] === 'Verdadeiro' || !deal || !orig[lead] || orig[lead] === deal || vistos[deal]) return;
    vistos[deal] = Date.now(); res.duplicados++;
    log.push([autoQuando_(), 'Card duplicado do mesmo lead', deal, lead, `card original ${orig[lead]} · o duplicado fica com ${r[8] || 'quem recebeu'} (distribuído); o lead conta 1x só`, 'registrado']);
  });
  props.setProperty('AUTO_DUP_VISTOS', JSON.stringify(vistos));
}
/** Menu: roda as autocorreções agora (mesmo fora do intervalo de 30 min). */
function autoCorrecoesAgora() {
  const props = PropertiesService.getScriptProperties(), r = autoCorrecoes_(props, Date.now(), true);
  try { gravarStatus_(); } catch (e) {}
  SpreadsheetApp.getUi().alert(r ? autoResumo_() + '\n\nDetalhes na aba oculta _auto_correcoes.' : 'Não rodou agora (PipeRun sem token, cota do dia no limite ou foto do funil ainda incompleta).');
}

// ===================== v138: VENDAS FORA DO PROJETO LANÇADAS À MÃO NO PIPERUN =====================
// Card que não veio da planilha Hapvida, nem da troca de equipe, nem da fila de abordagem ativa (essa já conta pela fila)
// e está em EM CONTRATO ou IMPLANTADO (ou depois) ou marcado como GANHO nos funis das equipes → venda FORA DO PROJETO (TV, gerencial e Desempenho — Não Hapvida).
// Regra do Kalyl (10/11): TODO card vale. Projeto Hapvida = card que veio da planilha (ou da troca de equipe); qualquer outro card que fechou = fora do projeto,
// independente de origem, título ou de quem criou. Busca a cada 1h (só as etapas Em contrato/Implantado e os ganhos de cada funil).
const ABA_FORA_MAN = '_fora_manual';
const FORA_MAN_COLS = ['Card', 'Vendedor(a)', 'Título', 'Funil', 'Etapa', 'Situação', 'Valor', 'Entrou em', 'Na última busca', 'Atualizado em'];
function foraManualAtualizar_(props, forcar) {
  if (!props.getProperty('PIPERUN_TOKEN') || cotaRecusada_(props)) return null;
  if (!forcar && Date.now() - Number(props.getProperty('FORA_MAN_TS') || 0) < (CFG.FORA_MAN_MIN || 60) * 60000) return null;
  let mapaV = {}; try { mapaV = JSON.parse(props.getProperty('PIPERUN_VENDEDORAS') || '{}'); } catch (e) {}
  const porId = {}; Object.keys(mapaV).forEach(v => { if (mapaV[v] && mapaV[v].id) porId[String(mapaV[v].id)] = v; });
  if (!Object.keys(porId).length) return null;
  const ss = SpreadsheetApp.getActive(), nossos = {};
  try { const reg = ss.getSheetByName(CFG.ABA_REG); if (reg) lerRegistros_(reg).forEach(r => { if (r[7]) nossos[String(r[7])] = 1; }); } catch (e) {}
  try { const t = ss.getSheetByName(ABA_TROCA); if (t && t.getLastRow() > 1) t.getRange(2, 1, t.getLastRow() - 1, 9).getValues().forEach(r => { if (r[0] !== '') nossos[String(r[0])] = 1; if (r[8] !== '') nossos[String(r[8])] = 1; }); } catch (e) {}
  try { const a = ss.getSheetByName(ABA_ATIVA_ST); if (a && a.getLastRow() > 1) a.getRange(2, 1, a.getLastRow() - 1, 1).getValues().forEach(r => { if (r[0] !== '') nossos[String(r[0])] = 1; }); } catch (e) {}
  try { if (props.getProperty('RETRAB_PLANILHA')) retrabLerEnviados_(retrabAbaEnviados_()).forEach(e => { if (e[1]) nossos[String(e[1])] = 1; }); } catch (e) {}
  const funis = {}; funis[String(props.getProperty('PIPERUN_PIPELINE') || '')] = 1;
  (CFG.UNIDADES || []).forEach(u => { try { const f = funilUnidade_(props, u); if (f && f.pipeline) funis[String(f.pipeline)] = 1; } catch (e) {} });
  delete funis[''];
  props.setProperty('FORA_MAN_TS', String(Date.now()));
  const achados = {}; let completo = true;
  Object.keys(funis).forEach(p => {
    try {
      const ets = prLista_(pr_('get', `/stages?show=200&pipeline_id=${p}`)), nomeEt = {};
      ets.forEach(e => { nomeEt[String(e.id)] = String(e.name || '').trim(); });
      const alvo = ets.filter(e => { const pe = painelEtapa_(String(e.name || '')); return pe === 'Em contrato' || pe === 'Implantado'; }).map(e => String(e.id));   // v170: Standby não é fechado
      const pega = d => {
        if (!d || !d.id || String(d.pipeline_id) !== p || (alvo.indexOf(String(d.stage_id)) < 0 && situacaoDeal_(d) !== 'Ganha')) return;   // Em contrato/Implantado OU marcado como ganho
        const id = String(d.id); if (nossos[id] || situacaoDeal_(d) === 'Perdida') return;
        const v = porId[String(d.owner_id || '')]; if (!v) return;
        if (!(valorDeal_(d) > 0)) return;                                                    // v143: card sem valor (registro/controle, ex.: "SMS AMIL" com R$ 0) não é venda
        const entrou = situacaoDeal_(d) === 'Ganha' ? retrabDataDeal_(d, ['closed_at', 'created_at']) : retrabDataDeal_(d, ['created_at']);   // v143: data real (card antigo não vira venda do mês)
        achados[id] = { v, titulo: String(d.title || ''), funil: p, etapa: nomeEt[String(d.stage_id)] || '', sit: situacaoDeal_(d), valor: valorDeal_(d), entrou };
      };
      // tenta filtrar pela etapa; se o PipeRun ignorar o filtro, lê o funil inteiro (até 60 páginas de 50)
      let filtroOk = true;
      for (const st of alvo) {
        for (let pag = 1; pag <= 5; pag++) {
          const l = prLista_(pr_('get', `/deals?show=200&page=${pag}&pipeline_id=${p}&stage_id=${st}`));
          if (l.some(d => String(d.stage_id) !== st)) { filtroOk = false; break; }
          l.forEach(pega); if (l.length < 50) break;   // o PipeRun devolve no máx. 50 por página
        }
        if (!filtroOk) break;
      }
      if (filtroOk) for (let pag = 1; pag <= 10; pag++) {                                  // + cards marcados como GANHO em qualquer etapa
        const l = prLista_(pr_('get', `/deals?show=200&page=${pag}&pipeline_id=${p}&status=1`));
        if (l.some(d => situacaoDeal_(d) !== 'Ganha')) { filtroOk = false; break; }
        l.forEach(pega); if (l.length < 50) break;
      }
      const kFull = 'FORA_MAN_FULL_' + p;   // sem filtro no PipeRun: lê o funil inteiro só a cada 6h (economia de cota)
      if (!filtroOk && Date.now() - Number(props.getProperty(kFull) || 0) < 6 * 3600000) { completo = false; return; }
      if (!filtroOk) props.setProperty(kFull, String(Date.now()));
      if (!filtroOk) for (let pag = 1; pag <= 60; pag++) { const l = prLista_(pr_('get', `/deals?show=200&page=${pag}&pipeline_id=${p}`)); l.forEach(pega); if (l.length < 50) break; if (pag === 60) completo = false; }
    } catch (e) { completo = false; Logger.log('Fora do projeto (manual) funil ' + p + ': ' + e); }
  });
  const aba = abaOculta_(ABA_FORA_MAN, FORA_MAN_COLS), n = aba.getLastRow(), st = {}, agora = new Date();
  if (n > 1) aba.getRange(2, 1, n - 1, FORA_MAN_COLS.length).getValues().forEach(r => { if (r[0] !== '') st[String(r[0])] = r; });
  Object.keys(st).forEach(id => { if (!achados[id] && completo) { st[id][8] = 'não'; st[id][9] = agora; } });   // saiu de Em contrato/Implantado ou foi perdido: deixa de contar
  let novos = 0;
  Object.keys(achados).forEach(id => { const a = achados[id], r = st[id];
    if (!r) novos++;
    st[id] = [id, a.v, a.titulo, a.funil, a.etapa, a.sit, a.valor, a.entrou || (r && r[7] ? r[7] : agora), 'sim', agora]; });
  const linhas = Object.keys(st).map(k => st[k]);
  if (n > 1) aba.getRange(2, 1, n - 1, FORA_MAN_COLS.length).clearContent();
  if (linhas.length) { garantirLinhas_(aba, linhas.length + 1); aba.getRange(2, 1, linhas.length, FORA_MAN_COLS.length).setValues(linhas); }
  const CC = cicloImpl_(new Date()), ativos = linhas.filter(r => r[8] === 'sim' && Number(r[6]) > 0 && (() => { const e = retrabData_(r[7]); return e && cicloImpl_(e).chave === CC.chave && Utilities.formatDate(e, CFG.TZ, 'yyyy-MM-dd') >= CC.ini; })());
  props.setProperty('FORA_MAN_RES', JSON.stringify({ ts: Date.now(), ativos: ativos.length, valor: ativos.reduce((s, r) => s + (Number(r[6]) || 0), 0), novos }));
  return { ativos: ativos.length, novos };
}
/** Vendas manuais fora do projeto que contam no mês atual, por vendedor(a): { v: { qtd, valor } }. */
function foraManualPorVendedor_() {
  const out = {}; const a = SpreadsheetApp.getActive().getSheetByName(ABA_FORA_MAN); if (!a || a.getLastRow() < 2) return out;
  const C = cicloImpl_(new Date()), ciclo = C.chave;
  a.getRange(2, 1, a.getLastRow() - 1, FORA_MAN_COLS.length).getValues().forEach(r => {
    if (r[0] === '' || r[8] !== 'sim' || !(Number(r[6]) > 0)) return; const ent = retrabData_(r[7]); if (!ent || cicloImpl_(ent).chave !== ciclo || Utilities.formatDate(ent, CFG.TZ, 'yyyy-MM-dd') < C.ini) return;   // v143: antes do início do mês/projeto não conta
    const v = String(r[1]); const x = out[v] = out[v] || { qtd: 0, valor: 0 }; x.qtd++; x.valor += Number(r[6]) || 0; });
  return out;
}
function foraManualResumo_() {
  const r = asiJson_(PropertiesService.getScriptProperties().getProperty('FORA_MAN_RES') || 'null');
  return r ? `${Utilities.formatDate(new Date(r.ts), CFG.TZ, 'dd/MM HH:mm')}: ${r.ativos} card(s) fora do projeto fechado(s) (Em contrato, Implantado ou ganho) · ${brl_(r.valor)} · ${r.novos} nova(s) nesta busca` : 'ainda não rodou';
}
/** Menu: busca agora as vendas fora do projeto lançadas à mão. */
function foraManualAgora() {
  const props = PropertiesService.getScriptProperties(), r = foraManualAtualizar_(props, true);
  try { painelNaoHapvida_(); } catch (e) {}
  try { gravarStatus_(); } catch (e) {}
  try { tvAtualizarCache_(); } catch (e) {}
  SpreadsheetApp.getUi().alert(r ? foraManualResumo_() + '\n\nDetalhes na aba oculta _fora_manual. A TV mostra na próxima atualização (até 2 min).' : 'Não rodou agora (PipeRun sem token ou cota recusada).');
}

// ===================== v140: CARD DA TROCA DE EQUIPE = "ATIVA HAPVIDA | Nome | Tel" =====================
// Pedido do Kalyl (10/11): retrabalho da Hapvida tem que ser reconhecido no título. "Hapvida | …" = lead NOVO chegando do portal;
// "ATIVA HAPVIDA | …" = lead da Hapvida que já foi atendido por outra equipe (retrabalho). Os cards da troca já criados são renomeados sozinhos.
function trocaTitulo_(pj, nome, tel) { return `ATIVA ${String(CFG.PIPERUN_PROJETO).toUpperCase()}${pj ? ' PJ' : ''} | ${nome || 'Lead'} | ${tel}`; }
function trocaRenomear_(props, t0) {
  if (props.getProperty('TROCA_RENOME_V1') === 'ok' || !props.getProperty('PIPERUN_TOKEN') || cotaRecusada_(props)) return 0;
  const a = SpreadsheetApp.getActive().getSheetByName(ABA_TROCA); if (!a || a.getLastRow() < 2) { props.setProperty('TROCA_RENOME_V1', 'ok'); return 0; }
  const feitos = asiJson_(props.getProperty('TROCA_RENOME_FEITOS') || '{}') || {};
  const cards = a.getRange(2, 1, a.getLastRow() - 1, 9).getValues().filter(r => String(r[7]) === 'trocado' && r[8] !== '' && r[8] != null).map(r => String(r[8])).filter(id => !feitos[id]);
  let n = 0;
  for (const id of cards) {
    if (Date.now() - (t0 || Date.now()) > 240000 || n >= 120) break;
    try {
      const j = pr_('get', '/deals/' + id), d = (j && j.data && (j.data.data || j.data)) || {}; if (!d.id) { feitos[id] = 'sem card'; continue; }
      const t = String(d.title || '');
      if (/^ATIVA /i.test(t)) { feitos[id] = 'já estava'; continue; }
      const m = t.match(new RegExp('^\\s*' + CFG.PIPERUN_PROJETO + '(\\s+PJ)?\\s*\\|\\s*(.*)$', 'i'));
      const novo = m ? `ATIVA ${String(CFG.PIPERUN_PROJETO).toUpperCase()}${m[1] ? ' PJ' : ''} | ${m[2]}` : `ATIVA ${String(CFG.PIPERUN_PROJETO).toUpperCase()} | ${t}`;
      pr_('put', '/deals/' + id, { title: novo }); feitos[id] = 'renomeado'; n++;
    } catch (e) { Logger.log('Renomear troca ' + id + ': ' + e); if (/429/.test(String(e))) break; }
  }
  props.setProperty('TROCA_RENOME_FEITOS', JSON.stringify(feitos));
  if (!cards.some(id => !feitos[id])) props.setProperty('TROCA_RENOME_V1', 'ok');
  return n;
}
/** Menu: renomeia agora os cards da troca de equipe para "ATIVA HAPVIDA | …". */
function trocaRenomearAgora() {
  const props = PropertiesService.getScriptProperties(); props.deleteProperty('TROCA_RENOME_V1');
  const n = trocaRenomear_(props, Date.now());
  SpreadsheetApp.getUi().alert(`${n} card(s) da troca de equipe renomeados para "ATIVA HAPVIDA | Nome | Tel".` + (props.getProperty('TROCA_RENOME_V1') === 'ok' ? ' Todos prontos.' : ' Faltam alguns: continuam sozinhos nas próximas rodadas.'));
}

// ===================== v140: LEAD JÁ FECHADO NA HAPVIDA NÃO VAI PARA RETRABALHO (troca de equipe) =====================
// Pedido do Kalyl (10/11): proposta Processada no ASI = lead ganho → não retrabalha. Vale também para proposta em andamento na Hapvida
// (assinada, aguardando pagamento, auditoria médica, aguardando confirmação, autorizada). Confere pelo telefone do lead e pelo card.
// Prevenção: trocaPendentes_ pula esses leads. Correção: troca já feita com lead fechado → desfaz sozinha (card antigo volta como ganho
// em Implantado/Em contrato com a vendedora que vendeu; card novo do retrabalho é encerrado com o aviso "NÃO RETRABALHAR").
const HAP_FECHADO = [3, 5, 6, 8, 9, 12];
function hapCod_(s) { const x = String(s == null ? '' : s).match(/^\s*(\d+)/); if (x) return Number(x[1]); const t = semAcento_(s);
  return /processad/.test(t) ? 9 : /autorizad/.test(t) ? 8 : /aguardando pagamento/.test(t) ? 3 : /assinad/.test(t) ? 12 : /auditoria/.test(t) ? 5 : /aguardando confirma/.test(t) ? 6 : null; }
/** { porTel: chave → código, porDeal: card → código } das propostas FECHADAS/EM ANDAMENTO na Hapvida (o maior avanço vence). */
function hapFechados_() {
  const ss = SpreadsheetApp.getActive(), out = { porTel: {}, porDeal: {} }, rank = c => [12, 6, 5, 3, 8, 9].indexOf(c);
  const pos = (m, k, c) => { if (!k || HAP_FECHADO.indexOf(c) < 0) return; if (m[k] == null || rank(c) > rank(m[k])) m[k] = c; };
  try { const a = ss.getSheetByName(ABA_ORC); if (a && a.getLastRow() > 1) a.getRange(2, 1, a.getLastRow() - 1, 8).getValues().forEach(r => { const c = hapCod_(r[4]); pos(out.porTel, telChave_(r[0]) || telChave_(r[2]), c); pos(out.porDeal, String(r[7] || ''), c); }); } catch (e) {}
  try { const a = ss.getSheetByName(ABA_ORC_HIST); if (a && a.getLastRow() > 1) a.getRange(2, 1, a.getLastRow() - 1, 6).getValues().forEach(r => { const c = hapCod_(r[4] !== '' ? r[4] : r[5]); pos(out.porTel, telChave_(r[2]) || telChave_(r[3]), c); }); } catch (e) {}
  try { const a = ss.getSheetByName(ABA_IMPL); if (a && a.getLastRow() > 1) a.getRange(2, 1, a.getLastRow() - 1, 8).getValues().forEach(r => { pos(out.porDeal, String(r[7] || ''), hapCod_(r[3])); }); } catch (e) {}
  try { const m = asiJson_(PropertiesService.getScriptProperties().getProperty('HAP_TEL_FECH') || '{}') || {}; Object.keys(m).forEach(k => pos(out.porTel, k, Number(m[k]))); } catch (e) {}
  return out;
}
/** Guarda telefone → status das propostas fechadas/em andamento de TODO o ASI (inclusive as antigas, sem card ligado). */
function hapTelFechadosGravar_(contratos) {
  const props = PropertiesService.getScriptProperties(), m = asiJson_(props.getProperty('HAP_TEL_FECH') || '{}') || {};
  (contratos || []).forEach(c => { try { const st = asiStatus_(c), k = telChave_(c.phone); const cod = Number(st && st.codigo); if (k && HAP_FECHADO.indexOf(cod) >= 0) m[k] = cod; else if (k && m[k] != null && (cod === 2 || cod === 13)) delete m[k]; } catch (e) {} });
  props.setProperty('HAP_TEL_FECH', JSON.stringify(m));
}
function hapNomeStatus_(c) { return ({ 3: 'Aguardando pagamento', 5: 'Auditoria médica', 6: 'Aguardando confirmação', 8: 'Autorizado', 9: 'Processado', 12: 'Assinado' })[c] || ('status ' + c); }
function trocaDesfazerFechados_(props, t0) {
  if (!props.getProperty('PIPERUN_TOKEN') || cotaRecusada_(props)) return 0;
  const ss = SpreadsheetApp.getActive(), tab = ss.getSheetByName(ABA_TROCA); if (!tab || tab.getLastRow() < 2) return 0;
  const F = hapFechados_(), pl = leadsDaPlanilha_(), rows = tab.getRange(2, 1, tab.getLastRow() - 1, 11).getValues();
  const mant = asiJson_(props.getProperty('TROCA_MANTIDOS') || '{}') || {};
  const alvo = rows.map((r, i) => ({ r, i })).filter(({ r }) => {
    if (String(r[7]) !== 'trocado' || !r[8] || mant[String(r[8])]) return false; const L = pl[String(r[9])] || {};
    return F.porTel[telChave_(L.tel || L.telFmt)] != null || F.porDeal[String(r[8])] != null || F.porDeal[String(r[0])] != null; });
  if (!alvo.length) return 0;
  const reg = ss.getSheetByName(CFG.ABA_REG), regs = reg ? lerRegistros_(reg) : [], foto = lerFotoFunil_();
  const perda = modeloPerda_(props, foto), ganho = modeloGanho_(props, foto), etapas = {}, log = [];
  const ets = p => { if (!etapas[p]) { etapas[p] = {}; prLista_(pr_('get', `/stages?show=200&pipeline_id=${p}`)).forEach(e => { etapas[p][String(e.id)] = String(e.name || '').trim(); }); } return etapas[p]; };
  const ondeId = {}; abasMes_().forEach(a => { const m = mapaColunas_(a), k = a.getLastRow(); if (k < 2 || !m['ID'] || !m['Vendedora']) return;
    a.getRange(2, m['ID'], k - 1, 1).getValues().forEach((x, j) => { if (x[0] !== '' && !ondeId[String(x[0])]) ondeId[String(x[0])] = { a, linha: j + 2, col: m['Vendedora'] }; }); });
  const vAba = abaOculta_(ABA_RETRAB_VISTOS, ['ID oportunidade', 'Registrado em', 'Como']);
  let n = 0;
  for (const { r, i } of alvo) {
    if (Date.now() - (t0 || Date.now()) > 250000 || n >= 25) break;
    const velho = String(r[0]), novo = String(r[8]), lead = String(r[9]), L = pl[lead] || {}, vendAntes = String(r[10] || r[2] || '');
    const cod = F.porDeal[velho] != null ? F.porDeal[velho] : F.porDeal[novo] != null ? F.porDeal[novo] : F.porTel[telChave_(L.tel || L.telFmt)];
    try {
      if (HAP_CONFIRMADO.indexOf(cod) >= 0 && props.getProperty('ASI_EMAIL')) { const pr = promotoriaDoTel_(props, L.tel || L.telFmt);   // v144: venda de outra promotoria → funil próprio, não reabre como nossa
        if (pr && pr.tipo === 'outra') { outraMover_(props, telChave_(L.tel || L.telFmt), L.tel || L.telFmt, L.nome || '', pr, log); tab.getRange(i + 2, 8).setValue('outra promotoria — cards no funil VENDAS DE OUTRA PROMOTORIA'); n++; continue; } }
      const jn = pr_('get', '/deals/' + novo), dn = (jn && jn.data && (jn.data.data || jn.data)) || {};
      if (dn.id) {
        const etN = ets(String(dn.pipeline_id))[String(dn.stage_id)] || '', peN = painelEtapa_(etN);
        if (situacaoDeal_(dn) === 'Ganha' || peN === 'Em contrato' || peN === 'Standby' || peN === 'Implantado') {   // a vendedora nova já fechou: não desfaz
          mant[novo] = 1; log.push([autoQuando_(), 'Troca com lead já fechado na Hapvida', novo, primeiroNome_(L.nome || ''), `card novo já está em ${etN} — mantido`, 'mantido']); continue; }
        const corpoN = { title: `NÃO RETRABALHAR — já fechado na Hapvida (${hapNomeStatus_(cod)}) | ${L.nome || 'Lead'}`, status: perda.status }; if (perda.campo && perda.motivo !== '') corpoN[perda.campo] = perda.motivo;
        pr_('put', '/deals/' + novo, corpoN);
        try { pr_('post', '/notes', { deal_id: Number(novo), text: `⛔ <b>NÃO PRECISA RETRABALHAR</b><br>Este cliente já fechou com a Hapvida (proposta <b>${esc_(hapNomeStatus_(cod))}</b> no ASI) com ${esc_(primeiroNome_(vendAntes))}. Card enviado por engano na troca de equipe — encerrado automaticamente.` }); } catch (e) {}
      }
      { const lr = vAba.getLastRow() + 1; garantirLinhas_(vAba, lr); vAba.getRange(lr, 1, 1, 3).setValues([[novo, new Date(), 'troca desfeita — já fechado na Hapvida']]); }         // não entra na fila de retrabalho
      // card antigo volta: ganho, Em contrato (em andamento) ou Implantado (processado/autorizado), título original, vendedora que vendeu
      const jv = pr_('get', '/deals/' + velho), dv = (jv && jv.data && (jv.data.data || jv.data)) || {};
      if (dv.id) {
        const E = ets(String(dv.pipeline_id)), re = cod === 9 || cod === 8 ? /^IMPLANTADO$/i : /^EM CONTRATO$/i, st = Object.keys(E).find(k => re.test(E[k]));
        const corpoV = { status: ganho, title: String(dv.title || '').replace(/\s*·\s*perdido \(antes da troca de equipe\)\s*$/, '') }; if (st) corpoV.stage_id = Number(st);
        pr_('put', '/deals/' + velho, corpoV);
        let dv2 = {}; try { const g = pr_('get', '/deals/' + velho); dv2 = (g && g.data && (g.data.data || g.data)) || {}; } catch (e) {}
        if (situacaoDeal_(dv2) === 'Perdida') { try { pr_('put', '/deals/' + velho, { status: 0 }); pr_('put', '/deals/' + velho, corpoV); } catch (e) {} }
        try { pr_('post', '/notes', { deal_id: Number(velho), text: `✅ <b>Reaberto automaticamente</b><br>A proposta deste cliente está <b>${esc_(hapNomeStatus_(cod))}</b> na Hapvida (ASI): é venda sua. Tinha ido para retrabalho por engano — o card de retrabalho foi encerrado.` }); } catch (e) {}
      }
      // planilha e registros voltam para quem vendeu (o lead conta 1x, para ela)
      const k = regs.findIndex(x => String(x[7]) === novo);
      if (k >= 0) { reg.getRange(k + 2, 8, 1, 2).setValues([[velho, vendAntes]]); regs[k][7] = velho; }
      const o = ondeId[lead]; if (o && vendAntes) o.a.getRange(o.linha, o.col).setValue(vendAntes);
      try { const ia = ss.getSheetByName(ABA_IMPL); if (ia && ia.getLastRow() > 1) { const h = ia.getRange(2, 8, ia.getLastRow() - 1, 1).getValues(); h.forEach((x, j) => { if (String(x[0]) === novo) ia.getRange(j + 2, 8).setValue(velho); }); } } catch (e) {}
      try { const oa = ss.getSheetByName(ABA_ORC); if (oa && oa.getLastRow() > 1) { const h = oa.getRange(2, 8, oa.getLastRow() - 1, 1).getValues(); h.forEach((x, j) => { if (String(x[0]) === novo) oa.getRange(j + 2, 8).setValue(velho); }); } } catch (e) {}
      tab.getRange(i + 2, 8).setValue('desfeito — já fechado na Hapvida (' + hapNomeStatus_(cod) + ')');
      log.push([autoQuando_(), 'Lead já fechado na Hapvida tinha ido para retrabalho → troca desfeita', novo, primeiroNome_(L.nome || ''), `${hapNomeStatus_(cod)} no ASI · card de retrabalho (${r[4]}) encerrado · card ${velho} reaberto como ganho com ${vendAntes}`, 'feito']);
      n++;
    } catch (e) { Logger.log('Desfazer troca ' + novo + ': ' + e); if (/429/.test(String(e))) break; }
  }
  try { autoLog_(log); } catch (e) {}
  props.setProperty('TROCA_MANTIDOS', JSON.stringify(mant));
  if (n) props.setProperty('TROCA_DESFEITAS', String(Number(props.getProperty('TROCA_DESFEITAS') || 0) + n));
  return n;
}
/** Menu: confere agora se algum lead já fechado na Hapvida foi para retrabalho e desfaz. */
function trocaDesfazerAgora() {
  const props = PropertiesService.getScriptProperties(), n = trocaDesfazerFechados_(props, Date.now());
  try { gravarStatus_(); } catch (e) {}
  SpreadsheetApp.getUi().alert(n ? `${n} troca(s) desfeita(s): o cliente já tinha fechado com a Hapvida. O card antigo voltou como ganho para a vendedora que vendeu e o card de retrabalho foi encerrado ("NÃO RETRABALHAR"). Detalhes na aba oculta _auto_correcoes.` : 'Nenhuma troca com lead já fechado na Hapvida.');
}

// ===================== v142: RODADA EXTRA (menu) — atualiza tudo agora, mesmo com o freio de cota ligado =====================
function rodadaExtraAgora() {
  const ui = SpreadsheetApp.getUi(), lock = menuTrava_('rodadaExtra', [], 'RODADA EXTRA'); if (!lock) return;
  const t0 = Date.now(); let res = [];
  try { res = rodadaExtraPassos_(); } finally { lock.releaseLock(); }
  ui.alert('Rodada extra — ' + Math.round((Date.now() - t0) / 1000) + 's\n\n' + res.join('\n'));
}
function rodadaExtraPassos_() {
  const props = PropertiesService.getScriptProperties(), t0 = Date.now(), res = [];
  const passo = (nome, f) => { if (Date.now() - t0 > 240000) {   // v163: menu termina antes de 5 min; o que faltar roda nas rodadas seguintes
 res.push('⏭ ' + nome + ': sem tempo nesta execução (roda na próxima rodada)'); return; }
    try { const r = f(); res.push('✅ ' + nome + (r != null && typeof r !== 'object' ? ' (' + r + ')' : '')); } catch (e) { res.push('⚠️ ' + nome + ': ' + String(e.message || e).slice(0, 140)); } };
  try {
    props.setProperty('FUNIL_EXTRA_TS', '0');                                          // busca também os cards dos funis das equipes
    passo('Foto do funil (PipeRun)', () => { monitorarFunil_(); return Utilities.formatDate(new Date(), CFG.TZ, 'HH:mm'); });
    passo('Trocas de leads já fechados na Hapvida desfeitas', () => trocaDesfazerFechados_(props, t0));
    passo('Cards da troca renomeados para ATIVA HAPVIDA', () => { props.deleteProperty('TROCA_RENOME_V1'); return trocaRenomear_(props, t0); });
    passo('Vendas de outra promotoria (conferência no ASI)', () => { const r = outraVarredura_(props, t0, true, 60); return r ? `${r.consultas} conferidos, ${r.outras} de outra promotoria` : 'sem acesso'; });
    passo('Standby em aberto (desfaz ganho)', () => { const r = standbyReabrir_(props, 40, true); return r ? `${r.reabertos} reaberto(s) de ${r.alvo}` : 'sem token/cota'; });
    passo('Autocorreções', () => { const r = autoCorrecoes_(props, t0, true); return r ? `${r.implantados} p/ Implantado, ${r.reabertos} reabertos, ${r.recriados} recriados, ${r.vidas} vidas` : 'sem token/cota'; });
    passo('Vendas fora do projeto', () => { const r = foraManualAtualizar_(props, true); return r ? `${r.ativos} card(s)` : 'sem token/cota'; });
    passo('Datas de implantação (Hapvida: ASI + Planium)', () => { const r = implDatasAtualizar_(props, t0, true, 40); return r ? `ASI ${r.consultas} conferidos, ${r.achadas} com data · Planium ` + (r.planium ? `${r.planium.implantadas} implantada(s)` : 'sem acesso') : 'sem acesso'; });
    passo('Desempenho — Projeto Hapvida', () => { painelEquipes_(); return ''; });
    passo('Desempenho — Não Hapvida', () => { if (props.getProperty('RETRAB_PLANILHA')) painelNaoHapvida_(); return ''; });
    passo('TVs (equipes e gerencial)', () => { tvAtualizarCache_(); return 'atualizam na tela em até 2 min'; });
    try { gravarStatus_(); } catch (e) {}
  } catch (e) { res.push('⚠️ ' + String(e.message || e).slice(0, 140)); }
  return res;
}

// ===================== v164: PEDIDOS DO MENU NUNCA SE PERDEM =====================
// Se a automação estiver no meio de uma rodada, o comando do menu NÃO dá erro: vira um pedido guardado e a próxima rodada
// (em até 5 min, qualquer uma das 3 contas) faz ele primeiro. O resultado aparece na aba Status ("Pedidos do menu").
function menuPedir_(acao, args, nome) {
  const props = PropertiesService.getScriptProperties(), l = asiJson_(props.getProperty('PEDIDOS_MENU') || '[]') || [];
  l.push({ acao, args: args || [], nome: nome || acao, ts: Date.now() }); props.setProperty('PEDIDOS_MENU', JSON.stringify(l.slice(-20)));
  try { SpreadsheetApp.getUi().alert(`⏳ A automação está terminando uma rodada agora.\n\nSeu pedido "${nome || acao}" foi GUARDADO e será feito sozinho em até 5 minutos — não precisa rodar de novo.\nO resultado aparece na aba Status, linha "Pedidos do menu".`); } catch (e) {}
}
/** Trava para comandos do menu: espera até 20 s; se a rodada não terminar, guarda o pedido (não dá erro). */
function menuTrava_(acao, args, nome) { const lock = LockService.getScriptLock(); if (lock.tryLock(20000)) return lock; menuPedir_(acao, args, nome); return null; }
const MENU_ACOES = {
  rodadaExtra: () => rodadaExtraPassos_().join(' · '),
  valorMinimo: () => { const props = PropertiesService.getScriptProperties(); props.deleteProperty('VALOR_MIN_TENTOU'); props.setProperty('VALOR_MIN_URGENTE', '1'); return valoresMinimos_(props, 90) + ' card(s) com valor mínimo (o resto continua sozinho)'; },
  implDatas: () => { const r = implDatasAtualizar_(PropertiesService.getScriptProperties(), Date.now(), true, 150); try { painelImplantacao_(); } catch (e) {} return r ? `ASI ${r.consultas} conferidos, ${r.achadas} com data` : 'sem acesso'; },
  valoresOrcamento: () => { const r = valoresDoOrcamento_(); return `${r.preenchidos} valor(es) preenchido(s) de ${r.orcamentos} orçamentos`; },
  redistribuir: (origem, destinos) => { const r = redistribuirAgora_(origem, destinos, 200); return `${r.feitos} de ${r.total} Novo lead de ${origem} → ` + Object.keys(r.para).map(v => v.split(' ')[0] + ' ' + r.para[v]).join(', '); },
  equalizar: () => { equalizarExec_(); return 'Novo lead igualado dentro de cada time'; },
  donoPipeRun: () => { const r = donoDoPipeRun_(PropertiesService.getScriptProperties(), true, 120); return r ? `${r.mud.length} lead(s) com a Vendedora atualizada na planilha (de ${r.lidos} cards conferidos)` : 'PipeRun não configurado'; },
};
function menuPedidosProcessar_(props, t0) {
  const l = asiJson_(props.getProperty('PEDIDOS_MENU') || '[]') || []; if (!l.length) return;
  props.setProperty('PEDIDOS_MENU', '[]');
  const feitos = asiJson_(props.getProperty('PEDIDOS_RES') || '[]') || [];
  l.forEach(p => { const f = MENU_ACOES[p.acao]; let r;
    if (Date.now() - t0 > 150000) { const resto = asiJson_(props.getProperty('PEDIDOS_MENU') || '[]') || []; resto.push(p); props.setProperty('PEDIDOS_MENU', JSON.stringify(resto)); return; }
    try { r = f ? '✅ ' + f.apply(null, p.args || []) : '⚠️ ação desconhecida'; } catch (e) { r = '⚠️ ' + String(e.message || e).slice(0, 140); }
    feitos.push(`${Utilities.formatDate(new Date(), CFG.TZ, 'dd/MM HH:mm')} ${p.nome}: ${r}`); });
  props.setProperty('PEDIDOS_RES', JSON.stringify(feitos.slice(-6)));
}

// ===================== v144: VENDAS DE OUTRA PROMOTORIA =====================
// Pedido do Kalyl (10/11): só conta como NOSSA venda a proposta CONFIRMADA (Processado/Autorizado) em que a ROSELI é a promotora.
// Proposta confirmada com outro(a) promotor(a) — ou sem promotor (cliente fechou sozinho pelo link) — e nenhuma confirmada da Roseli:
// todos os cards do lead vão para o funil "VENDAS DE OUTRA PROMOTORIA" (habilitado para as equipes) e saem de TODAS as contas
// (Desempenho, TV, metas, vidas, conversão), porque o painel só lê os funis das equipes. Fica tudo anotado na aba oculta _outra_promotoria.
// Conferência no ASI pelo telefone do lead (todas as promotorias): 1º os telefones da lista inicial (levantamento de 10/11),
// depois todo card em Ag. documentação / Em contrato / Implantado / Ganho (a cada 24h) e, em rodízio, todos os leads (a cada 7 dias).
const ABA_OUTRA = '_outra_promotoria', ABA_PROMO_CHECK = '_promotoria_check';
const OUTRA_COLS = ['Chave tel.', 'Telefone', 'Lead', 'Cards movidos', 'Promotor no ASI', 'Nº orçamento', 'Status ASI', 'Valor mensal', 'Vidas', 'Conferido em', 'Resultado'];
const HAP_CONFIRMADO = [8, 9];
function asiEhRoseli_(props, c) { const id = String(props.getProperty('ASI_PROMOTER') || ''); return (id && String(c.created_by_operator || '') === id) || /ROSELI/i.test(String(c.promoter_name || '')); }
/** Todas as propostas do ASI de um telefone (qualquer promotoria). null = não conseguiu consultar. */
function asiContratosTel_(props, tel) {
  let jar = asiJson_(props.getProperty('ASI_COOKIE') || 'null');
  if (!jar || Date.now() - Number(props.getProperty('ASI_COOKIE_TS') || 0) > 12 * 3600000) jar = asiLogin_(props);
  let acao = props.getProperty('ASI_ACAO') || asiAcharAcao_(props, jar);
  const u = '$undefined', t = soNumeros_(tel).replace(/^55(?=\d{10,11}$)/, '');
  const pedir = () => { const r = ufFetch_(CFG.ASI_URL + '/asi/historico-orcamentos', { method: 'post', muteHttpExceptions: true, followRedirects: false, contentType: 'text/plain;charset=UTF-8',
      payload: JSON.stringify([{ promoter_id: u, limit: 20, cursor_created_at: u, cursor_contract_id: u, start_date: u, end_date: u, status: u, phone: t, cpf: u, person_name: u, nu_orcamento: u }]),
      headers: { 'Next-Action': acao, Accept: 'text/x-component', Origin: CFG.ASI_URL, Cookie: asiCookieTxt_(jar) } });
    return r.getResponseCode() === 200 ? asiExtrairContratos_(r.getContentText()) : null; };
  let cs = pedir();
  if (!cs) { jar = asiLogin_(props); cs = pedir(); }
  if (!cs) { acao = asiAcharAcao_(props, jar); cs = pedir(); }
  return cs;
}
function asiExtrairContratos_(txt) {
  const i = txt.indexOf('{"contracts"'); if (i < 0) return null;
  let d = 0, dentro = false, esc = false;
  for (let k = i; k < txt.length; k++) { const c = txt[k];
    if (dentro) { if (esc) esc = false; else if (c === '\\') esc = true; else if (c === '"') dentro = false; continue; }
    if (c === '"') dentro = true; else if (c === '{') d++; else if (c === '}') { d--; if (d === 0) { try { return (JSON.parse(txt.slice(i, k + 1)).contracts) || []; } catch (e) { return null; } } } }
  return null;
}
/** {tipo:'roseli'|'outra'|'nenhum', ...} pela proposta CONFIRMADA (Processado/Autorizado) do telefone. null = ASI fora. */
function promotoriaDoTel_(props, tel) {
  const cs = asiContratosTel_(props, tel); if (!cs) return null;
  const conf = cs.filter(c => HAP_CONFIRMADO.indexOf(asiStatus_(c).codigo) >= 0 && String(c.created_at || '') >= '2026-10-01');
  if (!conf.length) return { tipo: 'nenhum' };
  const ros = conf.find(c => asiEhRoseli_(props, c)); if (ros) return { tipo: 'roseli', nu: String(ros.hapvida_nu_orcamento || '') };
  const c = conf.sort((a, b) => String(b.created_at).localeCompare(String(a.created_at)))[0], cb = c.current_budget || {};
  return { tipo: 'outra', promotor: c.promoter_name || '(sem promotor — cliente fechou pelo link)', nu: String(c.hapvida_nu_orcamento || ''), status: asiStatus_(c).nome,
    valor: Math.round((Number(cb.total) || 0) * 100) / 100, vidas: (cb.beneficiary_prices || []).filter(b => b.ben_type !== 'R').length || 1 };
}
/** Funil "VENDAS DE OUTRA PROMOTORIA": id e etapas (cache 6h). */
function outraFunil_(props) {
  const c = asiJson_(props.getProperty('OUTRA_FUNIL') || 'null'); if (c && c.id && Date.now() - c.ts < 6 * 3600000) return c;
  let todos = [];   // v145: o PipeRun devolve no máx. 50 por página — o funil novo pode estar na página 2+
  for (let pag = 1; pag <= 10; pag++) { const l = prLista_(pr_('get', `/pipelines?show=200&page=${pag}`)); if (!l.length) break; const novos = l.filter(x => !todos.some(y => String(y.id) === String(x.id))); if (!novos.length) break; todos = todos.concat(novos); if (l.length < 50) break; }
  const f = todos.find(x => /outra\s*promotoria/.test(semAcento_(x.name || '')));
  if (!f) { props.setProperty('OUTRA_ERRO', `Funil "VENDAS DE OUTRA PROMOTORIA" não encontrado no PipeRun (${todos.length} funis visíveis para o token: ${todos.map(x => x.name).slice(-8).join(', ')}…)`); return null; }
  props.deleteProperty('OUTRA_ERRO');
  const ets = prLista_(pr_('get', `/stages?show=200&pipeline_id=${f.id}`)).map(e => ({ id: String(e.id), nome: String(e.name || '').trim(), ordem: Number(e.order || 0) })).sort((a, b) => a.ordem - b.ordem);
  const out = { id: String(f.id), nome: String(f.name || ''), etapas: ets, ts: Date.now() }; props.setProperty('OUTRA_FUNIL', JSON.stringify(out)); return out;
}
function outraAba_() { const a = abaOculta_(ABA_OUTRA, OUTRA_COLS); return a; }
/** Cards do lead (registro atual + cards da troca de equipe). */
function cardsDoLead_(chave) {
  const ss = SpreadsheetApp.getActive(), reg = ss.getSheetByName(CFG.ABA_REG), cards = {}, leads = {};
  if (reg) lerRegistros_(reg).forEach(r => { if (telChave_(r[2]) === chave) { leads[String(r[0])] = 1; if (r[7]) cards[String(r[7])] = 1; } });
  try { const t = ss.getSheetByName(ABA_TROCA); if (t && t.getLastRow() > 1) t.getRange(2, 1, t.getLastRow() - 1, 10).getValues().forEach(r => { if (leads[String(r[9])]) { if (r[0] !== '') cards[String(r[0])] = 1; if (r[8] !== '') cards[String(r[8])] = 1; } }); } catch (e) {}
  return Object.keys(cards);
}
/** Move os cards do lead para o funil de outra promotoria e registra. */
// v183 (Kalyl 16/11): todo card em "VENDAS DE OUTRA PROMOTORIA" fica PERDIDO no PipeRun (o cliente fechou com outro corretor).
// Roda a cada 15 min: card nessa etapa que está Aberto ou Ganho → Perdido (com o motivo de perda padrão, se houver). Não entra no retrabalho.
function outraPerder_(props, segMax, forcar) {
  if (!props.getProperty('PIPERUN_TOKEN') || cotaEsgotada_(props)) return null;
  if (!forcar && Date.now() - Number(props.getProperty('OUTRA_PERDER_TS') || 0) < 15 * 60000) return null;
  props.setProperty('OUTRA_PERDER_TS', String(Date.now()));
  const fa = SpreadsheetApp.getActive().getSheetByName(ABA_FUNIL), fn = fa ? fa.getLastRow() : 0;   // lerFotoFunil_ esconde essa etapa: lê a foto direto
  const bruta = fn > 1 ? fa.getRange(2, 1, fn - 1, 9).getValues().filter(r => r[0]) : [], foto = lerFotoFunil_();
  const alvo = bruta.filter(f => /outra\s*promotoria/.test(semAcento_(String(f[3] || ''))) && !/perdid/i.test(String(f[6] || '')));
  const t0 = Date.now(); let n = 0, falhas = 0, modelo = null;
  for (const f of alvo) {
    if (Date.now() - t0 > (segMax || 60) * 1000) break;
    const id = String(f[0]);
    try {
      const j = pr_('get', '/deals/' + id), d = (j && j.data && (j.data.data || j.data)) || {};
      if (!d.id || situacaoDeal_(d) === 'Perdida') continue;
      modelo = modelo || modeloPerda_(props, foto);
      const corpo = { status: modelo.status }; if (modelo.campo && modelo.motivo !== '') corpo[modelo.campo] = isNaN(Number(modelo.motivo)) ? modelo.motivo : Number(modelo.motivo);
      if (situacaoDeal_(d) === 'Ganha') { try { pr_('put', '/deals/' + id, { status: 0 }); } catch (e) {} }   // ganho: reabre e depois perde
      try { pr_('put', '/deals/' + id, corpo); } catch (e) { if (!modelo.campo) throw e; const c2 = Object.assign({}, corpo); delete c2[modelo.campo]; pr_('put', '/deals/' + id, c2); }
      try { pr_('post', '/notes', { deal_id: Number(id), text: '🔀 <b>Venda de outra promotoria → oportunidade marcada como PERDIDA</b> (regra do Kalyl, 16/11). O cliente fechou na Hapvida com outro corretor.' }); } catch (e) {}
      n++;
    } catch (e) { falhas++; if (/429/.test(String(e))) break; }
  }
  props.setProperty('OUTRA_PERDER_RESUMO', `${Utilities.formatDate(new Date(), CFG.TZ, 'dd/MM HH:mm')}: ${n} card(s) de outra promotoria marcados como perdidos agora · ${alvo.length - n - falhas > 0 ? (alvo.length - n - falhas) + ' na próxima vez' : 'em dia'}` + (falhas ? ` · ${falhas} erro(s)` : ''));
  return { n, falhas };
}
function outraMover_(props, chave, tel, nomeLead, pr, log) {
  // v145: "VENDAS DE OUTRA PROMOTORIA" é uma ETAPA dentro do funil de cada equipe (não um funil separado)
  const cache = asiJson_(props.getProperty('OUTRA_ETAPAS') || '{}') || {};
  const etapaOutra = p => { if (cache[p] && Date.now() - cache[p].ts < 6 * 3600000) return cache[p];
    const ets = prLista_(pr_('get', `/stages?show=200&pipeline_id=${p}`)), e = ets.find(x => /outra\s*promotoria/.test(semAcento_(x.name || '')));
    const nomes = {}; ets.forEach(x => { nomes[String(x.id)] = String(x.name || '').trim(); });
    cache[p] = { id: e ? String(e.id) : '', nomes, ts: Date.now() }; return cache[p]; };
  const cards = cardsDoLead_(chave); if (!cards.length) return 0;
  const movidos = []; let n = 0, semEtapa = 0;
  cards.forEach(id => {
    try {
      const j = pr_('get', '/deals/' + id), d = (j && j.data && (j.data.data || j.data)) || {}; if (!d.id) return;
      const E = etapaOutra(String(d.pipeline_id)), atual = E.nomes[String(d.stage_id)] || '';
      if (!E.id) { semEtapa++; movidos.push(id + ' (funil sem a etapa)'); return; }
      if (String(d.stage_id) === E.id) { movidos.push(id + ' (já estava)'); return; }
      pr_('put', '/deals/' + id, { stage_id: Number(E.id) });
      try { pr_('post', '/notes', { deal_id: Number(id), text: `🔀 <b>Movido para VENDAS DE OUTRA PROMOTORIA</b><br>A proposta deste cliente foi confirmada na Hapvida (${esc_(pr.status)}) com <b>${esc_(pr.promotor)}</b>, não com a Roseli. Por isso não conta no desempenho da equipe até decisão do Kalyl.<br>Orçamento ${esc_(pr.nu)} · R$ ${String(pr.valor).replace('.', ',')}/mês · ${pr.vidas} vida(s). Card estava em ${esc_(atual)}.` }); } catch (e) {}
      try { const v = abaOculta_(ABA_RETRAB_VISTOS, ['ID oportunidade', 'Registrado em', 'Como']), lr = v.getLastRow() + 1; garantirLinhas_(v, lr); v.getRange(lr, 1, 1, 3).setValues([[id, new Date(), 'venda de outra promotoria']]); } catch (e) {}   // não entra na fila de retrabalho
      movidos.push(id + ' (' + atual + ')'); n++;
    } catch (e) { Logger.log('Mover outra promotoria ' + id + ': ' + e); movidos.push(id + ' (erro)'); }
  });
  props.setProperty('OUTRA_ETAPAS', JSON.stringify(cache));
  if (semEtapa && semEtapa === cards.length) { props.setProperty('OUTRA_ERRO', 'Etapa "VENDAS DE OUTRA PROMOTORIA" não encontrada no funil do card'); return -1; }
  props.deleteProperty('OUTRA_ERRO');
  const a = outraAba_(), lr = a.getLastRow(), linhas = lr > 1 ? a.getRange(2, 1, lr - 1, 1).getValues().map(x => String(x[0])) : [];
  const row = [chave, tel, nomeLead || '', movidos.join(' · '), pr.promotor, pr.nu, pr.status, pr.valor, pr.vidas, autoQuando_(), n || movidos.length ? 'movido' : 'sem card'];
  const k = linhas.indexOf(chave); if (k >= 0) a.getRange(k + 2, 1, 1, OUTRA_COLS.length).setValues([row]); else { garantirLinhas_(a, lr + 1); a.getRange(lr + 1, 1, 1, OUTRA_COLS.length).setValues([row]); }
  log.push([autoQuando_(), 'Venda confirmada com outra promotoria → cards para a etapa VENDAS DE OUTRA PROMOTORIA', movidos.join(' · '), nomeLead || '', `${pr.promotor} · ${pr.status} · orç. ${pr.nu} · R$ ${pr.valor} · ${pr.vidas} vida(s)`, n ? 'feito' : 'nada para mover']);
  return n;
}
/** Varredura: confere no ASI a promotoria das vendas confirmadas e move as de outra promotoria. */
function outraVarredura_(props, t0, forcar, maxConsultas) {
  t0 = t0 || Date.now();
  if (!props.getProperty('PIPERUN_TOKEN') || !props.getProperty('ASI_EMAIL') || cotaRecusada_(props)) return null;
  if (!forcar && !contaLivre_(props)) return null;   // v162: revezamento entre as contas
  if (!forcar && Date.now() - Number(props.getProperty('OUTRA_ULTIMA') || 0) < 30 * 60000) return null;
  props.setProperty('OUTRA_ULTIMA', String(Date.now()));
  const ss = SpreadsheetApp.getActive(), pl = leadsDaPlanilha_(), reg = ss.getSheetByName(CFG.ABA_REG), regs = reg ? lerRegistros_(reg) : [];
  const leadDoDeal = {}, telDoLead = {}, nomeDoLead = {};
  regs.forEach(r => { if (r[3] !== 'Verdadeiro') return; const L = pl[String(r[0])] || {}; const tel = L.tel || L.telFmt || r[2]; telDoLead[String(r[0])] = tel; nomeDoLead[String(r[0])] = L.nome || ''; if (r[7]) leadDoDeal[String(r[7])] = String(r[0]); });
  const chk = abaOculta_(ABA_PROMO_CHECK, ['Chave tel.', 'Conferido em', 'Resultado']), cn = chk.getLastRow(), visto = {}, linhaChk = {};
  const jaMovidos = {}; try { const a = ss.getSheetByName(ABA_OUTRA); if (a && a.getLastRow() > 1) a.getRange(2, 1, a.getLastRow() - 1, 1).getValues().forEach(r => { jaMovidos[String(r[0])] = 1; }); } catch (e) {}
  if (cn > 1) chk.getRange(2, 1, cn - 1, 3).getValues().forEach((r, i) => { if (r[0] !== '') { linhaChk[String(r[0])] = i + 2;
    visto[String(r[0])] = /^outra/.test(String(r[2])) && !jaMovidos[String(r[0])] ? 0 : (Number(r[1]) || 0); } });   // v145: "outra" que não foi movida (funil não achado) → confere de novo
  const fila = [], ja = {}, add = (tel, nome, prazoH) => { const k = telChave_(tel); if (!k || ja[k]) return; if (Date.now() - (visto[k] || 0) < prazoH * 3600000) return; ja[k] = 1; fila.push({ k, tel, nome }); };
  (CFG.OUTRA_PROMO_SEED || []).forEach(t => add(t, '', 24 * 365));
  lerFotoFunil_().forEach(f => { const pe = painelEtapa_(f[3]), lid = leadDoDeal[String(f[0])]; if (!lid || /perdid/i.test(String(f[6] || ''))) return;
    if (['Aguardando documentação', 'Em contrato', 'Standby', 'Implantado'].indexOf(pe) >= 0 || /ganh/i.test(String(f[6] || ''))) add(telDoLead[lid], nomeDoLead[lid], 24); });
  let cur = Number(props.getProperty('OUTRA_CURSOR') || 0); const ids = Object.keys(telDoLead);
  for (let i = 0; i < ids.length && fila.length < 400; i++) { const id = ids[(cur + i) % ids.length]; add(telDoLead[id], nomeDoLead[id], 24 * 7); }
  const max = maxConsultas || CFG.OUTRA_MAX_POR_RODADA || 25, log = [], novos = []; let consultas = 0, movidos = 0, outras = 0;
  for (const x of fila) {
    if (consultas >= max || Date.now() - t0 > (forcar ? 300000 : 240000)) break;
    consultas++;
    let pr = null; try { pr = promotoriaDoTel_(props, x.tel); } catch (e) { Logger.log('Promotoria ' + x.tel + ': ' + e); }
    if (!pr) continue;
    const res = pr.tipo === 'outra' ? 'outra: ' + pr.promotor : pr.tipo;
    if (pr.tipo === 'outra') { outras++; const m = outraMover_(props, x.k, x.tel, x.nome, pr, log); if (m < 0) continue; movidos += m; }   // sem funil: confere de novo na próxima
    if (linhaChk[x.k]) chk.getRange(linhaChk[x.k], 2, 1, 2).setValues([[Date.now(), res]]); else novos.push([x.k, Date.now(), res]);
  }
  if (novos.length) { const ini = chk.getLastRow() + 1; garantirLinhas_(chk, ini + novos.length - 1); chk.getRange(ini, 1, novos.length, 3).setValues(novos); }
  props.setProperty('OUTRA_CURSOR', String((cur + consultas) % Math.max(1, ids.length)));
  try { autoLog_(log); } catch (e) {}
  const tot = (() => { try { const a = ss.getSheetByName(ABA_OUTRA); return a && a.getLastRow() > 1 ? a.getLastRow() - 1 : 0; } catch (e) { return 0; } })();
  props.setProperty('OUTRA_RES', JSON.stringify({ ts: Date.now(), consultas, outras, movidos, tot, fila: fila.length - consultas }));
  return { consultas, outras, movidos, tot };
}
function outraResumo_() {
  const r = asiJson_(PropertiesService.getScriptProperties().getProperty('OUTRA_RES') || 'null');
  const e = PropertiesService.getScriptProperties().getProperty('OUTRA_ERRO');
  return (e ? '⚠️ ' + e + ' · ' : '') + (r ? `${Utilities.formatDate(new Date(r.ts), CFG.TZ, 'dd/MM HH:mm')}: ${r.consultas} conferido(s) no ASI · ${r.outras} de outra promotoria (${r.movidos} card(s) movido(s)) · ${r.tot} cliente(s) no total fora das contas · ${Math.max(0, r.fila)} na fila` : 'ainda não rodou');
}
/** Menu: confere agora (até ~5 min). */
function outraAgora() {
  const props = PropertiesService.getScriptProperties(); props.deleteProperty('OUTRA_ERRO');
  const r = outraVarredura_(props, Date.now(), true, 150);
  try { painelEquipes_(); } catch (e) {} try { tvAtualizarCache_(); } catch (e) {} try { gravarStatus_(); } catch (e) {}
  SpreadsheetApp.getUi().alert(r ? outraResumo_() + '\n\nDetalhes nas abas ocultas _outra_promotoria e _auto_correcoes. Se ainda houver fila, rode de novo (ou ela continua sozinha a cada 30 min).' : 'Não rodou (PipeRun/ASI sem acesso ou cota recusada).');
}

// ===================== v201: WHATSAPP (EVOLUTION API) → LEAD "SMS" NA FILA 2 (fora do Projeto Hapvida) =====================
// Pedido do Kalyl (18/11): campanha → o lead chama no WhatsApp → o Evolution manda a mensagem para o nosso link (webhook, doPost) →
// a automação registra na aba "Leads WhatsApp (SMS)" com origem SMS e:
//   • se o telefone JÁ tem card nosso (Projeto Hapvida, retrabalho/ATIVA…): NÃO cria card novo — reabre (se perdido), volta para Novo lead e avisa no card
//     que é SMS e que o cliente já veio de retrabalho/projeto. Card ganho ou em etapa positiva (Ag. doc em diante) não sai do lugar: só ganha a nota.
//   • se é novo: vira card "SMS | Nome | Tel" no funil da equipe, para a próxima vendedora da FILA 2 (só Mogi + Consolação, rodízio próprio;
//     fila fechada no menu ou fora do plantão não recebe).
//   • responde o lead no WhatsApp (se ligado): "Oi, Nome! Aqui é da consultoria Hapvida…" (sem nome quando o WhatsApp não traz um nome de verdade).
// O doPost só anota a mensagem (rápido); quem cria/reabre card e responde é a rodada (a cada 5 min).
const ABA_WPP_ENTRADA = '_wpp_entrada', ABA_WPP = 'Leads WhatsApp (SMS)';
const WPP_ENTRADA_COLS = ['Recebido em', 'Instância', 'Telefone', 'Nome no WhatsApp', 'Mensagem', 'ID da mensagem', 'Processado em', 'Resultado'];
const WPP_COLS = ['Recebido em', 'Nome', 'Telefone', 'Mensagem', 'Origem', 'Situação', 'Vendedor(a)', 'Card PipeRun', 'Campanha (instância)', 'Resposta no WhatsApp'];
function wppCfg_() { return Object.assign({ ligado: true, equipes: ['VENDEDORAS_MOGI', 'VENDEDORAS_CONSOLACAO'], origem: 'SMS', diasRepetida: 7, responder: true,
  texto: 'Oi{nome}! Aqui é da consultoria Hapvida 💙 Já recebemos seu contato e {artigo} {vendedor}, da nossa equipe, vai te chamar em instantes para te ajudar com o seu plano.' }, CFG.WHATSAPP || {}); }
function wppPool_() { const out = []; wppCfg_().equipes.forEach(k => (CFG[k] || []).forEach(v => { if (out.indexOf(v) < 0) out.push(v); })); return out; }
/** Webhook do Evolution: <link do App da Web>?wpp=1&k=TOKEN. Só anota; responde "ok" rápido. */
function doPost(e) {
  const p = (e && e.parameter) || {}, props = PropertiesService.getScriptProperties();
  const out = t => ContentService.createTextOutput(t).setMimeType(ContentService.MimeType.TEXT);
  if (!p.wpp) return out('ignorado');
  const tok = props.getProperty('WPP_TOKEN'); if (!tok || p.k !== tok) return out('acesso negado');
  let j = null; try { j = JSON.parse((e.postData && e.postData.contents) || '{}'); } catch (err) { return out('json inválido'); }
  const linhas = wppExtrair_(j); if (!linhas.length) return out('ok');
  const lock = LockService.getScriptLock(); try { lock.waitLock(20000); } catch (err) {}
  try { const a = abaOculta_(ABA_WPP_ENTRADA, WPP_ENTRADA_COLS), ini = a.getLastRow() + 1; garantirLinhas_(a, ini + linhas.length - 1); a.getRange(ini, 1, linhas.length, WPP_ENTRADA_COLS.length).setValues(linhas); }
  finally { try { lock.releaseLock(); } catch (err) {} }
  return out('ok');
}
/** Tira do evento do Evolution (v1 e v2) só as mensagens RECEBIDAS de pessoas (sem grupo, status, canal ou mensagem nossa). */
function wppExtrair_(j) {
  const ev = semAcento_(String((j && (j.event || j.type)) || '')).replace(/[_.]/g, '');
  if (ev && ev.indexOf('messagesupsert') < 0) return [];
  let msgs = j && j.data; if (msgs && Array.isArray(msgs.messages)) msgs = msgs.messages; if (!Array.isArray(msgs)) msgs = msgs ? [msgs] : [];
  const inst = String((j && (j.instance || j.instanceName)) || ''), agora = new Date();
  return msgs.map(m => {
    const k = (m && m.key) || {}; if (k.fromMe) return null;
    const jid = String(k.remoteJid || ''), alt = String(k.remoteJidAlt || k.senderPn || k.participantAlt || '');
    if (/@g\.us|@broadcast|@newsletter|status@/.test(jid)) return null;
    const fone = [jid, alt].filter(x => /@s\.whatsapp\.net|^\d+$/.test(x) || (/@/.test(x) && !/@lid/.test(x)))[0] || '';
    const num = soNumeros_(fone.split('@')[0]); if (num.length < 10) return null;
    const mm = (m && m.message) || {}, txt = mm.conversation || (mm.extendedTextMessage && mm.extendedTextMessage.text) || (mm.imageMessage && mm.imageMessage.caption) || (mm.buttonsResponseMessage && mm.buttonsResponseMessage.selectedDisplayText) || (mm.listResponseMessage && mm.listResponseMessage.title) || (m && m.messageType) || '';
    return [agora, inst, num, String((m && m.pushName) || '').slice(0, 80), String(txt).slice(0, 500), String(k.id || ''), '', ''];
  }).filter(Boolean);
}
/** Nome "de verdade" do WhatsApp (1º nome, só letras) — senão vazio (a mensagem sai só "Oi!"). */
function wppNome_(n) { const t = String(n || '').normalize('NFC').replace(/[^A-Za-zÀ-ÿ' ]/g, ' ').trim().split(/\s+/)[0] || ''; return t.length >= 2 && t.length <= 20 && !/^(eu|oi|ola|olá|cliente|lead|wpp|whats|zap|null|undefined)$/i.test(t) ? t.charAt(0).toUpperCase() + t.slice(1).toLowerCase() : ''; }
function wppArtigo_(v) { return /^(victor|vitor|guilherme)\b/i.test(String(v || '')) ? 'o' : 'a'; }
/** Etapa Novo lead de um funil (cache). */
function wppNovoLead_(props, pipe) {
  const k = 'WPP_NL_' + pipe, s = props.getProperty(k); if (s) return Number(s);
  const ets = prLista_(pr_('get', `/stages?show=200&pipeline_id=${pipe}`));
  const e = ets.find(x => semAcento_(x.name) === 'novo lead') || ets.find(x => /novo\s*lead/.test(semAcento_(x.name))) || ets.slice().sort((a, b) => Number(a.order || 0) - Number(b.order || 0))[0];
  if (e) props.setProperty(k, String(e.id)); return e ? Number(e.id) : 0;
}
function wppOrigemId_(props) {
  const s = props.getProperty('WPP_ORIGEM_ID'); if (s) return Number(s);
  const alvo = semAcento_(wppCfg_().origem); let id = 0;
  try { const os = prLista_(pr_('get', '/origins?show=500')); const o = os.find(x => semAcento_(x.name) === alvo); id = o ? Number(o.id) : Number(prId_(pr_('post', '/origins', { name: wppCfg_().origem })) || 0); } catch (e) {}
  if (id) props.setProperty('WPP_ORIGEM_ID', String(id)); return id;
}
/** Próxima da FILA 2 (Mogi + Consolação), rodízio próprio; fila fechada/fora do plantão não recebe. */
function wppProxima_(props, mapaV, rod) {
  const RP = retrabPermitidos_(new Date());
  const c = rod || {};
  const pool = wppPool_().filter(v => mapaV[v] && RP.ok(v)); if (!pool.length) return '';
  const min = Math.min.apply(null, pool.map(v => c[v] || 0));
  const emp = pool.filter(v => (c[v] || 0) === min);
  return emp[Math.floor(Math.random() * emp.length)];
}
/** Manda texto pelo Evolution (v2: {number, text}; v1: {number, textMessage}). */
function wppEnviar_(props, inst, numero, texto) {
  const url = String(props.getProperty('WPP_URL') || '').replace(/\/+$/, ''), key = props.getProperty('WPP_APIKEY'), ins = inst || props.getProperty('WPP_INSTANCIA');
  if (!url || !key || !ins) return 'sem configuração do Evolution';
  const r = ufFetch_(`${url}/message/sendText/${encodeURIComponent(ins)}`, { method: 'post', contentType: 'application/json', muteHttpExceptions: true, headers: { apikey: key },
    payload: JSON.stringify({ number: numero, text: texto, textMessage: { text: texto }, delay: 1200 }) });
  const c = r.getResponseCode(); return c >= 200 && c < 300 ? 'enviada' : `erro ${c}: ${String(r.getContentText()).slice(0, 120)}`;
}
/** Rodada: transforma as mensagens novas em lead (card novo na fila 2 ou card antigo reaberto) e responde. */
function wppProcessar_(props, t0) {
  if (wppCfg_().ligado !== true || !props.getProperty('PIPERUN_TOKEN')) return null;
  try { wppHapPendNotas_(props); } catch (e) { Logger.log('WhatsApp notas pendentes: ' + e); }   // v207
  const a = SpreadsheetApp.getActive().getSheetByName(ABA_WPP_ENTRADA); if (!a || a.getLastRow() < 2) return null;
  const n = a.getLastRow() - 1, rows = a.getRange(2, 1, n, WPP_ENTRADA_COLS.length).getValues(), pend = [];
  rows.forEach((r, i) => { if (r[2] !== '' && !r[6]) pend.push(i); }); if (!pend.length) return null;
  const cfg = wppCfg_(); /* v206: dedup permanente (sem WPP_VISTOS) */
  let rod = {}; try { rod = JSON.parse(props.getProperty('WPP_RODIZIO') || '{}'); } catch (e) {}
  let mapaV = {}; try { mapaV = JSON.parse(props.getProperty('PIPERUN_VENDEDORAS') || '{}'); } catch (e) {}
  const out = abaOculta_(ABA_WPP, WPP_COLS, true), novas = [], CT = cardsPorTel_(), foto = {}; lerFotoFunil_().forEach(f => { foto[String(f[0])] = f; });
  let ixFila = null; const naFila = tel => { try { if (!ixFila) { const sh = retrabFila_(false); ixFila = sh ? { rows: retrabLer_(sh) } : { rows: [] }; ixFila.ix = retrabIndice_(ixFila.rows); }
    const r = RETRAB_COLS.map(() => ''); r[RC['Telefone']] = tel; const i = retrabAchar_(ixFila.ix, r); return i >= 0 ? ixFila.rows[i] : null; } catch (e) { return null; } };
  const res = { novos: 0, reabertos: 0, avisados: 0, repetidas: 0, erros: 0 }, agora = new Date(), dLim = (cfg.diasRepetida || 7) * 86400000;
  const jaWpp = {}; try { if (out.getLastRow() > 1) out.getRange(2, 3, out.getLastRow() - 1, 1).getValues().forEach(x => { const kk = telChave_(x[0]); if (kk) jaWpp[kk] = 1; }); } catch (e) {}
  const feitosRun = {}; let HT = null;
  for (const i of pend) {
    if (Date.now() - t0 > 200000) break;
    const r = rows[i], num = soNumeros_(r[2]), k = telChave_(num), nome = wppNome_(r[3]), nomeCard = nome || String(r[3] || '').trim() || 'Lead WhatsApp';
    const d10 = num.length >= 12 && num.indexOf('55') === 0 ? num.slice(2) : num, tel = d10.length >= 10 ? `(${d10.slice(0, 2)}) ${d10.slice(2, -4)}-${d10.slice(-4)}` : num;
    let resultado = '', vend = '', card = '', sit = '';
    try {
      if (!k) { resultado = 'ignorado: telefone inválido'; }
      else if (jaWpp[k] || feitosRun[k]) { resultado = 'repetida (este telefone já foi tratado antes)'; res.repetidas++; }
      else {
        let cs = (CT[k] || []).map(x => ({ x, f: foto[x.id] })).filter(o => o.f);
        // v207 (Kalyl 21/11): telefone do PROJETO HAPVIDA (planilha/_registros) = lead que JÁ entrou. Não cria card SMS, não conta lead novo:
        // reabre o card do próprio lead; se fechar, conta como conversão daquele lead.
        if (!HT) HT = wppHapTel_();
        const hp = HT[k] || null;
        if (!cs.length && hp && hp.deal && foto[hp.deal]) cs = [{ x: { id: hp.deal, aberto: String(foto[hp.deal][6]) === 'Aberta' }, f: foto[hp.deal] }];
        const hapTxt = '<br><b>É lead do Projeto Hapvida que já tinha entrado</b> — NÃO é lead novo (não entra de novo na contagem de leads). Se fechar, conta como conversão deste lead.';
        const pos = o => ['Aguardando documentação', 'Em contrato', 'Standby', 'Implantado'].indexOf(painelEtapa_(o.f[3])) >= 0 || /ganh/i.test(String(o.f[6] || ''));
        const msg = esc_(String(r[4] || '').slice(0, 400)); const kol = String(r[1] || '') === KOLMEYA_INST;   // v207
        if (cs.length) {   // JÁ É NOSSO: não cria card — reabre e volta para Novo lead (ou só avisa, se já é venda)
          const o = cs.slice().sort((p, q) => (p.x.aberto === q.x.aberto ? Number(q.x.id) - Number(p.x.id) : (q.x.aberto ? 1 : -1)))[0];
          card = o.x.id; vend = nomeVendedora_(String(o.f[4] || '')) || String(o.f[4] || ''); const veio = hp ? 'Projeto Hapvida (lead que já tinha entrado)' : /^ATIVA/i.test(String(o.f[1] || '')) ? 'retrabalho (abordagem ativa)' : 'Projeto Hapvida / retrabalho';
          if (pos(o)) { sit = hp ? 'lead do Projeto Hapvida — já era venda, só avisado' : 'já era venda — só avisado'; res.avisados++; }
          else {
            const d = pr_('get', '/deals/' + card), dd = (d && d.data && (d.data.data || d.data)) || {}, pipe = Number(dd.pipeline_id || 0);
            if (situacaoDeal_(dd) === 'Perdida') pr_('put', '/deals/' + card, { status: 0 });
            const st = pipe ? wppNovoLead_(props, pipe) : 0; if (st) pr_('put', '/deals/' + card, { stage_id: st });
            sit = hp ? 'lead do Projeto Hapvida — card reaberto em Novo lead (não conta lead novo)' : 'já era nosso — card reaberto em Novo lead'; res.reabertos++;
          }
          pr_('post', '/notes', { deal_id: Number(card), text: `<b>📲 ${kol ? 'CLIENTE VEIO DO SMS (Kolmeya) — NÃO chamou no WhatsApp: chame você primeiro' : 'CLIENTE CHAMOU NO WHATSAPP — campanha SMS'}</b><br>Este cliente <b>já veio de ${veio}</b>: não é lead novo.${hp ? hapTxt : ''} ${/já era venda/.test(sit) ? 'O card continua onde está (já é venda).' : 'O card voltou para <b>Novo lead</b>: chame agora.'}<br><br><b>Mensagem dele(a):</b> ${msg || '—'}<br><b>Telefone:</b> ${esc_(tel)}<br><b>Recebido em:</b> ${Utilities.formatDate(r[0] instanceof Date ? r[0] : agora, CFG.TZ, 'dd/MM/yyyy HH:mm')}` });
        } else if (hp) {   // v207: lead do Projeto Hapvida sem card na foto → procura o card dele no PipeRun; se foi excluído, o envio normal recria (mesma vendedora, data original)
          let dd = null, existe = false;
          if (hp.deal) { try { const j = pr_('get', '/deals/' + hp.deal); dd = (j && j.data && (j.data.data || j.data)) || {}; existe = !!dd.id && !dd.deleted_at && !dd.deleted; } catch (e) { if (!/HTTP 404/.test(String((e && e.message) || e))) throw e; } }
          vend = hp.vend || '';
          if (existe) {
            card = String(hp.deal); vend = nomeVendedora_(String((dd.user && dd.user.name) || '')) || vend;
            if (situacaoDeal_(dd) === 'Ganha') { sit = 'lead do Projeto Hapvida — já era venda, só avisado'; res.avisados++; }
            else {
              const pipe = Number(dd.pipeline_id || 0);
              if (situacaoDeal_(dd) === 'Perdida') pr_('put', '/deals/' + card, { status: 0 });
              const st = pipe ? wppNovoLead_(props, pipe) : 0; if (st) pr_('put', '/deals/' + card, { stage_id: st });
              sit = 'lead do Projeto Hapvida — card reaberto em Novo lead (não conta lead novo)'; res.reabertos++;
            }
            pr_('post', '/notes', { deal_id: Number(card), text: `<b>📲 ${kol ? 'CLIENTE VEIO DO SMS (Kolmeya) — NÃO chamou no WhatsApp: chame você primeiro' : 'CLIENTE CHAMOU NO WHATSAPP — campanha SMS'}</b>${hapTxt}<br>${/já era venda/.test(sit) ? 'O card continua onde está (já é venda).' : 'O card voltou para <b>Novo lead</b>: chame agora.'}<br><br><b>Mensagem dele(a):</b> ${msg || '—'}<br><b>Telefone:</b> ${esc_(tel)}<br><b>Recebido em:</b> ${Utilities.formatDate(r[0] instanceof Date ? r[0] : agora, CFG.TZ, 'dd/MM/yyyy HH:mm')}` });
          } else {
            const reg = SpreadsheetApp.getActive().getSheetByName(CFG.ABA_REG);
            if (hp.deal && reg) { reg.getRange(hp.linha, 7, 1, 3).setValues([['', '', '']]); try { if (reg.getMaxColumns() >= 12) reg.getRange(hp.linha, 12).setValue(''); if (reg.getMaxColumns() >= 13) reg.getRange(hp.linha, 13).setValue(''); } catch (e) {} }
            wppHapPend_(props, hp.lead, { msg: String(r[4] || '').slice(0, 400), tel, quando: Utilities.formatDate(r[0] instanceof Date ? r[0] : agora, CFG.TZ, 'dd/MM/yyyy HH:mm') });
            card = 'será recriado (lead ' + hp.lead + ')';
            sit = 'lead do Projeto Hapvida — card ' + (hp.deal ? 'tinha sido excluído: ' : '') + 'o envio normal cria em seguida, com a vendedora e a data original (não conta lead novo)'; res.reabertos++;
          }
        } else {   // NOVO: fila 2
          vend = wppProxima_(props, mapaV, rod);
          if (!vend) { resultado = 'aguardando: fila 2 fechada para todos (menu/plantão)'; }
          else {
            const ret = naFila(tel), fu = funilUnidade_(props, unidadeDe_(vend)), pipe = fu.pipeline || Number(props.getProperty('PIPERUN_PIPELINE'));
            const pc = { name: nomeCard }; pc.contactPhones = [tel]; const pessoa = prId_(pr_('post', '/persons', pc)); if (!pessoa) throw new Error('PipeRun não devolveu a pessoa');
            const deal = { pipeline_id: pipe, stage_id: fu.stage || wppNovoLead_(props, pipe), person_id: Number(pessoa), owner_id: Number(mapaV[vend].id), title: `SMS | ${nomeCard} | ${tel}` + (ret ? ' · já veio de retrabalho' : ''), reference: 'wpp-' + d10 + '-' + agora.getTime() };
            const og = wppOrigemId_(props); if (og) deal.origin_id = og;
            card = String(prId_(pr_('post', '/deals', deal)) || ''); if (!card) throw new Error('PipeRun não criou o card');
            if (fu.proprio) try { marcarDealExtra_(props, card, fu.pipeline); } catch (e) {}
            pr_('post', '/notes', { deal_id: Number(card), text: `<b>📲 LEAD NOVO — ${kol ? 'veio do SMS (Kolmeya) — NÃO chamou no WhatsApp: chame você primeiro' : 'chamou no WhatsApp (campanha SMS)'}</b><br>${ret ? '<b>Atenção: este cliente já veio de retrabalho</b> (já atendido por: ' + esc_(String(ret[RC['Já atendido por']] || '—')) + ').<br>' : ''}O cliente está esperando: chame agora no WhatsApp.<br><br><b>Mensagem dele(a):</b> ${msg || '—'}<br><b>Nome no WhatsApp:</b> ${esc_(String(r[3] || '—'))}<br><b>Telefone:</b> ${esc_(tel)}<br><b>Campanha (instância):</b> ${esc_(String(r[1] || '—'))}` });
            rod[vend] = (rod[vend] || 0) + 1; sit = ret ? 'novo (fila 2) — já veio de retrabalho' : 'novo (fila 2)'; res.novos++;
          }
        }
        if (card) {
          feitosRun[k] = 1;
          let resp = 'desligada';
          if (String(r[1] || '') === KOLMEYA_INST) resp = 'desligada (veio por SMS/Kolmeya)';
          else if (cfg.responder && props.getProperty('WPP_RESPONDER') !== '0') { const vp = primeiroNome_(vend);
            const txt = String(wppTextoPara_(String(r[1] || ''))).replace('{nome}', nome ? ', ' + nome : '').replace('{artigo}', wppArtigo_(vp)).replace('{vendedor}', vp || 'nossa equipe').replace(/\s+,/g, ',');
            try { resp = wppEnviar_(props, String(r[1] || ''), d10.length >= 10 ? '55' + d10 : num, txt); } catch (e) { resp = 'erro: ' + String(e.message || e).slice(0, 100); } }
          novas.push([r[0], nomeCard, tel, String(r[4] || '').slice(0, 300), cfg.origem, sit, vend, card, String(r[1] || ''), resp]);
          resultado = sit;
        }
      }
    } catch (e) { res.erros++; resultado = 'erro: ' + String(e.message || e).slice(0, 150); Logger.log('WhatsApp ' + num + ': ' + e); if (/429/.test(String(e))) { a.getRange(i + 2, 8).setValue(resultado); break; } }
    if (resultado && !/^aguardando/.test(resultado) && !/^erro/.test(resultado)) a.getRange(i + 2, 7, 1, 2).setValues([[agora, resultado]]);
    else if (resultado) a.getRange(i + 2, 8).setValue(resultado);
  }
  
  props.setProperty('WPP_RODIZIO', JSON.stringify(rod));
  if (novas.length) { const ini = out.getLastRow() + 1; garantirLinhas_(out, ini + novas.length - 1); out.getRange(ini, 1, novas.length, WPP_COLS.length).setValues(novas); }
  props.setProperty('WPP_RES', `${Utilities.formatDate(new Date(), CFG.TZ, 'dd/MM HH:mm')}: ${res.novos} lead(s) novo(s) na fila 2 · ${res.reabertos} card(s) antigo(s) reaberto(s) · ${res.avisados} já eram venda (só aviso) · ${res.repetidas} mensagem(ns) repetida(s)${res.erros ? ` · ${res.erros} erro(s)` : ''}`);
  return res;
}
/** v207: telefones do PROJETO HAPVIDA (leads verdadeiros de _registros + planilha): { telKey: { lead, deal, vend, linha } } — o mais recente vence. */
function wppHapTel_() {
  const m = {}, reg = SpreadsheetApp.getActive().getSheetByName(CFG.ABA_REG); if (!reg) return m;
  let pl = {}; try { pl = leadsDaPlanilha_(); } catch (e) {}
  lerRegistros_(reg).forEach((r, i) => {
    if (r[3] !== 'Verdadeiro') return; const L = pl[String(r[0])] || {};
    [telChave_(r[2]), telChave_(L.tel || L.telFmt)].filter(Boolean).forEach(k => { m[k] = { lead: String(r[0]), deal: String(r[7] || ''), vend: String(r[8] || L.vendedora || ''), linha: i + 2 }; });
  });
  return m;
}
/** v207: nota guardada para quando o envio normal (re)criar o card do lead da Hapvida. */
function wppHapPend_(props, lead, o) { let p = {}; try { p = JSON.parse(props.getProperty('WPP_HAP_PEND') || '{}'); } catch (e) {} p[lead] = o; props.setProperty('WPP_HAP_PEND', JSON.stringify(p)); }
function wppHapPendNotas_(props) {
  let p = {}; try { p = JSON.parse(props.getProperty('WPP_HAP_PEND') || '{}'); } catch (e) {} const ids = Object.keys(p); if (!ids.length) return;
  const reg = SpreadsheetApp.getActive().getSheetByName(CFG.ABA_REG); if (!reg) return;
  const dl = {}; lerRegistros_(reg).forEach(r => { if (r[7]) dl[String(r[0])] = String(r[7]); });
  ids.forEach(l => { const o = p[l], d = dl[l];
    if (d) { try { pr_('post', '/notes', { deal_id: Number(d), text: `<b>📲 CLIENTE CHAMOU NO WHATSAPP — campanha SMS</b><br><b>É lead do Projeto Hapvida que já tinha entrado</b> — NÃO é lead novo (não entra de novo na contagem de leads). Se fechar, conta como conversão deste lead.<br>O cliente está esperando: chame agora.<br><br><b>Mensagem dele(a):</b> ${esc_(o.msg || '') || '—'}<br><b>Telefone:</b> ${esc_(o.tel || '')}<br><b>Recebido em:</b> ${esc_(o.quando || '')}` }); delete p[l]; } catch (e) {} }
    else { o.tent = (o.tent || 0) + 1; if (o.tent > 600) delete p[l]; } });
  props.setProperty('WPP_HAP_PEND', JSON.stringify(p));
}
/** Menu: configura o Evolution e mostra o link do webhook. */
function wppConfigMenu() {
  const ui = SpreadsheetApp.getUi(), props = PropertiesService.getScriptProperties();
  const pede = (t, m, atual) => { const r = ui.prompt(t, m + (atual ? `\n(agora: ${atual})` : '') + '\nDeixe em branco para manter.', ui.ButtonSet.OK_CANCEL); if (r.getSelectedButton() !== ui.Button.OK) return null; return String(r.getResponseText() || '').trim(); };
  const u = pede('WhatsApp (Evolution) — 1/3', 'Endereço do seu Evolution API (ex.: https://evolution.suaempresa.com.br):', props.getProperty('WPP_URL')); if (u === null) return; if (u) props.setProperty('WPP_URL', u.replace(/\/+$/, ''));
  const kk = pede('WhatsApp (Evolution) — 2/3', 'API Key do Evolution (global ou da instância):', props.getProperty('WPP_APIKEY') ? '••• salva' : ''); if (kk === null) return; if (kk) props.setProperty('WPP_APIKEY', kk);
  const ins = pede('WhatsApp (Evolution) — 3/3', 'Nome da instância (o número da campanha):', props.getProperty('WPP_INSTANCIA')); if (ins === null) return; if (ins) props.setProperty('WPP_INSTANCIA', ins);
  let tok = props.getProperty('WPP_TOKEN'); if (!tok) { tok = Utilities.getUuid().replace(/-/g, '').slice(0, 24); props.setProperty('WPP_TOKEN', tok); }
  const base = webAppUrl_();   // v205
  ui.alert('Link do webhook', base ? `Cole este link no Evolution → instância "${props.getProperty('WPP_INSTANCIA') || '?'}" → Webhook (ligado), só o evento MESSAGES_UPSERT:\n\n${base}?wpp=1&k=${tok}\n\nDepois de colar, mande um "oi" de outro celular para o número da campanha: em até 5 min o lead aparece na aba "${ABA_WPP}" e no PipeRun.` : 'Falta publicar como App da Web (o mesmo das TVs): Implantar → Gerenciar implantações → nova versão.', ui.ButtonSet.OK);
}
function wppResponderMenu() { const props = PropertiesService.getScriptProperties(), on = props.getProperty('WPP_RESPONDER') === '0'; props.setProperty('WPP_RESPONDER', on ? '1' : '0');
  SpreadsheetApp.getUi().alert(on ? '✅ Resposta automática no WhatsApp LIGADA.' : '⛔ Resposta automática no WhatsApp DESLIGADA (o lead continua virando card normalmente).'); }
function wppProcessarAgoraMenu() { const r = wppProcessar_(PropertiesService.getScriptProperties(), Date.now()); SpreadsheetApp.getUi().alert(r ? `✅ WhatsApp: ${r.novos} novo(s) · ${r.reabertos} reaberto(s) · ${r.avisados} só aviso · ${r.repetidas} repetida(s)${r.erros ? ` · ${r.erros} erro(s)` : ''}` : 'Nenhuma mensagem nova do WhatsApp para processar.'); }

function wppReenviarFalhas_(props, t0) {
  if (wppCfg_().ligado !== true) return null;
  if (!(wppCfg_().responder && props.getProperty('WPP_RESPONDER') !== '0')) return null;
  const out = SpreadsheetApp.getActive().getSheetByName(ABA_WPP);
  if (!out || out.getLastRow() < 2) return null;
  const n = out.getLastRow() - 1, vals = out.getRange(2, 1, n, WPP_COLS.length).getValues();
  const iResp = WPP_COLS.indexOf('Resposta no WhatsApp'), iTel = WPP_COLS.indexOf('Telefone'), iVend = WPP_COLS.indexOf('Vendedor(a)'), iCard = WPP_COLS.indexOf('Card PipeRun'), iInst = WPP_COLS.indexOf('Campanha (instância)'), iNome = WPP_COLS.indexOf('Nome');
  const cfg = wppCfg_(), jaReenv = {}; let feitos = 0;
  for (let r = 0; r < n; r++) {
    if (Date.now() - t0 > 180000) break;
    const row = vals[r], resp = String(row[iResp] || '').trim();
    if (!row[iCard] || resp.indexOf('desligada') === 0 || resp.indexOf('enviada') === 0) continue;
    const num = soNumeros_(row[iTel]), d10 = num.length >= 12 && num.indexOf('55') === 0 ? num.slice(2) : num;
    if (d10.length < 10) continue;
    const kk = telChave_(num); if (jaReenv[kk]) continue; jaReenv[kk] = 1;
    const vp = primeiroNome_(String(row[iVend] || '')), nome = wppNome_(String(row[iNome] || ''));
    const txt = String(wppTextoPara_(String(row[iInst] || ''))).replace('{nome}', nome ? ', ' + nome : '').replace('{artigo}', wppArtigo_(vp)).replace('{vendedor}', vp || 'nossa equipe').replace(/\s+,/g, ',');
    let novo; try { novo = wppEnviar_(props, String(row[iInst] || ''), '55' + d10, txt); } catch (e) { novo = 'erro: ' + String(e.message || e).slice(0, 100); }
    out.getRange(r + 2, iResp + 1).setValue(novo === 'enviada' ? 'enviada (reenvio)' : novo);
    if (novo === 'enviada') feitos++;
  }
  if (feitos) props.setProperty('WPP_REENVIO', Utilities.formatDate(new Date(), CFG.TZ, 'dd/MM HH:mm') + ': ' + feitos + ' reenviado(s)');
  return feitos;
}


function wppTextoPara_(inst) {
  const cfg = wppCfg_();
  if (/hapvida/i.test(String(inst || ''))) return cfg.texto;
  return cfg.textoOptas || 'Oi{nome}! Aqui é da Optas Consultoria 🧡 Já recebemos seu contato e {artigo} {vendedor}, da nossa equipe, vai te chamar em instantes para te ajudar com o seu plano.';
}


// ===================== v207: KOLMEYA (respostas de SMS) → mesma regra do WhatsApp =====================
// Pedido do Kalyl (21/11): o cliente que RESPONDE o SMS (sem ir para o WhatsApp) cai só no painel do Kolmeya. A cada 5 min a automação busca as
// respostas novas (API "Respostas WEB": campanhas enviadas pelo painel) e coloca na mesma entrada do WhatsApp (_wpp_entrada), com a instância
// "KOLMEYA (SMS)". Daí vale a mesma regra: telefone do Projeto Hapvida → reabre o card dele (não conta lead novo); já é nosso → reabre; novo → fila 2.
// "SAIR/PARE/NÃO…" não vira lead. Sem resposta automática no WhatsApp (o cliente veio por SMS). O token fica nas Propriedades do script (menu).
const ABA_KOLMEYA = '_kolmeya', KOLMEYA_COLS = ['ID resposta', 'Recebido em', 'Telefone', 'Resposta', 'Job', 'Situação'];
const KOLMEYA_INST = 'KOLMEYA (SMS)';
function kolmeyaColher_(props, forcar) {
  const tok = props.getProperty('KOLMEYA_TOKEN'); if (!tok) return null;
  if (!forcar && Date.now() - Number(props.getProperty('KOLMEYA_TS') || 0) < 5 * 60000) return null;
  props.setProperty('KOLMEYA_TS', String(Date.now()));
  const k = abaOculta_(ABA_KOLMEYA, KOLMEYA_COLS, true), vistos = {};
  if (k.getLastRow() > 1) k.getRange(2, 1, k.getLastRow() - 1, 1).getValues().forEach(x => { vistos[String(x[0])] = 1; });
  const novos = [], entrada = [], res = { lidas: 0, novas: 0, sair: 0 };
  const kb = kolmeyaBase_(props), kh = kolmeyaHeaders_(props, tok);   // v208: passa pelo intermediário de IP fixo (Cloud Run) quando configurado
  let url = kb + '/api/v1/sms/replys-web';
  for (let pg = 0; pg < 20 && url; pg++) {
    const r = ufFetch_(url, { method: 'post', contentType: 'application/json', muteHttpExceptions: true, headers: kh, payload: JSON.stringify({ period: Number(props.getProperty('KOLMEYA_HORAS') || 48) }) });
    const c = r.getResponseCode();
    if (c !== 200) { const msg = `erro ${c}${c === 401 ? ' (token inválido)' : c === 403 ? ' (o Kolmeya recusou: provavelmente falta LIBERAR O IP — pedir ao suporte do Kolmeya)' : ''}: ${String(r.getContentText()).slice(0, 120)}`; props.setProperty('KOLMEYA_RES', Utilities.formatDate(new Date(), CFG.TZ, 'dd/MM HH:mm') + ': ' + msg); throw new Error(msg); }
    const j = JSON.parse(r.getContentText() || '{}');
    (j.data || []).forEach(d => { res.lidas++; const id = String(d.id || ''); if (!id || vistos[id]) return; vistos[id] = 1;
      const tel = soNumeros_(d.phone), txt = String(d.reply || '').trim(), quando = String(d.received_at || ''), dt = quando ? new Date(quando.replace(' ', 'T') + (/[zZ+]/.test(quando.slice(10)) ? '' : '-03:00')) : new Date();
      const sair = /^\s*(sair|pare|parar|stop|cancelar|cancela|nao|não|n|remover|remova|descadastrar|bloquear|chega|para de)\b/i.test(txt) || !txt;
      novos.push([id, isNaN(dt) ? new Date() : dt, tel, txt.slice(0, 300), String(d.job || ''), sair ? 'descadastro/vazia — não vira lead' : 'enviada para a fila (mesma regra do WhatsApp)']);
      if (sair) { res.sair++; return; }
      res.novas++; entrada.push([isNaN(dt) ? new Date() : dt, KOLMEYA_INST, tel.length <= 11 ? '55' + tel : tel, 'Lead SMS', txt.slice(0, 400) + ` (respondeu o SMS · job ${d.job || '?'})`, 'kolmeya-' + id, '', '']); });
    url = j.next_page_url ? String(j.next_page_url).replace(/^https?:\/\/(www\.)?kolmeya\.com\.br/i, kb) : '';
  }
  // v207 (Kalyl 21/11): quem CLICOU no link do WhatsApp do SMS e NÃO mandou mensagem em 30 min também vira lead ("clicou e não chamou").
  res.cliques = 0;
  try {
    const jaChamou = {}; const ent = SpreadsheetApp.getActive().getSheetByName(ABA_WPP_ENTRADA);
    if (ent && ent.getLastRow() > 1) ent.getRange(2, 3, ent.getLastRow() - 1, 1).getValues().forEach(x => { const kk = telChave_(x[0]); if (kk) jaChamou[kk] = 1; });
    entrada.forEach(x => { const kk = telChave_(x[2]); if (kk) jaChamou[kk] = 1; });
    const ymd = d => Utilities.formatDate(d, CFG.TZ, 'yyyy-MM-dd');
    const r = ufFetch_(kb + '/api/v1/sms/accesses', { method: 'post', contentType: 'application/json', muteHttpExceptions: true, headers: kh,
      payload: JSON.stringify({ start_at: ymd(new Date(Date.now() - 2 * 86400000)), end_at: ymd(new Date()), is_robot: 0, limit: 5000 }) });
    if (r.getResponseCode() === 200) {
      const j = JSON.parse(r.getContentText() || '{}');
      (j.accesses || []).forEach(d => {
        if (String(d.is_robot) === '1' || d.is_robot === true) return;
        const tel = soNumeros_(d.fullphone), kk = telChave_(tel), id = 'clique-' + kk; if (!kk || vistos[id]) return;
        const q = String(d.accessed_at || ''), dt = q ? new Date(q.replace(' ', 'T') + (/[zZ+]/.test(q.slice(10)) ? '' : '-03:00')) : null;
        if (!dt || isNaN(dt) || Date.now() - dt.getTime() < 30 * 60000) return;            // espera 30 min: se chamar no WhatsApp nesse tempo, entra por lá
        vistos[id] = 1;
        if (jaChamou[kk]) { novos.push([id, dt, tel, '(clicou no link)', String(d.job_id || ''), 'clicou e já chamou no WhatsApp — entra por lá']); return; }
        res.cliques++; jaChamou[kk] = 1;
        novos.push([id, dt, tel, '(clicou no link)', String(d.job_id || ''), 'clicou e NÃO chamou — enviado para a fila']);
        entrada.push([dt, KOLMEYA_INST, tel.length <= 11 ? '55' + tel : tel, String(d.name || '').trim() || 'Lead SMS', `CLICOU no link do WhatsApp do SMS e NÃO mandou mensagem (${Number(d.totalAccesses) > 1 ? d.totalAccesses + ' cliques' : '1 clique'} · job ${d.job_id || '?'}). Chame você primeiro.`, id, '', '']);
      });
    } else Logger.log('Kolmeya cliques: HTTP ' + r.getResponseCode());
  } catch (e) { Logger.log('Kolmeya cliques: ' + e); }
  if (novos.length) { const ini = k.getLastRow() + 1; garantirLinhas_(k, ini + novos.length - 1); k.getRange(ini, 1, novos.length, KOLMEYA_COLS.length).setValues(novos); }
  if (entrada.length) { const a = abaOculta_(ABA_WPP_ENTRADA, WPP_ENTRADA_COLS), ini = a.getLastRow() + 1; garantirLinhas_(a, ini + entrada.length - 1); a.getRange(ini, 1, entrada.length, WPP_ENTRADA_COLS.length).setValues(entrada); }
  props.setProperty('KOLMEYA_RES', `${Utilities.formatDate(new Date(), CFG.TZ, 'dd/MM HH:mm')}: ${res.lidas} resposta(s) lidas · ${res.novas} nova(s) para a fila · ${res.sair} descadastro/vazia (ignoradas) · ${res.cliques} clicaram no link e não chamaram (foram para a fila)`);
  return res;
}
/** v208: o Kolmeya só aceita IP liberado e o Apps Script não tem IP fixo → as chamadas passam por um intermediário (Cloud Run + Cloud NAT com IP estático). */
function kolmeyaBase_(props) { return String(props.getProperty('KOLMEYA_PROXY_URL') || 'https://kolmeya.com.br').replace(/\/+$/, ''); }
function kolmeyaHeaders_(props, tok) { const h = { Authorization: 'Bearer ' + tok, Accept: 'application/json' }; const k = props.getProperty('KOLMEYA_PROXY_KEY'); if (props.getProperty('KOLMEYA_PROXY_URL') && k) h['X-Relay-Key'] = k; return h; }
function kolmeyaIntermediarioMenu() {
  const ui = SpreadsheetApp.getUi(), props = PropertiesService.getScriptProperties();
  const r1 = ui.prompt('Kolmeya — intermediário de IP fixo (1/2)', 'Cole o ENDEREÇO do intermediário que o TI publicou no Google Cloud Run (ex.: https://kolmeya-relay-xxxxx-rj.a.run.app).\nDigite APAGAR para voltar a chamar o Kolmeya direto.' + (props.getProperty('KOLMEYA_PROXY_URL') ? '\n(agora: ' + props.getProperty('KOLMEYA_PROXY_URL') + ' — deixe em branco para manter)' : ''), ui.ButtonSet.OK_CANCEL);
  if (r1.getSelectedButton() !== ui.Button.OK) return;
  const u = String(r1.getResponseText() || '').trim();
  if (/^apagar$/i.test(u)) { props.deleteProperty('KOLMEYA_PROXY_URL'); props.deleteProperty('KOLMEYA_PROXY_KEY'); return ui.alert('Intermediário removido: a automação volta a chamar o Kolmeya direto.'); }
  if (u) props.setProperty('KOLMEYA_PROXY_URL', u.replace(/\/+$/, ''));
  const r2 = ui.prompt('Kolmeya — intermediário de IP fixo (2/2)', 'Cole a CHAVE DO INTERMEDIÁRIO (a mesma que o TI colocou na variável RELAY_KEY do Cloud Run).' + (props.getProperty('KOLMEYA_PROXY_KEY') ? '\n(agora: ••• salva — deixe em branco para manter)' : ''), ui.ButtonSet.OK_CANCEL);
  if (r2.getSelectedButton() !== ui.Button.OK) return;
  const k = String(r2.getResponseText() || '').trim(); if (k) props.setProperty('KOLMEYA_PROXY_KEY', k);
  let ip = ''; try { const x = ufFetch_(kolmeyaBase_(props) + '/ip', { muteHttpExceptions: true, headers: kolmeyaHeaders_(props, props.getProperty('KOLMEYA_TOKEN') || '') }); ip = x.getResponseCode() === 200 ? String(x.getContentText()).trim() : 'erro ' + x.getResponseCode() + ': ' + String(x.getContentText()).slice(0, 80); } catch (e) { ip = 'erro: ' + e.message; }
  let teste = ''; try { const x = kolmeyaColher_(props, true); teste = x ? `✅ Kolmeya respondeu: ${x.lidas} resposta(s) lidas · ${x.novas} nova(s) para a fila` : 'sem token do Kolmeya (menu 📩 configurar o token)'; } catch (e) { teste = '❌ ' + e.message; }
  ui.alert('Intermediário configurado', `IP de saída do intermediário: ${ip}\n(este é o IP que o Kolmeya precisa liberar)\n\nTeste com o Kolmeya: ${teste}`, ui.ButtonSet.OK);
}
function kolmeyaConfigMenu() {
  const ui = SpreadsheetApp.getUi(), props = PropertiesService.getScriptProperties();
  const r = ui.prompt('Kolmeya (respostas de SMS)', 'Cole o TOKEN DA API do Kolmeya (no Kolmeya: Documentação da API → Autenticação → "Seu token de autenticação na API").\nNÃO clique em "Gerar novo" lá — isso troca o token.' + (props.getProperty('KOLMEYA_TOKEN') ? '\n(agora: ••• salvo — deixe em branco para manter)' : ''), ui.ButtonSet.OK_CANCEL);
  if (r.getSelectedButton() !== ui.Button.OK) return;
  const t = String(r.getResponseText() || '').trim(); if (t) props.setProperty('KOLMEYA_TOKEN', t.replace(/^Bearer\s+/i, ''));
  try { const x = kolmeyaColher_(props, true); ui.alert(x ? `✅ Kolmeya conectado: ${x.lidas} resposta(s) nas últimas ${props.getProperty('KOLMEYA_HORAS') || 48}h · ${x.novas} nova(s) foram para a fila · ${x.sair} descadastro/vazia.\n\nDaqui pra frente confere sozinho a cada 5 min.` : 'Sem token salvo.'); }
  catch (e) { ui.alert('❌ ' + e.message + '\n\nSe for erro 403: peça ao suporte do Kolmeya para liberar o acesso da API para o Google Apps Script (o Kolmeya exige liberação de IP).'); }
}
function kolmeyaAgoraMenu() { try { const x = kolmeyaColher_(PropertiesService.getScriptProperties(), true); SpreadsheetApp.getUi().alert(x ? `✅ ${x.lidas} lidas · ${x.novas} nova(s) para a fila · ${x.sair} ignoradas` : 'Kolmeya sem token: menu → Kolmeya: configurar.'); } catch (e) { SpreadsheetApp.getUi().alert('❌ ' + e.message); } }

function wppRapido_() {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(1000)) return;
  try {
    const props = PropertiesService.getScriptProperties(), t0 = Date.now();
    try { kolmeyaColher_(props); } catch (e) { Logger.log('Kolmeya: ' + e); }   // v207 (a cada 5 min)
    try { wppProcessar_(props, t0); } catch (e) { Logger.log('wppRapido wppProcessar: ' + e); }
    try { wppReenviarFalhas_(props, t0); } catch (e) { Logger.log('wppRapido reenvio: ' + e); }
  } finally { try { lock.releaseLock(); } catch (e) {} }
}

function instalarGatilhoRapido() {
  ScriptApp.getProjectTriggers().forEach(function(t){ if (t.getHandlerFunction() === 'wppRapido_') ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('wppRapido_').timeBased().everyMinutes(1).create();
  try { SpreadsheetApp.getUi().alert('Gatilho rapido do WhatsApp (1 min) instalado.'); } catch (e) {}
  return 'ok';
}

// ===================== v212: ATUALIZAÇÃO AUTOMÁTICA (GitHub → Apps Script → implantação das TVs) =====================
// Pedido do Kalyl (29/11): o Claude Code altera o código no GitHub e a automação se atualiza sozinha, sem copiar e colar.
// A cada 5 min confere o último commit do branch; se a versão (VERSAO_CODIGO) for MAIOR que a que está rodando:
//   1) troca o Codigo.gs do projeto (Apps Script API), 2) cria uma versão nova, 3) atualiza TODAS as implantações de App da Web
//   (TVs, painel gerencial e webhook do WhatsApp) para essa versão. Os gatilhos (rodar, auditoria…) já usam o código novo na rodada seguinte.
// Segurança: só aplica arquivo inteiro (rodar/doGet/CFG presentes, > 500 KB) e com número de versão maior. Token do GitHub (só leitura) fica em
// Propriedades do script (GITHUB_TOKEN), nunca no código. Precisa: API do Apps Script ligada na conta e os escopos do appsscript.json.
const VERSAO_CODIGO = 236;
CFG.AUTO_ATUALIZA = { repo: 'josekalyl-netizen/leads-hapvida', branch: 'claude/relaxed-cori-57cnjz', arquivo: 'Codigo.gs', intervaloMin: 5 };
function autoAtualizar_(props, forcar) {
  const A = CFG.AUTO_ATUALIZA, tok = props.getProperty('GITHUB_TOKEN'); if (!tok) return null;
  if (!forcar && Date.now() - Number(props.getProperty('ATUALIZA_TS' + sufConta_()) || 0) < A.intervaloMin * 60000 - 30000) return null;
  if (!forcar && Date.now() < Number(props.getProperty('ATUALIZA_PAUSA' + sufConta_()) || 0)) return null;
  props.setProperty('ATUALIZA_TS' + sufConta_(), String(Date.now()));
  const branch = props.getProperty('ATUALIZA_BRANCH') || A.branch, quando = () => Utilities.formatDate(new Date(), CFG.TZ, 'dd/MM HH:mm');
  const falha = (msg, pausaMin) => { props.setProperty('ATUALIZA_ERRO', `${quando()}: ${msg}`); if (pausaMin) props.setProperty('ATUALIZA_PAUSA' + sufConta_(), String(Date.now() + pausaMin * 60000));
    try { if (!silencio_()) enviar_(destinatarios_('EMAIL_ERRO'), '⚠️ Atualização automática da automação não foi aplicada', layout_({ rotulo: 'W3G CONSULTORIA · AUTOMAÇÃO', titulo: 'Atualização não aplicada', subtitulo: 'A automação continua rodando na versão v' + VERSAO_CODIGO,
      stats: [['v' + VERSAO_CODIGO, 'RODANDO']], corpo: `<p style="font-size:14px;color:#444;line-height:1.6;">${esc_(msg)}</p>`, rodape: 'Aviso automático, no máximo 1 por dia.' })); } catch (e) {}
    return { erro: msg }; };
  const gh = (caminho, bruto) => ufFetch_('https://api.github.com/repos/' + A.repo + caminho, { muteHttpExceptions: true,
    headers: { Authorization: 'Bearer ' + tok, Accept: bruto ? 'application/vnd.github.raw' : 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' } });
  const rc = gh('/commits/' + encodeURIComponent(branch));
  if (rc.getResponseCode() !== 200) return falha(`GitHub respondeu ${rc.getResponseCode()} ao ler o branch "${branch}"` + (rc.getResponseCode() === 401 ? ' (token do GitHub inválido ou vencido: menu 🔄 Atualização automática: configurar)' : ''), 60);
  const sha = String(JSON.parse(rc.getContentText()).sha || '');
  if (!forcar && sha && sha === props.getProperty('ATUALIZA_SHA')) return { nada: true };
  const rf = gh('/contents/' + encodeURIComponent(A.arquivo) + '?ref=' + sha, true);
  if (rf.getResponseCode() !== 200) return falha(`GitHub respondeu ${rf.getResponseCode()} ao baixar ${A.arquivo}`, 60);
  const src = rf.getContentText('UTF-8'), mv = src.match(/const VERSAO_CODIGO = (\d+);/), v = mv ? Number(mv[1]) : 0;
  if (!(src.length > 500000 && /\nfunction rodar\(\) \{/.test(src) && /\nfunction doGet\(e\) \{/.test(src) && /\nconst CFG = \{/.test(src) && v)) { props.setProperty('ATUALIZA_SHA', sha); return falha('o arquivo do GitHub veio incompleto ou sem número de versão — ignorei (nada foi trocado)', 0); }
  if (v <= VERSAO_CODIGO) { props.setProperty('ATUALIZA_SHA', sha); props.deleteProperty('ATUALIZA_ERRO'); return { mesma: true, v }; }
  const sid = ScriptApp.getScriptId(), H = { Authorization: 'Bearer ' + ScriptApp.getOAuthToken() }, api = 'https://script.googleapis.com/v1/projects/' + sid;
  const chama = (metodo, caminho, corpo) => { const o = { method: metodo, muteHttpExceptions: true, headers: H }; if (corpo) { o.contentType = 'application/json'; o.payload = JSON.stringify(corpo); }
    const r = ufFetch_(api + caminho, o), c = r.getResponseCode(), t = r.getContentText(); let j = null; try { j = JSON.parse(t || '{}'); } catch (e) {}
    if (c >= 300) { const m = String((j && j.error && j.error.message) || t).slice(0, 300);
      throw new Error(/User has not enabled/i.test(m) ? 'a API do Apps Script está DESLIGADA nesta conta (' + contaAtual_() + '): ligue em script.google.com/home/usersettings'
        : /has not been used|is disabled|SERVICE_DISABLED/i.test(m) ? 'a "Apps Script API" está desligada no projeto do Google Cloud ligado ao Apps Script (console.cloud.google.com/apis/library/script.googleapis.com)'
        : /only users who created/i.test(m) ? 'só a conta que criou essa implantação pode atualizá-la — a automação tenta de novo quando for a vez dela'
        : /insufficient|scope/i.test(m) ? 'faltam as permissões no appsscript.json (escopos script.projects e script.deployments) — veja o LEIA-ME' : `Apps Script API ${metodo.toUpperCase()} ${caminho} → ${c}: ${m}`); }
    return j || {}; };
  const novidade = ((src.match(/\* VERSÃO: (v\d+[^\n]*)/) || [])[1] || 'v' + v).trim();
  try {
    const cont = chama('get', '/content'), arqs = (cont.files || []).map(f => ({ name: f.name, type: f.type, source: f.source }));
    const i = arqs.findIndex(f => f.type === 'SERVER_JS' && /\nfunction rodar\(\) \{/.test(f.source)); if (i < 0) throw new Error('não achei o arquivo do código no projeto');
    arqs[i].source = src; chama('put', '/content', { files: arqs });
    let vn = 0, impl = [];
    try { vn = Number(chama('post', '/versions', { description: novidade.slice(0, 180) }).versionNumber || 0); if (vn) props.setProperty('ATUALIZA_VN', String(vn)); } catch (e) { impl.push('versão não criada: ' + String(e.message || e).slice(0, 140)); }
    if (vn) (chama('get', '/deployments').deployments || []).forEach(d => { const cfg = d.deploymentConfig || {};
      if (!cfg.versionNumber || !(d.entryPoints || []).some(p => p.entryPointType === 'WEB_APP')) return;   // HEAD (teste) e o que não é App da Web ficam como estão
      try { chama('put', '/deployments/' + d.deploymentId, { deploymentConfig: { scriptId: sid, versionNumber: vn, manifestFileName: 'appsscript', description: novidade.slice(0, 180) } }); impl.push('implantação ' + String(d.deploymentId).slice(-6) + ' → versão ' + vn); }
      catch (e) { impl.push('implantação ' + String(d.deploymentId).slice(-6) + ': ' + String(e.message || e).slice(0, 120)); } });
    props.setProperty('ATUALIZA_SHA', sha); props.deleteProperty('ATUALIZA_ERRO'); props.deleteProperty('ATUALIZA_PAUSA' + sufConta_());
    props.setProperty('ATUALIZA_RES', `${quando()}: v${VERSAO_CODIGO} → v${v} aplicada · ${impl.join(' · ') || 'sem implantação de App da Web'}`);
    try { enviar_(destinatarios_('EMAIL_ERRO'), `✅ Automação atualizada sozinha para v${v}`, layout_({ rotulo: 'W3G CONSULTORIA · AUTOMAÇÃO', titulo: `Atualizada para v${v}`, subtitulo: esc_(novidade),
      stats: [['v' + VERSAO_CODIGO, 'ANTES'], ['v' + v, 'AGORA']], corpo: `<p style="font-size:14px;color:#444;line-height:1.6;">O código novo já está no Apps Script${vn ? ' e as TVs / painéis já abrem na versão ' + vn : ''}. Você não precisa fazer nada.<br><br>${esc_(impl.join(' · '))}</p>`, rodape: 'Aviso automático a cada atualização.' })); } catch (e) {}
    return { aplicada: true, de: VERSAO_CODIGO, para: v, impl };
  } catch (e) { return falha(String(e.message || e), /DESLIGADA|appsscript\.json/.test(String(e.message || e)) ? 360 : 30); }
}
function autoAtualizarResumo_() {
  const p = PropertiesService.getScriptProperties();
  if (!p.getProperty('GITHUB_TOKEN')) return `rodando v${VERSAO_CODIGO} · DESLIGADA (falta o token do GitHub: menu 🔄 Atualização automática: configurar)`;
  return `rodando v${VERSAO_CODIGO} · confere o GitHub a cada ${CFG.AUTO_ATUALIZA.intervaloMin} min` + (p.getProperty('ATUALIZA_RES') ? ' · última: ' + p.getProperty('ATUALIZA_RES') : '') + (p.getProperty('ATUALIZA_ERRO') ? ' · ⚠️ ' + p.getProperty('ATUALIZA_ERRO') : '')
    + (p.getProperty('IMPLANTA_RES') ? ' · TVs: ' + p.getProperty('IMPLANTA_RES') : '');
}
/** v216: deixa as implantações de App da Web (TVs, painel, link do WhatsApp) na versão mais nova. O Google só deixa a CONTA QUE CRIOU a implantação
 *  atualizá-la; por isso cada conta do revezamento tenta (a cada 5 min) e as que não são donas só anotam e seguem. */
function autoImplantar_(props, forcar) {
  if (!props.getProperty('GITHUB_TOKEN')) return null;
  const suf = sufConta_(), quando = () => Utilities.formatDate(new Date(), CFG.TZ, 'dd/MM HH:mm');
  if (!forcar && Date.now() - Number(props.getProperty('IMPLANTA_TS' + suf) || 0) < 5 * 60000 - 30000) return null;
  if (!forcar && Date.now() < Number(props.getProperty('IMPLANTA_PAUSA' + suf) || 0)) return null;
  props.setProperty('IMPLANTA_TS' + suf, String(Date.now()));
  const sid = ScriptApp.getScriptId(), H = { Authorization: 'Bearer ' + ScriptApp.getOAuthToken() }, api = 'https://script.googleapis.com/v1/projects/' + sid;
  const chama = (metodo, caminho, corpo) => { const o = { method: metodo, muteHttpExceptions: true, headers: H }; if (corpo) { o.contentType = 'application/json'; o.payload = JSON.stringify(corpo); }
    const r = ufFetch_(api + caminho, o); let j = {}; try { j = JSON.parse(r.getContentText() || '{}'); } catch (e) {} return { c: r.getResponseCode(), j, m: String((j.error && j.error.message) || '').slice(0, 200) }; };
  let vn = Number(props.getProperty('ATUALIZA_VN') || 0);
  if (!vn || forcar) {   // descobre a versão mais nova (só quando não sabe — economiza chamadas)
    let tok = '', n = 0; do { const r = chama('get', '/versions?pageSize=50' + (tok ? '&pageToken=' + encodeURIComponent(tok) : '')); if (r.c >= 300) { props.setProperty('IMPLANTA_PAUSA' + suf, String(Date.now() + 60 * 60000)); props.setProperty('IMPLANTA_RES', `${quando()}: não consegui ler as versões (${r.c}) com ${contaAtual_()}`); return null; }
      (r.j.versions || []).forEach(v => { vn = Math.max(vn, Number(v.versionNumber) || 0); }); tok = r.j.nextPageToken || ''; } while (tok && ++n < 20);
    if (vn) props.setProperty('ATUALIZA_VN', String(vn));
  }
  if (!vn) return null;
  const d = chama('get', '/deployments'); if (d.c >= 300) { props.setProperty('IMPLANTA_PAUSA' + suf, String(Date.now() + 60 * 60000)); return null; }
  const web = (d.j.deployments || []).filter(x => (x.deploymentConfig || {}).versionNumber && (x.entryPoints || []).some(e => e.entryPointType === 'WEB_APP'));
  const velhas = web.filter(x => Number(x.deploymentConfig.versionNumber) < vn); if (!velhas.length) { if (props.getProperty('IMPLANTA_PEND')) { props.deleteProperty('IMPLANTA_PEND'); } props.setProperty('IMPLANTA_RES', `${quando()}: ${web.length} link(s) na versão ${vn} ✅`); return { ok: web.length }; }
  const feitas = [], donas = [];
  velhas.forEach(x => { const r = chama('put', '/deployments/' + x.deploymentId, { deploymentConfig: { scriptId: sid, versionNumber: vn, manifestFileName: 'appsscript', description: 'v' + VERSAO_CODIGO + ' (automático)' } });
    if (r.c < 300) feitas.push(String(x.deploymentId).slice(-6)); else donas.push(String(x.deploymentId).slice(-6) + (/only users who created/i.test(r.m) ? '' : ' (' + r.c + ': ' + r.m.slice(0, 80) + ')')); });
  if (feitas.length) { props.setProperty('IMPLANTA_RES', `${quando()}: ${feitas.length} link(s) → versão ${vn} por ${contaAtual_()}` + (donas.length ? ` · ${donas.length} esperando a conta que criou` : ''));
    try { enviar_(destinatarios_('EMAIL_ERRO'), `📺 TVs atualizadas para a v${VERSAO_CODIGO}`, layout_({ rotulo: 'W3G CONSULTORIA · AUTOMAÇÃO', titulo: `TVs na v${VERSAO_CODIGO}`, subtitulo: 'As TVs, o painel e os links já abrem na versão mais nova.',
      stats: [['v' + VERSAO_CODIGO, 'TVs'], [String(feitas.length), 'LINKS']], corpo: `<p style="font-size:14px;color:#444;line-height:1.6;">Atualizado pela conta ${esc_(contaAtual_())}. Você não precisa fazer nada.</p>`, rodape: 'Aviso automático a cada atualização.' })); } catch (e) {} }
  else props.setProperty('IMPLANTA_RES', `${quando()}: ${donas.length} link(s) na versão antiga — só a conta que criou o link pode atualizar; ${contaAtual_()} não é ela (as outras contas tentam na vez delas)`);
  return { feitas, donas };
}
function autoAtualizarConfigMenu() {
  const ui = SpreadsheetApp.getUi(), props = PropertiesService.getScriptProperties();
  const r = ui.prompt('Atualização automática (GitHub)', 'Cole o TOKEN do GitHub (só leitura do repositório leads-hapvida).' + (props.getProperty('GITHUB_TOKEN') ? '\n(agora: ••• salvo — deixe em branco para manter)' : ''), ui.ButtonSet.OK_CANCEL);
  if (r.getSelectedButton() !== ui.Button.OK) return;
  const t = String(r.getResponseText() || '').trim(); if (t) props.setProperty('GITHUB_TOKEN', t);
  props.deleteProperty('ATUALIZA_PAUSA' + sufConta_());
  const x = autoAtualizar_(props, true);
  ui.alert(!x ? 'Sem token salvo.' : x.erro ? '❌ ' + x.erro : x.aplicada ? `✅ Atualizada agora: v${x.de} → v${x.para}.\n${x.impl.join('\n')}\n\nFeche e abra a planilha para ver o menu novo.` : `✅ Ligada. Você já está na versão mais nova (v${VERSAO_CODIGO}).\nDaqui pra frente ela se atualiza sozinha a cada ${CFG.AUTO_ATUALIZA.intervaloMin} min, inclusive as TVs.`);
}
function autoAtualizarAgoraMenu() {
  const props = PropertiesService.getScriptProperties(); props.deleteProperty('ATUALIZA_PAUSA' + sufConta_());
  const x = autoAtualizar_(props, true), ui = SpreadsheetApp.getUi();
  let tv = ''; if (x && !x.erro && !x.aplicada) { try { const t = autoImplantar_(props, true); tv = !t ? '' : t.ok != null ? `\n📺 TVs: ${t.ok} link(s) já na versão mais nova ✅` : t.feitas && t.feitas.length ? `\n📺 TVs: ${t.feitas.length} link(s) atualizado(s) agora ✅` : `\n📺 TVs: esta conta (${contaAtual_()}) não é a que criou o link das TVs — abra a planilha com a conta que criou e clique aqui de novo.`; } catch (e) { tv = '\n📺 TVs: ' + e; } }
  ui.alert(!x ? 'Atualização automática desligada: falta o token do GitHub (menu 🔄 Atualização automática: configurar).' : x.erro ? '❌ ' + x.erro : x.aplicada ? `✅ v${x.de} → v${x.para} aplicada.\n${x.impl.join('\n')}` : `Código já está na versão mais nova (v${VERSAO_CODIGO}).` + tv);
}

// ===================== v212: FILA DO MOVIMENTA (toda proposta do sistema → "Falta cadastrar") =====================
// Pedido do Kalyl (29/11): toda proposta que entra no sistema (PF do ASI com pasta no Drive + PME do Planium) já vai para a aba "Fila MoviMenta".
// A situação de cada uma é calculada sozinha a partir do que a Hapvida diz e do que está no MoviMenta (coluna "Status no MoviMenta"):
//   ⏳ Falta cadastrar · 🔁 Falta mover para Implantada · 🔁 Falta marcar Cancelada · 🙋 Precisa de humano (Validação SISWEB) · ✅ OK no MoviMenta · ⛔ NÃO cadastrar (outra promotoria).
// Quando a API do MoviMenta chegar (chave em MOVIMENTA_API_KEY), movimentaEnviar_ cadastra/atualiza cada linha sozinha, sem duplicar (procura antes por
// nº da proposta e CPF/CNPJ) e com o selo Projeto Hapvida. CPF/CNPJ NÃO ficam nesta aba: vêm da planilha "00 - Dados para cadastro" da pasta do Drive.
// v213: as 3 abas (Fila / Propostas / Pendências MoviMenta) viraram UMA só: "MoviMenta". As duas antigas ficam ocultas (não apagadas), só como histórico.
const ABA_MM_FILA = 'MoviMenta', ABA_MM_FILA_ANTIGA = 'Fila MoviMenta', ABA_MM_PROP = 'Propostas MoviMenta', ABA_MM_PEND = 'Pendências MoviMenta', ABA_MM_DADOS = '_movimenta_dados';
const MM_COLS = ['#', 'SITUAÇÃO', 'O que fazer', 'Quem faz', 'Quando', 'Feito? (✔)', 'Nº proposta', 'Data da proposta', 'Tipo', 'Cliente', 'Equipe', 'Vendedor(a)', 'Situação na Hapvida',
  'Status no MoviMenta (hoje)', 'Lançar como', 'Projeto Hapvida', 'Vigência / implantação', 'Plano', 'Valor mensal', 'Vidas', 'Cadastro completo?', 'Anexos no MoviMenta',
  'E-mail', 'Telefone', 'Corretor no MoviMenta', 'Pasta no Drive', 'Entrou em', 'Atualizado em', 'Observação', 'ID MoviMenta'];   // v221: + ID MoviMenta (fim da URL da proposta no painel)   // v215: + #, Quando, Data da proposta, Projeto Hapvida
const MM_C = {}; MM_COLS.forEach((c, i) => { MM_C[c] = i; });
const MM_LARG = [40, 230, 380, 150, 100, 70, 95, 100, 50, 260, 95, 110, 150, 150, 110, 80, 115, 260, 95, 55, 230, 120, 210, 120, 220, 200, 110, 110, 320, 290];
const MM_SIT = { falta: '⏳ Falta cadastrar', mover: '🔁 Falta mover para Implantada', cancelar: '🔁 Falta marcar Cancelada', humano: '🙋 Precisa de humano (Validação SISWEB)',
  completar: '📝 Falta completar o cadastro', ok: '✅ OK no MoviMenta', mesmo: '✅ Mesmo cliente já no MoviMenta', outra: '⛔ NÃO cadastrar (outra promotoria)' };
const MM_CORRETOR = { 'Mogi': 'Optas Consultoria Mogi', 'Consolação': 'VERUS CONSULTORIA EM SEGUROS LTDA', 'Gileade': 'Guilherme Kaique (Gileade)' };
/** Guardado pela criação da pasta PF: o que o MoviMenta pede e que só existe no contrato do ASI (plano, valor, vidas, planilha de dados). */
function movimentaDadosPF_(nu, d) {
  const a = abaOculta_(ABA_MM_DADOS, ['Nº proposta', 'Plano', 'Valor mensal', 'Vidas', 'Planilha "Dados para cadastro"', 'Atualizado em']), n = a.getLastRow();
  const ids = n > 1 ? a.getRange(2, 1, n - 1, 1).getValues().map(x => String(x[0])) : [], k = ids.indexOf(String(nu)), lin = k >= 0 ? k + 2 : n + 1;
  garantirLinhas_(a, lin); a.getRange(lin, 1, 1, 6).setValues([[String(nu), d.plano || '', Number(d.valor) || '', Number(d.vidas) || '', d.dados || '', new Date()]]);
}
/** Lê uma aba procurando a linha de cabeçalho que tem "Nº proposta" (funciona com o layout antigo e o novo). Devolve [{coluna: valor}]. */
function movimentaLerPorCab_(aba) {
  if (!aba || aba.getLastRow() < 2) return [];
  const v = aba.getRange(1, 1, aba.getLastRow(), aba.getLastColumn()).getValues();
  const h = v.findIndex(r => r.some(c => /^n[ºo°]\s*proposta/i.test(String(c).trim()))); if (h < 0) return [];
  const cab = v[h].map(c => String(c).trim());
  return v.slice(h + 1).map(r => { const o = {}; cab.forEach((c, i) => { if (c) o[c] = r[i]; }); return o; });
}
// ===================== v232: AJUSTE DE CARDS AUTORIZADO PELO KALYL (30/11) =====================
// PME implantada na Hapvida que estava sem card: o Kalyl indicou o card certo. A proposta é ligada ao card (aba _planium_propostas,
// coluna "Card — corrigir aqui") e o card vai para IMPLANTADO como GANHO, para contar na meta da vendedora dona do card.
// Roda 1x por card (fica anotado em AJUSTE_CARDS_FEITO). O valor do card NÃO é mudado aqui (fica o que está no card).
const AJUSTE_CARDS_KALYL = [
  { card: '65583835', proposta: '1018893', cliente: 'JL Elétrica Ltda (PME)', impl: '10/11/2026', vidas: 4 },
  { card: '65907443', proposta: '1281202', cliente: 'Victor Souza Rossini (PME)', impl: '25/11/2026', vidas: 3 },
  { card: '65462001', proposta: '537763', cliente: 'Anderson Santos Lima (PME · Gileade)', vidas: 4, etapa: 'contrato' },   // em análise na Hapvida → fica/volta em EM CONTRATO
  // v233 (Kalyl 30/11): proposta viva na Hapvida (aguardando pagamento / assinado / em análise) com o card fora de etapa de meta → EM CONTRATO, valor da proposta
  { card: '65890264', proposta: '4823760', cliente: 'José Josival Lino Soares', etapa: 'contrato', valor: 273.48 },
  { card: '65688169', proposta: '4811947', cliente: 'Beatriz Agustinho Ferreira Ribeiro', etapa: 'contrato', valor: 340.76 },
  { card: '65307854', proposta: '1074571', cliente: 'Vitor da Fonseca Doria da Silva (PME)', etapa: 'contrato', valor: 131.20 },
  { card: '65333518', proposta: '4790542 / 4803331', cliente: 'Pamela da Silva Santos', etapa: 'contrato', valor: 268.71 },
  { card: '65794550', proposta: '4818696', cliente: 'Viviane Gomes de Souza', etapa: 'contrato', valor: 453.60 },
  { card: '65172619', proposta: '4781246', cliente: 'Anderson Luiz da Silva', etapa: 'contrato', valor: 301.58 },
  { card: '65272011', proposta: '4790462', cliente: 'Mariana Pontes Arão', etapa: 'contrato', valor: 171.09 },
  { card: '65301781', proposta: '4791335', cliente: 'Katia Patricia Queiroz dos Santos', etapa: 'contrato', valor: 271.44 },
  // v236 (Kalyl 30/11)
  { card: '66046274', proposta: '4832927', cliente: 'Marcelo Wesley da Silva Lira', impl: 'Hapvida (Processado)', vidas: 1, valor: 385.30 },
  { card: '65552736', proposta: '4811744', cliente: 'Breno Brisola', impl: 'Hapvida', valor: 356.48 },
  { card: '65691862', proposta: '4813524', cliente: 'Talita Jeronima Silva Santos Jangrossi', impl: 'Hapvida', valor: 261.45 },
  { card: '65671785', proposta: '4811865', cliente: 'Andreina Lohana Rubens da Costa', impl: 'Hapvida', valor: 454.31 },
];
// v233 (Kalyl 30/11: "as de outubro precisam contar na meta deles pois não pagamos essas vendas"): card → mês da meta em que conta
// (vale para o Desempenho — Projeto Hapvida e para o Painel de Implantação; sai do mês original)
const META_MES_FORCADO = {
  '65165335': '2026-11', '65274261': '2026-11', '65278224': '2026-11',   // implantadas em outubro (Isabelly, Joselita, Andrielli/Tiago)
  '65165660': '2026-11',                                                  // Kaellen — Em contrato, lead de outubro
  '65307854': '2026-11', '65333518': '2026-11', '65172619': '2026-11', '65272011': '2026-11', '65301781': '2026-11',   // leads de outubro que voltam para Em contrato
  '65176293': '2026-11', '65211809': '2026-11', '65328724': '2026-11', '65332343': '2026-11', '65390068': '2026-11', '65639715': '2026-11',   // v234: Em contrato com lead de outubro (Jairo, Rafael, Julia, Maria, Daniele, Marcela)
};
// v233: propostas que ficam EM ANÁLISE no MoviMenta mesmo se a Hapvida cancelar (a automação não manda Cancelada)
const MM_MANTER_ANALISE = { '4790542': 1, '4803331': 1, '4818696': 1, '4781246': 1, '4790462': 1, '4791335': 1, '4823760': 1, '4811947': 1, '1074571': 1, '4781098': 1 };
// v235 (Kalyl 30/11): venda sem card → a automação CRIA o card (dados do cliente lidos da aba MoviMenta na hora; nada pessoal fica no código)
const CRIAR_CARDS_KALYL = [
  { proposta: '4814574', vend: 'Samia Pereira Mesquita', valor: 353.60, vidas: 2, impl: '13/11/2026', obs: 'venda da própria vendedora Samia' },
  // v236 (Kalyl 30/11): PME implantadas sem card → usuário Kalyl Soares, no guarda-chuva da equipe (conta no total da equipe, não de uma vendedora)
  { proposta: '888832', gestor: true, unidade: 'Consolação', valor: 0, vidas: 2, impl: '12/11/2026', pme: true },
  { proposta: '1163857', gestor: true, unidade: 'Consolação', valor: 0, vidas: 5, impl: '19/11/2026', pme: true },
  { proposta: '1295334', gestor: true, unidade: 'Mogi', valor: 0, vidas: 3, impl: '26/11/2026', pme: true },
];
/** v236: id do usuário Kalyl Soares no PipeRun (procura pelo nome; guarda em PIPERUN_USER_KALYL). */
function prUsuarioKalyl_(props) {
  const ja = props.getProperty('PIPERUN_USER_KALYL'); if (ja) return Number(ja);
  const us = prLista_(pr_('get', '/users?show=200')), u = us.find(x => /kalyl/.test(semAcento_(String(x.name || '')))); if (!u) return 0;
  props.setProperty('PIPERUN_USER_KALYL', String(u.id)); return Number(u.id);
}
/** v236: vendas do gestor (Kalyl) que contam no total da equipe no ciclo atual: { 'Consolação': { qtd, valor, vidas } }. */
function gestorForaPorUnidade_() {
  const out = {}; let feito = {}; try { feito = JSON.parse(PropertiesService.getScriptProperties().getProperty('CRIAR_CARDS_FEITO') || '{}'); } catch (e) { return out; }
  const ciclo = cicloImpl_(new Date()).chave;
  CRIAR_CARDS_KALYL.filter(c => c.gestor).forEach(c => { const r = feito[c.proposta]; if (!r || !r.card) return;
    const d = retrabData_(c.impl); if (!d || cicloImpl_(d).chave !== ciclo) return;
    const x = out[c.unidade] = out[c.unidade] || { qtd: 0, valor: 0, vidas: 0 }; x.qtd++; x.valor += Number(c.valor) || 0; x.vidas += c.vidas || 0; });
  return out;
}
function criarCardsKalyl_(props) {
  let feito = {}; try { feito = JSON.parse(props.getProperty('CRIAR_CARDS_FEITO') || '{}'); } catch (e) {}
  const falta = CRIAR_CARDS_KALYL.filter(c => !(feito[c.proposta] && feito[c.proposta].card && feito[c.proposta].ok)); if (!falta.length) return;
  let mapaV = {}; try { mapaV = JSON.parse(props.getProperty('PIPERUN_VENDEDORAS') || '{}'); } catch (e) {}
  const ss = SpreadsheetApp.getActive(), mm = {}; try { movimentaLerPorCab_(ss.getSheetByName(ABA_MM_FILA)).forEach(o => { mm[String(o['Nº proposta'] || '').trim()] = o; }); } catch (e) {}
  falta.forEach(c => {
    const r = feito[c.proposta] = feito[c.proposta] || { tent: 0 }; r.tent++; r.ts = Date.now();
    if (r.tent > 3) { r.msg = 'desisti após 3 tentativas: ' + (r.msg || ''); return; }
    try {
      const dono = c.gestor ? { id: prUsuarioKalyl_(props) } : mapaV[c.vend]; if (!dono || !dono.id) { r.msg = (c.gestor ? 'não achei o usuário Kalyl' : 'vendedora') + ' no PipeRun'; return; }
      const o = mm[c.proposta] || {}, nome = String(o['Cliente'] || 'Cliente').trim().replace(/^\d{8}\s+/, '').replace(/\s+\d{11,14}$/, '').replace(/\s*\(PME\)\s*$/i, '') || 'Cliente',   // v236: sem CPF/CNPJ no nome
        tel = String(o['Telefone'] || '').replace(/\D/g, ''), mail = String(o['E-mail'] || '').trim();
      const uni = c.gestor ? (CFG.UNIDADES || []).find(u => u.nome === c.unidade) : unidadeDe_(c.vend), fu = funilUnidade_(props, uni), pipe = fu.pipeline || Number(props.getProperty('PIPERUN_PIPELINE'));
      const dest = prLista_(pr_('get', `/stages?show=200&pipeline_id=${pipe}`)).find(e => /implantad/.test(semAcento_(String(e.name || ''))));
      if (!dest) { r.msg = 'funil sem etapa IMPLANTADO'; return; }
      if (!r.card) {
        const pc = { name: nome }; if (tel) pc.contactPhones = [tel]; if (/@/.test(mail)) pc.contactEmails = [mail];
        const pessoa = prId_(pr_('post', '/persons', pc)); if (!pessoa) { r.msg = 'PipeRun não devolveu a pessoa'; return; }
        const deal = { pipeline_id: pipe, stage_id: Number(dest.id), person_id: Number(pessoa), owner_id: Number(dono.id), value: c.valor || 0,
          title: `${CFG.PIPERUN_PROJETO}${c.pme ? ' PJ' : ''} | ${nome.replace(/^\d{8}\s+/, '').replace(/\s+\d{11,14}$/, '')} | ${tel ? formatarTelefone_(tel) : 'proposta ' + c.proposta}`, reference: 'kalyl-' + c.proposta };
        r.card = String(prId_(pr_('post', '/deals', deal)) || ''); if (!r.card) { r.msg = 'PipeRun não criou o card'; return; }
        try { pr_('post', '/notes', { deal_id: Number(r.card), text: `✅ <b>Venda implantada na Hapvida</b> — proposta ${c.proposta}${c.pme ? ' (PME, Planium)' : ''} · ${c.vidas} vida(s)${c.valor ? ' · ' + brl_(c.valor) + '/mês' : ''} · implantada em ${c.impl}${c.obs ? ' · ' + esc_(c.obs) : ''}${c.gestor ? ' · conta no total da equipe ' + esc_(c.unidade) : ''}.<br>Card criado pela automação a pedido do Kalyl (30/11).` }); } catch (e) {}
      }
      const g = pr_('get', '/deals/' + r.card), d = (g && g.data && (g.data.data || g.data)) || {};
      if (Number(d.stage_id) !== Number(dest.id)) pr_('put', '/deals/' + r.card, { stage_id: Number(dest.id) });
      if (c.valor && Math.abs(valorDeal_(d) - c.valor) >= 0.01) pr_('put', '/deals/' + r.card, { value: c.valor });
      if (situacaoDeal_(d) !== 'Ganha') pr_('put', '/deals/' + r.card, { status: modeloGanho_(props, lerFotoFunil_()) });
      const g2 = pr_('get', '/deals/' + r.card), d2 = (g2 && g2.data && (g2.data.data || g2.data)) || {};
      r.ok = situacaoDeal_(d2) === 'Ganha' && Number(d2.stage_id) === Number(dest.id); r.msg = (r.ok ? 'card ' : 'card criado, conferir: ') + r.card;
      try { const a = ss.getSheetByName(c.pme ? ABA_PLANIUM_PROP : ABA_IMPL); if (a && a.getLastRow() > 1) { const v = a.getRange(2, 1, a.getLastRow() - 1, 12).getValues(); const i = v.findIndex(x => String(c.pme ? x[1] : x[0]) === c.proposta); const col = c.pme ? 12 : 8; if (i >= 0 && !String(v[i][col - 1] || '')) a.getRange(i + 2, col).setValue(r.card); } } catch (e) {}
    } catch (e) { r.msg = String(e.message || e).slice(0, 150); }
  });
  props.setProperty('CRIAR_CARDS_FEITO', JSON.stringify(feito));
}
function ajusteCardsKalyl_(props) {
  if (!props.getProperty('PIPERUN_TOKEN')) return;
  try { criarCardsKalyl_(props); } catch (e) { Logger.log('Criar cards (Kalyl): ' + e); }   // v235
  let feito = {}; try { feito = JSON.parse(props.getProperty('AJUSTE_CARDS_FEITO') || '{}'); } catch (e) {}
  const falta = AJUSTE_CARDS_KALYL.filter(a => !feito[a.card] || feito[a.card].ok !== true); if (!falta.length) return;
  const etapas = {}, lista = p => { if (!etapas[p]) etapas[p] = prLista_(pr_('get', `/stages?show=200&pipeline_id=${p}`)); return etapas[p]; };
  const ler = id => { const j = pr_('get', '/deals/' + id); return (j && j.data && (j.data.data || j.data)) || {}; };
  falta.forEach(a => {
    const r = feito[a.card] = feito[a.card] || { tent: 0 }; r.tent++; r.ts = Date.now();
    if (r.tent > 3) { r.msg = 'desisti após 3 tentativas: ' + (r.msg || ''); return; }
    try {
      const d = ler(a.card); if (!d.id) { r.msg = 'não achei o card'; return; }
      const alvo = a.etapa === 'contrato' ? /em contrato/ : /implantad/, dest = lista(d.pipeline_id).find(e => alvo.test(semAcento_(String(e.name || ''))));
      if (!dest) { r.msg = 'o funil do card não tem a etapa ' + (a.etapa === 'contrato' ? 'EM CONTRATO' : 'IMPLANTADO'); return; }
      const jaOk = Number(d.stage_id) === Number(dest.id) && situacaoDeal_(d) === 'Ganha';
      if (a.valor && Math.abs(valorDeal_(d) - a.valor) >= 0.01) { pr_('put', '/deals/' + a.card, { value: a.valor }); try { marcarValorAuto_(a.card, a.valor, Utilities.formatDate(new Date(), CFG.TZ, 'dd/MM HH:mm') + '|kalyl'); } catch (e) {} }   // v233
      if (!jaOk) {
        if (situacaoDeal_(d) !== 'Aberta') pr_('put', '/deals/' + a.card, { status: 0 });          // reabre (estava perdido/ganho)
        if (Number(d.stage_id) !== Number(dest.id)) pr_('put', '/deals/' + a.card, { stage_id: Number(dest.id) });
        pr_('put', '/deals/' + a.card, { status: modeloGanho_(props, lerFotoFunil_()) });
      }              // ganho, igual aos outros implantados
      const g = ler(a.card), et = (lista(g.pipeline_id).find(e => Number(e.id) === Number(g.stage_id)) || {}).name || '';
      try { pr_('post', '/notes', { deal_id: Number(a.card), text: `✅ <b>${a.impl ? 'Venda implantada na Hapvida' : 'Venda em andamento na Hapvida'}</b> — ${esc_(a.cliente)} · proposta ${a.proposta}${a.vidas ? ' · ' + a.vidas + ' vida(s)' : ''}${a.valor ? ' · ' + brl_(a.valor) + '/mês' : ''}${a.impl ? ' · implantada em ' + a.impl : ''}${META_MES_FORCADO[a.card] ? ' · conta na meta de novembro' : ''}.<br>Card ajustado pela automação a pedido do Kalyl (30/11) para contar na meta.` }); } catch (e) {}
      r.ok = alvo.test(semAcento_(et)) && situacaoDeal_(g) === 'Ganha';
      r.msg = `${et} · ${situacaoDeal_(g)}`;
    } catch (e) { r.msg = String(e.message || e).slice(0, 150); }
  });
  props.setProperty('AJUSTE_CARDS_FEITO', JSON.stringify(feito));
  try { painelImplantacao_(); } catch (e) {}
}
function movimentaTeste_(props) {   // v226/v227: teste pedido pelo menu roda na rodada da automação (que tem acesso ao Drive)
  const teste = props.getProperty('MM_TESTE');
  if (!teste) return;
  props.deleteProperty('MM_TESTE'); let x = null; try { x = movimentaEnviar_(props, teste); } catch (e) { x = { msgs: ['erro: ' + String(e.message || e).slice(0, 120)] }; }
  props.setProperty('MM_TESTE_RES', `${Utilities.formatDate(new Date(), CFG.TZ, 'dd/MM HH:mm')} · ` + (!x ? 'nada enviado' : x.erro ? '❌ ' + x.erro : (x.msgs || []).join(' | ') || 'a proposta não está como "Falta cadastrar"'));
}
function movimentaFila_(props, forcar) {
  movimentaTeste_(props);
  if (!forcar && Date.now() - Number(props.getProperty('MM_FILA_TS') || 0) < 15 * 60000) return null;
  props.setProperty('MM_FILA_TS', String(Date.now()));
  const ss = SpreadsheetApp.getActive(), ler = (nome, cols) => { const a = ss.getSheetByName(nome); return a && a.getLastRow() > 1 ? a.getRange(2, 1, a.getLastRow() - 1, cols).getValues() : []; };
  const txt = x => String(x == null ? '' : x).trim(), dt = x => { const d = x instanceof Date ? x : retrabData_(x); return d && !isNaN(d) ? Utilities.formatDate(d, CFG.TZ, 'dd/MM/yyyy') : txt(x); };
  const nuDe = o => txt(o['Nº proposta'] || o['Nº proposta / orçamento']);
  // 1) a aba nova "MoviMenta" (ou, na 1ª vez, a antiga "Fila MoviMenta", que é renomeada)
  let aba = ss.getSheetByName(ABA_MM_FILA);
  if (!aba && ss.getSheetByName(ABA_MM_FILA_ANTIGA)) { aba = ss.getSheetByName(ABA_MM_FILA_ANTIGA); aba.setName(ABA_MM_FILA); }
  const atual = {}; movimentaLerPorCab_(aba).forEach(o => { const nu = nuDe(o); if (nu) atual[nu] = o; });
  // 2) "Propostas MoviMenta" (cadastro de 28/11: status, e-mail, telefone, anexos, 100%?)
  const seed = {}; movimentaLerPorCab_(ss.getSheetByName(ABA_MM_PROP)).forEach(o => { nuDe(o).split(/\s*\+\s*/).filter(Boolean).forEach(nu => { seed[nu] = o; }); });
  // 3) "Pendências MoviMenta" (o que fazer, quem faz, feito?) — uma proposta pode ter "4799471+4823542"
  const pend = {}; movimentaLerPorCab_(ss.getSheetByName(ABA_MM_PEND)).forEach(o => { nuDe(o).split(/\s*\+\s*/).filter(Boolean).forEach(nu => {
    const p = pend[nu] = pend[nu] || { faltaDados: '', feitoDados: false, quem: '', mm: '', cli: '', quando: '' }, sec = txt(o['Seção']), feito = o['Feito?'] === true || /^(true|sim|✔)$/i.test(txt(o['Feito?']));
    if (/sisweb/i.test(txt(o['Situação hoje']))) p.mm = 'Validação SISWEB'; else if (/status correto|em an[aá]lise|implantad/i.test(txt(o['Situação hoje'])) && !p.mm) p.mm = /implantad/i.test(txt(o['Situação hoje'])) ? 'Implantada' : 'Em Análise';
    if (!p.cli) p.cli = txt(o['Cliente']).replace(/\s*\(PME\)\s*$/i, '');
    if (!feito && txt(o['O que precisa ser feito'])) p.det = (p.det ? p.det + ' | ' : '') + txt(o['O que precisa ser feito']);   // v214: detalhe escrito em 28/11
    if (/dados faltando/i.test(sec)) { p.faltaDados = '⚠ Faltam: telefone, porte, tipo de empresa e acomodação (ler o contrato na pasta do Drive)'; p.feitoDados = feito; }
    if (txt(o['Quem faz'])) p.quem = txt(o['Quem faz']);
    if (!feito && txt(o['Quando'])) p.quando = txt(o['Quando']);
  }); });
  const dPF = {}; ler(ABA_MM_DADOS, 6).forEach(r => { if (txt(r[0])) dPF[txt(r[0])] = r; });
  const ctrl = {}; ler(ABA_IMPL_CTRL, IMPL_CTRL_CAB.length).forEach(r => { if (txt(r[1])) ctrl[txt(r[1])] = r; });
  const orc = {}, orcData = {}; ler(ABA_ORC_HIST, 8).forEach(r => { if (txt(r[7])) { orc[txt(r[7])] = Number(r[6]) || 0; const d = retrabData_(r[1]); if (d && (!orcData[txt(r[7])] || d < orcData[txt(r[7])])) orcData[txt(r[7])] = d; } });
  const dImpl = {}; ler(ABA_IMPL_DATAS, IMPL_DATAS_COLS.length).forEach(r => { if (txt(r[0]) && r[4]) dImpl[txt(r[0])] = r[4]; });
  const foto = {}; lerFotoFunil_().forEach(f => { foto[String(f[0])] = f; });
  const outra = implOutraNus_(), vid = vidasMapa_(), agora = new Date(), linhas = [];
  let MM_API_ST = {}; try { MM_API_ST = JSON.parse(props.getProperty('MM_API_ST') || '{}'); } catch (e) {}
  const uniDeReg = reg => (CFG.UNIDADES || []).find(u => semAcento_(u.registro || u.nome) === semAcento_(reg) || semAcento_(u.nome) === semAcento_(reg)) || null;
  const vigTxt = (alvo, vig) => alvo === 'Implantada' ? ` (vigência ${vig && vig !== '(data do dia)' ? vig : 'data do dia'})` : '';
  const monta = o => {
    if (o.alvo === 'Cancelada' && MM_MANTER_ANALISE[o.nu]) o.alvo = 'Em Análise';   // v233 (Kalyl): fica em análise e continua contando
    const a = atual[o.nu] || {}, s = seed[o.nu] || {}, p = pend[o.nu] || {}, alvo = o.alvo;
    let mm = txt(a['Status no MoviMenta (hoje)'] != null ? a['Status no MoviMenta (hoje)'] : s['Status no MoviMenta (hoje)'] != null ? s['Status no MoviMenta (hoje)'] : p.mm);
    if (/^n[aã]o cadastrad/i.test(mm)) mm = '';
    if (!mm && MM_API_ST[o.nu]) mm = MM_API_ST[o.nu];   // v221: cadastrada pela API
    let cad = txt(a['Cadastro completo?'] != null ? a['Cadastro completo?'] : s['CADASTRO (100%?)']) || (p.faltaDados && !p.feitoDados ? p.faltaDados : '');
    const feito = a['Feito? (✔)'] === true;
    let sit0 = txt(a['SITUAÇÃO']);
    // "Feito? ✔" marcado → a automação já anota o resultado e desmarca sozinha
    if (feito) {
      if (sit0 === MM_SIT.completar) cad = '✔ 100% OK';
      else if (sit0 === MM_SIT.cancelar) mm = 'Cancelada';
      else if ([MM_SIT.falta, MM_SIT.mover, MM_SIT.humano].indexOf(sit0) >= 0) mm = alvo || 'Em Análise';
    }
    cad = cad.replace(/;?\s*sair de Valida[cç][aã]o SISWEB[^;]*/gi, '').trim();   // isso já aparece na SITUAÇÃO (🙋)
    if (/^⚠\s*Falta:?\s*$/i.test(cad)) cad = '✔ 100% OK';
    if (/^✖/.test(cad)) cad = mm ? '✔ 100% OK' : '';   // "NÃO cadastrada" → a SITUAÇÃO já diz ⏳ Falta cadastrar
    const sitMM = semAcento_(mm), incompleto = /^⚠/.test(cad);
    const sit = o.outra ? MM_SIT.outra : !mm ? MM_SIT.falta : /sisweb/.test(sitMM) ? MM_SIT.humano : /cancel/.test(sitMM) ? MM_SIT.ok
      : alvo === 'Cancelada' ? MM_SIT.cancelar : alvo === 'Implantada' && !/implantad/.test(sitMM) ? MM_SIT.mover : incompleto ? MM_SIT.completar : MM_SIT.ok;
    const vig = o.vig || (alvo === 'Implantada' ? '(data do dia)' : '');
    const fazer = {
      [MM_SIT.falta]: (o.tipo === 'PME' ? 'Cadastrar PME' : 'Cadastrar') + ' como EM ANÁLISE + marcar Projeto Hapvida (CPF/CNPJ na pasta do Drive)' + (alvo === 'Implantada' ? ' → depois mover para IMPLANTADA' + vigTxt(alvo, vig) : ''),
      [MM_SIT.mover]: 'Mover para IMPLANTADA' + vigTxt(alvo, vig),
      [MM_SIT.cancelar]: 'Marcar como CANCELADA (cancelada/recusada na Hapvida)',
      [MM_SIT.humano]: 'Tirar de Validação SISWEB → mover para ' + (alvo === 'Implantada' ? 'IMPLANTADA' + vigTxt(alvo, vig) : 'EM ANÁLISE'),
      [MM_SIT.completar]: 'Completar no MoviMenta: ' + cad.replace(/^⚠\s*(Falta:?)?\s*/i, ''),
      [MM_SIT.ok]: '—', [MM_SIT.mesmo]: '— (o cliente já está no MoviMenta por outra proposta)', [MM_SIT.outra]: 'Não cadastrar (proposta de outra promotoria)'
    }[sit] || '—';
    const quemPadrao = sit === MM_SIT.humano ? 'Administrativo (Kezia)' : [MM_SIT.falta, MM_SIT.mover, MM_SIT.cancelar].indexOf(sit) >= 0 ? 'Equipe do Kalyl' : sit === MM_SIT.completar ? 'Adm / Kalyl' : '';
    const quem = sit === sit0 && txt(a['Quem faz']) ? txt(a['Quem faz']) : quemPadrao;
    const acao = [MM_SIT.ok, MM_SIT.mesmo, MM_SIT.outra].indexOf(sit) < 0;
    const quando = !acao ? '' : sit === sit0 && txt(a['Quando']) ? txt(a['Quando']) : (p.quando || '');
    const dProp = retrabData_(s['Data (operadora)']) || retrabData_(a['Data da proposta']) || orcData[o.nu] || retrabData_(o.data) || retrabData_(a['Entrou em'] || a['Entrou na fila em']) || agora;
    const l = new Array(MM_COLS.length).fill('');
    const put = (c, v) => { l[MM_C[c]] = v == null ? '' : v; };
    put('SITUAÇÃO', sit); put('O que fazer', fazer); put('Quem faz', quem); put('Quando', quando); put('Feito? (✔)', false); put('Nº proposta', o.nu); put('Data da proposta', dProp); put('Projeto Hapvida', 'sim'); put('Tipo', o.tipo || txt(s['Tipo']));
    put('Cliente', o.cli || txt(s['Cliente'])); put('Equipe', o.equipe || txt(a['Equipe'])); put('Vendedor(a)', o.vend || txt(s['Vendedora']) || txt(a['Vendedor(a)']));
    put('Situação na Hapvida', o.sitHap || txt(s['Situação na operadora'])); put('Status no MoviMenta (hoje)', mm); put('Lançar como', alvo); put('Vigência / implantação', vig);
    put('Plano', o.plano || txt(s['Plano']) || txt(a['Plano'])); put('Valor mensal', o.valor || s['Valor mensal'] || a['Valor mensal'] || ''); put('Vidas', o.vidas || s['Vidas'] || a['Vidas'] || '');
    put('Cadastro completo?', cad); put('Anexos no MoviMenta', txt(a['Anexos no MoviMenta'] || s['Anexos no MoviMenta'])); put('E-mail', txt(a['E-mail'] || s['E-mail'])); put('Telefone', txt(a['Telefone'] || s['Telefone']));
    put('Corretor no MoviMenta', MM_CORRETOR[o.equipe] || txt(a['Corretor no MoviMenta'])); put('Pasta no Drive', o.pasta || txt(a['Pasta no Drive']));
    put('Entrou em', a['Entrou em'] || a['Entrou na fila em'] || agora); put('Atualizado em', agora); let obs = txt(a['Observação'] != null ? a['Observação'] : s['Observação']) || o.obs || '';
    if (p.det && sit !== MM_SIT.ok && sit !== MM_SIT.mesmo && obs.indexOf('Pendência 28/11:') < 0) obs = [obs, 'Pendência 28/11: ' + p.det].filter(Boolean).join(' · ');   // v214
    put('Observação', obs); put('ID MoviMenta', txt(a['ID MoviMenta']));
    linhas.push(l);
  };
  // PF — toda proposta do ASI com pasta de implantação no Drive
  ler(ABA_IMPL, IMPL_CAB.length).forEach(r => {
    const nu = txt(r[0]); if (!nu) return; const c = ctrl[nu] || [], card = txt(r[7]), f = foto[card], d = dPF[nu] || [], st = txt(r[3]), stS = semAcento_(st);
    const reg = txt(c[5]) || txt(c[4]), u = uniDeReg(reg) || (f ? unidadeDe_(String(f[4] || '')) : null);
    monta({ nu, tipo: 'PF', cli: txt(r[1]), equipe: u ? u.nome : '', vend: f ? primeiroNome_(nomeVendedora_(String(f[4] || '')) || String(f[4] || '')) : txt(c[3]) === '(sem card)' ? '(sem card)' : primeiroNome_(txt(c[3])),
      sitHap: st, alvo: /processad|autorizad/.test(stS) ? 'Implantada' : /cancel|recus/.test(stS) ? 'Cancelada' : 'Em Análise', vig: card && dImpl[card] ? dt(dImpl[card]) : '',
      plano: txt(d[1]), valor: Number(d[2]) || orc[nu] || (f ? Number(f[5]) || '' : ''), vidas: Number(d[3]) || (card ? vid(card) : ''), pasta: txt(r[2]) ? 'https://drive.google.com/drive/folders/' + txt(r[2]) : '', outra: !!outra[nu] });
  });
  // PME — toda proposta enviada no portal de vendas do Planium
  ler(ABA_PLANIUM_PROP, PLANIUM_PROP_COLS.length).forEach(r => {
    const nu = txt(r[1]) || txt(r[0]); if (!nu) return; const card = txt(r[11]) || txt(r[10]), f = foto[card], st = txt(r[7]), stS = semAcento_(st), cg = CRIAR_CARDS_KALYL.find(c => c.gestor && c.proposta === nu), u = cg ? (CFG.UNIDADES || []).find(x => x.nome === cg.unidade) : f ? unidadeDe_(String(f[4] || '')) : null;
    monta({ nu, tipo: 'PME', cli: txt(r[2]), equipe: u ? u.nome : '', vend: cg && card ? 'Kalyl (gestor)' : f ? primeiroNome_(nomeVendedora_(String(f[4] || '')) || String(f[4] || '')) : '(sem card)', sitHap: st,
      alvo: /implant/.test(stS) ? 'Implantada' : /cancel|recus|devolv/.test(stS) ? 'Cancelada' : 'Em Análise', vig: r[9] ? dt(r[9]) : dt(r[8]),
      plano: '', valor: (CFG.PROPOSTA_PME || {})[card] ? CFG.PROPOSTA_PME[card].valor : (f ? Number(f[5]) || '' : ''), vidas: Number(r[6]) || '', pasta: txt(r[13]), outra: false });
  });
  // propostas que estão no MoviMenta / nas pendências mas o sistema não acompanha (ex.: sem pasta) continuam como estão
  const ja = {}; linhas.forEach(l => { ja[l[MM_C['Nº proposta']]] = 1; });
  Object.keys(atual).concat(Object.keys(seed), Object.keys(pend)).forEach(nu => { if (ja[nu] || !/^\d+$/.test(nu)) return; ja[nu] = 1;
    const a = atual[nu] || {}, s = seed[nu] || {}, sitS = semAcento_(txt(a['Situação na Hapvida'] || s['Situação na operadora'])), alvo0 = txt(a['Lançar como'] || a['Lançar no MoviMenta como']);
    monta({ nu, tipo: txt(a['Tipo'] || s['Tipo']) || (/\(PME\)/.test(txt((pend[nu] || {}).cli)) ? 'PME' : ''), cli: txt(a['Cliente'] || s['Cliente']) || txt((pend[nu] || {}).cli), equipe: txt(a['Equipe']), vend: '', sitHap: txt(a['Situação na Hapvida'] || s['Situação na operadora']),
      alvo: alvo0 || (/processad|autorizad|implantad/.test(sitS) ? 'Implantada' : 'Em Análise'), vig: txt(a['Vigência / implantação']), outra: /outra promotoria/i.test(txt(a['SITUAÇÃO'])),
      obs: 'sem pasta no sistema — conferir à mão' }); });
  // mesmo cliente com mais de uma proposta (regra: 1 registro por cliente no MoviMenta)
  const iS = MM_C['SITUAÇÃO'], iN = MM_C['Nº proposta'], iCli = MM_C['Cliente'], iMM = MM_C['Status no MoviMenta (hoje)'], iObs = MM_C['Observação'], iF = MM_C['O que fazer'], iQ = MM_C['Quem faz'];
  const porCli = {}; linhas.forEach(l => { const k = semAcento_(String(l[iCli]).replace(/\s*\(PME\)\s*$/i, '').replace(/^\d+\s+|\s+\d{11,14}$/g, '')); if (k) (porCli[k] = porCli[k] || []).push(l); });
  Object.keys(porCli).forEach(k => { const g = porCli[k]; if (g.length < 2) return; g.forEach(l => { const outras = g.filter(x => x !== l).map(x => x[iN]).join(', ');
    if (String(l[iObs]).indexOf('mesmo cliente') < 0) l[iObs] = [l[iObs], `mesmo cliente das propostas ${outras} — 1 registro só no MoviMenta`].filter(Boolean).join(' · ');
    if (l[iS] === MM_SIT.falta && g.some(x => x !== l && x[iMM])) { l[iS] = MM_SIT.mesmo; l[iF] = '— (o cliente já está no MoviMenta por outra proposta)'; l[iQ] = ''; } }); });
  for (let k = linhas.length - 1; k >= 0; k--) if (linhas[k][iS] === MM_SIT.outra) linhas.splice(k, 1);   // v217: outra promotoria não aparece na aba (pedido do Kalyl)
  const ordem = [MM_SIT.falta, MM_SIT.mover, MM_SIT.cancelar, MM_SIT.humano, MM_SIT.completar, MM_SIT.ok, MM_SIT.mesmo, MM_SIT.outra];
  // v215: FILA da mais antiga para a mais recente — primeiro tudo que tem tarefa (por data da proposta), depois as resolvidas (também por data)
  const iD = MM_C['Data da proposta'], temTarefa = l => [MM_SIT.ok, MM_SIT.mesmo, MM_SIT.outra].indexOf(l[iS]) < 0, tms = l => (l[iD] instanceof Date ? l[iD].getTime() : 0);
  linhas.sort((x, y) => (temTarefa(y) - temTarefa(x)) || (tms(x) - tms(y)) || String(x[iN]).localeCompare(String(y[iN]), 'pt', { numeric: true }));
  linhas.forEach((l, i) => { l[MM_C['#']] = i + 1; });
  const cont = {}; linhas.forEach(l => { cont[l[iS]] = (cont[l[iS]] || 0) + 1; });
  // ---- escreve a aba: linha 1 = resumo, linha 2 = cabeçalho, dados da linha 3 em diante ----
  if (!aba) aba = ss.insertSheet(ABA_MM_FILA, ss.getSheets().length);
  const N = MM_COLS.length;
  if (aba.getMaxColumns() < N) aba.insertColumnsAfter(aba.getMaxColumns(), N - aba.getMaxColumns());
  if (props.getProperty('MM_LAYOUT') !== '215') {   // 1ª vez no layout novo: limpa tudo, larguras, congela e oculta as 2 abas antigas (não apaga)
    aba.clear(); aba.getRange(1, 1, aba.getMaxRows(), aba.getMaxColumns()).clearDataValidations();
    MM_LARG.forEach((w, i) => aba.setColumnWidth(i + 1, w)); aba.setFrozenRows(2); aba.setFrozenColumns(2); aba.setRowHeight(1, 42);
    [ABA_MM_PROP, ABA_MM_PEND].forEach(nm => { const x = ss.getSheetByName(nm); if (x && !x.isSheetHidden()) x.hideSheet(); });
    try { ss.setActiveSheet(aba); ss.moveActiveSheet(4); } catch (e) {}
    props.setProperty('MM_LAYOUT', '215');
  }
  const resumo = `MOVIMENTA — tudo num lugar só · ${linhas.length} propostas · ` + ordem.filter(k => cont[k]).map(k => `${k}: ${cont[k]}`).join('   ') +
    `   ·   fila da proposta MAIS ANTIGA para a mais recente   ·   atualizado ${Utilities.formatDate(agora, CFG.TZ, 'dd/MM HH:mm')}   ·   Terminou uma tarefa? Marque "Feito? (✔)" — a linha se atualiza sozinha em até 15 min.`;
  aba.getRange(1, 1, 1, N).breakApart(); aba.getRange(1, 1, 1, N).clearContent();
  aba.getRange(1, 1).setValue(resumo).setFontWeight('bold').setFontSize(11).setWrap(false);
  aba.getRange(1, 1, 1, N).setBackground('#FFF3E8').setVerticalAlignment('middle');
  aba.getRange(2, 1, 1, N).setValues([MM_COLS]).setFontWeight('bold').setBackground('#1E1A17').setFontColor('#FFFFFF').setWrap(true).setVerticalAlignment('middle');
  aba.getRange(2, 1, 1, MM_C['Feito? (✔)'] + 1).setBackground('#FF811B');
  aba.getRange(2, iMM + 1).setBackground('#A84A0A').setNote('Status que a proposta tem HOJE no MoviMenta. Se alguém mexer no MoviMenta à mão, pode atualizar aqui ou só marcar "Feito? (✔)". Quando a API chegar, a automação preenche sozinha.');
  aba.getRange(2, MM_C['Feito? (✔)'] + 1).setNote('Marque quando terminar o que está em "O que fazer". Em até 15 min a automação anota o novo status, recalcula a SITUAÇÃO e desmarca a caixa.');
  const n0 = aba.getLastRow(); if (n0 > 2) { const r0 = aba.getRange(3, 1, n0 - 2, N); r0.clearContent().setBackground(null).setFontWeight(null); r0.clearDataValidations(); }
  if (linhas.length) {
    garantirLinhas_(aba, linhas.length + 2);
    const L = linhas.length, col = c => aba.getRange(3, MM_C[c] + 1, L, 1);
    col('Nº proposta').setNumberFormat('@'); col('Telefone').setNumberFormat('@'); col('Valor mensal').setNumberFormat('"R$" #,##0.00'); col('Entrou em').setNumberFormat('dd/MM/yyyy HH:mm'); col('Data da proposta').setNumberFormat('dd/MM/yyyy'); col('Atualizado em').setNumberFormat('dd/MM/yyyy HH:mm');
    aba.getRange(3, 1, L, N).setValues(linhas).setVerticalAlignment('middle');
    col('Feito? (✔)').insertCheckboxes();
    const cor = { [MM_SIT.falta]: '#FFE3CC', [MM_SIT.mover]: '#FFF4CC', [MM_SIT.cancelar]: '#FDE6E2', [MM_SIT.humano]: '#E0ECFF', [MM_SIT.completar]: '#F3E8FF', [MM_SIT.ok]: '#C6EFCE', [MM_SIT.mesmo]: '#C6EFCE', [MM_SIT.outra]: '#F1F1F1' };
    aba.getRange(3, 1, L, N).setBackgrounds(linhas.map(l => new Array(N).fill(cor[l[iS]] || null)));
    aba.getRange(3, 1, L, MM_C['Quem faz'] + 1).setFontWeight('bold'); col('O que fazer').setWrap(true);
    try { col('Status no MoviMenta (hoje)').setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(['Em Análise', 'Implantada', 'Validação SISWEB', 'Cancelada', 'Pendência', 'Aguardando Pagamento'], true).setAllowInvalid(true).build()); } catch (e) {}
    try { const fl = aba.getFilter(); if (fl) fl.remove(); aba.getRange(2, 1, L + 1, N).createFilter(); } catch (e) {}
  }
  props.setProperty('MM_FILA_RES', `${Utilities.formatDate(agora, CFG.TZ, 'dd/MM HH:mm')}: ${linhas.length} proposta(s) na aba MoviMenta · ` + ordem.filter(k => cont[k]).map(k => `${k} ${cont[k]}`).join(' · '));
  try { movimentaEnviar_(props); } catch (e) { Logger.log('MoviMenta API: ' + e); }
  return cont;
}
// ===================== v221: MOVIMENTA PELA API (chave X-Api-Key, base https://api.movimentahub.com.br) =====================
// O que a API deixa (documentação do MovimentaHub, 30/11): POST /proposta (cria; responde 200 SEM corpo e SEM id), PATCH /proposta/status/{id} (troca status).
// Não deixa: buscar/listar (nenhum GET aceita a chave), anexar documentos, editar dados. Nº de proposta repetido volta 400 → é a trava contra duplicar.
// Regras do Kalyl: cria como EM_ANALISE + projetoHapvida; NUNCA Aguardando Pagamento; Validação SISWEB é de humano; CPF/CNPJ vêm da planilha
// "00 - Dados para cadastro" (PF) ou do Planium (PME) e NUNCA vão para log/aba. Com o "ID MoviMenta" colado na linha, move para IMPLANTADA / CANCELADA.
// Só envia sozinho depois que o Kalyl LIGAR pelo menu (MOVIMENTA_AUTO = sim); antes disso, só o teste de 1 proposta pelo menu.
const MM_API = { base: 'https://api.movimentahub.com.br', porRodada: 8, sisweb: false, operadoraPadrao: 'HAPVIDA', idAdm: '3472ebe3-ff23-4c39-b64f-0a4d12bfaeb1',   // v222: idAdm = Kezia (administrativo)
  corretor: { 'Mogi': 'e1269723-e2e7-48d1-b4d3-580e58c6676d', 'Consolação': '56e93a51-337d-4181-953d-8d6422f4af8f', 'Gileade': 'd1fa8e62-77be-4acc-a3d1-f79ccd4d022e' } };
function mmApi_(props, metodo, caminho, corpo) {
  const k = props.getProperty('MOVIMENTA_API_KEY'); if (!k) throw new Error('sem chave');
  const r = ufFetch_(MM_API.base + caminho, { method: metodo, muteHttpExceptions: true, contentType: 'application/json', payload: JSON.stringify(corpo), headers: { 'X-Api-Key': k } });
  let msg = ''; try { const j = JSON.parse(r.getContentText() || '{}'); msg = String(j.error || j.message || ''); } catch (e) { msg = String(r.getContentText() || '').slice(0, 120); }
  return { code: r.getResponseCode(), msg: msg.replace(/\d{11,14}/g, '***').slice(0, 160) };   // nunca registra documento
}
function mmJson_(props, nome) { try { return JSON.parse(props.getProperty(nome) || '{}'); } catch (e) { return {}; } }
/** Monta o corpo do POST /proposta a partir da linha da aba MoviMenta. Devolve { corpo } ou { falta: 'o que falta' }. */
function mmCorpo_(props, o, dadosPF, pme) {
  const txt = x => String(x == null ? '' : x).trim(), dig = x => txt(x).replace(/\D/g, ''), nu = txt(o['Nº proposta']), tipo = txt(o['Tipo']);
  const iso = x => { const d = x instanceof Date ? x : retrabData_(x); return d && !isNaN(d) ? Utilities.formatDate(d, CFG.TZ, 'yyyy-MM-dd') : ''; };
  const D = dadosPF || {}, P = pme || {};
  const corretor = MM_API.corretor[txt(o['Equipe'])], plano = txt(o['Plano']) || txt(D['Plano contratado']);
  const email = txt(o['E-mail']) || txt(D['E-mail']) || txt(P.email), tel = dig(o['Telefone']) || dig(D['Telefone']) || dig(P.tel);
  const num = x => typeof x === 'number' ? x : Number(txt(x).replace(/[^\d,.]/g, '').replace(/\.(?=\d{3}(\D|$))/g, '').replace(',', '.')) || 0;
  const valor = num(o['Valor mensal']) || num(D['Valor mensal total']);
  const vidas = Number(o['Vidas']) || Number(P.vidas) || 0, doc = tipo === 'PME' ? dig(P.cnpj) : dig(D['CPF']), nome = txt(o['Cliente']) || txt(D['Nome completo']);
  const falta = []; if (!corretor) falta.push('equipe/corretor'); if (!nome) falta.push('nome'); if (!email || !/@/.test(email)) falta.push('e-mail'); if (tel.length < 10) falta.push('telefone');
  if (!(doc.length === 11 || doc.length === 14)) falta.push(tipo === 'PME' ? 'CNPJ' : 'CPF');   // v223: sem documento não cadastra
  if (!plano) falta.push('plano'); if (!valor) falta.push('valor'); if (!vidas) falta.push('vidas');
  if (falta.length) return { falta: falta.join(', ') };
  const pS = semAcento_(plano), comCop = /com copart/.test(pS) && !/sem copart/.test(pS);
  const c = { idAdm: (props.getProperty('MOVIMENTA_ID_ADM') || MM_API.idAdm), idCorretor: corretor, tipoDocumentoSolicitado: tipo === 'PME' ? 'CNPJ' : 'CPF', nomeCliente: nome, email, telefone: tel,
    operadora: props.getProperty('MOVIMENTA_OPERADORA') || MM_API.operadoraPadrao, plano, modalidadeProposta: 'SAUDE', valor: Math.round(valor * 100) / 100, iof: 0, qtdBeneficiarios: vidas,
    coparticipacao: comCop, emitidoPeloCorretor: true, statusProposta: 'EM_ANALISE', numeroProposta: nu, projetoHapvida: true,
    porteProposta: tipo === 'PME' ? 'PME' : vidas > 1 ? 'FAMILIAR' : 'INDIVIDUAL',
    observacao: `Cadastrada pela automação W3G (Projeto Hapvida) · situação na Hapvida: ${txt(o['Situação na Hapvida']) || '—'} · vendedor(a): ${txt(o['Vendedor(a)']) || '—'}` };
  if (comCop) c.porcentagemCoparticipacao = 'TRINTA_TOTAL';
  if (/enfermaria/.test(pS)) c.acomodacao = 'ENFERMARIA'; else if (/apart|apto/.test(pS)) c.acomodacao = 'APARTAMENTO';
  if (tipo === 'PME') c.tipoEmpresa = 'MATRIZ';
  if (doc.length === 11 || doc.length === 14) c.numeroDocumento = doc;
  const da = iso(o['Data da proposta']); if (da) c.dataAssinatura = da;
  const vg = /data do dia/i.test(txt(o['Vigência / implantação'])) ? Utilities.formatDate(new Date(), CFG.TZ, 'yyyy-MM-dd') : iso(o['Vigência / implantação']); if (vg) c.vigencia = vg;
  return { corpo: c };
}
/** Lê a planilha "00 - Dados para cadastro" de uma proposta PF (campo | valor; vale o 1º de cada campo = titular).
 *  v223: procura direto na pasta da proposta no Drive (a aba _movimenta_dados pode não ter a linha). */
function mmDadosPF_(nu, pastaUrl) {
  let arq = null;
  try { const a = SpreadsheetApp.getActive().getSheetByName(ABA_MM_DADOS);
    const lin = a && a.getLastRow() > 1 ? a.getRange(2, 1, a.getLastRow() - 1, 5).getValues().find(r => String(r[0]) === String(nu)) : null;
    if (lin && lin[4]) arq = SpreadsheetApp.openByUrl(String(lin[4])); } catch (e) { arq = null; }
  if (!arq) { const id = (String(pastaUrl || '').match(/folders\/([\w-]+)/) || [])[1];
    if (id) try { const it = DriveApp.getFolderById(id).getFiles(); while (it.hasNext()) { const f = it.next(); if (/^00 - Dados para cadastro/.test(f.getName()) && f.getMimeType() === MimeType.GOOGLE_SHEETS) { arq = SpreadsheetApp.openById(f.getId()); break; } } } catch (e) {} }
  const o = {};
  if (!arq) { const cpf = mmCpfDaFicha_(pastaUrl); if (cpf) o['CPF'] = cpf; return o; }
  try { arq.getSheets()[0].getDataRange().getValues().forEach(r => { const k = String(r[0]).trim(); if (k && o[k] == null && String(r[1]).trim()) o[k] = String(r[1]).trim(); }); } catch (e) {}
  if (!o['CPF']) { const cpf = mmCpfDaFicha_(pastaUrl); if (cpf) o['CPF'] = cpf; else MM_DIAG = 'planilha de dados sem CPF · ficha: ' + MM_DIAG; }
  return o;
}
/** v224: sem a planilha de dados, lê o CPF do titular no PDF "00 - Ficha completa" da pasta (converte uma cópia temporária em texto e apaga a cópia na hora).
 *  O CPF nunca vai para log nem para a planilha. */
var MM_DIAG = '';
function mmCpfDaFicha_(pastaUrl) {
  const id = (String(pastaUrl || '').match(/folders\/([\w-]+)/) || [])[1]; if (!id) { MM_DIAG = 'sem link da pasta na linha'; return ''; }
  let pdf = null, nomes = []; try { const it = DriveApp.getFolderById(id).getFiles(); while (it.hasNext()) { const f = it.next(); nomes.push(f.getName().slice(0, 25)); if (/^00 - Ficha completa/.test(f.getName())) { pdf = f; break; } } } catch (e) { MM_DIAG = 'não abriu a pasta: ' + String(e.message || e).slice(0, 60); return ''; }
  if (!pdf) { MM_DIAG = `ficha não achada na pasta (${nomes.length} arquivo(s): ${nomes.slice(0, 6).join(' | ')})`; return ''; }
  const H = { Authorization: 'Bearer ' + ScriptApp.getOAuthToken() }, api = 'https://www.googleapis.com/drive/v3/files/';
  let copia = '';
  try {
    const c = ufFetch_(api + pdf.getId() + '/copy?supportsAllDrives=true&fields=id', { method: 'post', contentType: 'application/json', headers: H, muteHttpExceptions: true,
      payload: JSON.stringify({ name: 'tmp-leitura-ficha', mimeType: 'application/vnd.google-apps.document' }) });
    copia = (JSON.parse(c.getContentText() || '{}') || {}).id || ''; if (!copia) { MM_DIAG = `conversão do PDF recusada (HTTP ${c.getResponseCode()}: ${String(c.getContentText()).replace(/\s+/g, ' ').slice(0, 90)})`; return ''; }
    const t = ufFetch_(api + copia + '/export?mimeType=text%2Fplain', { headers: H, muteHttpExceptions: true }).getContentText('UTF-8');
    const k = t.search(/CPF/i), m = (k >= 0 ? t.slice(k) : t).match(/\b\d{3}\.\d{3}\.\d{3}-\d{2}\b/);
    if (!m) MM_DIAG = `PDF lido (${t.length} letras), ${k >= 0 ? 'tem a palavra CPF' : 'SEM a palavra CPF'}, mas nenhum número no formato 000.000.000-00` + (/\d{11}/.test(t) ? ' (há números de 11 dígitos sem máscara)' : '');
    return m ? m[0].replace(/\D/g, '') : '';
  } catch (e) { MM_DIAG = 'erro ao ler o PDF: ' + String(e.message || e).slice(0, 80); return ''; }
  finally { if (copia) try { ufFetch_(api + copia + '?supportsAllDrives=true', { method: 'delete', headers: H, muteHttpExceptions: true }); } catch (e) {} }
}
function mmPME_() {
  const a = SpreadsheetApp.getActive().getSheetByName(ABA_PLANIUM_PROP), m = {}; if (!a || a.getLastRow() < 2) return m;
  const fotoTel = {}; lerFotoFunil_().forEach(f => { const t = String(f[1] || '').match(/\(?\d{2}\)?\s*9?\d{4}-?\d{4}/); if (t) fotoTel[String(f[0])] = t[0]; });
  a.getRange(2, 1, a.getLastRow() - 1, 12).getValues().forEach(r => { const nu = String(r[1] || r[0]).trim(), card = String(r[11] || r[10]).trim(); if (nu) m[nu] = { cnpj: r[4], email: r[5], vidas: r[6], tel: fotoTel[card] || '' }; });
  return m;
}
/** Envia para o MoviMenta. so = Nº de proposta (teste) ou null (rodada automática). Devolve um resumo. */
function movimentaEnviar_(props, so) {
  if (!props.getProperty('MOVIMENTA_API_KEY')) return null;
  const quando = Utilities.formatDate(new Date(), CFG.TZ, 'dd/MM HH:mm');
  if (!(props.getProperty('MOVIMENTA_ID_ADM') || MM_API.idAdm)) { props.setProperty('MM_API_RES', `${quando}: chave salva · falta o idAdm (menu 🔑 MoviMenta: configurar a API)`); return null; }
  if (!so && props.getProperty('MOVIMENTA_AUTO') !== 'sim') { props.setProperty('MM_API_RES', `${quando}: pronto, mas DESLIGADO — faça o teste de 1 proposta e ligue pelo menu ▶ MoviMenta`); return null; }
  const aba = SpreadsheetApp.getActive().getSheetByName(ABA_MM_FILA), linhas = movimentaLerPorCab_(aba); if (!linhas.length) return null;
  const st = mmJson_(props, 'MM_API_ST'), err = mmJson_(props, 'MM_API_ERR'), hoje = Utilities.formatDate(new Date(), CFG.TZ, 'yyyy-MM-dd'), txt = x => String(x == null ? '' : x).trim();
  let pme = null; const res = { criadas: 0, movidas: 0, jaExistia: 0, faltaDados: 0, erros: 0, msgs: [] };
  const anota = (i, status, obs) => { const l = i + 3; if (status) aba.getRange(l, MM_C['Status no MoviMenta (hoje)'] + 1).setValue(status);
    if (obs) { const c = aba.getRange(l, MM_C['Observação'] + 1), v = String(c.getValue() || '').replace(/\s*·?\s*API MoviMenta [^·]*/g, ''); c.setValue([v, `API MoviMenta ${quando}: ${obs}`].filter(Boolean).join(' · ')); } };
  let feitos = 0, sitH = '', stMM = '';
  for (let i = 0; i < linhas.length && feitos < (so ? 1 : MM_API.porRodada); i++) {
    const o = linhas[i], nu = txt(o['Nº proposta']), sit = txt(o['SITUAÇÃO']), id = ((txt(o['ID MoviMenta']).match(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/ig) || []).pop() || txt(o['ID MoviMenta']).replace(/^.*\/propostas?\//, '').replace(/[^\w-].*$/, ''));   // v228: aceita o link inteiro do painel ou só o ID
    if (!nu || (so && nu !== String(so))) continue;
    if (!so && err[nu] && err[nu].dia === hoje && !((err[nu].fora || /erro 5\d\d/.test(err[nu].msg || '')) && Date.now() - (err[nu].ts || 0) > 14 * 60000)) continue;   // erro de dados: tenta de novo só amanhã; MoviMenta fora do ar (5xx): tenta na rodada seguinte (v231)
    let r = null, ok = false;
    if (sit === MM_SIT.falta) {
      if (txt(o['Status no MoviMenta (hoje)']) || st[nu]) continue;
      if (o['Tipo'] === 'PME' && !pme) pme = mmPME_();
      const m = mmCorpo_(props, o, o['Tipo'] === 'PME' ? null : mmDadosPF_(nu, o['Pasta no Drive']), pme && pme[nu]);
      if (m.falta) { res.faltaDados++; err[nu] = { dia: hoje, msg: 'faltam dados: ' + m.falta }; anota(i, '', 'não cadastrada — faltam dados: ' + m.falta); if (so) res.msgs.push(`${nu}: faltam dados (${m.falta})` + (MM_DIAG ? `\n🔎 ${MM_DIAG}` : '')); continue; }
      feitos++; r = mmApi_(props, 'post', '/proposta', m.corpo);
      if (r.code === 200 || r.code === 201) { st[nu] = 'Em Análise'; delete err[nu]; ok = true; res.criadas++; anota(i, 'Em Análise', 'cadastrada (Em Análise + Projeto Hapvida). Para a automação acompanhar o status, cole o link da proposta (do painel) na coluna "ID MoviMenta"'); res.msgs.push(`${nu}: ✅ cadastrada`); }
      else if (r.code === 400 && /n[uú]mero.*proposta|proposta.*(repetid|existe|cadastrad)|j[aá] (existe|cadastrad)|duplic/i.test(r.msg)) { st[nu] = 'Já estava no MoviMenta'; delete err[nu]; ok = true; res.jaExistia++; anota(i, 'Já estava no MoviMenta', 'o nº já existe no MoviMenta (não duplicou) — conferir o status lá'); res.msgs.push(`${nu}: já existia (não duplicou)`); }
    } else if (id && (sit === MM_SIT.mover || sit === MM_SIT.cancelar)) {
      feitos++; const novo = sit === MM_SIT.mover ? 'IMPLANTADA' : 'CANCELADA';
      r = mmApi_(props, 'patch', '/proposta/status/' + encodeURIComponent(id), novo === 'CANCELADA' ? { novoStatus: novo, observacao: 'Cancelada/recusada na Hapvida (automação W3G)' } : { novoStatus: novo });
      if (r.code === 200) { const s = novo === 'IMPLANTADA' ? 'Implantada' : 'Cancelada'; st[nu] = s; delete err[nu]; ok = true; res.movidas++; anota(i, s, `movida para ${s}`); res.msgs.push(`${nu}: ✅ ${s}`); }
    } else if (sit === MM_SIT.humano && (so || MM_API.sisweb)) {
      // v229: tirar de Validação SISWEB pela API → EM ANÁLISE (se a Hapvida já implantou, a rodada seguinte move para IMPLANTADA)
      if (!id) { if (so) res.msgs.push(`${nu}: falta o link da proposta na coluna "ID MoviMenta" (copie do painel e cole lá)`); continue; }
      feitos++; r = mmApi_(props, 'patch', '/proposta/status/' + encodeURIComponent(id), { novoStatus: 'EM_ANALISE' });
      if (r.code === 200) { st[nu] = 'Em Análise'; delete err[nu]; ok = true; res.movidas++; anota(i, 'Em Análise', 'tirada de Validação SISWEB → Em Análise'); res.msgs.push(`${nu}: ✅ saiu da Validação SISWEB → Em Análise`); }
    } else if (id && sit !== MM_SIT.humano && sit !== MM_SIT.outra && (sitH = semAcento_(txt(o['Situação na Hapvida'])), stMM = semAcento_(txt(o['Status no MoviMenta (hoje)'])), true)
        && !/implantad|cancel|sisweb/.test(stMM) && !/implantad|processad|cancel|recusad/.test(sitH)
        && (/pend/.test(sitH) ? !/pendencia/.test(stMM) : /pendencia/.test(stMM))) {
      // v228: acompanha a Hapvida — entrou em pendência → PENDÊNCIA; saiu da pendência → volta para EM ANÁLISE
      feitos++; const pendente = /pend/.test(sitH);
      r = mmApi_(props, 'patch', '/proposta/status/' + encodeURIComponent(id), pendente ? { novoStatus: 'PENDENCIA', observacao: 'Pendência aberta na Hapvida — conferir no sistema da operadora (automação W3G)' } : { novoStatus: 'EM_ANALISE' });
      if (r.code === 200) { const s = pendente ? 'Pendência' : 'Em Análise'; st[nu] = s; delete err[nu]; ok = true; res.movidas++; anota(i, s, `movida para ${s} (acompanhando a Hapvida)`); res.msgs.push(`${nu}: ✅ ${s}`); }
    } else continue;
    if (r && r.code === 401) { props.setProperty('MM_API_RES', `${quando}: ❌ o MoviMenta recusou a chave (inválida, revogada ou expirada) — salve uma nova pelo menu 🔑`); props.setProperty('MM_API_ST', JSON.stringify(st)); props.setProperty('MM_API_ERR', JSON.stringify(err)); return { erro: 'chave recusada (401)', msgs: res.msgs }; }
    if (r && !ok) { const fora = r.code >= 500 || r.code === 429 || r.code === 0;   // v231: MoviMenta instável → não é culpa da proposta; tenta de novo em ~15 min e para esta rodada
      const m = r.code === 404 ? 'ID MoviMenta não encontrado — conferir o ID colado' : fora ? `MoviMenta fora do ar (erro ${r.code}) — tenta de novo sozinho na próxima rodada` : `erro ${r.code}: ${r.msg}`;
      res.erros++; err[nu] = { dia: hoje, msg: m, fora: fora ? 1 : 0, ts: Date.now() }; anota(i, '', m); res.msgs.push(`${nu}: ❌ ${m}`); if (fora && !so) break; }
  }
  props.setProperty('MM_API_ST', JSON.stringify(st)); props.setProperty('MM_API_ERR', JSON.stringify(err));
  const resumo = `${quando}: ${so ? 'TESTE · ' : ''}${res.criadas} cadastrada(s) · ${res.movidas} movida(s) · ${res.jaExistia} já existia(m) · ${res.faltaDados} sem dados suficientes · ${res.erros} erro(s)` + (props.getProperty('MOVIMENTA_AUTO') === 'sim' ? ' · automático LIGADO' : ' · automático desligado');
  props.setProperty('MM_API_RES', resumo);
  return Object.assign(res, { resumo });
}
function movimentaConfigMenu() {
  const ui = SpreadsheetApp.getUi(), props = PropertiesService.getScriptProperties();
  const a = ui.prompt('🔑 MoviMenta — idAdm', `idAdm atual: ${(props.getProperty('MOVIMENTA_ID_ADM') || MM_API.idAdm) || '(vazio)'}\n\nCole o idAdm (código do administrativo, pedido ao MoviMenta). Deixe em branco para manter.`, ui.ButtonSet.OK_CANCEL);
  if (a.getSelectedButton() !== ui.Button.OK) return;
  const id = a.getResponseText().trim(); if (id) { if (!/^[0-9a-f-]{36}$/i.test(id)) { ui.alert('⚠️ O idAdm tem o formato 8-4-4-4-12 (ex.: 3fa85f64-5717-4562-b3fc-2c963f66afa6). Nada foi salvo.'); return; } props.setProperty('MOVIMENTA_ID_ADM', id); }
  const b = ui.prompt('🔑 MoviMenta — operadora', `Operadora atual: ${props.getProperty('MOVIMENTA_OPERADORA') || MM_API.operadoraPadrao}\n\nDigite como está na lista da API: HAPVIDA, HAPVIDA_NOTRE_DAME ou GNDI. Em branco mantém.`, ui.ButtonSet.OK_CANCEL);
  if (b.getSelectedButton() === ui.Button.OK && b.getResponseText().trim()) { const op = b.getResponseText().trim().toUpperCase().replace(/\s+/g, '_'); if (['HAPVIDA', 'HAPVIDA_NOTRE_DAME', 'GNDI', 'NOTRE_DAME', 'HAPVIDA_ARACAJU'].indexOf(op) < 0) { ui.alert('⚠️ Operadora não reconhecida. Use HAPVIDA, HAPVIDA_NOTRE_DAME ou GNDI.'); return; } props.setProperty('MOVIMENTA_OPERADORA', op); }
  ui.alert(`✅ Configuração do MoviMenta salva.\n\nidAdm: ${(props.getProperty('MOVIMENTA_ID_ADM') || MM_API.idAdm) ? 'ok' : 'FALTA'}\nOperadora: ${props.getProperty('MOVIMENTA_OPERADORA') || MM_API.operadoraPadrao}\nCorretores: Mogi, Consolação e Gileade já configurados.\n\nPróximo passo: menu 🧪 cadastrar 1 proposta de TESTE.`);
}
function movimentaTesteMenu() {
  const ui = SpreadsheetApp.getUi(), props = PropertiesService.getScriptProperties();
  if (!props.getProperty('MOVIMENTA_API_KEY') || !(props.getProperty('MOVIMENTA_ID_ADM') || MM_API.idAdm)) { ui.alert('Falta a chave ou o idAdm do MoviMenta (menus 🔑).'); return; }
  const lin = movimentaLerPorCab_(SpreadsheetApp.getActive().getSheetByName(ABA_MM_FILA));
  const pend = lin.filter(o => String(o['SITUAÇÃO']) === MM_SIT.falta && !String(o['Status no MoviMenta (hoje)'] || '').trim()).map(o => String(o['Nº proposta']));
  const sis = lin.filter(o => String(o['SITUAÇÃO']) === MM_SIT.humano).map(o => String(o['Nº proposta']) + (String(o['ID MoviMenta'] || '').trim() ? ' (link ok)' : ''));
  const r = ui.prompt('🧪 MoviMenta — testar 1 proposta', `Falta cadastrar (cadastra em Em Análise + Projeto Hapvida): ${pend.join(', ') || '(nenhuma)'}\n\nValidação SISWEB (tira de SISWEB → Em Análise; precisa do link na coluna "ID MoviMenta"): ${sis.join(', ') || '(nenhuma)'}\n\nDigite o Nº da proposta:`, ui.ButtonSet.OK_CANCEL);
  if (r.getSelectedButton() !== ui.Button.OK || !r.getResponseText().trim()) return;
  props.setProperty('MM_TESTE', r.getResponseText().trim()); props.deleteProperty('MM_TESTE_RES');
  ui.alert('🧪 Teste agendado para ' + r.getResponseText().trim() + '.\n\nEle roda na próxima rodada da automação (até ~5 min), pela conta da automação, que tem acesso às pastas do Drive.\n\nO resultado aparece na aba _status, linha "Aba MoviMenta", e na coluna Observação da proposta.');
}
function movimentaAutoMenu() {
  const ui = SpreadsheetApp.getUi(), props = PropertiesService.getScriptProperties(), lig = props.getProperty('MOVIMENTA_AUTO') === 'sim';
  const b = ui.alert('MoviMenta — cadastro automático', lig ? 'Está LIGADO. Deseja DESLIGAR?' : 'Está DESLIGADO. Deseja LIGAR?\n\nA cada 15 min: cadastra as propostas "Falta cadastrar" (Em Análise + Projeto Hapvida) e move para Implantada/Cancelada as que tiverem o ID MoviMenta colado. Nunca usa Aguardando Pagamento nem mexe em Validação SISWEB.', ui.ButtonSet.YES_NO);
  if (b !== ui.Button.YES) return;
  if (lig) props.deleteProperty('MOVIMENTA_AUTO'); else props.setProperty('MOVIMENTA_AUTO', 'sim');
  ui.alert(lig ? '⏹ Cadastro automático DESLIGADO.' : '▶ Cadastro automático LIGADO.');
}
/** v220: salva a chave da API do MoviMenta em Propriedades do script (o editor só deixa editar até 50 propriedades). Nunca mostra nem registra a chave. */
function movimentaChaveMenu() {
  const ui = SpreadsheetApp.getUi(), props = PropertiesService.getScriptProperties(), tem = !!props.getProperty('MOVIMENTA_API_KEY');
  const r = ui.prompt('🔑 Chave da API do MoviMenta', (tem ? 'Já existe uma chave salva. Colar uma nova SUBSTITUI a atual.\n\n' : '') + 'Cole a chave da API do MoviMenta e clique em OK. Ela fica só nas Propriedades do script (não aparece na planilha nem nos registros).', ui.ButtonSet.OK_CANCEL);
  if (r.getSelectedButton() !== ui.Button.OK) return;
  const k = String(r.getResponseText() || '').trim();
  if (k.length < 20 || /\s/.test(k)) { ui.alert('⚠️ Isso não parece uma chave de API (curta demais ou com espaços). Nada foi salvo.'); return; }
  props.setProperty('MOVIMENTA_API_KEY', k);
  props.setProperty('MM_API_RES', `${Utilities.formatDate(new Date(), CFG.TZ, 'dd/MM HH:mm')}: chave do MoviMenta salva — aguardando a documentação da API para ligar o cadastro automático`);
  ui.alert('✅ Chave do MoviMenta salva (termina em …' + k.slice(-4) + ').\n\nO cadastro automático liga quando a integração com a API estiver pronta.');
}
function movimentaResumo_() { const p = PropertiesService.getScriptProperties(); return (p.getProperty('MM_FILA_RES') || 'ainda não rodou') + ' · API: ' + (p.getProperty('MM_API_RES') || 'sem chave (aguardando a API do MoviMenta)') + (p.getProperty('MM_TESTE') ? ' · 🧪 teste ' + p.getProperty('MM_TESTE') + ' na fila' : '') + (p.getProperty('MM_TESTE_RES') ? ' · 🧪 último teste: ' + p.getProperty('MM_TESTE_RES') : ''); }
function movimentaFilaMenu() { const r = movimentaFila_(PropertiesService.getScriptProperties(), true); SpreadsheetApp.getUi().alert('✅ Aba "' + ABA_MM_FILA + '" atualizada.\n\n' + Object.keys(r || {}).map(k => `${k}: ${r[k]}`).join('\n')); }

// ===================== v218: ORDEM DO KALYL (30/11) — fila + Novo lead igual para todos =====================
// Pedido do Kalyl (30/11, autorizado por ele): ABRIR a fila da Wanderleia, FECHAR a do Victor e dividir TODOS os cards parados em
// Novo lead (de todas as equipes) igualmente entre quem está com a fila ABERTA. Roda uma vez (id abaixo); se não der tempo numa rodada,
// continua na próxima, sempre recalculando com os números do PipeRun daquele momento. Só mexe em card ABERTO em Novo lead.
// v219 (30/11, pedido do Kalyl): FECHAR a fila da Gabrielly e dividir os Novo lead DELA entre quem está com a fila aberta (quem tem menos recebe primeiro).
const ORDEM_KALYL = { id: '2026-11-30-gabrielly-fecha', abrir: [], fechar: ['Gabrielly de Jesus Santos'], igualarTodos: true, so: ['Gabrielly de Jesus Santos'],
  titulo: '🔁 Novo lead da Gabrielly dividido entre a fila aberta (fila da Gabrielly fechada)' };
function ordemKalyl_(props, t0) {
  const O = ORDEM_KALYL; if (!O || props.getProperty('ORDEM_FEITA') === O.id) return null;
  if (props.getProperty('ORDEM_ID') !== O.id) { ['ORDEM_ACUM', 'ORDEM_TENT'].forEach(k => props.deleteProperty(k)); props.setProperty('ORDEM_ID', O.id); }   // v219: ordem nova começa do zero
  if (props.getProperty('ORDEM_FILA') !== O.id) {
    const a = O.abrir && O.abrir.length ? filaAbrirFechar_(O.abrir, true) : { feitos: [], ignorados: [] }, f = O.fechar && O.fechar.length ? filaAbrirFechar_(O.fechar, false) : { feitos: [], ignorados: [] };
    props.setProperty('ORDEM_FILA', O.id);
    props.setProperty('ORDEM_RES', `${Utilities.formatDate(new Date(), CFG.TZ, 'dd/MM HH:mm')}: fila aberta: ${a.feitos.concat(a.ignorados).join(', ') || '—'} · fila fechada: ${f.feitos.concat(f.ignorados).join(', ') || '—'}`);
  }
  if (!O.igualarTodos) { props.setProperty('ORDEM_FEITA', O.id); return null; }
  const tent = Number(props.getProperty('ORDEM_TENT') || 0) + 1; props.setProperty('ORDEM_TENT', String(tent));
  const r = igualarNovoLeadTodos_(props, Math.max(40, 210 - (Date.now() - t0) / 1000), O.so);
  const txt = `${r.total} card(s) em Novo lead ÷ ${r.abertos.length} com a fila aberta = ${r.meta} cada · movidos agora: ${r.feitos}` + (r.pulados.length ? ` · pulados: ${r.pulados.length}` : '') + (r.fim ? ' · ✅ CONCLUÍDO' : ' · continua na próxima rodada');
  props.setProperty('ORDEM_RES', (props.getProperty('ORDEM_RES') || '').split(' || ')[0] + ' || ' + txt);
  const acum = (() => { try { return JSON.parse(props.getProperty('ORDEM_ACUM') || '{}'); } catch (e) { return {}; } })();
  Object.keys(r.para).forEach(v => { acum[v] = (acum[v] || 0) + r.para[v]; }); props.setProperty('ORDEM_ACUM', JSON.stringify(acum));
  if (!acum.__antes) { acum.__antes = r.antes; props.setProperty('ORDEM_ACUM', JSON.stringify(acum)); }
  props.setProperty('REDISTRIBUICAO_ULTIMA', JSON.stringify({ ts: Date.now(), de: 'igualados', total: Object.keys(acum).filter(k => k !== '__antes').reduce((t, k) => t + acum[k], 0), por: Object.fromEntries(Object.keys(acum).filter(k => k !== '__antes').map(k => [k, acum[k]])) }));
  if (r.fim || tent >= 15) {
    props.setProperty('ORDEM_FEITA', O.id);
    try { const antes = acum.__antes || r.antes, lin = Object.keys(r.depois).map(v => `<tr><td style="padding:4px 10px;">${esc_(v)}</td><td style="padding:4px 10px;text-align:center;">${antes[v] || 0}</td><td style="padding:4px 10px;text-align:center;"><b>${r.depois[v]}</b></td></tr>`).join('');
      enviar_(destinatarios_('EMAIL_ERRO'), O.titulo || '🔁 Novo lead dividido igualmente', layout_({ rotulo: 'W3G CONSULTORIA · FILA', titulo: 'Novo lead igualado', subtitulo: esc_(txt),
        stats: [[String(r.total), 'EM NOVO LEAD'], [String(r.abertos.length), 'FILA ABERTA'], [String(r.meta), 'CADA']],
        corpo: `<p style="font-size:14px;color:#444;">${esc_((props.getProperty('ORDEM_RES') || '').split(' || ')[0])}</p><table style="font-size:13px;border-collapse:collapse;"><tr><th style="text-align:left;padding:4px 10px;">Vendedor(a)</th><th style="padding:4px 10px;">Antes</th><th style="padding:4px 10px;">Agora</th></tr>${lin}</table>`, rodape: 'Pedido do Kalyl · cada card movido ganhou uma nota "Redistribuído" no PipeRun.' })); } catch (e) {}
  }
  return r;
}
/** Todos os cards ABERTOS em Novo lead (todas as equipes) divididos igualmente entre quem está com a fila aberta. Fila fechada → fica com 0.
 *  Quem passa: os MAIS ANTIGOS de quem tem acima da meta. Quem recebe: quem está mais abaixo da meta. O card muda de funil se a equipe mudar. */
function igualarNovoLeadTodos_(props, segMax, so) {   // v219: so = só passa os cards dessas pessoas (ex.: quem teve a fila fechada)
  let mapaV = {}; try { mapaV = JSON.parse(props.getProperty('PIPERUN_VENDEDORAS') || '{}'); } catch (e) {}
  const todos = CFG.FILA_ORDEM.filter(v => mapaV[v] && mapaV[v].id), abertos = filaAtiva_().grupo.filter(v => todos.indexOf(v) >= 0);
  if (!abertos.length) throw new Error('ninguém com a fila aberta');
  const etapasNL = [Number(props.getProperty('PIPERUN_STAGE') || 0)];
  (CFG.UNIDADES || []).forEach(u => { const k = chaveFunil_(u); if (k) { const st = Number(props.getProperty('PIPERUN_STAGE_' + k) || 0); if (st) etapasNL.push(st); } });
  const sts = etapasNL.filter((x, i, l) => x && l.indexOf(x) === i), cards = {}, visto = {};
  todos.forEach(v => { cards[v] = []; const id = String(mapaV[v].id);
    sts.forEach(st => { for (let pg = 1; pg <= 5; pg++) {
      const lst = prLista_(pr_('get', `/deals?show=200&page=${pg}&status=0&owner_id=${id}&stage_id=${st}`));
      lst.forEach(d => { if (String(d.owner_id) === id && Number(d.stage_id) === st && Number(d.status || 0) === 0 && !visto[d.id]) { visto[d.id] = 1;
        cards[v].push({ id: String(d.id), desde: new Date(String(d.created_at || '').replace(' ', 'T') + '-03:00').getTime() || 0 }); } });
      if (lst.length < 200) break; } }); });
  const antes = {}; todos.forEach(v => { antes[v] = cards[v].length; });
  const total = todos.reduce((t, v) => t + cards[v].length, 0), base = Math.floor(total / abertos.length); let sobra = total - base * abertos.length;
  const meta = {}; todos.forEach(v => { meta[v] = 0; });
  abertos.slice().sort((a, b) => cards[b].length - cards[a].length).forEach(v => { meta[v] = base + (sobra > 0 ? 1 : 0); if (sobra > 0) sobra--; });
  const passar = []; todos.forEach(v => { cards[v].sort((a, b) => a.desde - b.desde); const n = cards[v].length - meta[v]; if (n > 0 && (!so || !so.length || so.indexOf(v) >= 0)) cards[v].slice(0, n).forEach(c => passar.push(Object.assign({ de: v }, c))); });
  passar.sort((a, b) => a.desde - b.desde);
  const falta = {}; abertos.forEach(v => { falta[v] = Math.max(0, meta[v] - cards[v].length); });
  const ss = SpreadsheetApp.getActive(), reg = ss.getSheetByName(CFG.ABA_REG), regs = reg ? lerRegistros_(reg) : [];
  const linhaDeal = {}; regs.forEach((r, i) => { if (r[7]) linhaDeal[String(r[7])] = { i, id: String(r[0]) }; });
  const ondeId = {}; abasMes_().forEach(aba => { const m = mapaColunas_(aba), n = aba.getLastRow(); if (n < 2 || !m['ID'] || !m['Vendedora']) return;
    aba.getRange(2, m['ID'], n - 1, 1).getValues().forEach((x, k) => { if (x[0] !== '' && !ondeId[String(x[0])]) ondeId[String(x[0])] = { aba, linha: k + 2, col: m['Vendedora'] }; }); });
  const ets = {}, etapas = p => ets[p] = ets[p] || prLista_(pr_('get', `/stages?show=200&pipeline_id=${p}`));
  const t0 = Date.now(), para = {}, pulados = []; let feitos = 0, faltou = 0, cheio = false;
  for (const c of passar) {
    const v = abertos.filter(x => falta[x] > 0).sort((x, y) => falta[y] - falta[x] || abertos.indexOf(x) - abertos.indexOf(y))[0]; if (!v) { cheio = true; break; }
    if (Date.now() - t0 > segMax * 1000) { faltou++; continue; }
    try {
      const j = pr_('get', '/deals/' + c.id), d = (j && j.data && (j.data.data || j.data)) || {};
      const etAgora = (etapas(d.pipeline_id).find(e => Number(e.id) === Number(d.stage_id)) || {}).name;
      if (!d.id || Number(d.status || 0) !== 0 || !ehNovoLead_(etAgora) || String(d.owner_id) !== String(mapaV[c.de].id)) { pulados.push(c.id + ' (o card já andou)'); continue; }
      const fuV = funilUnidade_(props, unidadeDe_(v)), corpo = { owner_id: Number(mapaV[v].id) };
      if (fuV.pipeline && String(fuV.pipeline) !== String(d.pipeline_id)) { corpo.pipeline_id = Number(fuV.pipeline); corpo.stage_id = Number(fuV.stage); }
      pr_('put', '/deals/' + c.id, corpo);
      if (corpo.pipeline_id) { if (fuV.proprio) marcarDealExtra_(props, c.id, fuV.pipeline); else { const m = dealsExtra_(props); delete m[c.id]; salvarDealsExtra_(props, m); } }
      const lr = linhaDeal[c.id]; if (lr) { reg.getRange(lr.i + 2, 9).setValue(v); const pl = ondeId[lr.id]; if (pl) pl.aba.getRange(pl.linha, pl.col).setValue(v); }
      falta[v]--; para[v] = (para[v] || 0) + 1; feitos++;
      try { pr_('post', '/notes', { deal_id: Number(c.id), text: `🔁 <b>Redistribuído</b> de ${esc_(primeiroNome_(c.de))} para ${esc_(primeiroNome_(v))} (Novo lead dividido igualmente entre a fila aberta — pedido do Kalyl).` }); } catch (e) {}
    } catch (e) { pulados.push(c.id + ' (erro: ' + String(e.message || e).slice(0, 60) + ')'); if (/429/.test(String(e))) { faltou++; break; } }
  }
  const depois = {}; todos.forEach(v => { depois[v] = cards[v].length - passar.filter(c => c.de === v).length + (para[v] || 0); });
  // pulados ("o card já andou") não contam como pendência: na próxima rodada a conta é refeita com os números novos
  const fim = faltou === 0 && (cheio || passar.length === feitos + pulados.length) && pulados.every(p => /já andou/.test(p));
  Object.keys(depois).forEach(v => { if (!depois[v] && !antes[v] && abertos.indexOf(v) < 0) delete depois[v]; });
  return { total, abertos, meta: base + (total % abertos.length ? ' a ' + (base + 1) : ''), antes, depois, para, feitos, pulados, fim };
}
