# Atualizações (o mais novo no alto)

Toda conversa anota aqui ao terminar. Regras em `CLAUDE.md`.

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
