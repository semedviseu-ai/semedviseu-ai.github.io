# Atualizações (o mais novo no alto)

Toda conversa anota aqui ao terminar. Regras em `CLAUDE.md`.

## 01/01/2027 · Ícones novos em todos os sistemas
- Sistemas da SEMED (/apps/) 2.2, Diário de Classe 1.5.1, Formações 1.8.4, Arquivo 1.0.4, Estoque 1.0.3 e Veículo 1.1.6. Cada diário, o Escola em Dia, o Diagnóstico do Ciclo e os Contratos também trocaram, nos próprios repositórios.
- Cada sistema tem um desenho só dele, pedido do Robson. Painel e Presença das Formações têm ícone próprio (`icone-painel-192`, `icone-equipe-192`), mas continuam no mesmo aplicativo das Formações. **Não desfazer.**
- Os `manifest` e a página /apps/ usam `?v=2` no endereço do ícone para o aparelho perceber a troca. Se trocar um ícone de novo, suba esse número.
- `icone-maskable-512` é o desenho com margem, para o Android recortar; `icone-180` é o do iPhone, sem transparência. O ícone da página /apps/ não mudou.

## 31/12/2026 22:00 · Formações 1.8.3 · arte na página de Presença por QR
- A página da lista de presença (Presença por QR, sem inscrição) agora mostra a **arte do encontro**, quando a formação tem arte própria. Sem arte própria, continua como era. O Apps Script não mudou.

## 31/12/2026 15:53 — Formações 1.8.2: link por sala e lista de inscritos por sala
- **Links por sala** (Painel → Presença), opcional, a pedido do Robson: `equipe.html#EVENTO.TURNO~SALA.sala`. O formador entra com o próprio usuário e cai na sala, no turno de agora, e continua nela ao trocar de turno. As outras salas seguem disponíveis. **Não desfazer:** o endereço só é limpo depois que a pessoa entra.
- **Listas para imprimir:** opções "Inscritos", por sala ou uma folha por sala, com assinatura e uma folha à parte para quem está sem sala. Antes da primeira presença, já vem escolhida.
- Não precisa mexer no Apps Script.

## 31/12/2026 15:32 · Sistemas da SEMED (/apps/) 2.1
- Cada sistema mostra o que é e quem usa. O botão **Mandar** leva essa explicação junto com o endereço. Sistema novo entra com os dois textos (`data-d` e "Quem usa").
- O Diagnóstico do Ciclo continua na página, por decisão do Robson.

## 31/12/2026 15:23 · Página única "Sistemas da SEMED" (/apps/) 2.0
- O Robson pediu um lugar só para achar tudo. `/apps/` reúne todos os sistemas e os diários por etapa, com busca e botão **Mandar** (compartilha ou copia o endereço), e agora se instala como aplicativo próprio (`manifest.webmanifest`, `sw.js`, ícones).
- "Monitoramento Escolar" virou **Escola em Dia**. O endereço `/monitoramento/` não muda.
- Instruções de instalação com o Firefox.
- **Ao criar um sistema novo, incluir nesta página** e subir a versão no `apps/sw.js`.
- Por enquanto só o Robson usa a página: **não divulgar nem criar link para ela** nos outros sistemas. O endereço é público (sem senha), por isso leva `noindex`; não pôr aqui link de planilha, Drive ou Apps Script.

## 30/12/2026 23:20 — Formações 1.8.1: responsável escolar
- Função **RESPONSÁVEL ESCOLAR** na lista de cargos, na Presença por QR e na sala dos gestores. No relatório "Escolas que ainda faltam" conta junto com a direção. **Não desfazer** (há escolas sem diretor). Presença por QR criada antes desta versão não ganha a função: é preciso criar de novo. Central não muda (Api.gs 5.12).

## 30/12/2026 23:08 — Formações 1.8.0 (Api.gs 5.12): Programas
- Tela nova **Programas** (`programas.js`): Alfabetiza Pará, Pró-LEEI, Escola das Adolescências ou outro, com ano, módulos, públicos e frequência mínima. Fica na aba `Programas` da planilha.
- A presença é uma só. A sala (ou o turno sem salas) leva `pg = {p, m, u}` e a mesma presença conta na jornada e no programa. Turno com `sc = 1` é de encontro só do programa.
- **Decisão do Robson:** a lista da jornada e a do programa são separadas; agora só a jornada emite certificado. O do programa sai no fim do ano, depois de todos os módulos (ainda a fazer).
- Cria os encontros do módulo de uma vez, com uma sala por público; "Aproveitar uma jornada" liga salas já criadas.
- **Não desfazer:** o editor de formação precisa manter `pg` e `sc` ao salvar; `emitir_` recusa turno com `sc`.
- O Api.gs 5.12 substitui o 5.10 e o 5.11. O Code.gs continua 5.9.
- `Api.gs` 5.12 colado (conferido, igual) e implantado em 30/12 à noite, conforme o Robson.

## 30/12/2026 14:35 — Formações 1.7.6 (Api.gs 5.11)
- Relatórios contam como presente quem tem turno marcado, e não quem tem carga horária (a presença por QR tem 0 hora).
- Novo relatório "Escolas que ainda faltam", por polo, somando os encontros da mesma série; avisa quando há presença com nome fora da lista de escolas.
- "Presença por QR" ganhou o campo Série de encontros (é o mesmo campo `grupo` da jornada).
- "Presença no celular" pede o telefone nos encontros só de presença.
- **Não desfazer:** a função `veio(p)` nos relatórios; não voltar a usar `p.ch` para contar presença.
- O Api.gs 5.11 substitui o 5.10 (que não chegou a ser confirmado como colado).

## 30/12/2026 13:54 · formacoes 1.7.5 e Api.gs 5.10: Presença por QR
- Botão novo **Presença por QR**, na lista de formações: encontro **sem inscrição, sem e-mail e sem certificado**. A pessoa lê um QR **fixo** (pode ir no slide), preenche nome, CPF, telefone, e-mail, função e escola, e a presença já fica marcada. Só vale no dia do encontro. Pedido do Robson para o encontro com as escolas.
- Por dentro: formação de 0 hora, com o campo telefone marcado `uso:'presenca'`; página `?presenca=ID` (`telaPresenca`); função pública `presencaDireta`. Não aparece em "Fazer inscrição" nem em "Minhas formações". **Não desfazer.** O QR do telão, que muda a cada 30 s, continua igual para as formações com certificado.
- Em Participantes, **Contatos para o Escola em Dia** gera `contatos-do-encontro.csv`, **sem CPF**, quando alguém informou telefone.
- **Falta o Robson colar** `Api.gs` 5.10 (o `Code.gs` continua 5.9). Sem ele, o botão avisa e não cria o QR. Feito pela conversa do Escola em Dia.

## 30/12/2026 00:12 · formacoes 1.7.4: imprimir todas as salas de uma vez
- Em **Quem entra na lista**, opção "uma folha por sala" (presença e porta): cada sala começa em folha nova, com cabeçalho próprio e o nome da sala no rodapé. Presença sem sala sai numa folha "Sem sala informada". **Não desfazer.** Central não muda (5.9).

## 30/12/2026 00:06 · formacoes 1.7.3: nome sem negrito na folha das listas
- Nome em 12 **sem negrito**, e as outras colunas em 11, para não destoar (pedido do Robson). O resto da folha é o da 1.7.2. Central não muda (5.9).

## 29/12/2026 23:51 · formacoes 1.7.2: folha das listas compacta
- Altura de linha fixa (8 mm com assinatura, 7 mm sem): 18 pessoas na 1ª folha e 22 nas outras (300 pessoas = 14 folhas). Nome 12 negrito em uma linha; escola e cargo não aumentam a linha (`ajustaPapel`). Páginas numeradas.
- Cabeçalho sem quantidade de pessoas; com turno único, o nome do turno não se repete no título. A pedido do Robson. **Não desfazer.** Central não muda (5.9).

## 29/12/2026 23:34 · formacoes 1.7.1: folha das listas
- Listas impressas (credenciamento, presença, porta) sempre **deitadas**, nome em negrito tamanho 13 e **sempre em uma linha** (nome comprido demais diminui sozinho, `ajustaPapel`). Cabeçalho: brasão à esquerda, logo do governo à direita, "Prefeitura Municipal de Viseu" e "Secretaria Municipal de Educação" no centro. A pedido do Robson. **Não desfazer.** Central não muda (5.9).

## 29/12/2026 14:47 · formacoes 1.7.0 e central 5.9: credenciamento separado e salas previstas
- **As entregas de kits da 1.6.0 foram retiradas a pedido do Robson.** Não trazer de volta.
- **Credenciamento** é uma lista à parte (turno `CRED` na aba `Presencas`): só registra quem passou pela recepção, inclusive quem se inscreveu na hora. **Não é presença e não conta carga horária.** Liga em cada formação (coluna 23 de `Formacoes`). A lista de presença por sala é outra.
- **Sala prevista por pessoa e turno**, sem aparecer na inscrição. Ordem: escolhida para a pessoa (coluna 14 de `Participantes`), lista de nomes ou CPFs da sala, cargo. O participante só vê a sala depois de credenciado (ou, sem credenciamento, no dia do evento). A sala errada só avisa, não impede.
- Limite de lugares com sugestão de outra sala, troca durante o evento, credenciados que não foram às salas e lista para a porta.
- **Falta o Robson colar** `Code.gs` e `Api.gs` 5.9 (substituem todos os anteriores, inclusive a 5.8). Com a central antiga, tudo isso fica escondido. **Não desfazer.**

## 29/12/2026 14:20 · formacoes 1.6.0 e central 5.8: recepção, entregas e lista
- Tela de presença: entregas (Kit, Almoço, o que a equipe criar) ao lado dos turnos. São gravadas na aba `Presencas` com turno `E:nome`; **não contam carga horária nem presença**. A mesma leitura do QR pode marcar a chegada e a entrega; quem já recebeu aparece em vermelho, com a hora e quem entregou.
- **Lista da recepção** (na presença e no painel): quem chegou, quem recebeu ou todos, com colunas à escolha, impressão e planilha. Inclui quem se inscreveu na hora.
- Os aparelhos buscam sozinhos, a cada 45 s, o que os outros e o telão registraram. Incluir pessoa pede o e-mail (ou marcar que não tem).
- **Falta o Robson colar** `Code.gs` e `Api.gs` 5.8 (substituem os 5.7). Com a central antiga, as entregas ficam escondidas. **Não desfazer.**

## 29/12/2026 13:29 · revisão geral: formacoes 1.5.8 e central 5.7
- Remover participante cancela a inscrição (libera a vaga e deixa a pessoa se inscrever de novo). Cancelar inscrição aprovada tira a pessoa da lista. Quem tem certificado emitido só sai depois de cancelar o certificado.
- O e-mail da inscrição sai fora da trava, para não segurar a fila de quem está se inscrevendo. Se o Gmail recusar (limite diário), a confirmação vai para `EMAIL_FILA` (`INSC:código`) e sai antes dos certificados.
- Formação excluída: fora do Dashboard, dos e-mails na fila e dos aparelhos da equipe.
- O aplicativo insiste sozinho quando a central responde que está ocupada.
- **Falta o Robson colar** `Code.gs` e `Api.gs` 5.7 (os dois juntos). **Não desfazer.**

## 29/12/2026 12:21 · formacoes 1.5.7 e central 5.6.2
- Texto do QR de presença: vale a qualquer hora e em todos os turnos (antes dizia "na entrada"), na tela, na imagem baixada e no e-mail. O `Code.gs` 5.6.2 substitui o 5.6.1; `Api.gs` continua 5.6. **Falta o Robson colar.**

## 29/12/2026 12:19 · formacoes 1.5.6 e central 5.6.1
- Botão **Baixar meu QR** ao terminar a inscrição e em "Minhas formações": imagem com o evento, a data, o nome e o QR, para usar sem internet (`cartaoQr` em `index.html`).
- `Code.gs` 5.6.1: o e-mail de confirmação leva o QR também como anexo. `Api.gs` continua 5.6. **Falta o Robson colar.**
- **Não desfazer.**

## 29/12/2026 12:14 · formacoes 1.5.5 e central 5.6
- Inscrição: se a resposta se perde no caminho, o aplicativo insiste sozinho, e a central reconhece a mesma pessoa (CPF e e-mail iguais) em vez de dar erro de "já inscrito". Ao terminar, o QR de presença já aparece na tela.
- "Minhas formações" mostra o que está guardado e busca a lista nova por trás: inscrição nova entra, formação excluída sai. O evento do dia vem primeiro, com o selo "É hoje".
- QR do participante: `SEMED:inscrição:pessoa`. O segundo código (assinado, sem CPF) faz o QR valer em qualquer evento em que a pessoa esteja inscrita. O formato antigo continua aceito. Quem não está na lista baixada é procurado uma vez na lista nova.
- E-mail: o QR de presença vai em destaque. Com aprovação manual, o primeiro e-mail diz "aguardando aprovação" e o QR vai depois de aprovar. O QR é gerado na própria central (`qrLib_`), inclusive no certificado, sem site de fora.
- **Falta o Robson colar** `Code.gs` e `Api.gs` 5.6. Enquanto isso, o aplicativo 1.5.5 funciona com a 5.5.
- **Não desfazer.**

## 29/12/2026 11:29 · arte do certificado sem a roseta central
- A pedido do Robson, `formacoes/arte-certificado-2.jpg` ficou só com o degradê, as ondas, a moldura e o microtexto. **Não voltar a roseta do centro.**
- Mesmo nome de arquivo: nenhum código mudou (central 5.5, formacoes 1.5.4).

## 29/12/2026 11:26 · certificado novo (formacoes 1.5.4, central 5.5) e `lista.js`
- Arte padrão do certificado: `formacoes/arte-certificado-2.jpg`, com degradê, trama de segurança, moldura e microtexto. A `arte-certificado.jpg` antiga fica, por causa dos modelos já criados.
- As assinaturas (as do modelo do Encontro de Gestores) são postas pela central, em `ASSINATURAS` no fim do `Code.gs`. **Não pôr imagem de assinatura neste repositório, que é público.**
- O texto do certificado concorda com o nome e o local ("participou da FORMAÇÃO X", "do Encontro Y, realizado no Auditório") e não tem mais espaço solto antes das vírgulas.
- **Falta o Robson colar** `Code.gs` e `Api.gs` 5.5 no Apps Script. Eventos já criados: Certificado → "Usar a arte padrão".
- `lista.js` ganhou a opção `data-toque` (usada no Monitoramento e nos Contratos). veiculos 1.1.5, arquivo 1.0.3 e estoque 1.0.2 só receberam a cópia igual.

## 29/12/2026 11:18 · formacoes 1.5.3, veiculos 1.1.4, arquivo 1.0.2 e estoque 1.0.1
- As listas de sugestão (escola ou setor, motorista, lugares, produto) não apareciam em alguns celulares, porque dependiam do `<datalist>` do navegador. Agora o `lista.js` mostra a lista em qualquer um. É o mesmo arquivo nas quatro pastas: se mudar um, copie para as outras.
- Para usar: `<input list="x">` + `<datalist id="x">`, como antes. Com `data-so`, só vale o que está na lista.
- Monitoramento e Contratos ainda usam o `<datalist>` puro e podem ter o mesmo problema.
- **Não desfazer.** O Apps Script não mudou.

## 29/12/2026 11:13 · formacoes 1.5.2
- Lista de formações: o selo mostra **Encerrado** depois do prazo e **Abre em dd/mm** antes dele (`situacao` em `divulga.js`, mesma regra de `aberta_` na central). O Divulgar avisa nos dois casos.
- O `Code.gs` 5.4 (e-mail sem a logo repetida) já foi implantado pelo Robson. A rotina de prévia foi confirmada com uma formação real.
- **Não desfazer.** O Apps Script não mudou nesta versão.

## 29/12/2026 10:07 · formacoes 1.5.1 e rotina de prévia dos links
- Rotina automática `.github/workflows/previa.yml`: de 15 em 15 minutos (o GitHub pode atrasar) lê as inscrições abertas e cria `inscricao/CÓDIGO/`, com miniatura própria (nome, data e arte) para WhatsApp e Facebook. O Divulgar passa a usar esse link quando a página já existe; o QR Code usa o link direto.
- **A rotina publica sozinha em `main`**, só na pasta `inscricao/`. Antes de publicar, faça `git pull`. **Não apagar `inscricao/`:** os links já enviados apontam para lá.
- `inscricao/` fica fora de `formacoes/` de propósito: dentro dela, o aplicativo instalado abriria a página errada.
- E-mails de inscrição e de certificado: saiu a logo repetida do rodapé, ficou o nome da Secretaria. Está no `Code.gs` 5.4, **que o Robson ainda precisa colar no Apps Script**; `Api.gs` continua 5.3.

## 29/12/2026 10:00 · formacoes 1.5.0
- Evento com arte própria: a arte aparece inteira, e o fundo, os ícones e a curva usam as cores dela (`paleta` e `comArte` em `divulga.js`). Vale para as artes de divulgação e para a página de inscrição. Sem arte própria, o modelo verde continua igual.
- No Divulgar: opções "a arte já traz o nome / a logo" (guardadas no aparelho), botão **Copiar arte** e aviso quando a data já passou.
- WhatsApp: o texto não usa mais emojis (viravam losango com interrogação). No computador, o botão copia a arte e abre o WhatsApp; no celular, compartilha arte e texto juntos.
- Prévia do link: `capa-2.jpg`, com tudo no centro, porque o WhatsApp corta em quadrado. `capa.jpg` fica por causa dos links antigos.
- **Não desfazer:** não voltar os emojis no texto nem pôr informação nas laterais da capa. O Apps Script não mudou (continua 5.3).

## 29/12/2026 09:06 · diários com o topo no padrão dos outros sistemas
- Seis diários, Diagnóstico do Ciclo e página de entrada (`diario.html`): faixa verde com o logo SEMED | Viseu no branco e a curva amarela e verde-clara. No celular, o logo sobe ao rolar e a linha da turma fica presa.
- Versões: EI 1.14.0, Ciclo 1.14.0, 4º/5º 1.10.0, 6º–9º 1.7.0, EJA 1ª/2ª 1.4.0, EJA 3ª/4ª 1.3.0, Diagnóstico 1.5.0, página de entrada 1.5.0.
- As folhas impressas continuam com o brasão.
- **Pendente (Robson):** ligar o GitHub Pages do repositório `diario-eja34`; sem isso o diário da EJA 3ª e 4ª não abre.
- **Não desfazer.** O Apps Script não mudou.

## 28/12/2026 20:53 · diários: INEP e direção da escola sem digitar
- Os seis diários já preenchem o INEP pela lista `INEPS` do `index.html` (a mesma do Monitoramento) e travam o campo. O nome do(a) diretor(a) vem da central (ESCOLAS_DADOS) quando a resposta traz `esc`.
- Versões: EI 1.13.0, Ciclo 1.13.0, 4º/5º 1.9.0, 6º–9º 1.6.0, EJA 1ª/2ª 1.3.0, EJA 3ª/4ª 1.2.0.
- **Apps Script: feito em 29/12/2026.** `EscolaDiario.gs` criado, linha no `doPost` colada e nova versão implantada; a direção já chega aos diários. Não tirar a linha `comEscola_(p, out)`.
- Três escolas ficaram fora da lista até confirmar o INEP: Antônio Rodrigues de Sousa (P. da Ponte), Maria Nunes (Olho d'Água) e o segundo cadastro da Divina Providência (Curupaiti).
- **Não desfazer:** o que vem pronto fica em `t.oficial` e não vira lançamento do professor.

## 28/12/2026 19:59 · portal dos diários 1.4.1 e proteção contra clique repetido nos diários
- Nos seis diários e no Diagnóstico do Ciclo (cada um no seu repositório): o botão fica travado até a central responder, pedido igual em andamento não vai de novo, clique duplo rápido vale por um e o pedido sem resposta é solto em 3 minutos. O bloco fica logo antes de `App.iniciar()` no `index.html`.
- Versões: EI 1.12.4, Ciclo 1.12.1, 4º/5º 1.8.1, 6º–9º 1.5.1, EJA 1ª/2ª 1.2.1, EJA 3ª/4ª 1.1.1, Diagnóstico do Ciclo 1.4.1.
- Em `diario.html`, a tecla Enter não repete a busca do código enquanto uma está em andamento.
- **Não desfazer.** O Apps Script não mudou.

## 28/12/2026 17:48 · estoque 1.0.0 (novo)
- Novo aplicativo Controle de Estoque em `estoque/`: entrada pelo XML da nota fiscal, vários depósitos, entregas com recibo, pedidos das escolas, patrimônio com etiqueta, contagem e relatórios. Funciona sem internet.
- Central: Apps Script 2.0, que grava nas abas `EST_` da planilha do estoque. As abas antigas ficam como estavam (só tinham teste).
- **Falta ligar:** `URL_CENTRAL` em `estoque/config.js` está vazio até o Robson implantar o código. Ao preencher, subir `VERSAO` em `estoque/sw.js`.
- O saldo é a soma dos movimentos. **Não desfazer:** nunca gravar saldo direto nem apagar linha de `EST_Movimentos`; corrigir com estorno ou contagem.

## 28/12/2026 17:40 · formacoes 1.4.0
- Cabeçalho igual ao dos outros sistemas (logo no canto esquerdo, largura toda) no portal, na presença e no painel, inclusive na entrada.
- Página de inscrição redesenhada, com botões para compartilhar; `capa.jpg` é a prévia do link no WhatsApp e no Facebook.
- Botão **Divulgar** no painel (`divulga.js`): artes de cada evento para feed, story e site, com QR, texto pronto e código de botão para o site da Prefeitura.
- A página `apps/` usa o `comum.css` das Formações e acompanha o cabeçalho novo.
- **Não desfazer.** O Apps Script não mudou (continua 5.3).

## 28/12/2026 17:08 · portal dos diários 1.4.0 e página de aplicativos
- O app "Diário de Classe" engolia as páginas de Formações, Veículo e Arquivo, porque o manifest da raiz valia para o site todo. Agora: `scope` "/diario", `start_url` "/diario.html", `id` "/" (não mudar o id: é o mesmo app já instalado).
- O conteúdo do portal foi para `diario.html`; `index.html` só encaminha e mantém o `#entrar=CÓDIGO` dos links das escolas.
- Nova página `apps/` com todos os aplicativos para instalar. App novo da SEMED: acrescentar lá e usar pasta, `id` e `scope` próprios.
- **Não desfazer:** não voltar o `scope` para "/" nem ligar o manifest no `index.html`.

## 28/12/2026 16:45 · dados das Formações (aplicativos sem mudança)
- Versões no ar: formacoes 1.3.2, veiculos 1.1.3, arquivo 1.0.1.
- Planilha Mestre das Formações, aba Escolas: as 136 escolas têm polo, e 7 receberam o nome atual (Filodelson Sales de Jesus, Pr. João Batista Araújo de Oliveira, Aldo Silva Oliveira, Prof. Eunice Barroso Araújo, Ana Maria Oliveira Lima, Vitoriano Fernandes de Brito, Prª Maria Jubenita Moreira da Silva).
- Confirmado pelo Robson: Itapuriteua (Manoel Eduardo França) = MARATAÚNA; Guajará (Valderir da Silva Santos) = CRISTAL; Bacuri (Manoel Vitoriano de Nazaré) = LIMONDEUA; Manoel Messias = VILA CARDOSO.
- Pendente: Prof. Maria Zilma da Luz (Laguinho) não está na lista; o Robson vai ver de onde é.
- **Não desfazer.**
