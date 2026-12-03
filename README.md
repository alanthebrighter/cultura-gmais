# Cultura g+

Página estática criada para centralizar o cadastro e a divulgação gratuita de artistas, bandas, coletivos e eventos culturais de Goianésia (GO), em parceria voluntária com o portal G Mais Notícias.

Site publicado: https://alanthebrighter.github.io/cultura-gmais/

## Como funciona

O projeto liga três ferramentas gratuitas para facilitar o uso diário da redação e o preenchimento pelo celular:

1. Página web em HTML, CSS e JavaScript que apresenta as categorias aceitas, lista os dados necessários e direciona para o cadastro.
2. Formulário no Google Forms com 10 campos padronizados, incluindo autorização expressa de divulgação gratuita.
3. Planilha automática no Google Sheets com filtros por categoria e controle de status (Novo, Em análise, Divulgado e Arquivado) para a equipe do portal acompanhar as publicações.

## Estrutura do repositório

- `index.html`: estrutura da página e orientações de cadastro.
- `style.css`: layout responsivo com a identidade visual da logo g+ (branco, laranja e verde).
- `script.js`: configuração do link do Google Forms e botão para copiar o endereço de cadastro.
- `.github/workflows/deploy-pages.yml`: workflow do GitHub Actions com jobs separados de build e deploy para o GitHub Pages.

## Como adaptar ou publicar

1. Abra `script.js` e ajuste `CONFIG.formUrl` com o link do seu formulário.
2. Envie as alterações para a branch `main`.
3. Em `Settings > Pages`, selecione `GitHub Actions` como origem de publicação.

## Contexto acadêmico

Desenvolvido por Alan Rodrigues Souza como atividade de Projeto de Extensão II do curso de Bacharelado em Sistemas de Informação (Unopar Anhanguera, unidade Goianésia), dentro do Programa de Ação e Difusão Cultural.
