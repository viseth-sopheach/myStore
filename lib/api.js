/*
 * lib/api.js
 * Utility for making API requests from the React front‑end to the Laravel back‑end.
 *
 * The function automatically prefixes the endpoint with the backend base URL,
 * includes the JSON content‑type header, and adds an Authorization header
 * when a token is provided. It returns the parsed JSON response on success
 * or throws an error containing the server‑provided message.
 */

/**
 * Perform an API request.
 *
 * @param {string} endpoint - The API endpoint path, e.g. '/products' or '/users'.
 * @param {object} [options] - Optional fetch options.
 * @param {string} [options.token] - Bearer token for protected routes.
 * @param {string} [options.method='GET'] - HTTP method.
 * @param {object} [options.body] - Request payload (will be JSON‑stringified).
 * @returns {Promise<any>} Resolves with the parsed JSON response.
 */
export async function apiRequest(endpoint, options = {}) {
  const BASE_URL = '/api'; // Relative base; Vite proxy forwards to Laravel backend
  const url = `${BASE_URL}${endpoint}`;
  console.log('API request:', { url, method, token, body: options.body });

  const {
    token,
    method = 'GET',
    body,
    headers: customHeaders = {},
    // any other fetch options are spread later
    ...rest
  } = options;

  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...customHeaders,
  };

  const fetchOptions = {
    method,
    headers,
    ...rest,
  };

  if (body !== undefined) {
    // For GET/HEAD we shouldn't send a body.
    if (method.toUpperCase() === 'GET' || method.toUpperCase() === 'HEAD') {
      console.warn('GET/HEAD request with a body – the body will be ignored.');
    } else {
      fetchOptions.body = JSON.stringify(body);
    }
  }

  const response = await fetch(url, fetchOptions);

  // Attempt to parse JSON regardless of status; Laravel returns JSON on errors.
  let data;
  try {
    data = await response.json();
  } catch (_) {
    // If parsing fails, fallback to raw text.
    const text = await response.text();
    throw new Error(`Unexpected response format: ${text}`);
  }

  if (!response.ok) {
    // Laravel typically includes a "message" field on error.
    const message = data?.message ?? response.statusText;
    throw new Error(message);
  }

  return data;
}
