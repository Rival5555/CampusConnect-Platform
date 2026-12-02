import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'

const jsxImportUsage = {
  rules: {
    'no-unused-jsx-imports': {
      meta: {
        type: 'problem',
        docs: { description: 'Report unused capitalized imports, including JSX components' },
        schema: [],
        messages: { unused: "'{{name}}' is imported but never used." },
      },
      create(context) {
        const imports = new Map()
        const references = new Set()
        const markJsxNameUsed = (name) => {
          if (name.type === 'JSXIdentifier') {
            references.add(name.name)
          } else if (name.type === 'JSXMemberExpression') {
            markJsxNameUsed(name.object)
          }
        }

        return {
          ImportDeclaration(node) {
            for (const specifier of node.specifiers) {
              if (/^[A-Z]/.test(specifier.local.name)) {
                imports.set(specifier.local.name, specifier.local)
              }
            }
          },
          Identifier(node) {
            if (node.parent?.type.startsWith('Import')) return
            references.add(node.name)
          },
          JSXOpeningElement(node) {
            markJsxNameUsed(node.name)
          },
          'Program:exit'() {
            for (const [name, node] of imports) {
              if (!references.has(name)) {
                context.report({ node, messageId: 'unused', data: { name } })
              }
            }
          },
        }
      },
    },
  },
}

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{js,jsx}'],
    extends: [
      js.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    plugins: {
      local: jsxImportUsage,
    },
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
      parserOptions: {
        ecmaVersion: 'latest',
        ecmaFeatures: { jsx: true },
        sourceType: 'module',
      },
    },
    rules: {
      'no-unused-vars': ['error', { varsIgnorePattern: '^[A-Z][a-zA-Z0-9]*$' }],
      'local/no-unused-jsx-imports': 'error',
    },
  },
])
