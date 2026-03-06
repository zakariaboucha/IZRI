import BackAxios from "../api/axios";

const orderService = {

  getAll: (page = 1) => {
    return BackAxios.get(`/api/admin/orders?page=${page}`);
  },

  
  updateStatus: (id, action = "next") => {
    return BackAxios.patch(`/api/admin/orders/${id}/status`, { action });
}

};

export default orderService;