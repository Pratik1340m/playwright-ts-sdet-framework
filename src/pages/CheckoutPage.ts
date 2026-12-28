import { Locator, Page, expect } from '@playwright/test';
import { CustomerInfo } from '../data/testData';

export class CheckoutPage {
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly postalCodeInput: Locator;
  readonly continueButton: Locator;
  readonly finishButton: Locator;
  readonly subtotalLabel: Locator;
  readonly completeHeader: Locator;
  readonly errorBanner: Locator;

  constructor(private readonly page: Page) {
    this.firstNameInput = page.locator('[data-test="firstName"]');
    this.lastNameInput = page.locator('[data-test="lastName"]');
    this.postalCodeInput = page.locator('[data-test="postalCode"]');
    this.continueButton = page.locator('[data-test="continue"]');
    this.finishButton = page.locator('[data-test="finish"]');
    this.subtotalLabel = page.locator('[data-test="subtotal-label"]');
    this.completeHeader = page.locator('[data-test="complete-header"]');
    this.errorBanner = page.locator('[data-test="error"]');
  }

  async fillCustomerInfo(customer: CustomerInfo): Promise<void> {
    await this.firstNameInput.fill(customer.firstName);
    await this.lastNameInput.fill(customer.lastName);
    await this.postalCodeInput.fill(customer.postalCode);
  }

  async continueToOverview(): Promise<void> {
    await this.continueButton.click();
  }

  async getDisplayedSubtotal(): Promise<number> {
    const text = (await this.subtotalLabel.textContent()) ?? '';
    const match = text.match(/\$([\d.]+)/);
    return match ? Number(match[1]) : NaN;
  }

  async finishOrder(): Promise<void> {
    await this.finishButton.click();
    await expect(this.page).toHaveURL(/checkout-complete\.html/);
  }

  async expectOrderConfirmed(): Promise<void> {
    await expect(this.completeHeader).toHaveText('Thank you for your order!');
  }

  async expectErrorMessage(expectedText: string): Promise<void> {
    await expect(this.errorBanner).toBeVisible();
    await expect(this.errorBanner).toContainText(expectedText);
  }
}
