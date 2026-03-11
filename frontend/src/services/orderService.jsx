import BackAxios from "../api/axios";

const orderService = {
  getUserOrders: () => {
    return BackAxios.get("/api/orders");
  },
  getOrderDetails: (id) => {
    return BackAxios.get(`/api/orders/${id}`);
  },
  placeOrder: (orderData) => {
    return BackAxios.post("/api/orders", orderData);
  },
  placeGuestOrder: (orderData) => {
    return BackAxios.post("/api/orders/guest", orderData);
  }
};

export default orderService;