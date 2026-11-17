export default defineNuxtConfig({
  runtimeConfig: {
    public: {
      api: {
        // Url of API server.
        baseUrl: "http://localhost:8189",
        // Endpoint to get the cookie.
        cookieRequestUrl: "/sanctum/csrf-cookie",
        // Name of the cookie with the token.
        csrfCookieName: "XSRF-TOKEN",
        // Name of the header with the token.
        csrfHeaderName: "X-XSRF-TOKEN",
        // Name of the cookie from the API server.
        serverCookieName: "set-cookie",
        // Redirect to the login page if the user is not authenticated.
        redirectUnauthenticated: true,
        // Redirect to the verification page if the user is not verified.
        redirectUnverified: true,
      },
    },
  },
});
