/**
 * Transformation des templates Vue à la compilation : les textes passent par $tr() et les liens
 * internes par $lp(), sans répéter ces appels dans chaque composant.
 * Elle agit sur la racine, avant que Vue ne préfixe les expressions.
 */
const ROOT = 0;
const ELEMENT = 1;
const TEXT = 2;
const SIMPLE_EXPRESSION = 4;
const INTERPOLATION = 5;
const ATTRIBUTE = 6;
const DIRECTIVE = 7;

// Attributs et props qui portent un texte affiché
const TEXT_PROPS = new Set([
  "alt", "aria-label", "caption", "description", "detail", "error-messages", "errorMessages", "eyebrow", "heading",
  "hint", "label", "lead", "messages", "no-data-text", "noDataText", "placeholder", "subtitle", "text", "title",
]);
const LINK_PROPS = new Set(["to", "href"]);
const SKIPPED_TAGS = new Set(["script", "style", "svg", "code", "pre"]);
const HAS_WORD = /\p{L}{2}/u;

const expression = (content, loc) => ({ type: SIMPLE_EXPRESSION, loc, content, isStatic: false, constType: 0 });

const wrapDirective = (prop, fn) => {
  if (prop.exp?.type === SIMPLE_EXPRESSION && prop.exp.content.trim()) {
    prop.exp.content = `${fn}(${prop.exp.content})`;
    // Force Vue à relire l'expression modifiée
    prop.exp.ast = undefined;
  }
};

const bindAttribute = (prop, fn) => ({
  type: DIRECTIVE,
  name: "bind",
  rawName: `:${prop.name}`,
  exp: expression(`${fn}(${JSON.stringify(prop.value.content)})`, prop.loc),
  arg: { type: SIMPLE_EXPRESSION, loc: prop.nameLoc ?? prop.loc, content: prop.name, isStatic: true, constType: 3 },
  modifiers: [],
  loc: prop.loc,
});

const transformProp = (prop) => {
  if (prop.type === ATTRIBUTE && prop.value) {
    if (TEXT_PROPS.has(prop.name) && HAS_WORD.test(prop.value.content)) {
      return bindAttribute(prop, "$tr");
    }

    if (LINK_PROPS.has(prop.name) && prop.value.content.startsWith("/")) {
      return bindAttribute(prop, "$lp");
    }

    return prop;
  }

  if (prop.type === DIRECTIVE) {
    if (prop.name === "html" || prop.name === "text") {
      wrapDirective(prop, "$tr");
    } else if (prop.name === "bind" && prop.arg?.isStatic) {
      if (TEXT_PROPS.has(prop.arg.content)) {
        wrapDirective(prop, "$tr");
      } else if (LINK_PROPS.has(prop.arg.content)) {
        wrapDirective(prop, "$lp");
      }
    }
  }

  return prop;
};

const walk = (node) => {
  if (node.type === ELEMENT) {
    // Le rendu serveur recompile certains slots à partir d'une copie déjà traitée
    // data-no-i18n : contenu saisi par une personne (avis, adresse), jamais traduit
    if (node.i18nDone || SKIPPED_TAGS.has(node.tag) || node.props.some((prop) => prop.name === "pre" || prop.name === "data-no-i18n")) {
      return;
    }

    node.i18nDone = true;
    node.props.forEach((prop, index) => {
      node.props[index] = transformProp(prop);
    });
  }

  if (!node.children) {
    return;
  }

  // Modification sur place : le compilateur SSR garde une référence vers ces tableaux
  node.children.forEach((child, index) => {
    if (child.type === TEXT && HAS_WORD.test(child.content)) {
      node.children[index] = {
        type: INTERPOLATION,
        loc: child.loc,
        i18nDone: true,
        content: expression(`$tr(${JSON.stringify(child.content)})`, child.loc),
      };

      return;
    }

    if (child.type === INTERPOLATION && !child.i18nDone && child.content?.type === SIMPLE_EXPRESSION) {
      child.i18nDone = true;
      child.content.content = `$tr(${child.content.content})`;
      child.content.ast = undefined;
    }

    walk(child);
  });
};

export const i18nTemplateTransform = (node) => {
  if (node.type === ROOT) {
    walk(node);
  }
};
