import{LoginPage} from '../Pages/LoginPage';
import { test, expect } from '@playwright/test';
import { USERNAME, PASSWORD, baseURL } from '../Utils/envConfig';

test('Login Page ',async ({page}) => {
const loginpage= new LoginPage(page);
await page.goto(baseURL);
await loginpage.Login(USERNAME, PASSWORD);
await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

})