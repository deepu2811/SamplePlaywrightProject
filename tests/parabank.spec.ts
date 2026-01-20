import {test,expect} from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';
import {fileURLToPath} from 'url';
import {faker} from '@faker-js/faker';
import { getTestData, readTestDataFromJson } from '../utils/testDataReader';
import { ParabankPage } from '../pages/ParabankPage';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

test.beforeAll(() => {
    const envPath = path.resolve(__dirname, '../.env');
    dotenv.config({path: envPath});
});

test('RegisterNewUserAndValidateAccount', async({page}) => {
    const parabankPage = new ParabankPage(page);
    const title = test.info().title;
    console.log(`Test Title: ${title}`);

    const testdata = getTestData(title);
    console.log(`Test Data: ${testdata}`);
    console.log(`Random: ${testdata.random}`);
    console.log(`Automation URL: ${process.env.automation_url}`);

    // Navigate to the application
    await parabankPage.navigateToHome(process.env.automation_url as string);
    
    // Click on Register link
    await parabankPage.clickRegisterLink();
    await parabankPage.verifyUrlContains('register.htm');

    
    // Declare variables outside the if/else blocks
    let firstname: string;
    let lastname: string;
    let address: string;
    let city: string;
    let state: string;
    let zipCode: string;
    let phoneNumber: string;
    let ssn: string | number;
    let username: string;
    let password: string;
    
    if (testdata.random === 'Yes') {
        firstname = faker.person.firstName();
        lastname = faker.person.lastName();
        address = faker.location.streetAddress();
        city = faker.location.city();
        state = faker.location.state();
        zipCode = faker.location.zipCode();
        phoneNumber = faker.phone.number({style:'national'});
        ssn = faker.helpers.replaceSymbols('#########');
        username = faker.internet.username();
        password = faker.internet.password();   
    }
    else {
        firstname = testdata.firstname;
        lastname = testdata.lastname;
        address = testdata.address;
        city = testdata.city;
        state = testdata.state;
        zipCode = testdata.zipcode;
        phoneNumber = String(testdata.phonenumber);
        ssn = testdata.ssn;
        username = testdata.username;
        password = testdata.password;
    }

    console.log(`First Name: ${firstname}`);
    console.log(`Last Name: ${lastname}`);
    console.log(`Address: ${address}`);
    console.log(`City: ${city}`);
    console.log(`State: ${state}`);   
    console.log(`Zip Code: ${zipCode}`);
    console.log(`Phone Number: ${phoneNumber}`);
    console.log(`SSN: ${ssn}`);   
    console.log(`Username: ${username}`);
    console.log(`Password: ${password}`);   

    // Fill and submit registration form
    await parabankPage.registerUser({
        firstname,
        lastname,
        address,
        city,
        state,
        zipCode,
        phoneNumber,
        ssn: String(ssn),
        username,
        password
    });

    // Verify successful registration
    await parabankPage.verifyRegistrationSuccess();
    console.log(`Registered with Username: ${username} and Password: ${password}`);

    // Verify account details
    const expectedAccountSummaryText = `Your account was created successfully. You are now logged in.`;
    await parabankPage.verifyAccountCreatedSuccessfully(username, expectedAccountSummaryText);

    console.log(`Logged in with Username: ${username} and Password: ${password}`);

});