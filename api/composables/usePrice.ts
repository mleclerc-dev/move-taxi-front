export const usePrice = () => {
  const { priceService } = useApi();

  const prices = useState<any>("prices", () => {
    return { setting_prices: null, airport_prices: null, train_station_prices: null };
  });

  const fetchPrices = async () => {
    const { data } = await priceService.fetchPrices();
    prices.value = data;
  };

  return {
    fetchPrices,

    prices,
  };
};
