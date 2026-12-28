# Diário de Classe – página de entrada (SEMED Viseu)

Endereço: https://semedviseu-ai.github.io/

É a porta única dos diários de classe. O professor digita o código da turma e o sistema abre o diário da etapa certa:

| Código | Diário |
| --- | --- |
| EI-…… | Educação Infantil (diario-ei) |
| CI-…… | Ciclo de Alfabetização, 1º ao 3º ano (diario-ciclo) |
| 45-…… | 4º e 5º ano (diario-45) |
| 69-…… | 6º ao 9º ano, um código por turma e componente (diario-69) |

- Com só as 6 letras, a página pergunta à central de qual etapa é o código (precisa de internet).
- "Minhas turmas neste aparelho" mostra as turmas de todas as etapas já abertas no aparelho.
- Instalando esta página, o professor tem um ícone só, "Diário de Classe", para todas as etapas.

Este repositório precisa se chamar exatamente **semedviseu-ai.github.io**, para o endereço ser a raiz da conta.
Aqui não ficam dados nem senhas.

## Versão nova
A página dos diários é o `diario.html` (o `index.html` só encaminha para ele). Mude `VERSAO` no diario.html e no sw.js (portal-v…) e suba os dois.

## Versões
- 1.0.0: página de entrada única, reconhece a etapa pelo código, lista as turmas do aparelho, instala como aplicativo, funciona sem internet.
- 1.1.0: inclui o Diário do 6º ao 9º ano.
- 1.2.0: inclui o diário da EJA 1ª e 2ª etapa (códigos EJ-…).
- 1.3.0: EJA 3ª e 4ª etapa (códigos E3-…).
- 1.4.0: o app do Diário vale só para endereços que começam com /diario (antes valia para o site todo e abria Formações, Veículo e Arquivo dentro dele).

## Pasta veiculos
Aplicativo do Controle de Veículo: https://semedviseu-ai.github.io/veiculos/
É independente dos diários. O endereço da central fica em `veiculos/config.js`. Ao publicar versão nova, mude `VERSAO` em `veiculos/sw.js`.

## Pasta formacoes
Sistema de Formações: https://semedviseu-ai.github.io/formacoes/ (portal do servidor), `equipe.html` (presença) e `painel.html` (gestão).
É independente dos diários. O endereço da central fica em `formacoes/config.js`. Ao publicar versão nova, mude `VERSAO` em `formacoes/sw.js`.

## Pasta arquivo
Sistema do Setor de Arquivo: https://semedviseu-ai.github.io/arquivo/ (busca, caixas, pedidos e digitalização).
É independente dos diários. O endereço da central fica em `arquivo/config.js`. Ao publicar versão nova, mude `VERSAO` em `arquivo/sw.js`.

## Pasta apps
Página para instalar todos os aplicativos da SEMED: https://semedviseu-ai.github.io/apps/

## Pasta estoque
Controle de Estoque: https://semedviseu-ai.github.io/estoque/ (notas fiscais, entregas, pedidos e patrimônio).
É independente dos diários. O endereço da central fica em `estoque/config.js`. Ao publicar versão nova, mude `VERSAO` em `estoque/sw.js`.
