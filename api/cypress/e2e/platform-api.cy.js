/* eslint-disable no-undef */
/**
 * Modular Express API - E2E Tests
 * 
 * Tests for authentication and user management endpoints
 */

const getUniqueId = () => Cypress._.uniqueId(Date.now().toString());
const testEmail = `test${getUniqueId()}@example.com`;
const testPassword = 'password123';

describe('API Root', () => {
  it('returns welcome message', () => {
    cy.request('GET', '/api').then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body.message).to.include('Welcome');
    });
  });
});

describe('Authentication - Signup', () => {
  it('user signs up with email and password', () => {
    cy.request({
      method: 'POST',
      url: '/api/signup',
      body: { email: testEmail, password: testPassword },
    }).then((response) => {
      // Should return success (might be 200 with email verification message)
      expect(response.status).to.be.oneOf([200, 201]);
    });
  });

  it('duplicate signup returns error', () => {
    cy.request({
      failOnStatusCode: false,
      method: 'POST',
      url: '/api/signup',
      body: { email: testEmail, password: testPassword },
    }).then((response) => {
      expect(response.status).to.eq(400);
      expect(response.body.error).to.include('already exists');
    });
  });

  it('signup without password returns error', () => {
    cy.request({
      failOnStatusCode: false,
      method: 'POST',
      url: '/api/signup',
      body: { email: `new${getUniqueId()}@example.com` },
    }).then((response) => {
      expect(response.status).to.eq(400);
    });
  });

  it('signup with short password returns error', () => {
    cy.request({
      failOnStatusCode: false,
      method: 'POST',
      url: '/api/signup',
      body: { email: `new${getUniqueId()}@example.com`, password: '123' },
    }).then((response) => {
      expect(response.status).to.eq(400);
      expect(response.body.error).to.include('6 characters');
    });
  });
});

describe('Authentication - Signin', () => {
  it('signin without credentials returns error', () => {
    cy.request({
      failOnStatusCode: false,
      method: 'POST',
      url: '/api/signin',
      body: {},
    }).then((response) => {
      expect(response.status).to.eq(401);
    });
  });

  it('signin with wrong password returns error', () => {
    cy.request({
      failOnStatusCode: false,
      method: 'POST',
      url: '/api/signin',
      body: { email: testEmail, password: 'wrongpassword' },
    }).then((response) => {
      expect(response.status).to.eq(401);
    });
  });

  it('signin with non-existent user returns error', () => {
    cy.request({
      failOnStatusCode: false,
      method: 'POST',
      url: '/api/signin',
      body: { email: 'nonexistent@example.com', password: testPassword },
    }).then((response) => {
      expect(response.status).to.eq(401);
    });
  });
});

describe('Authentication - SSO', () => {
  const ssoEmail = `sso${getUniqueId()}@example.com`;

  it('request SSO code with valid email', () => {
    cy.request({
      method: 'POST',
      url: '/api/sso/request',
      body: { email: ssoEmail },
    }).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body.message).to.include('SSO code sent');
    });
  });

  it('request SSO code without email returns error', () => {
    cy.request({
      failOnStatusCode: false,
      method: 'POST',
      url: '/api/sso/request',
      body: {},
    }).then((response) => {
      expect(response.status).to.eq(400);
    });
  });

  it('verify SSO with invalid code returns error', () => {
    cy.request({
      failOnStatusCode: false,
      method: 'POST',
      url: '/api/sso/verify',
      body: { email: ssoEmail, code: '000000' },
    }).then((response) => {
      expect(response.status).to.eq(400);
    });
  });
});

describe('Authentication - Password Reset', () => {
  it('request password reset with non-existent email returns error', () => {
    cy.request({
      failOnStatusCode: false,
      method: 'POST',
      url: '/api/requestPasswordReset',
      body: { email: 'nonexistent@example.com' },
    }).then((response) => {
      expect(response.status).to.eq(405);
    });
  });

  it('request password reset without email returns error', () => {
    cy.request({
      failOnStatusCode: false,
      method: 'POST',
      url: '/api/requestPasswordReset',
      body: {},
    }).then((response) => {
      expect(response.status).to.eq(400);
    });
  });
});

describe('Protected Routes - User Profile', () => {
  it('get user profile without auth returns 401', () => {
    cy.request({
      failOnStatusCode: false,
      method: 'GET',
      url: '/api/user',
    }).then((response) => {
      expect(response.status).to.eq(401);
    });
  });

  it('update user profile without auth returns 401', () => {
    cy.request({
      failOnStatusCode: false,
      method: 'PUT',
      url: '/api/user',
      body: { firstName: 'Test' },
    }).then((response) => {
      expect(response.status).to.eq(401);
    });
  });
});

describe('Authentication - Signout', () => {
  it('signout clears session', () => {
    cy.request({
      method: 'POST',
      url: '/api/signout',
    }).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body.message).to.include('Signed out');
    });
  });
});

describe('Authentication - Token Refresh', () => {
  it('refresh token without cookie returns error', () => {
    cy.request({
      failOnStatusCode: false,
      method: 'POST',
      url: '/api/token/refresh',
    }).then((response) => {
      expect(response.status).to.eq(401);
    });
  });
});
