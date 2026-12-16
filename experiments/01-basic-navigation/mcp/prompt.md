# Experiment 01 – Basic Browser Navigation

## Tool

Playwright MCP

## Target Application

https://demo.playwright.dev/todomvc/

## Prompt

```text
Use Playwright MCP to perform the following browser automation scenario.

Target application:
https://demo.playwright.dev/todomvc/

Working directory:
The root directory of the current repository.

Requirements:

1. Navigate to the TodoMVC application.
2. Take an accessibility snapshot to inspect the initial page.
3. Take a screenshot of the initial browser state and save it to:
   experiments/01-basic-navigation/mcp/screenshots/initial-state.png
4. Identify the todo input field.
5. Add the following two todo items:
   - Buy groceries
   - Learn Playwright MCP
6. Mark the first todo item as completed.
7. Take another accessibility snapshot.
8. Verify the final state:
   - Both todo items exist.
   - "Buy groceries" is completed.
   - "Learn Playwright MCP" remains active.
9. Take a screenshot of the final browser state and save it to:
   experiments/01-basic-navigation/mcp/screenshots/final-state.png

Execution constraints:

- Use Playwright MCP tools directly.
- Do not use Playwright CLI.
- Do not generate a Playwright Test script.
- Do not generate standalone browser automation code.
- Do not assume an action succeeded without checking the resulting browser state.
- Save screenshots as actual image files in the specified repository paths.
- Do not only display screenshots in the chat.
- If the available MCP tools cannot save a screenshot to the specified path, report which screenshot is missing.

At the end, report:
1. The actions performed.
2. The verification results.
3. The MCP tools used during execution.
4. The screenshot file paths.
5. Any issues encountered.
```

## Evidence

- Initial state: `screenshots/initial-state.png`
- Final state: `screenshots/final-state.png`
