export const useOrder = () => {
  const { orderService } = useApi();
  const { trackBooking } = useGoogleAds();

  const orders = useState<Array<any>>("orders", () => []);

  const fetchOrders = async () => {
    orders.value = await orderService.fetchOrders();
  };

  const storeOrder = async (order: any) => {
    const data = await orderService.storeOrder(order);

    orders.value.unshift(data);
    // Conversion Google Ads (sans effet si la balise n’est pas configurée ou refusée)
    trackBooking(data);
  };

  return {
    fetchOrders,
    storeOrder,

    orders,
  };
};
