/** @typedef { import('prettier').Config PrettierConfig } */
/** @typedef { import('prettier-plugin-tailwindcss').PluginOptions PrettierPluginTailwindCSS } */

/** @type { PrettierConfig & PrettierPluginTailwindCSS } */
export default {
  endOfLine: 'auto',
  semi: false,
  singleQuote: true,
  trailingComma: 'es5',
  plugins: ['prettier-plugin-tailwindcss'],
}
