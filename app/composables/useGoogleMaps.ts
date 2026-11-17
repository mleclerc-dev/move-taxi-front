import { setOptions, importLibrary } from "@googlemaps/js-api-loader";

let loading: Promise<void> | null = null;

/** Google Maps refusé (ou pas encore accepté) dans le bandeau cookies */
export class MapsConsentError extends Error {
  constructor() {
    super("Google Maps nécessite le consentement de l'utilisateur");
    this.name = "MapsConsentError";
  }
}

/**
 * Charge l'API Google Maps à la demande (une seule fois), uniquement côté client.
 * Les bibliothèques chargées sont ensuite disponibles dans le namespace global `google.maps`.
 */
export const useGoogleMaps = () => {
  const { mapsAllowed } = useConsent();

  const load = (): Promise<void> => {
    if (import.meta.server) {
      return Promise.resolve();
    }

    // Aucun script Google n'est chargé sans l'accord de l'utilisateur
    if (!mapsAllowed.value) {
      return Promise.reject(new MapsConsentError());
    }

    if (!loading) {
      setOptions({
        key: useRuntimeConfig().public.googleMapApiKey,
        v: "weekly",
        region: "FR",
      });

      loading = Promise.all(
        (["maps", "places", "routes"] as const).map((library) =>
          importLibrary(library)
        )
      )
        .then(() => undefined)
        .catch((error) => {
          // Permet une nouvelle tentative si le chargement a échoué
          loading = null;
          throw error;
        });
    }

    return loading;
  };

  return { load, mapsAllowed };
};
