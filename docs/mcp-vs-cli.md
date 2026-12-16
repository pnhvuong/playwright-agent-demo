# Playwright MCP vs Playwright CLI

## 1. Overview

This document defines the evaluation approach for comparing Playwright MCP and Playwright CLI in AI-powered browser automation.

Both tools allow AI agents to interact with web applications, but they use different integration approaches.

- **Playwright MCP:** Exposes browser automation capabilities through MCP tools.

- **Playwright CLI:** Allows AI agents to control browsers through command-line commands and agent skills.

The purpose of this comparison is to understand their differences, evaluate their practical capabilities, and identify suitable use cases.

No tool is considered better before the experiments are completed.

## 2. Technical Comparison

### 2.1 Architecture

| Area | Playwright MCP | Playwright CLI |
| --- | --- | --- |
| Integration | Model Context Protocol | Command-line interface |
| Agent interaction | AI agent calls MCP tools | AI agent executes CLI commands |
| Communication | MCP client-server communication | Terminal / shell execution |
| Browser control | Playwright MCP Server | Playwright CLI |
| Agent guidance | MCP tool descriptions and responses | Agent Skills and CLI help |
| Browser interaction | Structured tool requests | Command-based operations |

### 2.2 Element Identification

Both approaches can use accessibility snapshots to understand page content and identify elements.

| Area | Playwright MCP | Playwright CLI |
| --- | --- | --- |
| Page inspection | Accessibility snapshots | CLI snapshots |
| Element references | Snapshot references | Snapshot references |
| CSS selectors | Supported | Supported |
| Role-based targeting | Supported through tool inputs | Supported through CLI selectors |
| Visual inspection | Screenshots and optional vision tools | Screenshots and optional visual workflows |

The experiments should investigate how effectively the AI agent identifies and interacts with elements using each approach.

### 2.3 Agent Integration

| Area | Playwright MCP | Playwright CLI |
| --- | --- | --- |
| Agent integration | MCP server configuration | CLI availability and agent skills |
| Tool discovery | MCP tools exposed by the server | CLI help and installed skills |
| Browser actions | Tool calls | Shell commands |
| Configuration | MCP client configuration | CLI and workspace configuration |

### 2.4 Context Usage

The two approaches expose browser capabilities differently.

**Playwright MCP:**

- Provides tool descriptions and input schemas through MCP.

- Returns structured tool responses and page snapshots.

- The agent uses tool calls to perform browser operations.

**Playwright CLI:**

- Provides concise command-line operations.

- Uses agent skills to provide command instructions.

- Returns command output and page information.

Playwright documentation describes CLI as a token-efficient approach for coding agents. However, actual context usage should be measured during comparable experiments rather than assumed.

### 2.5 Browser Sessions

Both approaches support browser interaction across multiple actions.

The comparison should investigate:

- How browser sessions are created and managed.

- Whether browser state is preserved between actions.

- How authentication state is handled.

- How multiple tabs or browser instances are managed.

- How sessions behave when the agent starts a new task.

Session persistence depends on the configuration and workflow being used.

## 3. Evaluation Criteria

Evaluate both approaches using the following criteria.

| Evaluation Area | What to Investigate |
| --- | --- |
| Setup Complexity | How easy is each tool to install and configure? |
| Agent Integration | How easily can GitHub Copilot discover and use the browser automation capabilities? |
| Browser Interaction | How effectively can the agent perform browser operations? |
| Element Identification | How accurately can the agent identify and target page elements? |
| Context Usage | How much context or token usage is required to complete a workflow? |
| Execution Time | How long does the agent take to complete a workflow? |
| Debugging | How easy is it to investigate failed actions and unexpected results? |
| Reliability | Can the agent complete the same scenario consistently? |
| Session Management | How effectively can the agent maintain and manage browser state? |

## 4. Experiment Strategy

### 4.1 Use Comparable Scenarios

Both tools should execute the same browser automation scenarios whenever possible.

For each experiment:

- Use the same target application.

- Use the same test data.

- Use equivalent user instructions.

- Apply the same expected results.

- Use the same browser and browser configuration.

- Keep the execution environment as consistent as possible.

### 4.2 Use Equivalent Prompts

Use the same prompt for both approaches whenever possible.

The prompt should describe the required outcome rather than prescribe implementation-specific commands.

This allows each agent to determine how to perform the task using its available browser automation interface.

Save the exact prompts used in each experiment.

### 4.3 Repeat Executions

A single successful execution is not sufficient to evaluate reliability.

Repeat comparable scenarios under the same conditions and record:

- Successful executions.

- Failed executions.

- Unexpected behavior.

- Recovery attempts.

- Differences between executions.

The number of repetitions should be recorded for each experiment.

### 4.4 Record Execution Evidence

Each experiment should retain relevant evidence:

- Exact prompt.

- Execution notes.

- Screenshots.

- Errors and unexpected results.

- Verification results.

- Execution time and context usage, when available.

Do not report an action as successful unless the resulting browser state has been inspected.

## 5. Measurement Guidelines

### 5.1 Setup Complexity

Record:

- Installation steps.

- Configuration changes.

- Required dependencies.

- Agent integration steps.

- Setup issues.

### 5.2 Context Usage

Record available context or token usage for each execution.

When exact token usage is unavailable, record observable indicators such as:

- Number of tool calls or CLI commands.

- Number of snapshots returned.

- Approximate size of tool outputs.

- Additional agent interactions required.

Do not treat command count or output size as exact token usage.

### 5.3 Execution Time

Measure the time from the start of the browser automation task until the expected result has been verified.

Record:

- Total execution time.

- Number of browser operations.

- Time spent recovering from failures.

Use the same timing approach for both tools.

### 5.4 Debugging

Record:

- How failures are reported.

- Whether the agent can inspect the current page state.

- How easily the cause of failure can be identified.

- Whether the agent can recover without restarting the workflow.

- Whether additional manual investigation is required.

### 5.5 Reliability

Record whether the agent:

- Completes the requested actions.

- Produces the expected application state.

- Correctly verifies the result.

- Handles unexpected behavior.

- Repeats the scenario consistently.

A command completing without an error does not automatically mean the browser workflow succeeded.

## 6. Comparison Workflow

The following workflow should be used for each comparable experiment.

```
Select Experiment
       |
       v
Prepare Application
       |
       v
Run with Playwright MCP
       |
       v
Record Results and Evidence
       |
       v
Reset Application State
       |
       v
Run with Playwright CLI
       |
       v
Record Results and Evidence
       |
       v
Compare Observations
       |
       v
Update Findings
```

Reset the application state between executions when the scenario changes application data.

The order of execution should also be recorded because environment conditions may affect the results.

## 7. Result Recording

Record experiment-specific observations under each experiment directory.

Example:

```
experiments/
└── 01-basic-browser-interaction/
    ├── README.md
    ├── prompt.md
    ├── notes.md
    └── screenshots/
        ├── mcp-initial-state.png
        ├── mcp-final-state.png
        ├── cli-initial-state.png
        └── cli-final-state.png
```

Use `findings/comparison.md` to consolidate the results across experiments.

Suggested comparison table:

| Evaluation Area | Playwright MCP | Playwright CLI | Observations |
| --- | --- | --- | --- |
| Setup Complexity | To be evaluated | To be evaluated |  |
| Agent Integration | To be evaluated | To be evaluated |  |
| Browser Interaction | To be evaluated | To be evaluated |  |
| Element Identification | To be evaluated | To be evaluated |  |
| Context Usage | To be measured | To be measured |  |
| Execution Time | To be measured | To be measured |  |
| Debugging | To be evaluated | To be evaluated |  |
| Reliability | To be measured | To be measured |  |
| Session Management | To be evaluated | To be evaluated |  |

## 8. Evaluation Principles

To keep the comparison fair and useful:

 1. Use equivalent scenarios and prompts whenever possible.

 2. Keep the target application and test data consistent.

 3. Use the same browser and browser configuration.

 4. Record the actual commands or tool interactions.

 5. Verify the resulting application state.

 6. Record failures and recovery attempts.

 7. Separate documented capabilities from observed behavior.

 8. Avoid conclusions based on a single execution.

 9. Do not assume that fewer commands always mean better performance.

10. Draw conclusions only after collecting sufficient evidence.

## 9. Findings

The final comparison and conclusions should be documented in:

```
findings/comparison.md
```

The findings should cover:

- Key technical differences.

- Practical execution observations.

- Strengths and limitations.

- Measured context usage and execution time.

- Reliability across repeated executions.

- Suitable use cases for each approach.

- Overall conclusions based on the collected evidence.

## 10. Official References

- [Playwright MCP](https://playwright.dev/docs/getting-started-mcp)

- [Playwright MCP Capabilities](https://playwright.dev/mcp/capabilities)

- [Playwright CLI](https://playwright.dev/docs/getting-started-cli)

- [Playwright CLI Skills](https://playwright.dev/agent-cli/skills)