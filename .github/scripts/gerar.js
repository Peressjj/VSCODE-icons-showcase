const fs = require("fs")
const path = require("path")

const IGNORAR = new Set([
   ".git",
   "node_modules",
   ".github",
   "banner.svg",
   "README.md",
   ".gitkeep",
])

let arquivos = 0
let pastas = 0
const usoArquivos = {} // id do ícone -> quantas vezes aparece
const usoPastas = {}

function idDoIcone(manifest, nome, ehPasta) {
   const n = nome.toLowerCase()

   if (ehPasta) return manifest.folderNames[n] ?? manifest.folder

   let id = manifest.fileNames[n]
   const partes = n.split(".")
   for (let i = 1; i < partes.length && !id; i++) {
      id = manifest.fileExtensions[partes.slice(i).join(".")]
   }
   return id ?? manifest.file
}

function arvore(manifest, dir, prefixo = "") {
   const itens = fs
      .readdirSync(dir, { withFileTypes: true })
      .filter((item) => !IGNORAR.has(item.name))
      .sort(
         (a, b) =>
            b.isDirectory() - a.isDirectory() || a.name.localeCompare(b.name),
      )

   const linhas = []

   itens.forEach((item, i) => {
      const ultimo = i === itens.length - 1
      const nome = item.name + (item.isDirectory() ? "/" : "")
      linhas.push(prefixo + (ultimo ? "└── " : "├── ") + nome)

      const uso = item.isDirectory() ? usoPastas : usoArquivos
      const id = idDoIcone(manifest, item.name, item.isDirectory())
      uso[id] = (uso[id] || 0) + 1

      if (item.isDirectory()) {
         pastas++
         linhas.push(
            ...arvore(
               manifest,
               path.join(dir, item.name),
               prefixo + (ultimo ? "    " : "│   "),
            ),
         )
      } else {
         arquivos++
      }
   })

   return linhas
}

function iconeEmbutido(manifest, id) {
   const arquivo = path.basename(manifest.iconDefinitions[id].iconPath)
   const caminho = path.join(
      "node_modules",
      "material-icon-theme",
      "icons",
      arquivo,
   )
   const svg = fs.readFileSync(caminho)
   return "data:image/svg+xml;base64," + svg.toString("base64")
}

const LARGURA = 800
const TAM = 36
const GAP = 12
const POR_LINHA = 16

// Desenha uma grade de ícones (centralizada) a partir da altura yInicial.
function grade(manifest, ids, yInicial) {
   const linhas = Math.ceil(ids.length / POR_LINHA)

   const svg = ids
      .map((id, i) => {
         const col = i % POR_LINHA
         const lin = Math.floor(i / POR_LINHA)
         const naLinha = Math.min(POR_LINHA, ids.length - lin * POR_LINHA)
         const larguraLinha = naLinha * TAM + (naLinha - 1) * GAP
         const x = (LARGURA - larguraLinha) / 2 + col * (TAM + GAP)
         const y = yInicial + lin * (TAM + GAP)
         return `<image x="${x}" y="${y}" width="${TAM}" height="${TAM}" xlink:href="${iconeEmbutido(manifest, id)}"/>`
      })
      .join("\n   ")

   return { svg, altura: linhas * (TAM + GAP) }
}

// Do mais usado para o menos usado
const ordenar = (uso) =>
   Object.entries(uso)
      .sort((a, b) => b[1] - a[1])
      .map(([id]) => id)

function montarBanner(manifest) {
   let y = 150
   const partes = []

   for (const [titulo, uso] of [
      ["Arquivos", usoArquivos],
      ["Pastas", usoPastas],
   ]) {
      const ids = ordenar(uso)
      if (ids.length === 0) continue

      partes.push(
         `<text x="${LARGURA / 2}" y="${y + 14}" font-family="Segoe UI, Arial" font-size="16" fill="#a6adc8" text-anchor="middle">${titulo} · ${ids.length} tipos</text>`,
      )
      const g = grade(manifest, ids, y + 30)
      partes.push(g.svg)
      y += 30 + g.altura + 24
   }

   const altura = y

   return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${LARGURA}" height="${altura}" viewBox="0 0 ${LARGURA} ${altura}">
   <rect width="${LARGURA}" height="${altura}" rx="12" fill="#1e1e2e"/>
   <text x="${LARGURA / 2}" y="75" font-family="Segoe UI, Arial" font-size="42" fill="#cdd6f4" text-anchor="middle">showcase</text>
   <text x="${LARGURA / 2}" y="115" font-family="Segoe UI, Arial" font-size="22" fill="#89b4fa" text-anchor="middle">${arquivos} arquivos · ${pastas} pastas</text>
   ${partes.join("\n   ")}
</svg>`
}

async function main() {
   const mod = await import("material-icon-theme")
   const manifest = (mod.generateManifest ?? mod.default.generateManifest)()

   const texto = arvore(manifest, ".").join("\n")

   fs.writeFileSync("banner.svg", montarBanner(manifest))

   const readme = fs.readFileSync("README.md", "utf8")
   const novo = readme.replace(
      /<!-- TREE:START -->[\s\S]*<!-- TREE:END -->/,
      () => `<!-- TREE:START -->\n\`\`\`\n${texto}\n\`\`\`\n<!-- TREE:END -->`,
   )
   fs.writeFileSync("README.md", novo)
}

main()
