# Playwright Agent Demo

A hands-on reference for QA engineers and developers evaluating Playwright MCP, Playwright CLI, and Playwright Test Agents. The repository pairs agent prompts with browser evidence and generated test code so readers can inspect how an agent verified each result.

## Try the locator example

With Node.js 24 and npm installed, run these commands from the repository root:

```sh
npm ci
npx playwright install chromium
npm run test:demo -- --project=chromium
```

[The test](tests/agent-locators.spec.ts) reproduces the locator lesson from the SauceDemo experiments using a self-contained inventory page. It verifies visible `Products` text and a cart button identified by its accessible name. It runs without an AI account, API key, or live demo site. The [GitHub Actions workflow](.github/workflows/playwright.yml) checks TypeScript and runs this example on Chromium.

To run the full suite, install all configured browsers with `npx playwright install`, then run `npm test`. The starter tests in [tests/example.spec.ts](tests/example.spec.ts) require access to playwright.dev.

## Explore the experiments

| Experiment | What to inspect |
| --- | --- |
| TodoMVC via Playwright MCP | [Prompt](experiments/01-basic-navigation/mcp/prompt.md) and [final screenshot](experiments/01-basic-navigation/mcp/screenshots/final-state.png). |
| TodoMVC via Playwright CLI | [Prompt](experiments/01-basic-navigation/cli/prompt.md) and [final screenshot](experiments/01-basic-navigation/cli/screenshots/final-state.png). |
| SauceDemo with a generated test | [Test code, prompts, and execution result](https://github.com/pnhvuong/playwright-agent-demo/tree/experiments/01-default-agent-no-pom/experiments/01-default-agent-no-pom). |
| SauceDemo with generated page objects | [Test code, prompts, and execution result](https://github.com/pnhvuong/playwright-agent-demo/tree/experiments/02-explicit-pom/experiments/02-explicit-pom). |

In the two SauceDemo runs, the generated tests reached the inventory page and then failed on the same assumption about the `Products` heading. The execution records explain how to diagnose that failure. The local example shows locators that match the observed markup and accessibility roles.

## Set up agent tools

- [Playwright MCP](docs/mcp-overview.md) covers browser control through the Model Context Protocol.
- [Playwright CLI](docs/cli-overview.md) covers browser control from the terminal and use with agent skills.
- [Playwright Test Agents](docs/playwright-test-agents.md) covers the Planner, Generator, and Healer workflow.
- [MCP vs CLI](docs/mcp-vs-cli.md) outlines a method for comparing the two browser-control workflows.

If you repeat an experiment, include the tool version, prompt, expected behavior, and observed result in your issue or pull request.

## License

Original project material is available under the [ISC License](LICENSE). Upstream assets are covered by the [third-party notices](THIRD_PARTY_NOTICES.md).
