export const usePriceEstimation = () => {
  const { priceEstimationService } = useApi();

  const priceEstimation = useState<any>("priceEstimation", () => []);

  // Retournent le devis : l'appelant décide de l'appliquer (permet d'ignorer une réponse périmée)
  const priceDistanceEstimation = async (params: any) =>
    await priceEstimationService.priceDistanceEstimation(params);

  const priceDurationEstimation = async (params: any) =>
    await priceEstimationService.priceDurationEstimation(params);

  return {
    priceDistanceEstimation,
    priceDurationEstimation,

    priceEstimation,
  };
};
