# Playwright Test Agents

## 1. Overview

Playwright Test Agents are AI agent definitions provided by Playwright to support the process of creating and maintaining Playwright tests.

Playwright provides three agents:

- **Planner:** Explores the application and creates a Markdown test plan.

- **Generator:** Converts the test plan into executable Playwright Test files.

- **Healer:** Executes failing tests and attempts to repair them.

These agents can work independently or together as a workflow.

Unlike Playwright MCP and Playwright CLI, which focus on browser control, Playwright Test Agents focus on the test creation and maintenance process.

## 2. Agents

### 2.1 Planner

The Planner explores the application and identifies relevant test scenarios.

**Input:**

- A request describing the scenarios or user flows to explore.

- A seed test to initialize the application environment.

- An optional Product Requirements Document (PRD).

**Output:**

- A Markdown test plan saved under `specs/`.

The test plan describes scenarios, execution steps, test data, and expected results.

### 2.2 Generator

The Generator converts a Markdown test plan into executable Playwright Test scripts.

**Input:**

- A Markdown test plan from `specs/`.

**Output:**

- Playwright Test files saved under `tests/`.

The Generator interacts with the application to validate locators and assertions while generating the tests.

### 2.3 Healer

The Healer helps investigate and repair failing Playwright tests.

**Input:**

- A failing test or test failure to investigate.

**Process:**

1. Replays the failing test steps.

2. Inspects the current application state.

3. Identifies possible causes of failure.

4. Suggests and applies test fixes.

5. Re-runs the test to verify the changes.

**Output:**

- A repaired and passing test, or a skipped test when the agent determines that the application functionality may be broken.

## 3. Setup

### 3.1 Prerequisites

- Node.js and npm.

- Playwright installed in the project.

- A configured Playwright Test project.

- Visual Studio Code with GitHub Copilot.

- VS Code version 1.105 or later for the agentic experience.

### 3.2 Initialize Agents

Run the following command from the project root:

```
npx playwright init-agents --loop=vscode
```

This command generates the agent definitions and supporting configuration files for the VS Code agentic workflow.

The command should be run again when upgrading Playwright to regenerate the agent definitions and pick up updated instructions and tools.

### 3.3 Generated Files

The initialization command generates files similar to the following:

```
project/
├── .github/
│   └── agents/
│       ├── playwright-test-planner.agent.md
│       ├── playwright-test-generator.agent.md
│       └── playwright-test-healer.agent.md
│
├── .vscode/
│   └── mcp.json
│
├── .github/
│   └── workflows/
│       └── copilot-setup-steps.yml
│
├── specs/
│   └── README.md
│
└── tests/
    └── seed.spec.ts
```

**Generated file responsibilities:**

| File / Directory | Purpose |
| --- | --- |
| `.github/agents/` | Agent definitions for Planner, Generator, and Healer. |
| `.vscode/mcp.json` | MCP server configuration used by the Playwright Test Agents. |
| `.github/workflows/copilot-setup-steps.yml` | GitHub Copilot coding agent setup workflow. |
| `specs/` | Directory for Markdown test plans. |
| `tests/seed.spec.ts` | Seed test for initializing the application environment. |

The generated files may vary depending on the Playwright version and initialization options.

## 4. MCP Configuration

The initialization command generates an MCP configuration for Playwright Test Agents.

Example:

```
{
  "mcpServers": {
    "playwright-test": {
      "type": "stdio",
      "command": "npx",
      "args": [
        "playwright",
        "run-test-mcp-server"
      ],
      "tools": ["*"]
    }
  }
}
```

This configuration exposes the Playwright Test MCP server to the AI agent.

**Important:** This is different from the standalone Playwright MCP server (`@playwright/mcp`).

| MCP Server | Purpose |
| --- | --- |
| `@playwright/mcp` | Browser automation through MCP. |
| `playwright-test` | Playwright Test tools used by Playwright Test Agents. |

For GitHub Copilot coding agent, the initialization output also provides a reminder to configure the MCP server under GitHub Settings → Copilot → Coding agent → MCP configuration.

## 5. Workflow

The three agents can be used sequentially to create and maintain Playwright tests.

```
Application
    |
    v
  Planner
    |
    v
Markdown Test Plan
    |
    v
 Generator
    |
    v
Playwright Test Files
    |
    v
 Execute Tests
    |
    v
 Test Failures?
    |
    +---- No ----> Tests Passed
    |
    +---- Yes ---> Healer
                      |
                      v
                Repair & Re-run
```

### Step 1: Plan test scenarios

Ask the Planner to explore the application and create a test plan.

Example prompt:

```
Explore the TodoMVC application and create a test plan
for adding, completing, and deleting todo items.

Use the existing seed test to initialize the application.
Save the plan under specs/todo-management.md.
```

### Step 2: Generate tests

Ask the Generator to convert the test plan into Playwright Test scripts.

Example prompt:

```
Generate Playwright tests based on
specs/todo-management.md.

Use the existing seed test and project fixtures.
Save the generated tests under tests/.
```

### Step 3: Execute and heal tests

Run the generated tests.

If any tests fail, ask the Healer to investigate and repair them.

Example prompt:

```
Run the failing Playwright test and investigate the failure.

Fix the test if the issue is related to locators,
assertions, waits, or test implementation.

Re-run the test to verify the fix.
```

## 6. Important Considerations

- Review generated test plans before generating test scripts.

- Review generated test code before using it in a real test suite.

- A passing test does not always mean the application behavior is correct.

- The Healer may modify tests to make them pass. Review every change to ensure that the original test intent is preserved.

- Keep seed tests stable because they provide the initial environment for the agents.

- Regenerate agent definitions when upgrading Playwright.

## 7. Official References

- [Playwright Test Agents](https://playwright.dev/docs/test-agents)

- [Playwright Release Notes](https://playwright.dev/docs/release-notes)