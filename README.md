# Playwright Agent

A hands-on exploration of Playwright MCP and Playwright CLI for AI-powered browser automation.

## 1. Overview

This repository explores two approaches to AI-powered browser automation:

- **Playwright MCP:** Provides browser automation capabilities to AI agents through the Model Context Protocol (MCP).
- **Playwright CLI:** Provides command-line tools and agent skills for AI agents to control browsers.

The goal is to explore how both tools work with AI agents such as GitHub Copilot and evaluate their capabilities through practical browser automation scenarios.

## 2. Getting Started

### 2.1 Playwright MCP

- Configure the MCP server using the repository's `.mcp.json`.
- Enable the server in Visual Studio Code.
- Verify that GitHub Copilot can access the Playwright MCP tools.

See Playwright MCP Overview for setup and usage instructions.

### 2.2 Playwright CLI

- Install Playwright CLI.
- Install its agent skills.
- Verify that the CLI is available in the terminal.
- Try browser commands through GitHub Copilot Agent.

See Playwright CLI Overview for setup and usage instructions.

> **Note:** Playwright CLI is different from the Playwright Test CLI. This exploration focuses on browser control through Playwright CLI and does not use `@playwright/test` as its test runner.

### Official References

- [Playwright MCP](https://playwright.dev/docs/getting-started-mcp)
- [Playwright CLI](https://playwright.dev/docs/getting-started-cli)
- [Model Context Protocol](https://modelcontextprotocol.io/)
- [VS Code MCP Servers](https://code.visualstudio.com/docs/agent-customization/mcp-servers)

## 3. Documentation

| Document | Description |
| --- | --- |
| Playwright MCP Overview | MCP concepts, setup, and usage. |
| Playwright CLI Overview | CLI installation, commands, and agent skills. |
| Playwright Test Agents | Planner, Generator, Healer, and setup instructions. |
| MCP vs CLI | Evaluation approach and comparison criteria. |
