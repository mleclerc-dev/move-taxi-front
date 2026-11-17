export const useOrder = () => {
  const { orderService } = useApi();

  const orders = useState<Array<any>>("orders", () => []);

  const fetchOrders = async () => {
    orders.value = await orderService.fetchOrders();
  };

  const storeOrder = async (order: any) => {
    const data = await orderService.storeOrder(order);

    orders.value.unshift(data);
  };

  return {
    fetchOrders,
    storeOrder,

    orders,
  };
};
