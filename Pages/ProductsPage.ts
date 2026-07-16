import { ProductsPage } from "../Locators/ProductsPageLocators";
import { Page } from "playwright";

export class ProductsPageClass {
  constructor(private page: Page) {}
 async logout() {
    await this.page.click(ProductsPage.SettingsButton);
    await this.page.click(ProductsPage.LogoutButton);
  }
  async About() {
    await this.page.click(ProductsPage.SettingsButton);
    await this.page.click(ProductsPage.AboutButton);
  }
  async productsValidation() {
    const productNames = await this.page.locator(ProductsPage.productNames).allInnerTexts();
    const productDescriptions = await this.page.locator(ProductsPage.productDescriptions).allInnerTexts();
    const productPrices = await this.page.locator(ProductsPage.productPrices).allInnerTexts();
    const buttoncount = await this.page.locator(ProductsPage.AddToCartButton).count();
    console.log("Product Names:", productNames.length);
    console.log("Product Descriptions:", productDescriptions.length);
    console.log("Product Prices:", productPrices.length);
    console.log("Add to Cart Button Count:", buttoncount);
    if (productNames.length === 0)
      throw new Error("No product names found on the page.");
    if (productNames.length !== productDescriptions.length || productNames.length !== productPrices.length || productNames.length !== buttoncount) {
      throw new Error("Mismatch in product details. Some products may be missing descriptions, prices, or add to cart buttons.");
    }
      
  } 
  async addToCart() {
    await this.page.locator(ProductsPage.AddToCartButton).first().click();
  }
  async addAllProductsToCart() {
    const buttons =this.page.locator(ProductsPage.AddToCartButton);
    console.log("Total Add to Cart Buttons:", await buttons.count());
    for (let i = 0; i < await buttons.count(); i++) {
      await buttons.nth(i).click();
      await this.page.waitForTimeout(3000);
    }
  }
async addSpecificProductsToCart(productNames: string[]) {
    const products = await this.page.locator(ProductsPage.productNames)
    for (let i = 0; i < await products.count(); i++) {
      const productName = await products.nth(i).innerText();
      console.log(`Checking product: ${productName}`);
      for (const name of productNames) {
        if (productName=== name) {
          await this.page.locator(ProductsPage.AddToCartButton).nth(i).click();
          await this.page.waitForTimeout(3000);
          break;
        }
    
}
}
}
}