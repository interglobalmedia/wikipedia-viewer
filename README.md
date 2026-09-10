# Wikipedia Viewer

## User Story

- I can search **Wikipedia** entries in a **search box** and see the resulting
  **Wikipedia** entries.

- I can click a button to see a _**random**_ **Wikipedia** entry.

This is a modern rebuild of the original
[Wikipedia Viewer](https://github.com/interglobalmedia/wikipedia-viewer/tree/0550b17eb62a489c83b73027131eec2a33b9b80b).
Same concept, refreshed tooling.

## What changed from the original

|                      | Original                                                       | Migration                                                                                                                                        |
| -------------------- | -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| Code Quality Tooling | ESLint 8, Prettier 2, Stylelint 14 (`.eslintrc.json`), Husky 7 | ESLint 10 flat config (`eslint.config.js`), Prettier 3, Stylelint 17, Husky 9. `validate` now gates on lint, stylelint, format check, and tests |
| Styles               | SCSS via node-sass (end-of-life)                               | SCSS via [Dart Sass](https://sass-lang.com/dart-sass/)                                                                                           |
| Deployment           | gh-pages npm package                                           | GitHub Actions workflow                                                                                                                          |
| Testing              | None                                                           | [Vitest](https://vitest.dev) + [Istanbul](https://istanbul.js.org) coverage                                                                      |

## Getting started

```shell
npm install
npm run dev
```

Then open the local URL Vite prints (usually http://localhost:5173).

## Build for production

```shell
npm run build
npm run preview   # preview the production build locally
```

## Deployment

A GitHub Actions workflow (.github/workflows/deploy.yml) builds the app and
deploys it to GitHub Pages automatically on every push to main. It can also be
triggered manually from the Actions tab → Deploy to GitHub Pages → Run workflow.

One-time setup, before the workflow can succeed: go to Settings → Pages in the
repo and set Source to GitHub Actions. This has to be done first. If the workflow runs before the Pages source is set, it'll fail since the github-pages deployment environment doesn't exist yet.

## Testing

This project uses Vitest for testing and Istanbul for code coverage. Tests
currently cover 100% of the code base.

## Run all tests (watch mode)

```shell
npm test
```

Vitest runs in watch mode by default. It re-runs affected tests automatically on file changes until you exit with Ctrl+C.

## Run a specific test file

```shell
npm test -- scrollStep.test.js
# or
npm test -- wikiViewerInit.js
```

## Run tests matching a name pattern

```shell
npm test -- -t "scrollStep"
# or
npm test -- -t "wikiViewerInit"
```

## Run coverage

```shell
npm run coverage
```

Coverage output is written to the coverage/ directory using the Istanbul
provider.

## Reporter options

Pass --reporter to control terminal output format:

| Reporter           | Description                                                                                       |
| ------------------ | ------------------------------------------------------------------------------------------------- |
| --reporter=verbose | Shows every individual test name and pass/fail status, useful for seeing exactly which tests ran |
| --reporter=dot     | Minimal output: one dot per passing test, x for failures. Good for large suites                   |
| --reporter=json    | Outputs results as JSON, useful for piping into other tools                                       |
| --reporter=junit   | XML format, common in CI pipelines that ingest JUnit reports (Jenkins, etc.)                       |

**Example:**

```shell
npm test -- --reporter=verbose
```

## Project Structure

This is the same folder and file layout you'd see browsing the repository on GitHub or opening it in a code editor, folders listed before files, alphabetically within each group:

```
.
├── .github/
│   └── workflows/
│       └── deploy.yml
├── .husky/
│   └── pre-commit
├── public/
│   └── favicon.ico
├── src/
│   ├── modules/
│   │   ├── scrollStep.js
│   │   ├── scrollStep.test.js
│   │   ├── wikiViewerInit.js
│   │   └── wikiViewerInit.test.js
│   ├── styles/
│   │   ├── base/
│   │   │   ├── _global.scss
│   │   │   └── _variables.scss
│   │   ├── modules/
│   │   │   ├── _footer.scss
│   │   │   ├── _random.scss
│   │   │   ├── _results.scss
│   │   │   ├── _scroll.scss
│   │   │   ├── _search.scss
│   │   │   └── _section.scss
│   │   └── styles.scss
│   └── index.js
├── .gitignore
├── .prettierignore
├── .prettierrc.json
├── .stylelintignore
├── .stylelintrc.json
├── eslint.config.js
├── index.html
├── package-lock.json
├── package.json
├── README.md
└── vite.config.js
```

If you run `tree -a -I 'node_modules|.git|.DS_Store|.vscode|.publish|coverage|output.txt|git-commit-messages.md|_'` from the command line, filtering out the same noise this diagram excludes but without `--dirsfirst`, it results in the following, with files and folders listed together alphabetically rather than folders-first:

```
.
├── .github
│   └── workflows
│       └── deploy.yml
├── .gitignore
├── .husky
│   └── pre-commit
├── .prettierignore
├── .prettierrc.json
├── .stylelintignore
├── .stylelintrc.json
├── eslint.config.js
├── index.html
├── package-lock.json
├── package.json
├── public
│   └── favicon.ico
├── README.md
├── src
│   ├── index.js
│   ├── modules
│   │   ├── scrollStep.js
│   │   ├── scrollStep.test.js
│   │   ├── wikiViewerInit.js
│   │   └── wikiViewerInit.test.js
│   └── styles
│       ├── base
│       │   ├── _global.scss
│       │   └── _variables.scss
│       ├── modules
│       │   ├── _footer.scss
│       │   ├── _random.scss
│       │   ├── _results.scss
│       │   ├── _scroll.scss
│       │   ├── _search.scss
│       │   └── _section.scss
│       └── styles.scss
└── vite.config.js

10 directories, 28 files
```

---

## Credits

Maria D. Campbell
