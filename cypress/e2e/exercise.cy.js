const data = require('../fixtures/example.json');

describe('Automation Exercise - First 3 Test Cases', () => {
    
    const uniqueEmail = `lana.test${Date.now()}@gmail.com`;

    beforeEach(() => {
        cy.visit('https://automationexercise.com/');
    });

    it('Test Case 1: Register User', () => {
        cy.get('a[href="/login"]').click();
        
        cy.get('[data-qa="signup-name"]').type(data.name);
        cy.get('[data-qa="signup-email"]').type(uniqueEmail);
        cy.get('[data-qa="signup-button"]').click();
        cy.get('#id_gender1').check();
        cy.get('[data-qa="password"]').type(data.password);
        cy.get('[data-qa="days"]').select(data.days);
        cy.get('[data-qa="months"]').select(data.months);
        cy.get('[data-qa="years"]').select(data.years);
        cy.get('#newsletter').check();
        cy.get('#optin').check();
        cy.get('[data-qa="first_name"]').type(data.firstName);
        cy.get('[data-qa="last_name"]').type(data.lastName);
        cy.get('[data-qa="company"]').type(data.company);
        cy.get('[data-qa="address"]').type(data.address);
        cy.get('[data-qa="country"]').select(data.country);
        cy.get('[data-qa="state"]').type(data.state);
        cy.get('[data-qa="city"]').type(data.city);
        cy.get('[data-qa="zipcode"]').type(data.zipcode);
        cy.get('[data-qa="mobile_number"]').type(data.mobileNumber);
        
        cy.get('[data-qa="create-account"]').click();

        cy.get('[data-qa="account-created"]').should('be.visible');
        cy.get('[data-qa="continue-button"]').click();
        cy.get('header').should('contain', 'Logged in as');
    });

    it('Test Case 2: Login User with correct email and password', () => {
        cy.login(uniqueEmail, data.password);
        cy.get('header').should('contain', 'Logged in as');
    });

    it('Test Case 3: Login User with incorrect email and password', () => {
        cy.login(data.wrongEmail, data.wrongPassword);
        
        cy.get('.login-form').should('contain', 'Your email or password is incorrect!');
    });
});