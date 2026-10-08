import { mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const projectRoot = path.resolve(__dirname, "..")

const registryDir = path.join(projectRoot, "registry")
const componentsDir = path.join(registryDir, "components")
const stylesDir = path.join(registryDir, "styles")
const outputDir = path.join(projectRoot, "public", "r")
// Where the registry is served. Override for local testing: REGISTRY_URL=http://localhost:5173/r
const registryUrl = (process.env.REGISTRY_URL ?? "https://runescapecn.com/r").replace(/\/$/, "")
const siteUrl = registryUrl.replace(/\/r$/, "")
const globalsCssPath = path.join(projectRoot, "src", "styles", "globals.css")

const themeMeta = {
  classic: "Classic — the 2007 Fixed interface: warm stone-brown panels, gold and orange text.",
  modern: "Modern — the Resizable interface: dark slate panels.",
  parchment: "Parchment — a light quest-scroll theme with dark brown ink.",
}

// globals.css is the single source of truth: each [data-theme="x"] block becomes a registry:theme.
// Non-default themes only override some vars, so they are layered on top of classic.
async function loadThemes() {
  const css = await readFile(globalsCssPath, "utf8")
  const blocks = {}
  for (const [, name, body] of css.matchAll(/\[data-theme="(\w+)"\]\s*\{([^}]*)\}/g)) {
    blocks[name] = Object.fromEntries(
      [...body.matchAll(/--([\w-]+):\s*([^;]+);/g)].map(([, k, v]) => [k, v.trim()])
    )
  }
  if (!blocks.classic) throw new Error("globals.css is missing the classic theme block")
  return Object.fromEntries(
    Object.entries(blocks).map(([name, vars]) => [name, { ...blocks.classic, ...vars }])
  )
}

// Minimal CSS → shadcn `css` JSON: nested blocks become objects, declarations become
// key/value pairs. Enough for the simple rules in globals.css (no comments inside values).
function cssToJson(source) {
  const css = source.replace(/\/\*[\s\S]*?\*\//g, "")
  let i = 0
  function parseBlock() {
    const out = {}
    let buf = ""
    while (i < css.length) {
      const ch = css[i++]
      if (ch === "{") {
        out[buf.trim()] = parseBlock()
        buf = ""
      } else if (ch === "}") {
        break
      } else if (ch === ";" && !/\([^)]*$/.test(buf)) {
        const at = buf.indexOf(":")
        if (at > 0) out[buf.slice(0, at).trim()] = buf.slice(at + 1).trim().replace(/\s+/g, " ")
        buf = ""
      } else {
        buf += ch
      }
    }
    return out
  }
  return parseBlock()
}

// Pull the `@layer components { ... }` block (rs-* utilities + keyframes) out of globals.css.
function extractBlock(css, header) {
  const start = css.indexOf(header)
  if (start === -1) throw new Error(`globals.css is missing ${header}`)
  let depth = 0
  for (let i = css.indexOf("{", start); i < css.length; i++) {
    if (css[i] === "{") depth++
    else if (css[i] === "}" && --depth === 0) return css.slice(start, i + 1)
  }
  throw new Error(`Unbalanced braces in ${header}`)
}

async function loadStyleCss() {
  const css = await readFile(globalsCssPath, "utf8")
  const layer = cssToJson(extractBlock(css, "@layer components"))["@layer components"]
  // Keyframes must live at the top level of the consumer's CSS, not inside the layer.
  const keyframes = Object.fromEntries(Object.entries(layer).filter(([k]) => k.startsWith("@keyframes")))
  const rules = Object.fromEntries(Object.entries(layer).filter(([k]) => !k.startsWith("@keyframes")))
  const fontVars = Object.fromEntries(
    [...css.matchAll(/--(font-rs[\w-]*):\s*([^;]+);/g)].map(([, k, v]) => [k, v.trim()])
  )
  // Only ship the families the --font-rs* variables reference.
  const usedFamilies = Object.values(fontVars).join(",")
  const fonts = [...css.matchAll(/@font-face\s*\{[^}]*\}/g)]
    .map(([rule]) => cssToJson(rule.replaceAll("url('/fonts/", `url('${siteUrl}/fonts/`))["@font-face"])
    .filter((face) => usedFamilies.includes(face["font-family"]))
  return { css: { "@layer components": rules, ...keyframes }, fonts, fontVars }
}

// Map --rs-* vars to Tailwind v4 color tokens so bg-rs-gold etc. follow the theme.
function themeTokens(vars) {
  return Object.fromEntries(
    Object.keys(vars)
      .filter((k) => k.startsWith("rs-"))
      .map((k) => [`color-${k}`, `var(--${k})`])
  )
}

async function readJson(filePath) {
  const raw = await readFile(filePath, "utf8")
  return JSON.parse(raw)
}

async function loadRegistryFileContent(registryFilePath) {
  const candidates = [
    path.join(projectRoot, "src", "components", registryFilePath),
    path.join(projectRoot, "src", registryFilePath),
    path.join(projectRoot, registryFilePath),
  ]

  for (const candidate of candidates) {
    try {
      return await readFile(candidate, "utf8")
    } catch (error) {
      if (error && typeof error === "object" && error.code === "ENOENT") {
        continue
      }
      throw error
    }
  }

  throw new Error(`Could not resolve file content for registry path: ${registryFilePath}`)
}

async function main() {
  await rm(outputDir, { recursive: true, force: true })
  await mkdir(outputDir, { recursive: true })

  const componentFiles = (await readdir(componentsDir)).filter((name) =>
    name.endsWith(".json")
  )

  const styleFiles = (await readdir(stylesDir)).filter((name) =>
    name.endsWith(".json")
  )

  const manifest = {
    generatedAt: new Date().toISOString(),
    source: "registry/components",
    components: [],
    styles: [],
  }

  for (const fileName of componentFiles) {
    const sourcePath = path.join(componentsDir, fileName)
    const targetPath = path.join(outputDir, fileName)
    const json = await readJson(sourcePath)
    const files = Array.isArray(json.files) ? json.files : []

    // The shadcn CLI treats relative paths as local files and bare names as shadcn's own
    // registry, so point every internal dependency at an absolute URL on this registry.
    json.registryDependencies = (json.registryDependencies ?? []).map((dep) => {
      if (/^https?:\/\//.test(dep)) return dep.replace("https://runescapecn.com/r", registryUrl)
      if (dep.endsWith(".json")) return `${registryUrl}/${dep}`
      return componentFiles.includes(`${dep}.json`) ? `${registryUrl}/${dep}.json` : dep
    })

    for (const file of files) {
      if (!file || typeof file.path !== "string" || file.path.length === 0) {
        continue
      }

      file.content = await loadRegistryFileContent(file.path)
    }

    await writeFile(targetPath, JSON.stringify(json, null, 2) + "\n", "utf8")

    manifest.components.push({
      name: json.name ?? fileName.replace(/\.json$/, ""),
      path: `/r/${fileName}`,
    })
  }

  const themes = await loadThemes()
  const styleCss = await loadStyleCss()

  // The shadcn CLI can't write @font-face rules (it parses at-rule children as selectors),
  // so fonts ship as a hosted stylesheet the user imports once, ahead of Tailwind.
  const fontFaces = styleCss.fonts.map(
    (face) => `@font-face {\n${Object.entries(face).map(([k, v]) => `  ${k}: ${v};`).join("\n")}\n}`
  )
  await writeFile(path.join(outputDir, "fonts.css"), fontFaces.join("\n\n") + "\n", "utf8")
  const styleExtras = {
    css: styleCss.css,
    docs: `RuneScape style installed. Add the OSRS fonts as the FIRST line of your global CSS file (above @import "tailwindcss"):\n\n  @import url("${registryUrl}/fonts.css");`,
  }

  const styleOutputDir = path.join(outputDir, "styles")
  await mkdir(styleOutputDir, { recursive: true })

  for (const fileName of styleFiles) {
    const sourcePath = path.join(stylesDir, fileName)
    const targetPath = path.join(styleOutputDir, fileName)
    const json = await readJson(sourcePath)
    json.cssVars = {
      theme: { ...themeTokens(themes.classic), ...styleCss.fontVars },
      light: themes.classic,
      dark: themes.classic,
    }
    Object.assign(json, styleExtras)

    await writeFile(targetPath, JSON.stringify(json, null, 2) + "\n", "utf8")

    manifest.styles.push({
      name: json.name ?? fileName.replace(/\.json$/, ""),
      path: `/r/styles/${fileName}`,
    })
  }

  const themeOutputDir = path.join(outputDir, "themes")
  await mkdir(themeOutputDir, { recursive: true })
  manifest.themes = []

  for (const [name, vars] of Object.entries(themes)) {
    const item = {
      $schema: "https://ui.shadcn.com/schema/registry-item.json",
      name: `theme-${name}`,
      type: "registry:theme",
      title: name[0].toUpperCase() + name.slice(1),
      description: themeMeta[name] ?? `${name} theme`,
      categories: ["theme"],
      cssVars: { theme: themeTokens(vars), light: vars, dark: vars },
      docs: "RuneScapeCN theme installed. Components read --rs-* variables, so they restyle automatically.",
    }
    await writeFile(
      path.join(themeOutputDir, `${name}.json`),
      JSON.stringify(item, null, 2) + "\n",
      "utf8"
    )
    manifest.themes.push({ name: item.name, path: `/r/themes/${name}.json` })
  }

  const rootRegistryPath = path.join(registryDir, "registry.json")
  const rootRegistry = await readJson(rootRegistryPath)
  rootRegistry.cssVars = {
    theme: { ...themeTokens(themes.classic), ...styleCss.fontVars },
    light: themes.classic,
    dark: themes.classic,
  }
  Object.assign(rootRegistry, styleExtras)

  await writeFile(
    path.join(outputDir, "registry.json"),
    JSON.stringify(rootRegistry, null, 2) + "\n",
    "utf8"
  )

  await writeFile(
    path.join(outputDir, "index.json"),
    JSON.stringify(manifest, null, 2) + "\n",
    "utf8"
  )

  console.log(
    `Synced ${componentFiles.length} components, ${styleFiles.length} styles and ${manifest.themes.length} themes to public/r`
  )
}

main().catch((error) => {
  console.error("Failed to sync registry files", error)
  process.exitCode = 1
})
