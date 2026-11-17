import { setOptions, importLibrary } from "@googlemaps/js-api-loader";

let loading: Promise<void> | null = null;

/**
 * Charge l'API Google Maps à la demande (une seule fois), uniquement côté client.
 * Les bibliothèques chargées sont ensuite disponibles dans le namespace global `google.maps`.
 */
export const useGoogleMaps = () => {
  const load = (): Promise<void> => {
    if (import.meta.server) {
      return Promise.resolve();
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

  return { load };
};
