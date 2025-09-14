// src/environments/environment.prod.ts
export const environment = {
  production: true,

  mode: 'company', // LoginType - admin, company
  auth_url: 'https://api.tcc-cesumar.com.br/auth/v1',
  core_url: 'https://api.tcc-cesumar.com.br/core/v1',
  message_url: 'https://api.tcc-cesumar.com.br/message/v1',
  recaptchaValue: `6LceTT8rAAAAAEbrB6hXZk5cygftZNP7yor3CmGl`,
  google_client_id: `291639587144-a0j8oaobf741ocu14nsjf2hb1mkpohcp.apps.googleusercontent.com`,
}