// Type declarations for ESLint plugins without official types
// Official @types packages used for: @eslint/js, @eslint/eslintrc, eslint-plugin-jsx-a11y, eslint-config-prettier
//
// Note: eslint-plugin-react-hooks v7+ ships with types, but we use v4.6.2 for compatibility with eslint-config-airbnb
// Note: eslint-plugin-cypress v5+ ships with types, but we use v3.6.0 for compatibility with ESLint v8

declare module 'eslint-plugin-react-hooks' {
  import type { ESLint, Linter } from 'eslint'

  const plugin: ESLint.Plugin & {
    configs: {
      recommended: {
        rules: Linter.RulesRecord
      }
    }
  }
  export default plugin
}

declare module 'eslint-plugin-cypress' {
  import type { ESLint, Linter } from 'eslint'

  const plugin: ESLint.Plugin & {
    configs: {
      recommended: {
        rules: Linter.RulesRecord
      }
    }
  }
  export default plugin
}
