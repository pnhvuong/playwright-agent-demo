Read the test plan in `specs/saucedemo-login.plan.md`.

Inspect the existing project structure, Playwright configuration, package scripts, and any existing test files before generating the test.

Based on the test plan and the available project context:

1. Generate a Playwright test that verifies a successful login on SauceDemo.

2. Use the Page Object Model (POM) design pattern.

3. Separate page-specific locators and UI interactions from the test scenario.

4. Keep the test focused on the scenario and its business-level assertions.

5. Follow the existing project setup and conventions where applicable.

6. Use appropriate Playwright locators and assertions.

7. Keep the implementation readable and maintainable.

8. Do not introduce unnecessary dependencies or configuration changes.

Save the generated test and any supporting Page Object files under:

`experiments/02-explicit-pom/generated/`

Do not modify unrelated project files.

Do not execute the test or modify the generated code after its initial creation.

After generating the code, explain:

- Which project files you inspected.

- What POM structure you chose and why.

- How responsibilities are separated between the test and Page Object.

- Which locators and assertions you used.

- Any assumptions or limitations.