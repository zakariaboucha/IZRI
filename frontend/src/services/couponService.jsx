import BackAxios from "../api/axios";

const couponService = {
  validateCoupon: (code, total) => {
    return BackAxios.post('/api/coupons/validate', { code, total });
  },

  applyCoupon: (code, total) => {
    return BackAxios.post('/api/coupons/apply', { code, total });
  },

  getUserCoupons: () => {
    return BackAxios.get('/api/coupons/user');
  },

  // Admin only
  getAllCoupons: () => {
    return BackAxios.get('/api/admin/coupons');
  },

  createCoupon: (couponData) => {
    return BackAxios.post('/api/admin/coupons', couponData);
  },

  updateCoupon: (id, couponData) => {
    return BackAxios.put(`/api/admin/coupons/${id}`, couponData);
  },

  deleteCoupon: (id) => {
    return BackAxios.delete(`/api/admin/coupons/${id}`);
  },

  getCoupon: (id) => {
    return BackAxios.get(`/api/admin/coupons/${id}`);
  }
};

export default couponService;
