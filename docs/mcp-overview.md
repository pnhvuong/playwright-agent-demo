# Playwright MCP Overview

## 1. Overview

Playwright MCP is a browser automation server that allows AI agents to interact with web applications through the Model Context Protocol (MCP).

It uses Playwright to control a browser and exposes browser automation capabilities as MCP tools.

An AI agent can use these tools to:

- Navigate to web pages.

- Inspect page content.

- Interact with page elements.

- Fill in forms.

- Capture screenshots.

- Verify application states.

- Inspect browser activity.

The main purpose of Playwright MCP is to make browser automation capabilities available to AI agents through a standardized tool interface.

## 2. Key Concepts

### 2.1 Model Context Protocol (MCP)

The Model Context Protocol is an open protocol that allows AI applications to communicate with external tools and services.

Instead of implementing a separate integration for every tool, an AI application can connect to MCP servers that expose standardized capabilities.

In this exploration, MCP provides the communication layer between GitHub Copilot and Playwright.

### 2.2 MCP Host

The MCP Host is the AI application that provides the environment for using MCP servers.

In this project, Visual Studio Code with GitHub Copilot acts as the MCP Host.

The host manages the AI agent and provides access to configured MCP servers.

### 2.3 MCP Client

The MCP Client manages communication between the MCP Host and an MCP Server.

It sends tool requests and receives tool responses through the MCP protocol.

The MCP Client is typically integrated into the host application.

### 2.4 MCP Server

An MCP Server exposes tools and capabilities that an AI agent can use.

In this project, the Playwright MCP Server exposes browser automation tools.

The server receives tool requests, executes browser operations through Playwright, and returns the results.

### 2.5 AI Agent

The AI Agent interprets the user's request, decides which tools to use, and determines the next action based on the returned results.

For example, when asked to add a todo item, the agent can:

1. Navigate to the application.

2. Inspect the page.

3. Identify the input field.

4. Enter the todo item.

5. Verify the updated page state.

## 3. Architecture

The following diagram illustrates the interaction between GitHub Copilot and Playwright MCP.

```
User
 |
 v
GitHub Copilot Agent
(MCP Host)
 |
 v
MCP Client
 |
 | MCP Protocol
 v
Playwright MCP Server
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
| GitHub Copilot Agent | Understands the request and decides which actions to perform. |
| MCP Host / Client | Manages MCP server connections and tool communication. |
| Playwright MCP Server | Exposes browser automation tools and executes requests. |
| Playwright | Controls browser operations. |
| Browser | Loads and interacts with the web application. |

The AI agent does not directly control the browser. It requests browser operations through MCP tools exposed by the server.

## 4. How It Works

Playwright MCP uses structured accessibility snapshots to help the AI agent understand the current page.

A typical interaction follows this workflow:

1. The user provides a browser automation request.

2. The AI agent selects an appropriate MCP tool.

3. The MCP Client sends the tool request to the Playwright MCP Server.

4. The server performs the browser operation.

5. The server returns the result to the AI agent.

6. The agent inspects the result and decides the next action.

### Example

User request:

```
Navigate to https://demo.playwright.dev/todomvc
and add "Buy groceries".
```

The agent may perform the following operations:

**Step 1 – Navigate**

```
browser_navigate
```

**Step 2 – Inspect the page**

```
browser_snapshot
```

Example snapshot:

```
- heading "todos" [level=1]
- textbox "What needs to be done?" [ref=e5]
```

**Step 3 – Enter a todo item**

```
browser_type
```

The agent uses the element reference from the snapshot to interact with the input field.

**Step 4 – Inspect the updated page**

```
browser_snapshot
```

The agent checks whether the new todo item appears in the list.

This is an iterative process: the agent observes the current page state, performs an action, and uses the returned result to determine what to do next.

## 5. Accessibility Snapshots and Screenshots

Playwright MCP supports both accessibility snapshots and screenshots, but they serve different purposes.

### 5.1 Accessibility Snapshot

An accessibility snapshot represents the page structure as structured text.

It contains information such as:

- Element roles.

- Accessible names.

- Text content.

- Element references.

- Relevant element states.

Example:

```
- heading "todos" [level=1]
- textbox "What needs to be done?" [ref=e5]
- checkbox "Toggle Todo" [ref=e10]
- text: "Buy groceries"
```

The AI agent uses this information to understand the page and identify elements for interaction.

### 5.2 Screenshot

A screenshot captures the visual appearance of the page.

It is useful for:

- Visual inspection.

- Checking layout and styling.

- Understanding visual elements.

- Capturing execution evidence.

A screenshot and an accessibility snapshot are not interchangeable.

The snapshot provides structured page information, while the screenshot provides a visual representation.

## 6. Capabilities

Playwright MCP provides browser automation tools grouped into capabilities.

The available tools depend on the enabled capabilities and server configuration.

### Core Browser Automation

Common operations include:

| Operation | Example Tool |
| --- | --- |
| Navigate | `browser_navigate` |
| Navigate back | `browser_navigate_back` |
| Inspect page | `browser_snapshot` |
| Click element | `browser_click` |
| Type text | `browser_type` |
| Fill forms | `browser_fill_form` |
| Select options | `browser_select_option` |
| Press keyboard keys | `browser_press_key` |
| Capture screenshot | `browser_take_screenshot` |
| Manage tabs | `browser_tabs` |
| Handle dialogs | `browser_handle_dialog` |
| Wait for content | `browser_wait_for` |

### Additional Capabilities

Playwright MCP can expose additional tool groups:

| Capability | Purpose |
| --- | --- |
| `testing` | Assertions and locator generation. |
| `storage` | Manage cookies and browser storage. |
| `network` | Inspect and mock network requests. |
| `vision` | Coordinate-based mouse interactions. |
| `devtools` | Tracing, video recording, and debugging. |
| `pdf` | Export pages as PDF. |

Only core tools are enabled by default. Additional capabilities can be enabled through server configuration.

Keeping the enabled tool set focused can reduce the amount of tool information exposed to the AI agent.

## 7. Setup

### 7.1 Prerequisites

- Node.js 20 or newer.

- Visual Studio Code.

- GitHub Copilot with MCP support.

### 7.2 Configure Playwright MCP

Add the Playwright MCP server to the MCP configuration supported by your client.

Example server configuration:

```
{
  "mcpServers": {
    "playwright": {
      "command": "npx",
      "args": [
        "@playwright/mcp@latest"
      ]
    }
  }
}
```

For Visual Studio Code, refer to its MCP server documentation for the supported workspace configuration location.

If the project also uses Playwright Test Agents, keep the `playwright-test` server configuration separate from the standalone `playwright` server configuration.

### 7.3 Verify the Connection

After configuring the server:

1. Open the project in Visual Studio Code.

2. Start or reload the MCP server if necessary.

3. Open GitHub Copilot Chat in Agent mode.

4. Check that the Playwright MCP tools are available.

5. Send a simple browser automation request.

Example:

```
Navigate to https://demo.playwright.dev/todomvc
and inspect the page.
```

The agent should use Playwright MCP tools to interact with the browser.

## 8. Important Considerations

- The AI agent decides which MCP tools to call based on the user's request and the available tool descriptions.

- Element references should come from the latest page snapshot.

- A screenshot should not be treated as a replacement for an accessibility snapshot.

- Available tools depend on enabled capabilities and the installed MCP version.

- Browser actions should be followed by state inspection when verification is required.

- Do not assume an action succeeded without checking the resulting page state.

## 9. Official References

- [Playwright MCP – Getting Started](https://playwright.dev/docs/getting-started-mcp)

- [Playwright MCP – Introduction](https://playwright.dev/mcp/introduction)

- [Playwright MCP – Capabilities](https://playwright.dev/mcp/capabilities)

- [Playwright MCP – Snapshots](https://playwright.dev/mcp/snapshots)

- [Model Context Protocol](https://modelcontextprotocol.io/)

- [VS Code MCP Servers](https://code.visualstudio.com/docs/agent-customization/mcp-servers)