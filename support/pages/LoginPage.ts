import { Page } from '@playwright/test';

export class LoginPage {
    constructor(private page: Page) { }

    // Mapeamento de elementos (Dica: prefira data-testids)
    private emailInput = '#email';
    private passwordInput = '#password';
    private loginButton = 'button[type="submit"]';

    // Ações
    async abrir() {
        await this.page.goto('/login');
    }

    async logar(email: string, pass: string) {
        await this.page.fill(this.emailInput, email);
        await this.page.fill(this.passwordInput, pass);
        await this.page.click(this.loginButton);
    }
}