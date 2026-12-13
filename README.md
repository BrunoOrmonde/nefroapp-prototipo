# NefroApp · protótipo navegável

Protótipo web do **NefroApp**, aplicativo para o autocuidado de pessoas em hemodiálise (controle de líquidos, refeições, atividade física e sintomas) e para o acompanhamento remoto pela enfermagem.

Produto da dissertação do Mestrado Profissional em Telessaúde e Saúde Digital da Universidade do Estado do Rio de Janeiro (UERJ). Autor: Bruno Ormonde Lima de Oliveira. Orientadora: Prof.ª Dra. Magda Guimarães de Araujo Faria.

## Acesso

O protótipo tem uma tela de login. O acesso é restrito à banca e aos avaliadores, com usuário e senha fornecidos pelo pesquisador. O mesmo acesso serve para o perfil de paciente e para o de profissional: escolha o perfil na tela de boas-vindas.

Roteiro sugerido: entre como paciente, registre um líquido e um sintoma, saia e entre como profissional. Os registros aparecem no painel, e os limites ajustados pela enfermagem chegam ao paciente no próximo acesso.

## O que o protótipo simula

- **Acesso:** boas-vindas, login e cadastro de paciente (código da unidade) e de profissional (COREN).
- **Paciente:** início com o anel de líquidos (verde, âmbar e vermelho), registros de líquido, refeição, atividade e sintoma, meta diária, diário por dia e por semana, guia de alimentos, bebidas e atividades, cor da urina e perfil.
- **Profissional:** lista de pacientes com situação do dia, gráfico de líquidos dos últimos 7 dias, registros recentes, ajuste de limites e alertas.

## Privacidade

O login é uma barreira simples de acesso, adequada a um protótipo estático: não há servidor nem dados reais.


Todos os nomes e dados são fictícios. O protótipo não tem servidor e não envia dados: os registros ficam apenas no navegador de quem acessa (`localStorage`) e podem ser apagados em **Perfil > Apagar dados da demonstração**. Os valores nutricionais são ilustrativos e serão conferidos com a tabela de composição de alimentos adotada no estudo.

## Publicar no GitHub Pages

1. Crie um repositório público (por exemplo, `nefroapp`) e envie estes arquivos para a raiz da branch `main`.
2. Em **Settings > Pages**, escolha **Deploy from a branch**, branch `main`, pasta `/ (root)`, e salve.
3. Em um ou dois minutos o endereço fica disponível em `https://SEU-USUARIO.github.io/nefroapp/`.

Pela linha de comando:

```bash
git init
git add .
git commit -m "Protótipo navegável do NefroApp"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/nefroapp.git
git push -u origin main
```

## Estrutura

- `index.html`: página e moldura de celular (em telas pequenas, ocupa a tela inteira).
- `styles.css`: estilos, com as cores do sistema de design do NefroApp.
- `app.js`: telas, navegação e dados de demonstração, em JavaScript puro, sem dependências.
- `.nojekyll`: faz o GitHub Pages servir os arquivos como estão.

As telas seguem o protótipo de alta fidelidade feito no Figma.
