Use Playwright CLI to execute Experiment 01 – Basic Browser Interaction.

Target application: https://demo.playwright.dev/todomvc/

Requirements:

 1. Use `playwright-cli` commands to control the browser.
 2. Run the browser in headed mode so I can observe the interactions.
 3. Navigate to the TodoMVC application.
 4. Inspect the initial page state using a snapshot.
 5. Add two todo items:
    - Buy groceries
    - Learn Playwright CLI
 6. Mark "Buy groceries" as completed.
 7. Inspect the updated page state using a new snapshot.
 8. Verify the following:
    - Both todo items are displayed.
    - "Buy groceries" is completed.
    - "Learn Playwright CLI" is still active.
 9. Capture screenshots of:
    - The initial state.
    - The final state after completing the first todo.
10. Save the screenshots under: `experiments/01-basic-navigation/cli/screenshots/`

Execution rules:

- Use Playwright CLI only. Do not use Playwright MCP tools.
- Do not create Playwright Test scripts or use `@playwright/test`.
- Do not guess element references. Inspect the latest snapshot before interacting with elements.
- Use the actual CLI commands and follow the output after each interaction.
- If an action fails, inspect the current page state and explain the issue before retrying.
- Do not claim that a verification passed unless you have inspected the resulting page state.
- Do not modify the experiment documentation yet.

At the end, report:

- Commands used.
- Steps completed.
- Verification results.
- Any errors or unexpected behavior.
- Screenshots created.
- Any observations about the CLI workflow.
