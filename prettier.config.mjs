import config from "ultracite/prettier";

// The Tailwind option needs a plugin that this repository does not use.
const { tailwindFunctions: _, ...shared } = config;

// The preset joins wrapped lines, which breaks the layout of GLOSSARY.md.
export default { ...shared, proseWrap: "preserve" };
