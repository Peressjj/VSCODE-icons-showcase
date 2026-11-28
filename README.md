![banner](banner.svg)

## Estrutura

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