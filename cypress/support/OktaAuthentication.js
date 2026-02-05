

import { OktaAuth } from '@okta/okta-auth-js';
Cypress.Commands.add('loginOktaApi', () => {
  cy.request({
    method: 'POST',
     url: 'https://purpleid-stage.oktapreview.com/api/v1/authn',
    body: {
      "password": "Magic@201009",  
      "username": "6223267",
      "options":
      {
        "warnBeforePasswordExpired": true,
        "multiOptionalFactorEnroll": true
      }
    },
  }).then(({ body }) => {
      const user = body._embedded.user
      const config = {
        issuer: 'https://purpleid-stage.oktapreview.com/oauth2/default',
        clientId: '0oaq458jixZllpLap0h7',
        redirectUri: 'https://fuse-order-entry-test.devapp.paas.fedex.com/oe/authorization-code/callback',
        scope: ['oob'],
        pkce: true
      }

      const authClient = new OktaAuth(config)

      return authClient.token

        .getWithoutPrompt({ sessionToken: body.sessionToken })
        .then(({ tokens }) => {
          const userItem = {
            token: tokens.accessToken.value,
            user: {
              sub: user.id,
              email: user.profile.login,
              given_name: user.profile.firstName,
              family_name: user.profile.lastName,
              preferred_username: user.profile.login,
            },
          }

          window.localStorage.setItem('oktaCypress', JSON.stringify(userItem))

        })
    })
})
Cypress.Commands.add('loginOktaApiFuse', () => {

  cy.request({

    method: 'POST',

    url: 'https://purpleid-stage.oktapreview.com/api/v1/authn',

    body: {

      "password": "Magic@201009",  
      "username": "6223267",

      "options":

      {

        "warnBeforePasswordExpired": true,

        "multiOptionalFactorEnroll": true

      }

    },

  }).then(({ body }) => {

      const user = body._embedded.user

      const config = {

        issuer: 'https://purpleid-stage.oktapreview.com/oauth2/default',

        clientId: '0oaq458jixZllpLap0h7',

        redirectUri: 'https://fuse-order-entry-test.devapp.paas.fedex.com/oe/',

        scope: ['oob'],
        pkce: true

      }
      
    const authClient = new OktaAuth(config)

    authClient.token

      .getWithoutPrompt({ sessionToken: body.sessionToken })
      .then(({ tokens }) => {
        const userItem = {
          token: tokens.accessToken.value,
          user: {
            sub: user.id,
            email: user.profile.login,
            given_name: user.profile.firstName,
            family_name: user.profile.lastName,
            preferred_username: user.profile.login,
          },
        }

        window.localStorage.setItem('oktaCypress', JSON.stringify(userItem))

      })
  })
})
