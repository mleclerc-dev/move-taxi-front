import { appendHeader } from "h3";
import { type FetchOptions, FetchError } from "ofetch";
import { splitCookiesString } from "set-cookie-parser";
import type { ApiServiceContainer } from "../services/ApiServiceContainer";
import type User from "../models/User";
import ApiError from "../models/ApiError";
import AuthenticationService from "../services/AuthenticationService";
import QuestionService from "../services/QuestionService";
import ReviewService from "../services/ReviewService";
import UserService from "../services/UserService";
import PriceService from "../services/PriceService";
import PriceEstimationService from "../services/PriceEstimationService";
import OrderService from "../services/OrderService";

const SECURE_METHODS = new Set(["post", "delete", "put", "patch"]);
const UNAUTHENTICATED_STATUSES = new Set([401, 419]);
const UNVERIFIED_USER_STATUS = 409;
const VALIDATION_ERROR_STATUS = 422;

export default defineNuxtPlugin(async () => {
  const event = useRequestEvent();
  const config = useRuntimeConfig();
  const apiConfig = config.public.api;
  const { user } = useUser();
  // La langue de la page est transmise à l'API (messages d'erreur)
  const english = isEnglishPath(useRequestURL().pathname);

  /**
   * Request authenticated user from the API and set it to the state
   * @param getter Async function to get user from the API
   */
  async function initUser(getter: () => Promise<User | null>) {
    try {
      user.value = await getter();
    } catch (err) {
      if (
        err instanceof FetchError &&
        err.response &&
        UNAUTHENTICATED_STATUSES.has(err.response.status)
      ) {
        console.warn("[API initUser] User is not authenticated");
      }
    }
  }

  /**
   * Pass all cookies, headers and referrer from the client to the API
   * @param headers Headers collection to extend
   * @returns { HeadersInit }
   */
  function buildServerHeaders(headers: HeadersInit | undefined): HeadersInit {
    const csrfToken = useCookie(apiConfig.csrfCookieName).value;
    const clientCookies = useRequestHeaders(["cookie"]);

    return {
      ...headers,
      ...(clientCookies.cookie && clientCookies),
      ...(csrfToken && { [apiConfig.csrfHeaderName]: csrfToken }),
      Referer: config.public.baseUrl,
    };
  }

  /**
   * Request a new CSRF cookie from the API and pass it to the headers collection
   * @param headers Headers collection to extend
   * @returns {HeadersInit}
   */
  async function buildClientHeaders(
    headers: HeadersInit | undefined
  ): Promise<HeadersInit> {
    await $fetch(apiConfig.cookieRequestUrl, {
      baseURL: apiConfig.baseUrl,
      credentials: "include",
    });

    const csrfToken = useCookie(apiConfig.csrfCookieName).value;

    return {
      ...headers,
      ...(csrfToken && { [apiConfig.csrfHeaderName]: csrfToken }),
    };
  }

  const httpOptions: FetchOptions = {
    baseURL: apiConfig.baseUrl,
    credentials: "include",
    headers: {
      Accept: "application/json",
      "Accept-Language": english ? "en" : "fr",
    },
    retry: false,

    async onRequest({ options }) {
      if (import.meta.server) {
        options.headers = new Headers(buildServerHeaders(options.headers));
        options.headers.set("Accept-Language", english ? "en" : "fr");
      }

      if (import.meta.client) {
        const method = options.method?.toLocaleLowerCase() ?? "";

        if (!SECURE_METHODS.has(method)) {
          return;
        }

        options.headers = new Headers(await buildClientHeaders(options.headers));
        options.headers.set("Accept-Language", english ? "en" : "fr");
      }
    },

    onResponse({ response }) {
      if (import.meta.server) {
        const rawCookiesHeader = response.headers.get(
          apiConfig.serverCookieName
        );

        if (rawCookiesHeader === null) {
          return;
        }

        const cookies = splitCookiesString(rawCookiesHeader);

        for (const cookie of cookies) {
          if (event && !event.node.res.headersSent) {
            appendHeader(event, apiConfig.serverCookieName, cookie);
          }
        }
      }
    },

    async onResponseError({ response }) {
      if (
        apiConfig.redirectUnauthenticated &&
        UNAUTHENTICATED_STATUSES.has(response.status)
      ) {
        await navigateTo(localizePath(config.public.loginUrl, english));

        return;
      }

      if (
        apiConfig.redirectUnverified &&
        response.status === UNVERIFIED_USER_STATUS
      ) {
        await navigateTo(localizePath(config.public.verificationUrl, english));

        return;
      }

      if (response.status === VALIDATION_ERROR_STATUS) {
        throw new ApiError(response._data);
      }
    },
  };

  const client: any = $fetch.create(httpOptions);

  const api: ApiServiceContainer = {
    authenticationService: new AuthenticationService(client),
    questionService: new QuestionService(client),
    reviewService: new ReviewService(client),
    userService: new UserService(client),
    priceService: new PriceService(client),
    priceEstimationService: new PriceEstimationService(client),
    orderService: new OrderService(client),
  };

  // L'utilisateur n'est chargé qu'au rendu serveur, et seulement si une session existe :
  // évite un appel /api/user (et une erreur 401) pour chaque visiteur anonyme.
  // Côté client, l'état est récupéré via le payload ; connexion/déconnexion le mettent à jour.
  if (import.meta.server && user.value === null) {
    const cookieHeader = useRequestHeaders(["cookie"]).cookie ?? "";

    if (/_session=/.test(cookieHeader)) {
      await initUser(() => api.authenticationService.user());
    }
  }

  return { provide: { api } };
});
