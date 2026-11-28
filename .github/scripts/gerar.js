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
const MAX_ICONES = 36

let arquivos = 0
let pastas = 0
const uso = {} // id do ícone -> quantas vezes aparece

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

function montarBanner(manifest) {
   const ids = Object.entries(uso)
      .sort((a, b) => b[1] - a[1])
      .slice(0, MAX_ICONES)
      .map(([id]) => id)

   const TAM = 40
   const GAP = 16
   const POR_LINHA = 12
   const LARGURA = 800

   const linhas = Math.ceil(ids.length / POR_LINHA)
   const altura = 160 + linhas * (TAM + GAP)

   const icones = ids
      .map((id, i) => {
         const col = i % POR_LINHA
         const lin = Math.floor(i / POR_LINHA)
         const naLinha = Math.min(POR_LINHA, ids.length - lin * POR_LINHA)
         const larguraLinha = naLinha * TAM + (naLinha - 1) * GAP
         const x = (LARGURA - larguraLinha) / 2 + col * (TAM + GAP)
         const y = 150 + lin * (TAM + GAP)
         return `<image x="${x}" y="${y}" width="${TAM}" height="${TAM}" xlink:href="${iconeEmbutido(manifest, id)}"/>`
      })
      .join("\n   ")

   return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${LARGURA}" height="${altura}" viewBox="0 0 ${LARGURA} ${altura}">
   <rect width="${LARGURA}" height="${altura}" rx="12" fill="#1e1e2e"/>
   <text x="${LARGURA / 2}" y="75" font-family="Segoe UI, Arial" font-size="42" fill="#cdd6f4" text-anchor="middle">showcase</text>
   <text x="${LARGURA / 2}" y="115" font-family="Segoe UI, Arial" font-size="22" fill="#89b4fa" text-anchor="middle">${arquivos} arquivos · ${pastas} pastas</text>
   ${icones}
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
