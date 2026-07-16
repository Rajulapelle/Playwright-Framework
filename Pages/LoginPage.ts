import{LOGIN_PAGE} from '../Locators/Loginlocators';
import { Page } from 'playwright';

export class LoginPage {
    constructor(private page: Page) {}
    async Login(username: string, password: string) {
        await this.page.fill(LOGIN_PAGE.UsernameInput, username);
        await this.page.fill(LOGIN_PAGE.PasswordInput, password);
        await this.page.click(LOGIN_PAGE.LoginButton);
    }

}