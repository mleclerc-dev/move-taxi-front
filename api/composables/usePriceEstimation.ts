export const usePriceEstimation = () => {
  const { priceEstimationService } = useApi();

  const priceEstimation = useState<any>("priceEstimation", () => []);

  const priceDistanceEstimation = async (params: any) => {
    priceEstimation.value =
      await priceEstimationService.priceDistanceEstimation(params);
  };

  const priceDurationEstimation = async (params: any) => {
    priceEstimation.value =
      await priceEstimationService.priceDurationEstimation(params);
  };

  return {
    priceDistanceEstimation,
    priceDurationEstimation,

    priceEstimation,
  };
};
