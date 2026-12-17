export const usePrice = () => {
  // Tarifs lus via le serveur du site (cache de 5 minutes) : appel interne pendant le rendu serveur
  const requestFetch = useRequestFetch();

  const prices = useState<any>("prices", () => {
    return { setting_prices: null, airport_prices: null, train_station_prices: null };
  });

  const fetchPrices = async () => {
    const { data } = await requestFetch<{ data: any }>("/api/site-prices");
    prices.value = data;
  };

  return {
    fetchPrices,

    prices,
  };
};
