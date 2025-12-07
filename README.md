# Backend Template – TypeScript + Express + ESLint 9 + Prettier

A fully configured **production-grade Node.js backend template**, featuring:

- **TypeScript (strict mode)**
- **Express.js**
- **ESLint v9 Flat Config**
- **Prettier**
- **Import sorting** (`eslint-plugin-simple-import-sort`)
- **Husky + lint-staged** (pre-commit automation)
- **VS Code configuration**
- **Concurrently + Nodemon** for hot reload
- One command to **lint + fix + format**: `npm run fix:all`

---

## Tech Stack

| Category       | Tools                                     |
| -------------- | ----------------------------------------- |
| Runtime        | Node.js, Express                          |
| Language       | TypeScript                                |
| Linting        | ESLint 9, @typescript-eslint              |
| Formatting     | Prettier, eslint-plugin-prettier          |
| Import Sorting | simple-import-sort, eslint-plugin-import  |
| Dev Tools      | Nodemon, Concurrently, Husky, lint-staged |
| Editor         | VS Code configuration                     |

---

## Project Structure

```
root/
    src/
        index.ts
    dist/
        index.js
    node_modules/
    .husky/
    .vscode/
    eslint.config.mjs
    tsconfig.json
    .prettierrc.json
    .prettierignore
    package.json
    README.md
```

---

## Getting Started

### 1. Clone the repo

```
git clone <your-repo-url> backend-app
cd backend-app
```

```
npm install
```

##### If starting from scratch:

```
mkdir my-backend-app
cd my-backend-app
```

```
npm init -y
```

---

## Install Dependencies

### Runtime

```
npm install express dotenv
```

### Dev Dependencies

```
npm install -D typescript @types/node @types/express \
eslint @typescript-eslint/parser @typescript-eslint/eslint-plugin \
eslint-plugin-import eslint-plugin-simple-import-sort \
eslint-plugin-prettier eslint-import-resolver-typescript \
prettier globals concurrently nodemon husky lint-staged
```

---

## NPM Scripts

Change the `main` and `type (optional)` in package.json

```
{
  "main": "dist/index.js",
  "type": "module"
}
```

Add these scripts to `package.json`:

```jsonc
{
  "scripts": {
    "build": "tsc",
    "start": "nodemon dist/index.js",
    "watch": "tsc -w",
    "dev": "concurrently --kill-others \"npm run watch\" \"npm run start\"",
    "lint": "eslint \"src/**/*.ts\"",
    "fix:lint": "eslint \"src/**/*.ts\" --fix",
    "format": "prettier --check \"src/**/*.ts\"",
    "fix:format": "prettier --write \"src/**/*.ts\"",
    "fix:all": "npm run fix:lint && npm run fix:format",
  },
}
```

## TypeScript Configuration

Run

```
tsc --init
```

Update `tsconfig.json`:

```json
{
  "compilerOptions": {
    "rootDir": "./src",
    "outDir": "./dist",
    "module": "nodenext",
    "target": "esnext",
    "types": ["node"],
    "sourceMap": true,
    "declaration": true,
    "declarationMap": true,
    "noUncheckedIndexedAccess": true,
    "exactOptionalPropertyTypes": true,
    "strict": true,
    "verbatimModuleSyntax": true,
    "isolatedModules": true,
    "noUncheckedSideEffectImports": true,
    "moduleDetection": "force",
    "skipLibCheck": true
  },
  "include": ["src/**/*.ts"],
  "exclude": ["dist", "node_modules"]
}
```

---

## Git Ignore Setup

Create `.gitignore`:

```
touch .gitignore
```

Update `.gitignore`:

```
node_modules/
dist/
*.env
.DS_Store
*.log
```

---

## Example Express Server

Create `src/index.ts` in the project root:

```
mkdir src
```

```
cd src
```

```
touch index.ts
```

```
cd ..
```

Update `src/index.ts` :

```ts
import 'dotenv/config';
import express, { type Request, type Response } from 'express';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get('/', (req: Request, res: Response) => {
  res.send('API is running 🚀');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
```

---

## ESLint v9 Flat Config

Create `eslint.config.mjs` in the root directory:

```
touch eslint.config.mjs
```

Update `eslint.config.mjs` :

```js
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import globals from 'globals';
import tsParser from '@typescript-eslint/parser';
import tsPlugin from '@typescript-eslint/eslint-plugin';
import importPlugin from 'eslint-plugin-import';
import simpleImportSort from 'eslint-plugin-simple-import-sort';
import prettierPlugin from 'eslint-plugin-prettier';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default [
  // 1) Ignore build + deps
  {
    ignores: ['dist', 'node_modules'],
  },

  // 2) Main config for TypeScript source files
  {
    files: ['**/*.ts'],
    languageOptions: {
      parser: tsParser,
      parserOptions: {
        project: ['./tsconfig.json'],
        tsconfigRootDir: __dirname,
        sourceType: 'module',
        ecmaVersion: 'latest',
      },
      globals: {
        ...globals.node,
      },
    },
    plugins: {
      '@typescript-eslint': tsPlugin,
      import: importPlugin,
      'simple-import-sort': simpleImportSort,
      prettier: prettierPlugin,
    },
    settings: {
      'import/resolver': {
        typescript: {
          project: ['./tsconfig.json'],
        },
        node: {
          extensions: ['.js', '.ts', '.d.ts'],
        },
      },
    },
    rules: {
      // ---------- Core cleanliness ----------
      'no-console': process.env.NODE_ENV === 'production' ? 'warn' : 'off',
      'no-debugger': process.env.NODE_ENV === 'production' ? 'error' : 'warn',

      // You wanted these as \"warn\"
      'no-var': 'warn',
      'prefer-const': [
        'warn',
        {
          destructuring: 'all',
        },
      ],
      'prefer-arrow-callback': 'warn',

      // ---------- TypeScript rules ----------
      '@typescript-eslint/no-unused-vars': [
        'warn',
        {
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
          ignoreRestSiblings: true,
        },
      ],
      '@typescript-eslint/explicit-function-return-type': 'off',
      '@typescript-eslint/consistent-type-imports': [
        'warn',
        {
          prefer: 'type-imports',
          disallowTypeAnnotations: false,
        },
      ],
      '@typescript-eslint/no-misused-promises': [
        'error',
        {
          checksVoidReturn: {
            attributes: false, // allows async Express handlers
          },
        },
      ],

      // ---------- Import rules ----------
      'import/order': 'off', // use simple-import-sort instead
      'import/no-unresolved': 'error',
      'import/no-duplicates': 'error',
      'import/newline-after-import': 'warn',

      // ---------- Import sorting ----------
      'simple-import-sort/imports': [
        'warn',
        {
          groups: [
            // 1. Node builtins
            ['^node:', '^(fs|path|http|https|crypto|os|stream|events)(/|$)'],
            // 2. Packages
            ['^react', '^@?\\w'],
            // 3. Internal aliases (if you add TS paths later)
            ['^@src(/.*|$)', '^@app(/.*|$)', '^@.*'],
            // 4. Parent imports
            ['^\\.\\.(?!/?$)', '^\\.\\./?$'],
            // 5. Same-folder imports
            ['^\\./(?=.*/)(?!/?$)', '^\\.(?!/?$)', '^\\./?$'],
            // 6. Styles (if any)
            ['^.+\\.s?css$'],
          ],
        },
      ],
      'simple-import-sort/exports': 'warn',

      // ---------- Style rules (align with Prettier) ----------
      // Semicolons required
      semi: ['error', 'always'],

      // 2-space indentation
      indent: [
        'error',
        2,
        {
          SwitchCase: 1,
        },
      ],

      'space-before-blocks': ['error', 'always'],
      'keyword-spacing': [
        'error',
        {
          before: true,
          after: true,
        },
      ],
      'space-infix-ops': 'error',

      // ---------- Prettier integration ----------
      'prettier/prettier': [
        'warn',
        {
          semi: true,
          singleQuote: true,
          tabWidth: 2,
          trailingComma: 'all',
          printWidth: 100,
        },
      ],
    },
  },

  // 3) Test files override (optional)
  {
    files: ['**/*.test.ts', '**/*.spec.ts'],
    rules: {
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/no-unsafe-assignment': 'off',
      '@typescript-eslint/no-unsafe-member-access': 'off',
    },
  },
];
```

---

## Prettier Setup

Create `.prettierrc.json`:

```
touch .prettierrc.json
```

Update `.prettierrc.json`:

```json
{
  "semi": true,
  "singleQuote": true,
  "tabWidth": 2,
  "trailingComma": "all",
  "printWidth": 100
}
```

Create `.prettierignore`:

```
touch .prettierignore
```

Update `.prettierignore`:

```
dist
node_modules
*.env
.DS_Store
*.log
```

---

## Optional : Husky + lint-staged (Automatic Pre-commit Checks)

Initialize Husky:

```
npx husky init
```

Add to `package.json` at the end:

```json
{
  "lint-staged": {
    "src/**/*.{ts,tsx}": ["eslint --fix", "prettier --write"]
  }
}
```

Update `.husky/pre-commit`:

```sh
#!/usr/bin/env sh
npx lint-staged
```

Make it executable (mac command):

```
chmod +x .husky/pre-commit
```

Now, whenever you run:

`git commit -m "feat: something"
`

Husky will:

- Run ESLint (with --fix) on staged TS files

- Run Prettier on them

- Only allow the commit if everything passes

---

## Optional: Add commit message linting (recommended)

If you'd like commit conventions (e.g., Conventional Commits):

```
npm install -D @commitlint/config-conventional @commitlint/cli
```

Create `commitlint.config.cjs`:

```
touch commitlint.config.cjs
```

Update `commitlint.config.cjs`:

```
/** @type {import('@commitlint/types').UserConfig} */
module.exports = {
  extends: ['@commitlint/config-conventional'],
  rules: {
    // disable default ones so only our message shows
    'type-empty': [0, 'never'],
    'subject-empty': [0, 'never'],

    'custom-format-help': [2, 'always'],
  },
  plugins: [
    {
      rules: {
        'custom-format-help': (parsed) => {
          const { header, type, subject } = parsed;

          // If either type or subject is missing, show our custom help
          if (!type || !subject) {
            const msgLines = [
              '❌ Invalid commit message format!',
              '',
              `  Current: ${header || '<empty>'}`,
              '',
              '  Expected format:',
              '    <type>: <subject>',
              '',
              '  Examples:',
              '    feat: add login API',
              '    fix: handle null pointer in user service',
              '    docs: add express + ts setup guide',
              '',
              '  Allowed types (default conventional):',
              '    feat, fix, docs, style, refactor, test, chore, perf, ci, build',
              '',
            ];

            return [false, msgLines.join('\n')];
          }

          return [true, ''];
        },
      },
    },
  ],
};

```

Run

```
echo "npx --no -- commitlint --edit \$1" > .husky/commit-msg
```

##### Now normal commit message will show errors :

❌❌❌

```
git commit -m "A guide to setup express with ts production ready"
```

✅✅✅

```
git commit -m "docs: add guide to setup express with ts production ready"
```

This enforces commit message rules such as:

- `feat: ...`

- `fix: ...`

- `chore: ...`

##### Commit Examples:

- `feat: add JWT auth middleware`

- `fix: handle invalid request body`

- `docs: add express + TS production guide`

- `chore: setup eslint and prettier`

Allowed types (default conventional):
`feat, fix, docs, style, refactor, test, chore, perf, ci, build`

With Husky + lint-staged, your project will always maintain clean, consistent, auto-formatted code without needing to remember to run fix commands manually.

---

## Optional : VS Code Recommended Settings

If you use VS Code, you can integrate ESLint + Prettier so that most fixes happen automatically while you code.

Create `.vscode/settings.json` in the project root:

```
mkdir .vscode
```
```
cd .vscode
```
```
touch settings.json
```
```
cd ..
```

Update `.vscode/settings.json`:

```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "eslint.validate": ["typescript", "javascript"],
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": "explicit"
  }
}
```

What this does

- `editor.formatOnSave` + `defaultFormatter` → Prettier formats your files whenever you save.

- `eslint.validate` → Tells VS Code to run ESLint on JS/TS files.

- `codeActionsOnSave.source.fixAll.eslint` → Enables a one-click/command option to apply all ESLint fixes (including import sorting) on save when explicitly invoked.

If you want ESLint to run automatically on every save without explicit action, you can change:

```
"editor.codeActionsOnSave": {
  "source.fixAll.eslint": true
}
```

But using `"explicit"` avoids unexpected heavy fixes on large projects and keeps you in control.

---

## ✅ Final Checklist

- [ ] `npm install`
- [ ] Create `src/index.ts`
- [ ] Create `tsconfig.json`
- [ ] Create `eslint.config.mjs`
- [ ] Add Prettier config
- [ ] Add Husky + lint-staged
- [ ] Run `npm run dev`
- [ ] Run `npm run fix:all`

---

### Script Usage

| Task                            | Command              |
| ------------------------------- | -------------------- |
| Dev mode (TS watch + Nodemon)   | `npm run dev`        |
| Build TypeScript                | `npm run build`      |
| Start server                    | `npm start`          |
| ESLint check                    | `npm run lint`       |
| ESLint fix                      | `npm run fix:lint`   |
| Prettier check                  | `npm run format`     |
| Prettier write                  | `npm run fix:format` |
| **Fix all (ESLint + Prettier)** | `npm run fix:all`    |

---

With this setup:

- Prettier handles formatting (indentation, semicolons, quotes, etc.).

- ESLint handles code quality + import sorting.

- npm run fix:all can still be used to clean everything from the CLI.
