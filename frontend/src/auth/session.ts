let accessToken: string | null = null
let csrfToken: string | null = null

export function getAccessToken() {
  return accessToken
}

export function setAccessToken(token: string | null) {
  accessToken = token
  if (token === null) csrfToken = null
}

export function getCsrfToken() {
  return csrfToken
}

export function setCsrfToken(token: string | null) {
  csrfToken = token
}
