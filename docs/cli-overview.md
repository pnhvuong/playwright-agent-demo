# Playwright CLI Overview

## 1. Overview

Playwright CLI is a command-line interface designed for AI coding agents to control web browsers.

It provides browser automation capabilities through CLI commands and installable agent skills.

Instead of exposing browser operations as MCP tools, Playwright CLI allows an AI agent to execute browser commands through the terminal.

The main purpose of Playwright CLI is to provide a simple and token-efficient way for coding agents to interact with web applications.

## 2. Key Concepts

### 2.1 Playwright CLI

Playwright CLI provides commands for common browser operations, including:

- Opening and navigating pages.

- Inspecting page content.

- Clicking and interacting with elements.

- Filling in forms.

- Capturing screenshots.

- Managing browser tabs.

- Managing browser sessions.

- Inspecting network requests.

- Recording traces and videos.

The CLI uses Playwright internally to perform browser operations.

### 2.2 AI Agent

The AI Agent interprets the user's request and decides which CLI commands to execute.

In this project, GitHub Copilot Agent uses the terminal to run Playwright CLI commands.

### 2.3 Agent Skills

Agent Skills provide instructions and reference information that help AI agents use Playwright CLI effectively.

They describe available commands, parameters, and recommended workflows.

Skills give the agent additional context without requiring it to load all command documentation into every interaction.

Playwright CLI can also be used without installing skills. In that case, the agent can discover available commands through `playwright-cli --help`.

### 2.4 Browser Session

Playwright CLI manages browser instances through sessions.

A session allows multiple CLI commands to interact with the same browser state.

For example, the agent can:

1. Open a browser.

2. Navigate to a page.

3. Enter data.

4. Inspect the page.

5. Continue interacting with the same page.

Named sessions can also be used to manage multiple browser instances.

## 3. Architecture

The following diagram illustrates how GitHub Copilot interacts with Playwright CLI.

```
User
 |
 v
GitHub Copilot Agent
 |
 v
Agent Skills
 |
 v
Terminal / Shell
 |
 | CLI Commands
 v
Playwright CLI
 |
 | Playwright
 v
Browser
 |
 v
Web Application
```

### Component Responsibilities

| Component | Responsibility |
| --- | --- |
| User | Provides instructions to the AI agent. |
| GitHub Copilot Agent | Understands the request and decides which commands to execute. |
| Agent Skills | Provides instructions and command references to the agent. |
| Terminal / Shell | Executes CLI commands. |
| Playwright CLI | Processes commands and controls browser operations. |
| Playwright | Performs browser automation. |
| Browser | Loads and interacts with the web application. |

Unlike MCP, this workflow does not require the agent to communicate with a separate MCP server for browser control.

The agent executes CLI commands through the terminal.

## 4. How It Works

Playwright CLI provides a command-based workflow.

A typical interaction follows these steps:

1. The user provides a browser automation request.

2. The AI agent identifies the required browser operations.

3. The agent reads the relevant Playwright CLI skills or command references.

4. The agent executes CLI commands through the terminal.

5. Playwright CLI performs the browser operations.

6. The CLI returns command output and page information.

7. The agent inspects the result and decides the next command.

### Example

User request:

```
Navigate to https://demo.playwright.dev/todomvc
and add "Buy groceries".
```

**Step 1 – Open the browser**

```
playwright-cli open https://demo.playwright.dev/todomvc/ --headed
```

**Step 2 – Inspect the page**

```
playwright-cli snapshot
```

The CLI returns a snapshot containing page information and element references.

**Step 3 – Enter a todo item**

```
playwright-cli type "Buy groceries"
playwright-cli press Enter
```

**Step 4 – Inspect the updated page**

```
playwright-cli snapshot
```

The agent checks whether the new todo item appears in the page.

**Step 5 – Capture a screenshot**

```
playwright-cli screenshot
```

Each command can return information about the current page state, allowing the agent to inspect the result before continuing.

## 5. Installation and Setup

### 5.1 Prerequisites

- Node.js 20 or newer.

- Visual Studio Code.

- GitHub Copilot with Agent mode.

- Terminal access.

### 5.2 Install Playwright CLI

Install Playwright CLI globally:

```
npm install -g @playwright/cli@latest
```

Verify the installation:

```
playwright-cli --help
```

Alternatively, install it as a local development dependency:

```
npm install -D @playwright/cli@latest
```

Then use:

```
npx playwright-cli --help
```

### 5.3 Initialize the Workspace

Run:

```
playwright-cli install
```

This initializes the CLI workspace and prepares its runtime directory.

The browser is downloaded automatically on first use. To install a browser explicitly, use:

```
playwright-cli install-browser
```

### 5.4 Install Agent Skills

Run:

```
playwright-cli install --skills
```

This installs the Playwright CLI skill files into the workspace so supported coding agents can discover and use them.

The exact installation location depends on the selected skill layout.

### 5.5 Verify the Setup

Check the CLI:

```
playwright-cli --help
```

Then open a browser:

```
playwright-cli open https://demo.playwright.dev/todomvc/ --headed
```

Inspect the page:

```
playwright-cli snapshot
```

If the browser opens and the CLI returns page information, the basic setup is working.

## 6. Core Commands

The following commands cover common browser automation operations.

### 6.1 Browser Navigation

| Command | Purpose |
| --- | --- |
| `playwright-cli open <url>` | Open a browser and optionally navigate to a URL. |
| `playwright-cli goto <url>` | Navigate to a URL. |
| `playwright-cli go-back` | Navigate back. |
| `playwright-cli go-forward` | Navigate forward. |
| `playwright-cli reload` | Reload the current page. |
| `playwright-cli close` | Close the current browser page. |

### 6.2 Page Inspection

| Command | Purpose |
| --- | --- |
| `playwright-cli snapshot` | Capture the current accessibility snapshot. |
| `playwright-cli snapshot --filename=<file>` | Save a snapshot to a file. |
| `playwright-cli screenshot` | Capture a screenshot of the current page. |
| `playwright-cli screenshot --filename=<file>` | Save a screenshot to a specific file. |

### 6.3 Element Interaction

| Command | Purpose |
| --- | --- |
| `playwright-cli click <ref>` | Click an element. |
| `playwright-cli type <text>` | Type text into the focused editable element. |
| `playwright-cli fill <ref> <text>` | Fill an editable element. |
| `playwright-cli check <ref>` | Check a checkbox or radio button. |
| `playwright-cli uncheck <ref>` | Uncheck a checkbox. |
| `playwright-cli select <ref> <value>` | Select a dropdown option. |
| `playwright-cli hover <ref>` | Hover over an element. |
| `playwright-cli press <key>` | Press a keyboard key. |
| `playwright-cli drag <startRef> <endRef>` | Drag and drop between elements. |

### 6.4 Browser Tabs

| Command | Purpose |
| --- | --- |
| `playwright-cli tab-list` | List browser tabs. |
| `playwright-cli tab-new [url]` | Open a new tab. |
| `playwright-cli tab-select <index>` | Select a tab. |
| `playwright-cli tab-close [index]` | Close a tab. |

### 6.5 Browser Sessions

| Command | Purpose |
| --- | --- |
| `playwright-cli list` | List active sessions. |
| `playwright-cli close-all` | Close all browser sessions. |
| `playwright-cli kill-all` | Forcefully stop browser processes. |

Playwright CLI also supports named sessions to manage multiple browser instances.

### 6.6 Debugging and Monitoring

Additional commands support:

- Inspecting browser console messages.

- Inspecting network requests.

- Saving and restoring browser storage state.

- Running Playwright code snippets.

- Recording execution traces.

- Recording browser videos.

- Monitoring browser sessions through the CLI dashboard.

Refer to the official CLI documentation for the complete command reference.

## 7. Element Identification

Playwright CLI supports multiple ways to target page elements.

### 7.1 Element References

The CLI snapshot provides element references that can be used in subsequent commands.

Example:

```
- textbox "What needs to be done?" [ref=e5]
- button "Add" [ref=e8]
```

The agent can use these references:

```
playwright-cli fill e5 "Buy groceries"
playwright-cli click e8
```

The agent should inspect the latest snapshot before using element references.

### 7.2 CSS Selectors

The CLI also supports CSS selectors.

Example:

```
playwright-cli click "#submit-button"
```

### 7.3 Role Selectors

Role selectors can be used to target elements by their accessible role and name.

Example:

```
playwright-cli click "role=button[name=Submit]"
```

These options allow the agent to choose an appropriate targeting strategy based on the available page information.

## 8. Important Considerations

- Playwright CLI is designed for AI coding agents and command-based browser automation.

- Agent Skills provide additional instructions but are not mandatory for CLI usage.

- Browser commands should be based on the latest page state.

- Element references may change after navigation or page updates.

- Browser session state is preserved between commands within the same session.

- By default, browser profile data is held in memory and is lost when the browser closes. Use persistent sessions when disk persistence is required.

- Always inspect the resulting page state when verification is required.

- Do not assume that a successful CLI command means the expected application behavior occurred.

## 9. Playwright CLI vs Playwright Test CLI

These are different tools with different purposes.

| Tool | Purpose |
| --- | --- |
| Playwright CLI (`@playwright/cli`) | Allows AI coding agents to control browsers through CLI commands and skills. |
| Playwright Test CLI | Runs and manages automated tests using the Playwright Test framework. |

This repository focuses on browser control through Playwright CLI.

It does not use `@playwright/test` as the test runner for the initial CLI exploration.

Playwright Test Agents are documented separately in [Playwright Test Agents](playwright-test-agents.md).

## 10. Official References

- [Playwright CLI – Getting Started](https://playwright.dev/docs/getting-started-cli)

- [Playwright CLI – Installation](https://playwright.dev/agent-cli/installation)

- [Playwright CLI – Skills](https://playwright.dev/agent-cli/skills)

- [Playwright CLI – Snapshots](https://playwright.dev/agent-cli/snapshots)

- [Playwright CLI – Browser Automation](https://playwright.dev/agent-cli/browser-automation)