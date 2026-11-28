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

function arvore(dir, prefixo = "") {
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

      if (item.isDirectory()) {
         pastas++
         linhas.push(
            ...arvore(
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

const texto = arvore(".").join("\n")

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="160" viewBox="0 0 800 160">
   <rect width="800" height="160" rx="12" fill="#1e1e2e"/>
   <text x="400" y="75" font-family="Segoe UI, Arial" font-size="42" fill="#cdd6f4" text-anchor="middle">showcase</text>
   <text x="400" y="120" font-family="Segoe UI, Arial" font-size="22" fill="#89b4fa" text-anchor="middle">${arquivos} arquivos · ${pastas} pastas</text>
</svg>`
fs.writeFileSync("banner.svg", svg)

const readme = fs.readFileSync("README.md", "utf8")
const novo = readme.replace(
   /<!-- TREE:START -->[\s\S]*<!-- TREE:END -->/,
   () => `<!-- TREE:START -->\n\`\`\`\n${texto}\n\`\`\`\n<!-- TREE:END -->`,
)
fs.writeFileSync("README.md", novo)
