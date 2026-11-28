![banner](banner.svg)
 
# VSCODE Icons Showcase
 
![Node.js](https://img.shields.io/badge/Node.js-20-339933?logo=nodedotjs&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-automatizado-2088FF?logo=githubactions&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-script-F7DF1E?logo=javascript&logoColor=black)
![Licença dos ícones](https://img.shields.io/badge/ícones-MIT-blue)
 
Uma vitrine **decorativa** de pastas e arquivos para exibir os ícones do VS Code, com um README que **se atualiza sozinho**: o banner e a árvore de arquivos são gerados automaticamente a cada `push`.
 

## Sobre o projeto:
Tudo começou como uma brincadeira de personalização: usando uma extensão de ícones no VS Code, cada pasta e cada arquivo ganha um logotipo conforme o nome e a extensão. Criei uma pasta com dezenas de arquivos e pastas **vazios**, só para ver essa variedade de ícones no Explorer.
 
Depois veio a ideia de mostrar isso para outras pessoas. Como o GitHub não tem a extensão de ícones, o repositório passou a gerar um banner próprio, que mostra os mesmos ícones.
 
Os arquivos de `files/` e as pastas de `folders/` **não têm conteúdo útil**. O que importa é o nome e a extensão de cada um.
 

## Objetivos:
- Decorar o Explorer do VS Code e testar quais nomes e extensões ganham ícone.
- Mostrar essa coleção de ícones no GitHub, para qualquer pessoa ver.
- Praticar automação com **GitHub Actions**: um README que se mantém atualizado sem intervenção manual.
- Praticar **Node.js** lendo o sistema de arquivos e gerando um **SVG** por código.


## Como funciona: 
```
push na main  →  GitHub Actions  →  gerar.js lê as pastas  →  atualiza banner.svg e README.md  →  commit automático
```
 
1. Ao fazer `push` na branch `main`, o workflow `.github/workflows/atualizar.yml` é disparado.
2. Ele instala o pacote npm `material-icon-theme`, que traz os mesmos SVGs e a mesma tabela de "nome ou extensão → ícone" da extensão do VS Code.
3. O script `.github/scripts/gerar.js` percorre o repositório de forma recursiva e, para cada arquivo ou pasta, descobre o ícone seguindo a regra do tema: primeiro o **nome exato** (`Dockerfile`, `package.json`), depois a **extensão** (da mais longa para a mais curta) e, por último, o ícone padrão.
4. Com a contagem dos ícones usados, ele monta o `banner.svg`, com os ícones embutidos em base64 e separados em duas seções, **Arquivos** e **Pastas**. Embutir é necessário porque o GitHub bloqueia imagens externas dentro de SVGs.
5. Em seguida, ele reescreve a árvore de arquivos deste README, entre os marcadores `TREE:START` e `TREE:END`.
6. Por fim, o workflow faz um commit com o resultado, e só se algo tiver mudado.
### Detalhes que deram trabalho
 
- **O Git não versiona pastas vazias.** Por isso as pastas sem arquivos têm um `.gitkeep`, que o script ignora na árvore e na contagem.
- **O robô commita no repositório.** Antes de mexer localmente, é preciso rodar `git pull`, senão o próximo `push` é recusado.
- **Um erro de formatação no `.yml`** (faltando `on:` e `jobs:`) fez o workflow nunca ser disparado.
## Tecnologias utilizadas
 
| Tecnologia | Uso no projeto |
|---|---|
| **Node.js** | Executa o script que lê as pastas e gera o banner |
| **JavaScript** | Lógica do `gerar.js` (módulos `fs` e `path`, recursão, `import()` dinâmico) |
| **GitHub Actions** | Roda o script a cada `push` e faz o commit automático |
| **SVG** | Formato do banner, com os ícones embutidos em base64 |
| **Markdown** | README, com trecho substituído automaticamente entre marcadores |
| **Git / GitHub** | Versionamento e hospedagem |
| **[Material Icon Theme](https://github.com/material-extensions/vscode-material-icon-theme)** | Fonte dos ícones e do mapeamento de nomes e extensões |
 

## Estrutura:
 
<!-- TREE:START -->
<!-- TREE:END -->
 
> A árvore acima e o banner são gerados automaticamente. Editar esses trechos à mão não adianta, porque são sobrescritos no próximo `push`.
 
## Rodando localmente
 
É preciso ter o [Node.js](https://nodejs.org) instalado. Dentro da pasta do repositório:
 
```bash
npm install material-icon-theme --no-save --no-package-lock
node .github/scripts/gerar.js
```
 
O `banner.svg` e a árvore deste README são atualizados na hora, e você pode conferir o resultado antes de subir.
 

## Créditos:
 
- Ícones: [Material Icon Theme](https://github.com/material-extensions/vscode-material-icon-theme), de Philipp Kief e colaboradores, licença MIT.


## Autor:
 
Feito por **João Peres** · [@Peressjj](https://github.com/Peressjj)
 
Desenvolvido com a ajuda do [Claude](https://claude.ai), da Anthropic, que auxiliou na escrita do script `gerar.js`, do workflow do GitHub Actions e deste README.























<!-- TREE:START -->
```
├── files/
│   ├── dados e mídia/
│   │   ├── .ipa
│   │   ├── app.apk
│   │   ├── app.log
│   │   ├── arquivo.zip
│   │   ├── artigo.tex
│   │   ├── data.xml
│   │   ├── data.yml
│   │   ├── documento.docx
│   │   ├── fonte.ttf
│   │   ├── foto.png
│   │   ├── modelo.psd
│   │   ├── modelo.stl
│   │   ├── musica.mp3
│   │   ├── notebook.ipynb
│   │   ├── planilha.csv
│   │   ├── query.sql
│   │   ├── relatorio.pdf
│   │   ├── schema.prisma
│   │   ├── shader.glsl
│   │   ├── slides.pptx
│   │   ├── texto.txt
│   │   └── video.mp4
│   └── diversos/
│       ├── .b
│       ├── .babelrc
│       ├── .dll
│       ├── .dmg
│       ├── .do
│       ├── .editorconfig
│       ├── .env
│       ├── .eslintrc.json
│       ├── .exe
│       ├── .gitignore
│       ├── .go
│       ├── .lang
│       ├── .less
│       ├── .lock
│       ├── .md
│       ├── .npmrc
│       ├── .p
│       ├── .prettierrc
│       ├── .pt
│       ├── .svg
│       ├── .sy
│       ├── .txt
│       ├── .v
│       ├── analise.r
│       ├── app.jsx
│       ├── app.py
│       ├── app.rb
│       ├── app.svelte
│       ├── app.tsx
│       ├── app.vue
│       ├── backage.json
│       ├── build.gradle
│       ├── Cargo.toml
│       ├── CHANGELOG.md
│       ├── CMakeLists.txt
│       ├── dockerfile
│       ├── Gemfile
│       ├── go.mod
│       ├── header.h
│       ├── header.hpp
│       ├── indes.php
│       ├── index.html
│       ├── jest.config.js
│       ├── LICENSE
│       ├── main.asm
│       ├── main.c
│       ├── main.cpp
│       ├── main.dart
│       ├── main.ex
│       ├── main.go
│       ├── main.hs
│       ├── main.java
│       ├── main.jl
│       ├── main.kt
│       ├── main.lua
│       ├── main.rs
│       ├── main.scala
│       ├── main.sol
│       ├── main.swift
│       ├── main.ts
│       ├── makefile
│       ├── nodemon.json
│       ├── package-lock.json
│       ├── pom.xml
│       ├── program.cs
│       ├── requirements.txt
│       ├── run.bat
│       ├── run.sh
│       ├── rust.rs
│       ├── script.js
│       ├── setup.ps1
│       ├── stetch.ino
│       ├── style.css
│       ├── style.scss
│       ├── tailwind.config.js
│       ├── tsconfig.json
│       ├── vite.config.js
│       └── webpack.config.js
├── folders/
│   ├── __mocks__/
│   ├── __tests__/
│   ├── .idea/
│   ├── .vscode/
│   ├── admin/
│   ├── android/
│   ├── anim/
│   ├── ansible/
│   ├── api/
│   ├── app/
│   ├── archive/
│   ├── assets/
│   ├── audio/
│   ├── auth/
│   ├── aws/
│   ├── azure/
│   ├── backend/
│   ├── bak/
│   ├── bin/
│   ├── blog/
│   ├── build/
│   ├── cache/
│   ├── cert/
│   ├── ci/
│   ├── client/
│   ├── common/
│   ├── components/
│   ├── config/
│   ├── const/
│   ├── context/
│   ├── controllers/
│   ├── core/
│   ├── coverage/
│   ├── cypress/
│   ├── data/
│   ├── database/
│   ├── decorator/
│   ├── demo/
│   ├── dev/
│   ├── directive/
│   ├── doc/
│   ├── docker/
│   ├── docs/
│   ├── download/
│   ├── e2e/
│   ├── emails/
│   ├── enum/
│   ├── env/
│   ├── events/
│   ├── example/
│   ├── extension/
│   ├── feat/
│   ├── filter/
│   ├── firebase/
│   ├── fixture/
│   ├── font/
│   ├── frontend/
│   ├── game/
│   ├── git/
│   ├── guard/
│   ├── helper/
│   ├── hooks/
│   ├── html/
│   ├── i18n/
│   ├── ico/
│   ├── images/
│   ├── in/
│   ├── integration/
│   ├── interceptor/
│   ├── interface/
│   ├── ios/
│   ├── jobs/
│   ├── js/
│   ├── json/
│   ├── kubernetes/
│   ├── lang/
│   ├── layouts/
│   ├── lib/
│   ├── library/
│   ├── license/
│   ├── locale/
│   ├── logs/
│   ├── lua/
│   ├── main/
│   ├── media/
│   ├── message/
│   ├── middleware/
│   ├── migration/
│   ├── mocks/
│   ├── mod/
│   ├── model/
│   ├── moon/
│   ├── nginx/
│   ├── node/
│   ├── out/
│   ├── package/
│   ├── pages/
│   ├── partial/
│   ├── pipe/
│   ├── playground/
│   ├── plugin/
│   ├── provider/
│   ├── public/
│   ├── python/
│   ├── r/
│   ├── repos/
│   ├── resource/
│   ├── routes/
│   ├── sample/
│   ├── screen/
│   ├── scripts/
│   ├── secrets/
│   ├── seeds/
│   ├── server/
│   ├── services/
│   ├── shared/
│   ├── snippet/
│   ├── sound/
│   ├── src/
│   ├── start/
│   ├── store/
│   ├── styles/
│   ├── svg/
│   ├── target/
│   ├── tasks/
│   ├── temp/
│   ├── template/
│   ├── terraform/
│   ├── tests/
│   ├── themes/
│   ├── tools/
│   ├── translation/
│   ├── ts/
│   ├── upload/
│   ├── utils/
│   ├── validator/
│   ├── vendor/
│   ├── video/
│   ├── web/
│   ├── widget/
│   └── wiki/
└── .gitignore
```
<!-- TREE:END -->