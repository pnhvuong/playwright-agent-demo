import { type Locator, type Page } from '@playwright/test';

export class InventoryPage {
  readonly heading: Locator;

  constructor(page: Page) {
    this.heading = page.getByRole('heading', { name: 'Products' });
  }
}
