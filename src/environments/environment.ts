// src/environments/environment.ts
export const environment = {
  production: false,

  mode: 'company', // LoginType - admin, company
  auth_url: `http://localhost:8000/v1`,
  core_url: `http://localhost:8001/v1`,
  message_url: `http://localhost:8002/v1`,
  recaptchaValue: `6LceTT8rAAAAAEbrB6hXZk5cygftZNP7yor3CmGl`,
  google_client_id: `291639587144-a0j8oaobf741ocu14nsjf2hb1mkpohcp.apps.googleusercontent.com`,
}