#!/usr/bin/env node
/**
 * Liste les textes français absents du catalogue anglais (app/i18n/en.json).
 * Usage : npm run i18n:check            → liste des manques (code de sortie 1 s'il y en a)
 *         npm run i18n:check -- --json  → même liste, au format JSON
 */
import { readFileSync, readdirSync, statSync } from "node:fs";
import { createRequire } from "node:module";
import { join, relative } from "node:path";

const ROOT = new URL("..", import.meta.url).pathname;
const require = createRequire(join(ROOT, "package.json"));
const { parse } = require("@vue/compiler-sfc");
const ts = require("typescript");

const TEXT_PROPS = new Set(["alt", "aria-label", "caption", "description", "detail", "eyebrow", "heading", "hint", "label", "lead", "messages", "no-data-text", "placeholder", "subtitle", "text", "title"]);
const TECHNICAL_KEYS = new Set(["@context", "@id", "@type", "icon", "href", "to", "src", "url", "rel", "type", "variant", "color", "key", "id", "as", "class", "name_key", "code", "slug", "og", "image", "logo", "sameAs", "telephone", "email", "mapsUrl", "reviewUrl", "method", "location", "format", "property", "crossorigin", "linkedin", "photo"]);
const SKIP_CALLS = new Set(["import", "require", "console.warn", "console.error", "console.log", "useCookie", "useState", "useFetch", "defineStore", "startsWith", "endsWith", "includes", "replace", "split", "querySelector", "querySelectorAll", "addEventListener", "removeEventListener", "matchMedia", "getElementById", "setAttribute", "classList.add", "classList.remove", "toLocaleString", "toLocaleDateString", "format", "useRuntimeConfig", "createError", "defineNuxtRouteMiddleware", "useRequestHeaders", "emits", "emit", "defineEmits"]);

const normalize = (text) => text.replace(/[   ]/g, " ").replace(/'/g, "’").replace(/\s+/g, " ").trim();
const looksFrench = (text) => {
  const value = normalize(text);
  if (value.length < 2 || !/\p{L}{2}/u.test(value)) return false;
  if (/^(mdi-|https?:|\/|\.|#|--|@|\$|_|tel:|data:|[a-z]+[-_:][a-z-_:]+$)/.test(value)) return false;
  if (/[{};=<>]|=>|\bfunction\b|\bvar\(|rgba?\(|\.(webp|png|jpg|svg|pdf|mp4|css|js|ts)\b/.test(value) && !/\s\p{L}{3,}\s/u.test(value)) return false;
  if (/^[a-z0-9_-]+$/.test(value)) return false;
  if (/^[A-Z0-9_]+$/.test(value)) return false;
  return /\s/.test(value) || /[À-ÿ]/.test(value) || /^[A-ZÀ-Ý][a-zà-ÿ’-]{2,}$/.test(value);
};

const files = [];
const scan = (dir) => {
  for (const entry of readdirSync(dir)) {
    const path = join(dir, entry);
    if (statSync(path).isDirectory()) scan(path);
    else if (/\.(vue|ts)$/.test(entry) && !/\.d\.ts$/.test(entry)) files.push(path);
  }
};
["app", "api/composables", "shared"].forEach((dir) => scan(join(ROOT, dir)));

const found = new Map();
const add = (text, file) => {
  const key = normalize(text);
  if (!looksFrench(key)) return;
  if (!found.has(key)) found.set(key, new Set());
  found.get(key).add(relative(ROOT, file));
};

const walkTemplate = (node, file) => {
  if (node.type === 1) {
    if (["script", "style", "svg", "code", "pre"].includes(node.tag)) return;
    for (const prop of node.props) {
      if (prop.type === 6 && prop.value && TEXT_PROPS.has(prop.name)) add(prop.value.content, file);
      if (prop.type === 7 && prop.exp?.content) scanCode(prop.exp.content, file);
    }
  }
  if (node.type === 2) add(node.content, file);
  if (node.type === 5 && node.content?.content) scanCode(node.content.content, file);
  node.children?.forEach((child) => walkTemplate(child, file));
};

const calleeName = (node) => node.expression.getText?.().split(".").slice(-1)[0];

function scanCode(code, file) {
  const source = ts.createSourceFile("x.ts", code, ts.ScriptTarget.Latest, true);
  const visit = (node) => {
    if (ts.isImportDeclaration(node) || ts.isExportDeclaration(node) || ts.isTypeNode(node)) return;
    if (ts.isCallExpression(node)) {
      const name = calleeName(node);
      if (SKIP_CALLS.has(name)) return;
    }
    if (ts.isPropertyAssignment(node)) {
      const key = node.name.getText().replace(/["']/g, "");
      if (TECHNICAL_KEYS.has(key)) return;
    }
    if (ts.isStringLiteralLike(node) && !ts.isTemplateExpression(node)) {
      if (!(ts.isPropertyAssignment(node.parent) && node.parent.name === node) && !ts.isElementAccessExpression(node.parent)) add(node.text, file);
      return;
    }
    if (ts.isTemplateExpression(node)) {
      let index = 0;
      let text = node.head.text;
      for (const span of node.templateSpans) {
        text += `{${index++}}${span.literal.text}`;
        visit(span.expression);
      }
      if (text.replace(/\{\d\}/g, "").trim().length > 1) add(text, file);
      return;
    }
    ts.forEachChild(node, visit);
  };
  visit(source);
}

for (const file of files) {
  const content = readFileSync(file, "utf8");
  if (file.endsWith(".vue")) {
    const { descriptor } = parse(content, { filename: file });
    if (descriptor.template?.ast) walkTemplate(descriptor.template.ast, file);
    if (descriptor.scriptSetup) scanCode(descriptor.scriptSetup.content, file);
    if (descriptor.script) scanCode(descriptor.script.content, file);
  } else if (!file.endsWith("translate.ts") && !file.endsWith("mdi-icons.ts") && !file.endsWith("plugins/translations.ts") && !file.endsWith("utils/locale.ts")) {
    scanCode(content, file);
  }
}

const catalog = JSON.parse(readFileSync(join(ROOT, "app/i18n/en.json"), "utf8"));
const known = new Set([...Object.keys(catalog.exact), ...catalog.patterns.map(([fr]) => fr), ...(catalog.ignored ?? [])].map(normalize));
const missing = [...found.entries()].filter(([text]) => !known.has(text)).map(([text, where]) => ({ text, files: [...where] }));

if (process.argv.includes("--json")) {
  console.log(JSON.stringify(missing, null, 1));
} else {
  missing.forEach(({ text, files: where }) => console.log(`${where[0]}\t${text}`));
  console.error(`${missing.length} texte(s) sans traduction sur ${found.size}`);
}
process.exitCode = missing.length ? 1 : 0;
