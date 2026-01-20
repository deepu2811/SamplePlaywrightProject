import { Page, expect } from '@playwright/test';

export class ParabankPage {
     page: Page;

    // Locators
     registerLink = () => this.page.getByRole('link', { name: 'Register' });
     firstNameField = '[id="customer.firstName"]';
     lastNameField = '[id="customer.lastName"]';
     addressField = '[id="customer.address.street"]';
     cityField = '[id="customer.address.city"]';
     stateField = '[id="customer.address.state"]';
     zipCodeField = '[id="customer.address.zipCode"]';
     phoneNumberField = '[id="customer.phoneNumber"]';
     ssnField = '[id="customer.ssn"]';
     usernameField = '[id="customer.username"]';
     passwordField = '[id="customer.password"]';
     repeatedPasswordField = '[id="repeatedPassword"]';
     registerButton = () => this.page.getByRole('button', { name: 'Register' });
     loginButton = () => this.page.getByRole('button', { name: 'Log In' });
     loginUsernameField = '[name="username"]';
     loginPasswordField = '[name="password"]';
     welcomeHeading = 'h1';
     accountSummaryText = '[id="rightPanel"] p';
     successMessage = 'text=Your account was created successfully. You are now logged in.';

    constructor(page: Page) {
        this.page = page;
    }

    /**
     * Navigate to the Parabank home page
     * @param baseUrl - The base URL of the application
     */
    async navigateToHome(baseUrl: string): Promise<void> {
        await this.page.goto(`https://parabank.parasoft.com/parabank/index.htm`);
    }

    /**
     * Click on the Register link
     */
    async clickRegisterLink(): Promise<void> {
        await this.registerLink().click();
    }

    /**
     * Fill in the registration form with user details
     * @param userData - Object containing all user registration details
     */
    async fillRegistrationForm(userData: {
        firstname: string;
        lastname: string;
        address: string;
        city: string;
        state: string;
        zipCode: string;
        phoneNumber: string;
        ssn: string;
        username: string;
        password: string;
    }): Promise<void> {
        await this.page.locator(this.firstNameField).fill(userData.firstname);
        await this.page.locator(this.lastNameField).fill(userData.lastname);
        await this.page.locator(this.addressField).fill(userData.address);
        await this.page.locator(this.cityField).fill(userData.city);
        await this.page.locator(this.stateField).fill(userData.state);
        await this.page.locator(this.zipCodeField).fill(userData.zipCode);
        await this.page.locator(this.phoneNumberField).fill(userData.phoneNumber);
        await this.page.locator(this.ssnField).fill(userData.ssn);
        await this.page.locator(this.usernameField).fill(userData.username);
        await this.page.locator(this.passwordField).fill(userData.password);
        await this.page.locator(this.repeatedPasswordField).fill(userData.password);
    }

    /**
     * Click the Register button to submit the form
     */
    async clickRegisterButton(): Promise<void> {
        await this.registerButton().click();
    }

    /**
     * Register a new user with provided details
     * @param userData - Object containing all user registration details
     */
    async registerUser(userData: {
        firstname: string;
        lastname: string;
        address: string;
        city: string;
        state: string;
        zipCode: string;
        phoneNumber: string;
        ssn: string;
        username: string;
        password: string;
    }): Promise<void> {
        await this.fillRegistrationForm(userData);
        await this.clickRegisterButton();
    }

    /**
     * Verify successful registration message is displayed
     */
    async verifyRegistrationSuccess(): Promise<void> {
        await expect(this.page.locator(this.successMessage)).toBeVisible();
    }

    /**
     * Verify the welcome heading and account summary text after registration
     * @param username - The registered username
     * @param expectedSummary - The expected account summary text
     */
    async verifyAccountCreatedSuccessfully(username: string, expectedSummary: string): Promise<void> {
        await this.page.waitForTimeout(3000);
        const expectedWelcomeText = `Welcome ${username}`;
        await expect(this.page.locator(this.welcomeHeading)).toHaveText(expectedWelcomeText);
        await expect(this.page.locator(this.accountSummaryText)).toHaveText(expectedSummary);
    }

    /**
     * Verify the URL contains the expected path
     * @param expectedUrl - The expected URL path
     */
    async verifyUrlContains(expectedUrl: string): Promise<void> {
        expect(this.page.url()).toContain(expectedUrl);
    }

    /**
     * Fill in login form
     * @param username - Username for login
     * @param password - Password for login
     */
    async fillLoginForm(username: string, password: string): Promise<void> {
        await this.page.locator(this.loginUsernameField).fill(username);
        await this.page.locator(this.loginPasswordField).fill(password);
    }

    /**
     * Click the Login button
     */
    async clickLoginButton(): Promise<void> {
        await this.loginButton().click();
    }

    /**
     * Login with provided credentials
     * @param username - Username for login
     * @param password - Password for login
     */
    async login(username: string, password: string): Promise<void> {
        await this.fillLoginForm(username, password);
        await this.clickLoginButton();
    }

    /**
     * Verify user is logged in successfully
     * @param username - The logged-in username
     */
    async verifyLoginSuccess(username: string): Promise<void> {
        const expectedWelcomeText = `Welcome ${username}`;
        await expect(this.page.locator(this.welcomeHeading)).toHaveText(expectedWelcomeText);
    }
}
