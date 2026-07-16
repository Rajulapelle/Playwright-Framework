import { test,expect } from "@playwright/test";
import { LoginPage } from "../Pages/LoginPage";
import { ProductsPageClass } from "../Pages/ProductsPage";
import { USERNAME, PASSWORD, baseURL } from "../Utils/envConfig";
import { LOGIN_PAGE } from "../Locators/Loginlocators";
import { ProductsPage } from "../Locators/ProductsPageLocators";
import { products } from "../test-data/products";
test.describe('saucedemo app', () => {
    let loginpage: LoginPage;
    let productspage: ProductsPageClass;
    test.beforeEach(async ({ page }) => {
        loginpage = new LoginPage(page);
        productspage = new ProductsPageClass(page);
        await page.goto(baseURL);
        await loginpage.Login(USERNAME, PASSWORD);
    });

    test('Logout', async ({ page }) => {
        await productspage.logout();
        await expect(page.locator(LOGIN_PAGE.LoginButton)).toBeVisible();
    })
    test('Open About',async({page})=>{
        await productspage.About();
        await expect(page.locator(ProductsPage.TryitFree)).toBeVisible();
        await page.goBack();
        await expect(page.locator(ProductsPage.SettingsButton)).toBeVisible();
    })
    test('Products Validation', async ({ page }) => {
        await productspage.productsValidation();
    })
    test('Add one product to Cart', async ({ page }) => {
        await productspage.addToCart();
        
    })   
    test('Add all products to Cart', async ({ page }) => {
      
        await productspage.addAllProductsToCart();
        
    })  
    test.only('Add specific products to Cart', async ({ page }) => {
        await productspage.addSpecificProductsToCart(products);
    })
})