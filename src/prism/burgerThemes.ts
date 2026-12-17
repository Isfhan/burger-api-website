import type { PrismTheme } from "prism-react-renderer";

/** Dark code theme: warm night palette (DESIGN.md section 3). */
export const burgerDark: PrismTheme = {
  plain: { color: "#ECECEF", backgroundColor: "#0c0c0e" },
  styles: [
    { types: ["comment", "prolog", "doctype", "cdata"], style: { color: "#7C7C86", fontStyle: "italic" } },
    { types: ["punctuation", "operator"], style: { color: "#A69C90" } },
    { types: ["keyword", "atrule", "important", "selector"], style: { color: "#FF8F66" } },
    { types: ["string", "char", "attr-value", "template-string", "regex", "inserted"], style: { color: "#A8D48A" } },
    { types: ["function", "method"], style: { color: "#FFC861" } },
    { types: ["class-name", "builtin", "maybe-class-name", "tag"], style: { color: "#7FD1C7" } },
    { types: ["number", "boolean", "constant", "symbol"], style: { color: "#F5A97F" } },
    { types: ["property", "attr-name", "property-access"], style: { color: "#E9D8BE" } },
    { types: ["variable", "parameter"], style: { color: "#ECE6DC" } },
    { types: ["deleted"], style: { color: "#FF7A70" } },
    { types: ["bold"], style: { fontWeight: "bold" } },
    { types: ["italic"], style: { fontStyle: "italic" } },
  ],
};

/** Light code theme: same hues, darkened for 4.5:1 on white. */
export const burgerLight: PrismTheme = {
  plain: { color: "#18181B", backgroundColor: "#FCFCFD" },
  styles: [
    { types: ["comment", "prolog", "doctype", "cdata"], style: { color: "#6B6B75", fontStyle: "italic" } },
    { types: ["punctuation", "operator"], style: { color: "#71717A" } },
    { types: ["keyword", "atrule", "important", "selector"], style: { color: "#B3410E" } },
    { types: ["string", "char", "attr-value", "template-string", "regex", "inserted"], style: { color: "#3B7A2A" } },
    { types: ["function", "method"], style: { color: "#8A5A00" } },
    { types: ["class-name", "builtin", "maybe-class-name", "tag"], style: { color: "#0F766E" } },
    { types: ["number", "boolean", "constant", "symbol"], style: { color: "#9A3412" } },
    { types: ["property", "attr-name", "property-access"], style: { color: "#3F3F46" } },
    { types: ["variable", "parameter"], style: { color: "#18181B" } },
    { types: ["deleted"], style: { color: "#C2352B" } },
    { types: ["bold"], style: { fontWeight: "bold" } },
    { types: ["italic"], style: { fontStyle: "italic" } },
  ],
};
